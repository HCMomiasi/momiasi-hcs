-- Edit & hapus: pengaju boleh mengubah / menghapus pengajuannya selama masih menunggu persetujuan
-- (mobil & ruang: sampai waktu mulai), dan pengisi form penilaian boleh mengubah / menghapus isiannya
-- selama prosesnya belum selesai. Mengubah pengajuan mengulang persetujuan dari awal.

-- ---------- tg_guard: tambal per bagian (gagal bila teks lama tidak ditemukan) ----------
do $mig$
declare d text := pg_get_functiondef('public.tg_guard'::regproc);
  pairs text[][] := array[
    -- perjalanan dinas
    [$a$  if tg_table_name = 'trips' then
    if tg_op = 'UPDATE' and not is_hc() then
$a$, $b$  if tg_table_name = 'trips' then
    if tg_op = 'UPDATE' and not is_hc() and me in (own, coalesce(oleh, own)) and o in ('menunggu_atasan', 'menunggu_hcga') and n in ('menunggu_atasan', 'menunggu_hcga')
       and (new.data - 'status' - 'log' - 'appr') is distinct from (old.data - 'status' - 'log' - 'appr') then
      -- pengaju mengubah pengajuan sebelum disetujui: persetujuan diulang dari awal
      nv := alur_dinas(own);
      new.data := (new.data - 'appr' - 'booking' - 'caPaidAt' - 'settlement' - 'kembali' - 'rejectedAt') || jsonb_build_object('status', case when jsonb_array_length(nv) > 0 then 'menunggu_atasan' else 'menunggu_hcga' end)
        || case when jsonb_array_length(nv) > 0 then jsonb_build_object('appr', nv) else '{}'::jsonb end;
      return new;
    end if;
    if tg_op = 'UPDATE' and not is_hc() then
$b$],
    -- mobil
    [$a$      else perform only_keys(old.data, new.data, array['status', 'log', 'trip'], 'Pemohon hanya boleh membatalkan / mencatat perjalanan'); end if;$a$,
     $b$      elsif me = own and o in ('menunggu_hcga', 'dijadwalkan') and n = o and nullif(old.data->'assign'->>'driverId', '') is null and nullif(new.data->'assign'->>'driverId', '') is null
            and coalesce(new.data->'assign'->>'type', 'kantor') = 'kantor'
            and (old.data->>'tanggal') || ' ' || (old.data->>'mulai') > to_char(now() at time zone 'Asia/Jakarta', 'YYYY-MM-DD HH24:MI') then null; -- pemohon mengubah booking sebelum berangkat
      else perform only_keys(old.data, new.data, array['status', 'log', 'trip'], 'Pemohon hanya boleh membatalkan / mencatat perjalanan'); end if;$b$],
    [$a$and (tg_op = 'INSERT' or o <> n or (new.data->'assign'->>'vehicleId') is distinct from (old.data->'assign'->>'vehicleId')) then$a$,
     $b$and (tg_op = 'INSERT' or o <> n or (new.data->'assign'->>'vehicleId') is distinct from (old.data->'assign'->>'vehicleId')
            or (new.data->>'tanggal', new.data->>'pulang', new.data->>'mulai', new.data->>'selesai', new.data->>'penumpang') is distinct from (old.data->>'tanggal', old.data->>'pulang', old.data->>'mulai', old.data->>'selesai', old.data->>'penumpang')) then$b$],
    -- ruang rapat
    [$a$    if tg_op = 'UPDATE' and not is_hc() then perform only_keys(old.data, new.data, array['status', 'log', 'checkinAt', 'selesai'], 'Pemesan hanya boleh membatalkan atau mengubah jam selesai'); end if;$a$,
     $b$    if tg_op = 'UPDATE' and not is_hc() then
      if me = own and o in ('menunggu_hcga', 'disetujui') and n = o and old.data->>'checkinAt' is null and new.data->>'checkinAt' is null
         and (old.data->>'tanggal') || ' ' || (old.data->>'mulai') > to_char(now() at time zone 'Asia/Jakarta', 'YYYY-MM-DD HH24:MI') then
        -- pemesan mengubah booking sebelum mulai; konsumsi yang berubah menunggu HCGA lagi
        if coalesce(new.data->'konsumsi'->>'jenis', 'none') <> 'none' and (new.data->'konsumsi') is distinct from (old.data->'konsumsi') then
          new.data := jsonb_set(new.data, '{konsumsi,status}', '"menunggu"'); end if;
      else perform only_keys(old.data, new.data, array['status', 'log', 'checkinAt', 'selesai'], 'Pemesan hanya boleh membatalkan atau mengubah jam selesai'); end if;
    end if;$b$],
    -- pembelian
    [$a$  elsif tg_table_name = 'aset' then
    if tg_op = 'INSERT' then
$a$, $b$  elsif tg_table_name = 'aset' then
    if tg_op = 'UPDATE' and not is_hc() and me in (own, coalesce(oleh, own)) and o in ('menunggu_atasan', 'menunggu_hcga') and n in ('menunggu_atasan', 'menunggu_hcga')
       and (new.data - 'status' - 'log' - 'appr') is distinct from (old.data - 'status' - 'log' - 'appr') then
      nv := alur_approval('aset', own);
      new.data := (new.data - 'appr' - 'beli' - 'konfirmAt') || jsonb_build_object('status', case when jsonb_array_length(nv) > 0 then 'menunggu_atasan' else 'menunggu_hcga' end)
        || case when jsonb_array_length(nv) > 0 then jsonb_build_object('appr', nv) else '{}'::jsonb end;
      return new;
    end if;
    if tg_op = 'INSERT' then
$b$],
    -- konsumsi
    [$a$    if tg_op = 'UPDATE' and not is_hc() then perform only_keys(old.data, new.data, array['status', 'log'], 'Pemohon hanya boleh membatalkan pengajuan'); end if;$a$,
     $b$    if tg_op = 'UPDATE' and not is_hc() and not (me in (own, coalesce(oleh, own)) and o = 'menunggu_hcga' and n = o) then perform only_keys(old.data, new.data, array['status', 'log'], 'Pemohon hanya boleh membatalkan pengajuan'); end if;$b$],
    -- FPK
    [$a$    if tg_op = 'UPDATE' and not is_hc() then perform only_keys(old.data, new.data, array['status', 'log', 'approvedAt'], 'Isi FPK tidak boleh diubah setelah diajukan'); end if;$a$,
     $b$    if tg_op = 'UPDATE' and not is_hc() and me = own and o in ('menunggu_direktur', 'menunggu_hcm', 'menunggu_ta') and n = 'menunggu_direktur'
       and (new.data - 'status' - 'log') is distinct from (old.data - 'status' - 'log') then
      new.data := new.data - 'approvedAt'; return new;   -- pengaju mengubah FPK: approval diulang dari Direktur
    end if;
    if tg_op = 'UPDATE' and not is_hc() then perform only_keys(old.data, new.data, array['status', 'log', 'approvedAt'], 'Isi FPK tidak boleh diubah setelah diajukan'); end if;$b$],
    -- kandidat: User Interview Feedback
    [$a$      if (new.data - 'uif' - 'log') is distinct from (old.data - 'uif' - 'log') then perform deny('User hanya boleh mengisi User Interview Feedback'); end if;
      if old.data ? 'uif' then perform deny('Feedback sudah diisi'); end if;$a$,
     $b$      if (new.data - 'uif' - 'log' - 'uifHapus') is distinct from (old.data - 'uif' - 'log' - 'uifHapus') then perform deny('User hanya boleh mengisi User Interview Feedback'); end if;
      if jsonb_typeof(old.data->'uif') = 'object' and (old.data->'uif'->>'by') is distinct from me::text then perform deny('Feedback sudah diisi'); end if;
      if jsonb_typeof(old.data->'uif') = 'object' and old.data->>'stage' in ('ditolak', 'mundur', 'bergabung') then perform deny('Proses kandidat sudah selesai, feedback tidak bisa diubah'); end if;$b$],
    -- pelatihan
    [$a$    else
      if o <> n then
        if t in ('menunggu_atasan>menunggu_hcga', 'menunggu_atasan>ditolak') then
          if me = own or not is_manager_of(own) then perform deny('Hanya atasan pengaju yang boleh memutuskan tahap ini'); end if;$a$,
     $b$    elsif not is_hc() and me = own and o in ('menunggu_atasan', 'menunggu_hcga')
          and n in ('menunggu_atasan', 'menunggu_hcga') and (n = 'menunggu_atasan') = exists (select 1 from profiles where id = own and atasan is not null)
          and (new.data - 'status' - 'log') is distinct from (old.data - 'status' - 'log') then
      return new;   -- pengaju mengubah pengajuan sebelum disetujui: persetujuan diulang
    else
      if o <> n then
        if t in ('menunggu_atasan>menunggu_hcga', 'menunggu_atasan>ditolak') then
          if me = own or not is_manager_of(own) then perform deny('Hanya atasan pengaju yang boleh memutuskan tahap ini'); end if;$b$],
    -- penilaian pasca-training
    [$a$      if (ov->>'uid') = me::text and ov->'s' is not null and ov->'s' <> 'null'::jsonb and nv is distinct from ov then perform deny('Penilaian sudah dikirim'); end if;$a$,
     $b$      if (ov->>'uid') = me::text and nv is distinct from ov and (coalesce(ov->>'hapus', '') = 'true'
          or not exists (select 1 from jsonb_array_elements(old.data->'penilai') p where jsonb_typeof(p->'s') is distinct from 'array' and coalesce(p->>'hapus', '') <> 'true')) then
        perform deny('Penilaian sudah selesai, tidak bisa diubah'); end if;$b$],
    -- review probation / kontrak
    [$a$    if (new.data - 'ecr' - 'self' - 'pfb' - 'perf' - 'log' - 'agenda') is distinct from (old.data - 'ecr' - 'self' - 'pfb' - 'perf' - 'log' - 'agenda') then perform deny('Pengingat & keputusan hanya oleh HC'); end if;$a$,
     $b$    if (new.data - 'ecr' - 'self' - 'pfb' - 'perf' - 'log' - 'agenda' - 'ecrHapus' - 'pfbHapus' - 'perfHapus') is distinct from (old.data - 'ecr' - 'self' - 'pfb' - 'perf' - 'log' - 'agenda' - 'ecrHapus' - 'pfbHapus' - 'perfHapus') then perform deny('Pengingat & keputusan hanya oleh HC'); end if;
    if coalesce(old.data->>'status', '') <> 'berjalan' and (new.data->'ecr', new.data->'pfb', new.data->'perf') is distinct from (old.data->'ecr', old.data->'pfb', old.data->'perf') then perform deny('Proses review sudah selesai, penilaian tidak bisa diubah'); end if;
    if me = own and (new.data->'pfbHapus', new.data->'perfHapus') is distinct from (old.data->'pfbHapus', old.data->'perfHapus') then perform deny('Karyawan tidak boleh mengubah penilaian atasan'); end if;
    if me <> own and (new.data->'ecrHapus') is distinct from (old.data->'ecrHapus') then perform deny('Form ini diisi oleh karyawan yang bersangkutan'); end if;$b$]
  ];
  i int;
begin
  for i in 1 .. array_length(pairs, 1) loop
    if position(pairs[i][1] in d) = 0 then raise exception 'tg_guard: teks lama #% tidak ditemukan', i; end if;
    if position(pairs[i][1] in substr(d, position(pairs[i][1] in d) + 1)) > 0 then raise exception 'tg_guard: teks lama #% muncul lebih dari sekali', i; end if;
    d := replace(d, pairs[i][1], pairs[i][2]);
  end loop;
  execute d;
end $mig$;

-- ---------- assessment 360: penilai boleh mengubah / menghapus selama assessment belum selesai ----------
create or replace function public.tg_a360j()
 returns trigger
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
begin
  if auth.uid() is null then return new; end if;
  if tg_op = 'INSERT' then
    if new.data->>'uid' = new.data->>'target' then perform deny('Karyawan tidak bisa menilai dirinya sendiri'); end if;
    return new;
  end if;
  if is_hc() and old.owner is distinct from auth.uid() then
    perform only_keys(old.data, new.data, array['batas'], 'HC hanya boleh mengubah batas pengisian');
    return new;
  end if;
  perform only_keys(old.data, new.data, array['s', 'kuat', 'masukan', 'at', 'hapus'], 'Penilai hanya boleh mengisi nilai dan komentar');
  if coalesce(old.data->>'hapus', '') = 'true' then perform deny('Penilaian ini sudah dihapus'); end if;
  -- sudah dikirim: boleh diubah selama assessment belum selesai (belum lewat batas & masih ada penilai yang belum mengisi)
  if jsonb_typeof(old.data->'s') = 'array' and ((old.data->>'batas')::date < (now() at time zone 'Asia/Jakarta')::date
     or not exists (select 1 from a360j x where x.data->>'sesiId' = old.data->>'sesiId' and jsonb_typeof(x.data->'s') is distinct from 'array' and coalesce(x.data->>'hapus', '') <> 'true')) then
    perform deny('Assessment ini sudah selesai, penilaian tidak bisa diubah');
  end if;
  if coalesce(new.data->>'hapus', '') = 'true' then
    if jsonb_typeof(new.data->'s') = 'array' then perform deny('Penilaian yang dihapus tidak boleh berisi nilai'); end if;
    return new;
  end if;
  if jsonb_typeof(new.data->'s') <> 'array' or exists (select 1 from jsonb_array_elements(new.data->'s') v where jsonb_typeof(v) <> 'number' or v::numeric not between 1 and 10) then
    perform deny('Semua pernyataan wajib dinilai 1–10');
  end if;
  return new;
end $function$;

-- ---------- hapus permanen oleh pengaju ----------
create policy trips_del_own on public.trips for delete using (owner = (select auth.uid()) and data->>'status' in ('menunggu_atasan', 'menunggu_hcga'));
create policy aset_del_own on public.aset for delete using (owner = (select auth.uid()) and data->>'status' in ('menunggu_atasan', 'menunggu_hcga'));
create policy konsumsi_del_own on public.konsumsi for delete using (owner = (select auth.uid()) and data->>'status' = 'menunggu_hcga');
create policy trainings_del_own on public.trainings for delete using (owner = (select auth.uid()) and data->>'status' in ('menunggu_atasan', 'menunggu_hcga'));
create policy fpk_del_own on public.fpk for delete using (owner = (select auth.uid()) and data->>'status' in ('menunggu_direktur', 'menunggu_hcm', 'menunggu_ta'));
create policy cars_del_own on public.cars for delete using (owner = (select auth.uid()) and data->>'status' in ('menunggu_hcga', 'dijadwalkan')
  and nullif(data->'assign'->>'driverId', '') is null and (data->>'tanggal') || ' ' || (data->>'mulai') > to_char(now() at time zone 'Asia/Jakarta', 'YYYY-MM-DD HH24:MI'));
create policy roomb_del_own on public.roomb for delete using (owner = (select auth.uid()) and data->>'status' in ('menunggu_hcga', 'disetujui')
  and data->>'checkinAt' is null and (data->>'tanggal') || ' ' || (data->>'mulai') > to_char(now() at time zone 'Asia/Jakarta', 'YYYY-MM-DD HH24:MI'));
