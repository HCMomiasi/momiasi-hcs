-- Pengajuan konsumsi mendadak (di luar meeting): karyawan ajukan → HCGA setujui & pesan (dipesan) → HCGA antar (selesai).
create table if not exists public.konsumsi (id text primary key, data jsonb not null,
  owner uuid generated always as ((data->>'userId')::uuid) stored,
  status text generated always as (data->>'status') stored,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index if not exists konsumsi_owner_idx on public.konsumsi(owner);
create index if not exists konsumsi_updated_idx on public.konsumsi(updated_at);

drop trigger if exists touch on public.konsumsi;
create trigger touch before insert or update on public.konsumsi for each row execute function public.tg_touch();

alter table public.konsumsi enable row level security;
drop policy if exists k_sel on public.konsumsi;
create policy k_sel on public.konsumsi for select to authenticated using (owner = (select auth.uid()) or (select is_hc()));
drop policy if exists k_ins on public.konsumsi;
create policy k_ins on public.konsumsi for insert to authenticated with check (owner = (select auth.uid()));
drop policy if exists k_upd on public.konsumsi;
create policy k_upd on public.konsumsi for update to authenticated using (owner = (select auth.uid()) or (select is_hc()));
drop policy if exists konsumsi_del on public.konsumsi;
create policy konsumsi_del on public.konsumsi for delete to authenticated using ((select public.is_hc()));

-- aturan status di tg_guard (cabang baru sebelum 'fpk')
do $$ declare d text; lama text; begin
  d := pg_get_functiondef('public.tg_guard()'::regprocedure);
  if position($r$tg_table_name = 'konsumsi'$r$ in d) > 0 then return; end if;
  lama := $r$  elsif tg_table_name = 'fpk' then$r$;
  if position(lama in d) = 0 then raise exception 'patch konsumsi gagal: cabang fpk tidak ditemukan'; end if;
  d := replace(d, lama, $r$  elsif tg_table_name = 'konsumsi' then
    if tg_op = 'UPDATE' and not is_hc() then perform only_keys(old.data, new.data, array['status', 'log'], 'Pemohon hanya boleh membatalkan pengajuan'); end if;
    if tg_op = 'INSERT' then
      if n <> 'menunggu_hcga' then perform deny('Pengajuan konsumsi harus menunggu HCGA'); end if;
    elsif o <> n then
      if t in ('menunggu_hcga>dipesan', 'menunggu_hcga>ditolak', 'dipesan>selesai') then
        if not is_hc() then perform deny('Tahap ini hanya untuk HCGA'); end if;
      elsif t = 'menunggu_hcga>dibatalkan' then
        if me <> own then perform deny('Hanya pemohon yang boleh membatalkan'); end if;
      else perform deny('Perubahan status konsumsi tidak sah: ' || t); end if;
    end if;

$r$ || lama);
  execute d;
end $$;
drop trigger if exists guard on public.konsumsi;
create trigger guard before insert or update on public.konsumsi for each row execute function public.tg_guard();

-- spreadsheet cadangan: catat penghapusan
drop trigger if exists sheet_hapus on public.konsumsi;
create trigger sheet_hapus after delete on public.konsumsi for each row execute function public.tg_sheet_hapus();

-- realtime
do $$ begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'konsumsi') then
    alter publication supabase_realtime add table public.konsumsi;
  end if;
end $$;
