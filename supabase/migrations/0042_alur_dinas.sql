-- Alur persetujuan berlapis untuk perjalanan dinas (kategori A & B), diatur Super Admin di settings 'alur' -> 'dinas'.
-- Selama kunci 'dinas' belum ada, alurnya = atasan langsung saja (perilaku lama).
-- Daftar approver dihitung server saat pengajuan dibuat (data->'appr'), sama seperti pembelian aset (0013).
-- Pengajuan lama tanpa 'appr' tetap memakai aturan atasan langsung.

-- logika sama dengan alurUntuk(u, 'dinas') di app/src/approval.js
create or replace function public.alur_dinas(pengaju uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare x uuid;
begin
  if exists (select 1 from settings s where s.key = 'alur' and s.data ? 'dinas') then return alur_approval('dinas', pengaju); end if;
  select p.atasan into x from profiles p where p.id = pengaju;
  if x is null or x = pengaju or not exists (select 1 from profiles p where p.id = x and p.akun = 'aktif') then return '[]'::jsonb; end if;
  return jsonb_build_array(jsonb_build_object('s', 'atasan', 'uid', x));
end $$;
revoke execute on function public.alur_dinas(uuid) from public, anon, authenticated;

-- approver (termasuk lapis Koordinator/Manager/Direktur di luar atasan langsung) boleh melihat & memutuskan
drop policy if exists t_sel on public.trips;
create policy t_sel on public.trips for select to authenticated using ((owner = (select auth.uid())) or (ca_pic = (select auth.uid())) or is_hc() or is_manager_of(owner)
  or (coalesce((data -> 'peserta'), '[]'::jsonb) ? ((select auth.uid()))::text) or is_approver(data));
drop policy if exists t_upd on public.trips;
create policy t_upd on public.trips for update to authenticated using ((owner = (select auth.uid())) or (ca_pic = (select auth.uid())) or is_hc() or is_manager_of(owner) or is_approver(data));

do $$ declare d text; a text; b text; begin
  d := pg_get_functiondef('public.tg_guard()'::regprocedure);

  -- 1) approver non-HC boleh mengisi keputusannya di 'appr'
  a := $r$else perform only_keys(old.data, new.data, array['status', 'log', 'rejectedAt'], 'Atasan hanya boleh menyetujui atau menolak'); end if;
    end if;$r$;
  b := $r$else perform only_keys(old.data, new.data, array['status', 'log', 'rejectedAt', 'appr'], 'Atasan hanya boleh menyetujui atau menolak'); end if;
    end if;
    if tg_op = 'UPDATE' and (new.data->'appr') is distinct from (old.data->'appr') then
      nv := cek_appr(old.data, new.data);
      new.data := jsonb_set(new.data, '{appr}', nv);
    end if;$r$;
  if position(a in d) = 0 then raise exception 'patch dinas 1 gagal'; end if;
  d := replace(d, a, b);

  -- 2) saat diajukan: daftar approver & status dari server
  a := $r$if n = 'menunggu_hcga' and (select atasan from profiles where id = own) is not null then perform deny('Pengajuan dinas wajib melalui atasan'); end if;
    elsif o <> n then$r$;
  b := $r$nv := alur_dinas(own);
      new.data := (new.data - 'appr') || jsonb_build_object('status', case when jsonb_array_length(nv) > 0 then 'menunggu_atasan' else 'menunggu_hcga' end)
        || case when jsonb_array_length(nv) > 0 then jsonb_build_object('appr', nv) else '{}'::jsonb end;
    elsif o = n then
      if o = 'menunggu_atasan' and jsonb_array_length(coalesce(old.data->'appr', '[]')) > 0
         and not exists (select 1 from jsonb_array_elements(new.data->'appr') e where not (e ? 'at')) then perform deny('Status belum diteruskan ke GA'); end if;
    elsif o <> n then$r$;
  if position(a in d) = 0 then raise exception 'patch dinas 2 gagal'; end if;
  d := replace(d, a, b);

  -- 3) keputusan tahap persetujuan: berlapis bila ada 'appr', selain itu atasan langsung
  a := $r$if t in ('menunggu_atasan>menunggu_hcga', 'menunggu_atasan>ditolak') then
        if me = own or not is_manager_of(own) then perform deny('Hanya atasan langsung (atau delegasinya) yang boleh memutuskan tahap ini'); end if;$r$;
  b := $r$if t in ('menunggu_atasan>menunggu_hcga', 'menunggu_atasan>ditolak') and jsonb_array_length(coalesce(old.data->'appr', '[]')) > 0 then
        if t = 'menunggu_atasan>menunggu_hcga' and ((new.data->'appr') is not distinct from (old.data->'appr') or exists (select 1 from jsonb_array_elements(new.data->'appr') e where not (e ? 'at'))) then perform deny('Masih ada approver yang belum menyetujui'); end if;
        if t = 'menunggu_atasan>ditolak' and not exists (select 1 from jsonb_array_elements(new.data->'appr') e where (e->>'tolak')::boolean) then perform deny('Hanya approver yang sedang giliran yang boleh menolak'); end if;
      elsif t in ('menunggu_atasan>menunggu_hcga', 'menunggu_atasan>ditolak') then
        if me = own or not is_manager_of(own) then perform deny('Hanya atasan langsung (atau delegasinya) yang boleh memutuskan tahap ini'); end if;$r$;
  if position(a in d) = 0 then raise exception 'patch dinas 3 gagal'; end if;
  d := replace(d, a, b);

  execute d;
end $$;
