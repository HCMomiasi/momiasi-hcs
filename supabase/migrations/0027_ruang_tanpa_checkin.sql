-- Ruang meeting tanpa check-in: booking yang disetujui tetap memegang ruangan sampai jam selesai
-- (sebelumnya ruangan dilepas bila pemesan tidak check-in 15 menit setelah mulai).
do $$ declare d text; lama text; begin
  d := pg_get_functiondef('public.tg_guard()'::regprocedure);
  lama := E'\n                 and not (x.status = ''disetujui'' and x.data->>''checkinAt'' is null and ((x.tanggal || '' '' || (x.data->>''mulai''))::timestamp + interval ''15 minutes'') < (now() at time zone ''Asia/Jakarta''))';
  if position(lama in d) = 0 then return; end if;   -- sudah diterapkan
  d := replace(d, lama, '');
  execute d;
end $$;
