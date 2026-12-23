/* ===== utils ===== */
const IS_ARTIFACT = !!window.__HCS_ARTIFACT__;
let ROUTE = '#/';
const NO_FILE_MSG = 'Di link prototype, unduh & cetak dinonaktifkan. Coba lewat file index.html atau di aplikasi final.';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rp = n => 'Rp ' + Math.round(n || 0).toLocaleString('id-ID');
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const TODAY = iso(new Date());
const addDays = (s, n) => { const d = new Date(s + 'T00:00'); d.setDate(d.getDate() + n); return iso(d); };
const BLN = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const BULAN = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const HARI = ['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
const HARIL = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const dt = s => new Date(s + 'T00:00');
const fd = s => { if (!s) return '–'; const d = dt(s); return `${HARI[d.getDay()]}, ${d.getDate()} ${BLN[d.getMonth()]} ${d.getFullYear()}`; };
const fdl = s => { const d = dt(s); return `${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`; };
const fds = s => { if (!s) return '–'; const d = dt(s); return `${d.getDate()} ${BLN[d.getMonth()]}`; };
const fdt = ts => { const d = new Date(ts); return `${d.getDate()} ${BLN[d.getMonth()]} · ${pad(d.getHours())}.${pad(d.getMinutes())}`; };
const range = (a, b) => a === b ? fds(a) : (dt(a).getMonth() === dt(b).getMonth() ? `${dt(a).getDate()}–${fds(b)}` : `${fds(a)} – ${fds(b)}`);
const daysBetween = (a, b) => Math.round((dt(b) - dt(a)) / 864e5);
const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const fromMin = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
const jam = t => t ? t.replace(':', '.') : '';
const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const uid = () => Math.random().toString(36).slice(2, 9);
const initials = n => n.split(' ').map(x => x[0]).slice(0, 2).join('').toUpperCase();
const relDay = s => { const n = daysBetween(TODAY, s); return n === 0 ? 'Hari ini' : n === 1 ? 'Besok' : n === -1 ? 'Kemarin' : fd(s); };

/* ===== constants ===== */
const WIL = { jabo: 'Dalam & luar kota Jabodetabek', prov: 'Antar provinsi', pulau: 'Luar pulau', intl: 'Internasional' };
const ZONA = { z1: 'Zona 1 · dekat (<2 jam)', z2: 'Zona 2 · sedang (3–5 jam)', z3: 'Zona 3 · jauh (>6 jam)' };
const KEG = {
  A: ['Shooting di luar kota', 'Event', 'Seminar', 'Awarding', 'Lainnya'],
  B: ['Visit vendor', 'Visit gudang', 'Shooting di Bandung', 'Meeting client', 'Lainnya']
};
const MODA = ['Pesawat', 'Kereta', 'Travel', 'Bus', 'Kapal laut', 'Mobil kantor', 'Lainnya', 'Tidak perlu tiket'];
const CA_JENIS = ['Uang saku (daily allowance)', 'Kekurangan transportasi', 'Transport lokal', 'Konsumsi / entertain klien', 'Lainnya'];
const PERSONA = { karyawan: 'u1', timkoor: 'u16', baru: 'u12', koor: 'u6', atasan: 'u2', direktur: 'u9', admin: 'u15', superadmin: 'u3', driver: 'u4' };
const ROLES = { karyawan: 'Karyawan', atasan: 'Atasan', admin: 'Admin', superadmin: 'Super Admin' };
const PLABEL = { karyawan: 'Karyawan', timkoor: 'Karyawan · tim koordinator', baru: 'Karyawan baru', koor: 'Koordinator', atasan: 'Atasan · Manager', direktur: 'Direktur', admin: 'Admin', superadmin: 'Super Admin', driver: 'Driver' };
const KONSUMSI = { snack: 'Snack & minum', makan: 'Makan siang' };
/* bisa lebih dari satu: items [{ j, porsi }]. Data lama hanya punya jenis + porsi. */
const konsItems = k => !k || k.jenis === 'none' ? [] : k.items || [{ j: k.jenis, porsi: k.porsi }];
const KONS_ST = { menunggu: 'Menunggu persetujuan HCGA', disetujui: 'Disetujui HCGA', ditolak: 'Ditolak HCGA' };
const konsTeks = k => konsItems(k).map(x => `${KONSUMSI[x.j]} ${x.porsi} porsi`).join(' + ') || 'Tidak perlu';

const ST = {
  menunggu_atasan: ['Menunggu atasan', 'amber'], menunggu_hcga: ['Menunggu HCGA', 'amber'],
  pemesanan: ['Pemesanan tiket & CA', 'blue'], siap: ['Siap berangkat', 'teal'], dinas: ['Sedang dinas', 'blue'],
  perlu_settle: ['Perlu settlement', 'amber'], settlement: ['Verifikasi settlement', 'amber'],
  finance: ['Proses Finance', 'blue'],
  pengembalian: ['Konfirmasi pengembalian dana', 'amber'], cek_kembali: ['Verifikasi pengembalian', 'amber'],
  selesai: ['Selesai', 'gray'], ditolak: ['Ditolak', 'red'], dibatalkan: ['Dibatalkan', 'gray'],
  dijadwalkan: ['Dijadwalkan', 'teal'], berjalan: ['Sedang berjalan', 'blue'],
  menunggu_driver: ['Menunggu konfirmasi driver', 'amber'],
  disetujui: ['Disetujui', 'teal'], checkin: ['Silakan check-in', 'blue'], berlangsung: ['Berlangsung', 'blue'],
  hangus: ['Hangus · tidak check-in', 'red'],
  proses_beli: ['Proses pembelian', 'blue'], dipesan: ['Dipesan', 'blue'], diterima: ['Diterima GA', 'blue'], diserahkan: ['Menunggu konfirmasi terima', 'amber']
};

/* ===== seed ===== */
function seed() {
  const d = n => addDays(TODAY, n), now = Date.now(), H = 36e5, D = 864e5;
  const L = (by, act, ago, note) => ({ t: now - ago, by, act, note: note || '' });
  const ceil15 = Math.min(Math.ceil((nowMin() + 1) / 15) * 15, 20 * 60);
  const mo = TODAY.slice(0, 7).replace('-', '/');

  const users = [
    { id: 'u1', nama: 'Rina Pratiwi', posisi: 'Staff', jabatan: 'Content Writer', dept: 'Branding', atasan: 'u2', email: 'rina.pratiwi@momiasi.id', akun: 'aktif' },
    { id: 'u2', nama: 'Dimas Hakim', posisi: 'Head', jabatan: 'Head of Content', dept: 'Branding', atasan: 'u9', email: 'dimas.hakim@momiasi.id', akun: 'aktif' },
    { id: 'u3', nama: 'Sari Wulandari', posisi: 'Head', jabatan: 'HCGA Manager', dept: 'HCGA', atasan: 'u9', email: 'sari.wulandari@momiasi.id', akun: 'aktif' },
    { id: 'u4', nama: 'Agus Santoso', posisi: 'Driver', jabatan: 'Driver', dept: 'HCGA', atasan: 'u3', email: 'agus.santoso@momiasi.id', akun: 'aktif' },
    { id: 'u5', nama: 'Budi Hartono', posisi: 'Driver', jabatan: 'Driver', dept: 'HCGA', atasan: 'u3', email: 'budi.hartono@momiasi.id', akun: 'aktif' },
    { id: 'u6', nama: 'Fajar Nugroho', posisi: 'Lead/Koor', jabatan: 'Video Production Lead', dept: 'Branding', atasan: 'u2', email: 'fajar.nugroho@momiasi.id', akun: 'aktif' },
    { id: 'u7', nama: 'Nadia Putri', posisi: 'Staff', jabatan: 'Social Media Specialist', dept: 'Marketing & Sales', atasan: 'u8', email: 'nadia.putri@momiasi.id', akun: 'aktif' },
    { id: 'u8', nama: 'Maya Lestari', posisi: 'Head', jabatan: 'Head of Marketing', dept: 'Marketing & Sales', atasan: 'u9', email: 'maya.lestari@momiasi.id', akun: 'aktif' },
    { id: 'u9', nama: 'Ratna Kusuma', posisi: 'Head', jabatan: 'General Manager', dept: 'Manajemen', atasan: null, email: 'ratna.kusuma@momiasi.id', akun: 'aktif' },
    { id: 'u10', nama: 'Yoga Pradana', posisi: 'Staff', jabatan: 'Partnership Executive', dept: 'Marketing & Sales', atasan: 'u11', email: 'yoga.pradana@momiasi.id', akun: 'undangan' },
    { id: 'u11', nama: 'Hendra Wijaya', posisi: 'Head', jabatan: 'Head of Sales', dept: 'Marketing & Sales', atasan: 'u9', email: 'hendra.wijaya@momiasi.id', akun: 'aktif' },
    { id: 'u12', nama: 'Putri Anggraini', posisi: 'Staff', jabatan: 'Content Creator', dept: 'Branding', atasan: 'u2', email: 'putri.anggraini@momiasi.id', akun: 'aktif' },
    { id: 'u13', nama: 'Bayu Saputra', posisi: 'Staff', jabatan: 'Admin SCM', dept: 'SCM', atasan: 'u14', email: 'bayu.saputra@momiasi.id', akun: 'aktif' },
    { id: 'u15', nama: 'Lina Marlina', posisi: 'Staff', jabatan: 'HC & GA Officer', dept: 'HCGA', atasan: 'u3', email: 'lina.marlina@momiasi.id', akun: 'aktif', fungsiHC: ['ga', 'lnd', 'ta'] },
    { id: 'u16', nama: 'Rangga Pramudya', posisi: 'Staff', jabatan: 'Graphic Designer', dept: 'Branding', atasan: 'u6', email: 'rangga.pramudya@momiasi.id', akun: 'aktif' },
    { id: 'u14', nama: 'Rudi Hartanto', posisi: 'Head', jabatan: 'Head of SCM', dept: 'SCM', atasan: 'u9', email: 'rudi.hartanto@momiasi.id', akun: 'aktif' }
  ];

  const ROLE_SEED = { u2: 'atasan', u6: 'atasan', u8: 'atasan', u9: 'atasan', u11: 'atasan', u14: 'atasan', u3: 'superadmin', u15: 'admin' };
  users.forEach(u => { u.role = ROLE_SEED[u.id] || 'karyawan'; });
  const LV = { u2: 'Manager', u3: 'Manager', u6: 'Koordinator', u8: 'Manager', u9: 'Direktur', u10: 'Officer', u11: 'Manager', u14: 'Manager', u15: 'Officer' };
  const KT = { u1: ['PKWT', -337, null, 28], u6: ['PKWT', -245, null, 120], u7: ['PKWT', -19, null, 345], u10: ['PKWT', -345, null, 20], u12: ['Probation', -2, 88, 363], u13: ['Probation', -24, 66, 341], u15: ['PKWT', -165, null, 200], u16: ['Probation', -80, 10, 285] };
  users.forEach((u, i) => { u.level = LV[u.id] || 'Staff'; u.company = ['u13', 'u14'].includes(u.id) ? 'Little Mommies' : 'Momiasi Indonesia'; u.hp = '0812' + String(30000000 + i * 1234567).slice(0, 8);
    const k = KT[u.id]; if (k) { u.statusKontrak = k[0]; u.join = d(k[1]); u.kontrakMulai = d(k[1]); u.probAkhir = k[2] != null ? d(k[2]) : null; u.kontrakAkhir = d(k[3]); } else { u.statusKontrak = 'PKWTT'; u.join = d(-700 + i * 20); u.kontrakMulai = u.join; } });
  const trips = [
    { id: 't1', no: `PD/${mo}/021`, userId: 'u1', kategori: 'A', kegiatan: 'Shooting di luar kota', tujuan: 'Bandung', negara: '', wilayah: 'prov', rateB: 'b1', berangkat: d(-2), pulang: d(0), keperluan: 'Shooting konten "Weekend bareng si kecil" di tiga lokasi wisata keluarga.', moda: 'Kereta', modaKet: 'KA Argo Parahyangan', modaPulang: 'Travel', modaPulangKet: 'Travel Bhinneka', zona: 'z1', hotel: true, ca: 600000, status: 'siap', lokasi: { alamat: 'Kawasan wisata Lembang, Bandung Barat', lat: -6.8117, lng: 107.6177 }, hotelInfo: { checkin: d(-2), malam: 2 }, caPic: 'u1', caItems: [{ jenis: 'Uang saku (daily allowance)', ket: '3 hari', nominal: 510000 }, { jenis: 'Transport lokal', ket: 'Taksi stasiun ke 3 lokasi shooting', nominal: 90000 }],
      log: [L('u1', 'Mengajukan', 9 * D), L('u2', 'Menyetujui', 8.8 * D, 'Oke, koordinasi jadwal dengan tim video ya.'), L('u3', 'Menyetujui', 8.5 * D), L('u3', 'Memesan tiket & hotel, mencairkan CA', 7 * D)],
      booking: { transport: 'KA Argo Parahyangan · Ekonomi', kode: 'KAI-7H2K1P', hotel: 'Hotel area Jl. Braga · 2 malam', files: ['e-ticket-kai.pdf', 'voucher-hotel.pdf'] }, caPaidAt: now - 7 * D },
    { id: 't2', no: `PD/${mo}/026`, userId: 'u1', kategori: 'A', kegiatan: 'Event', tujuan: 'Surabaya', negara: '', wilayah: 'prov', rateB: 'b1', berangkat: d(12), pulang: d(14), keperluan: 'Liputan dan booth Momiasi di Mom & Baby Expo Surabaya.', moda: 'Kereta', modaPulang: 'Pesawat', zona: 'z3', hotel: true, ca: 510000, status: 'menunggu_atasan',
      log: [L('u1', 'Mengajukan', 2 * H)] },
    { id: 't3', no: `PD/${mo}/024`, userId: 'u6', kategori: 'A', kegiatan: 'Shooting di luar kota', tujuan: 'Yogyakarta', negara: '', wilayah: 'prov', rateB: 'b1', berangkat: d(8), pulang: d(11), keperluan: 'Shooting series "Cerita Ibu Bekerja" dengan 3 narasumber.', moda: 'Kereta', zona: 'z3', hotel: true, ca: 800000, status: 'menunggu_atasan',
      log: [L('u6', 'Mengajukan', 26 * H)] },
    { id: 't4', no: `PD/${mo}/022`, userId: 'u7', kategori: 'A', kegiatan: 'Awarding', tujuan: 'Denpasar, Bali', negara: '', wilayah: 'pulau', rateB: 'b1', berangkat: d(20), pulang: d(22), keperluan: 'Menghadiri Indonesia Digital Parenting Award sebagai nominee.', moda: 'Pesawat', zona: 'z1', hotel: true, ca: 600000, status: 'menunggu_hcga', lokasi: { alamat: 'Bali Nusa Dua Convention Center', lat: -8.8008, lng: 115.2317 }, hotelInfo: { checkin: d(20), malam: 2 }, caPic: 'u7', caItems: [{ jenis: 'Uang saku (daily allowance)', ket: '3 hari', nominal: 600000 }],
      log: [L('u7', 'Mengajukan', 3 * D), L('u8', 'Menyetujui', 2 * D)] },
    { id: 't5', no: `PD/${mo}/023`, userId: 'u2', kategori: 'A', kegiatan: 'Seminar', tujuan: 'Singapura', negara: 'Singapura', wilayah: 'intl', rateB: 'b1', berangkat: d(15), pulang: d(17), keperluan: 'Pembicara di Asia Parenting Media Summit.', moda: 'Pesawat', zona: 'z1', hotel: true, ca: 1500000, status: 'pemesanan', lokasi: { alamat: 'Sands Expo & Convention Centre, Marina Bay, Singapura', lat: 1.2834, lng: 103.8607 }, hotelInfo: { checkin: d(15), malam: 2 }, caPic: 'u2', caItems: [{ jenis: 'Uang saku (daily allowance)', ket: '3 hari', nominal: 1500000 }],
      log: [L('u2', 'Mengajukan', 4 * D), L('u9', 'Menyetujui', 3 * D), L('u3', 'Menyetujui', 1 * D)] },
    { id: 't6', no: `PD/${mo}/018`, userId: 'u10', kategori: 'B', kegiatan: 'Visit vendor', tujuan: 'Vendor packaging, Tangerang', negara: '', wilayah: 'jabo', rateB: 'b2', berangkat: d(-6), pulang: d(-5), keperluan: 'Quality check packaging hampers kolaborasi brand.', moda: 'Mobil kantor', zona: '', hotel: false, ca: 60000, status: 'settlement',
      log: [L('u10', 'Mengajukan', 10 * D), L('u11', 'Menyetujui', 9.9 * D), L('u3', 'Menyetujui', 9.5 * D), L('u3', 'Mencairkan CA', 9 * D), L('u10', 'Mengajukan settlement', 20 * H)],
      caPaidAt: now - 9 * D, settlement: { at: now - 20 * H, items: [{ ket: 'Lunch 2 hari', nominal: 60000, bukti: '' }, { ket: 'Parkir vendor', nominal: 15000, bukti: 'parkir-0311.jpg' }] } },
    { id: 't7', no: `PD/${mo}/011`, userId: 'u6', kategori: 'A', kegiatan: 'Shooting di luar kota', tujuan: 'Semarang', negara: '', wilayah: 'prov', rateB: 'b1', berangkat: d(-15), pulang: d(-13), keperluan: 'Shooting kuliner keluarga Semarang.', moda: 'Kereta', zona: 'z2', hotel: true, ca: 600000, status: 'selesai',
      log: [L('u6', 'Mengajukan', 22 * D), L('u2', 'Menyetujui', 21 * D), L('u3', 'Menyetujui', 21 * D), L('u3', 'Memesan tiket & hotel, mencairkan CA', 20 * D), L('u6', 'Mengajukan settlement', 11 * D), L('u3', 'Memverifikasi settlement', 10 * D)],
      booking: { transport: 'KA Argo Muria · Ekonomi', kode: 'KAI-2M9QXA', hotel: 'Hotel Simpang Lima · 2 malam', files: ['e-ticket.pdf'] }, caPaidAt: now - 20 * D,
      settlement: { at: now - 11 * D, verifiedAt: now - 10 * D, items: [{ ket: 'Uang saku 3 hari', nominal: 600000, bukti: '' }, { ket: 'Taksi stasiun–lokasi', nominal: 120000, bukti: 'taksi.jpg' }] } },
    { id: 't8', no: `PD/${mo}/014`, userId: 'u8', kategori: 'A', kegiatan: 'Seminar', tujuan: 'Bekasi', negara: '', wilayah: 'jabo', rateB: 'b1', berangkat: d(-9), pulang: d(-9), keperluan: 'Narasumber seminar parenting komunitas.', moda: 'Mobil kantor', zona: '', hotel: false, ca: 150000, status: 'selesai',
      log: [L('u8', 'Mengajukan', 14 * D), L('u9', 'Menyetujui', 13 * D), L('u3', 'Menyetujui', 13 * D), L('u3', 'Mencairkan CA', 12 * D), L('u8', 'Mengajukan settlement', 8 * D), L('u3', 'Memverifikasi settlement', 7 * D)],
      caPaidAt: now - 12 * D, settlement: { at: now - 8 * D, verifiedAt: now - 7 * D, items: [{ ket: 'Uang saku 1 hari', nominal: 150000, bukti: '' }, { ket: 'Tol', nominal: 42000, bukti: 'etoll.jpg' }] } },
    { id: 't9', no: `PD/${mo}/016`, userId: 'u11', kategori: 'B', kegiatan: 'Meeting client', tujuan: 'Kantor klien, Bogor', negara: '', wilayah: 'jabo', rateB: 'b3', berangkat: d(-4), pulang: d(-4), keperluan: 'Pitching paket sponsorship Q1.', moda: 'Tidak perlu tiket', zona: '', hotel: false, ca: 100000, status: 'selesai',
      log: [L('u11', 'Mengajukan', 6 * D), L('u9', 'Menyetujui', 6 * D), L('u3', 'Menyetujui', 5.8 * D), L('u3', 'Mencairkan CA', 5.5 * D), L('u11', 'Mengajukan settlement', 3 * D), L('u3', 'Memverifikasi settlement', 2 * D)],
      caPaidAt: now - 5.5 * D, settlement: { at: now - 3 * D, verifiedAt: now - 2 * D, items: [{ ket: 'Transport mobil pribadi', nominal: 100000, bukti: '' }] } },
    { id: 't10', no: `PD/${mo}/019`, userId: 'u10', kategori: 'A', kegiatan: 'Event', tujuan: 'Medan', negara: '', wilayah: 'pulau', rateB: 'b1', berangkat: d(25), pulang: d(27), keperluan: 'Aktivasi brand partner di mall Medan.', moda: 'Pesawat', zona: 'z2', hotel: true, ca: 600000, status: 'ditolak', rejectedAt: 'atasan',
      log: [L('u10', 'Mengajukan', 5 * D), L('u11', 'Menolak', 4 * D, 'Cukup diwakilkan tim partner lokal, budget event Q4 sudah habis.')] },
    { id: 't11', no: `PD/${addDays(TODAY, -32).slice(0, 7).replace('-', '/')}/030`, userId: 'u1', kategori: 'A', kegiatan: 'Seminar', tujuan: 'Bogor', negara: '', wilayah: 'jabo', rateB: 'b1', berangkat: d(-34), pulang: d(-33), keperluan: 'Workshop menulis konten kesehatan anak.', moda: 'Mobil kantor', zona: '', hotel: false, ca: 200000, status: 'selesai',
      log: [L('u1', 'Mengajukan', 40 * D), L('u2', 'Menyetujui', 39 * D), L('u3', 'Menyetujui', 39 * D), L('u3', 'Mencairkan CA', 38 * D), L('u1', 'Mengajukan settlement', 32 * D), L('u3', 'Memverifikasi settlement', 31 * D)],
      caPaidAt: now - 38 * D, settlement: { at: now - 32 * D, verifiedAt: now - 31 * D, items: [{ ket: 'Uang saku 2 hari', nominal: 200000, bukti: '' }] } }
  ];

  const vehicles = [
    { id: 'v1', nama: 'Toyota Innova Reborn', plat: 'B 1734 MOA', kursi: 7, odo: 84120, servis: d(12), pajak: d(140), kir: '' },
    { id: 'v2', nama: 'Toyota Avanza', plat: 'B 2241 MSI', kursi: 7, odo: 61350, servis: d(48), pajak: d(19), kir: '' },
    { id: 'v3', nama: 'Daihatsu Gran Max Blind Van', plat: 'B 9087 MOI', kursi: 2, odo: 51200, servis: d(70), pajak: d(200), kir: d(9) }
  ];

  const trip = (km, bbm, tol, parkir, odoEnd) => ({ odoStart: odoEnd - km, odoEnd, bbm, tol, parkir, startAt: now, endAt: now });
  const cars = [
    { id: 'c1', no: `BM/${mo}/041`, userId: 'u1', tanggal: d(0), mulai: '13:00', selesai: '16:00', tujuan: 'Gudang Cikarang', penumpang: 2, keperluan: 'Cek stok merchandise untuk giveaway akhir tahun.', status: 'dijadwalkan', pakaiDriver: true, assign: { type: 'kantor', vehicleId: 'v1', driverId: 'u4' }, log: [L('u1', 'Mengajukan', 1 * D), L('u3', 'Menjadwalkan mobil kantor', 20 * H), L('u4', 'Menerima jadwal', 19 * H)] },
    { id: 'c2', no: `BM/${mo}/042`, userId: 'u6', tanggal: d(1), mulai: '07:00', selesai: '12:00', tujuan: 'Lokasi shooting, Kemang', penumpang: 2, keperluan: 'Bawa alat shooting (lighting & tripod).', status: 'menunggu_driver', pakaiDriver: true, assign: { type: 'kantor', vehicleId: 'v3', driverId: 'u4' }, log: [L('u6', 'Mengajukan', 2 * D), L('u3', 'Menjadwalkan mobil kantor', 1 * H)] },
    { id: 'c3', no: `BM/${mo}/044`, userId: 'u7', tanggal: d(1), mulai: '09:00', selesai: '12:00', tujuan: 'Kantor klien, SCBD', penumpang: 3, keperluan: 'Presentasi proposal campaign Ramadan.', status: 'menunggu_hcga', log: [L('u7', 'Mengajukan', 3 * H)] },
    { id: 'c4', no: `BM/${mo}/045`, userId: 'u10', tanggal: d(2), mulai: '10:00', selesai: '15:00', tujuan: 'Vendor packaging, Tangerang', penumpang: 1, keperluan: 'Ambil sample packaging revisi.', status: 'menunggu_hcga', log: [L('u10', 'Mengajukan', 1 * H)] },
    { id: 'c5', no: `BM/${mo}/039`, userId: 'u8', tanggal: d(-3), mulai: '08:00', selesai: '15:00', tujuan: 'Studio, BSD', penumpang: 4, keperluan: 'Shooting iklan brand partner.', status: 'selesai', assign: { type: 'kantor', vehicleId: 'v1', driverId: 'u4' }, trip: trip(86, 250000, 48000, 20000, 84120), log: [] },
    { id: 'c6', no: `BM/${mo}/036`, userId: 'u10', tanggal: d(-7), mulai: '10:00', selesai: '13:00', tujuan: 'Kantor klien, Kuningan', penumpang: 2, keperluan: 'Meeting sponsorship.', status: 'selesai', assign: { type: 'eksternal', vendor: 'Grab Car', biaya: 185000, note: 'Mobil kantor penuh' }, log: [] },
    { id: 'c7', no: `BM/${mo}/033`, userId: 'u6', tanggal: d(-11), mulai: '07:00', selesai: '17:00', tujuan: 'Lokasi shooting, Depok', penumpang: 2, keperluan: 'Shooting B-roll.', status: 'selesai', assign: { type: 'kantor', vehicleId: 'v3', driverId: 'u5' }, trip: trip(54, 180000, 30000, 10000, 51200), log: [] },
    { id: 'c8', no: `BM/${mo}/031`, userId: 'u1', tanggal: d(-12), mulai: '09:00', selesai: '12:00', tujuan: 'Kantor Kemenkes, Kuningan', penumpang: 1, keperluan: 'Liputan konferensi pers.', status: 'selesai', assign: { type: 'umum', note: 'KRL + ojek online, reimburse', biaya: 26000 }, log: [] },
    { id: 'c9', no: `BM/${mo}/029`, userId: 'u2', tanggal: d(-14), mulai: '13:00', selesai: '17:00', tujuan: 'Kantor partner, Pondok Indah', penumpang: 3, keperluan: 'Meeting kolaborasi konten.', status: 'selesai', assign: { type: 'kantor', vehicleId: 'v2', driverId: 'u5' }, trip: trip(42, 150000, 0, 10000, 61350), log: [] }
  ];

  const b = (id, roomId, userId, tanggal, mulai, selesai, judul, peserta, status, extra) =>
    Object.assign({ id, no: `RM/${mo}/${id.slice(1).padStart(3, '0')}`, roomId, userId, tanggal, mulai, selesai, judul, peserta, status, konsumsi: { jenis: 'none', porsi: 0, catatan: '' }, gcal: true, tamu: '', log: [] }, extra || {});
  const rb = [
    b('b1', 'r1', 'u2', d(0), '09:00', '10:00', 'Weekly sync tim konten', 5, 'disetujui', { checkinAt: now - 2 * H }),
    b('b2', 'r2', 'u8', d(0), '10:30', '12:00', 'Brainstorm campaign Desember', 8, 'disetujui', { checkinAt: now - 1 * H, konsumsi: { jenis: 'snack', porsi: 8, catatan: '' } }),
    b('b3', 'r1', 'u1', d(0), fromMin(ceil15), fromMin(Math.min(ceil15 + 60, 21 * 60)), 'Review naskah artikel bulan Desember', 3, 'disetujui'),
    b('b4', 'r2', 'u11', d(0), '14:00', '15:30', 'Meeting partner brand susu formula', 6, 'disetujui', { konsumsi: { jenis: 'makan', porsi: 6, catatan: '1 vegetarian' } }),
    b('b5', 'r2', 'u7', d(1), '11:00', '13:00', 'Presentasi report Q4 ke manajemen', 8, 'menunggu_hcga', { konsumsi: { jenis: 'snack+makan', porsi: 8, items: [{ j: 'snack', porsi: 8 }, { j: 'makan', porsi: 6 }], catatan: '' } }),
    b('b6', 'r1', 'u10', d(1), '15:00', '16:00', 'Interview kandidat partnership', 3, 'menunggu_hcga'),
    b('b7', 'r1', 'u6', d(2), '10:00', '11:30', 'Review edit video series', 4, 'disetujui')
  ];
  // history for utilisation report
  // deterministic history: past 35 days, weekdays, busier mornings & early afternoons
  let seedN = 7; const rnd = () => (seedN = (seedN * 9301 + 49297) % 233280) / 233280;
  const judulH = ['Weekly sync', 'Review campaign', 'Meeting vendor', 'Briefing shooting', 'Rapat bulanan', 'Interview kandidat', 'Koordinasi event', 'Review konten', 'Meeting partner'];
  const startsH = [9, 9, 10, 10, 11, 13, 14, 14, 15, 16];
  const uH = ['u1', 'u2', 'u6', 'u7', 'u8', 'u10', 'u11', 'u3'];
  let hi = 0;
  for (let o = -35; o <= -1; o++) {
    const day = dt(d(o)).getDay(); if (day === 0 || day === 6) continue;
    ['r1', 'r2'].forEach(r => {
      const n = 1 + Math.floor(rnd() * 3), used = {};
      for (let k = 0; k < n; k++) {
        const st = startsH[Math.floor(rnd() * startsH.length)]; if (used[st] || used[st - 1]) continue;
        const dur = rnd() < 0.6 ? 1 : 2; used[st] = 1;
        const lost = rnd() < 0.08;
        rb.push(b('h' + (++hi), r, uH[Math.floor(rnd() * uH.length)], d(o), fromMin(st * 60), fromMin((st + dur) * 60), judulH[Math.floor(rnd() * judulH.length)], r === 'r1' ? 4 : 7, 'disetujui', lost ? {} : { checkinAt: now + o * D }));
      }
    });
  }
  // historic trips for 6-month cost trend
  const tujuanH = [['Bandung', 'prov', 'Shooting di luar kota'], ['Surabaya', 'prov', 'Event'], ['Bogor', 'jabo', 'Seminar'], ['Bali', 'pulau', 'Awarding'], ['Yogyakarta', 'prov', 'Shooting di luar kota'], ['Tangerang', 'jabo', 'Event'], ['Makassar', 'pulau', 'Event'], ['Semarang', 'prov', 'Seminar']];
  const uT = ['u1', 'u6', 'u7', 'u10', 'u2', 'u8', 'u11'];
  for (let m = 5; m >= 1; m--) {
    const n = 3 + Math.floor(rnd() * 4);
    for (let k = 0; k < n; k++) {
      const [tj, wil, keg] = tujuanH[Math.floor(rnd() * tujuanH.length)], u = uT[Math.floor(rnd() * uT.length)];
      const start = d(-m * 30 + Math.floor(rnd() * 20) - 5), len = 1 + Math.floor(rnd() * 3), end = addDays(start, len - 1);
      const pos = users.find(x => x.id === u).posisi;
      const rateTbl = { Head: { jabo: 150000, prov: 230000, pulau: 300000 }, 'Lead/Koor': { jabo: 125000, prov: 200000, pulau: 250000 }, Staff: { jabo: 100000, prov: 170000, pulau: 200000 } };
      const al = rateTbl[pos][wil] * len, extra = Math.round(rnd() * 25) * 10000;
      const mo2 = start.slice(0, 7).replace('-', '/');
      trips.push({ id: 'th' + m + k, no: `PD/${mo2}/0${10 + k}`, userId: u, kategori: 'A', kegiatan: keg, tujuan: tj, negara: '', wilayah: wil, rateB: 'b1', berangkat: start, pulang: end, keperluan: 'Perjalanan dinas rutin.', moda: wil === 'pulau' ? 'Pesawat' : wil === 'prov' ? 'Kereta' : 'Mobil kantor', zona: wil === 'jabo' ? '' : 'z2', hotel: len > 1, ca: al, status: 'selesai',
        log: [L(u, 'Mengajukan', (m * 30 + 8) * D)], caPaidAt: now - (m * 30 + 5) * D, settlement: { at: now - (m * 30 - 3) * D, verifiedAt: now - (m * 30 - 4) * D, items: [{ ket: `Uang saku ${len} hari`, nominal: al, bukti: '' }].concat(extra ? [{ ket: 'Transport lokal', nominal: extra, bukti: 'struk.jpg' }] : []) } });
    }
  }
  rb.push(b('h99', 'r2', 'u6', d(-2), '15:00', '16:00', 'Review thumbnail', 3, 'disetujui'));

  const notifs = [
    { id: uid(), userId: 'u9', text: 'Hendra Wijaya mengajukan FPK Host Live', link: '#/fpk/f3', t: now - 20 * H, read: false },
    { id: uid(), userId: 'u2', text: 'Isi User Interview Feedback untuk Bella Kartika', link: '#/uif/k2', t: now - 5 * H, read: false },
    { id: uid(), userId: 'u1', text: 'Kontrak Anda berakhir dalam 28 hari. Isi Employment Contract Review.', link: '#/ecr/rv2', t: now - 1 * D, read: false },
    { id: uid(), userId: 'u12', text: 'Selamat bergabung! Kerjakan pretest onboarding dan cek daftar tugas Anda.', link: '#/lnd-tugas', t: now - 2 * D, read: false },
    { id: uid(), userId: 'u2', text: 'Rina Pratiwi mengajukan training "SEO Copywriting untuk Artikel Parenting"', link: '#/training/tr3', t: now - 3 * H, read: false },
    { id: uid(), userId: 'u1', text: 'Training "Public Speaking untuk Host Konten" selesai. Isi form reaction.', link: '#/lnd-tugas', t: now - 1 * D, read: false },
    { id: uid(), userId: 'u3', text: 'Fajar Nugroho mengajukan pembelian Lighting LED panel 60W', link: '#/aset/a2', t: now - 5 * H, read: false },
    { id: uid(), userId: 'u1', text: 'Monitor 24 inch IPS sudah diserahkan. Mohon konfirmasi penerimaan.', link: '#/aset/a1', t: now - 3 * H, read: false },
    { id: uid(), userId: 'u2', text: 'Rina Pratiwi mengajukan perjalanan dinas ke Surabaya', link: '#/dinas/t2', t: now - 2 * H, read: false },
    { id: uid(), userId: 'u2', text: 'Fajar Nugroho mengajukan perjalanan dinas ke Yogyakarta', link: '#/dinas/t3', t: now - 26 * H, read: false },
    { id: uid(), userId: 'u3', text: 'Nadia Putri mengajukan booking mobil ke SCBD', link: '#/mobil/c3', t: now - 3 * H, read: false },
    { id: uid(), userId: 'u3', text: 'Yoga Pradana mengajukan settlement PD/' + mo + '/018', link: '#/dinas/t6', t: now - 20 * H, read: false },
    { id: uid(), userId: 'u3', text: 'Pajak STNK Toyota Avanza (B 2241 MSI) jatuh tempo dalam 19 hari', link: '#/mobil?v=status', t: now - 5 * H, read: true },
    { id: uid(), userId: 'u1', text: 'Mobil untuk Gudang Cikarang sudah dijadwalkan: Innova B 1734 MOA, driver Agus', link: '#/mobil/c1', t: now - 20 * H, read: false },
    { id: uid(), userId: 'u4', text: 'Tugas baru: Gudang Cikarang, hari ini 13.00', link: '#/jadwal', t: now - 20 * H, read: false }
  ];

  return {
    ...pmSeed(now, D), ...kalSeed(now, D), v: 12, karyawan: karyawanSeed(users, d), persona: 'karyawan', loggedIn: true, users, trips, cars, roomb: rb, vehicles, notifs, aset: asetSeed(d, now, L, mo), kons: konsSeed(d, now, L, mo), ...lndSeed(d, now, L), ...a360Seed(now, 864e5), ...karirSeed(now, 864e5), ...ldxSeed(users, now, 864e5), ...taSeed(d, now, L),
    rooms: [
      { id: 'r1', nama: 'Ruang Meeting 1', kap: 5, fas: 'TV 50", whiteboard', lok: 'ho' },
      { id: 'r2', nama: 'Ruang Meeting 2', kap: 10, fas: 'TV 65", kamera & speaker video conference, whiteboard', lok: 'ho' },
      { id: 'r3', nama: 'Ruang Meeting Kopo', kap: 7, fas: '', lok: 'kopo' }
    ],
    rateA: {
      Intern: { jabo: 75000, prov: 75000, pulau: 75000, intl: 75000 },
      Staff: { jabo: 100000, prov: 170000, pulau: 200000, intl: 300000 },
      Officer: { jabo: 100000, prov: 170000, pulau: 200000, intl: 300000 },
      Supervisor: { jabo: 125000, prov: 200000, pulau: 250000, intl: 400000 },
      Koordinator: { jabo: 125000, prov: 200000, pulau: 250000, intl: 400000 },
      Manager: { jabo: 150000, prov: 230000, pulau: 300000, intl: 500000 },
      Direktur: { jabo: 150000, prov: 230000, pulau: 300000, intl: 500000 }
    },
    rateB: [
      { id: 'b1', kategori: 'Operational visit', kendaraan: 'Motor', transport: 35000, lunch: 30000 },
      { id: 'b2', kategori: 'Operational visit', kendaraan: 'Mobil', transport: 0, lunch: 30000 },
      { id: 'b3', kategori: 'Operational visit', kendaraan: 'Mobil pribadi', transport: 100000, lunch: 0 },
      { id: 'b4', kategori: 'Operational visit di cafe/resto', kendaraan: 'Motor', transport: 0, lunch: 80000 }
    ],
    zona: [
      { moda: 'Kereta', ket: 'Perjalanan antar kota di Pulau Jawa', z1: 'Ekonomi', z2: 'Ekonomi', z3: 'Bisnis' },
      { moda: 'Pesawat', ket: 'Perjalanan di luar pulau', z1: 'Ekonomi', z2: 'Ekonomi', z3: 'Ekonomi' }
    ],
    delegasi: null, alur: alurDefault(),
    seq: { PD: 26, BM: 45, RM: 120, PA: 18, KS: 7, AST: 31, TR: 33, PGM: 5, FPK: 11 }
  };
}

const KEY = 'momiasi-ga-proto';
let S;
try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { S = null; }
if (!S || S.v !== 12) S = seed();
if (S && !S.rooms.some(r => r.id === 'r3')) S.rooms.push({ id: 'r3', nama: 'Ruang Meeting Kopo', kap: 7, fas: '', lok: 'kopo' });   // data contoh lama
if (S && !S.a360) Object.assign(S, a360Seed(Date.now(), 864e5));   // data contoh lama tanpa modul 360°
if (S && !S.karir && !window.__HCS_CLOUD__) Object.assign(S, karirSeed(Date.now(), 864e5));
if (S && !S.ldp && !window.__HCS_CLOUD__) Object.assign(S, ldxSeed(S.users, Date.now(), 864e5));   // data contoh lama tanpa survey leadership
if (S && !S.pmBoards) Object.assign(S, pmSeed(Date.now(), 864e5));
if (S && !S.calCals && !window.__HCS_CLOUD__) Object.assign(S, kalSeed(Date.now(), 864e5));
if (S && !window.__HCS_CLOUD__ && !S.avSeed) { avSeedDemo(S.users); S.avSeed = 1; }   // contoh avatar di data demo   // data contoh lama tanpa kanban
if (S && !S.kons) { const now = Date.now(); S.kons = konsSeed(n => addDays(TODAY, n), now, (by, act, ago, note) => ({ t: now - ago, by, act, note: note || '' }), TODAY.slice(0, 7).replace('-', '/')); S.seq.KS = S.seq.KS || 7; }   // data contoh lama
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

/* ===== domain helpers ===== */
const user = id => S.users.find(u => u.id === id) || { nama: '—', posisi: '', dept: '' };
/* uang saku kat. A mengikuti level jabatan; tarif lama (Staff / Lead/Koor / Head) dipetakan bila belum diubah */
const TARIF_LAMA = { Intern: 'Intern', Staff: 'Staff', Officer: 'Staff', Supervisor: 'Koordinator', Koordinator: 'Lead/Koor', Manager: 'Head', Direktur: 'Head' };
const TARIF_INTERN = { jabo: 75000, prov: 75000, pulau: 75000, intl: 75000 };
function rateAPerLevel(r) { return Object.fromEntries(LEVELS.map(lv => [lv, { ...(r[lv] || r[TARIF_LAMA[lv]] || (lv === 'Supervisor' && r['Lead/Koor']) || (lv === 'Intern' && TARIF_INTERN) || r.Staff || {}) }])); }
/* template pesan akun (diatur Super Admin di Pengaturan → Template pesan akun); teks bawaan dipakai bila belum diubah */
const AKUN_TPL = {
  undangan: { grup: 'akun', judul: 'Undangan akun baru', ket: 'Dikirim HCGA lewat tombol Undangan untuk akun yang dibuat HCGA. Wajib memuat {link}.', vars: ['nama', 'email', 'link', 'situs'],
    subjek: 'Akun Momiasi HCS Anda',
    wa: 'Halo {nama},\n\nHCGA sudah membuatkan akun Momiasi HCS (Human Capital System) untuk Anda. Buka link berikut untuk membuat password:\n{link}\n\nLink hanya bisa dipakai sekali dan berlaku 24 jam. Setelah itu masuk lewat {situs} dengan email {email}.\n\nTim HCGA Momiasi' },
  disetujui: { grup: 'akun', judul: 'Akun disetujui', ket: 'Dikirim setelah HC menyetujui karyawan yang mendaftar sendiri dari halaman login.', vars: ['nama', 'email', 'situs'],
    subjek: 'Akun Momiasi HCS Anda sudah aktif',
    wa: 'Halo {nama},\n\nPendaftaran akun Momiasi HCS Anda sudah disetujui HC. Silakan masuk di {situs} memakai email {email} dan password yang Anda buat saat mendaftar.\n\nTim HCGA Momiasi' },
  a360_kirim: { grup: 'a360', judul: 'Assessment 360° · kirim ke penilai', ket: 'Muncul setelah Admin mengirim assessment 360°, satu pesan per penilai. Wajib memuat {link}.', vars: ['nama', 'dinilai', 'posisi', 'peran', 'jumlah', 'batas', 'link'],
    subjek: 'Assessment 360° untuk {dinilai}',
    wa: 'Halo {nama},\n\nKamu diminta mengisi *Assessment 360°* untuk *{dinilai}* ({posisi}) sebagai {peran}. Ada {jumlah} pernyataan skala 1–10 dan 2 pertanyaan singkat, sekitar 10 menit.\n\nJawabanmu *anonim*: nama tidak ditampilkan di laporan.\n\nMohon diisi sebelum *{batas}* lewat HCS:\n{link}\n\nTerima kasih!\nHCGA Momiasi' },
  a360_ingat: { grup: 'a360', judul: 'Assessment 360° · pengingat', ket: 'Dari tombol Ingatkan di laporan 360°, hanya untuk penilai yang belum mengisi. Wajib memuat {link}.', vars: ['nama', 'dinilai', 'posisi', 'peran', 'jumlah', 'batas', 'link'],
    subjek: 'Pengingat: Assessment 360° untuk {dinilai}',
    wa: 'Halo {nama},\n\nPengingat: kamu belum mengisi *Assessment 360°* untuk *{dinilai}* ({posisi}) sebagai {peran}. Ada {jumlah} pernyataan skala 1–10 dan 2 pertanyaan singkat, sekitar 10 menit.\n\nJawabanmu *anonim*: nama tidak ditampilkan di laporan.\n\nMohon diisi sebelum *{batas}* lewat HCS:\n{link}\n\nTerima kasih!\nHCGA Momiasi' },
  reset: { grup: 'akun', judul: 'Link reset password', ket: 'Dari tombol Undangan / reset password untuk akun yang sudah aktif. Wajib memuat {link}.', vars: ['nama', 'email', 'link', 'situs'],
    subjek: 'Reset password Momiasi HCS',
    wa: 'Halo {nama},\n\nBerikut link untuk membuat password baru Momiasi HCS Anda. Buka link berikut untuk membuat password:\n{link}\n\nLink hanya bisa dipakai sekali dan berlaku 24 jam. Setelah itu masuk lewat {situs} dengan email {email}.\n\nTim HCGA Momiasi' },
  prob_karyawan: { grup: 'kontrak', judul: 'Probation berakhir · ke karyawan', ket: 'Reminder H-30 ke karyawan yang masa probation-nya akan berakhir. Wajib memuat {link} (form Employment Review).', lama: 'kontrak_karyawan', vars: ['nama', 'posisi', 'akhir', 'batas', 'atasan', 'link'],
    subjek: 'Pengingat masa probation berakhir – {nama}',
    wa: 'Halo {nama},\n\nKami informasikan bahwa masa probation Anda sebagai {posisi} akan berakhir pada {akhir}.\n\nMohon lengkapi form Employment Probation Review melalui link berikut paling lambat {batas}:\n{link}\n\nSelanjutnya HC akan menjadwalkan presentasi final masa probation bersama atasan Anda.\n\nTerima kasih,\nTim HCGA Momiasi Indonesia' },
  prob_atasan: { grup: 'kontrak', judul: 'Probation berakhir · ke atasan', ket: 'Reminder H-30 ke atasan untuk menjadwalkan agenda final masa probation. Wajib memuat {link}.', lama: 'kontrak_atasan', vars: ['nama', 'posisi', 'akhir', 'batas', 'atasan', 'link'],
    subjek: 'Agenda final masa probation – {nama}',
    wa: 'Halo {atasan},\n\nKami informasikan masa probation {nama} ({posisi}) akan berakhir pada {akhir}.\n\nMohon jadwalkan agenda final masa probation (presentasi) bersama {nama} di Momiasi HCS, siapkan penilaian, lalu isi form hasil final setelah presentasi di Momiasi HCS:\n{link}\n\nTerima kasih,\nTim HCGA Momiasi Indonesia' },
  pkwt_karyawan: { grup: 'kontrak', judul: 'Kontrak PKWT berakhir · ke karyawan', ket: 'Reminder H-30 ke karyawan yang kontrak PKWT-nya akan berakhir. Wajib memuat {link} (form Employment Review).', lama: 'kontrak_karyawan', vars: ['nama', 'posisi', 'akhir', 'batas', 'atasan', 'link'],
    subjek: 'Pengingat kontrak PKWT berakhir – {nama}',
    wa: 'Halo {nama},\n\nKami informasikan bahwa kontrak PKWT Anda sebagai {posisi} akan berakhir pada {akhir}.\n\nMohon lengkapi form Employment Contract Review melalui link berikut paling lambat {batas}:\n{link}\n\nSelanjutnya HC akan menjadwalkan presentasi final kontrak PKWT bersama atasan Anda.\n\nTerima kasih,\nTim HCGA Momiasi Indonesia' },
  pkwt_atasan: { grup: 'kontrak', judul: 'Kontrak PKWT berakhir · ke atasan', ket: 'Reminder H-30 ke atasan untuk menjadwalkan agenda final kontrak PKWT. Wajib memuat {link}.', lama: 'kontrak_atasan', vars: ['nama', 'posisi', 'akhir', 'batas', 'atasan', 'link'],
    subjek: 'Agenda final kontrak PKWT – {nama}',
    wa: 'Halo {atasan},\n\nKami informasikan kontrak PKWT {nama} ({posisi}) akan berakhir pada {akhir}.\n\nMohon jadwalkan agenda final kontrak PKWT (presentasi) bersama {nama} di Momiasi HCS, siapkan penilaian, lalu isi form hasil final setelah presentasi di Momiasi HCS:\n{link}\n\nTerima kasih,\nTim HCGA Momiasi Indonesia' },
  prob_karyawan_na: { grup: 'kontrak_na', judul: 'Probation berakhir · ke karyawan', ket: 'Dipakai bila karyawan belum punya akun HCS (juga untuk anak magang), jadi tanpa link form.', lama: 'kontrak_karyawan_na', vars: ['nama', 'posisi', 'akhir', 'batas', 'atasan'],
    subjek: 'Pengingat masa probation berakhir – {nama}',
    wa: 'Halo {nama},\n\nKami informasikan bahwa masa probation Anda sebagai {posisi} akan berakhir pada {akhir}.\n\nTim HC akan menghubungi Anda untuk proses evaluasi bersama atasan.\n\nTerima kasih,\nTim HCGA Momiasi Indonesia' },
  prob_atasan_na: { grup: 'kontrak_na', judul: 'Probation berakhir · ke atasan', ket: 'Dipakai bila karyawan belum punya akun HCS (juga untuk anak magang): atasan cukup mengonfirmasi keputusan ke HC.', lama: 'kontrak_atasan_na', vars: ['nama', 'posisi', 'akhir', 'batas', 'atasan'],
    subjek: 'Konfirmasi masa probation – {nama}',
    wa: 'Halo {atasan},\n\nKami informasikan masa probation {nama} ({posisi}) akan berakhir pada {akhir}.\n\nMohon infokan ke HC paling lambat {batas} apakah {nama} diperpanjang, diangkat tetap, atau tidak diperpanjang.\n\nTerima kasih,\nTim HCGA Momiasi Indonesia' },
  pkwt_karyawan_na: { grup: 'kontrak_na', judul: 'Kontrak PKWT berakhir · ke karyawan', ket: 'Dipakai bila karyawan belum punya akun HCS (juga untuk anak magang), jadi tanpa link form.', lama: 'kontrak_karyawan_na', vars: ['nama', 'posisi', 'akhir', 'batas', 'atasan'],
    subjek: 'Pengingat kontrak PKWT berakhir – {nama}',
    wa: 'Halo {nama},\n\nKami informasikan bahwa kontrak PKWT Anda sebagai {posisi} akan berakhir pada {akhir}.\n\nTim HC akan menghubungi Anda untuk proses evaluasi bersama atasan.\n\nTerima kasih,\nTim HCGA Momiasi Indonesia' },
  pkwt_atasan_na: { grup: 'kontrak_na', judul: 'Kontrak PKWT berakhir · ke atasan', ket: 'Dipakai bila karyawan belum punya akun HCS (juga untuk anak magang): atasan cukup mengonfirmasi keputusan ke HC.', lama: 'kontrak_atasan_na', vars: ['nama', 'posisi', 'akhir', 'batas', 'atasan'],
    subjek: 'Konfirmasi kontrak PKWT – {nama}',
    wa: 'Halo {atasan},\n\nKami informasikan kontrak PKWT {nama} ({posisi}) akan berakhir pada {akhir}.\n\nMohon infokan ke HC paling lambat {batas} apakah {nama} diperpanjang, diangkat tetap, atau tidak diperpanjang.\n\nTerima kasih,\nTim HCGA Momiasi Indonesia' }
};
const AKUN_GRUP = { akun: 'Akun HCS', kontrak: 'Probation & kontrak PKWT', kontrak_na: 'Probation & kontrak PKWT · karyawan belum punya akun HCS', a360: 'Asesmen 360°' };
/* teks yang dulu diatur di Pengaturan Talenta (satu template untuk probation & PKWT, kata diganti {jenis}) tetap dipakai sampai diubah di sini */
const akunTplLama = k => { const t = AKUN_TPL[k], l = t.lama && (S.taTpl || {})[t.lama], j = /^prob/.test(k) ? 'masa probation' : 'kontrak PKWT';
  return l && l.wa ? { subjek: (l.subjek || t.subjek).replace(/\{jenis\}/g, j), wa: l.wa.replace(/\{jenis\}/g, j) } : {}; };
const akunTpl = k => ({ ...AKUN_TPL[k], ...akunTplLama(k), ...((S.akunTpl || {})[k] || {}) });
const situsHCS = () => typeof BASE !== 'undefined' ? BASE : 'https://hcga.momiasi.com/';
const akunPesan = (k, u, link) => { const t = akunTpl(k), v = { nama: u.nama.split(' ')[0], email: u.email, link: link || '', situs: situsHCS() }; return { subjek: fillTpl(t.subjek, v), text: fillTpl(t.wa, v) }; };
const lvOf = u => LEVELS.includes(u.level) ? u.level : 'Staff';
const tarifA = u => { const lv = lvOf(u); return S.rateA[lv] || S.rateA[TARIF_LAMA[lv]] || (lv === 'Intern' ? TARIF_INTERN : S.rateA.Staff) || {}; };
if (S && (S.rateA.Head || LEVELS.some(lv => !S.rateA[lv]))) S.rateA = rateAPerLevel(S.rateA);   // tarif lama / level baru → lengkapi per level
const room = id => S.rooms.find(r => r.id === id);
/* lokasi kantor ruang meeting; ruang tanpa lokasi = Head Office */
const LOKASI = { ho: 'Head Office', kopo: 'Kopo' };
const lokRoom = r => r.lok || 'ho';
const roomsDi = lok => S.rooms.filter(r => lokRoom(r) === lok);
let lokRuang = () => { try { const v = localStorage.getItem('momiasi-lok-ruang'); return LOKASI[v] ? v : 'ho'; } catch (e) { return 'ho'; } };
const lokSimpan = v => { try { localStorage.setItem('momiasi-lok-ruang', v); } catch (e) {} };
const fasTxt = r => r.fas ? ` · ${esc(r.fas)}` : '';
const veh = id => S.vehicles.find(v => v.id === id);
const me = () => user(S.meId || PERSONA[S.persona]);
const isHCGA = () => S.persona === 'admin' || S.persona === 'superadmin';
const isSuper = () => S.persona === 'superadmin';
/* Super Admin bisa mengajukan atas nama karyawan lain (form ?untuk=<id>); pengajuan tetap milik orang itu & ikut alur persetujuannya */
let ATAS_NAMA = null;
const byNamaU = (a, b) => (a.nama || '').localeCompare(b.nama || '', 'id', { sensitivity: 'base' });
const bisaDiwakili = u => u && u.akun !== 'nonaktif' && u.akun !== 'menunggu' && u.posisi !== 'Driver';
const pengaju = () => (isSuper() && ATAS_NAMA && bisaDiwakili(S.users.find(u => u.id === ATAS_NAMA)) && S.users.find(u => u.id === ATAS_NAMA)) || me();
const atasNama = () => pengaju().id !== me().id;
function untukBar() {
  if (!isSuper()) return '';
  const p = pengaju(), lain = S.users.filter(u => u.id !== me().id && bisaDiwakili(u)).sort((a, b) => a.nama.localeCompare(b.nama));
  return `<div class="untuk${atasNama() ? ' on' : ''}"><div class="f"><label for="untuk">Diajukan untuk</label><select id="untuk">${opts([['', `Saya sendiri · ${me().nama}`], ...lain.map(u => [u.id, `${u.nama} · ${u.dept || '-'}`])], atasNama() ? p.id : '')}</select></div>
    <p>${atasNama() ? `Tercatat sebagai pengajuan <b>${esc(p.nama)}</b> dan masuk ke alur persetujuannya. ${esc(p.nama.split(' ')[0])} mendapat notifikasi, nama Anda tercatat di riwayat.` : 'Sebagai Super Admin, Anda bisa mengajukan atas nama karyawan lain. Pilih orangnya dulu sebelum mengisi form.'}</p></div>`;
}
/* dipanggil saat menyimpan pengajuan baru: tandai siapa yang membuat & kabari pemiliknya */
function atasNamaSimpan(o, teks, link) {
  if (!atasNama()) return;
  o.oleh = me().id; o.log[o.log.length - 1].act = `Mengajukan atas nama ${pengaju().nama}`;
  notify(o.userId, `${me().nama} (Super Admin) ${teks} atas nama Anda`, link);
}
const hcIds = () => S.users.filter(u => (u.role === 'admin' || u.role === 'superadmin') && u.akun !== 'nonaktif').sort((a, b) => (b.role === 'superadmin') - (a.role === 'superadmin')).map(u => u.id);
const HCGA_IDS = { includes: id => hcIds().includes(id), forEach: f => hcIds().forEach(f), get 0() { return hcIds()[0]; } };
const drivers = () => S.users.filter(u => u.posisi === 'Driver');

function nextNo(p) {
  S.seq[p] = (S.seq[p] || 0) + 1;
  return `${p}/${TODAY.slice(0, 4)}/${TODAY.slice(5, 7)}/${String(S.seq[p]).padStart(3, '0')}`;
}
function notify(userId, text, link) { S.notifs.unshift({ id: uid(), userId, text, link, t: Date.now(), read: false }); }
function notifyHCGA(text, link) { HCGA_IDS.forEach(id => notify(id, text, link)); }
/* ---------- daftar divisi: diatur Super Admin (Pengaturan → Divisi), disimpan di settings 'divisi'; kosong = daftar bawaan ---------- */
const divisiList = () => (Array.isArray(S.divisi) && S.divisi.length ? S.divisi : DIVISI);
/* jumlah karyawan aktif per divisi: akun HCS + karyawan tanpa akun di Data Karyawan */
const divisiAnggota = d => S.users.filter(u => u.dept === d && !sudahKeluar(u) && u.akun !== 'menunggu' && u.akun !== 'ditolak').length + (S.karyawan || []).filter(k => !k.userId && !k.keluar && k.dept === d).length;
/* ---------- fungsi HC: approval dipisah per tim (GA / LnD / TA), diatur Super Admin di Pengaturan → Karyawan & akun ----------
   Selama belum ada satu pun anggota HC yang diberi fungsi itu, semua admin HC tetap bisa approve (perilaku lama). */
const HC_FUNGSI = { ga: 'GA', lnd: 'LnD', ta: 'TA' };
const HC_FUNGSI_L = { ga: 'General Affairs', lnd: 'Learning & Development', ta: 'Talent Acquisition' };
const fungsiOf = u => (u && Array.isArray(u.fungsiHC) ? u.fungsiHC : []);
const fungsiDiatur = f => hcIds().some(id => fungsiOf(user(id)).includes(f));
function hcBoleh(f) { return isHCGA() && (!fungsiDiatur(f) || fungsiOf(me()).includes(f)); }
const hcFungsiIds = f => fungsiDiatur(f) ? hcIds().filter(id => fungsiOf(user(id)).includes(f)) : hcIds();
function notifyHC(f, text, link) { hcFungsiIds(f).forEach(id => notify(id, text, link)); }
function addLog(o, act, note) { (o.log = o.log || []).push({ t: Date.now(), by: me().id, act, note: note || '' }); }

function delegasiAktif(fromId) {
  const g = S.delegasi;
  return g && g.from === fromId && TODAY >= g.mulai && TODAY <= g.sampai ? g.to : null;
}
function canApproveAtasan(t, uidv) {
  const a = user(t.userId).atasan;
  return a === uidv || delegasiAktif(a) === uidv;
}

function allowance(t) {
  const u = user(t.userId);
  const days = Math.max(1, daysBetween(t.berangkat, t.pulang) + 1);
  if (t.kategori === 'A') {
    const r = tarifA(u)[t.wilayah] || 0;
    return { days, per: r, total: r * days, label: `Kategori A · ${lvOf(u)} · ${WIL[t.wilayah] || ''}` };
  }
  const b = S.rateB.find(x => x.id === t.rateB) || S.rateB[0];
  const per = b.transport + b.lunch;
  return { days, per, total: per * days, label: `Kategori B · ${b.kategori} · ${b.kendaraan}`, b };
}
function perluTiket(m) { return m === 'Pesawat' || m === 'Kereta'; }
function kelasM(m, zona) {
  if (!m || !zona) return null;
  const z = S.zona.find(x => x.moda === m);
  return z ? z[zona] : null;
}
function kelas(t) { return kelasM(t.moda, t.zona); }
function modaBeda(t) { return !!t.modaPulang && (t.modaPulang !== t.moda || (t.modaPulangKet || '') !== (t.modaKet || '')); }
function kelasPulang(t) { return kelasM(modaBeda(t) ? t.modaPulang : t.moda, t.zona); }
// Teks moda: satu baris bila PP sama, dua bagian (Berangkat / Pulang) bila beda
function modaContoh(m) { return { Kereta: 'KA Papandayan', Travel: 'Travel Bhinneka', Pesawat: 'Garuda Indonesia', Bus: 'Bus Primajasa', 'Kapal laut': 'KM Kelud', 'Mobil kantor': 'Innova B 1234 ABC' }[m] || ''; }
function modaSatu(m, ket, k) { return esc(m) + (ket ? ` (${esc(ket)})` : '') + (k ? ' · ' + k : ''); }
function modaTeks(t, sep) {
  if (!modaBeda(t)) return modaSatu(t.moda, t.modaKet, kelas(t));
  return `Berangkat: ${modaSatu(t.moda, t.modaKet, kelas(t))}${sep || '<br>'}Pulang: ${modaSatu(t.modaPulang, t.modaPulangKet, kelasPulang(t))}`;
}
function tstat(t) {
  if (t.status !== 'siap') return t.status;
  if (TODAY < t.berangkat) return 'siap';
  if (TODAY <= t.pulang) return 'dinas';
  return 'perlu_settle';
}
const nights = t => t.hotelInfo?.malam || Math.max(1, daysBetween(t.berangkat, t.pulang));
const hotelIn = t => t.hotelInfo?.checkin || t.berangkat;
function caItemsOf(t) { return t.caItems && t.caItems.length ? t.caItems : [{ jenis: CA_JENIS[0], ket: '', nominal: t.ca }]; }
/* ===== rombongan & reimburse =====
   Pengaju = PIC. peserta = karyawan lain yang ikut (id akun).
   Kat. A (luar kota): uang saku tiap orang sesuai level jabatannya, dicairkan dulu ke PIC (CA).
   Kat. B (ops visit): reimburse setelah kunjungan sesuai struk, maks. tarif.
     Klaim dipilih per orang: bensin saja, bensin + makan, atau makan saja (membonceng). */
const REIMB = { bensin: 'Bensin saja', 'bensin+makan': 'Bensin + makan', makan: 'Makan saja' };
const klaimOf = (t, id) => t.klaim?.[id] || t.reimb || 'bensin';   // t.reimb: data lama (satu pilihan untuk semua)
const tripOrang = t => [t.userId, ...(t.peserta || []).filter(x => x !== t.userId)];
const ikutDinas = (t, id) => (t.peserta || []).includes(id);
function rombongan(t) {
  const days = Math.max(1, daysBetween(t.berangkat, t.pulang) + 1), ids = tripOrang(t);
  if (t.kategori === 'A') {
    const rows = ids.map(id => { const u = user(id), per = tarifA(u)[t.wilayah] || 0; return { id, nama: u.nama, posisi: lvOf(u), per, total: per * days }; });
    return { days, n: ids.length, rows, total: rows.reduce((a, r) => a + r.total, 0) };
  }
  const b = S.rateB.find(x => x.id === t.rateB) || S.rateB[0];
  // nominal diajukan per orang (t.nom) boleh lebih kecil dari batas; kosong = sebesar batas
  const aju = (id, j, cap) => { const v = t.nom?.[id]?.[j]; return v == null || v === '' ? cap : Math.min(Math.max(0, +v || 0), cap); };
  const rows = ids.map(id => { const k = klaimOf(t, id), bn = k.includes('bensin') ? b.transport * days : 0, mk = k.includes('makan') ? b.lunch * days : 0, ab = aju(id, 'bensin', bn), am = aju(id, 'makan', mk);
    return { id, nama: user(id).nama, posisi: lvOf(user(id)), klaim: k, bensin: bn, makan: mk, total: bn + mk, ajuB: ab, ajuM: am, aju: ab + am, bukti: t.bukti?.[id] || [] }; });
  const sum = k => rows.reduce((a, r) => a + r[k], 0), nB = rows.filter(r => r.klaim.includes('bensin')).length, nM = rows.filter(r => r.klaim.includes('makan')).length;
  return { days, n: ids.length, b, nB, nM, bensin: sum('bensin'), makan: sum('makan'), max: sum('total'), ajuB: sum('ajuB'), ajuM: sum('ajuM'), aju: sum('aju'), rows };
}
/* hasil reimburse kat. B: total struk per jenis vs batas */
function reimbHitung(t) {
  const r = rombongan(t), it = t.settlement?.items || [], jum = j => it.filter(x => (x.j || 'bensin') === j).reduce((a, x) => a + (+x.nominal || 0), 0);
  const sb = jum('bensin'), sm = jum('makan'), bb = Math.min(sb, r.bensin), bm = Math.min(sm, r.makan);
  return { r, sb, sm, bb, bm, bayar: bb + bm, potong: sb + sm - bb - bm };
}
/* ops visit: nominal yang disetujui HCGA (bisa lebih kecil dari yang diajukan) */
const opsDisetujui = t => t.settlement?.dibayar ?? t.settlement?.disetujui ?? null;
function settleTotal(t) { return (t.settlement?.items || []).reduce((a, x) => a + (+x.nominal || 0), 0); }

function roomState(b) {
  if (b.status !== 'disetujui') return b.status;
  const n = nowMin(), st = toMin(b.mulai), en = toMin(b.selesai);
  // tanpa check-in: booking yang disetujui memegang ruangan sampai jam selesai
  if (b.tanggal < TODAY) return 'selesai';
  if (b.tanggal > TODAY) return 'disetujui';
  return n >= en ? 'selesai' : n >= st ? 'berlangsung' : 'disetujui';
}
function overlap(a1, a2, b1, b2) { return toMin(a1) < toMin(b2) && toMin(b1) < toMin(a2); }
function roomConflicts(roomId, tanggal, mulai, selesai, exceptId) {
  return S.roomb.filter(x => x.id !== exceptId && x.roomId === roomId && x.tanggal === tanggal && ['menunggu_hcga', 'disetujui'].includes(x.status) && !['hangus', 'selesai'].includes(roomState(x)) && overlap(mulai, selesai, x.mulai, x.selesai));
}
/* booking mobil bisa lebih dari 1 hari: tanggal + mulai = berangkat, pulang + selesai = perkiraan kembali */
const carPulang = c => c.pulang || c.tanggal;
const carMulti = c => carPulang(c) !== c.tanggal;
const carJam = c => carMulti(c) ? `${jam(c.mulai)} – ${fds(carPulang(c))} ${jam(c.selesai)}` : `${jam(c.mulai)}–${jam(c.selesai)}`;
const carAktifPada = (c, d) => c.tanggal <= d && d <= carPulang(c);
const carOverlap = (a, b) => `${a.tanggal} ${a.mulai}` < `${carPulang(b)} ${b.selesai}` && `${b.tanggal} ${b.mulai}` < `${carPulang(a)} ${a.selesai}`;
/* jadwal mobil kantor untuk semua karyawan (siapa memakai, jam, tujuan, driver).
   Prototype: dari S.cars; versi online: digabung dengan ringkasan dari server (S.armada). */
const MOBIL_ST = ['menunggu_driver', 'dijadwalkan', 'berjalan', 'selesai'];
let jadwalMobil = () => S.cars.filter(c => c.assign?.type === 'kantor' && MOBIL_ST.includes(c.status));
let armadaSegarkan = () => {};
function carBusy(field, id, c) {
  return jadwalMobil().filter(x => x.id !== c.id && ['dijadwalkan', 'berjalan', 'menunggu_driver'].includes(x.status) && x.assign?.type === 'kantor' && x.assign[field] === id && carOverlap(c, x));
}
function dueState(s) {
  if (!s) return null;
  const n = daysBetween(TODAY, s);
  return n < 0 ? 'red' : n <= 30 ? 'amber' : null;
}

/* ===== cek email: tolak format salah & salah ketik umum (gmail.con, gmial.com, …) =====
   Salinan yang sama ada di supabase/functions/_shared/email.ts — ubah keduanya bersamaan. */
const EMAIL_DOMAIN = ['gmail.com', 'googlemail.com', 'yahoo.com', 'yahoo.co.id', 'ymail.com', 'hotmail.com', 'outlook.com', 'outlook.co.id', 'live.com', 'icloud.com', 'momiasi.id', 'momiasi.com', 'littlemommies.id'];
const EMAIL_TLD_SALAH = ['con', 'cmo', 'cm', 'cpm', 'comm', 'coom', 'ocm', 'vom', 'xom', 'om', 'c', 'co.od', 'id.co', 'og', 'ogr', 'nett', 'nte'];
function jarakEdit(a, b) {
  const d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } }
  return d[b.length];
}
/** '' bila email wajar; selain itu pesan kesalahan yang bisa langsung ditampilkan. */
function cekEmail(raw) {
  const e = String(raw || '').trim().toLowerCase();
  if (!e) return 'Email wajib diisi.';
  if (!/^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(e) || /\.\.|^\.|\.@|@-|-\./.test(e)) return 'Format email tidak valid. Contoh: nama@gmail.com';
  const [lokal, dom] = e.split('@');
  if (EMAIL_DOMAIN.includes(dom)) return '';
  const saran = (d => d && `${lokal}@${d}`)(EMAIL_DOMAIN.map(d => [d, jarakEdit(dom, d)]).filter(([d, n]) => n <= 2 && dom.length >= 6 && d.split('.')[0] !== dom).sort((a, b) => a[1] - b[1])[0]?.[0]);
  if (saran) return `Sepertinya ada salah ketik. Maksud Anda ${saran}?`;
  const tld = dom.split('.').slice(1).join('.'), akhir = dom.split('.').pop();
  if (EMAIL_TLD_SALAH.includes(akhir) || EMAIL_TLD_SALAH.includes(tld)) return `Akhiran ".${akhir}" sepertinya salah ketik (misalnya .com). Periksa lagi email Anda.`;
  return '';
}
