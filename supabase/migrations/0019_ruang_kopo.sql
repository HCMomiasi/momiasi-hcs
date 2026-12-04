-- Ruang meeting per lokasi kantor: ruang lama = Head Office, tambah Ruang Meeting Kopo (7 orang).
update public.settings set data = (
  select jsonb_agg(case when r ? 'lok' then r else r || '{"lok":"ho"}' end) from jsonb_array_elements(data) r
) where key = 'rooms';
update public.settings set data = data || '[{"id":"r3","nama":"Ruang Meeting Kopo","kap":7,"fas":"","lok":"kopo"}]'::jsonb
where key = 'rooms' and not exists (select 1 from jsonb_array_elements(data) r where r->>'id' = 'r3');
