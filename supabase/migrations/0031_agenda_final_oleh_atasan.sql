-- Agenda final probation/PKWT dijadwalkan oleh atasan langsung (bukan HC).
-- Atasan (bukan karyawan yang bersangkutan) boleh mengubah data->'agenda' pada review bawahannya;
-- pengingat & keputusan tetap hanya oleh HC.
do $$ declare d text; lama text; begin
  d := pg_get_functiondef('public.tg_guard()'::regprocedure);
  lama := $r$(new.data - 'ecr' - 'self' - 'pfb' - 'perf' - 'log') is distinct from (old.data - 'ecr' - 'self' - 'pfb' - 'perf' - 'log') then perform deny('Jadwal, pengingat & keputusan hanya oleh HC'); end if;$r$;
  if position(lama in d) = 0 then return; end if;   -- sudah diterapkan
  d := replace(d, lama, $r$(new.data - 'ecr' - 'self' - 'pfb' - 'perf' - 'log' - 'agenda') is distinct from (old.data - 'ecr' - 'self' - 'pfb' - 'perf' - 'log' - 'agenda') then perform deny('Pengingat & keputusan hanya oleh HC'); end if;
    if me = own and (new.data->'agenda') is distinct from (old.data->'agenda') then perform deny('Agenda final dijadwalkan oleh atasan'); end if;$r$);
  execute d;
end $$;
