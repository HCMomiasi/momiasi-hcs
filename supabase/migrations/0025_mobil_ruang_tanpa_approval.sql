-- Booking ruang meeting & mobil kantor tidak lagi menunggu HCGA:
--  * ruang: boleh langsung 'disetujui' (cek kapasitas & bentrok di tg_guard tetap berlaku);
--    konsumsi meeting (data.konsumsi.status) tetap menunggu persetujuan HCGA
--  * mobil: pemohon memilih mobil kantor yang kosong → langsung 'dijadwalkan'; server menolak bila mobil bentrok / kursi kurang
do $$ declare d text; lama text; begin
  d := pg_get_functiondef('public.tg_guard()'::regprocedure);
  if position('Mobil ini sudah terpakai' in d) > 0 then return; end if;

  lama := $r$    if tg_op = 'INSERT' and n <> 'menunggu_hcga' then perform deny('Booking ruang harus menunggu HCGA'); end if;$r$;
  if position(lama in d) = 0 then raise exception 'patch ruang gagal'; end if;
  d := replace(d, lama, $r$    if tg_op = 'INSERT' and n not in ('menunggu_hcga', 'disetujui') then perform deny('Booking ruang baru harus menunggu HCGA atau langsung disetujui'); end if;
    -- konsumsi meeting tetap disetujui HCGA (di tab Persetujuan); pemesan tidak bisa menyetujuinya sendiri
    if tg_op = 'INSERT' and not is_hc() and coalesce(new.data->'konsumsi'->>'jenis', 'none') <> 'none' then
      new.data := jsonb_set(new.data, '{konsumsi,status}', '"menunggu"');
    end if;$r$);

  lama := $r$    if tg_op = 'INSERT' then
      if n <> 'menunggu_hcga' then perform deny('Booking mobil harus menunggu HCGA'); end if;$r$;
  if position(lama in d) = 0 then raise exception 'patch mobil gagal'; end if;
  d := replace(d, lama, $r$    if n in ('menunggu_driver', 'dijadwalkan') and new.data->'assign'->>'type' = 'kantor'
       and (tg_op = 'INSERT' or o <> n or (new.data->'assign'->>'vehicleId') is distinct from (old.data->'assign'->>'vehicleId')) then
      perform pg_advisory_xact_lock(hashtext('cars:' || coalesce(new.data->'assign'->>'vehicleId', '')));
      if not exists (select 1 from vehicles v where v.id = new.data->'assign'->>'vehicleId') then perform deny('Mobil kantor tidak ditemukan'); end if;
      if coalesce((new.data->>'penumpang')::int, 1) > coalesce((select (v.data->>'kursi')::int from vehicles v where v.id = new.data->'assign'->>'vehicleId'), 99) then perform deny('Kursi mobil ini kurang untuk jumlah penumpang'); end if;
      if exists (select 1 from cars x where x.id <> new.id
                   and x.data->'assign'->>'type' = 'kantor' and x.data->'assign'->>'vehicleId' = new.data->'assign'->>'vehicleId'
                   and x.data->>'status' in ('menunggu_driver', 'dijadwalkan', 'berjalan')
                   and ((x.data->>'tanggal') || ' ' || (x.data->>'mulai')) < (coalesce(nullif(new.data->>'pulang', ''), new.data->>'tanggal') || ' ' || (new.data->>'selesai'))
                   and ((new.data->>'tanggal') || ' ' || (new.data->>'mulai')) < (coalesce(nullif(x.data->>'pulang', ''), x.data->>'tanggal') || ' ' || (x.data->>'selesai'))) then
        perform deny('Mobil ini sudah terpakai di jam tersebut. Pilih mobil lain atau atur transportasi sendiri'); end if;
    end if;
    if tg_op = 'INSERT' then
      if n not in ('menunggu_hcga', 'dijadwalkan') then perform deny('Booking mobil baru harus menunggu HCGA atau langsung dijadwalkan'); end if;
      if n = 'dijadwalkan' and not is_hc() and (coalesce(new.data->'assign'->>'type', '') <> 'kantor' or nullif(new.data->'assign'->>'driverId', '') is not null) then perform deny('Pemohon hanya bisa memilih mobil kantor'); end if;$r$);
  execute d;
end $$;
