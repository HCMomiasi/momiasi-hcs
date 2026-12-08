-- Assessment 360° karyawan (Lead / Colleagues / Superior), dikelola Admin GA (HC).
-- a360  : satu baris per karyawan yang dinilai. Hanya HC yang bisa membaca & mengubah.
-- a360j : satu baris jawaban per penilai. Penilai hanya melihat & mengisi barisnya sendiri, sekali saja;
--         karyawan yang dinilai dan atasannya tidak bisa membaca jawaban orang lain (anonim).
create table if not exists public.a360 (id text primary key, data jsonb not null,
  owner uuid generated always as ((data->>'userId')::uuid) stored,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.a360j (id text primary key, data jsonb not null,
  owner uuid generated always as ((data->>'uid')::uuid) stored,
  sesi text generated always as (data->>'sesiId') stored,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index if not exists a360_owner_idx on public.a360(owner);
create index if not exists a360j_owner_idx on public.a360j(owner);
create index if not exists a360j_sesi_idx on public.a360j(sesi);

alter table public.a360 enable row level security;
alter table public.a360j enable row level security;

drop policy if exists a360_all on public.a360;
create policy a360_all on public.a360 for all to authenticated using ((select public.is_hc())) with check ((select public.is_hc()));

drop policy if exists a360j_sel on public.a360j;
drop policy if exists a360j_ins on public.a360j;
drop policy if exists a360j_upd on public.a360j;
drop policy if exists a360j_del on public.a360j;
create policy a360j_sel on public.a360j for select to authenticated using ((select public.is_hc()) or owner = (select auth.uid()));
create policy a360j_ins on public.a360j for insert to authenticated with check ((select public.is_hc()));
create policy a360j_upd on public.a360j for update to authenticated using ((select public.is_hc()) or owner = (select auth.uid()));
create policy a360j_del on public.a360j for delete to authenticated using ((select public.is_hc()));

-- penilai hanya boleh mengisi nilai & komentar, sekali, dengan nilai 1–10 untuk setiap pernyataan
create or replace function public.tg_a360j() returns trigger language plpgsql set search_path = public as $$
begin
  if auth.uid() is null then return new; end if;
  if tg_op = 'INSERT' then
    if new.data->>'uid' = new.data->>'target' then perform deny('Karyawan tidak bisa menilai dirinya sendiri'); end if;
    return new;
  end if;
  if is_hc() and old.owner is distinct from auth.uid() then
    perform only_keys(old.data, new.data, array['batas'], 'HC hanya boleh mengubah batas pengisian');
    return new;
  end if;
  perform only_keys(old.data, new.data, array['s', 'kuat', 'masukan', 'at'], 'Penilai hanya boleh mengisi nilai dan komentar');
  if jsonb_typeof(old.data->'s') = 'array' then perform deny('Penilaian ini sudah dikirim'); end if;
  if jsonb_typeof(new.data->'s') <> 'array' or exists (select 1 from jsonb_array_elements(new.data->'s') v where jsonb_typeof(v) <> 'number' or v::numeric not between 1 and 10) then
    perform deny('Semua pernyataan wajib dinilai 1–10');
  end if;
  return new;
end $$;
drop trigger if exists guard on public.a360j;
create trigger guard before insert or update on public.a360j for each row execute function public.tg_a360j();

do $$ declare t text; begin
  foreach t in array array['a360', 'a360j'] loop
    execute format('drop trigger if exists touch on public.%I', t);
    execute format('create trigger touch before insert or update on public.%I for each row execute function public.tg_touch()', t);
    if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = t) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;
