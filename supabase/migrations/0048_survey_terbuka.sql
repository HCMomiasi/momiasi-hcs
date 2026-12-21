-- Survey Leadership Excellence: penilai terbuka lewat link.
-- HC menyalakan data.terbuka pada periode. Siapa pun yang punya akun HCS aktif boleh menilai atasan mana saja di periode itu,
-- masing-masing sekali (baris lead_jawab dengan data.open = true, langsung berisi nilai). Nilainya digabung di laporan.

-- satu orang hanya bisa menilai satu atasan sekali per periode (baik sebagai bawahan maupun penilai terbuka)
create unique index if not exists lead_jawab_unik on public.lead_jawab (periode, owner, (data->>'target'));

drop policy if exists lead_jawab_ins on public.lead_jawab;
create policy lead_jawab_ins on public.lead_jawab for insert to authenticated
  with check ((select public.is_hc()) or owner = (select auth.uid()));

-- security definer: penilai terbuka tidak bisa membaca lead_periode / baris orang lain, tapi trigger perlu memeriksanya
create or replace function public.tg_lead_jawab() returns trigger language plpgsql security definer set search_path = public as $$
declare p jsonb;
begin
  if auth.uid() is null then return new; end if;
  if tg_op = 'INSERT' then
    if new.data->>'uid' = new.data->>'target' then perform deny('Karyawan tidak bisa menilai dirinya sendiri'); end if;
    if coalesce(new.data->>'open', '') = 'true' then
      -- penilai terbuka: dirinya sendiri, periode masih terbuka, atasan memang ada di periode itu, nilai lengkap
      if (new.data->>'uid')::uuid is distinct from auth.uid() then perform deny('Penilaian terbuka hanya untuk diri sendiri'); end if;
      select data into p from lead_periode where id = new.data->>'periodeId';
      if p is null or coalesce(p->>'terbuka', '') <> 'true' then perform deny('Survey ini tidak dibuka untuk umum'); end if;
      if (p->>'batas')::date < (now() at time zone 'Asia/Jakarta')::date then perform deny('Survey ini sudah ditutup'); end if;
      if not exists (select 1 from lead_jawab x where x.periode = new.data->>'periodeId' and x.data->>'target' = new.data->>'target' and coalesce(x.data->>'open', '') <> 'true') then
        perform deny('Atasan ini tidak ada di survey');
      end if;
      if jsonb_typeof(new.data->'s') <> 'array' or jsonb_array_length(new.data->'s') <> 17
         or exists (select 1 from jsonb_array_elements(new.data->'s') v where jsonb_typeof(v) <> 'number' or v::numeric not between 1 and 10) then
        perform deny('Semua 17 pertanyaan wajib dinilai 1–10');
      end if;
      new.data := new.data || jsonb_build_object('judul', p->>'judul', 'batas', p->>'batas');
      return new;
    end if;
    if not is_hc() then perform deny('Hanya HC yang bisa membuka survey'); end if;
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

-- info periode untuk halaman link terbuka (tabel lead_periode hanya bisa dibaca HC):
-- nama, batas, status terbuka, dan daftar atasan yang dinilai. Tidak ada nilai atau nama penilai.
create or replace function public.lead_survey(pid text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare p jsonb;
begin
  if auth.uid() is null then return null; end if;
  select data into p from lead_periode where id = pid;
  if p is null or (coalesce(p->>'terbuka', '') <> 'true' and not is_hc()) then return null; end if;
  return jsonb_build_object('id', pid, 'judul', p->>'judul', 'batas', p->>'batas', 'terbuka', coalesce(p->>'terbuka', '') = 'true',
    'targets', coalesce((select jsonb_agg(distinct x.data->>'target') from lead_jawab x where x.periode = pid and coalesce(x.data->>'open', '') <> 'true'), '[]'::jsonb));
end $$;
revoke execute on function public.lead_survey(text) from public, anon;
grant execute on function public.lead_survey(text) to authenticated;
