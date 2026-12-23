-- Ops visit (Kategori B): disetujui HCGA -> Proses Finance -> selesai setelah HC menandai sudah dibayar.
do $$
declare
  f text := pg_get_functiondef('public.tg_guard()'::regprocedure);
  a text := $a$      elsif t in ('menunggu_hcga>siap', 'menunggu_hcga>selesai') then$a$;
  b text := $b$      elsif t = 'menunggu_hcga>selesai' then
        perform deny('Alur ops visit sudah berubah. Muat ulang halaman, lalu setujui lagi');
      elsif t in ('menunggu_hcga>finance', 'finance>selesai') then
        if not is_hc() then perform deny('Tahap ini hanya untuk HCGA'); end if;
        if coalesce(new.data->>'kategori', '') <> 'B' then perform deny('Proses Finance hanya untuk ops visit'); end if;
        if jsonb_typeof(new.data->'settlement'->'disetujui') is distinct from 'number' or (new.data->'settlement'->>'disetujui')::numeric < 0 then perform deny('Nominal yang disetujui belum diisi'); end if;
      elsif t = 'menunggu_hcga>siap' then$b$;
  c text := $c$    if tg_op = 'UPDATE' and (new.data->'appr') is distinct from (old.data->'appr') then
      nv := cek_appr(old.data, new.data);$c$;
begin
  if position('menunggu_hcga>finance' in f) > 0 then return; end if;
  if (length(f) - length(replace(f, a, ''))) / length(a) <> 1 or position(c in f) = 0 then raise exception 'tg_guard tidak sesuai perkiraan, perubahan dibatalkan'; end if;
  f := replace(f, a, b);
  -- sisipkan sekali saja, di bagian trips (kemunculan pertama): nominal yang sudah disetujui tidak boleh diubah pemohon
  f := overlay(f placing $d$    if tg_op = 'UPDATE' and o = 'finance' and not is_hc() then perform deny('Pengajuan sedang diproses Finance'); end if;
$d$ || c from position(c in f) for length(c));
  execute f;
end $$;
