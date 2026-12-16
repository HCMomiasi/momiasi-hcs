-- Ruang Kerja · Kalender Tim.
-- cal_cals   : kalender per fungsi (nama, warna, anggota, kategori acara).
-- cal_events : acara (judul, tanggal & jam / sepanjang hari, berulang, PIC, peserta, pengingat H-1).
-- Sama seperti papan kanban: hanya tim HC (admin / superadmin) yang bisa membaca & mengubah.
create table if not exists public.cal_cals (id text primary key, data jsonb not null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.cal_events (id text primary key, data jsonb not null,
  cal text generated always as (data->>'calId') stored,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index if not exists cal_events_cal_idx on public.cal_events(cal);

alter table public.cal_cals enable row level security;
alter table public.cal_events enable row level security;
drop policy if exists cal_cals_all on public.cal_cals;
drop policy if exists cal_events_all on public.cal_events;
create policy cal_cals_all on public.cal_cals for all to authenticated using ((select public.is_hc())) with check ((select public.is_hc()));
create policy cal_events_all on public.cal_events for all to authenticated using ((select public.is_hc())) with check ((select public.is_hc()));

-- kalender awal untuk tim HCGA
insert into public.cal_cals (id, data) values ('kc1', jsonb_build_object('id', 'kc1', 'nama', 'Kalender HCGA', 'warna', 'teal', 'anggota', '[]'::jsonb,
  'kategori', jsonb_build_array(jsonb_build_object('id','kk1','nama','Rapat'), jsonb_build_object('id','kk2','nama','Deadline'), jsonb_build_object('id','kk3','nama','Event')),
  'dibuat', jsonb_build_object('at', (extract(epoch from now()) * 1000)::bigint)))
on conflict (id) do nothing;

do $$ declare t text; begin
  foreach t in array array['cal_cals', 'cal_events'] loop
    execute format('drop trigger if exists touch on public.%I', t);
    execute format('create trigger touch before insert or update on public.%I for each row execute function public.tg_touch()', t);
    if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = t) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;
