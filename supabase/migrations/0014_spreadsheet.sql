-- Spreadsheet cadangan: catat baris yang dihapus (untuk penanda 'Dihapus') + index supaya tarikan data terbaru tiap menit tetap ringan.
-- Hanya service role (edge function ke-sheet) yang bisa membaca.
create table if not exists public.sheet_hapus (tbl text not null, row_id text not null, at timestamptz not null default now(), primary key (tbl, row_id));
alter table public.sheet_hapus enable row level security;
revoke all on public.sheet_hapus from anon, authenticated;
grant all on public.sheet_hapus to service_role;
create or replace function public.tg_sheet_hapus() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into sheet_hapus(tbl, row_id) values (tg_table_name, old.id) on conflict (tbl, row_id) do update set at = now();
  return old;
end $$;
revoke all on function public.tg_sheet_hapus() from public, anon, authenticated;
do $$ declare t text; begin
  foreach t in array array['trips','cars','roomb','aset','fpk','cands','reviews','trainings','onb','evals'] loop
    execute format('drop trigger if exists sheet_hapus on public.%I', t);
    execute format('create trigger sheet_hapus after delete on public.%I for each row execute function public.tg_sheet_hapus()', t);
    execute format('create index if not exists %I on public.%I(updated_at)', t || '_updated_idx', t);
  end loop;
end $$;
