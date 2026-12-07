-- Super Admin boleh mengajukan atas nama karyawan lain (dinas, booking mobil, ruang meeting, konsumsi, aset).
-- Pengajuan tetap milik karyawan itu (userId) & ikut alur persetujuannya; data.oleh = Super Admin yang membuat.
drop policy if exists t_ins on public.trips;    create policy t_ins on public.trips    for insert to authenticated with check (owner = (select auth.uid()) or (select public.is_super()));
drop policy if exists c_ins on public.cars;     create policy c_ins on public.cars     for insert to authenticated with check (owner = (select auth.uid()) or (select public.is_super()));
drop policy if exists r_ins on public.roomb;    create policy r_ins on public.roomb    for insert to authenticated with check (owner = (select auth.uid()) or (select public.is_super()));
drop policy if exists k_ins on public.konsumsi; create policy k_ins on public.konsumsi for insert to authenticated with check (owner = (select auth.uid()) or (select public.is_super()));
drop policy if exists a_ins on public.aset;     create policy a_ins on public.aset     for insert to authenticated with check (owner = (select auth.uid()) or (select public.is_super()));

-- tg_guard: 'oleh' hanya diisi Super Admin yang sedang login & tidak bisa diubah; pembuatnya boleh membatalkan
do $$ declare d text; begin
  d := pg_get_functiondef('public.tg_guard()'::regprocedure);
  if position('oleh uuid' in d) > 0 then return; end if;
  if position($r$own uuid; k text;$r$ in d) = 0 or position($r$  own := nullif(new.data->>'userId', '')::uuid;$r$ in d) = 0 then raise exception 'patch atas nama gagal: pola tidak ditemukan'; end if;
  d := replace(d, $r$own uuid; k text;$r$, $r$own uuid; oleh uuid; k text;$r$);
  d := replace(d, $r$  own := nullif(new.data->>'userId', '')::uuid;$r$, $r$  own := nullif(new.data->>'userId', '')::uuid;
  oleh := nullif(new.data->>'oleh', '')::uuid;
  if tg_table_name in ('trips', 'cars', 'roomb', 'konsumsi', 'aset') then
    if tg_op = 'INSERT' and own is distinct from me and not (is_super() and oleh is not distinct from me) then perform deny('Hanya Super Admin yang boleh mengajukan atas nama karyawan lain'); end if;
    if tg_op = 'INSERT' and oleh is not null and oleh <> me then perform deny('Kolom pembuat pengajuan tidak sah'); end if;
    if tg_op = 'UPDATE' and (new.data->>'oleh') is distinct from (old.data->>'oleh') then perform deny('Pembuat pengajuan tidak boleh diubah'); end if;
  end if;$r$);
  d := replace(d, $r$if me <> own then perform deny('Hanya pemohon yang boleh membatalkan')$r$, $r$if me <> own and me is distinct from oleh then perform deny('Hanya pemohon yang boleh membatalkan')$r$);
  execute d;
end $$;
