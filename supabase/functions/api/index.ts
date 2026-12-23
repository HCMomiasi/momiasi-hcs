// Momiasi HCS · API baca-saja untuk sistem lain (MOTION ERP).
// Dokumentasi: api/openapi.yaml & api/panduan.html (ubah bersamaan dengan file ini).
// Kunci API: header X-API-Key. Yang disimpan hanya hash SHA-256-nya, di private_config key 'api_kunci':
//   { "<nama klien>": { "hash": "<hex>", "aktif": true, "dibuat": "<iso>" } }
// Sengaja tanpa header CORS: kunci hanya boleh dipakai dari server, bukan dari browser.
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const out = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const salah = (s: number, kode: string, pesan: string) => out({ error: { kode, pesan } }, s);
type R = Record<string, any>;

const iso = (ms: unknown) => typeof ms === 'number' && ms > 0 ? new Date(ms).toISOString() : null;
const tgl = (v: unknown) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}/.test(v) ? v.slice(0, 10) : null;
const num = (v: unknown) => typeof v === 'number' && isFinite(v) ? v : (typeof v === 'string' && v.trim() !== '' && isFinite(+v) ? +v : null);
const daftar = (v: unknown) => Array.isArray(v) ? v.map(x => String(x ?? '').trim()).filter(Boolean) : (typeof v === 'string' && v.trim() ? [v.trim()] : []);
/* tanggal hari ini di WIB, sama seperti TODAY di aplikasi */
const hariIni = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
/* status tampilan: 'siap' dipecah jadi siap / dinas / perlu_settle menurut tanggal (sama dengan tstat di app) */
const stDinas = (t: R) => { if (t.status !== 'siap') return t.status; const d = hariIni(); return d < t.berangkat ? 'siap' : d <= t.pulang ? 'dinas' : 'perlu_settle'; };
const str = (v: unknown) => typeof v === 'string' && v.trim() ? v.trim() : null;

const ST_DINAS: R = { menunggu_atasan: 'Menunggu atasan', menunggu_hcga: 'Menunggu HCGA', pemesanan: 'Pemesanan tiket & CA', siap: 'Siap berangkat', dinas: 'Sedang dinas', perlu_settle: 'Perlu settlement', settlement: 'Verifikasi settlement', finance: 'Proses Finance', pengembalian: 'Konfirmasi pengembalian dana', cek_kembali: 'Verifikasi pengembalian', selesai: 'Selesai', ditolak: 'Ditolak', dibatalkan: 'Dibatalkan' };
const ST_BELI: R = { menunggu_atasan: 'Menunggu atasan', menunggu_hcga: 'Menunggu HCGA', proses_beli: 'Proses pembelian', dipesan: 'Dipesan', diterima: 'Diterima GA', diserahkan: 'Menunggu konfirmasi terima', selesai: 'Selesai', ditolak: 'Ditolak', dibatalkan: 'Dibatalkan' };
const ST_FPK: R = { menunggu_direktur: 'Menunggu Direktur', menunggu_hcm: 'Menunggu HC Manager', menunggu_ta: 'Menunggu TA', mencari: 'Dalam pencarian', terpenuhi: 'Terpenuhi', ditolak: 'Ditolak', dibatalkan: 'Dibatalkan' };

async function sha256(s: string) {
  const b = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
  return Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
}
function samaPersis(a: string, b: string) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }
async function klien(req: Request): Promise<string | null> {
  const k = (req.headers.get('x-api-key') || '').trim();
  if (k.length < 32) return null;
  const h = await sha256(k);
  const { data } = await admin.from('private_config').select('value').eq('key', 'api_kunci').maybeSingle();
  for (const [nama, v] of Object.entries((data?.value || {}) as R)) if (v?.aktif && typeof v.hash === 'string' && samaPersis(v.hash, h)) return nama;
  return null;
}

/* ---------- direktori orang (untuk nama pengaju/atasan) ---------- */
let ORANG: Map<string, R> | null = null;
async function orang() {
  if (ORANG) return ORANG;
  const { data, error } = await admin.from('profiles').select('id, data, updated_at');
  if (error) throw error;
  ORANG = new Map((data || []).map(r => [r.id, { ...r.data, id: r.id, _upd: r.updated_at }]));
  return ORANG;
}
const ref = (id: unknown) => { const u = ORANG?.get(String(id || '')); return u ? { id: u.id, nama: u.nama || null, divisi: u.dept || null, jabatan: u.jabatan || null } : (id ? { id: String(id), nama: null, divisi: null, jabatan: null } : null); };

/* ---------- bentuk data yang dikeluarkan (tanpa gaji, KTP, rekening, nomor HP, bukti, catatan internal) ---------- */
function fKaryawan(u: R, k: R | undefined) {
  return {
    id: u.id, nama: u.nama || null, email: u.email || null, perusahaan: u.company || 'Momiasi Indonesia',
    divisi: u.dept || null, jabatan: u.jabatan || null, posisi: u.posisi || null, level: u.level || null,
    atasan: u.atasan ? ref(u.atasan) : null,
    status_akun: u.akun || 'aktif',
    status_kontrak: k?.statusKontrak || null, tanggal_bergabung: tgl(k?.join), kontrak_mulai: tgl(k?.kontrakMulai),
    kontrak_berakhir: tgl(k?.kontrakAkhir), probation_berakhir: tgl(k?.probAkhir), tanggal_keluar: tgl(k?.keluar?.tgl ?? k?.keluar),
    diperbarui: u._upd || null,
  };
}
function fDinas(t: R, upd: string) {
  const st = t.settlement, status = stDinas(t);
  return {
    id: t.id, nomor: t.no || null, karyawan: ref(t.userId),
    kategori: t.kategori || null, kategori_label: t.kategori === 'B' ? 'Kunjungan operasional (dalam kota)' : 'Perjalanan dinas',
    tujuan: t.tujuan || null, lokasi: t.lokasi && typeof t.lokasi === 'object' ? { alamat: str(t.lokasi.alamat), lat: num(t.lokasi.lat), lng: num(t.lokasi.lng) } : (str(t.lokasi) ? { alamat: str(t.lokasi), lat: null, lng: null } : null), wilayah: t.wilayah || null, negara: t.negara || null,
    kegiatan: t.kegiatan || null, keperluan: t.keperluan || null,
    berangkat: tgl(t.berangkat), pulang: tgl(t.pulang),
    peserta: Array.isArray(t.peserta) ? t.peserta.filter(Boolean).map(ref) : [],
    transportasi: {
      berangkat: { moda: t.moda || null, kendaraan: t.modaKet || null },
      pulang: t.modaPulang ? { moda: t.modaPulang, kendaraan: t.modaPulangKet || null } : { moda: t.moda || null, kendaraan: t.modaKet || null },
    },
    perlu_hotel: !!t.hotel,
    status: status || null, status_label: ST_DINAS[status] || status || null,
    uang_muka: { nominal: num(t.ca) ?? 0, dibayar_pada: iso(t.caPaidAt) },
    settlement: st ? {
      diajukan_pada: iso(st.at), diverifikasi_pada: iso(st.verifiedAt),
      total: (Array.isArray(st.items) ? st.items : []).reduce((a: number, x: R) => a + (num(x.nominal) || 0), 0),
      dibayar: num(st.dibayar),
      rincian: (Array.isArray(st.items) ? st.items : []).map((x: R) => ({ keterangan: x.ket || null, nominal: num(x.nominal) ?? 0 })),
    } : null,
    diperbarui: upd,
  };
}
function fBeli(a: R, upd: string) {
  const qty = num(a.qty) ?? 0, harga = num(a.harga) ?? 0;
  return {
    id: a.id, nomor: a.no || null, tanggal: tgl(a.tanggal), pengaju: ref(a.userId),
    kategori: a.kategori || null, nama_barang: a.nama || null, jumlah: qty, harga_satuan: harga, estimasi_total: qty * harga,
    keperluan: a.keperluan || null, tautan: str(a.link),
    status: a.status || null, status_label: ST_BELI[a.status] || a.status || null,
    pembelian: a.beli ? { vendor: str(a.beli.vendor), total: num(a.beli.total), nomor_order: str(a.beli.order), estimasi_tiba: tgl(a.beli.eta) } : null,
    penerimaan: a.terima ? { kode_aset: str(a.terima.kode), kondisi: str(a.terima.kondisi), diterima_pada: iso(a.terima.at) } : null,
    diserahkan_pada: iso(a.serahAt),
    diperbarui: upd,
  };
}
function fFpk(f: R, upd: string) {
  return {
    id: f.id, nomor: f.no || null, tanggal_permintaan: tgl(f.tglMinta), pengaju: ref(f.userId),
    perusahaan: f.company || null, divisi: f.dept || null, jabatan: f.jabatan || null, level: f.level || null,
    jumlah: num(f.jumlah) ?? 0, status_kepegawaian: f.statusPeg || null, deadline: tgl(f.deadline),
    alasan: f.alasan || null, pendidikan: f.pendidikan || null, pengalaman: f.pengalaman || null,
    deskripsi_pekerjaan: daftar(f.jobdesc), kualifikasi: daftar(f.kualifikasi),
    dibuat_manual: !!f.manual,
    status: f.status || null, status_label: ST_FPK[f.status] || f.status || null,
    diperbarui: upd,
  };
}

/* ---------- sumber per endpoint ---------- */
type Src = { tbl: string; bentuk: (d: R, upd: string) => R; tglKey?: string };
const SUMBER: Record<string, Src> = {
  'perjalanan-dinas': { tbl: 'trips', bentuk: fDinas, tglKey: 'berangkat' },
  'permintaan-pembelian': { tbl: 'aset', bentuk: fBeli, tglKey: 'tanggal' },
  'fpk': { tbl: 'fpk', bentuk: fFpk, tglKey: 'tglMinta' },
};

function halaman(url: URL) {
  const limit = Math.min(Math.max(parseInt(url.searchParams.get('limit') || '100') || 100, 1), 500);
  const offset = Math.max(parseInt(url.searchParams.get('offset') || '0') || 0, 0);
  return { limit, offset };
}
function cekTgl(url: URL, k: string) { const v = url.searchParams.get(k); if (v == null) return undefined; if (!/^\d{4}-\d{2}-\d{2}(T[\d:.]+(Z|[+-]\d{2}:?\d{2})?)?$/.test(v)) throw new Error(`Parameter ${k} harus format YYYY-MM-DD atau ISO 8601`); return v; }

Deno.serve(async req => {
  try {
    if (req.method !== 'GET') return salah(405, 'metode_tidak_didukung', 'API ini hanya untuk membaca data (GET).');
    const url = new URL(req.url);
    const path = url.pathname.replace(/^.*?\/api\/?/, '').replace(/\/+$/, '').split('/').filter(Boolean);
    if (path[0] === 'v1') path.shift();
    if (!path.length || path[0] === 'status') {
      const nama = await klien(req);
      return nama ? out({ ok: true, klien: nama, versi: '1.0.0', waktu_server: new Date().toISOString() }) : salah(401, 'kunci_tidak_valid', 'Header X-API-Key tidak ada atau tidak valid.');
    }
    const nama = await klien(req);
    if (!nama) return salah(401, 'kunci_tidak_valid', 'Header X-API-Key tidak ada atau tidak valid.');
    const [res, id, ...lebih] = path;
    if (lebih.length) return salah(404, 'tidak_ditemukan', 'Alamat tidak dikenal.');
    ORANG = null; await orang();
    console.log(`api ${nama} GET /${path.join('/')}${url.search}`);
    let diubah: string | undefined, dari: string | undefined, sampai: string | undefined;
    try { diubah = cekTgl(url, 'diubah_sejak'); dari = cekTgl(url, 'dari'); sampai = cekTgl(url, 'sampai'); }
    catch (e) { return salah(400, 'parameter_tidak_valid', (e as Error).message); }
    const { limit, offset } = halaman(url);
    const status = url.searchParams.get('status'), divisi = url.searchParams.get('divisi');

    if (res === 'karyawan') {
      const { data: ks, error } = await admin.from('karyawan').select('data, user_id, updated_at');
      if (error) throw error;
      const kMap = new Map((ks || []).filter(k => k.user_id).map(k => [k.user_id, { ...k.data, _upd: k.updated_at }]));
      const baris = [...ORANG!.values()].filter(u => u.akun !== 'menunggu' && u.akun !== 'ditolak').map(u => {
        const k = kMap.get(u.id), o = fKaryawan(u, k);
        if (k?._upd && (!o.diperbarui || k._upd > o.diperbarui)) o.diperbarui = k._upd;
        return o;
      });
      if (id) { const x = baris.find(b => b.id === id); return x ? out({ data: x }) : salah(404, 'tidak_ditemukan', 'Karyawan tidak ditemukan.'); }
      let r = baris;
      if (status) r = r.filter(b => b.status_akun === status);
      if (divisi) r = r.filter(b => (b.divisi || '').toLowerCase() === divisi.toLowerCase());
      if (diubah) r = r.filter(b => b.diperbarui && b.diperbarui >= diubah!);
      r.sort((a, b) => (a.nama || '').localeCompare(b.nama || ''));
      return out({ data: r.slice(offset, offset + limit), total: r.length, limit, offset });
    }

    const s = SUMBER[res];
    if (!s) return salah(404, 'tidak_ditemukan', 'Alamat tidak dikenal. Lihat dokumentasi untuk daftar endpoint.');
    if (id) {
      const { data: row, error } = await admin.from(s.tbl).select('data, updated_at').eq('id', id).maybeSingle();
      if (error) throw error;
      return row ? out({ data: s.bentuk({ ...row.data, id }, row.updated_at) }) : salah(404, 'tidak_ditemukan', 'Data tidak ditemukan.');
    }
    let q = admin.from(s.tbl).select('id, data, updated_at');
    if (diubah) q = q.gte('updated_at', diubah);
    if (status && s.tbl !== 'trips') q = q.eq('data->>status', status);
    const { data: rows, error } = await q;
    if (error) throw error;
    let r = (rows || []).map(x => ({ d: x.data, o: s.bentuk({ ...x.data, id: x.id }, x.updated_at) }));
    if (status && s.tbl === 'trips') r = r.filter(x => x.o.status === status);
    if (divisi) r = r.filter(x => ((x.o.divisi ?? x.o.karyawan?.divisi ?? x.o.pengaju?.divisi) || '').toLowerCase() === divisi.toLowerCase());
    if (s.tglKey && dari) r = r.filter(x => (tgl(x.d[s.tglKey!]) || '') >= dari!.slice(0, 10));
    if (s.tglKey && sampai) r = r.filter(x => (tgl(x.d[s.tglKey!]) || '') <= sampai!.slice(0, 10));
    r.sort((a, b) => String(b.d[s.tglKey!] || '').localeCompare(String(a.d[s.tglKey!] || '')) || String(b.o.nomor || '').localeCompare(String(a.o.nomor || '')));
    return out({ data: r.slice(offset, offset + limit).map(x => x.o), total: r.length, limit, offset });
  } catch (e) {
    console.error('api galat:', e);
    return salah(500, 'galat_server', 'Terjadi kesalahan di server HCS.');
  }
});
