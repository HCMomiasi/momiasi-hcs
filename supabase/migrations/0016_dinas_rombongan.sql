-- Perjalanan dinas: ops visit (kategori B) jadi reimburse, dan PIC bisa mengikutkan peserta lain.
-- 1) Kat. B tidak lewat pemesanan tiket & CA: HCGA menyetujui langsung ke 'siap'.
-- 2) Peserta (data.peserta = array id akun) boleh melihat perjalanan dinasnya (hanya lihat, tidak mengubah).

do $$ declare d text; lama text; begin
  d := pg_get_functiondef('public.tg_guard()'::regprocedure);
  lama := $r$      elsif t in ('menunggu_hcga>pemesanan', 'menunggu_hcga>ditolak', 'pemesanan>siap', 'settlement>selesai', 'settlement>siap') then$r$;
  if position(lama in d) = 0 then raise exception 'patch dinas gagal: cabang HCGA tidak ditemukan'; end if;
  d := replace(d, lama, $r$      elsif t = 'menunggu_hcga>siap' then
        if not is_hc() then perform deny('Tahap ini hanya untuk HCGA'); end if;
        if coalesce(new.data->>'kategori', '') <> 'B' then perform deny('Dinas luar kota harus melalui pemesanan tiket & CA'); end if;
$r$ || lama);
  execute d;
end $$;

drop policy if exists t_sel on public.trips;
create policy t_sel on public.trips for select to authenticated using (
  owner = (select auth.uid()) or ca_pic = (select auth.uid()) or is_hc() or is_manager_of(owner)
  or coalesce(data->'peserta', '[]'::jsonb) ? (select auth.uid())::text
);
