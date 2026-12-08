-- Pemesan boleh menyelesaikan meeting lebih awal / memperpanjang (mengubah jam selesai).
-- Cek bentrok & jam selesai > jam mulai di tg_guard tetap berlaku untuk perubahan ini.
do $$ declare d text; lama text; begin
  d := pg_get_functiondef('public.tg_guard()'::regprocedure);
  lama := $r$perform only_keys(old.data, new.data, array['status', 'log', 'checkinAt'], 'Pemesan hanya boleh check-in atau membatalkan');$r$;
  if position(lama in d) = 0 then return; end if;   -- sudah diterapkan
  d := replace(d, lama, $r$perform only_keys(old.data, new.data, array['status', 'log', 'checkinAt', 'selesai'], 'Pemesan hanya boleh membatalkan atau mengubah jam selesai');$r$);
  execute d;
end $$;
