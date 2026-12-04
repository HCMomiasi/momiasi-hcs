-- Verifikasi 2 langkah (0015) dicabut: hak HC kembali cukup dengan login email + password.
create or replace function public.my_role() returns text language sql stable security definer set search_path = public as
$$ select role from profiles where id = auth.uid() and akun = 'aktif' $$;
create or replace function public.is_hcm() returns boolean language sql stable security definer set search_path = public as
$$ select is_super() or exists (select 1 from profiles where id = auth.uid() and data->>'jabatan' = 'HCGA Manager' and akun = 'aktif') $$;
drop function if exists public.lolos_otp();
-- lepas OTP yang sudah terpasang supaya login tidak lagi meminta kode
delete from auth.mfa_factors;
