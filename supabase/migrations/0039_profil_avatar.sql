-- Avatar kartun di profil: setiap karyawan boleh mengubah avatar di profilnya sendiri.
-- Sebelumnya karyawan non-HC hanya boleh mengubah 'akun' dan 'hp' di profilnya (policy p_self sudah membatasi ke baris sendiri).
do $$ declare d text; begin
  d := pg_get_functiondef('public.tg_guard'::regproc);
  if position($k$array['akun', 'hp', 'avatar']$k$ in d) = 0 then
    d := replace(d, $a$array['akun', 'hp'], 'Data karyawan hanya diubah HC'$a$, $b$array['akun', 'hp', 'avatar'], 'Data karyawan hanya diubah HC'$b$);
    if position($k$array['akun', 'hp', 'avatar']$k$ in d) = 0 then raise exception 'pola tg_guard tidak ditemukan'; end if;
    execute d;
  end if;
end $$;
