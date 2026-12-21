-- FPK dari level Supervisor: disetujui atasan langsung (Manager) dulu, baru Direktur → HC Manager → TA.
-- Kalau atasan Supervisor adalah Direktur, tahap Manager dilewati.
-- Status awal ditentukan server dari level pengaju, bukan dari aplikasi.
do $mig$
declare def text; pairs text[][] := array[
  -- pengaju mengubah FPK: persetujuan diulang dari tahap awal pengaju
  [$a$if tg_op = 'UPDATE' and not is_hc() and me = own and o in ('menunggu_direktur', 'menunggu_hcm', 'menunggu_ta') and n = 'menunggu_direktur'$a$,
   $b$if tg_op = 'UPDATE' and not is_hc() and me = own and o in ('menunggu_manager', 'menunggu_direktur', 'menunggu_hcm', 'menunggu_ta') and n = fpk_awal(own)$b$],
  -- pengajuan baru: Manager / Supervisor (atau HC)
  [$a$if n <> 'menunggu_direktur' and not (is_hc() and n = 'mencari' and coalesce(new.data->>'manual', '') = 'true') then perform deny('FPK harus dimulai dari approval Direktur'); end if; -- lowongan manual
      if (select level from profiles where id = me) <> 'Manager' and not is_hc() then perform deny('FPK hanya bisa diajukan oleh level Manager'); end if;$a$,
   $b$if not (is_hc() and n = 'mencari' and coalesce(new.data->>'manual', '') = 'true') and n <> fpk_awal(own) then perform deny('Tahap awal FPK tidak sesuai alur pengaju'); end if; -- lowongan manual
      if coalesce((select level from profiles where id = me), '') not in ('Manager', 'Supervisor') and not is_hc() then perform deny('FPK hanya bisa diajukan oleh level Manager atau Supervisor'); end if;$b$],
  -- tahap Manager (atasan langsung / delegasinya)
  [$a$if t in ('menunggu_direktur>menunggu_hcm', 'menunggu_direktur>ditolak') then$a$,
   $b$if t in ('menunggu_manager>menunggu_direktur', 'menunggu_manager>ditolak') then
        if me = own or not is_manager_of(own) then perform deny('Tahap ini hanya untuk atasan langsung pengaju'); end if;
      elsif t in ('menunggu_direktur>menunggu_hcm', 'menunggu_direktur>ditolak') then$b$],
  [$a$elsif n = 'dibatalkan' and o in ('menunggu_direktur', 'menunggu_hcm', 'menunggu_ta') then
        if me <> own then perform deny('Hanya pengaju yang boleh membatalkan'); end if;
      else perform deny('Perubahan status FPK tidak sah: ' || t); end if;$a$,
   $b$elsif n = 'dibatalkan' and o in ('menunggu_manager', 'menunggu_direktur', 'menunggu_hcm', 'menunggu_ta') then
        if me <> own then perform deny('Hanya pengaju yang boleh membatalkan'); end if;
      else perform deny('Perubahan status FPK tidak sah: ' || t); end if;$b$]];
  i int;
begin
  select pg_get_functiondef('public.tg_guard()'::regprocedure) into def;
  for i in 1 .. array_length(pairs, 1) loop
    if position(pairs[i][1] in def) = 0 then raise exception 'Potongan % tidak ditemukan di tg_guard', i; end if;
    def := replace(def, pairs[i][1], pairs[i][2]);
  end loop;
  -- fungsi pembantu dibuat sebelum tg_guard dipasang ulang
  execute $f$create or replace function public.fpk_awal(u uuid) returns text language sql stable security definer set search_path = public as $q$
    select case when p.level = 'Supervisor' and a.level is distinct from 'Direktur' and p.atasan is not null then 'menunggu_manager' else 'menunggu_direktur' end
    from profiles p left join profiles a on a.id = p.atasan where p.id = u $q$$f$;
  execute def;
end $mig$;
revoke execute on function public.fpk_awal(uuid) from public, anon;

-- atasan langsung (Manager) bisa melihat & memutuskan FPK supervisornya
drop policy if exists f_sel on public.fpk;
create policy f_sel on public.fpk for select using (is_hc() or is_dir() or owner = (select auth.uid()) or (dept = my_dept() and is_mgr()) or is_manager_of(owner));
drop policy if exists f_upd on public.fpk;
create policy f_upd on public.fpk for update using (is_hc() or is_dir() or owner = (select auth.uid()) or is_manager_of(owner));
drop policy if exists fpk_del_own on public.fpk;
create policy fpk_del_own on public.fpk for delete using (owner = (select auth.uid()) and data->>'status' in ('menunggu_manager', 'menunggu_direktur', 'menunggu_hcm', 'menunggu_ta'));
