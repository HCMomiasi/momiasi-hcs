-- Performance Management · kanban board (trial tim HC).
-- pm_boards : board (nama, deskripsi, ikon, warna, anggota, kolom, label, isian kartu khusus). pm_cards : kartu pekerjaan (PIC, tenggat, prioritas, label, checklist, komentar, lampiran).
-- Selama trial hanya tim HC (admin / superadmin) yang bisa membaca & mengubah.
create table if not exists public.pm_boards (id text primary key, data jsonb not null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.pm_cards (id text primary key, data jsonb not null,
  board text generated always as (data->>'boardId') stored,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index if not exists pm_cards_board_idx on public.pm_cards(board);

alter table public.pm_boards enable row level security;
alter table public.pm_cards enable row level security;
drop policy if exists pm_boards_all on public.pm_boards;
drop policy if exists pm_cards_all on public.pm_cards;
create policy pm_boards_all on public.pm_boards for all to authenticated using ((select public.is_hc())) with check ((select public.is_hc()));
create policy pm_cards_all on public.pm_cards for all to authenticated using ((select public.is_hc())) with check ((select public.is_hc()));

-- board awal untuk tim HCGA
insert into public.pm_boards (id, data) values ('pb1', jsonb_build_object('id', 'pb1', 'nama', 'Tim HCGA',
  'deskripsi', 'Pekerjaan harian tim HCGA.', 'ikon', 'kanban', 'warna', 'teal', 'anggota', '[]'::jsonb, 'isian', '[]'::jsonb,
  'kolom', jsonb_build_array(jsonb_build_object('id','kl1','nama','Belum mulai'), jsonb_build_object('id','kl2','nama','Dikerjakan'), jsonb_build_object('id','kl3','nama','Review atasan'), jsonb_build_object('id','kl4','nama','Selesai')),
  'labels', jsonb_build_array(jsonb_build_object('id','lb1','nama','Rekrutmen','warna','teal'), jsonb_build_object('id','lb2','nama','GA','warna','blue'), jsonb_build_object('id','lb3','nama','Training','warna','berry'), jsonb_build_object('id','lb4','nama','Admin','warna','gray'), jsonb_build_object('id','lb5','nama','Mendesak','warna','red')),
  'dibuat', jsonb_build_object('at', (extract(epoch from now()) * 1000)::bigint)))
on conflict (id) do nothing;

do $$ declare t text; begin
  foreach t in array array['pm_boards', 'pm_cards'] loop
    execute format('drop trigger if exists touch on public.%I', t);
    execute format('create trigger touch before insert or update on public.%I for each row execute function public.tg_touch()', t);
    if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = t) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;
