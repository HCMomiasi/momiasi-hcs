-- Verifikasi 2 langkah: hak HC (Admin, Super Admin, HCGA Manager) hanya berlaku bila sesi sudah lolos OTP (aal2).
-- Sebelum lolos OTP, akun HC diperlakukan seperti karyawan biasa oleh semua aturan akses.
-- Jalankan BERSAMAAN dengan deploy aplikasi versi ini (sesudahnya akun HC wajib memasang OTP saat masuk).
create or replace function public.lolos_otp() returns boolean language sql stable as
$$ select coalesce(auth.jwt()->>'aal', '') = 'aal2' $$;
create or replace function public.my_role() returns text language sql stable security definer set search_path = public as
$$ select case when role in ('admin', 'superadmin') and not lolos_otp() then 'karyawan' else role end from profiles where id = auth.uid() and akun = 'aktif' $$;
create or replace function public.is_hcm() returns boolean language sql stable security definer set search_path = public as
$$ select is_super() or (lolos_otp() and exists (select 1 from profiles where id = auth.uid() and data->>'jabatan' = 'HCGA Manager' and akun = 'aktif')) $$;
revoke execute on function public.lolos_otp() from public, anon;
grant execute on function public.lolos_otp() to authenticated;
