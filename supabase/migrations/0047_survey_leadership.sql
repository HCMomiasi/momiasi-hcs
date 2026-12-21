-- Survey Leadership Excellence (menu Pembelajaran & Pengembangan → Survey).
-- lead_periode : satu baris per periode survey. Hanya HC yang bisa membaca & mengubah.
-- lead_jawab   : satu baris per karyawan penilai (menilai atasan langsungnya). Penilai hanya melihat & mengisi
--                barisnya sendiri, sekali saja; atasan yang dinilai tidak bisa membaca jawaban siapa pun (anonim).
create table if not exists public.lead_periode (id text primary key, data jsonb not null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.lead_jawab (id text primary key, data jsonb not null,
  owner uuid generated always as ((data->>'uid')::uuid) stored,
  periode text generated always as (data->>'periodeId') stored,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index if not exists lead_jawab_owner_idx on public.lead_jawab(owner);
create index if not exists lead_jawab_periode_idx on public.lead_jawab(periode);

alter table public.lead_periode enable row level security;
alter table public.lead_jawab enable row level security;

drop policy if exists lead_periode_all on public.lead_periode;
create policy lead_periode_all on public.lead_periode for all to authenticated using ((select public.is_hc())) with check ((select public.is_hc()));

drop policy if exists lead_jawab_sel on public.lead_jawab;
drop policy if exists lead_jawab_ins on public.lead_jawab;
drop policy if exists lead_jawab_upd on public.lead_jawab;
drop policy if exists lead_jawab_del on public.lead_jawab;
create policy lead_jawab_sel on public.lead_jawab for select to authenticated using ((select public.is_hc()) or owner = (select auth.uid()));
create policy lead_jawab_ins on public.lead_jawab for insert to authenticated with check ((select public.is_hc()));
create policy lead_jawab_upd on public.lead_jawab for update to authenticated using ((select public.is_hc()) or owner = (select auth.uid()));
create policy lead_jawab_del on public.lead_jawab for delete to authenticated using ((select public.is_hc()));

-- HC hanya boleh mengubah batas; penilai hanya boleh mengisi 17 nilai 1–10, sekali
create or replace function public.tg_lead_jawab() returns trigger language plpgsql set search_path = public as $$
begin
  if auth.uid() is null then return new; end if;
  if tg_op = 'INSERT' then
    if new.data->>'uid' = new.data->>'target' then perform deny('Karyawan tidak bisa menilai dirinya sendiri'); end if;
    if jsonb_typeof(new.data->'s') = 'array' then perform deny('Jawaban baru harus kosong'); end if;
    return new;
  end if;
  if is_hc() and old.owner is distinct from auth.uid() then
    perform only_keys(old.data, new.data, array['batas'], 'HC hanya boleh mengubah batas pengisian');
    return new;
  end if;
  perform only_keys(old.data, new.data, array['s', 'at'], 'Penilai hanya boleh mengisi nilai');
  if jsonb_typeof(old.data->'s') = 'array' then perform deny('Penilaian ini sudah dikirim'); end if;
  if jsonb_typeof(new.data->'s') <> 'array' or jsonb_array_length(new.data->'s') <> 17
     or exists (select 1 from jsonb_array_elements(new.data->'s') v where jsonb_typeof(v) <> 'number' or v::numeric not between 1 and 10) then
    perform deny('Semua 17 pertanyaan wajib dinilai 1–10');
  end if;
  return new;
end $$;
drop trigger if exists guard on public.lead_jawab;
create trigger guard before insert or update on public.lead_jawab for each row execute function public.tg_lead_jawab();

do $$ declare t text; begin
  foreach t in array array['lead_periode', 'lead_jawab'] loop
    execute format('drop trigger if exists touch on public.%I', t);
    execute format('create trigger touch before insert or update on public.%I for each row execute function public.tg_touch()', t);
    if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = t) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;
