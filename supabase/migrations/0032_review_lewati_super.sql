-- Probation & kontrak: Super Admin boleh melewati langkah, membatalkan lewati, membuka ulang langkah yang
-- sudah terisi, dan menutup review tanpa Performance Review. Admin GA (HC biasa) tidak boleh melakukan itu.
do $$ declare d text; begin
  d := pg_get_functiondef('public.tg_guard'::regproc);
  if position('Lewati & buka ulang langkah hanya oleh Super Admin' in d) = 0 then
    d := replace(d,
      $a$  elsif tg_table_name = 'profiles' and tg_op = 'UPDATE' and not is_super() and not is_hc() then$a$,
      $b$  elsif tg_table_name = 'reviews' and tg_op = 'UPDATE' and not is_super() then
    if (new.data->'skip', new.data->'arsip', new.data->'tanpaPR') is distinct from (old.data->'skip', old.data->'arsip', old.data->'tanpaPR')
       or (old.data->>'status' = 'selesai' and new.data->>'status' = 'berjalan')
       or exists (select 1 from unnest(array['pfb', 'ecr', 'agenda', 'perf', 'keputusan']) as rvk(fld)
                  where jsonb_typeof(old.data->rvk.fld) = 'object' and jsonb_typeof(new.data->rvk.fld) is distinct from 'object') then
      perform deny('Lewati & buka ulang langkah hanya oleh Super Admin'); end if;

  elsif tg_table_name = 'profiles' and tg_op = 'UPDATE' and not is_super() and not is_hc() then$b$);
    if position('Lewati & buka ulang langkah hanya oleh Super Admin' in d) = 0 then raise exception 'pola tg_guard tidak ditemukan'; end if;
    execute d;
  end if;
end $$;
