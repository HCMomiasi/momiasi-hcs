-- Survey Leadership Excellence jadi form publik: siapa pun bisa mengisi lewat link tanpa akun HCS.
-- Periode menyimpan daftar atasan yang bisa dinilai (data.targets). Pengisi menulis nama, memilih atasan, lalu menilai.
-- Jawaban disimpan lewat fungsi di bawah (bukan insert langsung), dengan data.publik = true dan tanpa uid.
-- HC melihat nama + atasan yang dinilai; nilai per orang tidak ditampilkan di aplikasi.

-- baris publik dibuat oleh lead_publik_kirim (security definer); insert langsung dari klien tetap ditolak RLS (owner kosong)
create or replace function public.tg_lead_jawab() returns trigger language plpgsql security definer set search_path = public as $$
declare p jsonb;
begin
  if auth.uid() is null then return new; end if;
  if tg_op = 'INSERT' then
    if coalesce(new.data->>'publik', '') = 'true' then
      return new;
    end if;
    if new.data->>'uid' = new.data->>'target' then perform deny('Karyawan tidak bisa menilai dirinya sendiri'); end if;
    if coalesce(new.data->>'open', '') = 'true' then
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

-- info untuk halaman form publik: nama periode, batas, apakah masih dibuka, dan atasan yang bisa dinilai (nama, jabatan, divisi saja)
create or replace function public.lead_publik(pid text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare p jsonb;
begin
  select data into p from lead_periode where id = pid;
  if p is null or coalesce(p->>'terbuka', '') <> 'true' then return null; end if;
  return jsonb_build_object('id', pid, 'judul', p->>'judul', 'batas', p->>'batas',
    'buka', (p->>'batas')::date >= (now() at time zone 'Asia/Jakarta')::date,
    'targets', coalesce((select jsonb_agg(jsonb_build_object('id', pr.id, 'nama', pr.data->>'nama', 'jabatan', pr.data->>'jabatan', 'dept', pr.data->>'dept') order by pr.data->>'nama')
      from profiles pr where pr.id::text in (select jsonb_array_elements_text(coalesce(p->'targets', '[]'::jsonb)))), '[]'::jsonb));
end $$;

-- kirim jawaban form publik; satu nama hanya bisa menilai satu atasan sekali per periode
create or replace function public.lead_publik_kirim(pid text, nama text, target text, s jsonb) returns text
language plpgsql volatile security definer set search_path = public as $$
declare p jsonb; nm text := btrim(coalesce(nama, '')); nid text := 'lj' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 12);
begin
  select data into p from lead_periode where id = pid;
  if p is null or coalesce(p->>'terbuka', '') <> 'true' then perform deny('Survey ini tidak ditemukan atau sudah tidak dibuka'); end if;
  if (p->>'batas')::date < (now() at time zone 'Asia/Jakarta')::date then perform deny('Survey ini sudah ditutup'); end if;
  if length(nm) < 2 or length(nm) > 80 then perform deny('Isi nama lengkap Anda'); end if;
  if not coalesce(p->'targets', '[]'::jsonb) ? coalesce(target, '') then perform deny('Pilih atasan yang ada di daftar'); end if;
  if jsonb_typeof(s) <> 'array' or jsonb_array_length(s) <> 17
     or exists (select 1 from jsonb_array_elements(s) v where jsonb_typeof(v) <> 'number' or v::numeric not in (1, 2, 3, 4, 5, 6, 7, 8, 9, 10)) then
    perform deny('Semua 17 pertanyaan wajib dinilai 1–10');
  end if;
  if exists (select 1 from lead_jawab x where x.periode = pid and x.data->>'target' = target and lower(btrim(x.data->>'nama')) = lower(nm)) then
    perform deny('Nama ini sudah menilai atasan tersebut');
  end if;
  insert into lead_jawab(id, data) values (nid, jsonb_build_object('id', nid, 'periodeId', pid, 'judul', p->>'judul', 'target', target, 'batas', p->>'batas',
    's', s, 'at', (extract(epoch from now()) * 1000)::bigint, 'nama', nm, 'publik', true));
  return nid;
end $$;

revoke execute on function public.lead_publik(text) from public;
revoke execute on function public.lead_publik_kirim(text, text, text, jsonb) from public;
grant execute on function public.lead_publik(text) to anon, authenticated;
grant execute on function public.lead_publik_kirim(text, text, text, jsonb) to anon, authenticated;
