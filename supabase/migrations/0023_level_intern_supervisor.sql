-- Level jabatan baru: Intern (uang saku dinas luar kota Rp75.000/hari) dan Supervisor (sama dengan Koordinator).
-- Dinas dalam kota (kategori B) tidak per level, jadi Intern ikut tarif yang sama (makan 30rb, transport motor 35rb).
update public.settings set data = data
  || case when data ? 'Intern' then '{}'::jsonb else jsonb_build_object('Intern', jsonb_build_object('jabo', 75000, 'prov', 75000, 'pulau', 75000, 'intl', 75000)) end
  || case when data ? 'Supervisor' or not data ? 'Koordinator' then '{}'::jsonb else jsonb_build_object('Supervisor', data->'Koordinator') end
where key = 'rateA';
