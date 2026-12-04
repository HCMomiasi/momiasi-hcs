-- Jadwal mobil kantor untuk semua karyawan aktif: siapa memakai, jam, tujuan, driver.
-- Isi lain booking (keperluan, catatan, biaya, odometer) tetap hanya untuk pemesan, driver & HC (RLS tabel cars tidak berubah).
create or replace function public.jadwal_mobil() returns setof jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', c.id, 'userId', c.data->>'userId', 'tanggal', c.data->>'tanggal', 'pulang', c.data->>'pulang',
    'mulai', c.data->>'mulai', 'selesai', c.data->>'selesai', 'status', c.data->>'status', 'tujuan', c.data->>'tujuan',
    'assign', jsonb_build_object('type', 'kantor', 'vehicleId', c.data->'assign'->>'vehicleId', 'driverId', c.data->'assign'->>'driverId'))
  from cars c
  where my_role() is not null
    and c.data->'assign'->>'type' = 'kantor'
    and c.data->>'status' in ('menunggu_driver', 'dijadwalkan', 'berjalan', 'selesai')
    and coalesce(nullif(c.data->>'pulang', ''), c.data->>'tanggal') >= to_char((now() at time zone 'Asia/Jakarta')::date - 14, 'YYYY-MM-DD')
$$;
revoke execute on function public.jadwal_mobil() from public, anon;
grant execute on function public.jadwal_mobil() to authenticated;
