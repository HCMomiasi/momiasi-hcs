// Peta data HCS -> tab spreadsheet cadangan. Murni JS supaya bisa diuji di luar server.
// TIDAK disalin: gaji (FPK, offering), nilai/jawaban tes & penilaian, dan catatan riwayat TA/L&D (bisa memuat gaji atau nilai).
// Jenis kolom: t teks, n angka, d tanggal 'YYYY-MM-DD', w waktu (ms).
const T = (h, f) => [h, 't', f], N = (h, f) => [h, 'n', f], D = (h, f) => [h, 'd', f], W = (h, f) => [h, 'w', f];
const WIL = { jabo: 'Jabodetabek', prov: 'Antar provinsi', pulau: 'Luar pulau', intl: 'Internasional' };
const KONS = { snack: 'Snack & minum', makan: 'Makan siang', malam: 'Makan malam / lembur', lain: 'Lainnya' };
const ST = { menunggu_atasan: 'Menunggu atasan', menunggu_hcga: 'Menunggu HCGA', menunggu_direktur: 'Menunggu Direktur', menunggu_hcm: 'Menunggu HC Manager', menunggu_ta: 'Menunggu TA', menunggu_driver: 'Menunggu driver',
  pemesanan: 'Pemesanan tiket & CA', siap: 'Disetujui, CA & tiket siap', settlement: 'Verifikasi settlement', finance: 'Proses Finance', pengembalian: 'Konfirmasi pengembalian dana', cek_kembali: 'Verifikasi pengembalian', selesai: 'Selesai', ditolak: 'Ditolak', dibatalkan: 'Dibatalkan', dijadwalkan: 'Dijadwalkan', berjalan: 'Berjalan',
  disetujui: 'Disetujui', proses_beli: 'Proses pembelian', dipesan: 'Dipesan', diterima: 'Diterima GA', diserahkan: 'Diserahkan ke karyawan', mencari: 'Dalam pencarian', terpenuhi: 'Terpenuhi', terlaksana: 'Pasca training' };
const STAGE = { hr: 'Interview HR', user: 'Interview user', tes: 'Tes skill', offering: 'Offering', bergabung: 'Bergabung', ditolak: 'Ditolak', mundur: 'Mengundurkan diri' };
const INV = { terkirim: 'menunggu konfirmasi', hadir: 'hadir', jadwal_ulang: 'minta jadwal ulang', tolak: 'tidak bersedia' };
const st = o => ST[o.status] || o.status || '';
const ya = v => v ? 'Ya' : 'Tidak', sudah = v => v ? 'Sudah' : 'Belum';
const total = a => (a || []).reduce((s, x) => s + (+x.nominal || 0), 0);
const last = (o, re) => (o.log || []).filter(l => re.test(l.act)).pop();
const pemohon = [T('Pemohon', (o, c) => c.nama(o.userId)), T('Divisi', (o, c) => c.dept(o.userId))];
// keputusan terakhir + catatannya: hanya untuk GA & Admin
const putusan = [T('Disetujui / ditolak oleh', (o, c) => { const l = last(o, /^(Menyetujui|Menolak|Menjadwalkan|Mengarahkan)/); return l ? c.nama(l.by) : ''; }),
  T('Catatan keputusan', o => last(o, /^(Menyetujui|Menolak)/)?.note || '')];

export const TAB = [
  { tbl: 'trips', nama: 'Perjalanan dinas', cols: [T('No', o => o.no), ...pemohon, T('Kategori', o => o.kategori), T('Kegiatan', o => o.kegiatan), T('Tujuan', o => o.tujuan), T('Wilayah', o => WIL[o.wilayah] || o.wilayah), D('Berangkat', o => o.berangkat), D('Pulang', o => o.pulang),
    T('Keperluan', o => o.keperluan), T('Transportasi', o => o.moda), T('Hotel', o => ya(o.hotel)), N('Cash advance', o => o.ca), T('Penerima CA', (o, c) => c.nama(o.caPic || o.userId)), W('CA dicairkan', o => o.caPaidAt), T('Tiket', o => o.booking?.transport), T('Hotel dipesan', o => o.booking?.hotel),
    N('Realisasi', o => o.settlement ? o.settlement.dibayar ?? o.settlement.disetujui ?? total(o.settlement.items) : null), N('Selisih CA', o => o.settlement ? (o.ca || 0) - total(o.settlement.items) : null), W('Settlement diverifikasi', o => o.settlement?.verifiedAt), T('Status', st), ...putusan] },
  { tbl: 'cars', nama: 'Booking mobil', cols: [T('No', o => o.no), ...pemohon, D('Tanggal', o => o.tanggal), T('Mulai', o => o.mulai), T('Selesai', o => o.selesai), T('Tujuan', o => o.tujuan), N('Penumpang', o => o.penumpang), T('Keperluan', o => o.keperluan),
    T('Jenis armada', o => ({ kantor: 'Mobil kantor', eksternal: 'Mobil eksternal', umum: 'Transportasi umum' })[o.assign?.type]), T('Mobil / vendor', (o, c) => o.assign?.vehicleId ? c.mobil(o.assign.vehicleId) : o.assign?.vendor), T('Driver', (o, c) => c.nama(o.assign?.driverId)),
    N('Biaya eksternal', o => o.assign?.biaya), N('Km awal', o => o.trip?.odoStart), N('Km akhir', o => o.trip?.odoEnd), N('BBM', o => o.trip?.bbm), N('Tol', o => o.trip?.tol), N('Parkir', o => o.trip?.parkir), T('Status', st), ...putusan] },
  { tbl: 'roomb', nama: 'Ruang meeting', cols: [T('No', o => o.no), ...pemohon, T('Ruang', (o, c) => c.ruang(o.roomId)), T('Judul', o => o.judul), D('Tanggal', o => o.tanggal), T('Mulai', o => o.mulai), T('Selesai', o => o.selesai), N('Peserta', o => o.peserta),
    T('Konsumsi', o => !o.konsumsi || o.konsumsi.jenis === 'none' ? '' : (o.konsumsi.items || [{ j: o.konsumsi.jenis, porsi: o.konsumsi.porsi }]).map(x => `${KONS[x.j] || x.j} ${x.porsi} porsi`).join(' + ')), T('Catatan konsumsi', o => o.konsumsi?.catatan), W('Check-in', o => o.checkinAt), T('Status', st), ...putusan] },
  { tbl: 'aset', nama: 'Pembelian aset', cols: [T('No', o => o.no), ...pemohon, T('Barang', o => o.nama), T('Kategori', o => o.kategori), N('Qty', o => o.qty), N('Perkiraan harga satuan', o => o.harga), D('Dibutuhkan', o => o.tanggal), T('Keperluan', o => o.keperluan), T('Link', o => o.link),
    T('Alur approval', (o, c) => (o.appr || []).map(x => `${c.nama(x.uid)}: ${x.tolak ? 'ditolak' : x.at ? 'disetujui' : 'menunggu'}`).join(' > ')), T('Vendor', o => o.beli?.vendor), N('Total pembelian', o => o.beli?.total), T('No order', o => o.beli?.order), D('Estimasi tiba', o => o.beli?.eta),
    T('Kode aset', o => o.terima?.kode), T('Kondisi', o => o.terima?.kondisi), W('Diterima GA', o => o.terima?.at), W('Dikonfirmasi pemohon', o => o.konfirmAt), T('Status', st), ...putusan] },
  { tbl: 'konsumsi', nama: 'Pengajuan konsumsi', cols: [T('No', o => o.no), ...pemohon, D('Dibutuhkan', o => o.tanggal), T('Jam', o => o.jam), T('Lokasi', o => ({ ho: 'Head Office', kopo: 'Kopo' })[o.lok] || o.lok),
    T('Konsumsi', o => (o.items || []).map(x => `${x.j === 'lain' && o.lainKet ? o.lainKet : KONS[x.j] || x.j} ${x.porsi} porsi`).join(' + ')), T('Catatan', o => o.catatan), T('Alasan', o => o.alasan),
    T('Dipesan dari', o => o.pesan?.vendor), W('Diantar', o => o.antar?.at), N('Biaya', o => o.antar?.total), T('Status', st), ...putusan] },
  { tbl: 'fpk', nama: 'FPK', cols: [T('No', o => o.no), ...pemohon, T('Posisi', o => o.jabatan), T('Divisi posisi', o => o.dept), T('Perusahaan', o => o.company), T('Level', o => o.level), T('Status kepegawaian', o => o.statusPeg), N('Jumlah', o => o.jumlah), T('Alasan', o => o.alasanKet || o.alasan),
    D('Tanggal permintaan', o => o.tglMinta), D('Target mulai kerja', o => o.tglMulai), D('Deadline', o => o.deadline), T('PIC TA', (o, c) => c.nama(o.picTA)), W('Disetujui', o => o.approvedAt), T('Status', st)] },
  { tbl: 'cands', nama: 'Kandidat', cols: [T('Nama', o => o.nama), T('No FPK', (o, c) => c.fpk(o.fpkId)?.no), T('Posisi', (o, c) => c.fpk(o.fpkId)?.jabatan), T('Divisi', (o, c) => c.fpk(o.fpkId)?.dept || o.dept), T('Email', o => o.email), T('No WA', o => o.hp), T('Sumber', o => o.sumber), D('Tanggal melamar', o => o.tglLamar),
    T('Tahap', o => STAGE[o.stage] || o.stage), ...['hr', 'user'].map(j => T(j === 'hr' ? 'Interview HR' : 'Interview user', o => { const i = (o.invites || []).filter(x => x.jenis === j).pop(); return i ? `${i.tgl} ${i.jam} (${INV[i.status] || i.status})` : ''; })),
    T('Form penilaian HR', o => sudah(o.hr)), T('Form penilaian user', o => sudah(o.uif)), T('Offering', o => o.offer ? ({ menunggu: 'Menunggu jawaban', terima: 'Diterima', tolak: 'Ditolak' })[o.offer.resp] || 'Terkirim' : ''), D('Mulai kerja', o => o.offer?.mulai)] },
  { tbl: 'reviews', nama: 'Review probation & kontrak', cols: [T('Karyawan', (o, c) => c.nama(o.userId)), T('Divisi', (o, c) => c.dept(o.userId)), T('Jenis', o => o.jenis === 'probation' ? 'Probation' : 'Kontrak'), D('Berakhir', o => o.akhir), N('Jumlah pengingat', o => (o.reminders || []).length), W('Pengingat terakhir', o => (o.reminders || []).slice(-1)[0]?.at),
    T('Probation feedback', o => o.jenis === 'probation' ? sudah(o.pfb) : ''), T('Contract review', o => sudah(o.ecr)), T('Self-reflection', o => sudah(o.self)), T('Performance review', o => sudah(o.perf)), T('Agenda final', o => o.agenda ? `${o.agenda.tgl} ${o.agenda.jam}` : ''), T('Keputusan HC', o => o.keputusan?.hasil), N('Durasi (bulan)', o => o.keputusan?.durasi || null), W('Tanggal keputusan', o => o.keputusan?.at), T('Status', st)] },
  { tbl: 'trainings', nama: 'Training', cols: [T('No', o => o.no), ...pemohon, T('Judul', o => o.judul), T('Penyelenggara', o => o.penyelenggara), T('Vendor', o => o.vendor), T('Mode', o => o.mode), D('Tanggal pengajuan', o => o.tglAju), D('Pelaksanaan', o => o.tanggal), N('Jumlah peserta', o => (o.peserta || []).length), T('Peserta', (o, c) => (o.peserta || []).map(c.nama).join(', ')),
    N('Harga per orang', o => o.harga), N('Total biaya', o => (o.harga || 0) * (o.peserta || []).length), ...[['commit', 'Commitment letter'], ['reaction', 'Form reaction'], ['result', 'Training result']].map(([k, l]) => T(l, o => k === 'result' ? sudah(o.prog?.[o.userId]?.result) : `${(o.peserta || []).filter(u => o.prog?.[u]?.[k]).length} dari ${(o.peserta || []).length}`)), W('Selesai', o => o.selesaiAt), T('Status', st)] },
  { tbl: 'onb', nama: 'Onboarding', cols: [T('Karyawan', (o, c) => c.nama(o.userId)), T('Divisi', (o, c) => c.dept(o.userId)), D('Bergabung', o => o.join), T('Pretest', o => sudah(o.pre)), T('Pemaparan', o => sudah(o.pemaparanAt)), T('Posttest', o => sudah(o.post)),
    N('Tugas selesai', o => (o.tasks || []).filter(k => k.status === 'selesai').length), N('Total tugas', o => (o.tasks || []).length), W('Selesai', o => o.selesaiAt), T('Status', o => o.status === 'berjalan' ? 'Berjalan' : st(o))] },
  { tbl: 'evals', nama: 'Penilaian 360', cols: [T('Karyawan', (o, c) => c.nama(o.userId)), T('Divisi', (o, c) => c.dept(o.userId)), T('Training', o => o.trainingNama), W('Dibuat HC', o => o.at), N('Penilai selesai', o => (o.penilai || []).filter(p => p.at || p.s).length), N('Total penilai', o => (o.penilai || []).length), T('Penilai', (o, c) => (o.penilai || []).map(p => `${c.nama(p.uid)} (${p.hub})`).join(', '))] }
];

export function konteks({ users = [], vehicles = [], rooms = [], fpk = [] }) {
  const m = a => new Map(a.map(x => [x.id, x])), u = m(users), v = m(vehicles), r = m(rooms), f = m(fpk);
  return { nama: id => id ? u.get(id)?.nama || '(akun dihapus)' : '', dept: id => u.get(id)?.dept || '', mobil: id => { const x = v.get(id); return x ? `${x.nama} ${x.plat || ''}`.trim() : ''; }, ruang: id => r.get(id)?.nama || id || '', fpk: id => f.get(id) };
}
const bersih = (v, t) => v == null || v === '' ? '' : t === 'n' ? (Number.isFinite(+v) ? +v : '') : t === 'w' ? (Number.isFinite(+v) ? +v : Date.parse(v) || '') : t === 'd' ? (/^\d{4}-\d{2}-\d{2}/.test(v) ? String(v).slice(0, 10) : '') : String(v).slice(0, 2000);
// baris: ID + kolom tab + Dibuat + Diperbarui + Data di HCS
export const kepala = tab => [['ID', 't'], ...tab.cols.map(([h, t]) => [h, t]), ['Dibuat', 'w'], ['Diperbarui', 'w'], ['Data di HCS', 't']];
export function baris(tab, rec, ctx) {
  const o = rec.data || {};
  return [String(rec.id), ...tab.cols.map(([, t, f]) => { let v; try { v = f(o, ctx); } catch (_) { v = ''; } return bersih(v, t); }), bersih(rec.created_at, 'w'), bersih(rec.updated_at, 'w'), 'Aktif'];
}
