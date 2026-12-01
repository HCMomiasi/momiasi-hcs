-- Approval berlapis (pembelian aset). Alur diatur Super Admin di settings key 'alur'; tanpa pengaturan, pengajuan langsung ke HCGA seperti sebelumnya.
-- Daftar approver dihitung server saat pengajuan dibuat (tidak memakai kiriman klien) dan tersimpan di data->'appr'.
-- Jalankan SEBELUM men-deploy aplikasi versi ini (setelah 0012).

-- orang -> daftar approver [{s, uid}], logika sama dengan alurUntuk() di app/src/approval.js
create or replace function public.alur_approval(jenis text, pengaju uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s text; hasil jsonb := '[]'; seen uuid[] := array[pengaju]; x uuid; cur uuid; i int; a uuid; lv text; ak text;
begin
  for s in select jsonb_array_elements_text(coalesce((select st.data->jenis->p.level from settings st, profiles p where st.key = 'alur' and p.id = pengaju), '[]'::jsonb)) loop
    x := null;
    if s like 'u:%' then x := nullif(substr(s, 3), '')::uuid;
    elsif s = 'atasan' then select p.atasan into x from profiles p where p.id = pengaju;
    elsif s like 'lv:%' then
      select p.atasan into cur from profiles p where p.id = pengaju;
      for i in 1..10 loop
        exit when cur is null;
        a := null; lv := null; ak := null;
        select p.atasan, p.level, p.akun into a, lv, ak from profiles p where p.id = cur;
        if lv = substr(s, 4) and ak = 'aktif' then x := cur; exit; end if;
        cur := a;
      end loop;
    end if;
    if x is null or x = any(seen) or not exists (select 1 from profiles p where p.id = x and p.akun = 'aktif') then continue; end if;
    seen := seen || x;
    hasil := hasil || jsonb_build_array(jsonb_build_object('s', s, 'uid', x));
  end loop;
  return hasil;
end $$;

-- apakah pengguna sekarang = orang ini, atau delegasinya yang sedang aktif
create or replace function public.is_or_delegate(u uuid) returns boolean language sql stable security definer set search_path = public as
$$ select coalesce(u = auth.uid(), false) or exists (select 1 from settings s where s.key = 'delegasi'
     and s.data->>'from' = u::text and s.data->>'to' = auth.uid()::text
     and current_date between (s.data->>'mulai')::date and (s.data->>'sampai')::date) $$;
create or replace function public.is_approver(d jsonb) returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from jsonb_array_elements(coalesce(d->'appr', '[]')) e
     where is_or_delegate((e->>'uid')::uuid) or e->>'by' = auth.uid()::text) $$;

do $$ declare f text; begin
  foreach f in array array['alur_approval(text,uuid)', 'is_or_delegate(uuid)', 'is_approver(jsonb)'] loop
    execute format('revoke execute on function public.%s from public, anon', f);
  end loop;
  grant execute on function public.is_or_delegate(uuid), public.is_approver(jsonb) to authenticated;
  revoke execute on function public.alur_approval(text, uuid) from authenticated;
end $$;

drop policy if exists a_sel on public.aset;
create policy a_sel on public.aset for select to authenticated using (owner = (select auth.uid()) or (select is_hc()) or is_approver(data));
drop policy if exists a_upd on public.aset;
create policy a_upd on public.aset for update to authenticated using (owner = (select auth.uid()) or (select is_hc()) or is_approver(data));

-- aturan perubahan daftar approver pada satu pengajuan
create or replace function public.cek_appr(o jsonb, n jsonb) returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); oa jsonb := coalesce(o->'appr', '[]'); na jsonb := coalesce(n->'appr', '[]'); i int; c int := null; x jsonb; y jsonb; own uuid := (o->>'userId')::uuid;
begin
  if oa = na then return na; end if;
  if o->>'status' <> 'menunggu_atasan' or jsonb_array_length(oa) <> jsonb_array_length(na) then perform deny('Alur persetujuan tidak boleh diubah'); end if;
  for i in 0..jsonb_array_length(oa) - 1 loop
    x := oa->i; y := na->i;
    if c is null and not (x ? 'at') then c := i; end if;
    if x = y then continue; end if;
    if x ? 'at' then perform deny('Persetujuan yang sudah diberikan tidak boleh diubah'); end if;
    if y ? 'at' then
      if i <> c then perform deny('Belum giliran approver ini'); end if;
      if me = own or not is_or_delegate((x->>'uid')::uuid) then perform deny('Hanya approver yang sedang giliran yang boleh memutuskan'); end if;
      if (y - array['at', 'by', 'note', 'tolak']) <> x then perform deny('Data approver tidak boleh diubah saat memutuskan'); end if;
      if coalesce((y->>'tolak')::boolean, false) <> (n->>'status' = 'ditolak') then perform deny('Keputusan tidak sesuai status pengajuan'); end if;
      na := jsonb_set(na, array[i::text], y || jsonb_build_object('at', (extract(epoch from now()) * 1000)::bigint, 'by', me));
    else
      if not is_hc() then perform deny('Approver hanya boleh diganti HC'); end if;
      if (y - array['uid', 's']) <> (x - array['uid', 's']) or (y->>'uid')::uuid = own
         or not exists (select 1 from profiles p where p.id = (y->>'uid')::uuid and p.akun = 'aktif') then perform deny('Approver pengganti tidak valid'); end if;
    end if;
  end loop;
  if (select count(*) <> count(distinct e->>'uid') from jsonb_array_elements(na) e) then perform deny('Approver tidak boleh sama di dua lapis'); end if;
  return na;
end $$;
revoke execute on function public.cek_appr(jsonb, jsonb) from public, anon, authenticated;

-- ganti cabang 'aset' dan tambah pembatasan settings 'alur' di tg_guard
do $$ declare d text; p int; q int; baru text; begin
  d := pg_get_functiondef('public.tg_guard()'::regprocedure);
  p := position($r$elsif tg_table_name = 'aset' then$r$ in d); q := position($r$elsif tg_table_name = 'fpk' then$r$ in d);
  if p = 0 or q < p then raise exception 'patch aset gagal'; end if;
  baru := $r$elsif tg_table_name = 'aset' then
    if tg_op = 'INSERT' then
      nv := alur_approval('aset', own);
      new.data := (new.data - 'appr') || jsonb_build_object('status', case when jsonb_array_length(nv) > 0 then 'menunggu_atasan' else 'menunggu_hcga' end)
        || case when jsonb_array_length(nv) > 0 then jsonb_build_object('appr', nv) else '{}'::jsonb end;
    else
      if (new.data->'appr') is distinct from (old.data->'appr') then
        nv := cek_appr(old.data, new.data);
        new.data := jsonb_set(new.data, '{appr}', nv);
      end if;
      if not is_hc() then
        if me = own then perform only_keys(old.data, new.data, array['status', 'log', 'konfirmAt'], 'Pemohon hanya boleh konfirmasi terima / membatalkan');
        else
          perform only_keys(old.data, new.data, array['status', 'log', 'appr'], 'Approver hanya boleh menyetujui atau menolak');
          if (new.data->'appr') is not distinct from (old.data->'appr') then perform deny('Tidak ada keputusan yang dicatat'); end if;
        end if;
      end if;
      if o = n then
        if o = 'menunggu_atasan' and not exists (select 1 from jsonb_array_elements(new.data->'appr') e where not (e ? 'at')) then perform deny('Status belum diteruskan ke HCGA'); end if;
      elsif t = 'menunggu_atasan>menunggu_hcga' then
        if (new.data->'appr') is not distinct from (old.data->'appr') or exists (select 1 from jsonb_array_elements(new.data->'appr') e where not (e ? 'at')) then perform deny('Masih ada approver yang belum menyetujui'); end if;
      elsif t = 'menunggu_atasan>ditolak' then
        if not exists (select 1 from jsonb_array_elements(new.data->'appr') e where (e->>'tolak')::boolean) then perform deny('Hanya approver yang sedang giliran yang boleh menolak'); end if;
      elsif t in ('menunggu_hcga>proses_beli', 'menunggu_hcga>ditolak', 'proses_beli>dipesan', 'dipesan>diterima', 'diterima>diserahkan') then
        if not is_hc() then perform deny('Tahap ini hanya untuk HCGA'); end if;
      elsif t in ('diserahkan>selesai', 'diserahkan>diterima') then
        if me <> own and not is_hc() then perform deny('Konfirmasi terima hanya oleh pemohon'); end if;
      elsif t in ('menunggu_atasan>dibatalkan', 'menunggu_hcga>dibatalkan') then
        if me <> own then perform deny('Hanya pemohon yang boleh membatalkan'); end if;
      else perform deny('Perubahan status aset tidak sah: ' || t); end if;
    end if;

  $r$;
  d := substr(d, 1, p - 1) || baru || substr(d, q);
  if position($r$elsif tg_table_name = 'settings' and$r$ in d) = 0 then raise exception 'patch settings gagal'; end if;
  d := replace(d, $r$elsif tg_table_name = 'settings' and$r$, $r$elsif tg_table_name = 'settings' and to_jsonb(new)->>'key' = 'alur' then
    if not is_super() then perform deny('Alur approval hanya diubah Super Admin'); end if;
  elsif tg_table_name = 'settings' and$r$);
  execute d;
end $$;
