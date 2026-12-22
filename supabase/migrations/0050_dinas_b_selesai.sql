-- Dinas Kategori B: persetujuan HCGA langsung menyelesaikan pengajuan (reimburse dibayar saat disetujui, tanpa settlement).
-- Guard lama hanya mengenal menunggu_hcga>siap, sehingga persetujuan dari aplikasi ditolak.
do $$
declare
  f text := pg_get_functiondef('public.tg_guard()'::regprocedure);
  a text := 'elsif t = ''menunggu_hcga>siap'' then';
  b text := 'elsif t in (''menunggu_hcga>siap'', ''menunggu_hcga>selesai'') then';
begin
  if position(b in f) > 0 then return; end if;
  if (length(f) - length(replace(f, a, ''))) / length(a) <> 1 then raise exception 'tg_guard tidak sesuai perkiraan, perubahan dibatalkan'; end if;
  execute replace(f, a, b);
end $$;
