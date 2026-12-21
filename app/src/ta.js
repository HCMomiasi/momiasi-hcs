/* ======================= TALENT ACQUISITION ======================= */
function ofrWa() { return 'Halo {nama},\n\nSelamat! Dengan senang hati kami menyampaikan Surat Penawaran Kerja untuk posisi {posisi} di Momiasi Indonesia.\n\nSurat penawaran dapat Anda baca dan unduh (PDF) melalui link berikut:\n{link}\n\nSilakan pelajari terlebih dahulu. Jika ada pertanyaan, kami terbuka untuk berdiskusi. Apabila Anda menyetujui penawaran ini, silakan tanda tangani secara digital melalui link yang sama.\n\nKami menantikan kabar baik dari Anda.\nTim Talent Acquisition Momiasi Indonesia'; }
const STG = [['hr', 'Interview HR'], ['tes', 'Tes skill'], ['user', 'Interview user'], ['offering', 'Offering'], ['bergabung', 'Bergabung']];
const STG_L = Object.fromEntries([...STG, ['ditolak', 'Ditolak'], ['mundur', 'Mengundurkan diri']]);
const stgPill = s => `<span class="pill ${s === 'bergabung' ? 'teal' : s === 'ditolak' || s === 'mundur' ? 'gray' : s === 'offering' ? 'amber' : 'blue'}">${STG_L[s]}</span>`;
const FPK_ST = { menunggu_manager: ['Menunggu Manager', 'amber'], menunggu_direktur: ['Menunggu Direktur', 'amber'], menunggu_hcm: ['Menunggu HC Manager', 'amber'], menunggu_ta: ['Menunggu TA', 'amber'], mencari: ['Dalam pencarian', 'blue'], terpenuhi: ['Terpenuhi', 'teal'], ditolak: ['Ditolak', 'red'], dibatalkan: ['Dibatalkan', 'gray'] };
const fpkPill = f => `<span class="pill ${FPK_ST[f.status][1]}">${FPK_ST[f.status][0]}</span>`;
const INV_ST = { terkirim: ['Menunggu konfirmasi', 'amber'], hadir: ['Bersedia hadir', 'teal'], jadwal_ulang: ['Minta jadwal ulang', 'blue'], tolak: ['Tidak bersedia', 'red'], diganti: ['Jadwal diganti', 'gray'] };
const invPill = s => `<span class="pill ${INV_ST[s][1]}">${INV_ST[s][0]}</span>`;
const JENIS_INV = { hr: 'Interview HR', user: 'Interview user' };
const SUMBER = ['LinkedIn', 'Jobstreet', 'Glints', 'Referral karyawan', 'Instagram Momiasi', 'Website / email langsung'];

function taSeed(d, now, L) {
  const D = 864e5, H = 36e5;
  const lines = s => s.split('|');
  const Q10 = lines('Ceritakan proyek video yang paling Anda banggakan dan peran Anda di dalamnya.|Software editing apa yang paling Anda kuasai? Tunjukkan contohnya.|Bagaimana Anda mengatur workflow saat ada 5 video dengan deadline berdekatan?|Bagaimana Anda menerima revisi dari tim konten?|Apa yang Anda ketahui tentang konten parenting Momiasi?|Format video apa yang menurut Anda paling efektif untuk TikTok & Reels?|Ceritakan pengalaman Anda bekerja dalam tim kreatif.|Bagaimana Anda mengikuti tren editing terbaru?|Apa ekspektasi Anda terhadap atasan dan tim?|Mengapa Anda tertarik bergabung dengan Momiasi?');
  const fpk = [
    { id: 'f1', no: 'FPK/2026/10/007', userId: 'u2', jabatan: 'Video Editor', dept: 'Branding', gajiMin: 5000000, gajiMax: 6500000, level: 'Staff', statusPeg: 'PKWT', jumlah: 1, tesSkill: 'Editing video pendek 60 detik dari footage mentah', deadline: d(21), picTA: 'u15', tglMinta: d(-30), tglMulai: d(30), alasan: 'baru', alasanKet: 'Volume produksi video naik 2x sejak kanal TikTok aktif.', jobdesc: lines('Mengedit video konten harian (TikTok, Reels, YouTube Shorts)|Menyiapkan motion graphic sederhana & subtitle|Mengelola arsip footage tim'), kualifikasi: lines('Portofolio editing video min. 10 karya|Menguasai Premiere Pro / CapCut|Memahami tren konten short-form'), umurMin: 21, umurMax: 30, pendidikan: 'Min. D3 semua jurusan', pengalaman: 'Min. 1 tahun sebagai video editor', tambahan: 'Diutamakan domisili Bandung', pertanyaan: Q10, tesList: lines('Edit footage mentah menjadi video 60 detik|Buat subtitle & thumbnail|Presentasi hasil 10 menit'), target: lines('Output 25 video/bulan|Rata-rata waktu edit < 1 hari per video|Arsip footage tertata'), status: 'mencari', log: [L('u2', 'Mengajukan', 30 * D), L('u9', 'Menyetujui', 29 * D), L('u3', 'Menyetujui', 28 * D)], approvedAt: now - 28 * D },
    { id: 'f2', no: 'FPK/2026/11/009', userId: 'u8', jabatan: 'Social Media Specialist', dept: 'Marketing & Sales', gajiMin: 5000000, gajiMax: 6000000, level: 'Staff', statusPeg: 'PKWT', jumlah: 1, tesSkill: 'Membuat content plan 1 minggu', deadline: d(25), picTA: 'u15', tglMinta: d(-14), tglMulai: d(35), alasan: 'ganti', alasanKet: 'Menggantikan karyawan yang resign akhir Oktober.', jobdesc: lines('Mengelola akun Instagram & TikTok|Menyusun content plan bulanan|Membuat laporan performa mingguan'), kualifikasi: lines('Paham analytics Instagram & TikTok|Mampu copywriting'), umurMin: 21, umurMax: 28, pendidikan: 'Min. S1', pengalaman: 'Min. 1 tahun', tambahan: '', pertanyaan: Q10.map(x => x.replace('video', 'konten')), tesList: lines('Content plan 1 minggu|Analisis 3 postingan kompetitor'), target: lines('Engagement rate > 4%|Posting konsisten 2x/hari'), status: 'mencari', log: [L('u8', 'Mengajukan', 14 * D), L('u9', 'Menyetujui', 13 * D), L('u3', 'Menyetujui', 12 * D)], approvedAt: now - 12 * D },
    { id: 'f3', no: 'FPK/2026/11/011', userId: 'u11', jabatan: 'Host Live', dept: 'Marketing & Sales', gajiMin: 4500000, gajiMax: 5500000, level: 'Staff', statusPeg: 'PKWT', jumlah: 2, tesSkill: 'Simulasi live selling 10 menit', deadline: d(30), picTA: 'u15', tglMinta: d(-1), tglMulai: d(40), alasan: 'baru', alasanKet: 'Penambahan jam live shopping menjadi 3 sesi per hari.', jobdesc: lines('Membawakan live shopping TikTok & Shopee|Menyiapkan script live bersama tim'), kualifikasi: lines('Percaya diri di depan kamera|Komunikatif'), umurMin: 20, umurMax: 30, pendidikan: 'Min. SMA/SMK', pengalaman: 'Diutamakan pernah host live', tambahan: 'Bersedia shift', pertanyaan: Q10, tesList: lines('Simulasi live 10 menit'), target: lines('GMV per sesi naik 15%'), status: 'menunggu_direktur', log: [L('u11', 'Mengajukan', 20 * H)] },
    { id: 'f4', no: 'FPK/2026/11/010', userId: 'u14', jabatan: 'Admin Gudang', dept: 'SCM', gajiMin: 4000000, gajiMax: 4800000, level: 'Staff', statusPeg: 'PKWT', jumlah: 1, tesSkill: 'Tes Excel dasar', deadline: d(20), picTA: '', tglMinta: d(-5), tglMulai: d(30), alasan: 'baru', alasanKet: 'Gudang kedua mulai beroperasi Desember.', jobdesc: lines('Input stok masuk & keluar|Rekonsiliasi stok mingguan'), kualifikasi: lines('Teliti|Menguasai Excel'), umurMin: 20, umurMax: 30, pendidikan: 'Min. SMA/SMK', pengalaman: 'Min. 1 tahun admin gudang', tambahan: '', pertanyaan: Q10, tesList: lines('Tes Excel dasar'), target: lines('Selisih stok < 0,5%'), status: 'menunggu_hcm', log: [L('u14', 'Mengajukan', 5 * D), L('u9', 'Menyetujui', 4 * D)] },
    { id: 'f7', no: 'FPK/2026/11/012', userId: 'u8', jabatan: 'Customer Relation Management', dept: 'Marketing & Sales', gajiMin: 5000000, gajiMax: 6500000, level: 'Officer', statusPeg: 'PKWT', jumlah: 1, tesSkill: 'Simulasi handling komplain pelanggan', deadline: d(28), tglMinta: d(-6), alasan: 'baru', alasanKet: 'Volume chat pelanggan naik setelah kampanye 11.11.', jobdesc: lines('Menangani komplain & pertanyaan pelanggan|Mengelola program loyalitas member'), kualifikasi: lines('Komunikatif|Terbiasa dengan CRM tools'), umurMin: 22, umurMax: 30, pendidikan: 'Min. S1', pengalaman: 'Min. 1 tahun customer service', tambahan: '', pertanyaan: Q10, tesList: lines('Simulasi handling komplain'), target: lines('Response time < 10 menit'), status: 'menunggu_ta', log: [L('u8', 'Mengajukan', 6 * D), L('u9', 'Menyetujui', 5 * D), L('u3', 'Menyetujui', 2 * D)] },
    { id: 'f5', no: 'FPK/2026/09/004', userId: 'u2', jabatan: 'Content Creator', dept: 'Branding', gajiMin: 4800000, gajiMax: 5800000, level: 'Staff', statusPeg: 'PKWT', jumlah: 1, tesSkill: 'Membuat 1 konten Reels', deadline: d(-20), picTA: 'u15', tglMinta: d(-60), tglMulai: d(-2), alasan: 'baru', alasanKet: 'Penambahan kanal YouTube Shorts.', jobdesc: lines('Membuat konten video parenting'), kualifikasi: lines('Kreatif'), umurMin: 21, umurMax: 30, pendidikan: 'Min. D3', pengalaman: '1 tahun', tambahan: '', pertanyaan: Q10, tesList: lines('1 konten Reels'), target: lines('15 konten/bulan'), status: 'terpenuhi', log: [L('u2', 'Mengajukan', 60 * D)], approvedAt: now - 58 * D },
    { id: 'f6', no: 'FPK/2026/07/002', userId: 'u8', jabatan: 'Admin Marketplace', dept: 'Marketing & Sales', gajiMin: 4500000, gajiMax: 5000000, level: 'Staff', statusPeg: 'PKWT', jumlah: 2, tesSkill: '', deadline: d(-90), picTA: 'u15', tglMinta: d(-140), tglMulai: d(-100), alasan: 'baru', alasanKet: '', jobdesc: [], kualifikasi: [], umurMin: 20, umurMax: 30, pendidikan: '', pengalaman: '', tambahan: '', pertanyaan: Q10, tesList: [], target: [], status: 'terpenuhi', log: [], approvedAt: now - 138 * D }
  ];
  const C = (id, fpkId, nama, sumber, stage, tglLamar, extra) => Object.assign({ id, fpkId, nama, email: nama.toLowerCase().replace(/[^a-z]+/g, '.') + '@example.com', hp: '0812' + String(10000000 + id.charCodeAt(1) * 7919).slice(0, 8), sumber, stage, tglLamar, cv: 'CV-' + nama.split(' ')[0] + '.pdf', invites: [], log: [L('u15', 'Menambahkan kandidat', daysBetween(tglLamar, TODAY) * D)] }, extra || {});
  const hrS = (base) => ({ s: F_HR.map((_, i) => Math.min(10, base + (i % 3) - 1)), c: F_HR.map(() => ''), rek: 'Ya', alasan: 'Komunikatif dan portofolio relevan.', by: 'u15', at: now - 6 * D });
  const cands = [
    C('k1', 'f1', 'Andi Saputra', 'LinkedIn', 'user', d(-20), { hr: hrS(8), invites: [{ id: 'i1', jenis: 'hr', tgl: d(-8), jam: '10:00', mode: 'Offline', lokasi: KANTOR, iv: ['u15'], status: 'hadir', sentAt: now - 10 * D, waAt: now - 10 * D, respAt: now - 9 * D }, { id: 'i2', jenis: 'user', tgl: d(1), jam: '10:00', mode: 'Offline', lokasi: KANTOR, iv: ['u2'], status: 'hadir', sentAt: now - 2 * D, waAt: now - 2 * D, respAt: now - 1 * D }] }),
    C('k2', 'f1', 'Bella Kartika', 'Instagram Momiasi', 'user', d(-22), { hr: hrS(8), invites: [{ id: 'i3', jenis: 'hr', tgl: d(-10), jam: '13:00', mode: 'Online', lokasi: 'Google Meet', iv: ['u15'], status: 'hadir', sentAt: now - 12 * D, respAt: now - 11 * D }, { id: 'i4', jenis: 'user', tgl: d(-1), jam: '14:00', mode: 'Offline', lokasi: KANTOR, iv: ['u2'], status: 'hadir', sentAt: now - 4 * D, respAt: now - 3 * D }] }),
    C('k3', 'f1', 'Rizky Maulana', 'Jobstreet', 'hr', d(-9), { invites: [{ id: 'i5', jenis: 'hr', tgl: d(1), jam: '14:00', mode: 'Offline', lokasi: KANTOR, iv: ['u15'], status: 'terkirim', sentAt: now - 5 * H }] }),
    C('k4', 'f1', 'Siti Rahmawati', 'Glints', 'hr', d(-4)),
    C('k5', 'f1', 'Dewi Anjani', 'Referral karyawan', 'hr', d(-1)),
    C('k6', 'f1', 'Fikri Ramadhan', 'Jobstreet', 'ditolak', d(-18), { alasanTolak: 'Portofolio belum sesuai kebutuhan short-form.' }),
    C('k7', 'f1', 'Galih Prasetyo', 'LinkedIn', 'offering', d(-25), { hr: hrS(9), uif: { s: [9, 9, 8, 8, 9, 8], c: ['-', '-', '-', '-', '-', '-'], lanjut: 'Ya', alasan: 'Hard skill paling kuat di antara kandidat.', by: 'u2', at: now - 5 * D, tgl: d(-6) }, offer: { gaji: 6000000, mulai: d(14), statusPeg: 'PKWT', durasi: 12, benefit: 'BPJS Kesehatan & Ketenagakerjaan, laptop kerja', batas: d(3), sentAt: now - 1 * D, resp: 'menunggu' }, invites: [{ id: 'i6', jenis: 'hr', tgl: d(-14), jam: '10:00', mode: 'Offline', lokasi: KANTOR, iv: ['u15'], status: 'hadir' }, { id: 'i7', jenis: 'user', tgl: d(-6), jam: '10:00', mode: 'Offline', lokasi: KANTOR, iv: ['u2'], status: 'hadir' }] }),
    C('k8', 'f2', 'Nabila Zahra', 'LinkedIn', 'tes', d(-10), { hr: hrS(7), invites: [{ id: 'i8', jenis: 'hr', tgl: d(-3), jam: '09:00', mode: 'Online', lokasi: 'Google Meet', iv: ['u15'], status: 'hadir' }] }),
    C('k9', 'f2', 'Yusuf Hidayat', 'Glints', 'hr', d(-2)),
    C('k10', 'f2', 'Hana Pertiwi', 'Instagram Momiasi', 'hr', d(-6)),
    C('k11', 'f5', 'Putri Anggraini', 'Referral karyawan', 'bergabung', d(-50), { hr: hrS(8), uif: { s: [8, 8, 8, 9, 9, 8], c: ['-', '-', '-', '-', '-', '-'], lanjut: 'Ya', alasan: 'Cocok dengan tim.', by: 'u2', at: now - 30 * D, tgl: d(-31) }, offer: { gaji: 5500000, mulai: d(-2), statusPeg: 'PKWT', durasi: 12, benefit: 'BPJS', batas: d(-20), sentAt: now - 25 * D, resp: 'terima', respAt: now - 23 * D }, userId: 'u12' }),
    C('k12', 'f6', 'Rendi Kurniawan', 'Jobstreet', 'bergabung', d(-130), { offer: { gaji: 4800000, mulai: d(-100), statusPeg: 'PKWT', durasi: 12, resp: 'terima', respAt: now - 110 * D } }),
    C('k13', 'f6', 'Maria Ulfa', 'LinkedIn', 'bergabung', d(-125), { offer: { gaji: 4800000, mulai: d(-95), statusPeg: 'PKWT', durasi: 12, resp: 'terima', respAt: now - 105 * D } }),
    C('k14', 'f6', 'Tono Wijaya', 'Referral karyawan', 'mundur', d(-128), { alasanTolak: 'Menerima tawaran lain.' })
  ];
  const reviews = [
    { id: 'rv1', userId: 'u16', jenis: 'probation', akhir: d(10), status: 'berjalan', reminders: [{ at: now - 2 * D, ke: ['atasan', 'karyawan'] }], log: [L('u3', 'Mengirim pengingat probation', 2 * D)] },
    { id: 'rv2', userId: 'u1', jenis: 'pkwt', akhir: d(28), status: 'berjalan', reminders: [{ at: now - 1 * D, ke: ['atasan', 'karyawan'] }], log: [L('u3', 'Mengirim pengingat PKWT', 1 * D)] },
    { id: 'rv3', userId: 'u7', jenis: 'pkwt', akhir: d(-20), status: 'selesai', reminders: [{ at: now - 52 * D, ke: ['atasan', 'karyawan'] }],
      ecr: { s: [7, 9, 8, 8, 9], c: ['Sesuai pasar, berharap ada penyesuaian tahun depan', '-', 'Sudah ikut 2 training', '-', '-'], open: ['Engagement Instagram naik 38% dalam 6 bulan', 'Koordinasi lintas tim saat campaign besar', 'Akses tools analytics berbayar', 'Onboarding jelas, atasan responsif', 'Paid ads & analisis funnel'], plan: F_ECR_PLAN[0], alasan: 'Ingin melanjutkan campaign yang sudah berjalan.', saran: 'Pertahankan budaya saling bantu antar tim.', at: now - 48 * D },
      agenda: { tgl: d(-35), jam: '10:00', mode: 'Offline', lokasi: KANTOR, at: now - 45 * D },
      perf: { positif: '1. Konsisten mencapai target engagement\n2. Inisiatif membuat report mingguan\n3. Komunikatif dengan tim desain', perbaikan: 'Perlu lebih rapi dalam dokumentasi brief.', rek: F_PERF_REK[0], catatan: 'Rekomendasi kontrak 1 tahun dan tidak ada perubahan kompensasi & benefit.', by: 'u8', at: now - 34 * D },
      keputusan: { hasil: 'Perpanjang kontrak', durasi: 12, catatan: '', at: now - 30 * D }, log: [] }
  ];
  return {
    fpk, cands, reviews,
    taTpl: {
      hr: { judul: 'Undangan Interview HR', wa: 'Halo {nama},\n\nTerima kasih telah melamar posisi {posisi} di Momiasi Indonesia. Kami mengundang Anda untuk mengikuti Interview HR pada:\n\nHari/tanggal : {tanggal}\nWaktu : {jam} WIB\nTempat : {lokasi}\n\nMohon konfirmasi kehadiran Anda melalui link berikut:\n{link}\n\nSampai bertemu,\nTim Talent Acquisition Momiasi Indonesia', subjek: 'Undangan Interview HR – {posisi} Momiasi Indonesia' },
      user: { judul: 'Undangan Interview User', wa: 'Halo {nama},\n\nSelamat, Anda lolos ke tahap Interview User untuk posisi {posisi}. Interview akan dilakukan bersama {interviewer} pada:\n\nHari/tanggal : {tanggal}\nWaktu : {jam} WIB\nTempat : {lokasi}\n\nMohon konfirmasi kehadiran Anda melalui link berikut:\n{link}\n\nTerima kasih,\nTim Talent Acquisition Momiasi Indonesia', subjek: 'Undangan Interview User – {posisi} Momiasi Indonesia' },
      offering: { judul: 'Offering letter', wa: ofrWa(), subjek: 'Offering Letter – {posisi} Momiasi Indonesia' },
      kontrak_karyawan: { judul: 'Pengingat kontrak (karyawan)', wa: 'Halo {nama},\n\nKami informasikan bahwa {jenis} Anda sebagai {posisi} akan berakhir pada {akhir}.\n\nMohon lengkapi form evaluasi melalui link berikut paling lambat {batas}:\n{link}\n\nSelanjutnya HC akan menjadwalkan presentasi final {jenis} bersama atasan Anda.\n\nTerima kasih,\nTim HCGA Momiasi Indonesia', subjek: 'Pengingat {jenis} berakhir – {nama}' },
      kontrak_atasan: { judul: 'Pengingat kontrak (atasan)', wa: 'Halo {atasan},\n\nKami informasikan {jenis} {nama} ({posisi}) akan berakhir pada {akhir}.\n\nMohon jadwalkan agenda final {jenis} (presentasi) bersama {nama} di Momiasi HCS, lalu siapkan penilaian, lalu isi form hasil final setelah presentasi di Momiasi HCS:\n{link}\n\nTerima kasih,\nTim HCGA Momiasi Indonesia', subjek: 'Agenda final {jenis} – {nama}' }
    }
  };
}

/* ---------- helpers ---------- */
const FP = id => S.fpk.find(x => x.id === id);
const CD = id => S.cands.find(x => x.id === id);
const RV = id => S.reviews.find(x => x.id === id);
const isDir = () => me().level === 'Direktur';
const isMgr = () => me().level === 'Manager';
const isSpv = () => me().level === 'Supervisor';
/* FPK dari Supervisor disetujui atasan langsungnya dulu (kecuali atasannya Direktur), baru ke Direktur */
const fpkLewatMgr = u => u.level === 'Supervisor' && !!u.atasan && user(u.atasan)?.level !== 'Direktur';
const fpkAwal = u => fpkLewatMgr(u) ? 'menunggu_manager' : 'menunggu_direktur';
const isHCM = () => S.persona === 'superadmin' || me().jabatan === 'HCGA Manager';
const FPK_OPEN = ['menunggu_manager', 'menunggu_direktur', 'menunggu_hcm', 'menunggu_ta', 'mencari'];
const canDiv = (dept, f) => isHCGA() || isDir() || me().dept === dept || (!!f && canApproveAtasan(f, me().id));
const fillTpl = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => v[k] != null ? v[k] : m);
const waLink = (hp, text) => `https://wa.me/${String(hp || '').replace(/\D/g, '').replace(/^0/, '62').replace(/^8/, '628')}?text=${encodeURIComponent(text)}`;
const mailLink = (to, su, body) => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(su)}&body=${encodeURIComponent(body)}`;
const fakeLink = path => `https://hcga.momiasi.com/${path}`;
const gcalLink = (title, tgl, mulai, durMin, lokasi, guests, details) => { const s = tgl.replace(/-/g, '') + 'T' + mulai.replace(':', '') + '00', e = tgl.replace(/-/g, '') + 'T' + fromMin(toMin(mulai) + durMin).replace(':', '') + '00'; return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${s}/${e}&ctz=Asia/Jakarta&location=${encodeURIComponent(lokasi)}&add=${encodeURIComponent(guests.join(','))}&details=${encodeURIComponent(details || '')}`; };
const candAvg = s => s ? avg(s) : null;
/* Google Calendar + Meet untuk interview online. kalApi diganti cloud.js dengan panggilan ke fungsi "kalender". */
let kalApi = async b => b.aksi === 'simpan' ? { id: b.id || 'ev' + uid(), meet: b.meet || 'https://meet.google.com/' + [3, 4, 3].map(n => Array.from({ length: n }, () => 'abcdefghijkmnopqrstuvwxyz'[Math.floor(Math.random() * 25)]).join('')).join('-'), url: '' } : { ok: true };
const meetPerlu = i => i.mode === 'Online' && (!i.meet || !i.cal) && !['tolak', 'jadwal_ulang', 'diganti'].includes(i.status) && i.tgl >= TODAY;
async function kalSimpan(c, i) {
  if (i.mode !== 'Online') return true;
  const f = FP(c.fpkId), ivs = i.iv.map(user);
  try {
    if (!i.meet && S.taMeet) i.meet = S.taMeet;
    const r = await kalApi({ aksi: 'simpan', id: i.cal ? i.cal.id : '', meet: i.meet || '', judul: `${JENIS_INV[i.jenis]} – ${f.jabatan} · ${c.nama}`,
      deskripsi: `${i.meet ? `Google Meet: ${i.meet}\n\n` : ''}Kandidat: ${c.nama}\nPosisi: ${f.jabatan}\nInterviewer: ${ivs.map(u => u.nama).join(', ')}\n\nDetail kandidat di HCS: ${location.href.split('#')[0]}#/kandidat/${c.id}`,
      mulai: `${i.tgl}T${i.jam}:00+07:00`, selesai: `${i.tgl}T${fromMin(toMin(i.jam) + 60)}:00+07:00`,
      tamu: [...ivs.map(u => u.email), ...(i.status === 'hadir' ? [c.email] : [])].filter(Boolean) });
    const baru = !i.cal; i.cal = { id: r.id, url: r.url || '' }; if (r.meet) i.meet = r.meet; delete i.calErr;
    addLog(c, `${baru ? 'Membuat' : 'Memperbarui'} event Google Calendar ${JENIS_INV[i.jenis]}`, baru ? r.meet || '' : ''); save(); return true;
  } catch (e) { i.calErr = e.message; save(); toast('Link Google Meet gagal dibuat: ' + e.message); return false; }
}
function kalBatal(c, i) {
  if (!i.cal || !i.cal.id) return Promise.resolve();
  const id = i.cal.id; delete i.cal; i.calBatal = Date.now();
  return kalApi({ aksi: 'batal', id }).then(() => addLog(c, `Membatalkan event Google Calendar ${JENIS_INV[i.jenis]}`, `${hariTgl(i.tgl)} ${jam(i.jam)}`), e => toast('Event Google Calendar gagal dibatalkan: ' + e.message));
}
const kalBatalSemua = c => Promise.all(c.invites.filter(i => i.cal && i.tgl >= TODAY).map(i => kalBatal(c, i)));
const lastInv = (c, jenis) => c.invites.filter(i => i.jenis === jenis).slice(-1)[0];
const nextWorkday = n => { let x = addDays(TODAY, n); while ([0, 6].includes(dt(x).getDay())) x = addDays(x, 1); return x; };
const hariTgl = s => `${HARIL[dt(s).getDay()]}, ${fdl(s)}`;
/* Karyawan PKWT yang masih menjalani probation (tanggal akhir probation diisi, sebelum akhir kontrak):
   yang diingatkan lebih dulu adalah akhir probation; setelah review probation selesai, beralih ke akhir kontrak. */
function probDalamPkwt(x) {
  const k = KT(x);
  if (k.statusKontrak !== 'PKWT' || !k.probAkhir || (k.kontrakAkhir && k.probAkhir >= k.kontrakAkhir)) return false;
  const id = k.userId || null, rv = id ? S.reviews.filter(r => r.userId === id && r.jenis === 'probation') : [];
  if (rv.some(r => r.status === 'selesai' && r.akhir === k.probAkhir)) return false;
  return k.probAkhir >= addDays(TODAY, -7) || rv.some(r => r.status === 'berjalan');
}
const jenisAkhir = x => { const k = KT(x); return k.statusKontrak === 'Probation' || probDalamPkwt(x) ? 'probation' : k.statusKontrak === 'PKWT' ? 'pkwt' : null; };
function contractEnd(x) { const k = KT(x); return k.statusKontrak === 'Probation' || probDalamPkwt(x) ? k.probAkhir : k.statusKontrak === 'PKWT' || (k.statusKontrak === 'Magang' && k === x) ? k.kontrakAkhir : null; }
function reviewFor(u) { return S.reviews.find(r => r.userId === u.id && r.status === 'berjalan'); }
function ensureReview(u) {
  let r = reviewFor(u);
  if (!r) { r = { id: 'rv' + uid(), userId: u.id, jenis: jenisAkhir(u) || 'pkwt', akhir: contractEnd(u), status: 'berjalan', reminders: [], log: [] }; S.reviews.push(r); }
  return r;
}
const jenisL = r => r.jenis === 'probation' ? 'masa probation' : 'kontrak PKWT';
const RV_KEY = { rem: 'Pengingat', pfb: 'Probation feedback', ecr: 'Contract review', a360: 'Assessment 360°', agenda: 'Agenda final', perf: 'Performance review', keputusan: 'Hasil perusahaan' };
const rvSk = (r, k) => !!(r && r.skip && r.skip[k]);
function rvSteps(r) {
  const st = (k, done) => ({ l: k === 'ecr' ? ecrPendek(r) : RV_KEY[k], done, skip: !done && rvSk(r, k), skipL: 'dilewati' });
  const s = [st('rem', r.reminders.length > 0)];
  if (r.jenis === 'probation' && r.pfb) s.push(st('pfb', true));   // probation feedback atasan tidak dipakai lagi; data lama tetap tampil
  s.push(st('ecr', !!r.ecr));
  s.push(st('a360', !!(a360Review(r) && a360Hasil(a360Review(r)).selesai)), st('agenda', !!r.agenda), st('perf', !!r.perf), st('keputusan', !!r.keputusan));
  return s;
}
const agendaPassed = r => r.agenda && r.agenda.tgl <= TODAY;
const perfSiap = r => (agendaPassed(r) || rvSk(r, 'agenda')) && !rvSk(r, 'perf');

/* ---------- tasks & pending ---------- */
function taTasks() {
  const m = me(), out = [];
  S.cands.forEach(c => { const iv = lastInv(c, 'user'); if (c.stage === 'user' && iv && iv.status === 'hadir' && iv.iv.includes(m.id) && iv.tgl <= TODAY && !c.uif && !c.uifHapus) out.push({ t: 'uif', c, title: `User Interview Feedback · ${c.nama}`, sub: `${FP(c.fpkId).jabatan} · interview ${fds(iv.tgl)}`, href: `#/uif/${c.id}`, btn: 'Isi feedback' }); });
  S.reviews.filter(r => r.status === 'berjalan' && !sudahKeluar(user(r.userId))).forEach(r => {
    const u = user(r.userId);
    if (r.userId === m.id && (r.reminders.some(x => [].concat(x.ke).includes('karyawan')) || rvSk(r, 'rem')) && !r.ecr && !r.ecrHapus && !rvSk(r, 'ecr')) out.push({ title: ecrNama(r), sub: `${r.jenis === 'probation' ? 'Masa probation' : 'Kontrak'} Anda berakhir ${fd(r.akhir)}`, href: `#/ecr/${r.id}`, btn: 'Isi form' });
    if (u.atasan === m.id && (r.reminders.length || rvSk(r, 'rem')) && !r.agenda && !rvSk(r, 'agenda')) out.push({ title: `Jadwalkan agenda final · ${u.nama}`, sub: `${r.jenis === 'probation' ? 'Probation' : 'Kontrak'} berakhir ${fd(r.akhir)}`, href: `#/review/${u.id}`, btn: 'Jadwalkan' });
    if (perfSiap(r) && u.atasan === m.id && !r.perf && !r.perfHapus) out.push({ title: `Performance review · ${u.nama}`, sub: r.agenda ? `Presentasi final ${fd(r.agenda.tgl)}` : `${r.jenis === 'probation' ? 'Probation' : 'Kontrak'} berakhir ${fd(r.akhir)}`, href: `#/perf/${r.id}`, btn: 'Isi hasil final' });
  });
  return out;
}
function taPending(semua) {
  return { dir: S.fpk.filter(f => (f.status === 'menunggu_direktur' && isDir()) || (f.status === 'menunggu_manager' && canApproveAtasan(f, me().id))), hc: S.fpk.filter(f => (f.status === 'menunggu_hcm' && isHCM()) || (f.status === 'menunggu_ta' && (semua ? isHCGA() : hcBoleh('ta')))) };
}

/* ======================= FPK ======================= */
function fpkTable(list) {
  if (!list.length) return empty('Belum ada FPK.');
  return `<div class="tw"><table class="t"><thead><tr><th>Posisi</th><th class="hide-sm">Pengaju</th><th class="r">Kandidat</th><th class="hide-sm">Tanggal permintaan</th><th class="hide-sm">Deadline</th><th>Status</th></tr></thead><tbody>${list.map(f => { const cs = S.cands.filter(c => c.fpkId === f.id), act = cs.filter(c => !['ditolak', 'mundur', 'bergabung'].includes(c.stage)).length, join = cs.filter(c => c.stage === 'bergabung').length;
    return `<tr class="click" data-href="#/fpk/${f.id}"><td><b>${esc(f.jabatan)}</b><span class="s">${f.no} · ${esc(f.dept)} · ${f.jumlah} orang</span></td><td class="hide-sm">${userCell(f.userId)}</td><td class="r num">${act}<span class="s">${join}/${f.jumlah} bergabung</span></td><td class="hide-sm num">${fds(f.tglMinta)}</td><td class="hide-sm num" ${f.status === 'mencari' && f.deadline < TODAY ? 'style="color:var(--red)"' : ''}>${fds(f.deadline)}</td><td>${fpkPill(f)}</td></tr>`; }).join('')}</tbody></table></div>`;
}
function vFpkList(q) {
  const all = S.fpk.filter(f => canDiv(f.dept, f)).sort((a, b) => b.tglMinta.localeCompare(a.tglMinta));
  const f = q.f || 'aktif', g = { aktif: all.filter(x => FPK_OPEN.includes(x.status)), selesai: all.filter(x => !FPK_OPEN.includes(x.status)), semua: all };
  return `<div class="page-head"><div><div class="eyebrow">Akuisisi Talenta</div><h1>Permintaan Karyawan (FPK)</h1><p class="muted">Diajukan Manager (atau Supervisor → Manager) → disetujui Direktur → HC Manager → diterima TA, lalu masuk daftar pencarian.</p></div>${isMgr() || isSpv() || isHCGA() ? `<a class="btn primary" href="#/fpk/baru">${ic('plus')} Buat FPK</a>` : ''}</div>
  <div class="tabs">${[['aktif', 'Berjalan'], ['selesai', 'Selesai & Ditolak'], ['semua', 'Semua']].map(([k, l]) => `<a href="#/ta-fpk?f=${k}" class="${f === k ? 'on' : ''}">${l} <span class="c">${g[k].length}</span></a>`).join('')}</div>
  ${fbar('fpk', { dept: true, ph: 'Cari jabatan, nomor FPK, pengaju…' })}
  <section class="card">${fpkTable(g[f])}</section>`;
}
function vFpkForm(q) {
  const u = me(), ed = ajuEdit('fpk', q);
  if (!(isMgr() || isSpv() || isHCGA())) return noAccess();
  const dir = S.users.find(x => x.level === 'Direktur'), mgr = fpkLewatMgr(u) ? user(u.atasan) : null;
  return `<a class="back" href="#/ta-fpk">${ic('left')} Permintaan karyawan</a>
  <div class="page-head"><div><h1>${ed ? `Ubah FPK <span class="faint num">${ed.no}</span>` : 'Formulir Permintaan Karyawan'}</h1><p class="muted">Alur persetujuan: ${mgr ? esc(mgr.nama) + ' (Manager) → ' : ''}${dir ? esc(dir.nama) + ' (Direktur) → ' : ''}HC Manager → TA. Setelah diterima TA, kandidat mulai dicari.</p></div></div>
  <form class="card" style="max-width:900px" data-form="fpk" data-live="fpk" novalidate${ed ? ajuFormAttr(ed, fpkIsi(ed)) : ''}><div class="card-b form">
    <fieldset class="fs"><div class="fs-t">Posisi</div><div class="fgrid">
      <div class="f"><label>Nama perusahaan</label><select name="company">${opts(COMPANIES)}</select></div>
      <div class="f"><label>Departemen</label><select name="dept">${opts([...new Set([...divisiList(), u.dept].filter(Boolean))], u.dept)}</select></div>
      <div class="f"><label>Jabatan</label><input type="text" name="jabatan" placeholder="mis. Video Editor"></div>
      <div class="f"><label>Level</label><select name="level">${opts(LEVELS.filter(lv => lv !== 'Direktur'), 'Staff')}</select></div>
      <div class="f"><label>Kisaran gaji minimum</label><input type="number" name="gajiMin" step="100000" min="0"><span class="hint">Hanya terlihat oleh Anda, Direktur, dan HC.</span></div>
      <div class="f"><label>Kisaran gaji maksimum</label><input type="number" name="gajiMax" step="100000" min="0"></div>
      <div class="f"><label>Status pegawai</label><select name="statusPeg">${opts(['PKWT', 'PKWTT', 'Magang', 'Freelance'])}</select></div>
      <div class="f"><label>Jumlah kebutuhan</label><input type="number" name="jumlah" value="1" min="1"></div>
      <div class="f"><label>Tes skill (opsional)</label><input type="text" name="tesSkill" placeholder="mis. Editing video 60 detik"></div>
      <div class="f"><label>Tanggal permintaan FPK</label><input type="date" name="tglMinta" value="${TODAY}"></div>
      <div class="f"><label>Deadline</label><input type="date" name="deadline" value="${addDays(TODAY, 30)}"></div>
    </div></fieldset>
    <fieldset class="fs"><div class="fs-t">Alasan permintaan</div>
      <div class="choice"><label><input type="radio" name="alasan" value="ganti"><span><b>Menggantikan karyawan</b><span>Isi nama karyawan yang digantikan</span></span></label><label><input type="radio" name="alasan" value="baru" checked><span><b>Penambahan karyawan baru</b><span>Jelaskan alasannya</span></span></label></div>
      <div class="f"><label>Keterangan</label><input type="text" name="alasanKet" placeholder="Nama karyawan yang digantikan / alasan penambahan"></div>
    </fieldset>
    <fieldset class="fs"><div class="fs-t">Job description & kualifikasi</div><div class="fgrid">
      <div class="f"><label>Job description</label><textarea name="jobdesc" rows="4" placeholder="Satu poin per baris"></textarea></div>
      <div class="f"><label>Qualification</label><textarea name="kualifikasi" rows="4" placeholder="Satu poin per baris"></textarea></div>
      <div class="f"><label>Umur (dari – sampai)</label><div class="inrow"><input type="number" name="umurMin" value="21" min="17"><input type="number" name="umurMax" value="30" min="17"></div></div>
      <div class="f"><label>Pendidikan</label><input type="text" name="pendidikan" placeholder="mis. Min. D3 semua jurusan"></div>
      <div class="f"><label>Pengalaman kerja</label><input type="text" name="pengalaman" placeholder="mis. Min. 1 tahun"></div>
      <div class="f"><label>Tambahan lainnya</label><input type="text" name="tambahan"></div>
    </div></fieldset>
    <fieldset class="fs"><div class="fs-t">Panduan interview user</div><div class="fgrid">
      <div class="f full"><label>List pertanyaan interview user (minimal 10)</label><textarea name="pertanyaan" rows="8" placeholder="Satu pertanyaan per baris"></textarea><span class="hint" id="qCount">0 pertanyaan</span></div>
      <div class="f"><label>Test skill</label><textarea name="tesList" rows="3" placeholder="Satu poin per baris"></textarea></div>
      <div class="f"><label>Target objective</label><textarea name="target" rows="3" placeholder="Satu poin per baris"></textarea></div>
    </div></fieldset>
    <div id="formErr"></div>
    <div class="form-foot"><a class="btn" href="${ed ? '#/fpk/' + ed.id : '#/ta-fpk'}">Batal</a><button class="btn primary">${ed ? 'Simpan & ajukan ulang' : `Kirim ke ${dir ? esc(dir.nama.split(' ')[0]) : 'Direktur'}`}</button></div>
  </div></form>`;
}
/* lowongan: dari FPK yang sedang dicari, atau dibuat manual oleh HC tanpa alur approval */
function lowField(sel) {
  const fp = S.fpk.filter(f => f.status === 'mencari'), man = !fp.length;
  return `<div class="f full"><label>Lowongan</label><div class="seg2" style="margin-bottom:10px"><label><input type="radio" name="lw" value="fpk" ${man ? '' : 'checked'}><span>Dari FPK</span></label><label><input type="radio" name="lw" value="manual" ${man ? 'checked' : ''}><span>Input manual</span></label></div>
    <div data-lw="fpk" ${man ? 'hidden' : ''}>${fp.length ? `<select name="fpk">${opts(fp.map(f => [f.id, `${f.jabatan} · ${f.dept}${f.manual ? ' · manual' : ''}`]), sel || '')}</select>` : '<p class="muted" style="margin:0;font-size:12.5px">Belum ada FPK yang dalam pencarian.</p>'}</div>
    <div data-lw="manual" ${man ? '' : 'hidden'}><div class="fgrid"><div class="f full"><label>Jabatan</label><input type="text" name="lwJab" placeholder="mis. Admin Gudang"></div><div class="f"><label>Divisi</label><select name="lwDept">${opts(DIVISI)}</select></div><div class="f"><label>Jumlah dibutuhkan</label><input type="number" name="lwJml" value="1" min="1"></div></div><p class="muted" style="margin:0;font-size:12.5px">Lowongan baru langsung berstatus Dalam pencarian tanpa approval Direktur & HC Manager, dan bisa dipilih lagi untuk kandidat berikutnya.</p></div></div>`;
}
function lowBind() {
  const f = $('#modal form');
  f.addEventListener('change', e => { if (e.target.name === 'lw') f.querySelectorAll('[data-lw]').forEach(x => x.hidden = x.dataset.lw !== e.target.value); });
}
function lowAmbil(fd) {
  if (fd.get('lw') !== 'manual') return fd.get('fpk') || null;
  const jab = (fd.get('lwJab') || '').trim(); if (!jab) return null;
  const f = { id: 'f' + uid(), no: 'Manual', manual: true, userId: me().id, jabatan: jab, dept: fd.get('lwDept'), jumlah: Math.max(1, +fd.get('lwJml') || 1), tglMinta: TODAY, deadline: null, status: 'mencari', log: [] };
  addLog(f, 'Membuat lowongan manual'); S.fpk.push(f); return f.id;
}
const listHtml = a => a && a.length ? `<ol class="olist">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : '<span class="faint">–</span>';
function vFpkDetail(id) {
  const f = FP(id);
  if (!f) return notFound();
  if (!canDiv(f.dept, f)) return noAccess();
  const m = me(), cs = S.cands.filter(c => c.fpkId === f.id);
  const showGaji = isHCGA() || isDir() || f.userId === m.id;
  let act = '';
  if (f.status === 'menunggu_manager' && canApproveAtasan(f, m.id)) act = `<div class="act amber"><div><b>Menunggu persetujuan Anda (Manager)</b><p>Diajukan ${esc(user(f.userId).nama)}. Setelah disetujui, FPK diteruskan ke Direktur.</p></div><div class="btns"><button class="btn danger" data-act="fpk-reject" data-id="${f.id}">Tolak</button><button class="btn primary" data-act="fpk-approve" data-id="${f.id}">Setujui</button></div></div>`;
  else if (f.status === 'menunggu_direktur' && isDir()) act = `<div class="act amber"><div><b>Menunggu persetujuan Anda (Direktur)</b><p>Setelah disetujui, FPK diteruskan ke HCGA.</p></div><div class="btns"><button class="btn danger" data-act="fpk-reject" data-id="${f.id}">Tolak</button><button class="btn primary" data-act="fpk-approve" data-id="${f.id}">Setujui</button></div></div>`;
  else if (f.status === 'menunggu_hcm' && isHCM()) act = `<div class="act amber"><div><b>Menunggu persetujuan HC Manager</b><p>Sudah disetujui Direktur. Setelah disetujui, FPK diteruskan ke tim TA.</p></div><div class="btns"><button class="btn danger" data-act="fpk-reject" data-id="${f.id}">Tolak</button><button class="btn primary" data-act="fpk-approve" data-id="${f.id}">Setujui</button></div></div>`;
  else if (f.status === 'menunggu_ta' && isHCGA()) act = `<div class="act amber"><div><b>FPK masuk ke TA</b><p>Sudah disetujui Direktur & HC Manager. Terima untuk memulai pencarian kandidat.</p></div><div class="btns"><button class="btn primary" data-act="fpk-approve" data-id="${f.id}">Terima & mulai pencarian</button></div></div>`;
  else if (f.status === 'mencari' && isHCGA()) act = `<div class="act"><div><b>Dalam pencarian</b><p>${cs.filter(c => c.stage === 'bergabung').length} dari ${f.jumlah} posisi terisi${f.deadline ? ' · deadline ' + fd(f.deadline) : ''}</p></div><div class="btns"><button class="btn" data-act="fpk-close" data-id="${f.id}">Tutup lowongan</button><button class="btn primary" data-act="cand-add" data-fpk="${f.id}">${ic('plus')} Tambah kandidat</button></div></div>`;
  const ord = ['menunggu_manager', 'menunggu_direktur', 'menunggu_hcm', 'menunggu_ta', 'mencari', 'terpenuhi'], oi = ord.indexOf(f.status) - 1;
  const steps = f.manual ? [{ l: 'Dibuat manual', done: true }, { l: 'Pencarian', done: oi > 3 }, { l: 'Terpenuhi', done: oi > 3 }] : [{ l: 'Diajukan', done: true }, ...(f.viaMgr ? [{ l: 'Manager', done: oi > -1 }] : []), { l: 'Direktur', done: oi > 0 }, { l: 'HC Manager', done: oi > 1 }, { l: 'TA', done: oi > 2 }, { l: 'Pencarian', done: oi > 3 }, { l: 'Terpenuhi', done: oi > 3 }];
  const pipe = STG.map(([k, l]) => ({ k, l, n: cs.filter(c => c.stage === k).length }));
  return `<a class="back" href="#/ta-fpk">${ic('left')} Permintaan karyawan</a>
  <div class="page-head"><div><div class="eyebrow num">${f.manual ? 'Lowongan manual' : f.no}</div><h1>${esc(f.jabatan)}</h1><p class="muted">${f.manual ? `${esc(f.dept)} · ${f.jumlah} orang · lowongan manual dibuat ${esc(user(f.userId).nama)}, tanpa FPK` : `${esc(f.dept)} · ${f.level} · ${f.statusPeg} · ${f.jumlah} orang · diajukan ${esc(user(f.userId).nama)}`}</p></div>${fpkPill(f)}</div>
  ${ajuBar('fpk', f)}${stepLine(steps)}<div style="height:16px"></div>${act}
  ${['mencari', 'terpenuhi'].includes(f.status) ? card('Kandidat', `<div class="pipe">${pipe.map(p => `<div class="pp"><b class="num">${p.n}</b><span>${p.l}</span></div>`).join('')}</div>${candTable(cs, isHCGA())}`, isHCGA() && f.status === 'mencari' ? `<button class="btn sm" data-act="cand-add" data-fpk="${f.id}">${ic('plus')} Tambah</button>` : '', `${cs.length} kandidat`) : ''}
  <div class="cols-main"><div>
  ${f.manual ? card('Lowongan manual', `<div class="card-b"><dl class="d"><dt>Jabatan</dt><dd>${esc(f.jabatan)}</dd><dt>Divisi</dt><dd>${esc(f.dept)}</dd><dt>Jumlah dibutuhkan</dt><dd>${f.jumlah} orang</dd><dt>Dibuat</dt><dd>${fd(f.tglMinta)} · ${esc(user(f.userId).nama)}</dd></dl></div>`) : `
  ${card('Detail permintaan', `<div class="card-b"><dl class="d"><dt>Perusahaan</dt><dd>${esc(f.company || 'Momiasi Indonesia')}</dd><dt>Jabatan</dt><dd>${esc(f.jabatan)}</dd><dt>Departemen</dt><dd>${esc(f.dept)}</dd>${showGaji ? `<dt>Kisaran gaji</dt><dd class="num">${rp(f.gajiMin)} – ${rp(f.gajiMax)}</dd>` : ''}<dt>Level</dt><dd>${f.level}</dd><dt>Status pegawai</dt><dd>${f.statusPeg}</dd><dt>Tes skill</dt><dd>${esc(f.tesSkill) || '–'}</dd><dt>Tanggal permintaan</dt><dd>${fd(f.tglMinta)}</dd><dt>Deadline</dt><dd>${fd(f.deadline)}</dd><dt>Alasan</dt><dd>${f.alasan === 'ganti' ? 'Menggantikan karyawan' : 'Penambahan karyawan baru'}${f.alasanKet ? ': ' + esc(f.alasanKet) : ''}</dd><dt>Kualifikasi</dt><dd>Umur ${f.umurMin}–${f.umurMax} tahun · ${esc(f.pendidikan) || '–'} · ${esc(f.pengalaman) || '–'}${f.tambahan ? ' · ' + esc(f.tambahan) : ''}</dd></dl></div>`)}
  <div class="cols"><div>${card('Job description', `<div class="card-b">${listHtml(f.jobdesc)}</div>`)}</div><div>${card('Qualification', `<div class="card-b">${listHtml(f.kualifikasi)}</div>`)}</div></div>
  ${card('Panduan interview user', `<div class="card-b"><p class="muted" style="margin:0 0 6px;font-size:12.5px">Tampil juga di form User Interview Feedback.</p>${listHtml(f.pertanyaan)}<div class="cols" style="margin-top:12px"><div><b style="font-size:13px">Test skill</b>${listHtml(f.tesList)}</div><div><b style="font-size:13px">Target objective</b>${listHtml(f.target)}</div></div></div>`)}
`}
  </div><div>${card('Riwayat', `<div class="card-b">${timeline(f.log)}</div>`)}</div></div>`;
}

/* ======================= KANDIDAT ======================= */
function candTable(list, sel) {
  if (!list.length) return empty('Belum ada kandidat.');
  return `<div class="tw"><table class="t"><thead><tr>${sel ? '<th style="width:36px"><input type="checkbox" class="csel-all" aria-label="Pilih semua"></th>' : ''}<th>Kandidat</th><th class="hide-sm">Posisi</th><th>Tahap</th><th class="r hide-sm">Interview HR</th><th class="r hide-sm">Interview user</th><th class="hide-sm">Sumber</th>${sel ? '<th></th>' : ''}</tr></thead><tbody>${list.map(c => { const f = FP(c.fpkId), h = candAvg(c.hr?.s), u = candAvg(c.uif?.s);
    return `<tr class="click" data-href="#/kandidat/${c.id}">${sel ? `<td>${['ditolak', 'mundur', 'bergabung'].includes(c.stage) ? '' : `<input type="checkbox" class="csel" value="${c.id}" aria-label="Pilih ${esc(c.nama)}">`}</td>` : ''}<td><b>${esc(c.nama)}</b><span class="s">melamar ${fds(c.tglLamar)}</span></td><td class="hide-sm">${esc(f.jabatan)}<span class="s">${esc(f.dept)}</span></td><td>${stgPill(c.stage)}</td><td class="r num hide-sm">${h != null ? f1(h) : '–'}</td><td class="r num hide-sm">${u != null ? f1(u) : '–'}</td><td class="hide-sm">${esc(c.sumber)}</td>${sel ? `<td class="r">${['ditolak', 'mundur', 'bergabung'].includes(c.stage) ? '' : `<span style="display:inline-flex;gap:4px"><button class="btn sm" data-act="cand-invite" data-id="${c.id}">${ic('chat')} Undang</button><button class="btn sm ghost danger" data-act="cand-del" data-ids="${c.id}" aria-label="Hapus ${esc(c.nama)}">Hapus</button></span>`}</td>` : ''}</tr>`; }).join('')}</tbody></table></div>`;
}
function vCandList(q) {
  const vis = S.cands.filter(c => canDiv(FP(c.fpkId).dept));
  const f = q.f || 'proses', fp = q.fpk || '';
  const base = fp ? vis.filter(c => c.fpkId === fp) : vis;
  const g = { proses: base.filter(c => !['bergabung', 'ditolak', 'mundur'].includes(c.stage)), bergabung: base.filter(c => c.stage === 'bergabung'), ditolak: base.filter(c => ['ditolak', 'mundur'].includes(c.stage)), semua: base };
  const fpks = S.fpk.filter(x => canDiv(x.dept) && S.cands.some(c => c.fpkId === x.id));
  return `<div class="page-head"><div><div class="eyebrow">Akuisisi Talenta</div><h1>Kandidat</h1><p class="muted">${isHCGA() ? 'Database kandidat semua lowongan.' : 'Kandidat untuk lowongan di divisi Anda.'}</p></div>${isHCGA() ? `<div class="btns"><button class="btn" data-act="cand-import">${ic('dl')} Import Excel</button><button class="btn primary" data-act="cand-add">${ic('plus')} Tambah kandidat</button></div>` : ''}</div>
  <div class="rbar"><select style="width:auto" data-nav="kand" data-f="${f}">${opts([['', 'Semua lowongan'], ...fpks.map(x => [x.id, x.jabatan + ' · ' + x.dept])], fp)}</select></div>
  <div class="tabs">${[['proses', 'Dalam Proses'], ['bergabung', 'Bergabung'], ['ditolak', 'Ditolak & Mundur'], ['semua', 'Semua']].map(([k, l]) => `<a href="#/ta-kandidat?f=${k}${fp ? '&fpk=' + fp : ''}" class="${f === k ? 'on' : ''}">${l} <span class="c">${g[k].length}</span></a>`).join('')}</div>
  ${fbar('kand', { dept: true, ph: 'Cari nama kandidat, posisi, sumber…' })}
  ${isHCGA() ? `<div class="selbar" id="selbar" hidden><span><b id="selN">0</b> kandidat dipilih</span><button class="btn sm ghost danger" data-act="cand-del">Hapus terpilih</button><button class="btn sm primary" data-act="cand-bulk">${ic('chat')} Undang terpilih via WA & Email</button></div>` : ''}
  <section class="card">${candTable(g[f], isHCGA())}</section>`;
}

function scoreTable(labels, s, c) {
  return `<div class="tw"><table class="t"><thead><tr><th>Aspek</th><th class="r" style="width:80px">Nilai</th><th class="hide-sm">Catatan</th></tr></thead><tbody>${labels.map((l, i) => `<tr><td class="ni">${esc(l)}</td><td class="r">${s[i] == null ? '<span class="faint">–</span>' : `<span class="hm" style="background:${HEAT[Math.min(5, Math.max(1, Math.round((s[i] - 1) / 9 * 5)))]};color:${s[i] >= 7.5 ? '#fff' : 'var(--ink)'}">${s[i]}</span>`}</td><td class="hide-sm muted">${c && c[i] && c[i] !== '-' ? esc(c[i]) : ''}</td></tr>`).join('')}</tbody><tfoot><tr><td>Rata-rata</td><td class="r num">${f1(avg(s))}</td><td class="hide-sm"></td></tr></tfoot></table></div>`;
}
function invRows(c) {
  if (!c.invites.length) return empty('Belum ada undangan.');
  return `<div class="list">${c.invites.slice().reverse().map(i => `<div class="row" style="cursor:default"><span class="rm"><span class="rt">${JENIS_INV[i.jenis]} · ${hariTgl(i.tgl)}, ${jam(i.jam)}</span><span class="rs">${i.mode} · ${i.meet ? `<a class="link" href="${esc(i.meet)}" target="_blank" rel="noopener">${esc(i.meet.replace('https://', ''))}</a>` : esc(i.lokasi)} · ${i.iv.map(x => esc(user(x).nama)).join(', ')}${i.alasan ? ` · "${esc(i.alasan)}"` : ''}</span></span><span class="rr">${isHCGA() ? chanTags(i) : ''}${invPill(i.status)}${isHCGA() && meetPerlu(i) ? `<button class="btn sm" data-act="inv-meet" data-c="${c.id}" data-i="${i.id}" title="${esc(i.calErr || '')}">${i.meet ? 'Buat event kalender' : 'Buat link Meet'}</button>` : ''}${isHCGA() && i.status !== 'diganti' ? `<button class="btn sm" data-act="inv-send" data-c="${c.id}" data-i="${i.id}">Kirim ulang</button>` : ''}</span></div>`).join('')}</div>`;
}
function candAction(c) {
  if (!isHCGA()) {
    const iv = lastInv(c, 'user');
    if (c.stage === 'user' && iv && iv.iv.includes(me().id) && !c.uif && !c.uifHapus) return iv.tgl <= TODAY && iv.status === 'hadir' ? `<div class="act amber"><div><b>Isi User Interview Feedback</b><p>Interview ${fd(iv.tgl)}. Penilaian Anda menjadi bahan keputusan rekrutmen.</p></div><a class="btn primary" href="#/uif/${c.id}">Isi feedback</a></div>` : `<div class="act"><div><b>Interview user ${fd(iv.tgl)}, ${jam(iv.jam)}</b><p>${INV_ST[iv.status][0]}. Form feedback terbuka setelah interview.</p></div></div>`;
    return '';
  }
  const f = FP(c.fpkId), tolak = `<button class="btn danger" data-act="cand-reject" data-id="${c.id}">Tolak</button>`;
  const minta = i => i && i.status === 'jadwal_ulang' ? `Permintaan kandidat: ${i.alasan ? `"${esc(i.alasan)}"` : 'tanpa catatan'}. Jadwal lama ${fd(i.tgl)}, ${jam(i.jam)}.` : '';
  const ubah = j => `<button class="btn" data-act="inv-new" data-id="${c.id}" data-j="${j}" data-ubah="1">${ic('cal')} Ubah jadwal</button>`;
  const nx = (to, l) => `<button class="btn primary" data-act="cand-next" data-id="${c.id}" data-to="${to}">${l}</button>`;
  const hrI = lastInv(c, 'hr'), uI = lastInv(c, 'user');
  if (c.stage === 'hr') {
    if (!hrI || ['tolak', 'jadwal_ulang'].includes(hrI.status)) return `<div class="act amber"><div><b>${hrI ? 'Kandidat ' + INV_ST[hrI.status][0].toLowerCase() : 'Jadwalkan Interview HR'}</b><p>${minta(hrI) || 'Undangan otomatis dari template, dikirim lewat WhatsApp & email.'}</p></div><div class="btns">${tolak}<button class="btn primary" data-act="inv-new" data-id="${c.id}" data-j="hr">${hrI?.status === 'jadwal_ulang' ? 'Atur jadwal baru' : 'Kirim undangan Interview HR'}</button></div></div>`;
    if (!c.hr) return `<div class="act"><div><b>Interview HR ${fd(hrI.tgl)}, ${jam(hrI.jam)}</b><p>${INV_ST[hrI.status][0]}. Isi penilaian setelah interview.</p></div><div class="btns">${tolak}${ubah('hr')}<a class="btn primary" href="#/hrscore/${c.id}">Isi penilaian Interview HR</a></div></div>`;
    return `<div class="act"><div><b>Penilaian HR: ${f1(hrAvg(c.hr))} / 10 · rekomendasi ${c.hr.rek}</b><p>Lanjutkan ke tahap berikutnya.</p></div><div class="btns">${tolak}${f.tesSkill ? nx('tes', 'Lanjut · tes skill') : nx('user', 'Lanjut · Interview user')}</div></div>`;
  }
  if (c.stage === 'tes') return `<div class="act"><div><b>Tes skill: ${esc(f.tesSkill)}</b><p>${c.tes ? `Nilai ${c.tes.nilai} · ${esc(c.tes.catatan || '')}` : 'Catat hasil tes kandidat.'}</p></div><div class="btns">${tolak}${c.tes ? nx('user', 'Lanjut · Interview user') : `<button class="btn primary" data-act="tes-input" data-id="${c.id}">Input hasil tes</button>`}</div></div>`;
  if (c.stage === 'user') {
    if (!uI || ['tolak', 'jadwal_ulang'].includes(uI.status)) return `<div class="act amber"><div><b>${uI ? 'Kandidat ' + INV_ST[uI.status][0].toLowerCase() : 'Jadwalkan Interview user'}</b><p>${minta(uI) || `Interviewer default: ${esc(user(f.userId).nama)} (pengaju FPK).`}</p></div><div class="btns">${tolak}<button class="btn primary" data-act="inv-new" data-id="${c.id}" data-j="user">${uI?.status === 'jadwal_ulang' ? 'Atur jadwal baru' : 'Kirim undangan Interview user'}</button></div></div>`;
    if (!c.uif) { const saya = uI.iv.includes(me().id), siap = uI.tgl <= TODAY && uI.status === 'hadir';
      return `<div class="act${saya && siap ? ' amber' : ''}"><div><b>Interview user ${fd(uI.tgl)}, ${jam(uI.jam)}</b><p>${INV_ST[uI.status][0]} · ${saya ? (siap ? 'Anda interviewer-nya: isi User Interview Feedback untuk memutuskan kandidat lanjut atau tidak.' : 'Anda interviewer-nya. Form feedback terbuka di hari interview.') : `menunggu User Interview Feedback dari ${uI.iv.map(x => esc(user(x).nama)).join(', ')}.`}</p></div><div class="btns">${tolak}${ubah('user')}${saya && siap ? `<a class="btn primary" href="#/uif/${c.id}">Isi feedback</a>` : ''}</div></div>`; }
    return `<div class="act"><div><b>User: ${c.uif.lanjut === 'Ya' ? 'lanjut ke tahap berikutnya' : c.uif.lanjut === 'Tidak' ? 'tidak dilanjutkan' : 'dipertimbangkan'} · ${f1(avg(c.uif.s))} / 10</b><p>${esc(c.uif.alasan)}</p></div><div class="btns">${tolak}${nx('offering', 'Lanjut · offering')}</div></div>`;
  }
  if (c.stage === 'offering') {
    if (!c.offer || c.offer.resp === 'tolak') return `<div class="act amber"><div><b>${c.offer ? 'Kandidat menolak offering' : 'Buat offering letter'}</b><p>${c.offer ? `${c.offer.alasanTolak ? `"${esc(c.offer.alasanTolak)}" · ` : ''}Revisi isi surat lalu kirim ulang, atau tolak kandidat.` : `Kisaran gaji FPK: ${rp(f.gajiMin)} – ${rp(f.gajiMax)}. Surat berkop dengan lampiran job description dari FPK.`}</p></div><div class="btns">${tolak}<button class="btn primary" data-act="offer-new" data-id="${c.id}">${c.offer ? 'Revisi & kirim ulang' : 'Buat & kirim offering'}</button></div></div>`;
    if (c.offer.resp === 'menunggu') return `<div class="act"><div><b>Offering${c.offer.ver > 1 ? ` versi ${c.offer.ver}` : ''} terkirim · menunggu tanda tangan kandidat</b><p>Kandidat bisa membaca, mengunduh PDF, dan tanda tangan dari link yang sama. Diskusikan bila ada pertanyaan; catat bila kandidat tidak jadi menerima.${c.offer.batas ? ` Batas ${fd(c.offer.batas)}.` : ''}</p></div><div class="btns"><button class="btn danger" data-act="offer-tolak-hc" data-id="${c.id}">Kandidat menolak</button><button class="btn" data-act="offer-new" data-id="${c.id}">Edit offering</button><button class="btn" data-act="offer-send" data-id="${c.id}">Kirim ulang</button><a class="btn" href="#/offer/${c.id}">Lihat surat</a></div></div>`;
    return `<div class="act amber"><div><b>Kandidat menyetujui & menandatangani offering</b><p>Ditandatangani ${c.offer.respAt ? fdt(c.offer.respAt) : ''}. ${c.offer.selamat ? 'Offering bertanda tangan sudah dikirim ke kandidat. Proses bergabung membuat akun karyawan dan memulai onboarding LnD.' : 'Kirim offering bertanda tangan ke kandidat sekaligus ucapan selamat & info onboarding.'}</p></div><div class="btns">${chanTags(c.offer.selamat || {})}<button class="btn" data-act="offer-new" data-id="${c.id}">Edit offering</button><button class="btn ${c.offer.selamat ? '' : 'primary'}" data-act="offer-selamat" data-id="${c.id}">${ic('chat')} ${c.offer.selamat ? 'Kirim ulang offering bertanda tangan' : 'Kirim offering bertanda tangan'}</button><button class="btn ${c.offer.selamat ? 'primary' : ''}" data-act="cand-join" data-id="${c.id}">Proses bergabung</button></div></div>`;
  }
  if (c.stage === 'ditolak') { const it = c.infoTolak || {}, sent = it.waAt || it.mailAt;
    return `<div class="act ${sent ? '' : 'amber'}"><div><b>${sent ? 'Informasi penolakan terkirim' : 'Kirim informasi penolakan ke kandidat'}</b><p>${sent ? `${fdt(sent)} · ` : ''}Pesan umum dari template "Informasi penolakan"; alasan internal tidak ikut terkirim.</p></div><div class="btns">${chanTags(it)}<button class="btn ${sent ? '' : 'primary'}" data-act="tolak-send" data-id="${c.id}">${ic('chat')} ${sent ? 'Kirim ulang' : 'Kirim via WA & email'}</button></div></div>`; }
  if (c.stage === 'bergabung') return `<div class="act"><div><b>Sudah bergabung</b><p>${c.userId ? `Akun ${esc(user(c.userId).nama)} · mulai ${fd(c.offer?.mulai || TODAY)}` : ''}</p></div>${c.userId && S.onb.some(o => o.userId === c.userId) ? `<a class="btn" href="#/onb/${S.onb.find(o => o.userId === c.userId).id}">Lihat onboarding</a>` : ''}</div>`;
  return '';
}
function vCandDetail(id) {
  const c = CD(id);
  if (!c) return notFound();
  const f = FP(c.fpkId);
  if (!canDiv(f.dept)) return noAccess();
  const idx = STG.findIndex(s => s[0] === c.stage);
  const steps = STG.map(([k, l], i) => ({ l, done: idx >= 0 ? i < idx || c.stage === 'bergabung' : false }));
  return `<a class="back" href="#/ta-kandidat">${ic('left')} Kandidat</a>
  <div class="page-head"><div><div class="eyebrow">Kandidat · <a href="#/fpk/${f.id}">${esc(f.jabatan)}</a></div><h1>${esc(c.nama)}</h1><p class="muted">${esc(f.dept)} · melamar ${fd(c.tglLamar)} · via ${esc(c.sumber)}</p></div><div class="btns">${stgPill(c.stage)}${isHCGA() && !['ditolak', 'mundur', 'bergabung'].includes(c.stage) ? `<button class="btn primary" data-act="cand-invite" data-id="${c.id}">${ic('chat')} Undang via WA & Email</button>` : ''}</div></div>
  ${stepLine(steps)}<div style="height:16px"></div>${candAction(c)}
  <div class="cols-main"><div>
  ${card('Data kandidat', `<div class="card-b"><dl class="d"><dt>Email</dt><dd>${esc(c.email)}</dd><dt>WhatsApp</dt><dd class="num">${esc(c.hp)}</dd><dt>Sumber</dt><dd>${esc(c.sumber)}</dd>${c.alasanTolak ? `<dt>Alasan</dt><dd>${esc(c.alasanTolak)}</dd>` : ''}</dl></div>`)}
  ${dokCard(c, isHCGA())}
  ${card('Jadwal & undangan', invRows(c))}
  ${c.hr ? card('Penilaian Interview HR', (c.hr.notulensi ? `<div class="card-b"><div class="dokh" style="margin-top:0">Notulensi interview</div><div style="white-space:pre-line;font-size:13.5px">${esc(c.hr.notulensi)}</div></div>` : '') + scoreTable(F_HR, c.hr.s, c.hr.c) + `<div class="card-b">${kv('Rekomendasi', c.hr.rek)}<p class="muted" style="margin:4px 0 0;font-size:13px">${esc(c.hr.alasan)}</p></div>`, '', `oleh ${esc(user(c.hr.by).nama)}`) : ''}
  ${c.uif ? card('User Interview Feedback', scoreTable(F_UIF.map(x => x.t), c.uif.s, c.uif.c) + `<div class="card-b">${kv('Diproses ke tahap selanjutnya?', c.uif.lanjut)}<p class="muted" style="margin:4px 0 0;font-size:13px">${esc(c.uif.alasan)}</p></div>`, '', `oleh ${esc(user(c.uif.by).nama)} · ${fds(c.uif.tgl)}`) : ''}
  ${c.offer ? (() => { const v = ofrNilai(c), o = c.offer; return card('Offering', `<div class="card-b"><dl class="d"><dt>Gaji</dt><dd class="num">${rp(v.total)}${v.total > f.gajiMax ? ' <span class="pill amber">di atas kisaran FPK</span>' : ''}${v.tunj ? `<span class="faint" style="display:block;font-size:12px">pokok ${rp(v.pokok)} + tunjangan ${rp(v.tunj)}</span>` : ''}</dd><dt>Status</dt><dd>${esc(o.statusPeg)}${v.periode ? ` · ${v.periode} bulan` : ''}</dd><dt>Mulai bekerja</dt><dd>${o.mulai ? fd(o.mulai) : 'on confirmation'}</dd><dt>Versi</dt><dd>${o.ver || 1}${(c.offerRiwayat || []).length ? ` <span class="faint">(${c.offerRiwayat.length} revisi sebelumnya)</span>` : ''}</dd><dt>Jawaban</dt><dd>${{ menunggu: 'Menunggu tanda tangan', terima: 'Disetujui & ditandatangani', tolak: 'Ditolak' }[o.resp]}${o.respAt ? ' · ' + fdt(o.respAt) : ''}</dd>${o.resp === 'terima' && isHCGA() ? `<dt>PDF</dt><dd>${o.pdf ? `<a class="link" href="${esc(o.pdf.url)}" target="_blank" rel="noopener">Buka di Google Drive</a> · ` : ''}<button class="btn sm ghost" data-act="offer-pdf" data-id="${c.id}">${o.pdf ? 'Buat ulang' : 'Simpan PDF ke Drive'}</button></dd>` : ''}</dl></div>`, `<a class="link" href="#/offer/${c.id}">Lihat surat</a>`); })() : ''}
  </div><div>${card('Riwayat', `<div class="card-b">${timeline(c.log)}</div>`)}</div></div>`;
}

/* ---------- interviewer & dokumen kandidat ---------- */
const aktifU = u => u && u.akun !== 'nonaktif' && !sudahKeluar(u) && u.posisi !== 'Driver';
const timHCGA = () => S.users.filter(u => aktifU(u) && u.dept === 'HCGA');
const atasanDivisi = dept => S.users.filter(u => aktifU(u) && (!dept || u.dept === dept) && (u.role === 'atasan' || ['Manager', 'Direktur'].includes(u.level)));
/* Interview HR: hanya tim HCGA. Interview user: pengaju FPK & atasan divisi lowongan, ditambah tim HCGA */
function ivPilihan(c, j) {
  const hc = timHCGA().map(u => [u.id, u.nama]);
  if (j === 'hr') return hc;
  const f = c ? FP(c.fpkId) : null, us = [...new Set([f?.userId, ...atasanDivisi(f?.dept).map(u => u.id)].filter(Boolean))].filter(id => !timHCGA().some(h => h.id === id));
  return [...us.map(id => [id, user(id).nama + (id === f?.userId ? ' (pengaju FPK)' : '')]), ...hc.map(([id, n]) => [id, n + ' (HCGA)'])];
}
const MBTI = ['ISTJ', 'ISFJ', 'INFJ', 'INTJ', 'ISTP', 'ISFP', 'INFP', 'INTP', 'ESTP', 'ESFP', 'ENFP', 'ENTP', 'ESTJ', 'ESFJ', 'ENFJ', 'ENTJ'];
const fileTag = r => r && r.file ? `<span class="file" ${r.path ? `data-p="${esc(r.path)}"` : ''}>${ic('file')}${esc(r.file)}</span>` : '';
const linkTag = u => u ? `<a class="link" href="${esc(/^https?:\/\//i.test(u) ? u : 'https://' + u)}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\//i, '').slice(0, 48))}</a>` : '';
const ambilFile = (fd, k) => { const f = fd.get(k); return f && f.name ? fileRef(f) : null; };
const ambilFiles = (form, k) => [...(form.elements[k]?.files || [])].map(f => fileRef(f));
function dokCard(c, hc) {
  const d = c.dok || {}, f = FP(c.fpkId), b = c.berkas || {}, ps = d.psiko, fm = d.formulir;
  const cv = d.cv ? fileTag(d.cv) : c.cv ? fileTag({ file: c.cv }) : '';
  const row = (l, v, empty) => `<dt>${l}</dt><dd>${v || `<span class="faint">${empty || 'Belum ada'}</span>`}</dd>`;
  const terkirim = b.waAt || b.mailAt ? `Link terkirim ${fdt(b.waAt || b.mailAt)}, menunggu kandidat` : 'Link belum dikirim';
  return card('Dokumen kandidat', `<div class="card-b"><div class="dokh">Interview HR</div><dl class="d">
    ${row('CV', cv)}${row('Portofolio', [fileTag(d.porto), linkTag(d.portoLink)].filter(Boolean).join(' · '))}</dl>
    <div class="dokh">Untuk Interview user</div><dl class="d">
    ${row('Formulir interview', fm ? fm.isi ? `Diisi kandidat · ${fdt(fm.at)} <button class="btn sm ghost" data-act="fm-lihat" data-id="${c.id}">Lihat formulir</button>` : [fm.file && fileTag(fm.file), linkTag(fm.link), fm.catatan && esc(fm.catatan)].filter(Boolean).join(' · ') || `Terisi · ${fds(fm.at)}` : '', terkirim)}
    ${row('Psikotest', ps ? `${ps.disc ? `DISC <b>${esc(ps.disc)}</b>` : ''}${ps.disc && ps.mbti ? ' · ' : ''}${ps.mbti ? `MBTI <b>${esc(ps.mbti)}</b>` : ''}${(ps.files || []).length ? '<div class="dokf">' + ps.files.map(fileTag).join('') + '</div>' : ''}` : '', terkirim)}
    ${f.tesSkill || c.tes ? row('Tes skill', c.tes ? `Nilai <b>${c.tes.nilai}</b>${c.tes.catatan ? ' · ' + esc(c.tes.catatan) : ''}${c.tes.file ? '<div class="dokf">' + fileTag(c.tes.file) + '</div>' : ''}` : '') : ''}
    ${row('Interview HR', c.hr ? `<b>${f1(hrAvg(c.hr))}</b> / 10 · rekomendasi ${esc(c.hr.rek)}${c.hr.alasan ? ' · ' + esc(c.hr.alasan) : ''}${c.hr.notulensi ? `<details class="notul"><summary>Notulensi interview</summary><div>${esc(c.hr.notulensi)}</div></details>` : ''}` : '', 'Belum dinilai')}</dl>
    ${hc ? `<div class="btns" style="margin-top:12px;flex-wrap:wrap"><button class="btn sm" data-act="dok-edit" data-id="${c.id}">CV & portofolio</button>${fm?.oleh === 'kandidat' ? '' : `<button class="btn sm" data-act="berkas-send" data-id="${c.id}">${ic('chat')} ${b.waAt || b.mailAt ? 'Kirim ulang' : 'Kirim'} link formulir & psikotest</button>`}</div>
    <div class="rkbox"><div><b>Rangkuman kandidat</b><span class="muted">${c.rangkuman ? `Google Docs · diperbarui ${fdt(c.rangkuman.at)}` : 'Penilaian Interview HR, formulir, psikotest & Interview user dalam satu Google Docs'}</span></div><div class="btns">${c.rangkuman && c.rangkuman.url ? `<a class="btn sm" href="${esc(c.rangkuman.url)}" target="_blank" rel="noopener">${ic('file')} Buka di Google Docs</a>` : ''}<button class="btn sm ${c.rangkuman ? '' : 'primary'}" data-act="rk-docs" data-id="${c.id}">${c.rangkuman ? 'Perbarui' : 'Buat rangkuman'}</button></div></div>` : ''}</div>`);
}
/* ---------- invitation send modal ---------- */
function invVars(c, i) { const f = FP(c.fpkId); return { nama: c.nama, posisi: f.jabatan, tanggal: hariTgl(i.tgl), jam: jam(i.jam), lokasi: i.mode === 'Online' ? (i.meet ? `Online via Google Meet\nLink meeting : ${i.meet}${i.meet === S.taMeet ? '\n(Mohon menunggu hingga diizinkan masuk oleh interviewer)' : ''}` : 'Online via Google Meet (link menyusul)') : i.lokasi, interviewer: i.iv.map(x => user(x).nama).join(' & '), link: fakeLink(`k/${c.id}/${i.id}`) }; }
function sendModal(title, rows, after, warn) {
  modal(title, (warn ? `<p class="alert" style="margin:0">${warn}</p>` : '') + rows.map(r => `<div class="sendbox"><div class="sb-h"><b>${esc(r.ke)}</b><span class="muted num">${esc(r.hp || 'no. WA kosong')} · ${esc(r.email || 'email kosong')}</span></div>${r.subjek ? `<div class="muted" style="font-size:12.5px">Subjek email: <b style="color:var(--ink-2)">${esc(r.subjek)}</b></div>` : ''}<pre class="msg">${esc(r.text)}</pre><div class="btns"><a class="btn sm primary" href="${waLink(r.hp, r.text)}" target="_blank" rel="noopener" data-wa="${esc(r.ref || '')}">${ic('chat')} Kirim via WhatsApp</a>${r.email ? `<a class="btn sm" href="${mailLink(r.email, r.subjek || title.replace(/<[^>]*>/g, ''), r.text)}" target="_blank" rel="noopener" data-mail="${esc(r.ref || '')}">${ic('mail')} Kirim via Email</a>` : `<button type="button" class="btn sm" disabled>${ic('mail')} Email belum diisi</button>`}${r.extra || ''}</div></div>`).join('') + '<p class="muted" style="margin:0;font-size:12px">WhatsApp dan Gmail terbuka dengan pesan yang sudah terisi, tinggal tekan kirim. Bila no. WA kosong, WhatsApp meminta memilih kontak.</p>', 'Selesai', () => { after && after(); setTimeout(rerender, 50); });
}
function markSent(ref, ch) {
  if (!ref) return;
  const [k, a, b] = ref.split(':');
  if (k === 'k') krMarkSent(a, b, ch);
  if (k === 'i') { const c = CD(a), i = c && c.invites.find(x => x.id === b); if (i) { i[ch + 'At'] = Date.now(); addLog(c, `Mengirim undangan ${JENIS_INV[i.jenis]} via ${ch === 'wa' ? 'WhatsApp' : 'email'}`); } }
  if (k === 'a3') a360Tandai(a, b, ch);
  if (k === 'b') { const c = CD(a); if (c) { c.berkas = { ...(c.berkas || {}), [ch + 'At']: Date.now() }; addLog(c, `Mengirim link formulir & psikotest via ${ch === 'wa' ? 'WhatsApp' : 'email'}`); save(); } }
  if (k === 't') { const c = CD(a); if (c) { c.infoTolak = { ...(c.infoTolak || {}), [ch + 'At']: Date.now() }; addLog(c, `Mengirim informasi penolakan via ${ch === 'wa' ? 'WhatsApp' : 'email'}`); } }
  if (k === 'os') { const c = CD(a); if (c && c.offer) { c.offer.selamat = { ...(c.offer.selamat || {}), [ch + 'At']: Date.now() }; addLog(c, `Mengirim offering bertanda tangan via ${ch === 'wa' ? 'WhatsApp' : 'email'}`); } }
  if (k === 'o') { const c = CD(a); if (c && c.offer) { c.offer[ch + 'At'] = Date.now(); addLog(c, `Mengirim offering via ${ch === 'wa' ? 'WhatsApp' : 'email'}`); } }
  if (k === 'm') { const c = CD(a); if (c) addLog(c, `Mengirim pesan via ${ch === 'wa' ? 'WhatsApp' : 'email'}`, b || ''); }
  save();
}
const chanTags = o => `<span class="chan ${o.waAt ? 'on' : ''}" title="WhatsApp">${ic('chat')} WA</span><span class="chan ${o.mailAt ? 'on' : ''}" title="Email">${ic('mail')} Email</span>`;
function sendInvite(c, i) {
  const t = S.taTpl[i.jenis], v = invVars(c, i), text = fillTpl(t.wa, v);
  sendModal(`${t.judul} · ${c.nama}`, [{ ke: c.nama, hp: c.hp, email: c.email, text, subjek: fillTpl(t.subjek, v), ref: `i:${c.id}:${i.id}`, extra: `<a class="btn sm" href="#/konfirmasi/${c.id}/${i.id}" data-act="mclose-nav" data-href2="#/konfirmasi/${c.id}/${i.id}">Lihat halaman kandidat</a>` }]);
}

/* ---------- candidate-facing pages (no login) ---------- */
function vKonfirmasi(cid, iid) {
  const c = CD(cid), i = c && c.invites.find(x => x.id === iid);
  if (!i) return notFound();
  const f = FP(c.fpkId), done = i.status !== 'terkirim';
  const gl = gcalLink(`${JENIS_INV[i.jenis]} – ${f.jabatan} Momiasi`, i.tgl, i.jam, 60, i.mode === 'Online' ? i.meet || 'Google Meet' : i.lokasi, [c.email, ...i.iv.map(x => user(x).email)]);
  return `<div class="cand"><div class="cand-in"><div class="lw" style="width:130px">${LOGO()}</div>
    <div class="demo-note">Tampilan kandidat (simulasi). <a href="#/kandidat/${c.id}">Kembali ke HCS</a></div>
    <h1 style="margin-top:18px">${JENIS_INV[i.jenis]}</h1><p class="muted" style="margin:4px 0 18px">${esc(f.jabatan)} · Momiasi Indonesia</p>
    <dl class="d"><dt>Nama</dt><dd>${esc(c.nama)}</dd><dt>Hari/tanggal</dt><dd>${hariTgl(i.tgl)}</dd><dt>Waktu</dt><dd>${jam(i.jam)} WIB · ±60 menit</dd><dt>Tempat</dt><dd>${i.mode === 'Online' ? `Online · Google Meet${i.meet ? `<br><a href="${esc(i.meet)}" target="_blank" rel="noopener">${esc(i.meet.replace('https://', ''))}</a>` : ''}` : `${esc(i.lokasi)} · <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(i.lokasi)}" target="_blank" rel="noopener">Buka di Maps</a>`}</dd><dt>Interviewer</dt><dd>${i.iv.map(x => esc(user(x).nama)).join(', ')}</dd></dl>
    ${done ? `<div class="alert ${i.status === 'hadir' ? 'info' : 'warn'}" style="margin-top:18px">${i.status === 'hadir' ? `Terima kasih, kehadiran Anda sudah dikonfirmasi.${i.mode === 'Online' && i.meet ? ` Undangan Google Calendar beserta link Google Meet dikirim ke ${esc(c.email)}.` : ''}` : i.status === 'jadwal_ulang' ? 'Permintaan jadwal ulang sudah kami terima. Tim TA akan menghubungi Anda.' : i.status === 'diganti' ? 'Jadwal interview ini sudah diganti. Silakan buka link pada undangan terbaru dari Tim Talent Acquisition.' : 'Terima kasih atas informasinya.'}</div>${i.status === 'hadir' ? `<a class="btn" style="margin-top:12px" href="${gl}" target="_blank" rel="noopener">${ic('cal')} Buka di Google Calendar</a>` : ''}`
    : `<form data-form="konfirmasi" data-c="${c.id}" data-i="${i.id}" class="form" style="margin-top:20px"><div class="choice" style="grid-template-columns:1fr"><label><input type="radio" name="r" value="hadir" checked><span><b>Saya bersedia hadir</b><span>${i.mode === 'Online' && i.meet ? 'Undangan Google Calendar akan dikirim ke email Anda' : 'Jadwal bisa Anda simpan ke Google Calendar'}</span></span></label><label><input type="radio" name="r" value="jadwal_ulang"><span><b>Minta jadwal ulang</b><span>Tuliskan waktu yang memungkinkan</span></span></label><label><input type="radio" name="r" value="tolak"><span><b>Tidak bersedia</b><span>Mengundurkan diri dari proses ini</span></span></label></div><div class="f"><label>Catatan (opsional)</label><textarea name="alasan" placeholder="mis. Bisa hari Kamis setelah pukul 13.00"></textarea></div><button class="btn primary" style="height:42px">Kirim konfirmasi</button></form>`}
  </div></div>`;
}
/* ---------- offering letter berkop + tanda tangan ---------- */
const KOP_LOGO = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAEsASwDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD3+iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAEJrnvEHiSLRERBGZZ5BlUzgAepNbp5zXnOtxC98crbTf6vzI48f7OB/jVRVzkxdWVOC5N27E6X3izV0+02yvHCeVCBVB+meTT7Txhf6dcG11iAsV4LAbXH4dDXbKqJGqKAqgYAHYVk+IdEi1ixZdoFwgzE+OQfT6UXXUylSqQjzwk3Lz2Zr2t3DeW6TwOHicZVhVjHFeeeCNSkt7+TTJSdkgLKp/hYdf8+1ehBuKTVmdGHrKrBPqPooopHQFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRSVXurmK0tnnmYLGi7mY0CbsrslHSlHtXm194r1XUrox6cskUf8Kxruc+5qu+peJdPG+aS9jXrmRMj9RVcrOJ4uN9ItrueoY+evOvGEEun+I4r+PjzNrqf9pf8AIqfTPHcisseoRBl6ebGMEfUV0GoWdl4j0jCSq6t80cq87W/z2oV4vUirOFeDUHqtS9pl/DqdhFcREFXHI9D3FXt2Dk15hDPq3hW9ZGQiMnlTzHJ7itG98cz3Nq0NraGGZxjfv3Y+gxTcewQxKUbT0kuhUsyjePQYPu/amxj05zXpR+/XD+EPD1xBc/2ldqYztPlo3Xn+I12ct3bw8Szxof8AacCk9ysLFxi5T0u7lqio0dXXKMGHqDmpKk7wooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAjrmfHMjJ4f2qcb5lU+45P8ASumrmvHMbSeHyyj7kqsf1H9acdznxV/ZSt2GeCrWGDQ1uQqiSZiXb2BwBW8lxbTfKJonJ42hgc1xHh/TX17RRbNeywR20hBRAPmzzk1DrHg6fTbZru1n85E5YbdrAeoqmk3ucdOrOFKLjC8Uu5v6v4PtNQVpbXbb3HXKj5G+ork7G/1HwvqjRSowXP72Enhh6j/Guh8Ga3LeiSxunMjxrujdupXuD+laniLRI9Ws2CgC5jGYn/p9KL20YpUozgq1LSRdtri11axjnjCyQyDOGGfwNVboaRosTXMkMEAzwVjG5j7Vxvh3Xm0KW5t7pXMRBOwDlXFQMdS8WarwM47fwRLRy6g66lBcsbzfQsap4t1DUpDDaFreE8Ksf32+p/wqC38MaxejzTBszzmZtpP9a7jRvDdlo8YKKJJ8fNMw5/D0rbVcjrmjmtsVHCSqe9Ulr2PKimteGblHPmRZ9DuR/b0r0LQtXi1rTluEG2RflkT+61T31lFf2kltMoaNxjHp71w/hKZ9N8TTae7fLJujI/2l6H9DR8SCKeHqxineMvwZ6TRRRUHphRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFACVn6pZi/024tmx+8Qgex7frWhSYpkySkmmea+DrxrDW3tJTtEwKkH++On9a728ljitJpZMeWiEt9MVwXi6wfTNaTULfKrMd4I/hkHX/GuwsrmHXtC35ws8ZSQDqpxg1T7nn0m489F7rY4XwrfW9jrfm3EixRvGyhm6A16RDeW10uYZ4pR/sODXGyeAJQD5V+pPo0ZH9azrnwfq9ixlg2zbe8LYb8qHZ9TKlKvRjyuF0bmu+DpNQ1P7VaSxxpL/rQ3Y+orotK0q30izW3t146sx6sfU1w2meLdQ0yYW9+HnjU4YOMSL/n3r0KzvIL+1S5t5A8bjIIpSudGGdGcnOKtLqWqKKKk7yLo26vN9KcS+Pd6HKtcSEH/vqu51m8Ww0m4uSQCiHb/vdv1ri/Ato0+rzXbciJMZP95v8AJqo7NnnYl81WEF3uekUUUVJ6IUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAZOt6Ymr6XLatgORmNv7rdq4jw1q0mhapJY3mUid9rg/wADetekcZrlvFfho6jGb20T/SkHzKP+Wg/xqk+jODE0ZXVWn8S/FHVghhkcg0vUV534c8UmzVbHUiwiX5UlPVPZvau7hljniV4nDIwyGU5BpNWOijXjVjdb9jJ1zw/b6vbvlFS5C/u5R1z6H1Fct4P1GbTdabTrjKpKxQof4ZB/nFehc+ZntXnV7LFP48je3IZftMYyncjGaqOuhyVoqFSM46O9vU9L70ntS1zviTXk0e1KxsDcyDEa+n+0alK53VKkacXKWxz/AI11f7RcppsLZSI7pcd27D8K6Lwvpf8AZujxo64ml/eSfU9vyrl/Ceivqd+dRuwWhibcC3/LR/8A61ejj7tVLTQ4sNCVSbqz67eg+iiioPRCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigBKx9a1UaRZNdGFpQGAIXjGfWtaobi3iuoHgnQPG4wynvQiJqTi1F2Zx01lpHi5DcWcv2a+x8ykcn6jv9RWUum+JNCkItVn2esPzofw/+tVrVfCF7ZTG50p2kQHKoGxIn09agh8Va3pzCG8i8zbxidCrfnWi8jyp2UryTjLutmFzqXiq9i+zmC4VSNreXBtJ/GtTwz4Vms7hb+/AWVf8AVx5zg+pqm/jy5YEJYRhuxLk1UfU/EniAmKBJRE3aFdi/i3/16LMIuKmpXcn0Ol17xVa6YjQ25Wa66bQflT6/4VzGkaJeeILw3147+QWy8h6v7LW1o/ghIys+puJW6iFD8v4nvXXpGsSBEUKqjAAGAKV0tjaNGrWkp1dF0X+YW1tFaQJDCgSNBhVHap6KWoPRSSVkFFFFAwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACo3jSTh0VvqM1JRQBSSxtUO5baFSe4jAq0qhRgDA9BTqWglRS2ErlfEPih9Fv4LZLcSblDsS2OMkYH5V1NVJ7K1uXR54IpWQ5UugJX6U0RVjKUbRdmWIpPMiSQAgMAcHrUtFFI1CiiigAooooAZRXO+MH1RPDs7aMHN1kf6sZfbnnb71H4KfWH0BDrQkFxvOzzRh9nGN3v1quXS5p7L937S63tbqdTRRRUmYUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUh6GgDjPEviuSxuWsbAKZl+/IRnafQDuaw31zxRZbZrkzCNj/y2gAU+3Sn6Uiz+P38wbsXEzc+o3YrudVhWbTLmOQBlMTcH6Vei0PJSq1VKpzNWeiOKvPGep37RQ6dD5bsAGCLvZm9vamJ4k8QaXcJ/aKSPG38E0e3cPY4qbwHGjajdSEAskYAPpk8/wAq6HxlEJPDU7lQWjZGQ+h3AfyJp6J2JhGrOm6vO7/hoaen30WpWUV1AcxyDIz1HqDXN+IfF721y9lpwVpVO15CM4Poo9aXwhK8fha7deWjkkKj/gINZXge3iutYnnmG+SKPcm71J6/59aSS1NalepOMIRdnLqRtrPiu3Tz5vtKxdSZLcbf/QeK6jw34lj1pGilRY7tBllHRh6it8gNkEAgjBzXm8Ma6b48WG1+VBcBAF6BW6j9aNGKSqYecXzOSbs7nYeINbj0WzEm0PPISscZPU+p9hXHrrnii6jNxAZzCO8UA2j9Kn8fsf7Vt1zwIc4/4Ef8K7y0iSC0iijUKiKAoHYYo2Q5KpiKsoczio9jgE8bX66eY2ija6zgTY4x7r61Gdb8UxQ/a3e48nrloBsx+VNvbWIeOfs5jXY1yhK9jnaT/OvSHRXjZWUFSMEHoRTbS6GVGnVq8yc2uXQxPDmvprcDB1EdxFjeo6EdiKyPFWuX+mapbw2k3lp5YkYbQdxyRz+VUPBwEXiiaNThfLkXHtuFO8ef8huD/r3H/oTUram6qzlTu3qnY70uqReY5CgLkkngV5frnxC1G+1A2fh+MhN21ZFj3vL9B2Fdl42uJYvBd88RIZo1QkejEA/oa5n4V2Nv9ivL3apuTL5W49VUAH9c/pWlNRUXNq572FhCFGVaa5raJGO/ijxrorrNfi48knpcW42N7ZAGPzr0Lwx4ktvEunefEPLmQ7ZoSclD/ga1NQtIb2xmtp41eORSrKe4ryv4cStb+Lri3jfdE8Dg+jbWGD/n1p+7Ug3azRq/Z4mjKaioyj26m7428Y3un6kukaTxckKZH27mBboqj1/xrO0u58cvq9qLlbo25lXzfNjVV2Z+bPHpT/G/h3VYPEa67psLzDKOfLXcY3TGPl7jgU/SfidILlLfWbMRgna00WRt9ypqkvcXKkxxh+6TpxUtNe9zqPGupXWk+F7i6tXEc+UUNjO3J5qPwHqt1q/h8TXj75klaPfjBYDHX86h+IzBvBszKcgyxkEf71Vvhb/yLL/9fL/yWs7L2V/M5lTj7Fytrc76iiisTlCiiigAooooAKKKKACiiigAooooAKKKKACkPSlooA810If8V/Lx/wAtp/8A2au81DnTbkY/5Zv/ACNMW0gine5SCNZnGGcIAzfU1ept3OajQcIOLe7ZwHw/H+l33p5a/wAzXQ+LufC95/wD/wBDWtW3sra0DfZ4I4d5y3loFyfXipZIkmjaORVZGGGVhkEU27u5NLDuFJ079/xOY8BLnQpgRwbhv/QVrnb+zvvCurm6thm2YnY5GVKn+Bq9Fgt4baIRQRpFGvRUXAH4VK6LIpV1DKeoIyDRzakywnNTjG9nHZnBz+PpntysNmscpH32k3AfhineEtFubjUP7YvFYDlk3jl2P8X0rrk0bTUk8yOwtkb+8sSg/wAqvjjii6toTDDTlNSqyvbY86+IAzq9t/1w/wDZjXoMfCKfVRUE9nbXRRp4I5GjOULoG2n2q0elJvSxvToOFSU7/FY86vgf+Fjjj/l4i/8AQVr0TPzVAbO2a6Fy0EZnAwJCg3AfWrdDdwpUHTctd3c848JAjxbOMchJM/8AfQpPHgP9tQcdYR/6E1d7FZ20M0k0cESSSffdUALfU96Sa0t7h0eaCORozlGdQSp9qfNrcy+qvlcb9bkF9Yx6nps1jNny54ijeoyOteRW9zrPgDV5UeEPDJwQ2fLmUdGU9jXt341VuLaG6jMVxDHLGeqSKGB/A1VOpy3TV0z1MNiPYpwkuaL3R5PqnxF1DVbU2djZC2eYbC6uZHOey8CofhtG8fjFkdCrpBIGUjleR1r1W10PS7GTzLTT7WBz3ihVT+gqWHT7S3uZbmG2hjmm/wBZIiAM31PerdWKi4xR0vGUo05QpwsmjkPEXxDXRNYm09NPadodu5jLs5IB44PY1xGtatceNNXtY7bT1jmA2KqtuLZPVjgcD/GvX7vRNM1C4E15p1rcOBjfLCrHH1IqWy0rT9PLGzsba2Lfe8mJUz+VEakYrRak0sTTpJOEfetvc5fx5bm38BGDO4xGFC30IGab8MAW8MPkYzcOR+S12U0EVzA8M8aSxuMMjqCCPcUW9vDaQLBbwpFEgwqRqFC/QVHP7vKZfWP3Lp21ve5booorM5gooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/2Q==';
const OFR_DEF = { perusahaan: 'MOMIASI INDONESIA', alamat: 'Jl. Moch. Ramdan No. 54, Regol, Kota Bandung', kota: 'Bandung', ttdNama: 'Sri Ayu Roswadina N.W', ttdJabatan: 'HCGA Momiasi', email: 'humancapital@momiasi.id', wa: '+62 813-8119-1021', waktuKerja: "Senin - Jum'at pukul 08.00 - 16.00 WIB", benefit: ['BPJS Kesehatan', 'BPJS Ketenagakerjaan'],
  ketentuan: ['Pemberitahuan mengenai keputusan pembaharuan kontrak kepada perusahaan selambat-lambatnya 30 hari sebelum kontrak berakhir.', 'Ketika kontrak berakhir kompensasi dan benefit yang didapatkan dapat dinegosiasikan kembali kepada perusahaan dengan melihat performance karyawan selama masa kontrak sebelumnya.', 'Apabila mengundurkan diri sebelum masa kontrak berakhir maka akan dikenakan penalti senilai (sisa kontrak x total gaji perbulan).', 'Apabila dikemudian hari ada perselisihan antara kedua belah pihak yang tidak diatur dalam surat perjanjian ini maka diselesaikan dengan cara musyawarah.'] };
const ofrCfg = () => ({ ...OFR_DEF, ...(S.taOffer || {}) });
const OFR_STATUS = ['Probation', 'PKWT', 'PKWTT', 'Magang'];
const rpT = n => 'Rp' + Math.round(n || 0).toLocaleString('id-ID');
// nilai surat dari data offering (mendukung offering lama yang hanya punya gaji/durasi/benefit)
function ofrNilai(c) {
  const o = c.offer, f = FP(c.fpkId), k = { ...ofrCfg(), ...(o.kop || {}) };
  const tunj = (o.tunjHarian || 0) * (o.hariKerja || 0), tjab = o.tunjJabatan || 0, pokok = o.gajiPokok ?? o.gaji ?? 0;
  return { o, f, k, pokok, tunj, tjab, total: pokok + tjab + tunj, benefit: Array.isArray(o.benefit) ? o.benefit : o.benefit ? [o.benefit] : [], posisi: f.jabatan, tgl: o.tglSurat || (o.sentAt ? new Date(o.sentAt + 7 * 3600e3).toISOString().slice(0, 10) : TODAY),
    periode: o.periode ?? o.durasi, mulai: o.mulai ? fdl(o.mulai) : 'on confirmation', waktuKerja: o.waktuKerja || k.waktuKerja,
    ketentuan: o.ketentuan || k.ketentuan, jobdesk: o.jobdesk || f.jobdesc || [] };
}
function offerLetter(c) {
  const v = ofrNilai(c), { o, k } = v, t = S.taTtd || {};
  const baris = rows => `<table class="olt">${rows.filter(Boolean).map(([a, b]) => `<tr><td>${a}</td><td>:</td><td>${b}</td></tr>`).join('')}</table>`;
  return `<div class="letter olet">
    <div class="okop"><img src="${KOP_LOGO}" alt=""><div><b>${esc(k.perusahaan)}</b><span>${esc(k.alamat).replace(/\n/g, '<br>')}</span></div></div>
    <h2>SURAT PENAWARAN KERJA</h2>
    <p>${esc(k.kota)}, ${fdl(v.tgl)}</p>
    <p>Perihal : Penerimaan Karyawan Baru</p>
    <p><b>${esc(c.nama)}</b></p>
    <p>Selamat kepada ${esc(c.nama)} yang lolos sampai dengan tahap akhir dalam proses rekrutmen posisi ${esc(v.posisi)}. Kami dengan senang hati menyambut anda untuk bergabung dengan Momiasi Indonesia.</p>
    <p>Berikut kami sampaikan terkait penawaran kerja pada posisi ${esc(v.posisi)} sebagai berikut:</p>
    ${baris([['Nama', esc(c.nama)], ['Posisi', esc(v.posisi)], ['Status', esc(o.statusPeg)], ['Waktu Kerja', esc(v.waktuKerja)], ['Gaji', rpT(v.total)], v.periode ? ['Periode', `${v.periode} Bulan`] : null, ['Waktu Mulai Bekerja', esc(v.mulai)]])}
    <p class="osub">Kompensasi</p>
    ${baris([['Gaji Pokok', rpT(v.pokok)], v.tjab ? ['Tunjangan Jabatan', rpT(v.tjab)] : null, v.tunj ? ['Tunjangan makan dan transport', `${rpT(o.tunjHarian)} x ${o.hariKerja} = ${rpT(v.tunj)}`] : null, v.tjab || v.tunj ? ['<b>Total Gaji (Gross)</b>', `<b>${rpT(v.total)}</b>`] : null, v.benefit.length ? ['Benefit', v.benefit.map(esc).join('<br>')] : null])}
    <p class="osub">Ketentuan Umum</p>
    <ol class="ool">${v.ketentuan.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
    <p>Harap tinjau kembali penawaran yang diberikan dalam surat ini. Apabila terdapat pertanyaan lebih lanjut terkait penawaran pekerjaan ini silahkan menghubungi contact person kami HCGA melalui email ${esc(k.email)} atau whatsapp ${esc(k.wa)}.</p>
    <p>Bila ditemukan di kemudian hari kesalahan terhadap penerbitan Surat Penawaran Kerja ini, maka dari pihak perusahaan akan membuat penyesuaian ulang sebagaimana mestinya.</p>
    <p>Terima kasih atas perhatiannya, kami tunggu kehadiranmu dalam tim.</p>
    <div class="ottd"><div><span>Menyetujui,</span><div class="osig">${o.ttd ? `<img class="ottk" src="${o.ttd}" alt="Tanda tangan ${esc(c.nama)}">` : ''}</div><b>${esc(c.nama)}</b><span>${esc(v.posisi)}</span></div>
      <div><span>Hormat kami,</span><div class="osig">${t.stempel ? `<img class="ostp" src="${t.stempel}" alt="">` : ''}${t.ttd ? `<img class="ottk" src="${t.ttd}" alt="Tanda tangan ${esc(k.ttdNama)}">` : ''}</div><b>${esc(k.ttdNama)}</b><span>${esc(k.ttdJabatan)}</span></div></div>
    ${v.jobdesk.length ? `<div class="olamp"><p class="osub">Lampiran: Job Description ${esc(v.posisi)} :</p><ol class="ool">${v.jobdesk.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>` : ''}
  </div>`;
}
// gambar (TTD/stempel) diperkecil jadi PNG data URL supaya ringan disimpan
const keDataUrl = (file, maks = 480) => new Promise((ok, no) => { const r = new FileReader(); r.onerror = no; r.onload = () => { const im = new Image(); im.onerror = no; im.onload = () => { const s = Math.min(1, maks / Math.max(im.width, im.height)), cv = document.createElement('canvas'); cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); ok(cv.toDataURL('image/png')); }; im.src = r.result; }; r.readAsDataURL(file); });
// bidang tanda tangan kandidat
const sigPad = () => `<div class="sigw"><div class="sigh"><b>Tanda tangan Anda</b><button type="button" class="btn sm ghost" data-act="sig-hapus">Hapus</button></div><canvas class="sigpad" width="600" height="200" aria-label="Bidang tanda tangan"></canvas><span class="hint">Gambar tanda tangan dengan jari atau mouse di dalam kotak.</span></div>`;
let SIG = null;
document.addEventListener('pointerdown', e => { const cv = e.target.closest && e.target.closest('canvas.sigpad'); if (!cv) return; e.preventDefault(); cv.setPointerCapture(e.pointerId);
  const r = cv.getBoundingClientRect(), x = cv.getContext('2d'); x.lineWidth = 3.2; x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = '#111';
  const p = ev => [(ev.clientX - r.left) * cv.width / r.width, (ev.clientY - r.top) * cv.height / r.height]; SIG = { cv, x, p, last: p(e) }; x.beginPath(); x.arc(...SIG.last, 1.4, 0, 7); x.fillStyle = '#111'; x.fill(); cv.dataset.isi = '1'; });
document.addEventListener('pointermove', e => { if (!SIG) return; const q = SIG.p(e); SIG.x.beginPath(); SIG.x.moveTo(...SIG.last); SIG.x.lineTo(...q); SIG.x.stroke(); SIG.last = q; });
document.addEventListener('pointerup', () => { SIG = null; });
let ofrApi = async () => ({ id: 'demo-' + uid(), url: 'https://drive.google.com/' });   // cloud.js: fungsi "offering-pdf"
async function ofrPdf(c, manual) {
  try { const r = await ofrApi({ cid: c.id }); c.offer.pdf = { id: r.id, url: r.url, at: Date.now() }; save(); if (manual) { toast('PDF offering tersimpan di Drive HC'); rerender(); } }
  catch (e) { if (manual) toast('PDF gagal dibuat: ' + e.message); }
}
const sigAmbil = f => { const cv = f.querySelector('canvas.sigpad'); return cv && cv.dataset.isi ? cv.toDataURL('image/png') : ''; };
/* ---------- formulir interview & psikotest (diisi kandidat tanpa login) ---------- */
const PSI_LINK = { disc: 'http://bit.ly/DISC-Momiasi', mbti: 'http://bit.ly/MBTI-Momiasi' };
const FM_STATUS = ['Belum menikah', 'Menikah', 'Cerai hidup', 'Cerai mati'], FM_MOB = ['Kendaraan pribadi', 'Diantar keluarga', 'Transportasi umum', 'Lainnya'];
const usiaDari = t => { if (!t) return ''; const a = new Date(t), b = new Date(TODAY); let n = b.getFullYear() - a.getFullYear(); if (b.getMonth() < a.getMonth() || (b.getMonth() === a.getMonth() && b.getDate() < a.getDate())) n--; return n > 0 && n < 100 ? n : ''; };
const fmLink = c => fakeLink(`b/${c.id}`);
/* d: { nama, email, hp, jabatan, sudah } · key: id kandidat (demo) atau token (cloud) */
function vFormulirPage(d, key) {
  const head = `<div class="lw" style="width:130px">${LOGO()}</div><h1 style="margin-top:18px">Formulir Wawancara</h1><p class="muted" style="margin:4px 0 18px">${esc(d.jabatan || '')} · Momiasi Indonesia</p>`;
  if (d.sudah) return `<div class="cand"><div class="cand-in wide">${head}<div class="alert info">Terima kasih, ${esc(d.nama)}. Formulir dan hasil psikotest Anda sudah kami terima. Tim Talent Acquisition akan menghubungi Anda untuk jadwal berikutnya.</div></div></div>`;
  const inp = (n, l, o = {}) => `<div class="f${o.full ? ' full' : ''}"><label>${l}${o.req === false ? ' <span class="faint">(opsional)</span>' : ''}</label><input type="${o.type || 'text'}" name="${n}" value="${esc(o.v || '')}"${o.ph ? ` placeholder="${esc(o.ph)}"` : ''}${o.im ? ` inputmode="${o.im}"` : ''}></div>`;
  const pil = (n, l, arr) => `<div class="f"><label>${l}</label><select name="${n}">${opts([['', 'Pilih…'], ...arr.map(x => [x, x])])}</select></div>`;
  const yt = (n, l) => `<div class="f full"><label>${l}</label><div class="seg2">${['Ya', 'Tidak'].map(v => `<label><input type="radio" name="${n}" value="${v}"><span>${v}</span></label>`).join('')}</div></div>`;
  const tambah = l => `<button type="button" class="btn sm fmadd" onclick="const g=this.parentNode,r=g.querySelector('.fmrow[hidden]');if(r){r.hidden=false;r.querySelector('input').focus()}if(!g.querySelector('.fmrow[hidden]'))this.remove()">+ ${l}</button>`;
  const kerja = `<div>${[0, 1, 2].map(i => `<div class="fmrow"${i ? ' hidden' : ''}><div class="fmno">${i + 1}</div><div class="fgrid">${inp(`k${i}p`, 'Nama perusahaan')}${inp(`k${i}j`, 'Jabatan terakhir')}${inp(`k${i}l`, 'Lama bekerja', { ph: 'mis. 1 tahun 6 bulan' })}${inp(`k${i}g`, 'Gaji terakhir', { im: 'numeric', ph: 'mis. 5.000.000' })}${inp(`k${i}a`, 'Alasan keluar', { full: true })}</div></div>`).join('')}${tambah('Tambah pengalaman')}</div>`;
  const refs = `<div>${[0, 1, 2].map(i => `<div class="fmrow"${i ? ' hidden' : ''}><div class="fmno">${i + 1}</div><div class="fgrid">${inp(`r${i}n`, 'Nama atasan langsung')}${inp(`r${i}j`, 'Jabatan saat bekerja bersama Anda')}${inp(`r${i}p`, 'Nama perusahaan')}${inp(`r${i}h`, 'No. handphone', { im: 'tel' })}</div></div>`).join('')}${tambah('Tambah referensi')}</div>`;
  return `<div class="cand"><div class="cand-in wide">${head}
    <p style="margin:0 0 6px">Halo <b>${esc(d.nama)}</b>, mohon lengkapi formulir di bawah ini sebelum Interview User. Semua isian wajib, kecuali yang bertanda <span class="faint">(opsional)</span>.</p>
    <form data-form="formulir" data-k="${esc(key)}" class="form fmform" novalidate>
      <h2 class="fmh"><span>1</span>Identitas diri</h2>
      <div class="fgrid">${inp('nama', 'Nama lengkap', { v: d.nama, full: true })}${inp('tempatLahir', 'Tempat lahir')}${inp('tglLahir', 'Tanggal lahir', { type: 'date' })}${pil('status', 'Status', FM_STATUS)}${inp('agama', 'Agama')}
        <div class="f full"><label>Alamat lengkap (domisili)</label><textarea name="alamat" rows="2"></textarea></div>
        ${pil('mobilisasi', 'Mobilisasi ke kantor', FM_MOB)}${inp('mobilisasiLain', 'Jika lainnya, sebutkan', { req: false })}
        ${inp('wa', 'No. WhatsApp', { v: d.hp, im: 'tel' })}${inp('email', 'E-mail aktif', { v: d.email, type: 'email' })}${inp('ig', 'Instagram', { req: false, ph: '@username' })}${inp('linkedin', 'LinkedIn', { req: false, ph: 'linkedin.com/in/…' })}</div>
      <h2 class="fmh"><span>2</span>Riwayat pekerjaan / magang <em>opsional</em></h2><p class="muted fmhint">Mulai dari yang terakhir, maksimal 3. Kosongkan bila belum pernah bekerja.</p>${kerja}
      <h2 class="fmh"><span>3</span>Data referensi <em>opsional</em></h2><p class="muted fmhint">Atasan langsung yang bisa kami hubungi, maksimal 3.</p>${refs}
      <h2 class="fmh"><span>4</span>Lain-lain</h2>
      <div class="fgrid">${inp('ekspGaji', 'Ekspektasi gaji yang diharapkan', { im: 'numeric', ph: 'mis. 6.000.000', full: true })}${yt('kontrak', 'Apakah Anda bersedia bekerja dalam sistem kontrak?')}${yt('probation', 'Apakah Anda bersedia menjalani masa probation 1–3 bulan?')}${inp('tglGabung', 'Jika diterima, kapan Anda bersedia bergabung?', { type: 'date', full: true })}</div>
      <h2 class="fmh"><span>5</span>Psikotest</h2>
      <ol class="fmsteps"><li>Kerjakan psikotest <b>DISC</b>: <a href="${PSI_LINK.disc}" target="_blank" rel="noopener">${PSI_LINK.disc.replace('http://', '')}</a></li><li>Kerjakan psikotest <b>MBTI</b>: <a href="${PSI_LINK.mbti}" target="_blank" rel="noopener">${PSI_LINK.mbti.replace('http://', '')}</a></li><li>Screenshot halaman hasil masing-masing, lalu unggah di bawah ini beserta hasilnya.</li></ol>
      <div class="fgrid">${inp('disc', 'Hasil DISC', { ph: 'mis. D, I, S, C atau DI' })}<div class="f"><label>Tipe MBTI</label><select name="mbti">${opts([['', 'Pilih…'], ...MBTI.map(m => [m, m])])}</select></div>
        <div class="f"><label>Screenshot hasil DISC</label><input type="file" name="ssDisc" accept="image/*,.pdf" data-noup="1"></div><div class="f"><label>Screenshot hasil MBTI</label><input type="file" name="ssMbti" accept="image/*,.pdf" data-noup="1"></div></div>
      <h2 class="fmh"><span>6</span>Pernyataan</h2>
      <label class="fmok"><input type="checkbox" name="setuju" value="1"><span>Demikian data ini saya isi sesuai dengan keadaan sebenarnya. Jika di kemudian hari ternyata data yang saya berikan tidak sesuai, saya bersedia diambil tindakan sesuai dengan peraturan yang berlaku.</span></label>
      <div class="fgrid">${inp('kota', 'Kota tempat Anda mengisi', { ph: 'mis. Bandung' })}<div class="f"><label>Tanggal</label><input type="text" value="${fd(TODAY)}" disabled></div></div>
      <div id="fmErr"></div>
      <button class="btn primary" style="height:44px;width:100%;margin-top:8px">Kirim formulir</button>
    </form></div></div>`;
}
function fmAmbil(fd) {
  const g = n => (fd.get(n) || '').trim(), isi = { nama: g('nama'), tempatLahir: g('tempatLahir'), tglLahir: g('tglLahir'), status: g('status'), agama: g('agama'), alamat: g('alamat'), mobilisasi: g('mobilisasi'), mobilisasiLain: g('mobilisasiLain'), wa: g('wa'), email: g('email'), ig: g('ig'), linkedin: g('linkedin'),
    kerja: [0, 1, 2].map(i => ({ perusahaan: g(`k${i}p`), jabatan: g(`k${i}j`), lama: g(`k${i}l`), gaji: g(`k${i}g`), alasan: g(`k${i}a`) })).filter(x => Object.values(x).some(Boolean)),
    ref: [0, 1, 2].map(i => ({ nama: g(`r${i}n`), jabatan: g(`r${i}j`), perusahaan: g(`r${i}p`), hp: g(`r${i}h`) })).filter(x => Object.values(x).some(Boolean)),
    ekspGaji: g('ekspGaji'), kontrak: g('kontrak'), probation: g('probation'), tglGabung: g('tglGabung'), kota: g('kota'), setuju: !!fd.get('setuju'), tglIsi: TODAY };
  const psiko = { disc: g('disc').toUpperCase(), mbti: g('mbti') };
  const ss = ['ssDisc', 'ssMbti'].map(n => fd.get(n)).filter(f => f && f.name);
  const L = { nama: 'nama lengkap', tempatLahir: 'tempat lahir', tglLahir: 'tanggal lahir', status: 'status', agama: 'agama', alamat: 'alamat', mobilisasi: 'mobilisasi ke kantor', wa: 'no. WhatsApp', email: 'e-mail', ekspGaji: 'ekspektasi gaji', kontrak: 'kesediaan kontrak', probation: 'kesediaan probation', tglGabung: 'tanggal bergabung', kota: 'kota' };
  const kurang = Object.keys(L).filter(k => !isi[k]).map(k => L[k]);
  if (isi.mobilisasi === 'Lainnya' && !isi.mobilisasiLain) kurang.push('mobilisasi lainnya');
  if (!psiko.disc) kurang.push('hasil DISC'); if (!psiko.mbti) kurang.push('tipe MBTI');
  if (!fd.get('ssDisc') || !fd.get('ssDisc').name) kurang.push('screenshot DISC'); if (!fd.get('ssMbti') || !fd.get('ssMbti').name) kurang.push('screenshot MBTI');
  let err = kurang.length ? `Mohon lengkapi: ${kurang.join(', ')}.` : !isi.setuju ? 'Centang pernyataan di bagian 6 terlebih dahulu.' : '';
  if (!err && ss.some(f => f.size > 5 * 1024 * 1024)) err = 'Ukuran screenshot maksimal 5 MB per file.';
  return { isi, psiko, ss, err };
}
function fmGagal(f, err) { const b = f.querySelector('#fmErr'); b.innerHTML = `<div class="alert">${esc(err)}</div>`; b.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
function vFormulir(cid) { const c = CD(cid); if (!c) return notFound(); const f = FP(c.fpkId);
  return vFormulirPage({ nama: c.nama, email: c.email, hp: c.hp, jabatan: f.jabatan, sudah: (c.dok && c.dok.formulir && c.dok.formulir.oleh) === 'kandidat' }, c.id).replace('<div class="cand-in wide">', `<div class="cand-in wide"><div class="demo-note">Tampilan kandidat (simulasi). <a href="#/kandidat/${c.id}">Kembali ke HCS</a></div>`); }
/* isi formulir untuk HC & interviewer */
function fmIsiHtml(fm) {
  const x = fm.isi || {}, kv2 = (l, v) => `<dt>${l}</dt><dd>${v ? esc(v) : '<span class="faint">–</span>'}</dd>`;
  const tb = (hd, rows) => rows.length ? `<div class="tw"><table class="t"><thead><tr>${hd.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(v => `<td>${v ? esc(v) : '<span class="faint">–</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '<p class="muted" style="margin:0 0 8px">Tidak diisi.</p>';
  return `<div class="dokh" style="margin-top:0">Identitas diri</div><dl class="d">${kv2('Nama lengkap', x.nama)}${kv2('Tempat, tanggal lahir', [x.tempatLahir, x.tglLahir && fdy(x.tglLahir)].filter(Boolean).join(', '))}${kv2('Usia', usiaDari(x.tglLahir) ? usiaDari(x.tglLahir) + ' tahun' : '')}${kv2('Status', x.status)}${kv2('Agama', x.agama)}${kv2('Alamat domisili', x.alamat)}${kv2('Mobilisasi ke kantor', x.mobilisasi === 'Lainnya' ? x.mobilisasiLain : x.mobilisasi)}${kv2('No. WhatsApp', x.wa)}${kv2('E-mail', x.email)}${kv2('Instagram', x.ig)}${kv2('LinkedIn', x.linkedin)}</dl>
    <div class="dokh">Riwayat pekerjaan / magang</div>${tb(['Perusahaan', 'Jabatan', 'Lama', 'Gaji terakhir', 'Alasan keluar'], (x.kerja || []).map(k => [k.perusahaan, k.jabatan, k.lama, k.gaji, k.alasan]))}
    <div class="dokh">Data referensi</div>${tb(['Nama atasan', 'Jabatan', 'Perusahaan', 'No. HP'], (x.ref || []).map(r => [r.nama, r.jabatan, r.perusahaan, r.hp]))}
    <div class="dokh">Lain-lain</div><dl class="d">${kv2('Ekspektasi gaji', x.ekspGaji)}${kv2('Bersedia sistem kontrak', x.kontrak)}${kv2('Bersedia probation 1–3 bulan', x.probation)}${kv2('Bersedia bergabung', x.tglGabung && fdy(x.tglGabung))}</dl>
    <p class="muted" style="font-size:12.5px;margin:10px 0 0">${x.setuju ? '☑ Kandidat menyatakan data sesuai keadaan sebenarnya' : ''} · ${esc(x.kota || '')}, ${fd(x.tglIsi || TODAY)} · dikirim ${fdt(fm.at)}</p>`;
}
/* ---------- rangkuman kandidat → Google Docs (lewat Apps Script HC) ---------- */
let rkApi = async b => ({ id: b.id || 'doc' + uid(), url: '' });   // demo; cloud.js memanggil fungsi "rangkuman"
function rkData(c) {
  const f = FP(c.fpkId), d = c.dok || {}, fm = d.formulir, ps = d.psiko, x = (fm && fm.isi) || {}, iHR = lastInv(c, 'hr');
  const t = (teks, o) => ({ teks: String(teks == null ? '' : teks), ...(o || {}) }), sv = v => v == null || v === '' ? '–' : String(v);
  const tab = rows => ({ tabel: rows.map(r => r.map(sv)) }), cat = v => v && v !== '-' ? v : '';
  const B = [{ judul: 'Ringkasan', isi: [tab([['Tahap', 'Hasil'],
    ['Interview HR', c.hr ? `${f1(hrAvg(c.hr))} / 10 · rekomendasi ${c.hr.rek}` : 'Belum dinilai'],
    ...(c.tes ? [['Tes skill', `Nilai ${c.tes.nilai}${c.tes.catatan ? ' · ' + c.tes.catatan : ''}`]] : []),
    ['Psikotest', ps ? [ps.disc && 'DISC ' + ps.disc, ps.mbti && 'MBTI ' + ps.mbti].filter(Boolean).join(' · ') || 'Screenshot terlampir' : 'Belum ada'],
    ['Interview user', c.uif ? `${f1(avg(c.uif.s))} / 10 · lanjut: ${c.uif.lanjut}` : 'Belum dinilai']])] }];
  if (c.hr) B.push({ judul: 'Penilaian Interview HR', isi: [t(`${iHR ? hariTgl(iHR.tgl) + ' · ' : ''}Interviewer: ${user(c.hr.by).nama}`),
    tab([['Aspek', 'Nilai', 'Catatan'], ...F_HR.map((a, i) => [a, c.hr.s[i], cat((c.hr.c || [])[i])])]),
    t(`Rata-rata: ${f1(hrAvg(c.hr))} / 10`, { tebal: 1 }), t(`Rekomendasi: ${c.hr.rek}`), t(`Alasan: ${c.hr.alasan || '–'}`),
    ...(c.hr.notulensi ? [t('Notulensi interview', { sub: 1 }), t(c.hr.notulensi)] : [])] });
  if (fm && fm.isi) B.push({ judul: 'Formulir interview', isi: [
    t('Identitas diri', { sub: 1 }), tab([['Nama lengkap', x.nama], ['Tempat, tanggal lahir', [x.tempatLahir, x.tglLahir && fdy(x.tglLahir)].filter(Boolean).join(', ')], ['Usia', usiaDari(x.tglLahir) ? usiaDari(x.tglLahir) + ' tahun' : ''], ['Status', x.status], ['Agama', x.agama], ['Alamat domisili', x.alamat], ['Mobilisasi ke kantor', x.mobilisasi === 'Lainnya' ? x.mobilisasiLain : x.mobilisasi], ['No. WhatsApp', x.wa], ['E-mail', x.email], ['Instagram', x.ig], ['LinkedIn', x.linkedin]]),
    t('Riwayat pekerjaan / magang', { sub: 1 }), (x.kerja || []).length ? tab([['Perusahaan', 'Jabatan', 'Lama', 'Gaji terakhir', 'Alasan keluar'], ...x.kerja.map(k => [k.perusahaan, k.jabatan, k.lama, k.gaji, k.alasan])]) : t('Tidak diisi.'),
    t('Data referensi', { sub: 1 }), (x.ref || []).length ? tab([['Nama atasan', 'Jabatan', 'Perusahaan', 'No. HP'], ...x.ref.map(r => [r.nama, r.jabatan, r.perusahaan, r.hp])]) : t('Tidak diisi.'),
    t('Lain-lain', { sub: 1 }), tab([['Ekspektasi gaji', x.ekspGaji], ['Bersedia sistem kontrak', x.kontrak], ['Bersedia probation 1–3 bulan', x.probation], ['Bersedia bergabung', x.tglGabung && fdy(x.tglGabung)]]),
    t(`${x.setuju ? 'Kandidat menyatakan data sesuai keadaan sebenarnya. ' : ''}${x.kota || ''}${x.kota ? ', ' : ''}${fd(x.tglIsi || TODAY)}`)] });
  else if (fm) B.push({ judul: 'Formulir interview', isi: [t(`Dicatat HC${fm.link ? ' · ' + fm.link : ''}${fm.file ? ' · file: ' + fm.file.file : ''}`)] });
  if (ps) B.push({ judul: 'Psikotest', isi: [tab([['DISC', ps.disc], ['MBTI', ps.mbti]]), ...(ps.files || []).filter(z => z.path && /\.(png|jpe?g|webp|gif)$/i.test(z.file)).map(z => ({ gambar: z.path, teks: z.file }))] });
  if (c.tes) B.push({ judul: 'Tes skill', isi: [t(`Nilai: ${c.tes.nilai}`, { tebal: 1 }), ...(c.tes.catatan ? [t(c.tes.catatan)] : [])] });
  if (c.uif) B.push({ judul: 'Interview user', isi: [t(`${c.uif.tgl ? hariTgl(c.uif.tgl) + ' · ' : ''}Interviewer: ${user(c.uif.by).nama}`),
    tab([['Aspek', 'Nilai', 'Catatan'], ...F_UIF.map((a, i) => [a.t, c.uif.s[i], cat((c.uif.c || [])[i])])]),
    t(`Rata-rata: ${f1(avg(c.uif.s))} / 10`, { tebal: 1 }), t(`Diproses ke tahap selanjutnya: ${c.uif.lanjut}`), t(`Alasan: ${c.uif.alasan || '–'}`)] });
  return { cid: c.id, id: (c.rangkuman && c.rangkuman.id) || '', judul: `Rangkuman Kandidat – ${c.nama} – ${f.jabatan}`, sub: `${f.jabatan} · ${f.dept} · Momiasi Indonesia · diperbarui ${fd(TODAY)} oleh ${me().nama}`, bagian: B };
}
function vOffer(cid) {
  const c = CD(cid);
  if (!c || !c.offer) return notFound();
  const o = c.offer;
  return `<div class="cand"><div class="cand-in wide"><div class="demo-note">Tampilan kandidat (simulasi). <a href="#/kandidat/${c.id}">Kembali ke HCS</a></div>
    ${offerLetter(c)}
    ${o.resp === 'menunggu' && !(window.__HCS_CLOUD__ && S.loggedIn) ? `<form data-form="offer-resp" data-c="${c.id}" class="ofrm"><p style="margin:0 0 6px"><b>Sudah setuju dengan penawaran ini?</b></p><p class="muted" style="margin:0 0 12px">Silakan pelajari terlebih dahulu. Jika ada pertanyaan, hubungi HCGA melalui ${esc(ofrNilai(c).k.email)} atau WhatsApp ${esc(ofrNilai(c).k.wa)}. Bila sudah setuju, tanda tangani di bawah${o.batas ? `, paling lambat <b>${fdl(o.batas)}</b>` : ''}.</p>${sigPad()}<div id="formErr"></div><div class="btns" style="justify-content:flex-end;margin-top:14px"><button class="btn primary">Setuju & tanda tangani</button></div></form>`
      : o.resp === 'menunggu' ? '' : `<div class="alert ${o.resp === 'terima' ? 'info' : 'warn'}" style="margin-top:18px">${o.resp === 'terima' ? 'Terima kasih, Anda telah menyetujui dan menandatangani penawaran ini. Tim HCGA akan menghubungi Anda untuk proses onboarding.' : 'Penawaran ini sudah tidak berlaku.'}</div>`}
    <div class="btns ptool" style="justify-content:flex-end;margin-top:12px"><button type="button" class="btn" data-act="ofr-cetak">${ic('down')} Unduh PDF</button></div>
  </div></div>`;
}

/* ---------- scoring forms ---------- */
const HR_OPS = F_HR.findIndex(x => /Kepemimpinan/.test(x));   // aspek Interview HR yang boleh dikosongkan
const hrAvg = h => avg(h.s.filter(v => v != null));
function scaleBlock(prefix, items, withComment, rule) {
  return items.map((it, i) => `<div class="sq"><div class="sqt"><span class="qn">${i + 1}</span><span><b>${esc(typeof it === 'string' ? it : it.t)}</b>${it.d ? `<span class="sqd">${esc(it.d)}</span>` : ''}</span></div>${scaleInput(prefix + i, 10)}${withComment ? `<div class="f" style="margin:8px 0 0 34px"><input type="text" name="${prefix}c${i}" placeholder="${rule}"></div>` : ''}</div>`).join('');
}
const SCALE_HINT = '<div class="scalehint"><span>1–2 sangat kurang · 3–4 kurang · 5–6 cukup</span><span>7–8 baik · 9–10 sangat baik</span></div>';
function vHrScore(cid) {
  if (!isHCGA()) return noAccess();
  const c = CD(cid), f = c && FP(c.fpkId), i = c && lastInv(c, 'hr');
  if (!c) return notFound();
  return `<a class="back" href="#/kandidat/${c.id}">${ic('left')} ${esc(c.nama)}</a>
  <div class="page-head"><div><div class="eyebrow">Formulir Penilaian</div><h1>Wawancara HR</h1><p class="muted">${esc(c.nama)} · ${esc(f.jabatan)}${i ? ' · ' + fd(i.tgl) : ''}</p></div></div>
  <form class="card" data-form="hrscore" data-id="${c.id}" style="max-width:860px"><div class="card-b form">
    <div class="f"><label>Notulensi interview</label><textarea name="notulensi" rows="8" placeholder="Catat jawaban dan poin penting kandidat selama interview…"></textarea></div>
    <div class="dokh">Aspek penilaian</div>${SCALE_HINT}
    ${scaleBlock('h', F_HR.map((t, i) => i === HR_OPS ? { t, d: 'Opsional · isi bila relevan dengan posisi' } : t), true, 'Catatan (opsional)')}
    <div class="f"><span class="lb">Apakah kandidat akan diproses ke tahap selanjutnya?</span><div class="seg2">${['Ya', 'Tidak', 'Dipertimbangkan'].map((x, k) => `<label><input type="radio" name="rek" value="${x}" ${k ? '' : 'checked'}><span>${x}</span></label>`).join('')}</div></div>
    <div class="f"><label>Alasan keputusan</label><textarea name="alasan"></textarea></div>
    <div id="formErr"></div><div class="form-foot"><a class="btn" href="#/kandidat/${c.id}">Batal</a><button class="btn primary">Simpan penilaian</button></div></div></form>`;
}
function vUif(cid, q) {
  const c = CD(cid);
  if (!c) return notFound();
  const f = FP(c.fpkId), i = lastInv(c, 'user'), m = me();
  if (!(isHCGA() || (i && i.iv.includes(m.id)))) return noAccess();
  const ed = isiEditMode('uif', c, q);
  if (!c.uif && c.uifHapus && !isHCGA()) return `<a class="back" href="#/lnd-tugas">${ic('left')} Tugas saya</a><div class="alert info">Feedback untuk ${esc(c.nama)} sudah dihapus.</div>`;
  if (c.uif && !ed) return `<a class="back" href="#/kandidat/${c.id}">${ic('left')} ${esc(c.nama)}</a>
  <div class="page-head"><div><div class="eyebrow">Umpan Balik Wawancara User · Momiasi Indonesia</div><h1>${esc(c.nama)}</h1><p class="muted">Diisi ${esc(user(c.uif.by).nama)} · ${fdt(c.uif.at)}</p></div></div>
  ${isiBar('uif', c, c.uif.at)}${card('Hasil penilaian', scoreTable(F_UIF.map(x => x.t), c.uif.s, c.uif.c) + `<div class="card-b">${kv('Diproses ke tahap selanjutnya', esc(c.uif.lanjut))}<p style="margin:10px 0 0">${esc(c.uif.alasan)}</p></div>`)}`;
  return `<a class="back" href="#/kandidat/${c.id}">${ic('left')} ${esc(c.nama)}</a>
  <div class="page-head"><div><div class="eyebrow">Umpan Balik Wawancara User · Momiasi Indonesia</div><h1>${esc(c.nama)}</h1><p class="muted">Hasil penilaian user terhadap kandidat, dipakai sebagai bahan keputusan rekrutmen oleh User & HCGA.</p></div></div>
  ${dokCard(c, false)}
  <div class="cols-main"><form class="card" data-form="uif" data-id="${c.id}"${ed ? isiAttr(ISI.uif.nilai(c)) : ''}><div class="card-b form">
    <dl class="d"><dt>Kandidat yang dinilai</dt><dd>${esc(c.nama)}</dd><dt>Nama user yang menilai</dt><dd>${esc(m.nama)}</dd><dt>Posisi</dt><dd>${esc(f.jabatan)}</dd><dt>Tanggal interview user</dt><dd>${i ? fd(i.tgl) : '–'}</dd></dl>
    ${SCALE_HINT}
    ${scaleBlock('u', F_UIF, true, 'Nilai 1–7: tulis catatan. Nilai 8–10: isi "-"')}
    <div class="f"><span class="lb">Apakah kandidat akan diproses ke tahap selanjutnya?</span><div class="seg2">${['Ya', 'Tidak', 'Dipertimbangkan'].map((x, k) => `<label><input type="radio" name="lanjut" value="${x}" ${k ? '' : 'checked'}><span>${x}</span></label>`).join('')}</div></div>
    <div class="f"><label>Alasan keputusan</label><textarea name="alasan"></textarea></div>
    ${isiFoot(ed ? '#/uif/' + c.id : '#/lnd-tugas', 'Kirim feedback', ed)}</div></form>
    <aside class="card sum"><div class="card-h"><h2>Panduan dari FPK</h2></div><div class="card-b"><b style="font-size:13px">Pertanyaan interview</b>${listHtml(f.pertanyaan)}<b style="font-size:13px;display:block;margin-top:10px">Target objective</b>${listHtml(f.target)}</div></aside></div>`;
}

/* ======================= JADWAL ======================= */
function vTaJadwal() {
  if (!isHCGA()) return noAccess();
  const all = S.cands.flatMap(c => c.invites.map(i => ({ c, i }))).filter(x => x.i.status !== 'diganti' && x.i.tgl >= addDays(TODAY, -7)).sort((a, b) => (a.i.tgl + a.i.jam).localeCompare(b.i.tgl + b.i.jam));
  const up = all.filter(x => x.i.tgl >= TODAY), past = all.filter(x => x.i.tgl < TODAY).reverse();
  const byDay = {}; up.forEach(x => (byDay[x.i.tgl] = byDay[x.i.tgl] || []).push(x));
  const fb = x => x.i.jenis === 'hr' ? (x.c.hr ? '<span class="pill teal">Penilaian HR terisi</span>' : '<span class="pill amber">Penilaian HR belum</span>') : (x.c.uif ? '<span class="pill teal">Feedback user terisi</span>' : '<span class="pill amber">Feedback user belum</span>');
  const rowH = (x, showFb) => row({ href: `#/kandidat/${x.c.id}`, tag: x.i.jenis === 'hr' ? 'HR' : 'User', title: `${jam(x.i.jam)} · ${esc(x.c.nama)}`, sub: `${esc(FP(x.c.fpkId).jabatan)} · ${x.i.meet ? 'Google Meet' : x.i.mode} · ${x.i.iv.map(v => esc(user(v).nama)).join(', ')}`, right: showFb ? fb(x) : invPill(x.i.status) });
  return `<div class="page-head"><div><div class="eyebrow">Akuisisi Talenta</div><h1>Jadwal Wawancara</h1><p class="muted">Interview HR & user beserta konfirmasi kandidat. Interview online otomatis dapat link Google Meet dan masuk Google Calendar interviewer.</p></div></div>
  ${fbar('jadwal', { ph: 'Cari kandidat, posisi, interviewer…' })}
  ${Object.keys(byDay).length ? Object.keys(byDay).map(dd => card(relDay(dd) + (dd === TODAY || dd === addDays(TODAY, 1) ? ' · ' + fds(dd) : ''), `<div class="list">${byDay[dd].map(x => rowH(x)).join('')}</div>`)).join('') : card('Mendatang', empty('Belum ada jadwal interview.'))}
  ${card('7 hari terakhir', past.length ? `<div class="list">${past.map(x => rowH(x, true)).join('')}</div>` : empty('Tidak ada.'), '', 'status penilaian interviewer')}`;
}

/* ======================= PROBATION & KONTRAK ======================= */
function vTaKontrak(q) {
  if (!isHCGA()) return noAccess();
  const tab = q.tab || 'aksi';
  const emps = S.users.filter(u => ['Probation', 'PKWT'].includes(KT(u).statusKontrak) && !sudahKeluar(u));
  const soon = emps.filter(u => { const e = contractEnd(u); return e && daysBetween(TODAY, e) <= 30 && daysBetween(TODAY, e) >= -7; }).sort((a, b) => contractEnd(a).localeCompare(contractEnd(b)));
  let body = '';
  const rvJenis = u => reviewFor(u)?.jenis || jenisAkhir(u) || 'pkwt';
  const akRow = u => { const r = reviewFor(u), e = contractEnd(u), n = daysBetween(TODAY, e); return `<tr class="click" data-href="#/review/${u.id}"><td style="width:210px"><b>${esc(u.nama)}</b><span class="s">${esc(u.jabatan)} · ${KT(u).statusKontrak}${probDalamPkwt(u) ? " · masa probation" : ""}</span></td><td class="num" style="width:120px">${fds(e)}<span class="s" style="color:var(--${n <= 7 ? 'red' : 'amber'})">${n < 0 ? 'lewat ' + -n + ' hari' : n + ' hari lagi'}</span></td><td>${stepLine(rvSteps(r || { jenis: rvJenis(u), reminders: [] }))}</td><td class="r" style="width:${isSuper() ? 210 : 110}px;white-space:nowrap">${isSuper() ? `<button class="btn sm ghost" data-act="rv-close" data-u="${u.id}">Tutup tanpa PR</button> ` : ''}<a class="btn sm" href="#/review/${u.id}">Kelola</a></td></tr>`; };
  const akTabel = (list, kosong) => list.length ? `<div class="tw"><table class="t lines"><thead><tr><th>Karyawan</th><th>Berakhir</th><th>Line proses</th><th></th></tr></thead><tbody>${list.map(akRow).join('')}</tbody></table></div>` : `<div class="card-b muted" style="font-size:13px">${kosong}</div>`;
  const sProb = soon.filter(u => rvJenis(u) === 'probation'), sPkwt = soon.filter(u => rvJenis(u) !== 'probation');
  if (tab === 'aksi') body = soon.length ? fbar('kaksi', { status: false, ph: 'Cari karyawan…' })
    + card('Masa percobaan (probation)', akTabel(sProb, 'Tidak ada probation yang berakhir dalam 30 hari.'), '', `${sProb.length} orang · Probation review`)
    + card('Kontrak PKWT', akTabel(sPkwt, 'Tidak ada kontrak PKWT yang berakhir dalam 30 hari.'), '', `${sPkwt.length} orang · Contract review`)
    : card('Akan berakhir', empty('Tidak ada probation atau kontrak yang berakhir dalam 30 hari.'));
  if (tab === 'data') body = fbar('kontrak', { status: false, dept: true, ph: 'Cari karyawan…' }) + `<section class="card"><div class="tw"><table class="t"><thead><tr><th>Karyawan</th><th class="hide-sm">Company</th><th>Status</th><th class="hide-sm">Mulai</th><th>Berakhir</th><th></th></tr></thead><tbody>${S.users.filter(u => u.akun !== 'nonaktif').map(u => { const e = contractEnd(u); return `<tr><td>${userCell(u.id)}</td><td class="hide-sm">${esc(u.company || 'Momiasi Indonesia')}</td><td>${KT(u).statusKontrak || '–'}</td><td class="hide-sm num">${fdy(KT(u).kontrakMulai || KT(u).join)}</td><td class="num">${e ? fds(e) + ` <span class="s">${daysBetween(TODAY, e)} hari lagi</span>` : '<span class="faint">–</span>'}</td><td class="r"><button class="btn sm" data-act="kontrak-edit" data-id="${u.id}">Ubah</button></td></tr>`; }).join('')}</tbody></table></div></section>`;
  if (tab === 'selesai') { const done = S.reviews.filter(r => r.status === 'selesai'); body = card('Review selesai', done.length ? `<div class="list">${done.map(r => row({ href: r.tanpaPR ? `#/review/${r.userId}` : `#/pr/${r.id}`, title: `${esc(user(r.userId).nama)} · ${r.jenis === 'probation' ? 'Probation' : 'PKWT'}`, sub: `Berakhir ${fd(r.akhir)} · ${r.keputusan ? esc(r.keputusan.hasil) : ''}`, right: r.tanpaPR ? '<span class="pill gray">Tanpa PR</span>' : '<span class="btn sm">Performance review</span>' })).join('')}</div>` : empty('Belum ada.')); }
  return `<div class="page-head"><div><div class="eyebrow">Akuisisi Talenta</div><h1>Masa Percobaan & Kontrak</h1><p class="muted">Pengingat H-30 · form evaluasi · agenda final via Google Calendar · hasil final · keputusan perusahaan · report performance review.</p></div></div>
  <div class="tabs">${[['aksi', `Akan Berakhir (${soon.length})`], ['data', 'Data Kontrak'], ['selesai', 'Selesai']].map(([k, l]) => `<a href="#/ta-kontrak?tab=${k}" class="${tab === k ? 'on' : ''}">${l}</a>`).join('')}</div>${body}`;
}
function vReview(uidv) {
  const u = user(uidv);
  if (!u.id) return notFound();
  if (!(isHCGA() || u.atasan === me().id)) return noAccess();
  const r = reviewFor(u) || S.reviews.filter(x => x.userId === u.id).slice(-1)[0];
  const e = contractEnd(u), jn = jenisAkhir(u) || 'pkwt';
  const rr = r || { jenis: jn, reminders: [], log: [] };
  const hc = isHCGA();
  const sa = isSuper() && r && r.status === 'berjalan', ub = `data-u="${u.id}"`;
  const step = (title, key, done, body, act) => { const sk = !done && rvSk(r, key), x = sk && r.skip[key];
    const adm = !sa ? '' : done ? (['pfb', 'ecr', 'agenda', 'perf'].includes(key) ? `<button class="btn sm ghost" data-act="rv-reopen" data-k="${key}" ${ub}>Buka ulang</button>` : '') : sk ? `<button class="btn sm ghost" data-act="rv-unskip" data-k="${key}" ${ub}>Batalkan lewati</button>` : key !== 'keputusan' ? `<button class="btn sm ghost" data-act="rv-skip" data-k="${key}" ${ub}>Lewati</button>` : '';
    if (sk) { body = `<span class="pill gray">Dilewati</span> oleh ${esc(user(x.by).nama)} · ${fdt(x.at)}${x.alasan ? ' · ' + esc(x.alasan) : ''}`; act = ''; }
    return `<div class="rstep ${done ? 'done' : sk ? 'skip' : ''}"><div class="rs-h"><span class="rs-dot"></span><b>${title}</b>${act || adm ? `<span class="rs-act">${adm}${act || ''}</span>` : ''}</div>${body ? `<div class="rs-b">${body}</div>` : ''}</div>`; };
  let noUrut = 0; const no = () => `${++noUrut}.`;
  const formLink = (ok, href, label) => ok ? `<a class="link" href="${href}">${label}</a>` : '';
  return `<a class="back" href="#/ta-kontrak">${ic('left')} Probation & kontrak</a>
  <div class="page-head"><div><div class="eyebrow">${jn === 'probation' ? 'Akhir masa probation' : 'Akhir kontrak PKWT'}</div><h1>${esc(u.nama)}</h1><p class="muted">${esc(u.jabatan)} · ${esc(u.dept)} · atasan ${esc(user(u.atasan).nama)} · berakhir ${e ? fd(e) : '–'}</p></div><div style="display:flex;gap:8px;flex-wrap:wrap">${isSuper() && (!r || r.status === 'berjalan') ? `<button class="btn" data-act="kontrak-edit" data-id="${u.id}">Ubah kontrak</button><button class="btn" data-act="rv-close" ${ub}>Tutup tanpa PR</button>` : ''}${r && r.status === 'selesai' && !r.tanpaPR ? `<a class="btn primary" href="#/pr/${r.id}">${ic('file')} Performance review</a>` : ''}</div></div>
  ${stepLine(rvSteps(rr))}<div style="height:16px"></div>
  <section class="card"><div class="card-b rsteps">
    ${step(`${no()} Kirim pengingat ke atasan & karyawan`, 'rem', rr.reminders.length, rr.reminders.length ? `Terkirim ${rr.reminders.map(x => fdt(x.at)).join(', ')}` : 'Pengingat dikirim lewat WhatsApp atau email.', hc ? `<button class="btn sm ${rr.reminders.length ? '' : 'primary'}" data-act="rv-remind" data-u="${u.id}">${rr.reminders.length ? 'Kirim ulang' : 'Kirim pengingat'}</button>` : '')}
    ${jn === 'probation' && r && r.pfb ? step(`${no()} Probation feedback (atasan)`, 'pfb', true, `Rata-rata <b>${f1(avg(r.pfb.s))}</b> / 10 · rekomendasi ${esc(r.pfb.keputusan)} · ${formLink(true, `#/pfb/${r.id}`, 'lihat')}`) : ''}
    ${step(`${no()} ${jn === 'probation' ? 'Employment Probation Review' : 'Employment Contract Review'} (karyawan)`, 'ecr', r && r.ecr, r && r.ecr ? `Rencana: <b>${esc(r.ecr.plan)}</b> · kepuasan rata-rata ${f1(avg(r.ecr.s))} / 10 · ${formLink(true, `#/ecr/${r.id}`, 'lihat')}` : 'Terbuka untuk karyawan setelah pengingat dikirim.')}
    ${(() => { const s3 = hc && r ? a360Review(r) : null, h3 = s3 && a360Hasil(s3);
      return step(`${no()} Assessment 360° (Lead, Colleagues, Superior)`, 'a360', h3 && h3.selesai, !hc ? 'Dikelola Admin GA. Hasilnya anonim dan masuk ke dokumen Performance Review.' : h3 ? `${h3.n} dari ${h3.tot} penilai mengisi · batas ${fd(s3.batas)}${h3.avg != null ? ` · rata-rata <b>${f1(h3.avg)}</b> / 10 (${a360Singkat(h3)})` : ''} · <a class="link" href="#/asm360/${s3.id}">lihat laporan</a>` : 'Admin GA mengirim form ke atasan (Lead), rekan (Colleagues) & bawahan (Superior). Hasil anonim otomatis masuk ke sini.', hc && !s3 ? `<a class="btn sm ${r && (r.ecr || r.pfb) ? 'primary' : ''}" href="#/asm360/baru?u=${u.id}">Kirim 360°</a>` : ''); })()}
    ${step(`${no()} Agenda final ` + (jn === 'probation' ? 'probation' : 'PKWT') + ' (presentasi)', 'agenda', r && r.agenda, r && r.agenda ? `${hariTgl(r.agenda.tgl)}, ${jam(r.agenda.jam)} · ${r.agenda.mode === 'Online' ? 'Google Meet' : esc(r.agenda.lokasi)} · Google Calendar: ${esc(u.nama)}, ${esc(user(u.atasan).nama)}${hc || u.atasan === me().id ? ' · <a href="' + gcalLink('Final ' + (jn === 'probation' ? 'Probation' : 'PKWT') + ' – ' + u.nama, r.agenda.tgl, r.agenda.jam, 60, r.agenda.mode === 'Online' ? 'Google Meet' : r.agenda.lokasi, [u.email, user(u.atasan).email]) + '" target="_blank" rel="noopener">buka di Google Calendar</a>' : ''}` : `Dijadwalkan ${esc(user(u.atasan).nama)} (atasan) setelah pengingat dikirim.`, u.atasan === me().id && r && r.status === 'berjalan' && (rr.reminders.length || rvSk(r, 'rem')) ? `<button class="btn sm ${!r.agenda ? 'primary' : ''}" data-act="rv-agenda" data-u="${u.id}">${r && r.agenda ? 'Ubah jadwal' : 'Jadwalkan'}</button>` : '')}
    ${step(`${no()} Performance review / hasil final (atasan)`, 'perf', r && r.perf, r && r.perf ? `<b>${esc(r.perf.rek)}</b> · ${esc(r.perf.catatan)} · ${formLink(true, `#/perf/${r.id}`, 'lihat')}` : `Diisi ${esc(user(u.atasan).nama)} setelah presentasi.`, u.atasan === me().id && r && r.status === 'berjalan' && perfSiap(r) && !r.perf ? `<a class="btn sm primary" href="#/perf/${r.id}">Isi hasil final</a>` : '')}
    ${step(`${no()} Hasil perusahaan`, 'keputusan', r && r.keputusan, r && r.keputusan ? `${r.tanpaPR ? '<span class="pill gray">Tanpa PR</span> ' : ''}<b>${esc(r.keputusan.hasil)}</b>${kepPeriode(r.keputusan)}${r.keputusan.catatan ? ' · ' + esc(r.keputusan.catatan) : ''}` : 'Mengubah data kontrak karyawan & menutup review.', isSuper() && r && r.status === 'selesai' && r === S.reviews.filter(x => x.userId === u.id).slice(-1)[0] ? `<button class="btn sm ghost" data-act="rv-reopen" data-k="keputusan" ${ub}>Buka ulang</button>` :  hc && r && (r.perf || rvSk(r, 'perf')) && !r.keputusan ? `<button class="btn sm primary" data-act="rv-decide" data-u="${u.id}">Tetapkan keputusan</button>` : '')}
  </div></section>
  ${r ? card('Riwayat', `<div class="card-b">${timeline(r.log)}</div>`) : ''}`;
}

/* ---------- review forms ---------- */
function reviewHead(r, title, desc) {
  const u = user(r.userId);
  return `<a class="back" href="${isHCGA() || u.atasan === me().id ? '#/review/' + u.id : '#/lnd-tugas'}">${ic('left')} Kembali</a><div class="page-head"><div><div class="eyebrow">${esc(title)}</div><h1>${esc(u.nama)}</h1><p class="muted">${esc(desc)}</p></div></div>`;
}
function canReviewView(r) { const u = user(r.userId); return isHCGA() || u.atasan === me().id || r.userId === me().id; }
function vPfb(id, q) {
  const r = RV(id); if (!r) return notFound();
  const u = user(r.userId); if (!(isHCGA() || u.atasan === me().id)) return noAccess();
  const ed = isiEditMode('pfb', r, q);
  if (r.pfb && !ed) return reviewHead(r, 'Probation Feedback · Momiasi Indonesia', `Dinilai ${user(r.pfb.by).nama} · ${fdt(r.pfb.at)}`) + isiBar('pfb', r, r.pfb.at) + card('Hasil', scoreTable(F_PROB.map(x => x.t), r.pfb.s, r.pfb.c) + `<div class="card-b">${kv('Rekomendasi', esc(r.pfb.keputusan))}</div>`);
  return reviewHead(r, 'Probation Feedback · Momiasi Indonesia', 'Penilaian kinerja selama masa probation untuk menilai kesiapan melanjutkan status kerja, serta area perbaikan & pengembangan.') + `<form class="card" data-form="pfb" data-id="${r.id}"${ed ? isiAttr(ISI.pfb.nilai(r)) : ''} style="max-width:860px"><div class="card-b form"><dl class="d"><dt>Nama karyawan yang dinilai</dt><dd>${esc(u.nama)}</dd><dt>Nama user yang menilai</dt><dd>${esc(me().nama)}</dd></dl>${SCALE_HINT}${scaleBlock('p', F_PROB, true, 'Nilai 1–7: tulis catatan. Selain itu isi "-"')}
    <div class="f"><span class="lb">Keputusan / rekomendasi atasan</span><div class="seg2">${['Lulus probation', 'Perpanjang probation', 'Tidak lulus'].map((x, k) => `<label><input type="radio" name="kep" value="${x}" ${k ? '' : 'checked'}><span>${x}</span></label>`).join('')}</div></div>
    ${isiFoot(ed ? '#/pfb/' + r.id : '', 'Kirim penilaian', ed)}</div></form>`;
}
function vEcr(id, q) {
  const r = RV(id); if (!r) return notFound();
  if (!canReviewView(r)) return noAccess();
  const u = user(r.userId), mine = r.userId === me().id, ed = isiEditMode('ecr', r, q);
  if (mine && !r.ecr && r.ecrHapus) return reviewHead(r, ecrNama(r), 'Form ini sudah Anda hapus.');
  if ((r.ecr && !ed) || !mine) {
    if (!r.ecr) return reviewHead(r, ecrNama(r), 'Belum diisi karyawan.');
    return reviewHead(r, ecrNama(r), `Diisi ${fdt(r.ecr.at)}`) + isiBar('ecr', r, r.ecr.at) + card(`Kepuasan selama ${ecrMasa(r)}`, scoreTable(F_ECR_SCALE, r.ecr.s, r.ecr.c)) + card('Refleksi & rencana', `<div class="card-b"><dl class="d">${F_ECR_OPEN.slice(0, 5).map((q, i) => `<dt>${esc(q)}</dt><dd>${esc(r.ecr.open[i])}</dd>`).join('')}<dt>Rencana setelah ${ecrMasa(r)}</dt><dd><b>${esc(r.ecr.plan)}</b></dd><dt>Alasan</dt><dd>${esc(r.ecr.alasan)}</dd><dt>Masukan untuk perusahaan</dt><dd>${esc(r.ecr.saran)}</dd></dl></div>`);
  }
  const prob = r.jenis === 'probation';
  return reviewHead(r, ecrNama(r), prob ? F_EPR_DESC : F_ECR_DESC) + `<form class="card" data-form="ecr" data-id="${r.id}"${ed ? isiAttr(ISI.ecr.nilai(r)) : ''} style="max-width:860px"><div class="card-b form">
    <dl class="d"><dt>Nama lengkap</dt><dd>${esc(u.nama)}</dd><dt>Divisi</dt><dd>${esc(u.dept)}</dd><dt>Company</dt><dd>${esc(u.company || 'Momiasi Indonesia')}</dd><dt>Posisi</dt><dd>${esc(u.jabatan)}</dd>${prob ? `<dt>Tanggal berakhir probation</dt><dd>${fd(r.akhir)}</dd>` : `<dt>Tanggal mulai kontrak</dt><dd>${KT(u).kontrakMulai ? fd(KT(u).kontrakMulai) : '–'}</dd><dt>Tanggal berakhir kontrak</dt><dd>${fd(r.akhir)}</dd>`}</dl>
    <div class="scalehint"><span>1 = sangat tidak puas</span><span>10 = sangat puas</span></div>
    ${scaleBlock('e', F_ECR_SCALE, true, 'Komentar atau catatan Anda')}
    ${F_ECR_OPEN.slice(0, 5).map((q, i) => `<div class="f"><label>${i + 6}. ${esc(q)}</label><textarea name="o${i}"></textarea></div>`).join('')}
    <div class="f"><span class="lb">Bagaimana rencana Anda setelah ${prob ? 'masa probation' : 'masa kontrak kerja'} berakhir?</span><div class="choice" style="grid-template-columns:1fr">${(prob ? F_EPR_PLAN : F_ECR_PLAN).map((x, k) => `<label><input type="radio" name="plan" value="${esc(x)}" ${k ? '' : 'checked'}><span><b>${esc(x)}</b></span></label>`).join('')}</div></div>
    <div class="f"><label>${esc(F_ECR_OPEN[5])}</label><textarea name="alasan"></textarea></div>
    <div class="f"><label>${esc(F_ECR_OPEN[6])}</label><textarea name="saran"></textarea></div>
    <label class="check" style="align-items:flex-start"><input type="checkbox" name="stmt" style="margin-top:3px"> <span style="font-size:13px">${esc(F_ECR_STMT)}</span></label>
    ${isiFoot(ed ? '#/ecr/' + r.id : '', 'Kirim', ed)}</div></form>`;
}
/* bahan pertimbangan atasan sebelum mengisi performance review: feedback probation / contract review karyawan + hasil 360° */
function rvReferensi(r) {
  const ecr = r.ecr ? card(`${ecrNama(r)} · dari karyawan`, scoreTable(F_ECR_SCALE, r.ecr.s, r.ecr.c) + `<div class="card-b" style="border-top:1px solid var(--line)"><dl class="d">${F_ECR_OPEN.slice(0, 5).map((q, i) => `<dt>${esc(q)}</dt><dd>${esc(r.ecr.open[i]) || '–'}</dd>`).join('')}<dt>Rencana setelah ${ecrMasa(r)}</dt><dd><b>${esc(r.ecr.plan)}</b>${r.ecr.alasan ? ' · ' + esc(r.ecr.alasan) : ''}</dd></dl></div>`, '', fdt(r.ecr.at))
    : card(`${ecrNama(r)} · dari karyawan`, empty(`Karyawan belum mengisi ${ecrPendek(r).toLowerCase()}.`));
  const pfb = r.pfb ? card('Probation feedback · atasan', scoreTable(F_PROB.map(x => x.t), r.pfb.s, r.pfb.c) + `<div class="card-b" style="border-top:1px solid var(--line)">Rekomendasi: <b>${esc(r.pfb.keputusan)}</b></div>`, '', fdt(r.pfb.at)) : '';
  return `<div class="rvref-h"><h2>A. Bahan pertimbangan</h2><span class="muted" style="font-size:13px">Baca dulu sebelum mengisi penilaian</span></div>${pfb}${ecr}${a360Referensi(a360Untuk(r))}`;
}
function vPerf(id, q) {
  const r = RV(id); if (!r) return notFound();
  const u = user(r.userId); if (!(isHCGA() || u.atasan === me().id)) return noAccess();
  const ed = isiEditMode('perf', r, q);
  if ((r.perf && !ed) || u.atasan !== me().id) return reviewHead(r, 'Form Performance Review Probation/Kontrak', r.perf ? `Diisi ${user(r.perf.by).nama} · ${fdt(r.perf.at)}` : 'Belum diisi atasan.') + (r.perf ? isiBar('perf', r, r.perf.at) + card('Hasil', `<div class="card-b"><dl class="d"><dt>Hal positif yang menonjol</dt><dd style="white-space:pre-line">${esc(r.perf.positif)}</dd><dt>Hal yang perlu diperbaiki</dt><dd>${esc(r.perf.perbaikan)}</dd><dt>Kesan & rekomendasi</dt><dd><b>${esc(r.perf.rek)}</b></dd><dt>Catatan tambahan</dt><dd>${esc(r.perf.catatan)}</dd></dl></div>`) : '');
  return reviewHead(r, 'Form Performance Review Probation/Kontrak', 'Diisi pendamping / panel penilai segera setelah presentasi berlangsung.') + rvReferensi(r) + `<div class="rvref-h" style="margin-top:22px"><h2>Penilaian atasan</h2></div><form class="card" data-form="perf" data-id="${r.id}"${ed ? isiAttr(ISI.perf.nilai(r)) : ''} style="max-width:860px"><div class="card-b form">
    <dl class="d"><dt>Nama karyawan</dt><dd>${esc(u.nama)}</dd><dt>Jabatan / posisi</dt><dd>${esc(u.jabatan)}</dd><dt>Departemen</dt><dd>${esc(u.dept)}</dd><dt>Tanggal & waktu presentasi</dt><dd>${r.agenda ? `${hariTgl(r.agenda.tgl)} (${jam(r.agenda.jam)})` : '–'}</dd><dt>Nama pendamping / penilai</dt><dd>${esc(me().nama)}</dd><dt>Jabatan pendamping</dt><dd>${esc(me().jabatan)}</dd></dl>
    <div class="fs-t">B. Observasi pendamping</div>
    <div class="f"><label>1. Hal-hal positif yang menonjol selama bekerja</label><textarea name="positif" rows="4"></textarea></div>
    <div class="f"><label>2. Hal-hal yang perlu diperbaiki atau menjadi catatan</label><textarea name="perbaikan"></textarea></div>
    <div class="fs-t">D. Kesan & rekomendasi</div>
    <div class="choice" style="grid-template-columns:1fr">${F_PERF_REK.map((x, k) => `<label><input type="radio" name="rek" value="${x}" ${k ? '' : 'checked'}><span><b>${x}</b></span></label>`).join('')}</div>
    <div class="f"><label>Catatan tambahan</label><textarea name="catatan" placeholder="Rekomendasi durasi kontrak dan kompensasi apabila layak melanjutkan kontrak"></textarea></div>
    ${isiFoot(ed ? '#/perf/' + r.id : '', 'Kirim hasil final', ed)}</div></form>`;
}

/* ---------- performance review report ---------- */
/* ringkasan semua penilaian untuk satu review (dipakai di dokumen PR & modal keputusan) */
function rvRingkas(r) {
  const rows = [], h3 = a360Untuk(r), pend = t => (t || '').split('\n').map(x => x.replace(/^\s*(\d+[.)]|[-•*])\s*/, '').trim()).filter(Boolean);
  if (h3 === 'muat') rows.push(['Assessment 360°', 'Memuat…']);
  else rows.push(['Assessment 360°', h3 && h3.n ? `<b>${f1(h3.avg)}</b> / 10 · ${h3.n} dari ${h3.tot} penilai` : rvSk(r, 'a360') ? 'Dilewati' : 'Belum ada hasil']);
  if (r.pfb) rows.push(['Probation feedback (atasan)', `<b>${f1(avg(r.pfb.s))}</b> / 10 · rekomendasi ${esc(r.pfb.keputusan)}`]);
  rows.push([`${ecrPendek(r)} (karyawan)`, r.ecr ? `Kepuasan <b>${f1(avg(r.ecr.s))}</b> / 10 · rencana: <b>${esc(r.ecr.plan)}</b>` : rvSk(r, 'ecr') ? 'Dilewati' : 'Belum diisi']);
  rows.push(['Rekomendasi atasan', r.perf ? `<b>${esc(r.perf.rek)}</b>${r.perf.catatan ? ' · ' + esc(r.perf.catatan) : ''}` : rvSk(r, 'perf') ? 'Dilewati' : 'Belum diisi']);
  const kuat = [...(r.perf ? pend(r.perf.positif) : []), ...(h3 && h3.kuat ? h3.kuat : [])].slice(0, 4);
  const baiki = [...(r.perf && r.perf.perbaikan !== '-' ? pend(r.perf.perbaikan) : []), ...(h3 && h3.masukan ? h3.masukan : [])].slice(0, 4);
  const li = a => a.length ? `<ul style="margin:0;padding-left:18px">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '–';
  rows.push(['Kekuatan utama', li(kuat)], ['Area perbaikan', li(baiki)]);
  return rows;
}
/* kesimpulan otomatis dari employment review karyawan, 360° dan hasil final atasan (bukan ditulis HC) */
function rvKesimpulan(r) {
  const u = user(r.userId), prob = r.jenis === 'probation', h3 = a360Untuk(r), out = [];
  const bersih = t => String(t).trim().replace(/[.;,\s]+$/, ''), kecil = t => /^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t;
  const tingkat = v => v >= 8.5 ? 'sangat baik' : v >= 7.5 ? 'baik' : v >= 6.5 ? 'cukup' : 'perlu perhatian';
  if (h3 && h3 !== 'muat' && h3.n) out.push(`Assessment 360° rata-rata ${f1(h3.avg)}/10 dari ${h3.n} penilai (${tingkat(h3.avg)})${h3.kuat && h3.kuat.length ? `, dengan kekuatan menonjol: ${h3.kuat.slice(0, 2).map(x => kecil(bersih(x))).join('; ')}` : ''}.`);
  if (r.ecr) out.push(`Dalam ${ecrNama(r)}, ${u.nama} menyatakan "${r.ecr.plan}" dengan kepuasan rata-rata ${f1(avg(r.ecr.s))}/10${r.ecr.alasan && r.ecr.alasan !== '-' ? ` (${kecil(bersih(r.ecr.alasan))})` : ''}.`);
  if (r.perf) {
    const at = user(r.perf.by);
    out.push(`Hasil final ${prob ? 'probation' : 'PKWT'} dari ${at.nama}: "${r.perf.rek}"${r.perf.catatan ? `, ${kecil(bersih(r.perf.catatan))}` : ''}.`);
    const baiki = r.perf.perbaikan && r.perf.perbaikan !== '-' ? r.perf.perbaikan.split('\n').map(x => x.replace(/^\s*(\d+[.)]|[-•*])\s*/, '').trim()).filter(Boolean)[0] : (h3 && h3.masukan && h3.masukan[0]);
    if (baiki) out.push(`Area yang perlu dikembangkan: ${kecil(bersih(baiki))}.`);
  }
  if (!out.length) return '';
  const rek = r.perf ? F_PERF_REK.indexOf(r.perf.rek) : -1, plan = r.ecr ? r.ecr.plan : '';
  const akhir = /^Tidak bersedia/.test(plan) ? `${u.nama} tidak bersedia melanjutkan, sehingga perlu dikonfirmasi sebelum keputusan diambil.`
    : rek === 2 ? 'Secara keseluruhan, penilaian belum mendukung kelanjutan hubungan kerja.'
    : rek === 0 && (!h3 || h3 === 'muat' || !h3.n || h3.avg >= 7) && (!plan || /^Bersedia/.test(plan)) ? 'Secara keseluruhan, penilaian mendukung kelanjutan hubungan kerja.'
    : r.perf ? 'Secara keseluruhan, masih ada catatan yang perlu dipertimbangkan sebelum keputusan diambil.' : 'Hasil final dari atasan belum ada, jadi kesimpulan belum lengkap.';
  return out.join(' ') + ' ' + akhir;
}
function vPR(id) {
  const r = RV(id); if (!r) return notFound();
  const u = user(r.userId); if (!(isHCGA() || u.atasan === me().id)) return noAccess();
  const sec = (t, body) => `<h3 class="prh">${t}</h3>${body}`;
  const tbl = (labels, s, c) => `<table class="lt sc"><tr><th>Aspek</th><th>Nilai</th><th>Catatan</th></tr>${labels.map((l, i) => `<tr><td>${esc(l)}</td><td style="text-align:center">${s[i]}</td><td>${c && c[i] && c[i] !== '-' ? esc(c[i]) : ''}</td></tr>`).join('')}<tr><td><b>Rata-rata</b></td><td style="text-align:center"><b>${f1(avg(s))}</b></td><td></td></tr></table>`;
  return `<div class="ptool"><a class="back" style="margin:0" href="#/review/${u.id}">${ic('left')} Kembali</a><button class="btn primary" data-act="print">${ic('dl')} Unduh / cetak PDF</button></div>
  <div class="paper"><div class="ph"><div class="lw">${LOGO()}</div><div class="meta">HCGA Momiasi<br>Dicetak ${fdt(Date.now())}</div></div>
    <h2>PERFORMANCE REVIEW ${r.jenis === 'probation' ? 'PROBATION' : 'KONTRAK (PKWT)'}</h2><div class="nomor">${esc(u.nama)} · ${esc(u.jabatan)} · ${esc(u.dept)}</div>
    <table class="lt"><tr><td>Atasan langsung</td><td>${esc(user(u.atasan).nama)}</td></tr><tr><td>Company</td><td>${esc(u.company || 'Momiasi Indonesia')}</td></tr><tr><td>Status</td><td>${r.jenis === 'probation' ? 'Probation' : 'PKWT'} · berakhir ${fdl(r.akhir)}</td></tr><tr><td>Presentasi final</td><td>${r.agenda ? `${hariTgl(r.agenda.tgl)}, ${jam(r.agenda.jam)}` : '–'}</td></tr></table>
    ${r.pfb ? sec('Probation Feedback (atasan)', tbl(F_PROB.map(x => x.t), r.pfb.s, r.pfb.c) + `<p>Rekomendasi atasan: <b>${esc(r.pfb.keputusan)}</b></p>`) : ''}
    ${r.ecr ? sec(`${ecrNama(r)} (karyawan)`, tbl(F_ECR_SCALE, r.ecr.s, r.ecr.c) + `<table class="lt">${F_ECR_OPEN.slice(0, 5).map((q, i) => `<tr><td>${esc(q)}</td><td>${esc(r.ecr.open[i])}</td></tr>`).join('')}<tr><td>Rencana setelah ${ecrMasa(r)}</td><td><b>${esc(r.ecr.plan)}</b> · ${esc(r.ecr.alasan)}</td></tr><tr><td>Masukan untuk perusahaan</td><td>${esc(r.ecr.saran)}</td></tr></table>`) : ''}
    ${(() => { const h3 = a360Untuk(r);
      const li = a => a.length ? `<ul style="margin:4px 0 0;padding-left:18px">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '–';
      if (h3 === 'muat') return sec('Hasil Assessment 360°', '<div class="prbox">Memuat…</div>');
      if (!h3 || !h3.n) return sec('Hasil Assessment 360°', `<div class="prbox">${rvSk(r, 'a360') ? 'Dilewati' + (r.skip.a360.alasan ? ': ' + esc(r.skip.a360.alasan) : '') : 'Belum ada hasil.'}</div>`);
      return sec('Hasil Assessment 360°', A360_URUT.filter(k => h3.per[k].n).map(k => `<table class="lt sc"><tr><th>${A360_KAT[k].l} <span style="font-weight:400">(${A360_KAT[k].dari.toLowerCase()} · ${h3.per[k].n} penilai)</span></th><th style="width:70px">Nilai</th></tr>${h3.per[k].asp.map(x => `<tr><td>${esc(x.n)}</td><td style="text-align:center">${f1(x.v)}</td></tr>`).join('')}<tr><td><b>Rata-rata</b></td><td style="text-align:center"><b>${f1(h3.per[k].avg)}</b></td></tr></table>`).join('') + `<table class="lt"><tr><td><b>Rata-rata keseluruhan</b></td><td><b>${f1(h3.avg)}</b> / 10 · ${h3.n} dari ${h3.tot} penilai</td></tr><tr><td>Kekuatan</td><td>${li(h3.kuat)}</td></tr><tr><td>Masukan evaluasi</td><td>${li(h3.masukan)}</td></tr></table>`); })()}
    ${sec('Final ' + (r.jenis === 'probation' ? 'Probation' : 'PKWT') + ' · Performance review pendamping', r.perf ? `<table class="lt"><tr><td>Pendamping / penilai</td><td>${esc(user(r.perf.by).nama)} · ${esc(user(r.perf.by).jabatan)}</td></tr><tr><td>Hal positif yang menonjol</td><td style="white-space:pre-line">${esc(r.perf.positif)}</td></tr><tr><td>Hal yang perlu diperbaiki</td><td>${esc(r.perf.perbaikan)}</td></tr><tr><td>Kesan & rekomendasi</td><td><b>${esc(r.perf.rek)}</b></td></tr><tr><td>Catatan tambahan</td><td>${esc(r.perf.catatan)}</td></tr></table>` : `<div class="prbox">${rvSk(r, 'perf') ? 'Dilewati' + (r.skip.perf.alasan ? ': ' + esc(r.skip.perf.alasan) : '') : 'Belum diisi.'}</div>`)}
    ${sec('Ringkasan penilaian', `<table class="lt">${rvRingkas(r).map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}<tr><td><b>Kesimpulan</b></td><td>${esc(rvKesimpulan(r)) || '<span style="color:#889">Belum ada penilaian.</span>'}</td></tr></table>`)}
    ${sec('Keputusan perusahaan', r.keputusan ? `<p><b>${esc(r.keputusan.hasil)}</b>${kepPeriode(r.keputusan)}${r.keputusan.catatan ? ' · ' + esc(r.keputusan.catatan) : ''} · ${fdt(r.keputusan.at)}</p>` : '<div class="prbox">Belum ditetapkan.</div>')}
    ${(() => { const hcm = S.users.find(x => x.jabatan === 'HCGA Manager' && !sudahKeluar(x));
      return `<div class="sig" style="grid-template-columns:repeat(2,1fr)"><div><div>Atasan langsung</div><div class="box"></div><b>${esc(user(u.atasan).nama)}</b></div><div><div>HCGA Manager</div><div class="box"></div><b>${hcm ? esc(hcm.nama) : '&nbsp;'}</b></div></div>`; })()}
  </div>`;
}

/* ======================= PENGATURAN TA ======================= */
function vTaSet() {
  if (!isHCGA()) return noAccess();
  const vars = '{nama} {posisi} {tanggal} {jam} {lokasi} {interviewer} {link} {mulai} {batas} {jenis} {akhir} {atasan}';
  return `<div class="page-head"><div><div class="eyebrow">Akuisisi Talenta</div><h1>Pengaturan Talenta</h1><p class="muted">Template pesan WhatsApp & email, aspek penilaian, dan alamat interview. Silakan sesuaikan isi pesannya.</p></div></div>
  <p class="muted" style="margin:0 0 14px;font-size:13px">Template pesan ke karyawan (pengingat probation & kontrak, akun, 360°) diatur di <a class="link" href="#/templat">Templat Pesan</a>.</p>
  <form data-form="tatpl">${Object.entries(taTpls()).filter(([k]) => !/^kontrak_/.test(k)).map(([k, t]) => card(esc(t.judul), `<div class="card-b form"><div class="f"><label>Subjek email</label><input type="text" name="${k}_subjek" value="${esc(t.subjek)}"></div><div class="f"><label>Isi pesan (WhatsApp & email)</label><textarea name="${k}_wa" rows="9" style="font-family:inherit">${esc(t.wa)}</textarea></div></div>`)).join('')}
  <p class="muted" style="font-size:12.5px">Variabel yang bisa dipakai: ${vars}</p>
  <div class="form-foot"><button class="btn primary">Simpan template</button></div></form>
  <div class="cols"><div>${card('Aspek penilaian Interview HR', `<div class="card-b"><ol class="olist">${F_HR.map((x, i) => `<li>${esc(x)}${i === HR_OPS ? ' <span class="faint">(opsional)</span>' : ''}</li>`).join('')}</ol><p class="muted" style="font-size:12.5px;margin:8px 0 0">Skala 1–10</p></div>`)}</div><div>${card('Lokasi interview', `<div class="card-b">${kv('Alamat kantor', KANTOR)}<a class="link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(KANTOR)}" target="_blank" rel="noopener">Buka di Google Maps</a></div>`)}
  ${(() => { const k = ofrCfg(), t = S.taTtd || {}; return card('Offering letter', `<form data-form="taofr" class="card-b form">
    <div class="fgrid"><div class="f full"><label>Nama perusahaan (kop)</label><input type="text" name="perusahaan" value="${esc(k.perusahaan)}"></div>
    <div class="f full"><label>Alamat (kop)</label><textarea name="alamat" rows="2">${esc(k.alamat)}</textarea></div>
    <div class="f"><label>Kota surat</label><input type="text" name="kota" value="${esc(k.kota)}"></div><div class="f"><label>Waktu kerja (default)</label><input type="text" name="waktuKerja" value="${esc(k.waktuKerja)}"></div>
    <div class="f"><label>Email contact person</label><input type="email" name="email" value="${esc(k.email)}"></div><div class="f"><label>WhatsApp contact person</label><input type="text" name="wa" value="${esc(k.wa)}"></div>
    <div class="f full"><label>Benefit (default)</label><textarea name="benefit" rows="3">${esc(k.benefit.join('\n'))}</textarea><span class="hint">Satu benefit per baris</span></div>
    <div class="f full"><label>Ketentuan umum (default)</label><textarea name="ketentuan" rows="5">${esc(k.ketentuan.join('\n'))}</textarea><span class="hint">Satu poin per baris</span></div>
    <div class="f"><label>Nama penanda tangan</label><input type="text" name="ttdNama" value="${esc(k.ttdNama)}"></div><div class="f"><label>Jabatan penanda tangan</label><input type="text" name="ttdJabatan" value="${esc(k.ttdJabatan)}"></div>
    <div class="f"><label>Tanda tangan (gambar)</label>${t.ttd ? `<img class="ttdprev" src="${t.ttd}" alt="Tanda tangan tersimpan">` : ''}<input type="file" name="ttd" accept="image/png,image/jpeg" data-noup="1"><span class="hint">${t.ttd ? 'Pilih file untuk mengganti' : 'PNG/JPG, latar putih atau transparan'}</span></div>
    <div class="f"><label>Stempel (gambar)</label>${t.stempel ? `<img class="ttdprev" src="${t.stempel}" alt="Stempel tersimpan">` : ''}<input type="file" name="stempel" accept="image/png,image/jpeg" data-noup="1"><span class="hint">${t.stempel ? 'Pilih file untuk mengganti' : 'Opsional · PNG transparan paling rapi'}</span></div></div>
    <div class="form-foot" style="margin-top:12px"><button class="btn primary">Simpan pengaturan offering</button></div></form>`); })()}
  ${card('Link Google Meet interview', `<form data-form="tameet" class="card-b form"><div class="f"><label>Link tetap untuk semua interview online</label><input type="url" name="meet" value="${esc(S.taMeet || '')}" placeholder="https://meet.google.com/abc-defg-hij"><span class="hint">Buat sekali dari akun humancapital@momiasi.id. Di Meet, nyalakan Host controls dan matikan Quick access supaya kandidat menunggu diizinkan masuk. Kosongkan untuk membuat link baru per interview.</span></div><div class="btns"><button class="btn primary">Simpan link</button>${S.taMeet ? `<a class="btn" href="${esc(S.taMeet)}" target="_blank" rel="noopener">Coba buka</a>` : ''}</div></form>`)}</div></div>`;
}

/* ======================= DASHBOARD TA (data asli) ======================= */
function vDashTAReal() {
  const open = S.fpk.filter(f => f.status === 'mencari'), proses = S.cands.filter(c => ['hr', 'tes', 'user', 'offering'].includes(c.stage));
  const offers = S.cands.filter(c => c.offer && c.offer.resp !== 'menunggu'), acc = offers.filter(c => c.offer.resp === 'terima');
  const tth = acc.map(c => { const f = FP(c.fpkId); return f.approvedAt && c.offer.respAt ? (c.offer.respAt - f.approvedAt) / 864e5 : null; }).filter(x => x != null);
  const funnel = STG.map(([k, l], i) => ({ l, n: S.cands.filter(c => { const ci = STG.findIndex(s => s[0] === c.stage); const reached = ci >= 0 ? ci : (c.hr ? (c.uif ? 2 : 0) : 0); return reached >= i; }).length }));
  const top = funnel[0].n || 1;
  const fun = `<div class="funnel">${funnel.map((x, i) => `<div class="fn" data-tip="${x.l}: ${x.n} kandidat" tabindex="0"><span class="fl">${x.l}</span><span class="ft"><span style="width:${Math.max(2, x.n / top * 75)}%;background:${ORD[Math.min(4, Math.floor(i * 5 / funnel.length))]}"></span><b class="num">${x.n}</b>${i ? `<small>${funnel[i - 1].n ? Math.round(x.n / funnel[i - 1].n * 100) : 0}%</small>` : ''}</span></div>`).join('')}</div>`;
  const src = SUMBER.map(s => ({ label: s, value: S.cands.filter(c => c.sumber === s).length, tip: `${s}: ${S.cands.filter(c => c.sumber === s).length} pelamar` })).filter(x => x.value).sort((a, b) => b.value - a.value);
  const m6 = [5, 4, 3, 2, 1, 0].map(monthKey), hires = m6.map(m => S.cands.filter(c => c.stage === 'bergabung' && c.offer && c.offer.mulai.slice(0, 7) === m).length);
  const iv = S.cands.flatMap(c => c.invites.map(i => ({ c, i }))).filter(x => x.i.status !== 'diganti' && x.i.tgl >= TODAY).sort((a, b) => (a.i.tgl + a.i.jam).localeCompare(b.i.tgl + b.i.jam)).slice(0, 5);
  const ending = S.users.filter(u => { const e = !sudahKeluar(u) && contractEnd(u); return e && daysBetween(TODAY, e) <= 30 && daysBetween(TODAY, e) >= -7; });
  return `<div class="page-head"><div><div class="eyebrow">Akuisisi Talenta</div><h1>Dasbor Akuisisi Talenta</h1><p class="muted">Permintaan karyawan, pipeline kandidat, kecepatan rekrutmen, dan kontrak yang akan berakhir.</p></div><a class="btn" href="#/ta-kandidat">Kandidat</a></div>
  <div class="tiles">${tile('Posisi terbuka', open.reduce((a, f) => a + f.jumlah, 0), `${open.length} FPK · ${S.fpk.filter(f => ['menunggu_manager', 'menunggu_direktur', 'menunggu_hcm', 'menunggu_ta'].includes(f.status)).length} menunggu approval`)}${tile('Kandidat dalam proses', proses.length, 'Interview HR sampai offering')}${tile('Rata-rata time to hire', tth.length ? Math.round(avg(tth)) + ' hari' : '–', 'FPK disetujui sampai offering diterima')}${tile('Offering diterima', offers.length ? Math.round(acc.length / offers.length * 100) + '%' : '–', `${acc.length} dari ${offers.length} offering`)}</div>
  <div class="cols">
    <div>${card('Pipeline kandidat', `<div class="card-b">${fun}</div>`, '', 'semua lowongan')}${card('Sumber kandidat', `<div class="card-b">${hbar(src, v => v + ' orang')}</div>`)}</div>
    <div>${card('Karyawan baru bergabung', `<div class="card-b">${colChart(m6.map((m, i) => ({ label: BLN[+m.slice(5) - 1], value: hires[i], tip: `${BULAN[+m.slice(5) - 1]}: ${hires[i]} orang` })), v => v + ' org', v => String(v))}</div>`, '', '6 bulan terakhir')}
      ${card('Interview terdekat', iv.length ? `<div class="list">${iv.map(x => row({ href: `#/kandidat/${x.c.id}`, tag: x.i.jenis === 'hr' ? 'HR' : 'User', title: esc(x.c.nama), sub: `${relDay(x.i.tgl)} ${jam(x.i.jam)} · ${esc(FP(x.c.fpkId).jabatan)}`, right: invPill(x.i.status) })).join('')}</div>` : empty('Tidak ada.'), '<a class="link" href="#/ta-jadwal">Jadwal</a>')}
      ${card('Probation & kontrak berakhir ≤ 30 hari', ending.length ? `<div class="list">${ending.map(u => row({ href: `#/review/${u.id}`, title: esc(u.nama), sub: `${KT(u).statusKontrak}${probDalamPkwt(u) ? " · masa probation" : ""} · berakhir ${fd(contractEnd(u))}`, right: stepLine(rvSteps(reviewFor(u) || { jenis: KT(u).statusKontrak === 'Probation' ? 'probation' : 'pkwt', reminders: [] })) })).join('')}</div>` : empty('Tidak ada.'), '<a class="link" href="#/ta-kontrak">Kelola</a>')}</div>
  </div>
  ${card('Posisi terbuka', fpkTable(open))}`;
}

/* ======================= ACTIONS & FORMS ======================= */
function ivDefaults(c, j) { const f = FP(c.fpkId), hc = timHCGA(); return j === 'hr' ? [hc.some(u => u.id === me().id) ? me().id : hc[0]?.id] : [f.userId]; }
const TA_ACT = {
  'cand-invite': d => { const c = CD(d.id);
    modal(`Undang ${esc(c.nama)}`, `<p style="margin:0">Pilih jenis undangan. Pesan dibuat dari template dan dikirim lewat WhatsApp & email.</p><div class="choice" style="grid-template-columns:1fr">${[['hr', 'Interview HR', 'Jadwal, lokasi & link konfirmasi kehadiran'], ['user', 'Interview user', 'Bersama atasan pengaju FPK'], ...(c.offer ? [['offering', 'Offering letter', 'Kirim ulang penawaran']] : []), ['bebas', 'Pesan lain', 'Tulis pesan sendiri, mis. minta dokumen tambahan']].map(([v, l, h], k) => `<label><input type="radio" name="j" value="${v}" ${k ? '' : 'checked'}><span><b>${l}</b><span>${h}</span></span></label>`).join('')}</div>`, 'Lanjut', fd => {
      const j = fd.get('j');
      setTimeout(() => {
        if (j === 'offering') return TA_ACT['offer-send']({ id: c.id });
        if (j === 'bebas') return modal(`Pesan untuk ${esc(c.nama)}`, `<div class="f"><label>Subjek email</label><input type="text" name="sub" value="Informasi rekrutmen ${esc(FP(c.fpkId).jabatan)} – Momiasi Indonesia"></div><div class="f"><label>Pesan</label><textarea name="msg" rows="7">Halo ${esc(c.nama)},



Terima kasih,
Tim Talent Acquisition Momiasi Indonesia</textarea></div>`, 'Lanjut', f2 => { setTimeout(() => sendModal(`Pesan · ${c.nama}`, [{ ke: c.nama, hp: c.hp, email: c.email, subjek: f2.get('sub'), text: f2.get('msg'), ref: `m:${c.id}:${f2.get('sub')}` }]), 150); });
        if (j === 'user' && ['hr', 'tes'].includes(c.stage)) { c.stage = 'user'; addLog(c, 'Melanjutkan ke Interview user'); }
        TA_ACT['inv-new']({ id: c.id, j });
      }, 150);
    }); },
  'cand-del': d => {
    const ids = d.ids ? d.ids.split(',') : [...document.querySelectorAll('.csel:checked')].map(x => x.value), cs = ids.map(CD).filter(Boolean); if (!cs.length) return;
    modal(cs.length > 1 ? `Hapus ${cs.length} kandidat?` : `Hapus ${esc(cs[0].nama)}?`, `<p style="margin:0 0 8px">${cs.length > 1 ? cs.map(c => esc(c.nama)).join(', ') : `Kandidat ${esc(FP(cs[0].fpkId).jabatan)}`} akan dihapus permanen beserta jadwal interview, penilaian, dan riwayatnya. Data yang dihapus tidak bisa dikembalikan.</p><p class="muted" style="margin:0;font-size:12.5px">Untuk kandidat yang tidak lanjut tapi datanya perlu disimpan, pakai Tolak di halaman kandidat.</p>`, 'Hapus permanen', async () => {
      let n = 0; for (const c of cs) { try { await kalBatalSemua(c); await hapusData('cands', c.id); n++; } catch (e) { toast(e.message); break; } }
      rerender(); if (n) toast(`${n} kandidat dihapus`); }, true); },
  'cand-bulk': () => { const ids = [...document.querySelectorAll('.csel:checked')].map(x => x.value); if (!ids.length) return;
    modal(`Undang ${ids.length} kandidat`, `<div class="fgrid"><div class="f"><label>Jenis</label><select name="j">${opts([['hr', 'Interview HR'], ['user', 'Interview user']])}</select></div><div class="f"><label>Tanggal</label><input type="date" name="tgl" value="${nextWorkday(2)}" min="${TODAY}"></div>${wktField('jam', 'Jam mulai', '09:00', 8 * 60, 17 * 60, 1)}<div class="f"><label>Jarak antar kandidat</label><select name="gap">${opts([['30', '30 menit'], ['45', '45 menit'], ['60', '60 menit']], '45')}</select></div><div class="f"><label>Mode</label><select name="mode">${opts(['Offline', 'Online'])}</select></div><div class="f"><label>Interviewer</label><select name="iv">${opts([['', 'Default (HR / atasan pengaju)'], ...timHCGA().map(u => [u.id, u.nama + ' (HCGA)']), ...atasanDivisi().filter(u => u.dept !== 'HCGA').map(u => [u.id, `${u.nama} (${u.dept})`])])}</select></div><div class="f full"><label>Lokasi (offline)</label><input type="text" name="lokasi" value="${esc(KANTOR)}"></div></div><p class="muted" style="margin:0;font-size:12.5px">Jadwal tiap kandidat dibuat berurutan, lalu pesan undangan untuk semua kandidat ditampilkan sekaligus.</p>`, 'Buat undangan', fd => {
      const j = fd.get('j'), gap = +fd.get('gap'); let t = toMin(fd.get('jam')); const rows = [];
      ids.forEach(id => { const c = CD(id); if (j === 'user' && ['hr', 'tes'].includes(c.stage)) c.stage = 'user';
        const i = { id: 'i' + uid(), jenis: j, tgl: fd.get('tgl'), jam: fromMin(t), mode: fd.get('mode'), lokasi: fd.get('mode') === 'Online' ? 'Google Meet' : fd.get('lokasi'), iv: [fd.get('iv') || ivDefaults(c, j)[0]], status: 'terkirim', sentAt: Date.now() };
        c.invites.filter(x => x.jenis === j && ['terkirim', 'hadir'].includes(x.status)).forEach(x => { x.status = 'diganti'; });
        c.invites.push(i); addLog(c, `Membuat undangan ${JENIS_INV[j]}`, `${hariTgl(i.tgl)} ${jam(i.jam)}`); i.iv.forEach(x => notify(x, `Jadwal ${JENIS_INV[j]}: ${c.nama}, ${relDay(i.tgl).toLowerCase()} ${jam(i.jam)}`, `#/kandidat/${c.id}`));
        c.invites.filter(x => x !== i && x.jenis === j && x.cal && x.tgl >= TODAY).forEach(x => kalBatal(c, x));
        rows.push({ c, i }); t += gap; });
      save(); rerender();
      (async () => { if (fd.get('mode') === 'Online') { toast('Membuat link Google Meet…'); for (const x of rows) await kalSimpan(x.c, x.i); rerender(); }
        const tp = S.taTpl[j]; setTimeout(() => sendModal(`Undangan ${JENIS_INV[j]} · ${ids.length} kandidat`, rows.map(({ c, i }) => { const v = invVars(c, i); return { ke: `${c.nama} · ${jam(i.jam)}`, hp: c.hp, email: c.email, text: fillTpl(tp.wa, v), subjek: fillTpl(tp.subjek, v), ref: `i:${c.id}:${i.id}` }; })), 150); })(); }); },
  'mclose-nav': d => { closeModal(); go(d.href2); },
  'fpk-approve': d => { const f = FP(d.id); modal(f.status === 'menunggu_ta' ? 'Terima FPK & mulai pencarian?' : 'Setujui FPK?', `<p style="margin:0">${esc(f.jabatan)} · ${esc(f.dept)} · ${f.jumlah} orang</p>${noteField('Catatan')}`, 'Setujui', fd => {
    addLog(f, f.status === 'menunggu_ta' ? 'Menerima FPK & memulai pencarian' : 'Menyetujui', fd.get('note'));
    const hcm = S.users.filter(u => u.jabatan === 'HCGA Manager').map(u => u.id), ta = hcFungsiIds('ta');
    if (f.status === 'menunggu_manager') { f.status = 'menunggu_direktur'; S.users.filter(u => u.level === 'Direktur').forEach(u => notify(u.id, `FPK ${f.jabatan} dari ${user(f.userId).nama} disetujui Manager, menunggu Direktur`, `#/fpk/${f.id}`)); notify(f.userId, `FPK ${f.jabatan} disetujui ${me().nama}, diteruskan ke Direktur`, `#/fpk/${f.id}`); }
    else if (f.status === 'menunggu_direktur') { f.status = 'menunggu_hcm'; hcm.forEach(x => notify(x, `FPK ${f.jabatan} disetujui Direktur, menunggu HC Manager`, `#/fpk/${f.id}`)); notify(f.userId, `FPK ${f.jabatan} disetujui Direktur`, `#/fpk/${f.id}`); }
    else if (f.status === 'menunggu_hcm') { f.status = 'menunggu_ta'; ta.forEach(x => notify(x, `FPK baru untuk TA: ${f.jabatan} (${f.dept})`, `#/fpk/${f.id}`)); notify(f.userId, `FPK ${f.jabatan} disetujui HC Manager, diteruskan ke TA`, `#/fpk/${f.id}`); }
    else { f.status = 'mencari'; f.approvedAt = Date.now(); notify(f.userId, `FPK ${f.jabatan} diterima TA, pencarian kandidat dimulai`, `#/fpk/${f.id}`); }
    rerender(); toast('FPK disetujui'); }); },
  'fpk-reject': d => { const f = FP(d.id); modal('Tolak FPK?', noteField('Alasan', true), 'Tolak', fd => { if (!fd.get('note').trim()) return false; f.status = 'ditolak'; addLog(f, 'Menolak', fd.get('note')); notify(f.userId, `FPK ${f.jabatan} ditolak: ${fd.get('note')}`, `#/fpk/${f.id}`); rerender(); }, true); },
  'fpk-close': d => { const f = FP(d.id); modal('Tutup lowongan?', '<p style="margin:0">FPK ditandai selesai. Kandidat yang masih diproses tetap tersimpan.</p>', 'Tutup', () => { f.status = 'terpenuhi'; addLog(f, 'Menutup lowongan'); rerender(); }); },
  'cand-add': d => { modal('Tambah kandidat', `<div class="fgrid">${lowField(d.fpk)}<div class="f full"><label>Nama lengkap</label><input type="text" name="nama" autofocus></div><div class="f"><label>Email</label><input type="email" name="email"></div><div class="f"><label>No. WhatsApp</label><input type="text" name="hp" placeholder="08xx"></div><div class="f"><label>Sumber</label><select name="sumber">${opts(SUMBER)}</select></div><div class="f"><label>CV</label><input type="file" name="cv" accept=".pdf,.doc,.docx"></div><div class="f"><label>Portofolio (file)</label><input type="file" name="porto"></div><div class="f full"><label>Portofolio (link, opsional)</label><input type="url" name="portoLink" placeholder="behance.net/…, drive.google.com/…"></div></div>`, 'Simpan', fd => {
    const nama = fd.get('nama').trim(); if (!nama) { toast('Isi nama kandidat'); return false; }
    const fpkId = lowAmbil(fd); if (!fpkId) { toast(fd.get('lw') === 'manual' ? 'Isi jabatan lowongan' : 'Pilih lowongan'); return false; }
    const c = { id: 'k' + uid(), fpkId, nama, email: fd.get('email').trim(), hp: fd.get('hp').trim(), sumber: fd.get('sumber'), stage: 'hr', tglLamar: TODAY, cv: (fd.get('cv') && fd.get('cv').name) || '', dok: { cv: ambilFile(fd, 'cv'), porto: ambilFile(fd, 'porto'), portoLink: (fd.get('portoLink') || '').trim() }, invites: [], log: [] };
    addLog(c, 'Menambahkan kandidat'); S.cands.push(c); save(); go(`#/kandidat/${c.id}`); toast('Kandidat ditambahkan · langsung tahap Interview HR'); setTimeout(() => TA_ACT['inv-new']({ id: c.id, j: 'hr' }), 250); }); lowBind(); },
  'cand-import': () => { modal('Import kandidat dari Excel', `<p style="margin:0">Unggah file CSV dari job portal dengan kolom <code>nama;email;hp;sumber</code>. Semua kandidat langsung masuk tahap Interview HR.</p>${lowField()}<div class="f"><label>File CSV</label><input type="file" name="file" accept=".csv"></div>`, 'Import', fd => {
    const file = fd.get('file'); if (!file || !file.size) { toast('Pilih file CSV'); return false; }
    if (fd.get('lw') === 'manual' ? !(fd.get('lwJab') || '').trim() : !fd.get('fpk')) { toast(fd.get('lw') === 'manual' ? 'Isi jabatan lowongan' : 'Pilih lowongan'); return false; }
    const fpkId = lowAmbil(fd);
    file.text().then(txt => { const rows = txt.replace(/^﻿/, '').split(/\r?\n/).filter(Boolean).map(l => l.split(/[;,]/).map(x => x.replace(/^"|"$/g, '').trim())); const h = rows.shift().map(x => x.toLowerCase()); let n = 0; rows.forEach(r => { const g = k => r[h.indexOf(k)] || ''; if (!g('nama')) return; S.cands.push({ id: 'k' + uid(), fpkId, nama: g('nama'), email: g('email'), hp: g('hp'), sumber: g('sumber') || 'Jobstreet', stage: 'hr', tglLamar: TODAY, cv: 'CV.pdf', invites: [], log: [] }); n++; }); rerender(); toast(`${n} kandidat diimport`); }); }); lowBind(); },
  'cand-next': d => { const c = CD(d.id); c.stage = d.to; addLog(c, `Melanjutkan ke ${STG_L[d.to]}`); rerender(); toast(`${c.nama} · ${STG_L[d.to]}`); if (d.to === 'hr' || d.to === 'user') setTimeout(() => TA_ACT['inv-new']({ id: c.id, j: d.to }), 200); },
  'cand-reject': d => { const c = CD(d.id); modal(`Tolak ${esc(c.nama)}?`, `<div class="f"><label>Status</label><select name="st">${opts([['ditolak', 'Ditolak perusahaan'], ['mundur', 'Kandidat mengundurkan diri']])}</select></div>${noteField('Alasan', true)}`, 'Simpan', fd => { if (!fd.get('note').trim()) return false; c.stage = fd.get('st'); c.alasanTolak = fd.get('note').trim(); addLog(c, c.stage === 'ditolak' ? 'Menolak kandidat' : 'Kandidat mengundurkan diri', c.alasanTolak); kalBatalSemua(c).then(() => save()); rerender();
      if (c.stage === 'ditolak') setTimeout(() => TA_ACT['tolak-send']({ id: c.id }), 200); }, true); },
  'tolak-send': d => { const c = CD(d.id), t = taTpls().tolak, v = { nama: c.nama, posisi: FP(c.fpkId).jabatan };
    sendModal(`Informasi penolakan · ${esc(c.nama)}`, [{ ke: c.nama, hp: c.hp, email: c.email, ref: `t:${c.id}`, subjek: fillTpl(t.subjek, v), text: fillTpl(t.wa, v) }]); },
  'inv-new': d => { const c = CD(d.id), j = d.j, def = ivDefaults(c, j), lama = lastInv(c, j), ganti = lama && ['terkirim', 'hadir', 'jadwal_ulang'].includes(lama.status) ? lama : null;
    modal(`${ganti ? 'Ubah jadwal' : 'Undangan'} ${JENIS_INV[j]} · ${esc(c.nama)}`, `${ganti ? `<div class="alert ${ganti.status === 'jadwal_ulang' ? 'warn' : 'info'}" style="margin:0 0 4px">${ganti.status === 'jadwal_ulang' ? `Kandidat minta jadwal ulang${ganti.alasan ? `: "${esc(ganti.alasan)}"` : '.'}` : `Jadwal sekarang ${hariTgl(ganti.tgl)}, ${jam(ganti.jam)}.`} Undangan baru dikirim dan kandidat diminta konfirmasi ulang; jadwal lama ${ganti.cal ? 'dan event Google Calendar-nya ' : ''}dibatalkan.</div>` : ''}<div class="fgrid"><div class="f"><label>Tanggal</label><input type="date" name="tgl" value="${nextWorkday(2)}" min="${TODAY}"></div>${wktField('jam', 'Jam', ganti?.jam || '10:00', 8 * 60, 17 * 60, 1)}<div class="f"><label>Mode</label><select name="mode">${opts(['Offline', 'Online'], ganti?.mode)}</select></div><div class="f"><label>Interviewer</label><select name="iv">${opts(ivPilihan(c, j), ganti?.iv[0] || def[0])}</select></div><div class="f full"><label>Lokasi (offline)</label><input type="text" name="lokasi" value="${esc(ganti && ganti.mode === 'Offline' ? ganti.lokasi : KANTOR)}"></div></div><p class="muted" style="margin:0;font-size:12.5px">Pesan dibuat dari template "${esc(S.taTpl[j].judul)}". Mode Online: ${S.taMeet ? 'memakai link Google Meet tetap dari Pengaturan TA,' : 'link Google Meet dibuat otomatis dan'} event masuk ke Google Calendar interviewer. Kandidat ditambahkan ke event setelah konfirmasi hadir.</p>`, ganti ? 'Simpan & kirim undangan baru' : 'Buat undangan', fd => {
      if (ganti && ganti.status !== 'jadwal_ulang') ganti.status = 'diganti';
      if (ganti) addLog(c, `Mengubah jadwal ${JENIS_INV[j]}`, `dari ${hariTgl(ganti.tgl)} ${jam(ganti.jam)}`);
      const i = { id: 'i' + uid(), jenis: j, tgl: fd.get('tgl'), jam: fd.get('jam'), mode: fd.get('mode'), lokasi: fd.get('mode') === 'Online' ? 'Google Meet' : fd.get('lokasi'), iv: [fd.get('iv')], status: 'terkirim', sentAt: Date.now() };
      c.invites.push(i); addLog(c, `Mengirim undangan ${JENIS_INV[j]}`, `${hariTgl(i.tgl)} ${jam(i.jam)}`); i.iv.forEach(x => notify(x, `Jadwal ${JENIS_INV[j]}: ${c.nama}, ${relDay(i.tgl).toLowerCase()} ${jam(i.jam)}`, `#/kandidat/${c.id}`)); save(); rerender();
      c.invites.filter(x => x !== i && x.jenis === j && x.cal && x.tgl >= TODAY).forEach(x => kalBatal(c, x));
      (async () => { if (i.mode === 'Online') { toast('Membuat link Google Meet…'); await kalSimpan(c, i); rerender(); } setTimeout(() => sendInvite(c, i), 150); })(); }); },
  'inv-meet': async d => { const c = CD(d.c), i = c.invites.find(x => x.id === d.i); toast('Membuat link Google Meet…'); if (await kalSimpan(c, i)) { rerender(); sendInvite(c, i); } },
  'inv-send': d => { const c = CD(d.c); sendInvite(c, c.invites.find(i => i.id === d.i)); },
  'dok-edit': d => { const c = CD(d.id), x = c.dok || {};
    modal(`CV & portofolio · ${esc(c.nama)}`, `<div class="f"><label>CV${x.cv || c.cv ? ` <span class="faint">(sekarang: ${esc((x.cv || {}).file || c.cv)})</span>` : ''}</label><input type="file" name="cv" accept=".pdf,.doc,.docx"></div><div class="f"><label>Portofolio (file)${x.porto ? ` <span class="faint">(sekarang: ${esc(x.porto.file)})</span>` : ''}</label><input type="file" name="porto"></div><div class="f"><label>Portofolio (link)</label><input type="url" name="portoLink" value="${esc(x.portoLink || '')}"></div><p class="muted" style="margin:0;font-size:12.5px">Kosongkan file yang tidak diganti.</p>`, 'Simpan', fd => {
      const cv = ambilFile(fd, 'cv'), po = ambilFile(fd, 'porto');
      c.dok = { ...x, ...(cv ? { cv } : {}), ...(po ? { porto: po } : {}), portoLink: (fd.get('portoLink') || '').trim() }; if (cv) c.cv = cv.file;
      addLog(c, 'Memperbarui CV & portofolio'); rerender(); toast('Dokumen tersimpan'); }); },
  'berkas-send': d => { const c = CD(d.id), f = FP(c.fpkId), t = taTpls().berkas, v = { nama: c.nama, posisi: f.jabatan, link: fmLink(c) };
    sendModal(`Formulir & psikotest · ${esc(c.nama)}`, [{ ke: c.nama, hp: c.hp, email: c.email, ref: `b:${c.id}`, subjek: fillTpl(t.subjek, v), text: fillTpl(t.wa, v), extra: `<a class="btn sm" href="#/formulir/${c.id}" data-act="mclose-nav" data-href2="#/formulir/${c.id}">Lihat halaman kandidat</a>` }]); },
  'fm-lihat': d => { const c = CD(d.id); modal(`Formulir interview · ${esc(c.nama)}`, fmIsiHtml(c.dok.formulir), 'Tutup', () => {}); },
  'rk-docs': async d => { const c = CD(d.id); toast('Menyusun rangkuman di Google Docs…');
    try { const r = await rkApi(rkData(c)); c.rangkuman = { id: r.id, url: r.url || '', at: Date.now(), by: me().id }; addLog(c, 'Menyusun rangkuman kandidat di Google Docs'); save(); rerender(); toast('Rangkuman siap di Google Docs'); }
    catch (e) { toast('Rangkuman gagal dibuat: ' + e.message); } },
  'berkas-input': d => { const c = CD(d.id), x = c.dok || {}, fm = x.formulir || {}, ps = x.psiko || {};
    modal(`Formulir & psikotest · ${esc(c.nama)}`, `<div class="dokh" style="margin-top:0">Formulir interview</div>
      <div class="f"><label>Link jawaban formulir (opsional)</label><input type="url" name="fmLink" value="${esc(fm.link || '')}" placeholder="link respons Google Form / spreadsheet"></div>
      <div class="f"><label>File formulir (PDF / screenshot)${fm.file ? ` <span class="faint">(sekarang: ${esc(fm.file.file)})</span>` : ''}</label><input type="file" name="fmFile"></div>
      <label class="chk" style="display:flex;gap:8px;align-items:center;font-size:13.5px;margin-bottom:6px"><input type="checkbox" name="fmOk" ${x.formulir ? 'checked' : ''}> Kandidat sudah mengisi formulir</label>
      <div class="dokh">Hasil psikotest</div>
      <div class="fgrid"><div class="f"><label>DISC</label><input type="text" name="disc" value="${esc(ps.disc || '')}" placeholder="mis. D, I, S, C atau DI"></div><div class="f"><label>MBTI</label><select name="mbti">${opts([['', '–'], ...MBTI.map(m => [m, m])], ps.mbti || '')}</select></div></div>
      <div class="f"><label>Screenshot hasil (bisa lebih dari satu)${(ps.files || []).length ? ` <span class="faint">(${ps.files.length} tersimpan)</span>` : ''}</label><input type="file" name="psFile" accept="image/*,.pdf" multiple></div>`, 'Simpan', (fd, form) => {
      form = form || $('#modal form');
      const fmFile = ambilFile(fd, 'fmFile'), fmLink = (fd.get('fmLink') || '').trim(), ok = fd.get('fmOk') || fmFile || fmLink;
      const disc = (fd.get('disc') || '').trim().toUpperCase(), mbti = fd.get('mbti'), files = [...(ps.files || []), ...ambilFiles(form, 'psFile')];
      const dok = { ...x };
      if (ok) dok.formulir = { ...fm, ...(fmFile ? { file: fmFile } : {}), link: fmLink, at: fm.at || Date.now(), by: me().id }; else delete dok.formulir;
      if (disc || mbti || files.length) dok.psiko = { disc, mbti, files, at: ps.at || Date.now(), by: me().id }; else delete dok.psiko;
      c.dok = dok; addLog(c, 'Mencatat formulir & hasil psikotest', [ok ? 'formulir terisi' : '', disc && 'DISC ' + disc, mbti && 'MBTI ' + mbti].filter(Boolean).join(' · '));
      rerender(); toast('Tersimpan'); }); },
  'tes-input': d => { const c = CD(d.id); modal('Hasil tes skill', `<div class="f"><label>Nilai (0–100)</label><input type="number" name="n" min="0" max="100" autofocus></div><div class="f"><label>Catatan</label><textarea name="c"></textarea></div><div class="f"><label>Lampiran hasil tes</label><input type="file" name="f"></div>`, 'Simpan', fd => { c.tes = { nilai: +fd.get('n') || 0, catatan: fd.get('c').trim(), file: ambilFile(fd, 'f'), at: Date.now() }; addLog(c, 'Mencatat hasil tes skill', `Nilai ${c.tes.nilai}`); rerender(); }); },
  'offer-new': d => { const c = CD(d.id), f = FP(c.fpkId), o = c.offer || {}, k = ofrCfg(), lama = c.offer;
    const L = n => (n || '').split('\n').map(x => x.trim()).filter(Boolean);
    modal(`${lama ? 'Edit offering' : 'Offering letter'} · ${esc(c.nama)}`, `${lama ? `<div class="alert ${lama.resp === 'terima' ? 'warn' : 'info'}" style="margin:0 0 4px">${lama.resp === 'terima' ? 'Kandidat sudah menandatangani versi sebelumnya. Setelah disimpan, tanda tangan kandidat dihapus dan kandidat perlu menandatangani ulang.' : 'Versi baru menggantikan surat sebelumnya; link offering ke kandidat tetap sama.'}</div>` : ''}
      <div class="fgrid"><div class="f"><label>Tanggal surat</label><input type="date" name="tglSurat" value="${TODAY}"></div><div class="f"><label>Status</label><select name="statusPeg">${opts(OFR_STATUS, OFR_STATUS.includes(o.statusPeg) ? o.statusPeg : 'Probation')}</select></div>
      <div class="f"><label>Periode (bulan)</label><input type="number" name="periode" min="0" value="${o.periode ?? o.durasi ?? 3}"><span class="hint">Kosongkan / 0 bila tanpa periode</span></div><div class="f"><label>Waktu mulai bekerja</label><input type="date" name="mulai" value="${o.mulai || ''}"><span class="hint">Kosongkan = "on confirmation"</span></div>
      <div class="f full"><label>Waktu kerja</label><input type="text" name="waktuKerja" value="${esc(o.waktuKerja || k.waktuKerja)}"></div>
      <div class="f"><label>Gaji pokok / bulan</label><input type="number" name="gajiPokok" step="10000" value="${o.gajiPokok ?? o.gaji ?? f.gajiMin}"><span class="hint">Kisaran FPK ${rp(f.gajiMin)} – ${rp(f.gajiMax)} (gross)</span></div>
      <div class="f"><label>Tunjangan jabatan / bulan</label><input type="number" name="tunjJabatan" step="10000" value="${o.tunjJabatan || ''}" placeholder="Kosongkan bila tidak ada"></div>
      <div class="f"><label>Tunjangan makan & transport</label><div class="inrow"><input type="number" name="tunjHarian" step="1000" value="${o.tunjHarian ?? 40000}" aria-label="Per hari"><input type="number" name="hariKerja" value="${o.hariKerja ?? 22}" aria-label="Jumlah hari"></div><span class="hint">Rupiah per hari × jumlah hari kerja</span></div>
      <div class="f full"><label>Benefit</label><textarea name="benefit" rows="3">${esc((Array.isArray(o.benefit) ? o.benefit : o.benefit ? [o.benefit] : k.benefit).join('\n'))}</textarea><span class="hint">Satu benefit per baris</span></div>
      <div class="f full"><label>Ketentuan umum</label><textarea name="ketentuan" rows="5">${esc((o.ketentuan || k.ketentuan).join('\n'))}</textarea><span class="hint">Satu poin per baris</span></div>
      <div class="f full"><label>Lampiran: job description ${esc(f.jabatan)}</label><textarea name="jobdesk" rows="6" placeholder="Satu poin per baris">${esc((o.jobdesk || f.jobdesc || []).join('\n'))}</textarea><span class="hint">Diambil dari FPK; perubahan di sini hanya untuk surat ini</span></div>
      <div class="f"><label>Batas konfirmasi</label><input type="date" name="batas" value="${o.resp === 'menunggu' && o.batas >= TODAY ? o.batas : addDays(TODAY, 3)}"></div></div>
      <p class="muted" style="margin:0;font-size:12.5px">Kop, penanda tangan, dan TTD HCGA diatur di Pengaturan TA.</p>`, lama ? 'Simpan & kirim ulang' : 'Buat & kirim', fd => {
      const pokok = +fd.get('gajiPokok') || 0, tj = +fd.get('tunjJabatan') || 0, th = +fd.get('tunjHarian') || 0, hk = +fd.get('hariKerja') || 0;
      if (!pokok) { toast('Isi gaji pokok'); return false; }
      const n = { tglSurat: fd.get('tglSurat') || TODAY, statusPeg: fd.get('statusPeg'), periode: +fd.get('periode') || 0, mulai: fd.get('mulai'), waktuKerja: fd.get('waktuKerja').trim(), gajiPokok: pokok, tunjJabatan: tj, tunjHarian: th, hariKerja: hk, gaji: pokok + tj + th * hk, benefit: L(fd.get('benefit')), durasi: +fd.get('periode') || 0,
        ketentuan: L(fd.get('ketentuan')), jobdesk: L(fd.get('jobdesk')), batas: fd.get('batas'), kop: { perusahaan: k.perusahaan, alamat: k.alamat, kota: k.kota, ttdNama: k.ttdNama, ttdJabatan: k.ttdJabatan, email: k.email, wa: k.wa },
        sentAt: Date.now(), resp: 'menunggu', ver: (lama?.ver || 1) + (lama ? 1 : 0), tok: lama?.tok, pdfLama: lama?.pdf?.id || lama?.pdfLama };
      if (lama) { const { ttd, tok, ...simpan } = lama; c.offerRiwayat = [...(c.offerRiwayat || []), simpan]; }
      c.offer = n; if (!n.tok) delete n.tok;
      addLog(c, lama ? `Merevisi offering letter (versi ${n.ver})` : 'Mengirim offering letter', rp(n.gaji)); save(); rerender(); setTimeout(() => TA_ACT['offer-send']({ id: c.id }), 150); }); },
  'offer-pdf': d => ofrPdf(CD(d.id), true),
  'offer-tolak-hc': d => { const c = CD(d.id); modal(`Kandidat menolak offering · ${esc(c.nama)}`, noteField('Alasan / hasil diskusi', true), 'Simpan', fd => { const n = fd.get('note').trim(); if (!n) return false; c.offer.resp = 'tolak'; c.offer.respAt = Date.now(); c.offer.alasanTolak = n; addLog(c, 'Kandidat menolak offering', n); save(); rerender(); }, true); },
  'offer-selamat': d => { const c = CD(d.id), f = FP(c.fpkId), t = taTpls().offeringTtd, v = { nama: c.nama, posisi: f.jabatan, link: fakeLink('o/' + c.id) };
    sendModal(`Offering bertanda tangan · ${esc(c.nama)}`, [{ ke: c.nama, hp: c.hp, email: c.email, ref: `os:${c.id}`, subjek: fillTpl(t.subjek, v), text: fillTpl(t.wa, v) }]); },
  'ofr-cetak': () => window.print(),
  'sig-hapus': (d, el) => { const cv = el.closest('.sigw').querySelector('canvas'); cv.getContext('2d').clearRect(0, 0, cv.width, cv.height); delete cv.dataset.isi; },
  'offer-send': d => { const c = CD(d.id), f = FP(c.fpkId); sendModal(`Offering · ${c.nama}`, [{ ke: c.nama, hp: c.hp, email: c.email, ref: `o:${c.id}`, subjek: fillTpl(S.taTpl.offering.subjek, { posisi: f.jabatan }), text: fillTpl(S.taTpl.offering.wa, { nama: c.nama, posisi: f.jabatan, mulai: c.offer.mulai ? fdl(c.offer.mulai) : 'on confirmation', batas: c.offer.batas ? fdl(c.offer.batas) : '-', link: fakeLink('o/' + c.id) }), extra: `<a class="btn sm" href="#/offer/${c.id}" data-act="mclose-nav" data-href2="#/offer/${c.id}">Lihat halaman kandidat</a>` }]); },
  'offer-tolak': d => { const c = CD(d.id); c.offer.resp = 'tolak'; c.offer.respAt = Date.now(); addLog(c, 'Kandidat menolak offering'); notifyHC('ta', `${c.nama} menolak offering ${FP(c.fpkId).jabatan}`, `#/kandidat/${c.id}`); rerender(); },
  'cand-join': d => { const c = CD(d.id), f = FP(c.fpkId);
    modal('Proses bergabung', `<p style="margin:0">Sistem akan:</p><ul class="soon"><li>Membuat akun <b>${esc(c.nama)}</b> (${esc(c.email)}) dan mengirim undangan login</li><li>Mengisi data kontrak: ${esc(c.offer.statusPeg)}, probation 3 bulan</li><li>Memulai onboarding LnD (pretest & daftar tugas) dengan mentor ${esc(user(f.userId).nama)}</li></ul><div class="f"><label>Tanggal mulai bekerja</label><input type="date" name="mulai" value="${c.offer.mulai || TODAY}"></div>`, 'Proses', fd => {
      const id = 'u' + uid(), mulai = fd.get('mulai') || c.offer.mulai || TODAY;
      S.users.push({ id, nama: c.nama, posisi: 'Staff', level: f.level, jabatan: f.jabatan, dept: f.dept, atasan: f.userId, email: c.email, akun: 'undangan', role: 'karyawan', company: f.company || 'Momiasi Indonesia', hp: c.hp || '' });
      Object.assign(krEnsure(user(id)), { statusKontrak: 'Probation', join: mulai, kontrakMulai: mulai, probAkhir: addDays(mulai, 90), kontrakAkhir: c.offer.statusPeg === 'PKWT' ? addDays(mulai, c.offer.durasi * 30) : null });
      c.userId = id; c.stage = 'bergabung'; addLog(c, 'Memproses bergabung');
      S.onb.push({ id: 'o' + uid(), userId: id, join: mulai, status: 'berjalan', pre: null, pemaparanAt: null, post: null, tasks: S.onbTmpl.map(k => ({ ...k, status: 'belum', note: '', file: '' })), log: [] });
      notify(f.userId, `${c.nama} bergabung ${fd(mulai)}, Anda sebagai mentor onboarding`, '#/lnd-tim');
      if (S.cands.filter(x => x.fpkId === f.id && x.stage === 'bergabung').length >= f.jumlah) { f.status = 'terpenuhi'; addLog(f, 'FPK terpenuhi'); }
      rerender(); toast('Akun dibuat & onboarding dimulai'); }); },
  'kontrak-edit': d => { const k = krEnsure(user(d.id)); ACT['kr-edit']({ id: k.id }); },
  'rv-remind': d => remindModal(krEnsure(user(d.u))),
  'rv-agenda': d => { const u = user(d.u), r = ensureReview(u), a = user(u.atasan);
    modal('Agenda final ' + (r.jenis === 'probation' ? 'probation' : 'PKWT'), `<div class="fgrid"><div class="f"><label>Tanggal</label><input type="date" name="tgl" value="${r.agenda?.tgl || addDays(TODAY, 3)}"></div>${wktField('jam', 'Jam', r.agenda?.jam || '10:00', 8 * 60, 17 * 60, 1)}<div class="f"><label>Mode</label><select name="mode">${opts(['Offline', 'Online'], r.agenda?.mode)}</select></div><div class="f"><label>Lokasi</label><input type="text" name="lokasi" value="${esc(r.agenda?.lokasi || 'Ruang Meeting 1, ' + KANTOR)}"></div></div><p class="muted" style="margin:0;font-size:12.5px">${esc(u.nama)} dan HC akan mendapat notifikasi. Setelah disimpan, buka link Google Calendar di langkah 4 untuk membuat undangan.</p>`, 'Jadwalkan', fd => {
      r.agenda = { tgl: fd.get('tgl'), jam: fd.get('jam'), mode: fd.get('mode'), lokasi: fd.get('lokasi'), at: Date.now() }; addLog(r, 'Menjadwalkan agenda final', `${hariTgl(r.agenda.tgl)} ${jam(r.agenda.jam)}`);
      notify(u.id, `Agenda final ${r.jenis === 'probation' ? 'probation' : 'PKWT'} Anda: ${fds(r.agenda.tgl)} ${jam(r.agenda.jam)} bersama ${a.nama}`, '#/lnd-tugas'); notifyHC('ta', `${a.nama} menjadwalkan agenda final ${u.nama}: ${fds(r.agenda.tgl)} ${jam(r.agenda.jam)}`, `#/review/${u.id}`); rerender(); toast('Agenda final dijadwalkan'); }); },
  'rv-decide': d => { const u = user(d.u), r = reviewFor(u);
    keputusanModal(u, r, 'Keputusan perusahaan', `<p class="muted" style="margin:0;font-size:12.5px">${r.perf ? `Rekomendasi atasan: ${esc(r.perf.rek)} · ${esc(r.perf.catatan)}` : 'Performance review atasan dilewati.'}</p>`, false); },
  'rv-close': d => { const u = user(d.u), r = ensureReview(u);
    keputusanModal(u, r, 'Tutup tanpa Performance Review', `<p class="muted" style="margin:0;font-size:12.5px">${esc(u.nama)} keluar dari daftar "Akan berakhir" dan langkah yang belum selesai tidak dikerjakan lagi. Data kontrak diperbarui sesuai keputusan dan review pindah ke tab Selesai dengan label Tanpa PR.</p>`, true); },
  'rv-skip': d => { const u = user(d.u), r = ensureReview(u);
    modal(`Lewati ${RV_KEY[d.k]}?`, `<p style="margin:0 0 12px">${esc(u.nama)} · langkah ini ditandai dilewati, tugas terkait hilang dari daftar tugas, dan langkah berikutnya bisa dikerjakan.</p>${noteField('Alasan', true)}`, 'Lewati', fd => {
      const al = fd.get('note').trim(); if (!al) { toast('Alasan wajib diisi'); return false; }
      r.skip = { ...(r.skip || {}), [d.k]: { by: me().id, at: Date.now(), alasan: al } }; addLog(r, `Melewati ${RV_KEY[d.k]}`, al); rerender(); toast(`${RV_KEY[d.k]} dilewati`); }); },
  'rv-unskip': d => { const u = user(d.u), r = reviewFor(u); if (!r || !rvSk(r, d.k)) return;
    const sk = { ...r.skip }; delete sk[d.k]; r.skip = sk; addLog(r, `Membatalkan lewati ${RV_KEY[d.k]}`); rerender(); toast(`${RV_KEY[d.k]} aktif lagi`); },
  'rv-reopen': d => { const u = user(d.u), r = S.reviews.filter(x => x.userId === u.id).slice(-1)[0]; if (!r || !r[d.k]) return;
    const kep = d.k === 'keputusan', siapa = { pfb: user(u.atasan).nama, ecr: u.nama, agenda: user(u.atasan).nama, perf: user(u.atasan).nama }[d.k];
    modal(`Buka ulang ${RV_KEY[d.k]}?`, `<p style="margin:0 0 12px">${kep ? `Review ${esc(u.nama)} kembali berjalan dan keputusan "${esc(r.keputusan.hasil)}" dibatalkan. <b>Data kontrak tidak dikembalikan otomatis</b>, sesuaikan lewat tombol Ubah kontrak.` : `Isian lama disimpan di riwayat dan ${esc(siapa)} bisa ${d.k === 'agenda' ? 'menjadwalkan' : 'mengisi'} ulang.`}</p>${noteField('Alasan', true)}`, 'Buka ulang', fd => {
      const al = fd.get('note').trim(); if (!al) { toast('Alasan wajib diisi'); return false; }
      if (kep && reviewFor(u)) { toast('Masih ada review lain yang berjalan untuk karyawan ini'); return false; }
      r.arsip = [...(r.arsip || []), { k: d.k, data: r[d.k], by: me().id, at: Date.now(), alasan: al }]; r[d.k] = null;
      if (kep) { r.status = 'berjalan'; r.tanpaPR = false; }
      addLog(r, `Membuka ulang ${RV_KEY[d.k]}`, al);
      if (!kep) notify(d.k === 'ecr' ? u.id : u.atasan, `${RV_KEY[d.k]} ${u.nama} dibuka ulang: ${al}`, d.k === 'ecr' ? '#/lnd-tugas' : `#/review/${u.id}`);
      save(); go(`#/review/${u.id}`); toast(`${RV_KEY[d.k]} dibuka ulang`); }, true); }
};
const addBulan = (s, n) => { const d = new Date(s + 'T00:00'), t = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + n); d.setDate(Math.min(t, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return addDays(iso(d), -1); };
const kepPeriode = kp => kp.mulai || kp.akhirBaru ? ` · ${kp.status ? kp.status + ' ' : ''}${kp.mulai ? fd(kp.mulai) : ''}${kp.akhirBaru ? ' – ' + fd(kp.akhirBaru) : kp.mulai ? ' (tanpa batas waktu)' : ''}` : kp.durasi ? ` · ${kp.durasi} bulan` : '';
function keputusanModal(u, r, title, info, tanpaPR) {
  const k = krEnsure(u), prob = r.jenis === 'probation', mulai0 = addDays(r.akhir, 1);
  modal(title, `<div class="f"><label>Keputusan</label><select name="h">${opts(prob ? ['Lulus probation', 'Perpanjang probation', 'Tidak lulus'] : ['Perpanjang kontrak', 'Diangkat karyawan tetap (PKWTT)', 'Tidak diperpanjang'])}</select></div>
    <div class="f" data-kp="lanjut"><label>Status setelah probation</label><select name="lanjut">${opts(['PKWT', 'PKWTT'])}</select></div>
    <div class="fgrid">
      <div class="f" data-kp="dur"><label>Durasi (bulan)</label><input type="number" name="dur" min="1" max="120" step="1" inputmode="numeric"></div>
      <div class="f" data-kp="mulai"><label>Kontrak mulai</label><input type="date" name="mulai" value="${mulai0}"></div>
      <div class="f" data-kp="akhir"><label data-kp="akhirL">Kontrak berakhir</label><input type="date" name="akhir"></div>
    </div>
    <p class="muted" data-kp="none" style="margin:0 0 12px;font-size:12.5px"></p>
    ${tanpaPR ? '' : `<div class="rvsum"><div class="rc-nh">Ringkasan penilaian</div><dl class="d">${rvRingkas(r).map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}${rvKesimpulan(r) ? `<dt>Kesimpulan</dt><dd>${esc(rvKesimpulan(r))}</dd>` : ''}</dl></div>`}
    ${noteField(tanpaPR ? 'Alasan tanpa PR' : 'Catatan', tanpaPR)}${info}`, tanpaPR ? 'Tutup review' : 'Simpan keputusan', fm => {
    const h = fm.get('h'), note = fm.get('note').trim(), lanjut = fm.get('lanjut'), m = fm.get('mulai'), e = fm.get('akhir'), mode = kpMode(h, lanjut);
    if (tanpaPR && !note) { toast('Alasan wajib diisi'); return false; }
    if (mode.mulai && !m) { toast('Isi tanggal mulai'); return false; }
    if (mode.akhir && (!e || e <= (mode.mulai ? m : r.akhir))) { toast(mode.mulai ? 'Tanggal berakhir harus setelah tanggal mulai' : 'Tanggal berakhir probation harus setelah ' + fd(r.akhir)); return false; }
    const dur = mode.akhir ? (+fm.get('dur') || Math.max(1, Math.round(daysBetween(mode.mulai ? m : r.akhir, e) / 30.4))) : 0;
    r.keputusan = { hasil: h, durasi: dur, catatan: note, at: Date.now(), by: me().id, ...(mode.mulai ? { mulai: m } : {}), ...(mode.akhir ? { akhirBaru: e } : {}), ...(h === 'Lulus probation' ? { status: lanjut } : {}) };
    r.status = 'selesai'; if (tanpaPR) r.tanpaPR = true;
    addLog(r, tanpaPR ? 'Menutup tanpa Performance Review' : 'Menetapkan keputusan', h + kepPeriode(r.keputusan) + (tanpaPR ? ' · ' + note : ''));
    if (h === 'Lulus probation') { k.statusKontrak = lanjut; k.kontrakMulai = m; k.kontrakAkhir = lanjut === 'PKWT' ? e : null; }
    if (h === 'Perpanjang probation') k.probAkhir = e;
    if (h === 'Perpanjang kontrak') { k.kontrakMulai = m; k.kontrakAkhir = e; }
    if (/PKWTT/.test(h)) { k.statusKontrak = 'PKWTT'; k.kontrakMulai = m; k.kontrakAkhir = null; }
    if (/Tidak/.test(h)) k.statusKontrak = 'Berakhir';
    notify(u.atasan, `Keputusan ${prob ? 'probation' : 'kontrak'} ${u.nama}: ${h}`, tanpaPR ? `#/review/${u.id}` : `#/pr/${r.id}`);
    save(); if (tanpaPR) { rerender(); toast(`${u.nama} ditutup tanpa PR · ${h}`); } else { go(`#/pr/${r.id}`); toast('Keputusan disimpan · report siap diunduh'); } }, tanpaPR);
  const f = $('#modal form'), q = x => f.querySelector(`[data-kp="${x}"]`);
  const sync = src => {
    const mode = kpMode(f.h.value, f.lanjut.value);
    q('lanjut').hidden = f.h.value !== 'Lulus probation';
    q('dur').hidden = !mode.akhir; q('mulai').hidden = !mode.mulai; q('akhir').hidden = !mode.akhir;
    q('akhirL').textContent = mode.mulai ? 'Kontrak berakhir' : 'Probation berakhir';
    if (src === 'h' || src === 'init') f.dur.value = mode.mulai ? 12 : 3;
    const base = mode.mulai ? f.mulai.value : addDays(r.akhir, 1), n = Math.round(+f.dur.value);
    if (mode.akhir && base && src !== 'akhir' && n > 0) f.akhir.value = addBulan(base, n);
    if (src === 'akhir' && base && f.akhir.value > base) f.dur.value = Math.max(1, Math.round(daysBetween(base, addDays(f.akhir.value, 1)) / 30.4));
    const none = q('none'); none.hidden = mode.akhir || mode.mulai;
    none.textContent = /Tidak/.test(f.h.value) ? `Status kontrak menjadi Berakhir. Hari kerja terakhir ${fd(r.akhir)}.` : '';
  };
  f.addEventListener('change', e => sync(e.target.name === 'h' || e.target.name === 'lanjut' ? 'h' : e.target.name));
  f.addEventListener('input', e => { if (e.target.type === 'date' || e.target.name === 'dur') sync(e.target.name); });
  sync('init');
}
const kpMode = (h, lanjut) => ({ mulai: h === 'Perpanjang kontrak' || /PKWTT/.test(h) || h === 'Lulus probation', akhir: h === 'Perpanjang kontrak' || h === 'Perpanjang probation' || (h === 'Lulus probation' && lanjut === 'PKWT') });
const scoreFrom = (fd, p, n) => [...Array(n)].map((_, i) => +fd.get(p + i) || null);
function scoreErr(s, c, rule) {
  const miss = s.map((v, i) => v ? null : i + 1).filter(Boolean);
  if (miss.length) return `Belum dinilai: nomor ${miss.join(', ')}.`;
  if (rule) { const need = s.map((v, i) => v <= 7 && (!c[i] || c[i] === '-') ? i + 1 : null).filter(Boolean); if (need.length) return `Nilai 1–7 wajib diberi catatan: nomor ${need.join(', ')}.`; }
  return '';
}
const TA_FORMS = {
  formulir: (fd, f) => { const { isi, psiko, ss, err } = fmAmbil(fd); if (err) return fmGagal(f, err);
    const c = CD(f.dataset.k); if (!c) return; const now = Date.now();
    c.dok = { ...(c.dok || {}), formulir: { isi, at: now, oleh: 'kandidat' }, psiko: { ...psiko, files: ss.map(x => fileRef(x)), at: now, oleh: 'kandidat' } };
    c.log.push({ t: now, by: null, act: 'Kandidat: mengisi formulir interview & psikotest', note: `DISC ${psiko.disc} · MBTI ${psiko.mbti}` });
    notifyHC('ta', `${c.nama} sudah mengisi formulir interview & psikotest`, `#/kandidat/${c.id}`); save(); rerender(); window.scrollTo(0, 0); },
  fpk: (fd, f) => {
    const L = n => fd.get(n).split('\n').map(x => x.trim()).filter(Boolean);
    const x = { company: fd.get('company'), dept: fd.get('dept'), jabatan: fd.get('jabatan').trim(), level: fd.get('level'), gajiMin: +fd.get('gajiMin') || 0, gajiMax: +fd.get('gajiMax') || 0, statusPeg: fd.get('statusPeg'), jumlah: +fd.get('jumlah') || 1, tesSkill: fd.get('tesSkill').trim(), deadline: fd.get('deadline'), tglMinta: fd.get('tglMinta') || TODAY, alasan: fd.get('alasan'), alasanKet: fd.get('alasanKet').trim(), jobdesc: L('jobdesc'), kualifikasi: L('kualifikasi'), umurMin: +fd.get('umurMin'), umurMax: +fd.get('umurMax'), pendidikan: fd.get('pendidikan').trim(), pengalaman: fd.get('pengalaman').trim(), tambahan: fd.get('tambahan').trim(), pertanyaan: L('pertanyaan'), tesList: L('tesList'), target: L('target') };
    const err = [];
    if (!x.jabatan) err.push('Jabatan wajib diisi.');
    if (!x.gajiMin || !x.gajiMax || x.gajiMax < x.gajiMin) err.push('Periksa kisaran gaji.');
    if (!x.alasanKet) err.push('Isi keterangan alasan permintaan.');
    if (!x.jobdesc.length) err.push('Isi minimal 1 job description.');
    if (x.pertanyaan.length < 10) err.push(`List pertanyaan interview user minimal 10 (sekarang ${x.pertanyaan.length}).`);
    if (err.length) { $('#formErr').innerHTML = `<div class="alert">${err.join('<br>')}</div>`; return; }
    const awal = fpkAwal(me()); if (awal === 'menunggu_manager') x.viaMgr = true;
    if (f.dataset.edit) return ajuSimpan('fpk', f.dataset.edit, { ...x, userId: me().id }, awal, null, `FPK ${x.jabatan}`);
    Object.assign(x, { id: 'f' + uid(), no: nextNo('FPK'), userId: me().id, status: awal, log: [] });
    addLog(x, 'Mengajukan'); S.fpk.push(x);
    if (awal === 'menunggu_manager') { notify(me().atasan, `${me().nama} mengajukan FPK ${x.jabatan}, menunggu persetujuan Anda`, `#/fpk/${x.id}`); const dg = delegasiAktif(me().atasan); if (dg) notify(dg, `(Delegasi) ${me().nama} mengajukan FPK ${x.jabatan}`, `#/fpk/${x.id}`); }
    else S.users.filter(u => u.level === 'Direktur').forEach(u => notify(u.id, `${me().nama} mengajukan FPK ${x.jabatan}`, `#/fpk/${x.id}`));
    save(); go(`#/fpk/${x.id}`); toast(awal === 'menunggu_manager' ? `FPK terkirim ke ${user(me().atasan).nama.split(' ')[0]} (Manager)` : 'FPK terkirim ke Direktur');
  },
  konfirmasi: (fd, f) => { const c = CD(f.dataset.c), i = c.invites.find(x => x.id === f.dataset.i); i.status = fd.get('r'); i.alasan = fd.get('alasan').trim(); i.respAt = Date.now(); if (i.status === 'hadir') i.gcal = true;
    c.log.push({ t: Date.now(), by: null, act: `Kandidat: ${INV_ST[i.status][0].toLowerCase()}${i.status === 'hadir' && i.cal ? ' · ditambahkan ke event Google Calendar' : ''}`, note: i.alasan });
    if (i.status !== 'hadir') kalBatal(c, i); else if (i.cal) kalSimpan(c, i);
    notifyHC('ta', `${c.nama}: ${INV_ST[i.status][0].toLowerCase()} (${JENIS_INV[i.jenis]} ${fds(i.tgl)})`, `#/kandidat/${c.id}`); i.iv.forEach(x => { if (!HCGA_IDS.includes(x)) notify(x, `${c.nama}: ${INV_ST[i.status][0].toLowerCase()} untuk ${JENIS_INV[i.jenis]} ${fds(i.tgl)}`, `#/kandidat/${c.id}`); });
    if (i.status === 'tolak') { c.stage = 'mundur'; c.alasanTolak = i.alasan || 'Tidak bersedia interview'; }
    rerender(); },
  'offer-resp': (fd, f) => { const c = CD(f.dataset.c), ttd = sigAmbil(f); if (!ttd) { $('#formErr').innerHTML = '<div class="alert">Gambar tanda tangan Anda di kotak terlebih dahulu.</div>'; return; } c.offer.ttd = ttd; c.offer.resp = 'terima'; c.offer.respAt = Date.now(); c.log.push({ t: Date.now(), by: null, act: 'Kandidat menyetujui & menandatangani offering', note: '' }); ofrPdf(c); notifyHC('ta', `${c.nama} menerima offering ${FP(c.fpkId).jabatan}`, `#/kandidat/${c.id}`); notify(FP(c.fpkId).userId, `${c.nama} menerima offering ${FP(c.fpkId).jabatan}`, `#/kandidat/${c.id}`); rerender(); },
  hrscore: (fd, f) => { const c = CD(f.dataset.id), s = scoreFrom(fd, 'h', F_HR.length), cm = F_HR.map((_, i) => (fd.get('hc' + i) || '').trim());
    const wajib = s.map((v, i) => i === HR_OPS && v == null ? 10 : v), notul = (fd.get('notulensi') || '').trim();
    const e = (!notul ? 'Isi notulensi interview.' : '') || scoreErr(wajib, cm) || (!fd.get('alasan').trim() ? 'Isi alasan keputusan.' : ''); if (e) { $('#formErr').innerHTML = `<div class="alert">${e}</div>`; return; }
    c.hr = { s, c: cm, notulensi: notul, rek: fd.get('rek'), alasan: fd.get('alasan').trim(), by: me().id, at: Date.now() }; addLog(c, 'Mengisi penilaian Interview HR', f1(hrAvg(c.hr)) + ' / 10'); save(); go(`#/kandidat/${c.id}`); toast('Penilaian HR tersimpan'); },
  uif: (fd, f) => { const c = CD(f.dataset.id), s = scoreFrom(fd, 'u', F_UIF.length), cm = F_UIF.map((_, i) => (fd.get('uc' + i) || '').trim());
    const e = scoreErr(s, cm, true) || (!fd.get('alasan').trim() ? 'Isi alasan keputusan.' : ''); if (e) { $('#formErr').innerHTML = `<div class="alert">${e}</div>`; return; }
    const ub = !!c.uif; c.uif = { s, c: cm, lanjut: fd.get('lanjut'), alasan: fd.get('alasan').trim(), by: me().id, at: Date.now(), tgl: lastInv(c, 'user')?.tgl || TODAY }; addLog(c, ub ? 'Mengubah User Interview Feedback' : 'Mengisi User Interview Feedback', `${f1(avg(s))} / 10 · ${c.uif.lanjut}`);
    notifyHC('ta', `User Interview Feedback ${c.nama}${ub ? ' diperbarui' : ''}: ${c.uif.lanjut}`, `#/kandidat/${c.id}`); save(); go(ub ? '#/lnd-tugas?f=riwayat' : '#/lnd-tugas'); toast(ub ? 'Perubahan disimpan' : 'Feedback terkirim ke HC'); },
  pfb: (fd, f) => { const r = RV(f.dataset.id), s = scoreFrom(fd, 'p', F_PROB.length), cm = F_PROB.map((_, i) => (fd.get('pc' + i) || '').trim());
    const e = scoreErr(s, cm, true); if (e) { $('#formErr').innerHTML = `<div class="alert">${e}</div>`; return; }
    const ub = !!r.pfb; r.pfb = { s, c: cm, keputusan: fd.get('kep'), by: me().id, at: Date.now() }; addLog(r, ub ? 'Mengubah probation feedback' : 'Mengisi probation feedback', fd.get('kep')); notifyHC('ta', `Probation feedback ${user(r.userId).nama}: ${fd.get('kep')}`, `#/review/${r.userId}`); save(); go(ub ? '#/lnd-tugas?f=riwayat' : '#/lnd-tugas'); toast(ub ? 'Perubahan disimpan' : 'Probation feedback terkirim'); },
  ecr: (fd, f) => { const r = RV(f.dataset.id), s = scoreFrom(fd, 'e', F_ECR_SCALE.length), cm = F_ECR_SCALE.map((_, i) => (fd.get('ec' + i) || '').trim()), open = [0, 1, 2, 3, 4].map(i => fd.get('o' + i).trim());
    let e = scoreErr(s, cm, false); if (!e && open.some(x => !x)) e = 'Lengkapi pertanyaan 6–10.'; if (!e && (!fd.get('alasan').trim() || !fd.get('saran').trim())) e = 'Isi alasan dan masukan untuk perusahaan.'; if (!e && !fd.get('stmt')) e = 'Centang pernyataan persetujuan.';
    if (e) { $('#formErr').innerHTML = `<div class="alert">${e}</div>`; return; }
    const ub = !!r.ecr; r.ecr = { s, c: cm, open, plan: fd.get('plan'), alasan: fd.get('alasan').trim(), saran: fd.get('saran').trim(), at: Date.now() }; addLog(r, (ub ? 'Mengubah ' : 'Mengisi ') + ecrNama(r), r.ecr.plan); notifyHC('ta', `${me().nama} ${ub ? 'mengubah' : 'mengisi'} ${ecrPendek(r).toLowerCase()}: ${r.ecr.plan}`, `#/review/${r.userId}`); save(); go(ub ? '#/lnd-tugas?f=riwayat' : '#/lnd-tugas'); toast(ub ? 'Perubahan disimpan' : 'Terima kasih, form terkirim'); },
  perf: (fd, f) => { const r = RV(f.dataset.id); if (!fd.get('positif').trim() || !fd.get('catatan').trim()) { $('#formErr').innerHTML = '<div class="alert">Isi hal positif dan catatan tambahan (rekomendasi durasi & kompensasi).</div>'; return; }
    const ub = !!r.perf; r.perf = { positif: fd.get('positif').trim(), perbaikan: fd.get('perbaikan').trim() || '-', rek: fd.get('rek'), catatan: fd.get('catatan').trim(), by: me().id, at: Date.now() }; addLog(r, ub ? 'Mengubah performance review' : 'Mengisi performance review', r.perf.rek); notifyHC('ta', `Hasil final ${user(r.userId).nama}${ub ? ' diperbarui' : ''}: ${r.perf.rek}`, `#/review/${r.userId}`); save(); go(ub ? '#/lnd-tugas?f=riwayat' : '#/lnd-tugas'); toast(ub ? 'Perubahan disimpan' : 'Hasil final terkirim ke HC'); },
  taofr: async (fd, f) => {
    const L = n => (fd.get(n) || '').split('\n').map(x => x.trim()).filter(Boolean), t = { ...(S.taTtd || {}) };
    try { for (const n of ['ttd', 'stempel']) { const x = fd.get(n); if (x && x.name) t[n] = await keDataUrl(x, n === 'ttd' ? 520 : 360); } }
    catch (e) { toast('Gambar tidak bisa dibaca, coba file PNG/JPG lain'); return; }
    S.taOffer = { perusahaan: fd.get('perusahaan').trim(), alamat: fd.get('alamat').trim(), kota: fd.get('kota').trim(), waktuKerja: fd.get('waktuKerja').trim(), email: fd.get('email').trim(), wa: fd.get('wa').trim(), benefit: L('benefit'), ketentuan: L('ketentuan'), ttdNama: fd.get('ttdNama').trim(), ttdJabatan: fd.get('ttdJabatan').trim() };
    S.taTtd = t; save(); rerender(); toast('Pengaturan offering disimpan'); },
  tameet: fd => { const v = (fd.get('meet') || '').trim().replace(/\?.*$/, '');
    if (v && !/^https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}$/.test(v)) { toast('Link harus berbentuk https://meet.google.com/abc-defg-hij'); return; }
    S.taMeet = v; save(); rerender(); toast(v ? 'Link Google Meet disimpan' : 'Link tetap dihapus · link dibuat per interview'); },
  tatpl: fd => { S.taTpl = taTpls(); Object.keys(S.taTpl).forEach(k => { if (fd.has(k + '_wa')) { S.taTpl[k].subjek = fd.get(k + '_subjek'); S.taTpl[k].wa = fd.get(k + '_wa'); } }); rerender(); toast('Template disimpan'); }
};
