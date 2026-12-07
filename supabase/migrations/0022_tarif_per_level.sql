-- Uang saku dinas kat. A mengikuti level jabatan (Staff, Officer, Koordinator, Manager, Direktur), bukan lagi posisi tarif.
-- Nilai awal disalin dari tarif lama: Staff & Officer = Staff, Koordinator = Lead/Koor, Manager & Direktur = Head.
update public.settings set data = jsonb_build_object(
  'Staff', data->'Staff', 'Officer', data->'Staff', 'Koordinator', data->'Lead/Koor', 'Manager', data->'Head', 'Direktur', data->'Head')
where key = 'rateA' and data ? 'Head';
