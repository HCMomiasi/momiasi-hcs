-- Performance Management · Career Movement (promosi / demosi).
-- karir       : satu baris per pengajuan. Dibaca HC, pengaju, dan orang di data.akses (penilai & peserta calibration).
--               Kandidat TIDAK bisa membaca baris ini (nilai & evaluasi kandidat lain tetap rahasia).
-- karir_nilai : isian penilai (nilai assessment per kandidat / evaluasi calibration). Penilai hanya mengisi barisnya sendiri.
-- karir_surat : surat penawaran / pemberitahuan / kontrak baru. Hanya HC dan karyawan yang bersangkutan.
create table if not exists public.karir (id text primary key, data jsonb not null,
  owner uuid generated always as ((data->>'userId')::uuid) stored,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.karir_nilai (id text primary key, data jsonb not null,
  owner uuid generated always as ((data->>'uid')::uuid) stored,
  karir text generated always as (data->>'karirId') stored,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.karir_surat (id text primary key, data jsonb not null,
  owner uuid generated always as ((data->>'kandidat')::uuid) stored,
  karir text generated always as (data->>'karirId') stored,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index if not exists karir_owner_idx on public.karir(owner);
create index if not exists karir_nilai_karir_idx on public.karir_nilai(karir);
create index if not exists karir_nilai_owner_idx on public.karir_nilai(owner);
create index if not exists karir_surat_owner_idx on public.karir_surat(owner);
alter table public.karir enable row level security;
alter table public.karir_nilai enable row level security;
alter table public.karir_surat enable row level security;

-- baris karir sebuah isian (melewati RLS, hanya dipakai di dalam aturan)
create or replace function public.km_karir(kid text) returns jsonb language sql stable security definer set search_path = public as $$
  select data from karir where id = kid $$;
revoke execute on function public.km_karir(text) from public, anon;

create policy karir_sel on public.karir for select to authenticated using ((select is_hc()) or owner = (select auth.uid()) or data->'akses' ? (select auth.uid())::text);
create policy karir_ins on public.karir for insert to authenticated with check (owner = (select auth.uid()) and data->>'status' = 'menunggu_hc'
  and ((select is_hc()) or exists (select 1 from profiles p where p.id = (select auth.uid()) and p.level in ('Manager', 'Direktur'))));
create policy karir_upd on public.karir for update to authenticated using ((select is_hc()) or (owner = (select auth.uid()) and data->>'status' = 'menunggu_hc'));
create policy karir_del on public.karir for delete to authenticated using ((select is_hc()) or (owner = (select auth.uid()) and data->>'status' = 'menunggu_hc'));

create policy karir_nilai_sel on public.karir_nilai for select to authenticated using ((select is_hc()) or owner = (select auth.uid())
  or exists (select 1 from karir k where k.id = karir_nilai.karir and (k.owner = (select auth.uid()) or (k.data->'akses' ? (select auth.uid())::text and k.data->>'status' <> 'assessment'))));
create policy karir_nilai_ins on public.karir_nilai for insert to authenticated with check (owner = (select auth.uid()));
create policy karir_nilai_upd on public.karir_nilai for update to authenticated using (owner = (select auth.uid()));
create policy karir_nilai_del on public.karir_nilai for delete to authenticated using ((select is_hc()));

create policy karir_surat_sel on public.karir_surat for select to authenticated using ((select is_hc()) or owner = (select auth.uid()));
create policy karir_surat_ins on public.karir_surat for insert to authenticated with check ((select is_hc()));
create policy karir_surat_upd on public.karir_surat for update to authenticated using ((select is_hc()) or owner = (select auth.uid()));
create policy karir_surat_del on public.karir_surat for delete to authenticated using ((select is_hc()));

-- pengaju (bukan HC) hanya boleh mengubah isian pengajuan atau membatalkan, selama menunggu HC
create or replace function public.tg_karir() returns trigger language plpgsql security definer set search_path = public as $$
declare isi text[] := array['jenis', 'tujuan', 'alasan', 'kandidat', 'komponen', 'lampiran', 'log', 'status'];
begin
  if auth.uid() is null or is_hc() then return new; end if;
  if tg_op = 'INSERT' then
    if coalesce(jsonb_array_length(new.data->'akses'), 0) > 0 or new.data ? 'asm' or new.data ? 'kal' or new.data ? 'adm' then perform deny('Pengajuan baru belum boleh berisi tahap HC'); end if;
    return new;
  end if;
  if (new.data - isi) is distinct from (old.data - isi) then perform deny('Pengaju hanya boleh mengubah isian pengajuan'); end if;
  if new.data->>'status' not in ('menunggu_hc', 'dibatalkan') then perform deny('Status hanya bisa diubah HC'); end if;
  return new;
end $$;
drop trigger if exists guard on public.karir;
create trigger guard before insert or update on public.karir for each row execute function public.tg_karir();

-- penilai hanya mengisi komponen yang ditugaskan kepadanya, selama tahapnya berjalan
create or replace function public.tg_karir_nilai() returns trigger language plpgsql security definer set search_path = public as $$
declare k jsonb; kom text := new.data->>'kom'; me text := auth.uid()::text;
begin
  if auth.uid() is null then return new; end if;
  if tg_op = 'UPDATE' and (new.data - array['s', 'catatan', 'file', 'teks', 'pilih', 'at']) is distinct from (old.data - array['s', 'catatan', 'file', 'teks', 'pilih', 'at']) then perform deny('Hanya nilai & catatan yang bisa diubah'); end if;
  if new.data->>'uid' is distinct from me then perform deny('Isian hanya atas nama sendiri'); end if;
  k := km_karir(new.data->>'karirId');
  if k is null then perform deny('Pengajuan tidak ditemukan'); end if;
  if kom = 'kal' then
    if k->>'status' <> 'kalibrasi' or not coalesce(k->'kal'->'peserta' ? me, false) then perform deny('Calibration sudah ditutup atau Anda bukan peserta'); end if;
    if exists (select 1 from jsonb_array_elements_text(coalesce(new.data->'pilih', '[]')) x where not k->'kandidat' ? x) then perform deny('Kandidat tidak dikenal'); end if;
  else
    if k->>'status' <> 'assessment' or not coalesce((k->'asm'->kom->>'aktif')::boolean, false) or not coalesce(k->'asm'->kom->'penilai' ? me, false) then perform deny('Assessment sudah ditutup atau Anda bukan penilai komponen ini'); end if;
    if not k->'kandidat' ? (new.data->>'kandidat') then perform deny('Kandidat tidak dikenal'); end if;
    if jsonb_typeof(new.data->'s') <> 'number' or (new.data->>'s')::numeric not between 1 and 10 then perform deny('Nilai harus 1–10'); end if;
  end if;
  return new;
end $$;
drop trigger if exists guard on public.karir_nilai;
create trigger guard before insert or update on public.karir_nilai for each row execute function public.tg_karir_nilai();

-- karyawan hanya menandatangani / menolak suratnya sendiri, sekali
create or replace function public.tg_karir_surat() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or is_hc() or tg_op = 'INSERT' then return new; end if;
  perform only_keys(old.data, new.data, array['resp', 'ttd', 'respAt', 'alasanTolak'], 'Karyawan hanya boleh menandatangani atau menolak');
  if old.data->>'resp' <> 'menunggu' then perform deny('Surat ini sudah ditanggapi'); end if;
  if new.data->>'resp' = 'setuju' and coalesce(new.data->>'ttd', '') = '' then perform deny('Tanda tangan wajib'); end if;
  if new.data->>'resp' = 'tolak' and not (old.data->>'jenis' = 'offer' and old.data->>'karirJenis' = 'promosi') then perform deny('Surat ini tidak bisa ditolak'); end if;
  if new.data->>'resp' not in ('setuju', 'tolak') then perform deny('Tanggapan tidak sah'); end if;
  return new;
end $$;
drop trigger if exists guard on public.karir_surat;
create trigger guard before insert or update on public.karir_surat for each row execute function public.tg_karir_surat();

do $$ declare t text; begin
  foreach t in array array['karir', 'karir_nilai', 'karir_surat'] loop
    execute format('drop trigger if exists touch on public.%I', t);
    execute format('create trigger touch before insert or update on public.%I for each row execute function public.tg_touch()', t);
    if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = t) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;
revoke execute on function public.tg_karir(), public.tg_karir_nilai(), public.tg_karir_surat() from public, anon, authenticated;
