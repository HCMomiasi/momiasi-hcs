-- Data karyawan (Administrasi) + reminder kontrak (TA).
-- Jalankan tepat SEBELUM men-deploy aplikasi versi ini (aplikasi membaca tabel public.karyawan).
-- Direktori seluruh karyawan, termasuk yang belum punya akun. Hanya HC yang bisa melihat semuanya dan mengubah;
-- karyawan hanya membaca barisnya sendiri, atasan hanya baris bawahannya (dipakai form review kontrak).
create table public.karyawan (id text primary key, data jsonb not null,
  user_id uuid generated always as (nullif(data->>'userId', '')::uuid) stored,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create unique index karyawan_user_uq on public.karyawan(user_id) where user_id is not null;
create trigger touch before insert or update on public.karyawan for each row execute function public.tg_touch();

alter table public.karyawan enable row level security;
revoke all on public.karyawan from anon;
grant select, insert, update, delete on public.karyawan to authenticated;
grant all on public.karyawan to service_role;
create policy kr_sel on public.karyawan for select to authenticated
  using ((select public.is_hc()) or user_id = (select auth.uid()) or public.is_manager_of(user_id));
create policy kr_ins on public.karyawan for insert to authenticated with check ((select public.is_hc()));
create policy kr_upd on public.karyawan for update to authenticated using ((select public.is_hc())) with check ((select public.is_hc()));
create policy kr_del on public.karyawan for delete to authenticated using ((select public.is_hc()));

-- pindahkan data kontrak dari profil akun (profil bisa dibaca semua akun) ke tabel ini
insert into public.karyawan(id, data)
select 'kr-' || p.id, jsonb_build_object('id', 'kr-' || p.id, 'userId', p.id, 'statusKontrak', coalesce(p.data->>'statusKontrak', ''),
  'join', p.data->'join', 'kontrakMulai', p.data->'kontrakMulai', 'kontrakAkhir', p.data->'kontrakAkhir', 'probAkhir', p.data->'probAkhir',
  'reminders', '[]'::jsonb, 'log', '[]'::jsonb)
from public.profiles p where p.akun <> 'menunggu';
update public.profiles set data = data - 'statusKontrak' - 'join' - 'kontrakMulai' - 'kontrakAkhir' - 'probAkhir'
where data ?| array['statusKontrak', 'join', 'kontrakMulai', 'kontrakAkhir', 'probAkhir'];

-- akun baru / baru disetujui: sambungkan ke baris dengan email sama, atau buat baris baru
create or replace function public.tg_karyawan_link() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.akun = 'menunggu' or exists (select 1 from karyawan where user_id = new.id) then return new; end if;
  update karyawan set data = jsonb_set(data, '{userId}', to_jsonb(new.id::text))
   where id = (select id from karyawan where user_id is null and coalesce(new.data->>'email', '') <> ''
               and lower(data->>'email') = lower(new.data->>'email') order by created_at limit 1);
  if not found then
    insert into karyawan(id, data) values ('kr-' || new.id, jsonb_build_object('id', 'kr-' || new.id, 'userId', new.id, 'statusKontrak', '',
      'join', null, 'kontrakMulai', null, 'kontrakAkhir', null, 'probAkhir', null, 'reminders', '[]'::jsonb, 'log', '[]'::jsonb))
    on conflict (id) do nothing;
  end if;
  return new;
end $$;
revoke all on function public.tg_karyawan_link() from public, anon, authenticated;
create trigger karyawan_link after insert or update of data on public.profiles for each row execute function public.tg_karyawan_link();

alter publication supabase_realtime add table public.karyawan;
