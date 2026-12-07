-- 1) Link pendek permanen untuk lampiran: hcga.momiasi.com/f/<kode>
--    Kode acak 10 karakter (±59 bit) per berkas; dibuka lewat edge function 'f' tanpa login.
--    Dokumen karyawan yang dipindah ke Google Drive HC (doc terisi) tidak pernah dibuka lewat link ini.
create or replace function public.kode_acak(n int default 10) returns text language plpgsql volatile set search_path = public, extensions as $$
declare abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'; b bytea := gen_random_bytes(n); r text := '';
begin
  for i in 0..n - 1 loop r := r || substr(abc, 1 + get_byte(b, i) % length(abc), 1); end loop;
  return r;
end $$;
alter table public.uploads add column if not exists kode text;
update public.uploads set kode = public.kode_acak() where kode is null;
alter table public.uploads alter column kode set default public.kode_acak();
alter table public.uploads alter column kode set not null;
create unique index if not exists uploads_kode_idx on public.uploads(kode);

-- 2) Super Admin boleh menyelesaikan ops visit (Kategori B) tanpa reimburse: siap → selesai
do $$ declare d text; lama text; begin
  d := pg_get_functiondef('public.tg_guard()'::regprocedure);
  if position('siap>selesai' in d) > 0 then return; end if;
  lama := $r$      elsif t = 'siap>settlement' then$r$;
  if position(lama in d) = 0 then raise exception 'patch tanpa reimburse gagal: pola tidak ditemukan'; end if;
  d := replace(d, lama, $r$      elsif t = 'siap>selesai' then
        if not is_super() then perform deny('Hanya Super Admin yang boleh menyelesaikan tanpa reimburse'); end if;
        if coalesce(new.data->>'kategori', '') <> 'B' then perform deny('Dinas luar kota dengan CA wajib settlement'); end if;
$r$ || lama);
  execute d;
end $$;
