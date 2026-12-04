-- Perjalanan dinas: tahap pengembalian dana setelah settlement / reimburse diverifikasi HCGA.
-- settlement > pengembalian (HCGA verifikasi) · pengembalian > selesai (pemohon: tidak ada pengembalian)
-- pengembalian > cek_kembali (pemohon kirim nominal, alasan, bukti transfer) · cek_kembali > selesai / pengembalian (HCGA)
do $$ declare d text; a text; b text; begin
  d := pg_get_functiondef('public.tg_guard()'::regprocedure);
  a := $r$array['status', 'log', 'settlement'], 'Data pengajuan tidak boleh diubah setelah diajukan'$r$;
  if position(a in d) = 0 then raise exception 'patch pengembalian gagal: kunci pemohon'; end if;
  d := replace(d, a, $r$array['status', 'log', 'settlement', 'kembali'], 'Data pengajuan tidak boleh diubah setelah diajukan'$r$);
  b := $r$'pemesanan>siap', 'settlement>selesai', 'settlement>siap')$r$;
  if position(b in d) = 0 then raise exception 'patch pengembalian gagal: cabang HCGA'; end if;
  d := replace(d, b, $r$'pemesanan>siap', 'settlement>selesai', 'settlement>siap', 'settlement>pengembalian', 'cek_kembali>selesai', 'cek_kembali>pengembalian')$r$);
  a := $r$      elsif t = 'siap>settlement' then$r$;
  if position(a in d) = 0 then raise exception 'patch pengembalian gagal: cabang settlement'; end if;
  d := replace(d, a, $r$      elsif t in ('pengembalian>selesai', 'pengembalian>cek_kembali') then
        if me not in (own, coalesce(nullif(new.data->>'caPic', '')::uuid, own)) and not is_hc() then perform deny('Pengembalian dana dikonfirmasi oleh pemohon / penerima CA'); end if;
        if n = 'cek_kembali' and coalesce((new.data->'kembali'->>'nominal')::numeric, 0) <= 0 then perform deny('Isi nominal pengembalian'); end if;
        if (new.data->'kembali'->>'diterimaAt') is not null and not is_hc() then perform deny('Konfirmasi dana diterima hanya oleh HCGA'); end if;
$r$ || a);
  execute d;
end $$;
