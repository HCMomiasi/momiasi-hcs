-- Lowongan manual: HC boleh membuat lowongan langsung berstatus 'mencari' tanpa alur approval FPK,
-- ditandai data.manual = true. FPK biasa tetap wajib mulai dari approval Direktur.
do $$ declare d text; begin
  d := pg_get_functiondef('public.tg_guard'::regproc);
  if position('lowongan manual' in d) = 0 then
    d := replace(d,
      $a$if n <> 'menunggu_direktur' then perform deny('FPK harus dimulai dari approval Direktur'); end if;$a$,
      $b$if n <> 'menunggu_direktur' and not (is_hc() and n = 'mencari' and coalesce(new.data->>'manual', '') = 'true') then perform deny('FPK harus dimulai dari approval Direktur'); end if; -- lowongan manual$b$);
    if position('lowongan manual' in d) = 0 then raise exception 'pola tg_guard tidak ditemukan'; end if;
    execute d;
  end if;
end $$;
