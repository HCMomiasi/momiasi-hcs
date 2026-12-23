/* ===== icons ===== */
const IC = {
  right: '<path d="m9 6 6 6-6 6"/>',
  kanban: '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="10" rx="1.5"/><rect x="17" y="4" width="4" height="13" rx="1.5"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  trash: '<path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v5M14 11v5"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  bag: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  car: '<path d="M3 16v-4l2.2-5.2A1.5 1.5 0 0 1 6.6 6h10.8a1.5 1.5 0 0 1 1.4.8L21 12v4a1 1 0 0 1-1 1h-1M5 17H4a1 1 0 0 1-1-1M3 12h18M9 17h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  door: '<path d="M4 21h16M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17"/><path d="M14 12h.01"/>',
  check: '<path d="m9 11 3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  chart: '<path d="M4 20V11M10 20V5M16 20v-6M3 20h18"/>',
  sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  bell: '<path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  print: '<path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="7"/>',
  file: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5"/>',
  dl: '<path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11"/>',
  cup: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  grad: '<path d="M2 9.5 12 5l10 4.5L12 14z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9.5V15"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  auto: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
  chat: '<path d="M20 12a8 8 0 0 1-11.8 7L4 20l1-4A8 8 0 1 1 20 12z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  screen: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.6 3.6M6.6 6.6C3.7 8.4 2 12 2 12s3.5 7 10 7a9.6 9.6 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
/* kolom password + tombol lihat/sembunyikan */
const pwIn = attrs => `<div class="pwf"><input type="password" ${attrs}><button type="button" class="pwt" data-act="pw-lihat" aria-label="Lihat password" title="Lihat password" aria-pressed="false">${ic('eye')}</button></div>`;
const LOGO = () => `<img src="${LOGO_SRC}" alt="Momiasi">`;

const GROUPS = { adm: 'Administrasi', ga: 'Urusan Umum', ta: 'Akuisisi Talenta', perf: 'Performance Management', lnd: 'Pembelajaran & Pengembangan', kerja: 'Ruang Kerja', sys: 'Sistem' };
const NAV_ALL = {
  beranda: ['Beranda', 'home', null], persetujuan: ['Persetujuan', 'check', null], jadwal: ['Jadwal Saya', 'cal', null],
  dinas: ['Perjalanan Dinas', 'bag', 'ga'], mobil: ['Pemesanan Mobil', 'car', 'ga'], ruang: ['Ruang Rapat', 'door', 'ga'], konsumsi: ['Pengajuan Konsumsi', 'cup', 'ga'], aset: ['Permintaan Pembelian', 'box', 'ga'],
  'dash-ga': ['Dasbor', 'chart', 'ga'], 'dash-ta': ['Dasbor', 'chart', 'ta'], 'dash-lnd': ['Dasbor', 'chart', 'lnd'],
  karyawan: ['Data Karyawan', 'users', 'adm'], asm360: ['Asesmen 360°', 'target', 'adm'], 'ta-reminder': ['Pengingat Kontrak', 'bell', 'ta'],
  ta: ['Akuisisi Talenta', 'users', 'ta'],
  'ta-fpk': ['Permintaan Karyawan', 'file', 'ta'], 'ta-kandidat': ['Kandidat', 'users', 'ta'], 'ta-jadwal': ['Jadwal Wawancara', 'cal', 'ta'], 'ta-kontrak': ['Masa Percobaan & Kontrak', 'flag', 'ta'], 'ta-set': ['Pengaturan Talenta', 'sliders', 'ta'],
  'lnd-tugas': ['Tugas Saya', 'check', null], training: ['Pengajuan Pelatihan', 'grad', 'lnd'], 'lnd-tim': ['Tim Saya', 'users', 'lnd'],
  'lnd-onb': ['Orientasi Karyawan Baru', 'flag', 'lnd'], 'lnd-training': ['Progres Pelatihan', 'route', 'lnd'], 'lnd-360': ['Penilaian 360°', 'target', 'lnd'], 'lnd-survey': ['Survey', 'chat', 'lnd'], 'lnd-riwayat': ['Riwayat Pelatihan', 'file', 'lnd'], 'lnd-set': ['Pengaturan Pembelajaran', 'sliders', 'lnd'],
  kpi: ['KPI', 'chart', 'perf'], karir: ['Career Movement', 'route', 'perf'],
  pm: ['Papan Kanban', 'kanban', 'kerja'],
  kal: ['Kalender Tim', 'cal', 'kerja'],
  laporan: ['Laporan', 'chart', 'sys'], templat: ['Templat Pesan', 'mail', 'sys'], pengaturan: ['Pengaturan', 'sliders', 'sys']
};
const ROLE_NAV = {
  timkoor: ['beranda', 'lnd-tugas', 'dinas', 'mobil', 'ruang', 'konsumsi', 'aset', 'training'],
  koor: ['beranda', 'persetujuan', 'lnd-tugas', 'dinas', 'mobil', 'ruang', 'konsumsi', 'aset', 'ta-fpk', 'ta-kandidat', 'training', 'lnd-tim'],
  karyawan: ['beranda', 'lnd-tugas', 'dinas', 'mobil', 'ruang', 'konsumsi', 'aset', 'training'],
  baru: ['beranda', 'lnd-tugas', 'dinas', 'mobil', 'ruang', 'konsumsi', 'aset', 'training'],
  atasan: ['beranda', 'persetujuan', 'lnd-tugas', 'dinas', 'mobil', 'ruang', 'konsumsi', 'aset', 'ta-fpk', 'ta-kandidat', 'training', 'lnd-tim', 'kpi', 'karir'],
  direktur: ['beranda', 'persetujuan', 'lnd-tugas', 'dinas', 'mobil', 'ruang', 'konsumsi', 'aset', 'ta-fpk', 'ta-kandidat', 'training', 'lnd-tim', 'kpi', 'karir'],
  admin: ['beranda', 'persetujuan', 'lnd-tugas', 'pm', 'kal', 'karyawan', 'asm360', 'dash-ga', 'dinas', 'mobil', 'ruang', 'konsumsi', 'aset', 'dash-ta', 'ta-fpk', 'ta-kandidat', 'ta-jadwal', 'ta-kontrak', 'ta-reminder', 'ta-set', 'dash-lnd', 'lnd-onb', 'lnd-training', 'lnd-360', 'lnd-survey', 'lnd-riwayat', 'lnd-set', 'kpi', 'karir', 'laporan', 'templat'],
  superadmin: ['beranda', 'persetujuan', 'lnd-tugas', 'pm', 'kal', 'karyawan', 'asm360', 'dash-ga', 'dinas', 'mobil', 'ruang', 'konsumsi', 'aset', 'dash-ta', 'ta-fpk', 'ta-kandidat', 'ta-jadwal', 'ta-kontrak', 'ta-reminder', 'ta-set', 'dash-lnd', 'lnd-onb', 'lnd-training', 'lnd-360', 'lnd-survey', 'lnd-riwayat', 'lnd-set', 'kpi', 'karir', 'laporan', 'templat', 'pengaturan'],
  driver: ['jadwal']
};
const NAV = Object.fromEntries(Object.entries(ROLE_NAV).map(([r, ks]) => [r, ks.map(k => [k, NAV_ALL[k][0], NAV_ALL[k][1], NAV_ALL[k][2]])]));
const SOON = [];
const DASH = ['dash-ga', 'dash-ta', 'dash-lnd'];

/* ===== small components ===== */
const pill = s => { const [l, c] = ST[s] || [s, 'gray']; return `<span class="pill ${c}">${l}</span>`; };
const card = (title, body, aside, sub) => `<section class="card"><div class="card-h"><h2>${title}${sub ? ` <span class="sub">${sub}</span>` : ''}</h2>${aside || ''}</div>${body}</section>`;
const empty = t => `<div class="empty">${t}</div>`;
/* nama berkas yang bisa diklik (dibuka dari Storage di versi online); o = pemilik berkas */
const fileChip = (name, o, drive) => name ? `<span class="file${drive ? ' drive' : ''}" data-f="${esc(name)}"${o ? ` data-o="${o}"` : ''}${drive ? ` data-drive="${esc(drive)}" title="Tersimpan di Google Drive HC"` : ''}>${ic('file')}${esc(name)}</span>` : '';
/* referensi berkas yang disimpan di data; versi online menambahkan tautan Google Drive */
let fileRef = f => ({ file: f.name });
const fileList = (x, o) => x && x.files && x.files.length ? x.files.map(f => fileChip(f.file, o, f.drive)).join(' ') : fileChip(x && x.file, o);
const row = ({ href, tag, title, sub, right }) => `<div class="row" data-href="${href}" role="link" tabindex="0">${tag ? `<span class="tag">${tag}</span>` : ''}<span class="rm"><span class="rt">${title}</span><span class="rs">${sub}</span></span><span class="rr">${right || ''}</span></div>`;
const kv = (k, v, cls) => `<div class="kv ${cls || ''}"><span>${k}</span><span class="num">${v}</span></div>`;
const opts = (arr, sel) => arr.map(o => { const [v, l] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}" ${v === sel ? 'selected' : ''}>${esc(l)}</option>`; }).join('');
const timeOpts = (sel, from = 7 * 60, to = 21 * 60) => { let h = ''; for (let m = from; m <= to; m += 15) { const t = fromMin(m); h += `<option value="${t}" ${t === sel ? 'selected' : ''}>${jam(t)}</option>`; } return h; };
const userCell = id => { const u = user(id); return `<span class="ucl">${avHtml(u)}<span class="ucn">${esc(u.nama)}<span class="s">${esc(u.jabatan || '')}${u.dept ? ' · ' + esc(u.dept) : ''}</span></span></span>`; };

/* semua = true: daftar lengkap untuk dilihat seluruh tim HC; tanpa itu hanya yang boleh saya approve (antrian & angka) */
function pending(semua) {
  const m = me().id;
  const p = { atasan: S.trips.filter(t => dinasBoleh(t, m)), asetAtasan: apprMenunggu(m), dinas: [], pesan: [], finance: [], settle: [], mobil: [], ruang: [], ruangKons: [], aset: S.aset.filter(a => isHCGA() && apprBoleh(a, m)), asetProses: [], kons: [], konsAntar: [] };
  if (semua ? isHCGA() : hcBoleh('ga')) {
    p.dinas = S.trips.filter(t => t.status === 'menunggu_hcga');
    p.pesan = S.trips.filter(t => t.status === 'pemesanan');
    p.finance = S.trips.filter(t => t.status === 'finance');
    p.settle = S.trips.filter(t => t.status === 'settlement' || t.status === 'cek_kembali');
    p.mobil = S.cars.filter(c => c.status === 'menunggu_hcga');
    p.ruang = S.roomb.filter(b => b.status === 'menunggu_hcga');
    p.ruangKons = S.roomb.filter(b => b.status === 'disetujui' && b.konsumsi?.status === 'menunggu' && b.tanggal >= TODAY);
    p.aset = S.aset.filter(a => a.status === 'menunggu_hcga' || apprBoleh(a, m));
    p.asetProses = S.aset.filter(a => ['proses_beli', 'dipesan', 'diterima'].includes(a.status));
    p.kons = S.kons.filter(k => k.status === 'menunggu_hcga');
    p.konsAntar = S.kons.filter(k => k.status === 'dipesan');
  }
  return p;
}
function pendingCount() {
  const p = pending();
  const L = lndPending(), T = taPending();
  if (isHCGA()) return regPending().length + p.dinas.length + p.pesan.length + p.finance.length + p.settle.length + p.ruangKons.length + p.kons.length + p.aset.length + L.hc.length + L.piagam.length + T.hc.length + karirPendingHC().length;
  return p.atasan.length + p.asetAtasan.length + L.atasan.length + T.dir.length;
}

/* ===== trip rows / table ===== */
function tripRow(t, who) {
  const u = user(t.userId);
  return row({ href: `#/dinas/${t.id}`, tag: 'Dinas', title: `${esc(t.tujuan)} · ${esc(t.kegiatan)}`, sub: `${who ? esc(u.nama) + ' · ' : ''}${range(t.berangkat, t.pulang)} · ${t.no}`, right: tripPill(t) });
}
function tripTable(list, who) {
  if (!list.length) return empty('Belum ada data.');
  return `<div class="tw"><table class="t"><thead><tr><th>No.</th>${who ? '<th>Karyawan</th>' : ''}<th>Tujuan & kegiatan</th><th class="hide-sm">Tanggal</th><th class="r hide-sm">CA</th><th>Status</th></tr></thead><tbody>${list.map(t =>
    `<tr class="click" data-href="#/dinas/${t.id}"><td class="num">${t.no}</td>${who ? `<td>${userCell(t.userId)}</td>` : ''}<td>${esc(t.tujuan)}<span class="s">${esc(t.kegiatan)} · Kat. ${t.kategori}${t.peserta?.length ? ` · ${t.peserta.length + 1} orang` : ''}</span></td><td class="hide-sm num">${range(t.berangkat, t.pulang)}</td><td class="r num hide-sm">${t.kategori === 'B' ? (opsDisetujui(t) != null ? rp(opsDisetujui(t)) : '<span class="faint">reimburse</span>') : rp(t.ca)}</td><td>${tripPill(t)}</td></tr>`).join('')}</tbody></table></div>`;
}

/* ===== BERANDA ===== */
function salam() { const h = new Date().getHours(); return h < 11 ? 'Selamat pagi' : h < 15 ? 'Selamat siang' : h < 18 ? 'Selamat sore' : 'Selamat malam'; }

function myActivities(uid) {
  const out = [];
  S.trips.filter(t => t.userId === uid && !['selesai', 'ditolak', 'dibatalkan'].includes(t.status)).sort((a, b) => a.berangkat.localeCompare(b.berangkat)).forEach(t => out.push(tripRow(t)));
  S.cars.filter(c => c.userId === uid && c.tanggal >= TODAY && !['selesai', 'ditolak', 'dibatalkan'].includes(c.status)).sort((a, b) => (a.tanggal + a.mulai).localeCompare(b.tanggal + b.mulai)).forEach(c => out.push(carRow(c)));
  S.aset.filter(a => a.userId === uid && !['selesai', 'ditolak', 'dibatalkan'].includes(a.status)).forEach(a => out.push(asetRow(a)));
  S.kons.filter(k => k.userId === uid && !KS_DONE.includes(k.status)).sort((a, b) => (a.tanggal + a.jam).localeCompare(b.tanggal + b.jam)).forEach(k => out.push(konsRow(k)));
  S.roomb.filter(b => b.userId === uid && b.tanggal >= TODAY && !['hangus', 'selesai', 'ditolak', 'dibatalkan'].includes(roomState(b))).sort((a, b) => (a.tanggal + a.mulai).localeCompare(b.tanggal + b.mulai)).forEach(b => out.push(roomRow(b)));
  return out;
}
function carRow(c, who) {
  const a = c.assign;
  let sub = `${relDay(c.tanggal)} · ${carJam(c)}`;
  if (a?.type === 'kantor') sub += ` · ${veh(a.vehicleId).nama.split(' ').slice(-1)[0]} ${veh(a.vehicleId).plat} · ${a.driverId ? user(a.driverId).nama.split(' ')[0] : 'nyetir sendiri'}`;
  if (a?.type === 'eksternal') sub += ` · ${esc(a.vendor)}`;
  if (a?.type === 'umum') sub += ' · Transportasi umum';
  return row({ href: `#/mobil/${c.id}`, tag: 'Mobil', title: `${who ? esc(user(c.userId).nama) + ' → ' : ''}${esc(c.tujuan)}`, sub, right: pill(c.status) });
}
function roomRow(b, who) {
  const st = roomState(b);
  const btn = '';
  return row({ href: `#/ruang/${b.id}`, tag: 'Ruang', title: esc(b.judul), sub: `${who ? esc(user(b.userId).nama) + ' · ' : ''}${room(b.roomId).nama} · ${relDay(b.tanggal)} · ${jam(b.mulai)}–${jam(b.selesai)}`, right: btn + pill(st) });
}

function roomNow() {
  const n = nowMin();
  return S.rooms.map(r => {
    const list = S.roomb.filter(b => b.roomId === r.id && b.tanggal === TODAY && b.status === 'disetujui' && !['hangus', 'selesai'].includes(roomState(b))).sort((a, b) => a.mulai.localeCompare(b.mulai));
    const cur = list.find(b => toMin(b.mulai) <= n && n < toMin(b.selesai));
    const next = list.find(b => toMin(b.mulai) > n);
    let cls = '', t, s;
    if (cur) { cls = 'busy'; t = `Dipakai sampai ${jam(cur.selesai)}`; s = `${esc(cur.judul)} · ${esc(user(cur.userId).nama)}`; }
    else { t = 'Kosong'; s = next ? `Berikutnya ${jam(next.mulai)} · ${esc(next.judul)}` : 'Tidak ada jadwal lagi hari ini'; }
    return `<div class="rnow"><span class="ind ${cls}"></span><div class="rm"><b>${r.nama}</b> <span class="muted">· ${t}</span><div class="muted" style="font-size:12.5px">${s}</div></div><a class="btn sm" href="#/layar/${r.id}" title="Tampilan layar di depan ruangan">${ic('screen')}<span class="hide-sm">Layar</span></a></div>`;
  }).join('');
}

function vBeranda() {
  if (isHCGA() || isDir()) return vHome();
  const u = me();
  let h = `<div class="page-head"><div><h1>${salam()}, ${esc(u.nama.split(' ')[0])}</h1><p class="muted">${HARIL[new Date().getDay()]}, ${fdl(TODAY)}</p></div></div>
  <div class="quick"><a class="btn" href="#/dinas/baru">${ic('plus')} Perjalanan dinas</a><a class="btn" href="#/mobil/baru">${ic('plus')} Pesan mobil</a><a class="btn" href="#/ruang/baru">${ic('plus')} Pesan ruang meeting</a></div>`;
  {
    const yr = TODAY.slice(0, 4), my = S.trips.filter(t => t.userId === u.id || t.caPic === u.id);
    const tYr = my.filter(t => t.berangkat.slice(0, 4) === yr && !['ditolak', 'dibatalkan'].includes(t.status));
    const caO = my.filter(t => t.caPaidAt && ['siap', 'settlement'].includes(t.status));
    const rb = S.roomb.filter(b => b.userId === u.id && b.tanggal.slice(0, 7) === TODAY.slice(0, 7) && ['disetujui', 'menunggu_hcga'].includes(b.status));
    const team = S.persona === 'atasan' ? S.trips.filter(t => user(t.userId).atasan === u.id && t.berangkat.slice(0, 4) === yr && !['ditolak', 'dibatalkan'].includes(t.status)) : null;
    h += `<div class="tiles">${tile('Perjalanan dinas ' + yr, tYr.length, `${tYr.reduce((a, t) => a + allowance(t).days, 0)} hari dinas`)}${tile('CA belum di-settle', caO.length ? rpc(caO.reduce((a, t) => a + t.ca, 0)) : 'Rp 0', caO.length ? `${caO.length} perjalanan` : 'Semua beres', caO.length ? 'down' : '')}${tile('Booking ruang bulan ini', rb.length, `${rb.filter(b => b.tanggal >= TODAY).length} akan datang`)}${team ? tile('Dinas tim ' + yr, team.length, rpc(team.reduce((a, t) => a + (t.caPaidAt ? t.ca : 0), 0)) + ' CA') : tile('Booking mobil bulan ini', S.cars.filter(c => c.userId === u.id && c.tanggal.slice(0, 7) === TODAY.slice(0, 7)).length, '')}</div>`;
  }
  const apA = pending().asetAtasan;
  if (apA.length && !isHCGA()) h += card('Permintaan pembelian menunggu Anda', `<div class="list">${apA.map(a => asetRow(a, true)).join('')}</div>`, '', `${apA.length} pengajuan`);
  if (S.persona === 'atasan' || S.persona === 'koor') {
    const p = pending().atasan;
    h += card('Menunggu persetujuan Anda', p.length ? `<div class="list">${p.map(t => tripRow(t, true)).join('')}</div>` : empty('Tidak ada pengajuan yang menunggu.'), p.length ? '<a class="link" href="#/persetujuan">Buka persetujuan</a>' : '', p.length ? `${p.length} pengajuan` : '');
  }
  const mine = myActivities(u.id);
  h += `<div class="cols"><div>${card('Pengajuan & jadwal saya', mine.length ? `<div class="list">${mine.join('')}</div>` : empty('Belum ada pengajuan aktif.'))}</div><div>${card('Ruang meeting saat ini', roomNow(), '<a class="link" href="#/ruang">Lihat jadwal</a>')}</div></div>`;
  return h;
}

function vBerandaHCGA(mode) {
  const u = me(), p = pending();
  const todo = [
    ['Perjalanan dinas menunggu persetujuan HCGA', p.dinas.length, '#/persetujuan?tab=dinas'],
    ['Tiket, hotel & CA perlu diproses', p.pesan.length, '#/persetujuan?tab=pesan'],
    ['Reimburse ops visit perlu dibayar', p.finance.length, '#/persetujuan?tab=finance'],
    ['Settlement perlu diverifikasi', p.settle.length, '#/persetujuan?tab=settle'],
    ['Booking mobil perlu dijadwalkan', p.mobil.length, '#/mobil'],
    ['Booking ruang meeting perlu disetujui', p.ruang.length, '#/ruang'],
    ['Konsumsi meeting perlu disetujui', p.ruangKons.length, '#/persetujuan?tab=konsumsi'],
    ['Konsumsi mendadak perlu disetujui', p.kons.length, '#/persetujuan?tab=konsumsi'],
    ['Konsumsi sudah dipesan, perlu diantar', p.konsAntar.length, '#/persetujuan?tab=konsumsi'],
    ['Permintaan pembelian menunggu persetujuan', p.aset.length, '#/persetujuan?tab=aset'],
    ['Aset sedang dibeli / perlu diserahkan', p.asetProses.length, '#/aset'],
    ['Pengajuan training menunggu HC', lndPending().hc.length, '#/persetujuan?tab=training'],
    ['Pengajuan piagam', lndPending().piagam.length, '#/persetujuan?tab=piagam'],
    ['Tugas onboarding menunggu acc', myLndTasks().onbVerif.length, '#/lnd-tugas'],
    ['FPK menunggu persetujuan HCGA', taPending().hc.length, '#/persetujuan?tab=fpk'],
    ['Probation & kontrak berakhir ≤ 30 hari', S.users.filter(u => { const e = !sudahKeluar(u) && contractEnd(u); return e && daysBetween(TODAY, e) <= 30 && daysBetween(TODAY, e) >= -7 && !(S.reviews.find(r => r.userId === u.id && r.status === 'berjalan' && r.keputusan)); }).length, '#/ta-kontrak']
  ];
  const todoHtml = `<div class="list">${todo.map(([l, n, href]) => `<div class="row nw" data-href="${href}" role="link" tabindex="0"><span class="rm"><span class="rt" style="font-weight:500;white-space:normal">${l}</span></span><span class="rr"><b class="num" style="font-size:16px;${n ? '' : 'color:var(--faint)'}">${n}</b>${ic('right')}</span></div>`).join('')}</div>`;
  const carsToday = S.cars.filter(c => carAktifPada(c, TODAY) && !['ditolak', 'dibatalkan'].includes(c.status)).sort((a, b) => a.mulai.localeCompare(b.mulai));
  const roomsToday = S.roomb.filter(b => b.tanggal === TODAY && ['disetujui', 'menunggu_hcga'].includes(b.status)).sort((a, b) => a.mulai.localeCompare(b.mulai));
  const caOpen = S.trips.filter(t => t.caPaidAt && (tstat(t) === 'perlu_settle' || t.status === 'settlement'));
  const konsumsi = roomsToday.filter(b => b.konsumsi.jenis !== 'none' && b.status === 'disetujui');

  // ---- figures
  const m0 = monthKey(0), m1 = monthKey(1);
  const ca0 = caMonth(m0), ca1 = caMonth(m1);
  const delta = ca1 ? Math.round((ca0 - ca1) / ca1 * 100) : 0;
  const aktif = S.trips.filter(t => !['selesai', 'ditolak', 'dibatalkan'].includes(t.status));
  const caOpenSum = caOpen.reduce((a, t) => a + t.ca, 0);
  const H = roomHeat(4), occ = H.norm.flat().reduce((a, v) => a + v, 0) / H.norm.flat().length;
  const tiles = `<div class="tiles">
    ${tile('CA dinas dicairkan · ' + BULAN[+m0.slice(5) - 1], rpc(ca0), ca1 ? `${delta >= 0 ? '▲' : '▼'} ${Math.abs(delta)}% vs ${BULAN[+m1.slice(5) - 1]}` : '', delta > 0 ? 'up' : 'down')}
    ${tile('Perjalanan dinas berjalan', aktif.length, `${p.dinas.length + p.pesan.length + p.finance.length + p.settle.length} perlu tindakan HCGA`)}
    ${tile('CA belum di-settle', rpc(caOpenSum), `${caOpen.length} perjalanan`)}
    ${tile('Okupansi ruang meeting', Math.round(occ * 100) + '%', 'rata-rata jam kerja, 4 minggu')}
  </div>`;
  const months = [5, 4, 3, 2, 1, 0].map(monthKey);
  const trend = colChart(months.map(m => ({ label: BLN[+m.slice(5) - 1], value: caMonth(m), tip: `${BULAN[+m.slice(5) - 1]} ${m.slice(0, 4)}: ${rp(caMonth(m))}` })), rpc, v => v ? rpc(v).replace('Rp ', '') : '0');
  const depts = [...new Set(S.users.map(u => u.dept))].map(dp => { const ts = S.trips.filter(t => t.caPaidAt && t.berangkat.slice(0, 7) === m0 && user(t.userId).dept === dp); return { label: dp, value: ts.reduce((a, t) => a + t.ca, 0), sub: `${ts.length} perjalanan`, tip: `${dp}: ${rp(ts.reduce((a, t) => a + t.ca, 0))} · ${ts.length} perjalanan` }; }).filter(x => x.value).sort((a, b) => b.value - a.value);
  const stages = [
    ['Menunggu atasan', ['menunggu_atasan']], ['Menunggu HCGA', ['menunggu_hcga']], ['Tiket & CA', ['pemesanan']], ['Siap / sedang dinas', ['siap', 'dinas']], ['Settlement / Finance', ['perlu_settle', 'settlement', 'finance']]
  ].map(([l, st], i) => ({ label: l, value: aktif.filter(t => st.includes(tstat(t))).length, color: ORD[i], href: '#/dinas' }));
  const kmRows = S.vehicles.map(v => { const cs = S.cars.filter(c => c.status === 'selesai' && c.assign?.vehicleId === v.id && c.tanggal.slice(0, 7) === m0 && c.trip); const km = cs.reduce((a, c) => a + c.trip.odoEnd - c.trip.odoStart, 0); return { label: v.nama.replace(/^(Toyota|Daihatsu) /, ''), sub: v.plat, value: km, tip: `${v.nama} · ${km} km · ${cs.length} trip · BBM ${rp(cs.reduce((a, c) => a + c.trip.bbm, 0))}` }; });

  if (mode === 'ga') return `<div class="page-head"><div><div class="eyebrow">Urusan Umum</div><h1>Dasbor Urusan Umum</h1><p class="muted">Perjalanan dinas, mobil kantor, ruang meeting, konsumsi, dan permintaan pembelian.</p></div><a class="btn" href="#/laporan">${ic('chart')} Laporan lengkap</a></div>
  ${tiles}
  <div class="cols">
    <div>${card('CA perjalanan dinas dicairkan', `<div class="card-b">${trend}</div>`, '', '6 bulan terakhir')}
      ${card('Status perjalanan dinas berjalan', `<div class="card-b">${segBar(stages)}</div>`, '', `${aktif.length} pengajuan`)}
      ${card('CA dinas per departemen', `<div class="card-b">${hbar(depts, rpc)}</div>`, '', BULAN[+m0.slice(5) - 1])}</div>
    <div>${card('Kepadatan ruang meeting', `<div class="card-b">${heatCard(4)}</div>`, '<a class="link" href="#/ruang">Status sekarang</a>', '4 minggu terakhir')}
      ${card('Permintaan pembelian per kategori', `<div class="card-b">${hbar(asetByKat(m0), rpc)}</div>`, '<a class="link" href="#/aset">Semua</a>', BULAN[+m0.slice(5) - 1])}
      ${card('Jarak tempuh mobil kantor', `<div class="card-b">${hbar(kmRows, v => v.toLocaleString('id-ID') + ' km')}</div>`, '<a class="link" href="#/mobil">Booking mobil</a>', BULAN[+m0.slice(5) - 1])}</div>
  </div>`;

  const gaAct = p.dinas.length + p.pesan.length + p.finance.length + p.settle.length + p.mobil.length + p.ruang.length + p.ruangKons.length + p.kons.length + p.aset.length;
  const modCard = (href, grp, rows, draft) => `<a class="modcard" href="${href}"><div class="mh2"><span>${grp}</span>${draft ? '<span class="pill gray">Rancangan</span>' : ''}</div>${rows.map(([l, v]) => `<div class="kv"><span>${l}</span><b class="num">${v}</b></div>`).join('')}<span class="link">Buka dashboard →</span></a>`;
  return `<div class="page-head"><div><h1>${salam()}, ${esc(u.nama.split(' ')[0])}</h1><p class="muted">${HARIL[new Date().getDay()]}, ${fdl(TODAY)}</p></div></div>
  <div class="modcards">
    ${modCard('#/dash-ga', 'General Affairs & Admin', [['Perlu tindakan', gaAct], ['CA dicairkan ' + BLN[+m0.slice(5) - 1], rpc(ca0)], ['Okupansi ruang', Math.round(occ * 100) + '%']])}
    ${modCard('#/dash-ta', 'Talent Acquisition', [['Posisi terbuka', S.fpk.filter(f => f.status === 'mencari').reduce((a, f) => a + f.jumlah, 0)], ['Kandidat dalam proses', S.cands.filter(c => ['screening', 'hr', 'tes', 'user', 'offering'].includes(c.stage)).length], ['Kontrak berakhir ≤ 30 hari', S.users.filter(u => { const e = contractEnd(u); return e && daysBetween(TODAY, e) <= 30 && daysBetween(TODAY, e) >= 0; }).length]])}
    ${(() => { lndSyncAll(); const run = S.trainings.filter(t => ['disetujui', 'terlaksana'].includes(t.status)).length, al = Object.values(S.lndBudget).reduce((a, b) => a + b, 0), us = Object.keys(S.lndBudget).reduce((a, dp) => a + budgetUsed(dp), 0); return modCard('#/dash-lnd', 'Learning & Development', [['Training berjalan', run], ['Onboarding berjalan', S.onb.filter(o => o.status === 'berjalan').length], ['Budget terpakai', Math.round(us / al * 100) + '%']]); })()}
  </div>
  <div class="cols">
    <div>${card('Perlu tindakan', todoHtml)}
      ${card('CA belum diselesaikan', caOpen.length ? `<div class="list">${caOpen.map(t => row({ href: `#/dinas/${t.id}`, title: `${esc(user(t.userId).nama)} · ${esc(t.tujuan)}`, sub: `${t.no} · pulang ${fds(t.pulang)} · ${Math.max(0, daysBetween(t.pulang, TODAY))} hari lalu`, right: `<span class="num">${rp(t.ca)}</span>` })).join('')}</div>` : empty('Tidak ada CA yang menggantung.'))}</div>
    <div>${card('Mobil hari ini', carsToday.length ? `<div class="list">${carsToday.map(c => carRow(c, true)).join('')}</div>` : empty('Tidak ada perjalanan mobil hari ini.'), '<a class="link" href="#/mobil">Semua</a>')}
      ${card('Ruang meeting hari ini', roomsToday.length ? `<div class="list">${roomsToday.map(b => roomRow(b, true)).join('')}</div>` : empty('Belum ada booking hari ini.'), '<a class="link" href="#/ruang">Status</a>')}
      ${konsumsi.length ? card('Konsumsi disiapkan hari ini', `<div class="list">${konsumsi.map(b => row({ href: `#/ruang/${b.id}`, title: `${konsTeks(b.konsumsi)}`, sub: `${room(b.roomId).nama} · ${jam(b.mulai)} · ${esc(b.judul)}${b.konsumsi.catatan ? ' · ' + esc(b.konsumsi.catatan) : ''}` })).join('')}</div>`) : ''}</div>
  </div>`;
}

/* ===== DINAS ===== */
function vDinasList(q) {
  const all = (isHCGA() ? S.trips : S.trips.filter(t => t.userId === me().id || t.caPic === me().id || ikutDinas(t, me().id))).slice().sort((a, b) => b.berangkat.localeCompare(a.berangkat));
  const f = q.f || 'aktif';
  const groups = { aktif: all.filter(t => !['selesai', 'ditolak', 'dibatalkan'].includes(t.status)), selesai: all.filter(t => ['selesai', 'ditolak', 'dibatalkan'].includes(t.status)), semua: all };
  return `<div class="page-head"><div><h1>Perjalanan Dinas</h1><p class="muted">${isHCGA() ? 'Semua pengajuan perjalanan dinas karyawan.' : 'Pengajuan dinas, tiket, uang muka (CA), dan settlement Anda.'}</p></div><a class="btn primary" href="#/dinas/baru">${ic('plus')} Ajukan perjalanan dinas</a></div>
  <div class="tabs">${[['aktif', 'Berjalan'], ['selesai', 'Selesai & Ditolak'], ['semua', 'Semua']].map(([k, l]) => `<a href="#/dinas?f=${k}" class="${f === k ? 'on' : ''}">${l} <span class="c">${groups[k].length}</span></a>`).join('')}</div>
  ${fbar('dinas', { dept: isHCGA() })}
  <section class="card">${tripTable(groups[f], isHCGA())}</section>`;
}

function vDinasForm(q) {
  const u = pengaju(), at = user(u.atasan), ed = ajuEdit('dinas', q);
  const atasanLbl = u.atasan ? `${at.nama}` : 'HCGA';
  return `<a class="back" href="#/dinas">${ic('left')} Perjalanan dinas</a>
  <div class="page-head"><div><h1>${ed ? `Ubah Perjalanan Dinas <span class="faint num">${ed.no}</span>` : 'Ajukan Perjalanan Dinas'}</h1><p class="muted">Alur persetujuan: ${esc(atasanLbl)}${u.atasan ? ' (atasan) → HCGA' : ''}. Tiket & hotel dipesan oleh GA.${ed ? ' Setelah disimpan, persetujuan diulang dari awal.' : ''}</p></div></div>
  ${ed ? '' : untukBar()}
  <form class="cols-main" data-form="dinas" data-live="dinas" novalidate${ed ? ajuFormAttr(ed, dinasIsi(ed)) : ''}>
    <div class="card"><div class="card-b form">
      <fieldset class="fs"><div class="fs-t">Jenis perjalanan</div>
        <div class="choice">
          <label><input type="radio" name="kategori" value="A" checked><span><b>Kategori A · Dinas luar kota</b><span>Shooting di luar kota, event, seminar, awarding. Uang muka dicairkan dulu ke PIC.</span></span></label>
          <label><input type="radio" name="kategori" value="B"><span><b>Kategori B · Operational visit</b><span>Visit vendor, gudang, meeting client. Ajukan nominal bensin/makan beserta struknya; dibayar Finance setelah disetujui HCGA, tanpa settlement.</span></span></label>
        </div>
      </fieldset>
      <fieldset class="fs"><div class="fs-t">Tujuan & waktu</div>
        <div class="fgrid">
          <div class="f"><label for="kegiatan">Jenis kegiatan</label><select id="kegiatan" name="kegiatan">${opts(KEG.A)}</select></div>
          <div class="f" data-show="kegLain"><label for="kegLain">Sebutkan kegiatan</label><input type="text" id="kegLain" name="kegLain" placeholder="mis. Pameran dagang, training vendor"></div>
          <div class="f" data-show="A"><label for="wilayah">Wilayah</label><select id="wilayah" name="wilayah">${opts(Object.entries(WIL), 'prov')}</select></div>
          <div class="f" data-show="B"><label for="rateB">Kendaraan</label><select id="rateB" name="rateB">${opts(S.rateB.map(b => [b.id, `${b.kendaraan}${b.kategori.includes('cafe') ? ' · di cafe/resto' : ''}`]))}</select></div>
          <div class="f"><label for="tujuan">Kota tujuan</label><input type="text" id="tujuan" name="tujuan" placeholder="mis. Bandung" required></div>
          <div class="f" data-show="intl"><label for="negara">Negara</label><input type="text" id="negara" name="negara" placeholder="mis. Singapura"></div>
          <div class="f"><label for="berangkat">Tanggal berangkat</label><input type="date" id="berangkat" name="berangkat" value="${addDays(TODAY, 7)}"></div>
          <div class="f"><label for="pulang">Tanggal kembali</label><input type="date" id="pulang" name="pulang" value="${addDays(TODAY, 8)}"></div>
          <div class="f full"><label for="keperluan">Maksud perjalanan</label><textarea id="keperluan" name="keperluan" placeholder="Ceritakan singkat tujuan dan agenda perjalanan" required></textarea></div>
        </div>
      </fieldset>
      <fieldset class="fs"><div class="fs-t">Peserta</div>
        <p class="muted" style="margin:0 0 12px;font-size:13px">Anda tercatat sebagai PIC. Pergi bersama rekan? Tambahkan nama mereka di sini, jadi cukup Anda yang mengajukan. <span data-show="A">Uang saku tiap orang dihitung otomatis sesuai level jabatannya.</span><span data-show="B">Pilih klaim tiap orang: bensin saja, bensin + makan, atau makan saja (bila membonceng).</span></p>
        <input type="hidden" name="peserta" value=""><input type="hidden" name="bukti" value="{}">
        <div id="pesTbl"></div>
        <div class="fgrid" style="margin-top:12px">
          <div class="f"><label for="pesertaAdd">Tambah peserta</label><select id="pesertaAdd" data-noi18n></select></div>
        </div>
        <p class="hint" data-show="B" style="margin:10px 0 0">Isi nominal sesuai struk (maksimal sesuai tarif) dan lampirkan buktinya. Setelah disetujui atasan, HCGA memeriksa bukti lalu meneruskannya ke Finance untuk dibayar. Tidak ada settlement setelah kunjungan.</p>
      </fieldset>
      <fieldset class="fs"><div class="fs-t">Lokasi acara</div>
        <div class="f"><label for="alamat">Nama tempat / alamat acara</label>
          <div class="inrow"><input type="text" id="alamat" name="alamat" placeholder="mis. Trans Studio Mall Bandung"><button type="button" class="btn" data-act="geo-search">Cari di peta</button></div>
          <div id="geoRes" class="geores"></div>
        </div>
        <div class="mapbox"><div id="map" class="map" data-edit="1"${ed && ed.lokasi?.lat != null ? ` data-lat="${ed.lokasi.lat}" data-lng="${ed.lokasi.lng}"` : ''}></div><div class="maphint" id="coord">Klik peta untuk menaruh titik lokasi acara.</div></div>
        <div class="f"><label for="gmaps">Atau tempel link Google Maps</label><input type="text" id="gmaps" name="gmaps" placeholder="https://maps.google.com/..."><span class="hint">Titik ini dipakai GA untuk mencari hotel terdekat dari lokasi acara.</span></div>
        <input type="hidden" name="lat"><input type="hidden" name="lng">
      </fieldset>
      <fieldset class="fs" data-show="A"><div class="fs-t">Transportasi & akomodasi</div>
        <div class="fgrid">
          <div class="f"><label for="moda">Moda transportasi</label><select id="moda" name="moda">${opts(MODA, 'Kereta')}</select></div>
          <div class="f" data-show="modaKet"><label for="modaKet">Nama kendaraan <span class="faint">(opsional)</span></label><input type="text" id="modaKet" name="modaKet" placeholder="mis. KA Papandayan"></div>
          <div class="f" data-show="zona"><label for="zona">Zona perjalanan</label><select id="zona" name="zona">${opts(Object.entries(ZONA), 'z1')}</select><span class="hint" id="kelasHint"></span></div>
          <div class="f" data-show="modaLain"><label for="modaLain">Sebutkan transportasi</label><input type="text" id="modaLain" name="modaLain" placeholder="mis. Shuttle bandara, sewa mobil lokal"></div>
          <div class="f full" data-show="pulangPilih"><label>Kendaraan pulang</label><div class="choice row2"><label><input type="radio" name="pulangSama" value="1" checked><span><b>Sama dengan berangkat</b></span></label><label><input type="radio" name="pulangSama" value="0"><span><b>Beda kendaraan</b><span>mis. berangkat kereta, pulang travel</span></span></label></div></div>
          <div class="f" data-show="modaPulang"><label for="modaPulang">Moda pulang</label><select id="modaPulang" name="modaPulang">${opts(MODA.filter(m => m !== 'Tidak perlu tiket'), 'Travel')}</select></div>
          <div class="f" data-show="modaPulangKet"><label for="modaPulangKet">Nama kendaraan pulang <span class="faint">(opsional)</span></label><input type="text" id="modaPulangKet" name="modaPulangKet" placeholder="mis. Travel Bhinneka"></div>
          <div class="f" data-show="modaPulangLain"><label for="modaPulangLain">Sebutkan transportasi pulang</label><input type="text" id="modaPulangLain" name="modaPulangLain" placeholder="mis. Travel Cititrans, nebeng rekan"></div>
          <div class="f full"><label class="check"><input type="checkbox" name="hotel" checked> Perlu hotel</label></div>
          <div class="f" data-show="hotel"><label for="checkin">Check-in</label><input type="date" id="checkin" name="checkin"></div>
          <div class="f" data-show="hotel"><label for="malam">Jumlah malam</label><input type="number" id="malam" name="malam" min="1" max="30"><span class="hint" id="checkoutHint"></span></div>
          <div class="f full" data-show="hotel"><label for="hotelNote">Preferensi hotel</label><input type="text" id="hotelNote" name="hotelNote" placeholder="mis. bisa jalan kaki ke venue, ada parkir mobil"></div>
        </div>
      </fieldset>
      <fieldset class="fs" data-show="A"><div class="fs-t">Uang muka (cash advance)</div>
        <div class="fgrid"><div class="f"><label for="caPic">Penerima CA (PIC)</label><select id="caPic" name="caPic">${opts(S.users.filter(x => x.posisi !== 'Driver').map(x => [x.id, x.id === u.id ? `${x.nama} (${atasNama() ? 'pengaju' : 'saya'})` : x.nama]), u.id)}</select><span class="hint">Dana ditransfer ke PIC ini, yang nanti juga membuat settlement.</span></div></div>
        <div class="tw cat"><table class="t"><thead><tr><th style="width:34%">Kebutuhan</th><th>Keterangan</th><th class="r" style="width:150px">Nominal</th><th style="width:40px"></th></tr></thead><tbody id="caRows">${ed && ed.caItems?.length ? ed.caItems.map((x, i) => caRowHtml(x, !i)).join('') : caRowHtml({ jenis: CA_JENIS[0], ket: '', nominal: 0 }, true)}</tbody>
          <tfoot><tr><td colspan="2">Total CA diajukan</td><td class="r num" id="caTotal">Rp 0</td><td></td></tr></tfoot></table></div>
        <div><button type="button" class="btn sm" data-act="ca-add">${ic('plus')} Tambah kebutuhan</button></div>
      </fieldset>
      <div id="formErr"></div>
      <div class="form-foot"><a class="btn" href="${ed ? '#/dinas/' + ed.id : '#/dinas'}">Batal</a><button class="btn primary">${ed ? 'Simpan & ajukan ulang' : `Ajukan ke ${esc(u.atasan ? at.nama.split(' ')[0] : 'HCGA')}`}</button></div>
    </div></div>
    <aside class="card sum"><div class="card-h"><h2>Estimasi</h2></div><div class="card-b" id="sum"></div></aside>
  </form>`;
}
function caRowHtml(x, auto) {
  return `<tr ${auto ? 'data-auto="1"' : ''}><td><select name="caJenis" style="height:32px">${opts(CA_JENIS, x.jenis)}</select></td><td><input class="l" name="caKet" value="${esc(x.ket)}" placeholder="${auto ? 'Otomatis dari tarif' : 'mis. selisih harga tiket travel'}"></td><td><input name="caNom" type="number" min="0" step="1000" value="${x.nominal || ''}"></td><td>${auto ? '' : `<button type="button" class="ibtn" data-act="ca-del" title="Hapus">${ic('x')}</button>`}</td></tr>`;
}

function parseGmaps(s) {
  const m = s.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/) || s.match(/[?&](?:q|query|ll)=(-?\d+\.\d+),\s*(-?\d+\.\d+)/) || s.match(/^\s*(-?\d+\.\d+),\s*(-?\d+\.\d+)\s*$/);
  return m ? { lat: +m[1], lng: +m[2] } : null;
}

function tripFromForm(f) {
  const g = n => f.elements[n] ? f.elements[n].value : '';
  const kat = (f.querySelector('[name=kategori]:checked') || {}).value || 'A';
  const caItems = [...f.querySelectorAll('#caRows tr')].map(tr => ({ jenis: tr.querySelector('[name=caJenis]').value, ket: tr.querySelector('[name=caKet]').value.trim(), nominal: +tr.querySelector('[name=caNom]').value || 0 })).filter(x => x.nominal || x.ket);
  const lat = parseFloat(g('lat')), lng = parseFloat(g('lng'));
  return {
    userId: pengaju().id, kategori: kat, kegiatan: g('kegiatan') === 'Lainnya' ? g('kegLain').trim() : g('kegiatan'), kegPilih: g('kegiatan'),
    tujuan: g('tujuan').trim(), negara: g('negara').trim(), wilayah: g('wilayah'), rateB: g('rateB'), berangkat: g('berangkat'), pulang: g('pulang'), keperluan: g('keperluan').trim(),
    moda: g('moda') === 'Lainnya' ? (g('modaLain').trim() || 'Lainnya') : g('moda'), modaPilih: g('moda'), zona: g('zona'),
    modaKet: ['Tidak perlu tiket', 'Lainnya'].includes(g('moda')) ? '' : g('modaKet').trim(),
    ...(() => { const beda = g('moda') !== 'Tidak perlu tiket' && (f.querySelector('[name=pulangSama]:checked') || {}).value === '0'; return { modaPulangPilih: beda ? g('modaPulang') : '', modaPulang: !beda ? '' : g('modaPulang') === 'Lainnya' ? (g('modaPulangLain').trim() || 'Lainnya') : g('modaPulang') , modaPulangKet: beda && g('modaPulang') !== 'Lainnya' ? g('modaPulangKet').trim() : ''}; })(),
    hotel: !!(f.elements.hotel && f.elements.hotel.checked), hotelInfo: { checkin: g('checkin'), malam: +g('malam') || 0, note: g('hotelNote').trim() },
    lokasi: { alamat: g('alamat').trim(), lat: isNaN(lat) ? null : lat, lng: isNaN(lng) ? null : lng },
    caPic: g('caPic'), caItems, ca: caItems.reduce((a, x) => a + x.nominal, 0),
    peserta: g('peserta').split(',').filter(Boolean), klaim: f.dataset.klaim0 && !f.querySelector('#pesTbl select[data-klaim]') ? JSON.parse(f.dataset.klaim0) : Object.fromEntries([...f.querySelectorAll('#pesTbl select[data-klaim]')].map(s => [s.dataset.klaim, s.value])),
    nom: f.dataset.nom0 && !f.querySelector('#pesTbl input[data-nom]') ? JSON.parse(f.dataset.nom0) : [...f.querySelectorAll('#pesTbl input[data-nom]')].reduce((o, i) => { if (i.value !== '') (o[i.dataset.nom] = o[i.dataset.nom] || {})[i.dataset.j] = Math.max(0, +i.value || 0); return o; }, {}),
    bukti: JSON.parse(g('bukti') || '{}')
  };
}

const pesBFoot = rb => `<tfoot><tr><td colspan="2">Total · ${rb.n} orang × ${rb.days} hari<span class="s">maks. ${rp(rb.max)}</span></td><td class="r num">${rp(rb.ajuB)}</td><td class="r num">${rp(rb.ajuM)}</td><td class="r num">${rp(rb.aju)}</td><td></td></tr></tfoot>`;
function pesBHtml(t, rows, rb, nama, del, klaimSel) {
  const cell = (r, j, cap) => cap ? `<input type="number" class="nomi" data-nom="${r.id}" data-j="${j}" min="0" max="${cap}" step="1000" placeholder="0" value="${t.nom?.[r.id]?.[j] ?? ''}" aria-label="Nominal ${j} ${esc(r.nama)}"><span class="s">maks. ${rp(cap)}</span>` : '<span class="faint">–</span>';
  const bukti = r => `<div class="bkt">${(t.bukti?.[r.id] || []).map((n, i) => `<span class="file">${ic('file')}${esc(n)}<button type="button" class="ibtn" data-act="bukti-del" data-id="${r.id}" data-i="${i}" aria-label="Hapus ${esc(n)}" title="Hapus">${ic('x')}</button></span>`).join('')}<label class="btn sm" title="Lampirkan foto atau PDF struk">${ic('plus')} Bukti<input type="file" data-bukti="${r.id}" accept="image/*,application/pdf" multiple hidden></label></div>`;
  return `<div class="tw"><table class="t pes pesb"><thead><tr><th>Nama</th><th>Klaim</th><th class="r">Bensin (Rp)</th><th class="r">Makan (Rp)</th><th class="r">Diajukan</th><th>Bukti <span class="s">foto/PDF</span></th></tr></thead><tbody>${rows.map(r => `<tr><td>${nama(r)}<span class="s">${esc(r.posisi)}${r.id === me().id ? '' : ` · <a href="#" class="link" data-act="pes-del" data-id="${r.id}">Hapus</a>`}</span></td><td>${klaimSel(r)}</td><td class="r">${rb ? cell(r, 'bensin', r.bensin) : '–'}</td><td class="r">${rb ? cell(r, 'makan', r.makan) : '–'}</td><td class="r num"><b data-aju="${r.id}">${rb ? rp(r.aju) : '–'}</b></td><td>${bukti(r)}</td></tr>`).join('')}</tbody>${rb ? pesBFoot(rb) : ''}</table></div>
    <p class="hint" style="margin:8px 0 0">Nominal diisi sesuai struk, tidak boleh melebihi batas. Bukti (foto/PDF struk) wajib dilampirkan untuk setiap orang yang mengajukan.</p>`;
}
function pesertaRender(f, t, rb) {
  const isA = t.kategori === 'A', ids = tripOrang(t), me0 = t.userId;
  const rows = (rb ? rb.rows : ids.map(id => ({ id, nama: user(id).nama, posisi: lvOf(user(id)) })));
  const del = r => r.id === me0 ? '' : `<button type="button" class="ibtn" data-act="pes-del" data-id="${r.id}" aria-label="Hapus ${esc(r.nama)}" title="Hapus">${ic('x')}</button>`;
  const nama = r => `${esc(r.nama)}${r.id === me0 ? ' <span class="pill gray">PIC</span>' : ''}`;
  const klaimSel = r => `<select data-klaim="${r.id}" aria-label="Klaim ${esc(r.nama)}" style="height:32px;width:auto">${opts(Object.entries(REIMB), klaimOf(t, r.id))}</select>`;
  const nol = v => v ? rp(v) : '<span class="faint">–</span>';
  // ketik nominal: cukup perbarui angka supaya kolom yang sedang diketik tidak hilang fokus
  const sig = JSON.stringify([t.kategori, ids, t.klaim, t.bukti, t.rateB, rb && rb.days]);
  if (!isA && rb && f.dataset.pesSig === sig) {
    rb.rows.forEach(r => { const c = f.querySelector(`[data-aju="${r.id}"]`); if (c) c.textContent = rp(r.aju); });
    const ft = f.querySelector('#pesTbl tfoot'); if (ft) ft.outerHTML = pesBFoot(rb);
    return;
  }
  f.dataset.pesSig = sig;
  $('#pesTbl').innerHTML = isA ? `<div class="tw"><table class="t pes"><thead><tr><th>Nama</th><th>Level</th><th class="r">Uang saku / hari</th><th class="r">Subtotal</th><th style="width:40px"></th></tr></thead><tbody>${rows.map(r => `<tr><td>${nama(r)}</td><td>${esc(r.posisi)}</td><td class="r num">${rp(r.per || 0)}</td><td class="r num">${rp(r.total || 0)}</td><td>${del(r)}</td></tr>`).join('')}</tbody>${rb && rb.n > 1 ? `<tfoot><tr><td colspan="3">Total uang saku · ${rb.n} orang × ${rb.days} hari</td><td class="r num">${rp(rb.total)}</td><td></td></tr></tfoot>` : ''}</table></div>`
    : pesBHtml(t, rows, rb, nama, del, klaimSel);
  const sel = f.querySelector('#pesertaAdd');
  sel.innerHTML = `<option value="">Pilih karyawan…</option>` + S.users.filter(x => x.akun !== 'nonaktif' && x.akun !== 'menunggu' && x.posisi !== 'Driver' && !ids.includes(x.id)).sort((p, q) => p.nama.localeCompare(q.nama)).map(x => `<option value="${x.id}">${esc(x.nama)} · ${esc(x.posisi)}${x.dept && x.dept !== '-' ? ' · ' + esc(x.dept) : ''}</option>`).join('');
}
document.addEventListener('change', e => {
  const i = e.target; if (!i.matches || !i.matches('#pesTbl input[type=file][data-bukti]') || !i.files.length) return;
  const f = i.form, h = f.elements.bukti, m = JSON.parse(h.value || '{}');
  if ([...i.files].some(x => x.size > 10 * 1024 * 1024)) return;
  m[i.dataset.bukti] = [...(m[i.dataset.bukti] || []), ...[...i.files].map(x => x.name)]; h.value = JSON.stringify(m);
  setTimeout(() => liveDinas(f), 0);
});
function liveDinas(f, e) {
  let t = tripFromForm(f);
  const nm = e && e.target.name;
  if (nm === 'kategori') { f.elements.kegiatan.innerHTML = opts(KEG[t.kategori]); t = tripFromForm(f); }
  if (nm === 'berangkat' && t.pulang < t.berangkat) { f.elements.pulang.value = t.berangkat; t = tripFromForm(f); }
  if (nm === 'gmaps') { const p = parseGmaps(e.target.value); if (p) setPin(p.lat, p.lng, true); }
  if (e && e.target.id === 'pesertaAdd' && e.target.value) { f.elements.peserta.value = [...t.peserta, e.target.value].join(','); t = tripFromForm(f); }
  const valid = t.berangkat && t.pulang && t.pulang >= t.berangkat;
  const a = valid ? allowance(t) : { days: 0, per: 0, total: 0, label: '' };
  const rb = valid ? rombongan(t) : null;
  pesertaRender(f, t, rb);
  // hotel defaults follow dates until touched
  if (!f.elements.checkin.dataset.touched) f.elements.checkin.value = t.berangkat;
  if (!f.elements.malam.dataset.touched) f.elements.malam.value = Math.max(1, a.days - 1);
  t = tripFromForm(f);
  const isA = t.kategori === 'A';
  f.querySelectorAll('[data-show]').forEach(el => {
    const k = el.dataset.show;
    el.hidden = k === 'A' ? !isA : k === 'B' ? isA : k === 'intl' ? !(isA && t.wilayah === 'intl') : k === 'zona' ? !(perluTiket(t.modaPilih) || perluTiket(t.modaPulangPilih)) : k === 'kegLain' ? t.kegPilih !== 'Lainnya' : k === 'modaLain' ? t.modaPilih !== 'Lainnya' : k === 'pulangPilih' ? t.modaPilih === 'Tidak perlu tiket' : k === 'modaKet' ? ['Tidak perlu tiket', 'Lainnya'].includes(t.modaPilih) : k === 'modaPulangKet' ? !t.modaPulangPilih || t.modaPulangPilih === 'Lainnya' : k === 'modaPulang' ? !t.modaPulangPilih : k === 'modaPulangLain' ? t.modaPulangPilih !== 'Lainnya' : k === 'hotel' ? !t.hotel : false;
  });
  // auto allowance row
  const auto = f.querySelector('#caRows tr[data-auto]');
  if (auto) {
    const n = auto.querySelector('[name=caNom]');
    if (!n.dataset.touched) n.value = rb && isA ? rb.total : a.total;
    const k = auto.querySelector('[name=caKet]');
    if (!k.dataset.touched) k.value = !a.days ? '' : rb && rb.n > 1 ? `${rb.n} orang × ${a.days} hari` : `${a.days} hari × ${rp(a.per)}`;
  }
  t = tripFromForm(f);
  if (!isA) { t.hotel = false; }
  const kl = isA ? kelas(t) : null;
  const klp = isA && t.modaPulangPilih ? kelasM(t.modaPulangPilih, t.zona) : null;
  $('#kelasHint').textContent = [kl && `${t.modaPulangPilih ? 'Berangkat' : 'Kelas sesuai kebijakan'}: ${t.modaPilih} ${kl}`, klp && `Pulang: ${t.modaPulangPilih} ${klp}`].filter(Boolean).join(' · ');
  if (f.elements.modaKet) f.elements.modaKet.placeholder = 'mis. ' + (modaContoh(t.modaPilih) || 'nama kendaraan');
  if (f.elements.modaPulangKet) f.elements.modaPulangKet.placeholder = 'mis. ' + (modaContoh(t.modaPulangPilih) || 'nama kendaraan');
  const lm = f.querySelector('label[for=moda]'); if (lm) lm.textContent = t.modaPulangPilih ? 'Moda berangkat' : 'Moda transportasi';
  const co = t.hotelInfo.checkin && t.hotelInfo.malam ? addDays(t.hotelInfo.checkin, t.hotelInfo.malam) : '';
  $('#checkoutHint').textContent = co ? `Check-out ${fd(co)}` : '';
  $('#caTotal').textContent = rp(t.ca);
  let s = '';
  if (!valid) s = '<div class="alert">Tanggal kembali tidak boleh sebelum tanggal berangkat.</div>';
  else {
    s += `<div class="muted" style="font-size:12.5px;margin-bottom:8px">${esc(a.label)}</div>`;
    if (!isA) {
      s += kv('Peserta', `${rb.n} orang`) + kv('Jumlah hari', `${rb.days} hari`);
      if (rb.nB) s += kv(`Bensin maks. <small class="faint">${rp(rb.b.transport)} × ${rb.days} hari × ${rb.nB} orang</small>`, rp(rb.bensin));
      if (rb.nM) s += kv(`Makan maks. <small class="faint">${rp(rb.b.lunch)} × ${rb.days} hari × ${rb.nM} orang</small>`, rp(rb.makan));
      if (rb.nM && !rb.b.lunch) s += `<div class="alert" style="margin:6px 0">Tarif makan untuk kendaraan ${esc(rb.b.kendaraan)} masih Rp 0 di tabel tarif, jadi makan tidak diganti. HC bisa mengubahnya di Pengaturan → Tarif & kebijakan.</div>`;
      s += kv('Reimburse maksimal', rp(rb.max));
      s += kv('Nominal diajukan', rp(rb.aju), 'total');
      s += `<p class="muted" style="font-size:12px;margin:6px 0 0">Dibayar setelah kunjungan sesuai struk. Struk di atas batas hanya diganti sampai batas.</p>`;
    } else {
      s += kv('Jumlah hari', `${a.days} hari`);
      if (rb.n > 1) rb.rows.forEach(r => { s += kv(`${esc(r.nama.split(' ')[0])} <small class="faint">${esc(r.posisi)}</small>`, rp(r.total)); });
      s += kv(`Total daily allowance${rb.n > 1 ? ` · ${rb.n} orang` : ''}`, rp(rb.total), 'total');
    }
    s += `<div style="height:14px"></div>`;
    if (isA) {
      s += kv('Transportasi', t.modaPilih === 'Tidak perlu tiket' ? 'Tidak perlu' : modaTeks(t));
      s += kv('Hotel', t.hotel ? `${t.hotelInfo.malam} malam` : 'Tidak perlu');
      s += kv('Lokasi acara', t.lokasi.lat != null ? 'Titik sudah dipilih' : '<span style="color:var(--amber)">Belum ada titik</span>');
      s += `<p class="muted" style="font-size:12px;margin:6px 0 0">Tiket & hotel dibayar langsung perusahaan melalui GA, tidak masuk CA.</p>`;
    }
    if (isA) {
      s += `<div style="height:8px"></div>`;
      caItemsOf(t).filter(x => x.nominal).forEach(x => { s += kv(esc(x.jenis.replace(' (daily allowance)', '')), rp(x.nominal)); });
      s += kv(`CA ke ${esc(user(t.caPic).nama.split(' ')[0])}`, rp(t.ca), 'total');
    }
  }
  $('#sum').innerHTML = s;
}

/* ===== maps (Leaflet + OpenStreetMap) ===== */
let MAP = null, PIN = null;
function initMaps() {
  MAP = null; PIN = null;
  const el = document.getElementById('map') || document.getElementById('mapView');
  if (!el) return;
  if (IS_ARTIFACT || typeof L === 'undefined') { el.innerHTML = `<div class="empty">${IS_ARTIFACT ? 'Peta interaktif tidak tersedia di link prototype (aktif di file index.html & aplikasi final).' + (el.dataset.lat ? `<br>Titik tersimpan: ${(+el.dataset.lat).toFixed(5)}, ${(+el.dataset.lng).toFixed(5)}` : '<br>Tempel link Google Maps di kolom bawah untuk menyimpan titik lokasi.') : 'Peta tidak bisa dimuat (perlu koneksi internet).'}</div>`; el.style.height = 'auto'; return; }
  const lat = parseFloat(el.dataset.lat), lng = parseFloat(el.dataset.lng), has = !isNaN(lat);
  MAP = L.map(el, { scrollWheelZoom: false, attributionControl: true }).setView(has ? [lat, lng] : [-6.2, 106.82], has ? 15 : 11);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(MAP);
  if (has) setPin(lat, lng, false);
  if (el.dataset.edit) MAP.on('click', ev => setPin(ev.latlng.lat, ev.latlng.lng, false));
}
function setPin(lat, lng, fly) {
  if (!MAP) { const f = document.querySelector('form[data-form=dinas]'); if (f) { f.elements.lat.value = lat.toFixed(6); f.elements.lng.value = lng.toFixed(6); $('#coord').innerHTML = `Titik dipilih: ${lat.toFixed(5)}, ${lng.toFixed(5)} · <a href="${gmapsUrl(lat, lng)}" target="_blank" rel="noopener">lihat di Google Maps</a>`; } return; }
  if (PIN) PIN.setLatLng([lat, lng]); else PIN = L.circleMarker([lat, lng], { radius: 9, color: '#fff', weight: 3, fillColor: '#B0307F', fillOpacity: 1 }).addTo(MAP);
  if (fly) MAP.setView([lat, lng], 16);
  const f = document.querySelector('form[data-form=dinas]');
  if (f) {
    f.elements.lat.value = lat.toFixed(6); f.elements.lng.value = lng.toFixed(6);
    $('#coord').innerHTML = `Titik dipilih: ${lat.toFixed(5)}, ${lng.toFixed(5)} · <a href="${gmapsUrl(lat, lng)}" target="_blank" rel="noopener">lihat di Google Maps</a>`;
    liveDinas(f);
  }
}
const gmapsUrl = (lat, lng) => `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
const hotelNearUrl = (lat, lng) => `https://www.google.com/maps/search/hotel/@${lat},${lng},15z`;
function lokasiCard(t) {
  const l = t.lokasi;
  if (!l || (!l.alamat && l.lat == null)) return '';
  return card('Lokasi acara', `${l.lat != null ? `<div id="mapView" class="map sm" data-lat="${l.lat}" data-lng="${l.lng}"></div>` : ''}<div class="card-b"><div style="font-weight:550">${esc(l.alamat || 'Titik di peta')}</div>${l.lat != null ? `<div class="btns" style="margin-top:10px"><a class="btn sm" href="${gmapsUrl(l.lat, l.lng)}" target="_blank" rel="noopener">Buka di Google Maps</a><a class="btn sm" href="${hotelNearUrl(l.lat, l.lng)}" target="_blank" rel="noopener">Cari hotel terdekat</a></div>` : ''}</div>`);
}

const STEPS_A = ['Diajukan', 'Atasan', 'HCGA', 'Tiket & CA', 'Berangkat', 'Settlement', 'Pengembalian', 'Selesai'];
const STEPS_B = ['Diajukan', 'Atasan', 'HCGA', 'Kunjungan', 'Reimburse', 'Pengembalian', 'Selesai'];
/* ops visit sejak Des 2026: disetujui HCGA → Proses Finance → selesai. Pengajuan lama (reimburse menyusul) tetap memakai STEPS_B */
const STEPS_OPS = ['Diajukan', 'Atasan', 'HCGA', 'Proses Finance', 'Selesai'];
const opsLama = (t, st) => ['siap', 'dinas', 'perlu_settle', 'settlement', 'pengembalian', 'cek_kembali'].includes(st) || (st === 'selesai' && !t.settlement?.langsung);
function stepper(t) {
  const st = tstat(t), B = t.kategori === 'B', ops = B && !opsLama(t, st), STEPS = ops ? STEPS_OPS : B ? STEPS_B : STEPS_A;
  const idx = (ops ? { menunggu_atasan: 1, menunggu_hcga: 2, finance: 3, selesai: 5 } : B ? { menunggu_atasan: 1, menunggu_hcga: 2, siap: 3, dinas: 3, perlu_settle: 4, settlement: 4, pengembalian: 5, cek_kembali: 5, selesai: 7 } : { menunggu_atasan: 1, menunggu_hcga: 2, pemesanan: 3, siap: 4, dinas: 4, perlu_settle: 5, settlement: 5, pengembalian: 6, cek_kembali: 6, selesai: 8 })[st];
  const bad = st === 'ditolak' ? (t.rejectedAt === 'hcga' ? 2 : 1) : -1;
  return `<ol class="steps">${STEPS.map((s, i) => {
    let c = '';
    if (bad >= 0) c = i < bad ? 'done' : i === bad ? 'bad' : '';
    else c = i < idx ? 'done' : i === idx ? 'cur' : '';
    return `<li class="${c}">${i === bad ? 'Ditolak ' + s.toLowerCase() : s}</li>`;
  }).join('')}</ol>`;
}
function timeline(log) {
  if (!log || !log.length) return empty('Belum ada riwayat.');
  return `<ul class="tl">${log.slice().reverse().map(l => `<li class="${/Menolak|Membatalkan|revisi/i.test(l.act) ? 'neg' : ''}"><b>${l.by ? esc(user(l.by).nama) : 'Kandidat'}</b> ${esc(l.act[0].toLowerCase()+l.act.slice(1))}<small>${fdt(l.t)}</small>${l.note ? `<q>${esc(l.note)}</q>` : ''}</li>`).join('')}</ul>`;
}

function tripAction(t) {
  const m = me(), st = tstat(t);
  if (dinasBoleh(t, m.id)) {
    const giliran = t.appr?.length ? apprNow(t).uid : user(t.userId).atasan, sisa = t.appr?.length ? t.appr.filter(x => !x.at).length - 1 : 0;
    const lanjut = sisa ? `diteruskan ke ${esc(user(t.appr.filter(x => !x.at)[1].uid).nama)}${sisa > 1 ? ` (masih ${sisa} lapis)` : ''}` : 'diteruskan ke tim GA';
    const deleg = giliran !== m.id ? ` Anda menyetujui sebagai delegasi ${esc(user(giliran).nama)}.` : '';
    return `<div class="act amber"><div><b>Menunggu persetujuan Anda</b><p>Setelah disetujui, pengajuan ${lanjut}.${deleg}</p></div><div class="btns"><button class="btn danger" data-act="trip-reject" data-id="${t.id}">Tolak</button><button class="btn primary" data-act="trip-approve" data-id="${t.id}">Setujui</button></div></div>`;
  }
  if (isHCGA() && t.status === 'menunggu_hcga') {
    if (t.kategori === 'B') { const rb = rombongan(t); return `<div class="act amber"><div><b>Menunggu persetujuan HCGA</b><p>Sudah disetujui atasan. Periksa struk di tabel peserta. Diajukan <b>${rp(rb.aju)}</b>; setelah disetujui, lanjut ke Proses Finance.</p></div><div class="btns"><button class="btn danger" data-act="trip-reject" data-id="${t.id}">Tolak</button><button class="btn primary" data-act="trip-approve" data-id="${t.id}">Setujui</button></div></div>`; }
    return `<div class="act amber"><div><b>Menunggu persetujuan HCGA</b><p>Sudah disetujui atasan. Setelah disetujui, lanjut ke pemesanan tiket, hotel, dan pencairan CA.</p></div><div class="btns"><button class="btn danger" data-act="trip-reject" data-id="${t.id}">Tolak</button><button class="btn primary" data-act="trip-approve" data-id="${t.id}">Setujui</button></div></div>`;
  }
  if (t.status === 'finance') {
    const nom = rp(opsDisetujui(t)), nama = esc(user(t.userId).nama);
    return isHCGA() ? `<div class="act amber"><div><b>Proses Finance</b><p>Disetujui HCGA. Menunggu Finance mentransfer <b>${nom}</b> ke ${nama}. Klik selesai kalau sudah dibayar.</p></div><div class="btns"><button class="btn primary" data-act="trip-bayar" data-id="${t.id}">Selesai, sudah dibayar</button></div></div>`
      : `<div class="act"><div><b>Sedang diproses Finance</b><p>Reimburse <b>${nom}</b> sudah disetujui HCGA dan akan ditransfer ke ${t.userId === m.id ? 'Anda' : nama}.</p></div></div>`;
  }
  if (isHCGA() && t.status === 'pemesanan') {
    const k = kelas(t), a = allowance(t);
    const beda = modaBeda(t), needT = perluTiket(t.moda), needP = beda && perluTiket(t.modaPulang), kp = kelasPulang(t);
    const contoh = m => m === 'Pesawat' ? 'Garuda GA 832 · ' : 'KA Argo Bromo · ';
    return `<form class="act block" data-form="booking" data-id="${t.id}"><b>Pemesanan tiket, hotel & pencairan CA</b><p>Isi detail pemesanan. Karyawan akan langsung melihat e-ticket & voucher di halaman ini.${t.peserta?.length ? ` <b>Pesan untuk ${t.peserta.length + 1} orang:</b> ${tripOrang(t).map(x => esc(user(x).nama)).join(', ')}.` : ''}</p>
      <div class="fgrid" style="margin-top:14px">
        ${needT ? `<div class="f"><label>${beda ? 'Tiket berangkat · ' : 'Tiket '}${esc(t.moda.toLowerCase())}</label><input type="text" name="transport" placeholder="mis. ${t.modaKet ? esc(t.modaKet) + ' · ' : contoh(t.moda)}${k || 'Ekonomi'}" required><span class="hint">${t.modaKet ? `Diminta: <b>${esc(t.modaKet)}</b> · ` : ''}Kelas sesuai kebijakan: ${k || '-'}${beda ? ` · ${fds(t.berangkat)}` : ''}</span></div>
        <div class="f"><label>Kode booking${beda ? ' berangkat' : ''}</label><input type="text" name="kode" placeholder="mis. ABC123"></div>` : ''}
        ${needP ? `<div class="f"><label>Tiket pulang · ${esc(t.modaPulang.toLowerCase())}</label><input type="text" name="transportPulang" placeholder="mis. ${t.modaPulangKet ? esc(t.modaPulangKet) + ' · ' : contoh(t.modaPulang)}${kp || 'Ekonomi'}" required><span class="hint">${t.modaPulangKet ? `Diminta: <b>${esc(t.modaPulangKet)}</b> · ` : ''}Kelas sesuai kebijakan: ${kp || '-'} · ${fds(t.pulang)}</span></div>
        <div class="f"><label>Kode booking pulang</label><input type="text" name="kodePulang" placeholder="mis. XYZ789"></div>` : ''}
        ${beda && (needT !== needP) ? `<p class="hint full" style="margin:0">${needT ? `Pulang pakai ${esc(t.modaPulang.toLowerCase())}, tidak perlu tiket dari GA.` : `Berangkat pakai ${esc(t.moda.toLowerCase())}, tidak perlu tiket dari GA.`}</p>` : ''}
        ${t.hotel ? `<div class="f"><label>Hotel</label><input type="text" name="hotel" placeholder="Nama hotel · ${nights(t)} malam"><span class="hint">Check-in ${fds(hotelIn(t))}, ${nights(t)} malam${t.lokasi?.lat != null ? ` · <a href="${hotelNearUrl(t.lokasi.lat, t.lokasi.lng)}" target="_blank" rel="noopener">cari hotel dekat lokasi acara</a>` : ''}${t.hotelInfo?.note ? ' · ' + esc(t.hotelInfo.note) : ''}</span></div>` : ''}
        <div class="f"><label>Lampiran (e-ticket, voucher)</label><input type="file" name="files" multiple></div>
        <div class="f full"><label class="check"><input type="checkbox" name="cair" checked> CA sebesar <b class="num">${rp(t.ca)}</b> sudah ditransfer ke ${esc(user(t.caPic || t.userId).nama)}</label></div>
      </div>
      <div class="form-foot"><button class="btn primary">Simpan & tandai siap berangkat</button></div></form>`;
  }
  const lewatiBtn = isSuper() && t.kategori === 'B' && t.status === 'siap' ? `<button class="btn" data-act="tanpa-reimb" data-id="${t.id}">Selesaikan tanpa reimburse</button>` : '';
  if (lewatiBtn && t.userId !== m.id) return `<div class="act"><div><b>${st === 'perlu_settle' ? 'Menunggu reimburse dari karyawan' : st === 'dinas' ? 'Sedang kunjungan' : `Disetujui · kunjungan ${relDay(t.berangkat).toLowerCase()}`}</b><p>Bila kunjungan ini tidak ada biaya yang perlu diganti, Super Admin bisa langsung menyelesaikannya.</p></div><div class="btns">${lewatiBtn}</div></div>`;
  if (t.kategori === 'B' && t.userId === m.id && t.status === 'siap') {
    const rb = rombongan(t);
    if (st === 'siap' || st === 'dinas') return `<div class="act"><div><b>${st === 'siap' ? `Disetujui · kunjungan ${relDay(t.berangkat).toLowerCase()}` : 'Sedang kunjungan'}</b><p>Simpan struk ${[rb.nB && 'bensin', rb.nM && 'makan'].filter(Boolean).join(' & ')}. Setelah kunjungan, ajukan reimburse (maks. ${rp(rb.max)}).</p></div><div class="btns">${lewatiBtn}<button class="btn" data-act="settle-open" data-id="${t.id}">Ajukan reimburse</button></div></div>`;
    return `<div class="act amber"><div><b>Kunjungan selesai, ajukan reimburse</b><p>Lampirkan struk (foto atau PDF). Yang diganti sesuai struk, maksimal ${rp(rb.max)}.</p></div><div class="btns">${lewatiBtn}<button class="btn primary" data-act="settle-open" data-id="${t.id}">Ajukan reimburse</button></div></div>`;
  }
  if ((t.userId === m.id || t.caPic === m.id) && t.status === 'siap') {
    if (st === 'siap') return `<div class="act"><div><b>Siap berangkat ${relDay(t.berangkat).toLowerCase()}</b><p>Tiket & CA sudah siap. Settlement bisa diajukan setelah perjalanan selesai.</p></div><div class="btns"><a class="btn" href="#/sppd/${t.id}">${ic('print')} Cetak SPPD</a><button class="btn" data-act="settle-open" data-id="${t.id}">Ajukan settlement</button></div></div>`;
    return `<div class="act amber"><div><b>${st === 'dinas' ? 'Sedang dinas' : 'Perjalanan selesai, ajukan settlement'}</b><p>Lampirkan bukti pengeluaran. Selisih dengan CA dihitung otomatis.</p></div><div class="btns"><button class="btn primary" data-act="settle-open" data-id="${t.id}">Ajukan settlement</button></div></div>`;
  }
  if (t.status === 'pengembalian' && (t.userId === m.id || t.caPic === m.id)) return kembaliForm(t);
  if (t.status === 'pengembalian') return `<div class="act"><div><b>Menunggu konfirmasi pengembalian dana</b><p>${esc(user(t.userId).nama)} memilih apakah ada dana perdin yang dikembalikan.</p></div></div>`;
  if (t.status === 'cek_kembali' && isHCGA()) return `<div class="act amber"><div><b>Pengembalian dana menunggu verifikasi</b><p>${esc(user(t.userId).nama)} mengembalikan <b>${rp(t.kembali.nominal)}</b>. Cek bukti transfer dan mutasi rekening.</p></div><div class="btns"><button class="btn" data-act="kembali-revisi" data-id="${t.id}">Minta revisi</button><button class="btn primary" data-act="kembali-ok" data-id="${t.id}">Dana diterima</button></div></div>`;
  if (t.status === 'cek_kembali') return `<div class="act"><div><b>Pengembalian ${rp(t.kembali.nominal)} terkirim</b><p>Menunggu HCGA memastikan dana sudah masuk.</p></div></div>`;
  if (isHCGA() && t.status === 'settlement' && t.kategori === 'B') {
    const h = reimbHitung(t);
    return `<div class="act amber"><div><b>Reimburse menunggu verifikasi</b><p>Periksa struk. Dibayar ke ${esc(user(t.userId).nama)}: <b>${rp(h.bayar)}</b>${h.potong ? ` (struk ${rp(h.potong)} di atas batas tarif)` : ''}.</p></div><div class="btns"><button class="btn" data-act="settle-revise" data-id="${t.id}">Minta revisi</button><button class="btn primary" data-act="settle-verify" data-id="${t.id}">Verifikasi</button></div></div>`;
  }
  if (isHCGA() && t.status === 'settlement') {
    const diff = t.ca - settleTotal(t);
    return `<div class="act amber"><div><b>Settlement menunggu verifikasi</b><p>${diff > 0 ? `Sisa CA ${rp(diff)}; karyawan mengembalikannya di tahap berikutnya.` : diff < 0 ? `Perusahaan membayar kekurangan ${rp(-diff)} ke karyawan.` : 'Realisasi sama dengan CA.'}</p></div><div class="btns"><button class="btn" data-act="settle-revise" data-id="${t.id}">Minta revisi</button><button class="btn primary" data-act="settle-verify" data-id="${t.id}">Verifikasi</button></div></div>`;
  }
  if (t.userId === m.id && ['menunggu_atasan', 'menunggu_hcga'].includes(t.status)) {
    return `<div class="act"><div><b>${ST[t.status][0]}</b><p>Anda akan mendapat notifikasi saat ada keputusan.</p></div><div class="btns"><button class="btn danger" data-act="trip-cancel" data-id="${t.id}">Batalkan pengajuan</button></div></div>`;
  }
  return '';
}

/* sisa CA setelah settlement (luar kota) jadi saran nominal pengembalian */
const sisaCA = t => t.kategori === 'A' && t.settlement ? Math.max(0, t.ca - settleTotal(t)) : 0;
function kembaliForm(t) {
  const k = t.kembali || {}, sisa = sisaCA(t), ya = k.nominal != null || sisa > 0;
  return `<form class="act amber kmb" data-form="kembali" data-id="${t.id}" data-live="kembali" novalidate><div style="flex:1;min-width:0"><b>Ada dana perdin yang dikembalikan?</b>
    <p>${sisa ? `Dari settlement, sisa CA yang belum terpakai <b>${rp(sisa)}</b>.` : 'Misalnya dinas diperpendek, batal sebagian, atau ada kelebihan transfer.'}${k.revisi ? `<br><span style="color:var(--red)">HCGA meminta revisi: ${esc(k.revisi)}</span>` : ''}</p>
    <div class="choice row2"><label><input type="radio" name="ada" value="ya"${ya ? ' checked' : ''}><span><b>Ya, ada pengembalian</b></span></label><label><input type="radio" name="ada" value="tidak"${ya ? '' : ' checked'}><span><b>Tidak ada</b></span></label></div>
    <div class="fgrid" data-kmb style="margin-top:12px"${ya ? '' : ' hidden'}>
      <div class="f"><label for="kNom">Nominal dikembalikan (Rp)</label><input type="number" id="kNom" name="nominal" min="1000" step="1000" value="${k.nominal ?? (sisa || '')}"></div>
      <div class="f"><label for="kBukti">Bukti transfer (foto/PDF)</label><input type="file" id="kBukti" name="bukti" accept="image/*,application/pdf" style="border:0;padding:0;height:auto">${k.bukti ? `<span class="hint">Terlampir: ${esc(k.bukti)}</span>` : ''}</div>
      <div class="f full"><label for="kAlasan">Kenapa dikembalikan</label><textarea id="kAlasan" name="alasan" placeholder="mis. Sisa CA, dinas dipersingkat 1 hari">${esc(k.alasan || '')}</textarea></div>
      <p class="hint full" style="margin:0">Transfer ke rekening perusahaan, lalu lampirkan bukti transfernya di sini.</p>
    </div>
    <div id="formErr"></div></div>
    <div class="btns" style="align-self:flex-end"><button class="btn primary">Kirim</button></div></form>`;
}
function liveKembali(f) { f.querySelector('[data-kmb]').hidden = (f.querySelector('[name=ada]:checked') || {}).value !== 'ya'; }
function settleForm(t) {
  if (t.kategori === 'B') {
    const rb = rombongan(t), items = t.settlement?.items?.length ? t.settlement.items
      : t.nom || t.bukti ? rb.rows.flatMap(r => [['bensin', r.ajuB, r.bensin], ['makan', r.ajuM, r.makan]].filter(([, v, cap]) => cap && v).map(([j, v], k) => ({ j, ket: `${j === 'makan' ? 'Makan' : 'Bensin'} · ${r.nama}`, nominal: v, bukti: r.bukti[k] || r.bukti[0] || '' })))   // dari nominal & bukti saat pengajuan
      : [...(rb.nB ? ['bensin'] : []), ...(rb.nM ? ['makan'] : [])].map(j => ({ j, ket: '', nominal: '', bukti: '' }));
    return `<form class="card" data-form="settle" data-id="${t.id}" data-live="settle" data-b="1" id="settleForm"><div class="card-h"><h2>Reimburse</h2><span class="sub">Maksimal <b class="num">${rp(rb.max)}</b></span></div>
    <div class="tw"><table class="t"><thead><tr><th style="width:130px">Jenis</th><th>Keterangan</th><th class="r">Nominal struk</th><th>Struk (foto/PDF)</th><th></th></tr></thead><tbody id="sRows">${items.map(x => settleRowHtml(x, t)).join('')}</tbody></table></div>
    <div class="card-b"><button type="button" class="btn sm" data-act="settle-add">${ic('plus')} Tambah struk</button>
      <div style="max-width:380px;margin-left:auto" id="sSum"></div>
      <div class="form-foot"><button type="button" class="btn" data-act="settle-close">Batal</button><button class="btn primary">Kirim ke HCGA</button></div>
    </div></form>`;
  }
  const a = allowance(t);
  const items = t.settlement?.items?.length ? t.settlement.items : caItemsOf(t).map(x => ({ ket: x.jenis.replace(' (daily allowance)', '') + (x.ket ? ' · ' + x.ket : ''), nominal: x.nominal, bukti: '' }));
  return `<form class="card" data-form="settle" data-id="${t.id}" data-live="settle" id="settleForm"><div class="card-h"><h2>Settlement</h2><span class="sub">CA diterima <b class="num">${rp(t.ca)}</b></span></div>
    <div class="tw"><table class="t"><thead><tr><th>Keterangan</th><th class="r">Nominal</th><th>Bukti</th><th></th></tr></thead><tbody id="sRows">${items.map(settleRowHtml).join('')}</tbody></table></div>
    <div class="card-b"><button type="button" class="btn sm" data-act="settle-add">${ic('plus')} Tambah baris</button>
      <div style="max-width:360px;margin-left:auto" id="sSum"></div>
      <div class="form-foot"><button type="button" class="btn" data-act="settle-close">Batal</button><button class="btn primary">Kirim ke HCGA</button></div>
    </div></form>`;
}
const jenisReimb = t => { const r = rombongan(t); return { ...(r.nB ? { bensin: 'Bensin' } : {}), ...(r.nM ? { makan: 'Makan' } : {}) }; };
function settleRowHtml(x, t) {
  const B = t && t.kategori === 'B';
  return `<tr>${B ? `<td><select name="j" style="height:32px">${opts(Object.entries(jenisReimb(t)), x.j || Object.keys(jenisReimb(t))[0])}</select></td>` : ''}<td><input class="l" name="ket" value="${esc(x.ket)}" placeholder="${B ? 'mis. Pertamax SPBU Pasteur' : 'mis. Taksi bandara'}"></td><td><input name="nominal" type="number" min="0" step="1000" value="${x.nominal || ''}"></td><td><input type="file" name="bukti" accept="image/*,application/pdf" style="border:0;padding:0;height:auto;text-align:left;min-width:160px">${x.bukti ? `<span class="s">${esc(x.bukti)}</span>` : ''}</td><td><button type="button" class="ibtn" data-act="settle-del" title="Hapus baris">${ic('x')}</button></td></tr>`;
}
function liveSettle(f) {
  const t = S.trips.find(x => x.id === f.dataset.id);
  if (t.kategori === 'B') {
    const items = [...f.querySelectorAll('#sRows tr')].map(tr => ({ j: tr.querySelector('[name=j]').value, nominal: +tr.querySelector('[name=nominal]').value || 0 }));
    const h = reimbHitung({ ...t, settlement: { items } }), r = h.r;
    $('#sSum').innerHTML = (r.nB ? kv(`Struk bensin <small class="faint">maks. ${rp(r.bensin)}</small>`, rp(h.sb)) : '') + (r.nM ? kv(`Struk makan <small class="faint">maks. ${rp(r.makan)}</small>`, rp(h.sm)) : '') + (h.potong ? kv('Di atas batas, tidak diganti', '−' + rp(h.potong)) : '') + kv('Dibayar ke Anda', rp(h.bayar), 'total');
    return;
  }
  const tot = [...f.querySelectorAll('[name=nominal]')].reduce((a, i) => a + (+i.value || 0), 0);
  const diff = t.ca - tot;
  $('#sSum').innerHTML = kv('Total realisasi', rp(tot)) + kv('CA diterima', rp(t.ca)) + kv(diff > 0 ? 'Dikembalikan ke perusahaan' : diff < 0 ? 'Kekurangan dibayar perusahaan' : 'Selisih', rp(Math.abs(diff)), 'total');
}

function vDinasDetail(id) {
  const t = S.trips.find(x => x.id === id);
  if (!t) return notFound();
  const u = user(t.userId), a = allowance(t), k = kelas(t), st = tstat(t);
  const canSee = isHCGA() || t.userId === me().id || t.caPic === me().id || ikutDinas(t, me().id) || canApproveAtasan(t, me().id) || apprTerlibat(t, me().id) || u.atasan === me().id;
  if (!canSee) return noAccess();
  const printable = ['pemesanan', 'siap', 'finance', 'settlement', 'selesai'].includes(t.status);
  let h = `<a class="back" href="#/dinas">${ic('left')} Perjalanan dinas</a>
  <div class="page-head"><div><div class="eyebrow num">${t.no}</div><h1>${esc(t.tujuan)} · ${esc(t.kegiatan)}</h1><p class="muted">${esc(u.nama)}${t.peserta?.length ? ` + ${t.peserta.length} orang` : ''} · ${fd(t.berangkat)}${t.pulang !== t.berangkat ? ' – ' + fd(t.pulang) : ''}</p></div><div class="btns">${pill(st)}${printable ? `<a class="btn" href="#/sppd/${t.id}">${ic('print')} Cetak SPPD</a>` : ''}</div></div>
  ${ajuBar('dinas', t)}${stepper(t)}${tripAction(t)}<div id="settleSlot"></div>
  <div class="cols-main"><div>`;
  h += card('Detail perjalanan', `<div class="card-b"><dl class="d">
    <dt>Pemohon</dt><dd>${esc(u.nama)} · ${esc(u.jabatan)}</dd>
    <dt>Departemen</dt><dd>${esc(u.dept)} · level ${esc(lvOf(u))}</dd>
    <dt>Atasan</dt><dd>${u.atasan ? esc(user(u.atasan).nama) : '–'}</dd>
    <dt>Kategori</dt><dd>${t.kategori === 'A' ? 'A · Dinas luar kota' : 'B · Operational visit (reimburse)'} · ${esc(t.kegiatan)}</dd>
    <dt>Tujuan</dt><dd>${esc(t.tujuan)}${t.negara ? ', ' + esc(t.negara) : ''}${t.kategori === 'A' ? ` <span class="muted">(${WIL[t.wilayah]})</span>` : ''}</dd>
    <dt>Tanggal</dt><dd>${fd(t.berangkat)} – ${fd(t.pulang)} · ${a.days} hari</dd>
    ${t.kategori === 'A' ? `<dt>Transportasi</dt><dd>${modaTeks(t)}${t.zona && (k || kelasPulang(t)) ? (modaBeda(t) ? `<br><span class="muted">${ZONA[t.zona]}</span>` : ` <span class="muted">(${ZONA[t.zona]})</span>`) : ''}</dd><dt>Hotel</dt><dd>${t.hotel ? `${nights(t)} malam · check-in ${fds(hotelIn(t))}, check-out ${fds(addDays(hotelIn(t), nights(t)))}${t.hotelInfo?.note ? `<br><span class="muted">${esc(t.hotelInfo.note)}</span>` : ''}` : 'Tidak perlu'}</dd>` : `<dt>Kendaraan</dt><dd>${esc(a.b.kendaraan)}</dd>${t.peserta?.length ? '' : `<dt>Reimburse</dt><dd>${REIMB[klaimOf(t, t.userId)]}</dd>`}`}
    <dt>Maksud</dt><dd>${esc(t.keperluan)}</dd></dl></div>`);
  if (t.kategori === 'B') { const rb = rombongan(t), nol = v => v ? rp(v) : '<span class="faint">–</span>';
    const dua = (v, cap) => cap ? `${rp(v)}${v < cap ? `<span class="s">maks. ${rp(cap)}</span>` : ''}` : '<span class="faint">–</span>';
    h += card(t.peserta?.length ? `Peserta · ${rb.n} orang` : 'Rincian reimburse', `<div class="tw"><table class="t"><thead><tr><th>Nama</th><th>Klaim</th><th class="r hide-sm">Bensin</th><th class="r hide-sm">Makan</th><th class="r">Diajukan</th><th class="hide-sm">Bukti</th></tr></thead><tbody>${rb.rows.map(r => `<tr><td>${esc(r.nama)}${r.id === t.userId ? ' <span class="pill gray">PIC</span>' : ''}<span class="s">${esc(r.posisi)}</span></td><td>${REIMB[r.klaim]}</td><td class="r num hide-sm">${dua(r.ajuB, r.bensin)}</td><td class="r num hide-sm">${dua(r.ajuM, r.makan)}</td><td class="r num"><b>${rp(r.aju)}</b></td><td class="hide-sm">${r.bukti.length ? `<div class="files">${r.bukti.map(n => fileChip(n, t.userId)).join(' ')}</div>` : '<span class="faint">Menyusul</span>'}</td></tr>`).join('')}</tbody><tfoot><tr><td colspan="2">Total · ${rb.days} hari<span class="s">maks. ${rp(rb.max)}</span></td><td class="r num hide-sm">${rp(rb.ajuB)}</td><td class="r num hide-sm">${rp(rb.ajuM)}</td><td class="r num">${rp(rb.aju)}</td><td class="hide-sm"></td></tr></tfoot></table></div>`); }
  else if (t.peserta?.length) { const rb = rombongan(t);
    h += card(`Peserta · ${rb.n} orang`, `<div class="tw"><table class="t"><thead><tr><th>Nama</th><th>Level</th>${t.kategori === 'A' ? '<th class="r">Uang saku</th>' : ''}</tr></thead><tbody>${rb.rows.map(r => `<tr><td>${esc(r.nama)}${r.id === t.userId ? ' <span class="pill gray">PIC</span>' : ''}</td><td>${esc(r.posisi)}</td>${t.kategori === 'A' ? `<td class="r num">${rp(r.per)} × ${rb.days} = ${rp(r.total)}</td>` : ''}</tr>`).join('')}</tbody>${t.kategori === 'A' ? `<tfoot><tr><td colspan="2">Total uang saku</td><td class="r num">${rp(rb.total)}</td></tr></tfoot>` : ''}</table></div>`); }
  h += lokasiCard(t);
  if (t.booking) h += card('Tiket & akomodasi', `<div class="card-b"><dl class="d">${(() => { const pp = modaBeda(t); return `${t.booking.transport ? `<dt>Tiket${pp ? ' berangkat' : ''}</dt><dd>${esc(t.booking.transport)}</dd>` : ''}${t.booking.kode ? `<dt>Kode booking${pp ? ' berangkat' : ''}</dt><dd class="num"><b>${esc(t.booking.kode)}</b></dd>` : ''}${t.booking.transportPulang ? `<dt>Tiket pulang</dt><dd>${esc(t.booking.transportPulang)}</dd>` : pp && !perluTiket(t.modaPulang) ? `<dt>Pulang</dt><dd>${esc(t.modaPulang)} <span class="muted">· diatur sendiri</span></dd>` : ''}${t.booking.kodePulang ? `<dt>Kode booking pulang</dt><dd class="num"><b>${esc(t.booking.kodePulang)}</b></dd>` : ''}`; })()}${t.booking.hotel ? `<dt>Hotel</dt><dd>${esc(t.booking.hotel)}</dd>` : ''}${t.booking.files?.length ? `<dt>Lampiran</dt><dd><div class="files">${t.booking.files.map(f => `<span class="file">${ic('file')}${esc(f)}</span>`).join('')}</div></dd>` : ''}</dl></div>`);
  if (t.settlement && t.status !== 'siap' && t.kategori === 'B') {
    const r = reimbHitung(t);
    h += card('Reimburse', `<div class="tw"><table class="t"><thead><tr><th>Jenis</th><th>Keterangan</th><th class="r">Nominal struk</th><th class="hide-sm">Struk</th></tr></thead><tbody>${t.settlement.items.map(x => `<tr><td>${x.j === 'makan' ? 'Makan' : 'Bensin'}</td><td>${esc(x.ket)}</td><td class="r num">${rp(x.nominal)}</td><td class="hide-sm">${x.bukti ? `<span class="file">${ic('file')}${esc(x.bukti)}</span>` : '<span class="faint">–</span>'}</td></tr>`).join('')}</tbody></table></div>
      <div class="card-b" style="max-width:380px;margin-left:auto">${r.r.nB ? kv(`Bensin <small class="faint">maks. ${rp(r.r.bensin)}</small>`, rp(r.bb)) : ''}${r.r.nM ? kv(`Makan <small class="faint">maks. ${rp(r.r.makan)}</small>`, rp(r.bm)) : ''}${r.potong ? kv('Di atas batas, tidak diganti', rp(r.potong)) : ''}${t.settlement.alasan ? kv(`Tidak disetujui HCGA <small class="faint">${esc(t.settlement.alasan)}</small>`, rp(r.bayar - opsDisetujui(t))) : ''}${kv(t.settlement.verifiedAt ? 'Dibayar ke karyawan' : 'Akan dibayar', rp(opsDisetujui(t) ?? r.bayar), 'total')}</div>`, '', t.settlement.verifiedAt ? `${t.settlement.disetujui != null ? 'Dibayar' : 'Diverifikasi'} ${fdt(t.settlement.verifiedAt)}` : t.status === 'finance' ? `Disetujui ${fdt(t.settlement.at)}` : `Diajukan ${fdt(t.settlement.at)}`);
  } else if (t.settlement && t.status !== 'siap') {
    const tot = settleTotal(t), diff = t.ca - tot;
    h += card('Settlement', `<div class="tw"><table class="t"><thead><tr><th>Keterangan</th><th class="r">Nominal</th><th class="hide-sm">Bukti</th></tr></thead><tbody>${t.settlement.items.map(x => `<tr><td>${esc(x.ket)}</td><td class="r num">${rp(x.nominal)}</td><td class="hide-sm">${x.bukti ? `<span class="file">${ic('file')}${esc(x.bukti)}</span>` : '<span class="faint">–</span>'}</td></tr>`).join('')}</tbody>
      <tfoot><tr><td>Total realisasi</td><td class="r num">${rp(tot)}</td><td class="hide-sm"></td></tr></tfoot></table></div>
      <div class="card-b" style="max-width:380px;margin-left:auto">${kv('CA diterima', rp(t.ca))}${kv(diff > 0 ? 'Dikembalikan karyawan' : diff < 0 ? 'Dibayar perusahaan' : 'Selisih', rp(Math.abs(diff)), 'total')}</div>`, '', t.settlement.verifiedAt ? `Diverifikasi ${fdt(t.settlement.verifiedAt)}` : `Diajukan ${fdt(t.settlement.at)}`);
  }
  if (t.kembali) h += card('Pengembalian dana', t.kembali.tidak ? `<div class="card-b muted">Tidak ada dana yang dikembalikan.</div>`
    : `<div class="card-b"><dl class="d"><dt>Nominal</dt><dd class="num"><b>${rp(t.kembali.nominal)}</b></dd><dt>Alasan</dt><dd>${esc(t.kembali.alasan)}</dd><dt>Bukti transfer</dt><dd>${fileChip(t.kembali.bukti, t.userId)}</dd><dt>Status</dt><dd>${t.kembali.diterimaAt ? 'Diterima HCGA ' + fdt(t.kembali.diterimaAt) : 'Menunggu verifikasi HCGA'}</dd></dl></div>`, '', `Dikirim ${fdt(t.kembali.at)}`);
  h += `</div><div>`;
  if (t.kategori === 'B') { const rb = rombongan(t);
    h += card('Batas reimburse', `<div class="card-b"><div class="muted" style="font-size:12.5px;margin-bottom:6px">${esc(a.label)}${t.peserta?.length ? '' : ` · ${REIMB[klaimOf(t, t.userId)]}`}</div>${rb.nB ? kv(`Bensin <small class="faint">${rp(rb.b.transport)} × ${rb.days} hari × ${rb.nB} orang</small>`, rp(rb.bensin)) : ''}${rb.nM ? kv(`Makan <small class="faint">${rp(rb.b.lunch)} × ${rb.days} hari × ${rb.n} orang</small>`, rp(rb.makan)) : ''}${kv('Maksimal', rp(rb.max), 'total')}<p class="muted" style="font-size:12px;margin:8px 0 0">Tanpa uang muka. Dibayar ke ${esc(u.nama)} setelah struk diverifikasi HCGA.</p></div>`);
  } else
  h += card('Uang muka (CA)', `<div class="card-b"><div class="muted" style="font-size:12.5px;margin-bottom:6px">${esc(a.label)} · ${t.peserta?.length ? `${t.peserta.length + 1} orang · ` : ''}${rp(a.per)} × ${a.days} hari</div>${caItemsOf(t).map(x => `<div class="kv"><span>${esc(x.jenis.replace(' (daily allowance)', ''))}${x.ket ? `<br><small class="faint">${esc(x.ket)}</small>` : ''}</span><span class="num">${rp(x.nominal)}</span></div>`).join('')}${kv('Total CA', rp(t.ca), 'total')}${kv('Penerima (PIC)', esc(user(t.caPic || t.userId).nama))}${kv('Status', t.caPaidAt ? 'Dicairkan ' + fdt(t.caPaidAt).split(' · ')[0] : 'Belum dicairkan')}</div>`);
  if (t.appr?.length) h += apprCard(t, 'trips');
  h += card('Riwayat', `<div class="card-b">${timeline(t.log)}</div>`);
  h += `</div></div>`;
  return h;
}

/* ===== SPPD ===== */
function vSPPD(id) {
  const t = S.trips.find(x => x.id === id);
  if (!t) return notFound();
  const u = user(t.userId), a = allowance(t), k = kelas(t);
  const appr = t.log.filter(l => l.act === 'Menyetujui');
  const sA = appr.find(l => !HCGA_IDS.includes(l.by)) || appr[0], sH = appr.find(l => HCGA_IDS.includes(l.by));
  const no = 'SPPD/' + t.no.split('/').slice(1).join('/');
  const rows = [
    ['Nama pegawai', u.nama], ['Jabatan / level', `${u.jabatan} · ${lvOf(u)}`], ['Departemen', u.dept],
    ['Maksud perjalanan dinas', t.keperluan], ['Jenis kegiatan', `Kategori ${t.kategori} · ${t.kegiatan}`],
    ['Tempat tujuan', t.tujuan + (t.negara ? ', ' + t.negara : '')], ['Tanggal berangkat', fdl(t.berangkat)], ['Tanggal kembali', fdl(t.pulang)], ['Lama perjalanan', `${a.days} hari`],
    ['Alat angkutan', t.kategori === 'A' ? (modaBeda(t) ? `Berangkat: ${t.moda}${t.modaKet ? ' (' + t.modaKet + ')' : ''}${k ? ' · kelas ' + k : ''}${t.booking?.transport ? ' (' + t.booking.transport + ')' : ''} / Pulang: ${t.modaPulang}${t.modaPulangKet ? ' (' + t.modaPulangKet + ')' : ''}${kelasPulang(t) ? ' · kelas ' + kelasPulang(t) : ''}${t.booking?.transportPulang ? ' (' + t.booking.transportPulang + ')' : ''}` : `${t.moda}${t.modaKet ? ' (' + t.modaKet + ')' : ''}${k ? ' · kelas ' + k : ''}${t.booking?.transport ? ' (' + t.booking.transport + ')' : ''}`) : a.b.kendaraan],
    ['Lokasi acara', t.lokasi?.alamat || '–'],
    ['Penginapan', t.hotel ? `${t.booking?.hotel || 'Hotel'} · ${nights(t)} malam (${fds(hotelIn(t))} – ${fds(addDays(hotelIn(t), nights(t)))})` : '–'],
    ...(t.peserta?.length ? [['Pengikut / peserta lain', t.peserta.map(x => `${user(x).nama} (${lvOf(user(x))})`).join(', ')]] : []),
    ...(t.kategori === 'B' ? [['Biaya', `Reimburse ${t.peserta?.length ? 'bensin/makan' : REIMB[klaimOf(t, t.userId)].toLowerCase()} sesuai struk, maks. ${rp(rombongan(t).max)}`]]
      : [['Daily allowance', t.peserta?.length ? `${rombongan(t).n} orang · total ${rp(rombongan(t).total)}` : `${rp(a.per)} × ${a.days} hari = ${rp(a.total)}`], ['Uang muka (CA)', `${rp(t.ca)} · diterima ${user(t.caPic || t.userId).nama}`]])
  ];
  const sig = (title, l, name) => `<div><div>${title}</div><div class="box">${l ? `Disetujui elektronik<br>${fdt(l.t)}` : ''}</div><b>${esc(name)}</b></div>`;
  return `<div class="ptool"><a class="back" style="margin:0" href="#/dinas/${t.id}">${ic('left')} Kembali</a><button class="btn primary" data-act="print">${ic('print')} Cetak / simpan PDF</button></div>
  <div class="paper"><div class="ph"><div class="lw">${LOGO()}</div><div class="meta">Momiasi<br>General Affairs</div></div>
    <h2>SURAT PERINTAH PERJALANAN DINAS</h2><div class="nomor">Nomor: ${no}</div>
    <table>${rows.map((r, i) => `<tr><td>${i + 1}</td><td>${r[0]}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>
    <div class="sig">${sig('Pelaksana', t.log[0], u.nama)}${sig('Atasan langsung', sA, sA ? user(sA.by).nama : (u.atasan ? user(u.atasan).nama : '—'))}${sig('HCGA', sH, sH ? user(sH.by).nama : user(HCGA_IDS[0]).nama)}</div>
    <div class="pf">Dokumen ini dibuat otomatis oleh Momiasi HCS (Human Capital System) pada ${fdt(Date.now())}. Persetujuan tercatat secara elektronik pada sistem.</div>
  </div>`;
}

/* ===== MOBIL ===== */
/* ===== MOBIL: status armada untuk semua karyawan ===== */
const M0 = 5 * 60, M1 = 23 * 60;
const carAt = (c, d, t) => `${c.tanggal} ${c.mulai}` <= `${d} ${t}` && `${d} ${t}` < `${carPulang(c)} ${c.selesai}`;
const bolehLihatMobil = c => isHCGA() || c.userId === me().id || c.assign?.driverId === me().id;
const sopir = c => c.assign?.driverId ? esc(user(c.assign.driverId).nama.split(' ')[0]) : c.pakaiDriver === false ? 'nyetir sendiri' : 'diatur HCGA';
const sampai = c => carMulti(c) ? `${carPulang(c) === TODAY ? '' : fds(carPulang(c)) + ' '}${jam(c.selesai)}` : jam(c.selesai);
function mobilStatus(v) {
  const n = fromMin(nowMin()), list = jadwalMobil().filter(c => c.assign.vehicleId === v.id);
  const jalan = list.find(c => c.status === 'berjalan');
  const kini = jalan || list.find(c => c.status !== 'selesai' && carAt(c, TODAY, n));
  const next = list.filter(c => c !== kini && c.status !== 'selesai' && `${c.tanggal} ${c.mulai}` > `${TODAY} ${n}`).sort((a, b) => (a.tanggal + a.mulai).localeCompare(b.tanggal + b.mulai));
  let cls = 'free', state = 'Tersedia', main, sub, prog = null;
  if (jalan) {
    cls = 'busy'; state = 'Sedang dipakai'; main = `${esc(user(jalan.userId).nama)} · ${esc(jalan.tujuan)}`;
    const akhir = new Date(`${carPulang(jalan)}T${jalan.selesai}`), lewat = Date.now() > akhir;
    sub = `${lewat ? '<b style="color:var(--berry)">Lewat jadwal</b> · seharusnya kembali' : 'Kembali ±'} ${sampai(jalan)} · driver ${sopir(jalan)}`;
    const awal = new Date(`${jalan.tanggal}T${jalan.mulai}`); prog = lewat ? 1 : Math.max(0, Math.min(1, (Date.now() - awal) / (akhir - awal)));
  } else if (kini) {
    cls = 'hold'; state = 'Terjadwal sekarang'; main = `${esc(user(kini.userId).nama)} · ${esc(kini.tujuan)}`; sub = `${carJam(kini)} · belum berangkat · driver ${sopir(kini)}`;
  } else {
    const nx = next[0];
    main = !nx ? 'Kosong, belum ada jadwal' : nx.tanggal === TODAY ? `Kosong sampai ${jam(nx.mulai)}` : `Kosong hari ini`;
    sub = nx && nx.tanggal !== TODAY ? `Jadwal berikutnya ${relDay(nx.tanggal).toLowerCase()} ${jam(nx.mulai)}` : nx ? `Berikutnya: ${esc(user(nx.userId).nama.split(' ')[0])} · ${esc(nx.tujuan)}` : 'Tidak ada booking mendatang';
  }
  return { v, cls, state, main, sub, prog, next };
}
function ganttMobil(dISO) {
  const span = M1 - M0, n = nowMin();
  const pct = m => ((Math.min(Math.max(m, M0), M1) - M0) / span * 100).toFixed(2);
  let ticks = '';
  for (let h = 6; h <= 22; h += 2) ticks += `<span class="${h % 4 ? '' : 'm4'}" style="left:${pct(h * 60)}%">${pad(h)}.00</span>`;
  const rows = S.vehicles.map(v => {
    const bs = jadwalMobil().filter(c => c.assign.vehicleId === v.id && carAktifPada(c, dISO));
    return `<div class="gr"><div class="gl"><b>${esc(v.nama.replace(/^(Toyota|Daihatsu|Suzuki|Mitsubishi|Honda) /, ''))}</b><span>${esc(v.plat)}</span></div><div class="gt">${[...Array(18)].map((_, i) => `<i style="left:${pct((5 + i) * 60)}%"></i>`).join('')}${bs.map(c => {
      const a = c.tanggal === dISO ? toMin(c.mulai) : M0, b = carPulang(c) === dISO ? toMin(c.selesai) : M1;
      const cl = c.status === 'selesai' ? 'done' : c.status === 'menunggu_driver' ? 'pend' : c.status === 'berjalan' ? 'go' : '';
      const nm = esc(user(c.userId).nama.split(' ')[0]);
      return `<div class="gb ${cl}" style="left:${pct(a)}%;width:calc(${(pct(b) - pct(a)).toFixed(2)}% - 2px)"${bolehLihatMobil(c) ? ` data-href="#/mobil/${c.id}"` : ''} data-tip="${esc(user(c.userId).nama)} · ${esc(c.tujuan)} · ${carJam(c).replace(/<[^>]+>/g, '')} · driver ${sopir(c)} · ${ST[c.status][0]}"><span>${nm} · ${esc(c.tujuan)}</span></div>`;
    }).join('')}</div></div>`;
  }).join('');
  const now = dISO === TODAY && n >= M0 && n <= M1 ? `<div class="gnow" style="left:calc(var(--gl) + (100% - var(--gl)) * ${pct(n) / 100})"><em>${pad(Math.floor(n / 60))}.${pad(n % 60)}</em></div>` : '';
  return `<div class="gantt"><div class="gh"><div></div><div class="gx">${ticks}</div></div>${rows}${now}</div>`;
}
const gmList = d => { const bs = jadwalMobil().filter(c => carAktifPada(c, d)).sort((a, b) => (a.tanggal + a.mulai).localeCompare(b.tanggal + b.mulai));
  return `<div class="gmlist">${bs.length ? bs.map(c => { const v = S.vehicles.find(x => x.id === c.assign.vehicleId);
    return `<div class="gmi ${c.status === 'berjalan' ? 'go' : c.status === 'selesai' ? 'done' : c.status === 'menunggu_driver' ? 'pend' : ''}"${bolehLihatMobil(c) ? ` data-href="#/mobil/${c.id}"` : ''}><i></i><div><b>${esc(user(c.userId).nama)}</b> · ${esc(c.tujuan)}<span>${carJam(c)} · ${esc(v ? v.nama.replace(/^(Toyota|Daihatsu|Suzuki|Mitsubishi|Honda) /, '') : '-')} · driver ${sopir(c)}</span></div></div>`; }).join('') : '<div class="muted" style="font-size:13px">Tidak ada pemakaian mobil di hari ini.</div>'}</div>`; };
function vMobilStatus(q) {
  armadaSegarkan();
  const d = q.d || TODAY, all = S.vehicles.map(mobilStatus), free = all.filter(x => x.cls === 'free').length;
  const tiles = all.map(x => `<section class="rcard ${x.cls}"><div class="rc-top"><div><b>${esc(x.v.nama)}</b><span>${esc(x.v.plat)} · ${x.v.kursi} kursi</span></div></div>
    <div class="rc-state"><i></i>${x.state}</div><div class="rc-main">${x.main}</div><div class="rc-sub">${x.sub}</div>
    ${x.prog != null ? `<div class="meter" role="img" aria-label="${Math.round(x.prog * 100)}% waktu pemakaian berjalan"><span style="width:${Math.round(x.prog * 100)}%"></span></div>` : ''}
    <div class="rc-next"><div class="rc-nh">Jadwal berikutnya</div>${x.next.length ? x.next.slice(0, 3).map(c => `<div class="rc-ni mob"${bolehLihatMobil(c) ? ` data-href="#/mobil/${c.id}"` : ''}><span class="num">${c.tanggal === TODAY ? '' : fds(c.tanggal) + ' '}${jam(c.mulai)}<small>s/d ${sampai(c)}</small></span><span>${esc(c.tujuan)}</span><span class="muted">${esc(user(c.userId).nama.split(' ')[0])}</span></div>`).join('') : '<div class="muted" style="font-size:13px">Belum ada</div>'}</div></section>`).join('');
  const kelola = isHCGA() ? card('Daftar mobil kantor', S.vehicles.length ? `<div class="tw"><table class="t"><thead><tr><th>Mobil</th><th>Plat</th><th class="r">Kursi</th><th></th></tr></thead><tbody>${S.vehicles.map(v => `<tr><td><b>${esc(v.nama)}</b></td><td class="num">${esc(v.plat)}</td><td class="r num">${v.kursi}</td><td class="r"><div class="btns" style="justify-content:flex-end;flex-wrap:nowrap"><button class="btn sm" data-act="adm-edit" data-k="vehicles" data-id="${v.id}">Edit</button><button class="btn sm danger" data-act="adm-del" data-k="vehicles" data-id="${v.id}">Hapus</button></div></td></tr>`).join('')}</tbody></table></div>` : empty('Belum ada mobil kantor.'), `<button class="btn sm" data-act="veh-add">${ic('plus')} Tambah mobil</button>`, 'Hanya terlihat oleh HCGA') : '';
  if (!all.length) return `<div class="empty" style="margin:8px 0 16px">Belum ada mobil kantor yang terdaftar.${isHCGA() ? ' Tambahkan lewat tombol <b>Tambah mobil</b> di bawah supaya bisa dipilih saat menjadwalkan booking.' : ' Booking tetap bisa diajukan; HCGA akan mengarahkan ke mobil eksternal atau transportasi umum.'}</div>${kelola}`;
  return `<p class="headline">${free === all.length ? 'Semua mobil kantor tersedia saat ini.' : free ? `${free} dari ${all.length} mobil tersedia saat ini.` : 'Semua mobil kantor sedang dipakai atau terjadwal.'}</p>
  <div class="rcards">${tiles}</div>
  ${card(`Jadwal mobil · ${d === TODAY ? 'hari ini' : HARIL[new Date(d + 'T00:00').getDay()] + ', ' + fds(d)}`, `<div class="card-b"><div class="rbar" style="margin:0 0 12px"><a class="btn sm" href="#/mobil?v=status&d=${addDays(d, -1)}" aria-label="Hari sebelumnya">${ic('left')}</a><a class="btn sm" href="#/mobil?v=status&d=${TODAY}">Hari ini</a><a class="btn sm" href="#/mobil?v=status&d=${addDays(d, 1)}" aria-label="Hari berikutnya">${ic('right')}</a></div>${ganttMobil(d)}${gmList(d)}<div class="legend" style="margin:12px 0 0"><span><i style="background:var(--berry)"></i>Sedang jalan</span><span><i style="background:var(--brand)"></i>Terjadwal</span><span><i style="background:#D69A2D"></i>Menunggu driver</span><span><i style="background:#C9D0CC"></i>Selesai</span></div></div>`)}
  <p class="muted" style="font-size:12.5px;margin:-4px 0 16px">Arahkan kursor ke blok (di HP: lihat daftar di bawah grafik) untuk melihat pemakai, tujuan, jam, dan driver. Mobil dipilihkan HCGA saat menyetujui booking.</p>${kelola}`;
}
function vMobilList(q) {
  const all = (isHCGA() ? S.cars : S.cars.filter(c => c.userId === me().id)).slice().sort((a, b) => (b.tanggal + b.mulai).localeCompare(a.tanggal + a.mulai));
  const f = q.f || (q.v === 'saya' ? 'aktif' : 'status');
  const g = { aktif: all.filter(c => !['selesai', 'ditolak', 'dibatalkan'].includes(c.status)), selesai: all.filter(c => ['selesai', 'ditolak', 'dibatalkan'].includes(c.status)), semua: all };
  const list = g[f] || [];
  return `<div class="page-head"><div><h1>Pemesanan Mobil</h1><p class="muted">Mobil kantor dengan driver, mobil eksternal, atau transportasi umum. Disetujui & dijadwalkan oleh HCGA.</p></div><a class="btn primary" href="#/mobil/baru">${ic('plus')} Pesan mobil</a></div>
  <div class="tabs"><a href="#/mobil" class="${f === 'status' ? 'on' : ''}">Status Mobil</a>${[['aktif', isHCGA() ? 'Mendatang' : 'Pesanan Saya'], ['selesai', 'Selesai & Ditolak'], ['semua', 'Semua']].map(([k, l]) => `<a href="#/mobil?f=${k}" class="${f === k ? 'on' : ''}">${l} <span class="c">${g[k].length}</span></a>`).join('')}</div>
  ${f === 'status' ? vMobilStatus(q) : `${fbar('mobil', { dept: isHCGA() })}
  <section class="card">${list.length ? `<div class="tw"><table class="t"><thead><tr><th>Tanggal & jam</th>${isHCGA() ? '<th>Pemohon</th>' : ''}<th>Tujuan</th><th class="hide-sm">Armada</th><th>Status</th></tr></thead><tbody>${list.map(c => `<tr class="click" data-href="#/mobil/${c.id}"><td class="num">${relDay(c.tanggal)}<span class="s">${carJam(c)}</span></td>${isHCGA() ? `<td>${userCell(c.userId)}</td>` : ''}<td>${esc(c.tujuan)}<span class="s">${c.penumpang} orang · ${c.no}</span></td><td class="hide-sm">${assignText(c)}</td><td>${pill(c.status)}</td></tr>`).join('')}</tbody></table></div>` : empty('Belum ada booking.')}</section>`}`;
}
function assignText(c) {
  const a = c.assign;
  if (!a) return '<span class="faint">Belum dijadwalkan</span>';
  if (a.type === 'kantor') { const v = veh(a.vehicleId); return `${esc(v.nama)}<span class="s">${v.plat} · ${a.driverId ? esc(user(a.driverId).nama) : 'nyetir sendiri'}</span>`; }
  if (a.type === 'eksternal') return `Eksternal · ${esc(a.vendor)}<span class="s">${a.biaya ? 'Estimasi ' + rp(a.biaya) : ''}</span>`;
  return `Transportasi umum<span class="s">${esc(a.note || 'Reimburse')}</span>`;
}

function vMobilForm(q) {
  armadaSegarkan(true);
  const ed = ajuEdit('mobil', q);
  return `<a class="back" href="#/mobil">${ic('left')} Booking mobil</a>
  <div class="page-head"><div><h1>${ed ? `Ubah Pemesanan Mobil <span class="faint num">${ed.no}</span>` : 'Pesan Mobil'}</h1><p class="muted">Pilih mobil kantor yang kosong di jam itu, booking langsung terjadwal. Bila semua mobil terpakai, silakan atur transportasi sendiri.</p></div></div>
  ${ed ? '' : untukBar()}
  <form class="card" style="max-width:760px" data-form="mobil" data-live="mobil" novalidate${ed ? ajuFormAttr(ed, mobilIsi(ed)) + ` data-veh0="${ed.assign?.vehicleId || ''}"` : ''}><div class="card-b form">
    <div class="fgrid">
      <div class="f"><label for="cTgl">Tanggal berangkat</label><input type="date" id="cTgl" name="tanggal" value="${addDays(TODAY, 1)}" min="${TODAY}"></div>
      ${wktField('mulai', 'Jam berangkat', '09:00', 5 * 60, 23 * 60)}
      <div class="f"><label for="cPulang">Tanggal pulang</label><input type="date" id="cPulang" name="pulang" value="${addDays(TODAY, 1)}" min="${TODAY}"><span class="hint" id="cLama"></span></div>
      ${wktField('selesai', 'Perkiraan jam kembali', '12:00', 5 * 60, 23 * 60)}
      <div class="f"><label for="cPax">Jumlah penumpang</label><input type="number" id="cPax" name="penumpang" value="1" min="1" max="7"></div>
      <div class="f full"><label>Tujuan</label><input type="text" name="tujuan" placeholder="mis. Kantor klien, SCBD" required></div>
      <div class="f full"><span class="lb">Driver</span><div class="choice">
        <label><input type="radio" name="pakaiDriver" value="1" checked><span><b>Pakai driver kantor</b><span>HCGA menyiapkan driver untuk perjalanan ini</span></span></label>
        <label><input type="radio" name="pakaiDriver" value="0"><span><b>Nyetir sendiri</b><span>Hanya pinjam mobil. Wajib punya SIM A aktif</span></span></label>
      </div></div>
      <div class="f full"><label>Keperluan & catatan untuk driver</label><textarea name="keperluan" placeholder="mis. Bawa alat shooting, jemput di lobby"></textarea></div>
      <div class="f full"><span class="lb">Mobil</span><div id="cMobil"></div></div>
    </div>
    <div id="formErr"></div>
    <div class="form-foot"><a class="btn" href="${ed ? '#/mobil/' + ed.id : '#/mobil'}">Batal</a><button class="btn primary" id="cKirim">${ed ? 'Simpan perubahan' : 'Jadwalkan'}</button></div>
  </div></form>`;
}

/* pilihan mobil di form: yang bentrok / kursinya kurang tidak bisa dipilih */
function mobilPilihan(f) {
  const x = f.elements, c = { id: f.dataset.edit || '', tanggal: x.tanggal.value, pulang: x.pulang.value || x.tanggal.value, mulai: wktBaca(f, 'mulai') || x.mulai.value, selesai: wktBaca(f, 'selesai') || x.selesai.value, penumpang: +x.penumpang.value || 1 };
  const box = f.querySelector('#cMobil'), btn = f.querySelector('#cKirim'), lama = (f.querySelector('[name=vehicleId]:checked') || {}).value || f.dataset.veh0;
  if (!S.vehicles.length) { box.innerHTML = `<div class="alert info">Belum ada mobil kantor yang terdaftar. Silakan atur transportasi sendiri, atau hubungi HCGA.</div>`; btn.disabled = true; return; }
  const ok = c.tanggal && c.mulai && c.selesai && `${c.pulang} ${c.selesai}` > `${c.tanggal} ${c.mulai}`;
  const st = S.vehicles.map(v => { const b = ok ? carBusy('vehicleId', v.id, c) : []; return { v, b, kurang: v.kursi < c.penumpang }; });
  const bisa = st.filter(s => !s.b.length && !s.kurang), pilih = bisa.find(s => s.v.id === lama) || bisa[0];
  box.innerHTML = `<div class="choice mobpick">${st.map(s => { const dis = s.b.length || s.kurang; return `<label${dis ? ' class="off"' : ''}><input type="radio" name="vehicleId" value="${s.v.id}" ${pilih && pilih.v.id === s.v.id ? 'checked' : ''} ${dis ? 'disabled' : ''}><span><b>${esc(s.v.nama)} · ${esc(s.v.plat)}</b><span>${s.b.length ? `Terpakai ${carJam(s.b[0])}${s.b[0].tujuan ? ' · ' + esc(s.b[0].tujuan) : ''}` : s.kurang ? `${s.v.kursi} kursi, kurang untuk ${c.penumpang} penumpang` : `${s.v.kursi} kursi · kosong di jam ini`}</span></span></label>`; }).join('')}</div>
    ${ok && !bisa.length ? `<div class="alert" style="margin-top:10px">Semua mobil kantor terpakai${st.some(s => s.kurang && !s.b.length) ? ' atau kursinya kurang' : ''} di jam ini. Silakan atur transportasi sendiri (mis. taksi online), atau pilih jam lain.</div>` : ''}`;
  btn.disabled = ok && !bisa.length;
}

function vMobilDetail(id) {
  const c = S.cars.find(x => x.id === id);
  if (!c) return notFound();
  const u = user(c.userId), m = me();
  if (!(isHCGA() || c.userId === m.id || c.assign?.driverId === m.id)) return noAccess();
  let act = '';
  if (isHCGA() && c.status === 'menunggu_hcga') {
    const vOpts = S.vehicles.map(v => { const busy = carBusy('vehicleId', v.id, c).length; return `<option value="${v.id}" ${busy || v.kursi < c.penumpang ? 'disabled' : ''}>${esc(v.nama)} · ${v.plat} · ${v.kursi} kursi${busy ? ' · terpakai' : v.kursi < c.penumpang ? ' · kursi kurang' : ''}</option>`; }).join('');
    const dOpts = drivers().map(d => { const busy = carBusy('driverId', d.id, c).length; return `<option value="${d.id}" ${busy ? 'disabled' : ''}>${esc(d.nama)}${busy ? ' · bertugas' : ''}</option>`; }).join('');
    const anyV = S.vehicles.some(v => !carBusy('vehicleId', v.id, c).length && v.kursi >= c.penumpang);
    const noV = !S.vehicles.length, bebas = S.vehicles.filter(v => !carBusy('vehicleId', v.id, c).length);
    const alasan = noV ? 'Belum ada mobil kantor yang terdaftar' : !bebas.length ? 'Semua mobil kantor terpakai di jam ini' : `Kursi mobil kantor yang kosong kurang untuk ${c.penumpang} penumpang`;
    act = `<form class="act block amber" data-form="assign" data-id="${c.id}" data-live="assign"><b>Jadwalkan perjalanan ini</b><p>${anyV ? 'Pilih armada untuk permintaan ini.' : noV ? 'Belum ada mobil kantor yang terdaftar. Tambahkan dulu mobilnya supaya bisa dipilih, atau gunakan mobil eksternal / transportasi umum.' : `${alasan}. Gunakan mobil eksternal atau transportasi umum.`}</p>
      ${noV ? `<button type="button" class="btn" data-act="veh-add" style="margin-top:10px">${ic('plus')} Tambah mobil kantor</button>` : ''}
      <div class="choice" style="margin-top:12px">
        <label><input type="radio" name="type" value="kantor" ${anyV ? 'checked' : 'disabled'}><span><b>${c.pakaiDriver === false ? 'Mobil kantor (tanpa driver)' : drivers().length ? 'Mobil kantor + driver' : 'Mobil kantor'}</b><span>${anyV ? 'Cek ketersediaan otomatis' : alasan}</span></span></label>
        <label><input type="radio" name="type" value="eksternal" ${anyV ? '' : 'checked'}><span><b>Mobil eksternal</b><span>Rental atau taksi online</span></span></label>
        <label><input type="radio" name="type" value="umum"><span><b>Transportasi umum</b><span>KRL, TransJakarta, dll. (reimburse)</span></span></label>
      </div>
      <div class="fgrid" style="margin-top:14px">
        <div class="f" data-t="kantor"><label>Mobil</label><select name="vehicleId">${vOpts}</select></div>
        ${c.pakaiDriver !== false && dOpts ? `<div class="f" data-t="kantor"><label>Driver</label><select name="driverId">${dOpts}</select><span class="hint">Driver akan diminta konfirmasi terima / tolak.</span></div>` : c.pakaiDriver !== false ? `<div class="f" data-t="kantor"><span class="lb">Driver</span><div class="muted" style="padding-top:8px">Diatur langsung oleh HCGA</div></div>` : `<div class="f" data-t="kantor"><span class="lb">Driver</span><div class="muted" style="padding-top:8px">Pemohon nyetir sendiri</div></div>`}
        <div class="f" data-t="eksternal" hidden><label>Vendor</label><select name="vendor">${opts(['Grab Car', 'Gocar', 'Bluebird', 'Rental (TRAC)', 'Rental lainnya'])}</select></div>
        <div class="f" data-t="eksternal umum" hidden><label>Estimasi biaya</label><input type="number" name="biaya" min="0" step="1000" placeholder="0"></div>
        <div class="f full"><label>Catatan untuk pemohon</label><input type="text" name="note" placeholder="opsional"></div>
      </div>
      <div class="form-foot"><button type="button" class="btn danger" data-act="car-reject" data-id="${c.id}">Tolak</button><button class="btn primary">Jadwalkan</button></div></form>`;
  } else if (c.status === 'menunggu_driver' && c.assign?.driverId === m.id) {
    act = `<div class="act amber"><div><b>Jadwal menyetir baru untuk Anda</b><p>${relDay(c.tanggal)}, ${carJam(c)} · ${esc(veh(c.assign.vehicleId).nama)} ${veh(c.assign.vehicleId).plat}</p></div><div class="btns"><button class="btn danger" data-act="car-decline" data-id="${c.id}">Tolak</button><button class="btn primary" data-act="car-accept" data-id="${c.id}">Terima jadwal</button></div></div>`;
  } else if (c.status === 'menunggu_driver' && (isHCGA() || c.userId === m.id)) {
    act = `<div class="act amber"><div><b>Menunggu konfirmasi driver</b><p>${esc(user(c.assign.driverId).nama)} belum menerima jadwal ini. Jika ditolak, HCGA akan memilih driver lain.</p></div>${c.userId === m.id ? `<button class="btn danger" data-act="car-cancel" data-id="${c.id}">Batalkan</button>` : ''}</div>`;
  } else if ((c.assign?.driverId === m.id || isHCGA() || (c.pakaiDriver === false && c.userId === m.id)) && c.assign?.type === 'kantor' && ['dijadwalkan', 'berjalan'].includes(c.status)) {
    act = c.status === 'dijadwalkan'
      ? `<div class="act"><div><b>Dijadwalkan ${relDay(c.tanggal).toLowerCase()}, ${jam(c.mulai)}</b><p>${c.pakaiDriver === false ? 'Ambil kunci di GA, lalu tandai mulai dan isi odometer awal.' : 'Driver menandai mulai perjalanan dan mengisi odometer awal.'}</p></div><button class="btn primary" data-act="car-start" data-id="${c.id}">Mulai perjalanan</button></div>`
      : `<div class="act"><div><b>Perjalanan sedang berjalan</b><p>Odometer awal ${c.trip.odoStart.toLocaleString('id-ID')} km.</p></div><button class="btn primary" data-act="car-finish" data-id="${c.id}">Selesaikan perjalanan</button></div>`;
  } else if (c.userId === m.id && ['menunggu_hcga', 'dijadwalkan'].includes(c.status)) {
    act = `<div class="act"><div><b>${ST[c.status][0]}</b><p>${c.status === 'menunggu_hcga' ? 'HCGA akan menentukan armada. Anda akan mendapat notifikasi.' : 'Driver akan menunggu di lobby sesuai jam berangkat.'}</p></div><button class="btn danger" data-act="car-cancel" data-id="${c.id}">Batalkan</button></div>`;
  }
  const tr = c.trip;
  return `<a class="back" href="#/${S.persona === 'driver' ? 'jadwal' : 'mobil'}">${ic('left')} ${S.persona === 'driver' ? 'Jadwal saya' : 'Booking mobil'}</a>
  <div class="page-head"><div><div class="eyebrow num">${c.no}</div><h1>${esc(c.tujuan)}</h1><p class="muted">${fd(c.tanggal)} · ${carJam(c)}</p></div>${pill(c.status)}</div>
  ${ajuBar('mobil', c)}
  ${act}
  <div class="cols-main"><div>
  ${card('Detail permintaan', `<div class="card-b"><dl class="d"><dt>Pemohon</dt><dd>${esc(u.nama)} · ${esc(u.dept)}</dd><dt>Berangkat</dt><dd>${fd(c.tanggal)} · ${jam(c.mulai)}</dd><dt>Perkiraan kembali</dt><dd>${fd(carPulang(c))} · ${jam(c.selesai)}${carMulti(c) ? ` <span class="muted">(${daysBetween(c.tanggal, carPulang(c)) + 1} hari)</span>` : ''}</dd><dt>Tujuan</dt><dd>${esc(c.tujuan)}</dd><dt>Penumpang</dt><dd>${c.penumpang} orang</dd><dt>Driver</dt><dd>${c.pakaiDriver === false ? 'Nyetir sendiri' : 'Pakai driver kantor'}</dd><dt>Keperluan</dt><dd>${esc(c.keperluan) || '–'}</dd></dl></div>`)}
  ${c.assign ? card('Armada', `<div class="card-b"><dl class="d">${c.assign.type === 'kantor' ? `<dt>Mobil</dt><dd>${esc(veh(c.assign.vehicleId).nama)} · ${veh(c.assign.vehicleId).plat}</dd><dt>Driver</dt><dd>${c.assign.driverId ? esc(user(c.assign.driverId).nama) : 'Nyetir sendiri · ' + esc(u.nama)}</dd>` : c.assign.type === 'eksternal' ? `<dt>Jenis</dt><dd>Mobil eksternal · ${esc(c.assign.vendor)}</dd><dt>Estimasi biaya</dt><dd>${rp(c.assign.biaya)}</dd>` : `<dt>Jenis</dt><dd>Transportasi umum (reimburse)</dd><dt>Estimasi biaya</dt><dd>${rp(c.assign.biaya)}</dd>`}${c.assign.note ? `<dt>Catatan</dt><dd>${esc(c.assign.note)}</dd>` : ''}</dl></div>`) : ''}
  ${tr && tr.odoEnd ? card('Catatan perjalanan', `<div class="card-b"><dl class="d"><dt>Odometer</dt><dd class="num">${tr.odoStart.toLocaleString('id-ID')} → ${tr.odoEnd.toLocaleString('id-ID')} km · <b>${(tr.odoEnd - tr.odoStart).toLocaleString('id-ID')} km</b></dd><dt>BBM</dt><dd class="num">${rp(tr.bbm)}</dd><dt>Tol</dt><dd class="num">${rp(tr.tol)}</dd><dt>Parkir</dt><dd class="num">${rp(tr.parkir)}</dd><dt>Total biaya</dt><dd class="num"><b>${rp(tr.bbm + tr.tol + tr.parkir)}</b></dd></dl></div>`) : ''}
  </div><div>${card('Riwayat', `<div class="card-b">${timeline(c.log)}</div>`)}</div></div>`;
}

/* ===== DRIVER ===== */
function vJadwal() {
  const m = me();
  const req = S.cars.filter(c => c.assign?.driverId === m.id && c.status === 'menunggu_driver').sort((a, b) => (a.tanggal + a.mulai).localeCompare(b.tanggal + b.mulai));
  const list = S.cars.filter(c => c.assign?.driverId === m.id && ['dijadwalkan', 'berjalan'].includes(c.status) && c.tanggal >= addDays(TODAY, -1)).sort((a, b) => (a.tanggal + a.mulai).localeCompare(b.tanggal + b.mulai));
  const done = S.cars.filter(c => c.assign?.driverId === m.id && c.status === 'selesai').sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 5);
  const byDay = {};
  list.forEach(c => (byDay[c.tanggal] = byDay[c.tanggal] || []).push(c));
  let h = `<div class="page-head"><div><h1>Jadwal Saya</h1><p class="muted">${esc(m.nama)} · ${HARIL[new Date().getDay()]}, ${fdl(TODAY)}</p></div></div>`;
  if (req.length) {
    h += `<div class="dayh">Perlu konfirmasi Anda · ${req.length}</div>`;
    req.forEach(c => { const v = veh(c.assign.vehicleId), u = user(c.userId);
      h += `<div class="task req"><div class="tt"><span class="time num">${jam(c.mulai)}<span class="muted" style="font-size:14px;font-weight:500"> – ${carMulti(c) ? fds(carPulang(c)) + ' ' : ''}${jam(c.selesai)}</span></span><span class="muted">${relDay(c.tanggal)}</span></div><div class="dest">${esc(c.tujuan)}</div>
        <div class="meta"><span>${esc(u.nama)} · ${c.penumpang} penumpang</span><span>${esc(v.nama)} · ${v.plat}</span>${c.keperluan ? `<span>Catatan: ${esc(c.keperluan)}</span>` : ''}</div>
        <div class="btns"><button class="btn danger" data-act="car-decline" data-id="${c.id}">Tolak</button><button class="btn primary" data-act="car-accept" data-id="${c.id}">Terima</button></div></div>`; });
  }
  if (!list.length) h += card('Tugas', empty('Belum ada tugas terjadwal.'));
  Object.keys(byDay).forEach(d => {
    h += `<div class="dayh">${relDay(d)}${d !== TODAY && d !== addDays(TODAY, 1) ? '' : ' · ' + fds(d)}</div>`;
    byDay[d].forEach(c => {
      const v = veh(c.assign.vehicleId), u = user(c.userId);
      h += `<div class="task"><div class="tt"><span class="time num">${jam(c.mulai)}<span class="muted" style="font-size:14px;font-weight:500"> – ${carMulti(c) ? fds(carPulang(c)) + ' ' : ''}${jam(c.selesai)}</span></span>${pill(c.status)}</div>
        <div class="dest">${esc(c.tujuan)}</div>
        <div class="meta"><span>${esc(u.nama)} · ${esc(u.dept)} · ${c.penumpang} penumpang</span><span>${esc(v.nama)} · ${v.plat}</span>${c.keperluan ? `<span>Catatan: ${esc(c.keperluan)}</span>` : ''}</div>
        <div class="btns"><a class="btn" href="#/mobil/${c.id}">Detail</a>${c.status === 'dijadwalkan' ? `<button class="btn primary" data-act="car-start" data-id="${c.id}">Mulai perjalanan</button>` : `<button class="btn primary" data-act="car-finish" data-id="${c.id}">Selesai</button>`}</div></div>`;
    });
  });
  if (done.length) h += `<div class="dayh">Riwayat terakhir</div>` + `<section class="card"><div class="list">${done.map(c => row({ href: `#/mobil/${c.id}`, title: esc(c.tujuan), sub: `${fds(c.tanggal)} · ${veh(c.assign.vehicleId).plat}${c.trip ? ' · ' + (c.trip.odoEnd - c.trip.odoStart) + ' km' : ''}`, right: pill('selesai') })).join('')}</div></section>`;
  return h;
}

/* ===== RUANG ===== */
const G0 = 7 * 60, G1 = 21 * 60, PX = 30 / 30;
function vRuangKalender(q, lok) {
  const d = q.d || TODAY, rooms = roomsDi(lok);
  const n = nowMin();
  const H = (G1 - G0) * PX;
  let times = '', cols = '';
  for (let m = G0; m < G1; m += 60) times += `<span style="top:${(m - G0) * PX}px">${jam(fromMin(m))}</span>`;
  rooms.forEach(r => {
    let slots = '';
    for (let m = G0; m < G1; m += 30) {
      const past = d < TODAY || (d === TODAY && m + 30 <= n);
      slots += `<button class="slot ${m % 60 === 0 ? 'hr' : ''}" style="top:${(m - G0) * PX}px;height:${30 * PX}px" ${past ? 'disabled' : `data-act="slot" data-room="${r.id}" data-start="${fromMin(m)}" data-date="${d}"`} aria-label="Pesan ${r.nama} ${jam(fromMin(m))}"></button>`;
    }
    const pastH = d < TODAY ? H : d === TODAY ? Math.max(0, Math.min(H, (n - G0) * PX)) : 0;
    const bks = S.roomb.filter(b => b.roomId === r.id && b.tanggal === d && ['disetujui', 'menunggu_hcga'].includes(b.status)).map(b => {
      const st = roomState(b), top = (Math.max(G0, toMin(b.mulai)) - G0) * PX, hgt = Math.max(22, (toMin(b.selesai) - Math.max(G0, toMin(b.mulai))) * PX - 2);
      const cls = b.status === 'menunggu_hcga' ? 'pend' : st === 'hangus' ? 'lost' : '';
      return `<div class="bk ${cls} ${b.userId === me().id ? 'mine' : ''}" style="top:${top + 1}px;height:${hgt}px" data-href="#/ruang/${b.id}" title="${esc(b.judul)}"><b>${esc(b.judul)}</b><span>${jam(b.mulai)}–${jam(b.selesai)} · ${esc(user(b.userId).nama.split(' ')[0])}${b.status === 'menunggu_hcga' ? ' · menunggu HCGA' : st === 'hangus' ? ' · hangus' : ''}</span></div>`;
    }).join('');
    cols += `<div class="rg-col" style="height:${H}px">${slots}<div class="past" style="height:${pastH}px"></div>${bks}</div>`;
  });
  return `<p class="muted" style="margin:-4px 0 12px">Klik slot kosong untuk memesan.</p>
  <div class="rbar"><a class="btn sm" href="#/ruang?v=kalender&lok=${lok}&d=${addDays(d, -1)}" aria-label="Hari sebelumnya">${ic('left')}</a><a class="btn sm" href="#/ruang?v=kalender&lok=${lok}&d=${TODAY}">Hari ini</a><a class="btn sm" href="#/ruang?v=kalender&lok=${lok}&d=${addDays(d, 1)}" aria-label="Hari berikutnya">${ic('right')}</a><span class="dt">${HARIL[dt(d).getDay()]}, ${fdl(d)}</span>
    <div class="legend"><span><i style="background:var(--brand)"></i>Disetujui</span><span><i style="background:#D69A2D"></i>Menunggu HCGA</span></div></div>
  <div class="rg" style="--n:${rooms.length}"><div class="rg-h"><div></div>${rooms.map(r => `<div><b>${r.nama}</b><span>${r.kap} orang<span class="fas">${fasTxt(r)}</span></span><br><a class="link" href="#/layar/${r.id}">Tampilan layar</a></div>`).join('')}</div>
    <div class="rg-b"><div class="rg-times" style="height:${H}px">${times}</div>${cols}${d === TODAY && n >= G0 && n <= G1 ? `<div class="nowline" style="top:${(n - G0) * PX}px"></div>` : ''}</div></div>
  <div style="height:16px"></div>`;
}
/* ===== RUANG: status board ===== */
function roomStatus(r) {
  const n = nowMin();
  const list = S.roomb.filter(b => b.roomId === r.id && b.tanggal === TODAY && b.status === 'disetujui' && roomState(b) !== 'hangus').sort((a, b) => a.mulai.localeCompare(b.mulai));
  const cur = list.find(b => toMin(b.mulai) <= n && n < toMin(b.selesai));
  const next = list.filter(b => toMin(b.mulai) > n);
  let cls = 'free', state = 'Tersedia', main = next.length ? `Kosong sampai ${jam(next[0].mulai)}` : 'Kosong sampai akhir hari', sub = next.length ? `${daysLeftMin(toMin(next[0].mulai) - n)} lagi meeting berikutnya` : 'Tidak ada jadwal lagi hari ini', prog = null;
  if (cur) { cls = 'busy'; state = 'Sedang dipakai'; main = esc(cur.judul); sub = `${esc(user(cur.userId).nama)} · selesai ${jam(cur.selesai)} (${daysLeftMin(toMin(cur.selesai) - n)} lagi)`; prog = (n - toMin(cur.mulai)) / (toMin(cur.selesai) - toMin(cur.mulai)); }
  const usedMin = list.reduce((a, b) => a + toMin(b.selesai) - toMin(b.mulai), 0);
  return { r, list, cur, next, cls, state, main, sub, prog, usedMin };
}
const daysLeftMin = m => m >= 60 ? `${Math.floor(m / 60)} jam${m % 60 ? ' ' + (m % 60) + ' menit' : ''}` : `${m} menit`;

function gantt(dISO, rooms = S.rooms) {
  const T0 = 7 * 60, T1 = 20 * 60, span = T1 - T0, n = nowMin();
  const pct = m => ((Math.min(Math.max(m, T0), T1) - T0) / span * 100).toFixed(2);
  let ticks = '';
  for (let h = 8; h <= 20; h += 2) ticks += `<span class="${h % 4 ? '' : 'm4'}" style="left:${pct(h * 60)}%">${pad(h)}.00</span>`;
  const rows = rooms.map(r => {
    const bs = S.roomb.filter(b => b.roomId === r.id && b.tanggal === dISO && ['disetujui', 'menunggu_hcga'].includes(b.status));
    return `<div class="gr"><div class="gl"><b>${r.nama.replace('Ruang ', '')}</b><span>${r.kap} org</span></div><div class="gt">${[...Array(14)].map((_, i) => `<i style="left:${pct((7 + i) * 60)}%"></i>`).join('')}${bs.map(b => { const st = roomState(b); const c = b.status === 'menunggu_hcga' ? 'pend' : st === 'hangus' ? 'lost' : st === 'selesai' ? 'done' : ''; return `<div class="gb ${c}" style="left:${pct(toMin(b.mulai))}%;width:calc(${(pct(toMin(b.selesai)) - pct(toMin(b.mulai))).toFixed(2)}% - 2px)" data-href="#/ruang/${b.id}" data-tip="${esc(b.judul)} · ${jam(b.mulai)}–${jam(b.selesai)} · ${esc(user(b.userId).nama)} · ${ST[st] ? ST[st][0] : st}"><span>${esc(b.judul)}</span></div>`; }).join('')}</div></div>`;
  }).join('');
  const now = dISO === TODAY && n >= T0 && n <= T1 ? `<div class="gnow" style="left:calc(var(--gl) + (100% - var(--gl)) * ${pct(n) / 100})"><em>${pad(Math.floor(n / 60))}.${pad(n % 60)}</em></div>` : '';
  return `<div class="gantt"><div class="gh"><div></div><div class="gx">${ticks}</div></div>${rows}${now}</div>`;
}

function vRuangStatus(lok, q = {}) {
  const dj = /^\d{4}-\d{2}-\d{2}$/.test(q.d || '') ? q.d : TODAY, nav = x => `#/ruang?lok=${lok}&d=${x}`;
  const rooms = roomsDi(lok), all = rooms.map(roomStatus);
  const d = new Date();
  const free = all.filter(x => x.cls === 'free').length;
  const tiles = all.map(x => `<section class="rcard ${x.cls}"><div class="rc-top"><div><b>${x.r.nama}</b><span>${x.r.kap} orang${fasTxt(x.r)}</span></div><a class="btn sm" href="#/layar/${x.r.id}" title="Mode layar di depan ruangan">${ic('screen')}</a></div>
    <div class="rc-state"><i></i>${x.state}</div><div class="rc-main">${x.main}</div><div class="rc-sub">${x.sub}</div>
    ${x.prog != null ? `<div class="meter" role="img" aria-label="${Math.round(x.prog * 100)}% durasi meeting berjalan"><span style="width:${Math.round(x.prog * 100)}%"></span></div>` : ''}
    <div class="rc-next"><div class="rc-nh">Berikutnya hari ini</div>${x.next.length ? x.next.slice(0, 3).map(b => `<div class="rc-ni" data-href="#/ruang/${b.id}"><span class="num">${jam(b.mulai)}–${jam(b.selesai)}</span><span>${esc(b.judul)}</span><span class="muted">${esc(user(b.userId).nama.split(' ')[0])}</span></div>`).join('') : '<div class="muted" style="font-size:13px;padding:6px 0">Tidak ada lagi</div>'}</div>
    ${x.cls === 'free' ? `<a class="btn primary sm rc-book" href="#/ruang/baru?room=${x.r.id}&date=${TODAY}">Pesan ruang ini</a>` : ''}</section>`).join('');
  const sumRows = all.map(x => { const hrs = x.list.reduce((a, b) => a + toMin(b.selesai) - toMin(b.mulai), 0) / 60; return `<tr><td>${x.r.nama}</td><td class="r num">${x.list.length}</td><td class="r num">${hrs.toLocaleString('id-ID', { maximumFractionDigits: 1 })} jam</td><td><div class="minibar" data-tip="${Math.round(hrs / 9 * 100)}% dari 9 jam kerja"><span style="width:${Math.min(100, Math.round(hrs / 9 * 100))}%"></span></div></td><td class="r num">${Math.round(hrs / 9 * 100)}%</td></tr>`; }).join('');
  return `<div class="syncbar"><span class="sdot"></span>Sumber jadwal: Google Calendar ruang meeting · diperbarui ${pad(d.getHours())}.${pad(d.getMinutes())}<span class="sp"></span><a class="link" href="#/layar/semua">${ic('screen')} Mode layar TV</a></div>
  <p class="headline">${all.length === 1 ? (free ? `${esc(all[0].r.nama)} kosong saat ini.` : `${esc(all[0].r.nama)} sedang terpakai.`) : free === all.length ? 'Semua ruang meeting kosong saat ini.' : free ? `${free} dari ${all.length} ruang kosong saat ini.` : 'Semua ruang meeting sedang terpakai.'}</p>
  <div class="rcards">${tiles}</div>
  ${card(`Jadwal ruang · ${dj === TODAY ? 'hari ini' : HARIL[new Date(dj + 'T00:00').getDay()] + ', ' + fds(dj)}`, `<div class="card-b"><div class="rbar" style="margin:0 0 12px"><a class="btn sm" href="${nav(addDays(dj, -1))}" aria-label="Hari sebelumnya">${ic('left')}</a><a class="btn sm" href="${nav(TODAY)}"${dj === TODAY ? ' aria-current="date"' : ''}>Hari ini</a><a class="btn sm" href="${nav(addDays(dj, 1))}" aria-label="Hari berikutnya">${ic('right')}</a>${dj >= TODAY ? `<a class="btn sm primary" href="#/ruang/baru?lok=${lok}&date=${dj}" style="margin-left:auto">${ic('plus')} Pesan ${dj === TODAY ? 'hari ini' : 'di tanggal ini'}</a>` : ''}</div>${gantt(dj, rooms)}<div class="legend" style="margin:12px 0 0"><span><i style="background:var(--brand)"></i>Terpakai / disetujui</span><span><i style="background:#D69A2D"></i>Menunggu HCGA</span><span><i style="background:#C9D0CC"></i>Selesai</span></div></div>`, `<a class="link" href="#/ruang?v=kalender&lok=${lok}&d=${dj}">Buka kalender</a>`)}
  ${card('Pemakaian hari ini', `<div class="tw"><table class="t"><thead><tr><th>Ruangan</th><th class="r">Meeting</th><th class="r">Total durasi</th><th style="width:40%">Terisi</th><th class="r">%</th></tr></thead><tbody>${sumRows}</tbody></table></div>`)}`;
}

function vRuang(q) {
  const v = q.v || 'status';
  if (LOKASI[q.lok] && q.lok !== lokRuang()) lokSimpan(q.lok);
  const lok = LOKASI[q.lok] ? q.lok : lokRuang(), qs = `${v === 'kalender' ? 'v=kalender&' : ''}${q.d ? 'd=' + q.d + '&' : ''}`;
  const mine = S.roomb.filter(b => b.userId === me().id && b.tanggal >= TODAY && ['disetujui', 'menunggu_hcga'].includes(b.status) && !['hangus', 'selesai'].includes(roomState(b))).sort((a, b) => (a.tanggal + a.mulai).localeCompare(b.tanggal + b.mulai));
  return `<div class="page-head"><div><h1>Ruang Rapat</h1><p class="muted">Booking langsung terkonfirmasi bila ruang kosong dan tersinkron ke Google Calendar.</p></div><a class="btn primary" href="#/ruang/baru?lok=${lok}${q.d ? '&date=' + q.d : ''}">${ic('plus')} Pesan ruang</a></div>
  <div class="lokbar" role="group" aria-label="Lokasi kantor"><span class="muted">Lokasi</span><div class="lokseg">${Object.entries(LOKASI).map(([k, l]) => `<a href="#/ruang?${qs}lok=${k}" class="${k === lok ? 'on' : ''}"${k === lok ? ' aria-current="true"' : ''}>${l}<small>${roomsDi(k).length} ruang</small></a>`).join('')}</div></div>
  <div class="tabs"><a href="#/ruang?lok=${lok}" class="${v === 'status' ? 'on' : ''}">Status Sekarang</a><a href="#/ruang?v=kalender&lok=${lok}" class="${v === 'kalender' ? 'on' : ''}">Kalender Pemesanan</a></div>
  ${v === 'status' ? vRuangStatus(lok, q) : vRuangKalender(q, lok)}
  ${card('Booking saya', mine.length ? `<div class="list">${mine.map(b => roomRow(b)).join('')}</div>` : empty('Belum ada booking mendatang.'))}`;
}



function vRuangForm(q) {
  const ed = ajuEdit('ruang', q); if (ed) q = { ...q, room: ed.roomId, date: ed.tanggal, start: ed.mulai };
  const r0 = room(q.room), lok = r0 ? lokRoom(r0) : LOKASI[q.lok] ? q.lok : lokRuang(), rId = r0 ? r0.id : roomsDi(lok)[0]?.id, d = q.date || TODAY;
  let st = q.start;
  if (!st) { const m = d === TODAY ? Math.max(G0, Math.ceil(nowMin() / 30) * 30) : 9 * 60; st = fromMin(Math.min(m, 20 * 60)); }
  const en = fromMin(Math.min(toMin(st) + 60, G1));
  return `<a class="back" href="#/ruang?v=kalender&lok=${lok}&d=${d}">${ic('left')} Ruang meeting</a>
  <div class="page-head"><div><h1>${ed ? `Ubah Booking Ruang <span class="faint num">${ed.no}</span>` : 'Pesan Ruang Rapat'}</h1><p class="muted">Booking langsung terkonfirmasi bila ruang kosong di jam itu. Undangan Google Calendar dikirim ke peserta.</p></div></div>
  ${ed ? '' : untukBar()}
  <form class="card" style="max-width:760px" data-form="ruang" data-live="ruang" novalidate${ed ? ajuFormAttr(ed, ruangIsi(ed)) : ''}><div class="card-b form">
    <fieldset class="fs"><div class="fs-t">Lokasi</div>
      <div class="choice">${Object.entries(LOKASI).map(([k, l]) => `<label><input type="radio" name="lok" value="${k}" ${k === lok ? 'checked' : ''}><span><b>${l}</b><span>${roomsDi(k).map(r => esc(r.nama)).join(', ') || 'Belum ada ruang'}</span></span></label>`).join('')}</div>
    </fieldset>
    <fieldset class="fs"><div class="fs-t">Ruangan & waktu</div>
      <div class="choice" id="roomPick">${S.rooms.map(r => `<label data-lok="${lokRoom(r)}"${lokRoom(r) === lok ? '' : ' hidden'}><input type="radio" name="roomId" value="${r.id}" ${r.id === rId ? 'checked' : ''}><span><b>${r.nama}</b><span>Maks. ${r.kap} orang${fasTxt(r)}</span></span></label>`).join('')}</div>
      <div class="fgrid">
        <div class="f full"><label>Judul meeting</label><input type="text" name="judul" placeholder="mis. Review campaign Desember" required></div>
        <div class="f"><label>Tanggal</label><input type="date" name="tanggal" value="${d}" min="${TODAY}"></div>
        <div class="f"><label>Jumlah peserta</label><input type="number" name="peserta" value="3" min="1"></div>
        ${wktField('mulai', 'Mulai', st)}
        ${wktField('selesai', 'Selesai', en)}
      </div>
      <div class="hint" id="terpakai" style="font-size:12.5px;color:var(--muted)"></div>
      <div id="avail"></div>
    </fieldset>
    <fieldset class="fs"><div class="fs-t">Konsumsi</div>
      <div class="choice">${Object.entries(KONSUMSI).map(([k, l]) => `<div class="kons"><label><input type="checkbox" name="konsumsi" value="${k}"><span><b>${l}</b></span></label><div class="kporsi" data-kp="${k}" hidden><label for="kp-${k}">Porsi</label><input type="number" id="kp-${k}" name="porsi_${k}" min="1" value="3"></div></div>`).join('')}</div>
      <span class="hint" style="font-size:12.5px;color:var(--muted)">Boleh pilih lebih dari satu. Kosongkan bila tidak perlu.</span>
      <div data-kc hidden><div class="f"><label>Catatan konsumsi</label><input type="text" name="kcatatan" placeholder="mis. 1 vegetarian, tanpa kacang"></div></div>
    </fieldset>
    <fieldset class="fs"><div class="fs-t">Google Calendar</div>
      <label class="check"><input type="checkbox" name="gcal" checked> Buat event & kirim undangan ke peserta</label>
      <div class="f" data-g><label>Email peserta</label><textarea name="tamu" placeholder="pisahkan dengan koma, mis. dimas@..., fajar@..."></textarea></div>
    </fieldset>
    <div id="formErr"></div>
    <div class="form-foot"><a class="btn" href="${ed ? '#/ruang/' + ed.id : `#/ruang?v=kalender&lok=${lok}&d=${d}`}">Batal</a><button class="btn primary">${ed ? 'Simpan perubahan' : 'Pesan ruang'}</button></div>
  </div></form>`;
}
function konsFromForm(f) {
  const items = [...f.querySelectorAll('[name=konsumsi]:checked')].map(x => ({ j: x.value, porsi: +f.elements['porsi_' + x.value].value || 0 }));
  return items.length ? { jenis: items.map(x => x.j).join('+'), porsi: Math.max(...items.map(x => x.porsi)), items, catatan: f.elements.kcatatan.value.trim(), status: 'menunggu' } : { jenis: 'none', porsi: 0, catatan: '' };
}
/* isian waktu: kotak jam & menit terpisah, bisa diketik atau dipilih dari daftar */
/* ===== pilih jam: satu kolom, daftar pendek per 30 menit yang bisa di-scroll; tetap bisa diketik (930 / 9.30 / 09:30) ===== */
function normJam(s) {
  const m = String(s || '').trim().replace(/\s/g, '').match(/^(\d{1,2})(?:[:.]?(\d{2}))?$/) || String(s || '').trim().match(/^(\d)(\d{2})$/);
  if (!m) return '';
  const h = +m[1], mi = +(m[2] || 0);
  return h < 24 && mi < 60 ? `${pad(h)}:${pad(mi)}` : '';
}
function wktField(n, label, val, min = G0, max = G1, step = 30) {
  const list = []; for (let x = min; x <= max; x += step) list.push(fromMin(x));
  return `<div class="f"><label for="wk-${n}">${label}</label><input type="hidden" name="${n}" value="${val}"><div class="wcb"><input type="text" id="wk-${n}" inputmode="numeric" maxlength="5" autocomplete="off" class="wcbi num" name="${n}_t" value="${val}" placeholder="09:00" data-wkt="${n}" data-min="${min}" data-max="${max}" role="combobox" aria-expanded="false" aria-controls="cb-${n}"><button type="button" class="wcbt" data-act="cb-buka" tabindex="-1" aria-hidden="true">${ic('down')}</button><ul class="wcbl" id="cb-${n}" role="listbox" tabindex="-1" hidden>${list.map(x => `<li role="option" data-act="cb-pilih" data-v="${x}" class="num">${x}</li>`).join('')}</ul></div></div>`;
}
const wktBaca = (f, n) => { const i = f.elements[n + '_t'], v = normJam(i.value); return v && toMin(v) >= +i.dataset.min && toMin(v) <= +i.dataset.max ? v : ''; };
function wktSet(f, n, v) { f.elements[n].value = v; f.elements[n + '_t'].value = v; }
function cbTutup(kecuali) { document.querySelectorAll('.wcbl:not([hidden])').forEach(l => { if (l !== kecuali) { l.hidden = true; l.parentNode.querySelector('.wcbi').setAttribute('aria-expanded', 'false'); } }); }
function cbTandai(inp) {
  const l = inp.parentNode.querySelector('.wcbl'), v = normJam(inp.value), d = inp.value.replace(/\D/g, ''); let on = null, dekat = null;
  [...l.children].forEach(x => { const c = !!v && x.dataset.v === v; x.classList.toggle('on', c); x.setAttribute('aria-selected', c); if (c) on = x; });
  // sedang mengetik jam saja (mis. "1" atau "14"): gulir ke jam itu
  if (!on && d) { const awal = d.length > 1 ? [d.slice(0, 2)] : ['0' + d, d]; dekat = [...l.children].find(x => awal.some(a => x.dataset.v.startsWith(a))); }
  const t = on || dekat; if (t) l.scrollTop = t.offsetTop - l.clientHeight / 2 + 16;
}
function cbBuka(inp) { const l = inp.parentNode.querySelector('.wcbl'); cbTutup(l); l.hidden = false; inp.setAttribute('aria-expanded', 'true'); cbTandai(inp); }
function cbSelesai(inp) { // rapikan 930 -> 09:30, simpan ke kolom tersembunyi & hitung ulang
  const f = inp.form, v = normJam(inp.value); if (v) inp.value = v;
  if (f.dataset.live === 'ruang') return liveRuang(f, { target: inp });
  f.elements[inp.dataset.wkt].value = wktBaca(f, inp.dataset.wkt);
  if (f.dataset.live && LIVE[f.dataset.live]) LIVE[f.dataset.live](f, { target: inp });
}
const RUANG_ACT = {
  'cb-buka': (d, el) => { const inp = el.parentNode.querySelector('.wcbi'), buka = el.parentNode.querySelector('.wcbl').hidden; inp.focus(); if (buka) cbBuka(inp); else cbTutup(); },
  'cb-pilih': (d, el) => { const inp = el.closest('.wcb').querySelector('.wcbi'); inp.value = d.v; cbTutup(); cbSelesai(inp); inp.focus({ preventScroll: true }); cbTutup(); }
};
document.addEventListener('focusin', e => { if (e.target.matches('.wcbi')) e.target.select(); else if (!e.target.closest('.wcb')) cbTutup(); });
document.addEventListener('mousedown', e => { if (e.target.closest('.wcbl')) e.preventDefault(); else if (!e.target.closest('.wcb')) cbTutup(); });
document.addEventListener('click', e => { if (e.target.matches('.wcbi')) cbBuka(e.target); });
document.addEventListener('focusout', e => { if (e.target.matches('.wcbi')) { const inp = e.target; if (!inp.isConnected) return; setTimeout(() => { if (inp.isConnected && document.activeElement !== inp) { const l = inp.parentNode.querySelector('.wcbl'); if (!inp.parentNode.contains(document.activeElement)) { l.hidden = true; inp.setAttribute('aria-expanded', 'false'); } cbSelesai(inp); } }, 0); } });
document.addEventListener('input', e => {
  if (!e.target.matches('.wcbi')) return;
  const inp = e.target; inp.value = inp.value.replace(/[^\d:.]/g, '');
  if (inp.parentNode.querySelector('.wcbl').hidden) cbBuka(inp); else cbTandai(inp);
}, true);
document.addEventListener('keydown', e => {
  if (!e.target.matches('.wcbi')) return;
  const inp = e.target, l = inp.parentNode.querySelector('.wcbl'), it = [...l.children];
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault(); if (l.hidden) cbBuka(inp);
    const v = normJam(inp.value); let k = it.findIndex(x => x.dataset.v === v);
    if (k < 0) { k = it.findIndex(x => v && x.dataset.v > v); if (e.key === 'ArrowDown') k = (k < 0 ? it.length : k) - 1; else if (k < 0) k = it.length; }
    k = Math.max(0, Math.min(it.length - 1, k + (e.key === 'ArrowDown' ? 1 : -1)));
    inp.value = it[k].dataset.v; inp.select(); cbTandai(inp); cbSelesai(inp);
  } else if (e.key === 'Enter') { e.preventDefault(); cbTutup(); cbSelesai(inp); }
  else if (e.key === 'Escape' && !l.hidden) { e.stopPropagation(); cbTutup(); }
});
function ruangFromForm(f) {
  const g = n => f.elements[n] ? f.elements[n].value : '';
  return { id: f.dataset.edit || undefined, roomId: (f.querySelector('[name=roomId]:checked') || {}).value, judul: g('judul').trim(), tanggal: g('tanggal'), peserta: +g('peserta') || 0, mulai: g('mulai'), selesai: g('selesai'), konsumsi: konsFromForm(f), gcal: f.elements.gcal.checked, tamu: g('tamu').trim() };
}
function ruangErrors(b) {
  const e = [], r = room(b.roomId);
  if (konsItems(b.konsumsi).some(x => x.porsi < 1)) e.push('Jumlah porsi konsumsi minimal 1.');
  if (!b.mulai || !b.selesai) return [...e, `Isi jam antara ${jam(fromMin(G0))} dan ${jam(fromMin(G1))}, mis. 09:30.`];
  if (toMin(b.selesai) <= toMin(b.mulai)) e.push('Jam selesai harus setelah jam mulai.');
  if (b.peserta > r.kap) { const lain = roomsDi(lokRoom(r)).filter(x => x.id !== r.id && x.kap >= b.peserta).sort((p, q) => p.kap - q.kap)[0];
    e.push(`${r.nama} maksimal ${r.kap} orang. ${lain ? `Coba ${lain.nama}.` : `Tidak ada ruang di ${LOKASI[lokRoom(r)]} untuk ${b.peserta} orang.`}`); }
  if (b.tanggal === TODAY && toMin(b.mulai) < nowMin() - 15) e.push('Jam mulai sudah lewat.');
  const c = roomConflicts(b.roomId, b.tanggal, b.mulai, b.selesai, b.id);
  if (c.length) e.push(`Bentrok dengan "${esc(c[0].judul)}" (${jam(c[0].mulai)}–${jam(c[0].selesai)}, ${esc(user(c[0].userId).nama)}).`);
  return e;
}
function liveRuang(f, e) {
  const w = e && e.target.dataset && e.target.dataset.wkt, x = f.elements;
  if (e && e.target.name === 'lok') {   // ganti lokasi: tampilkan ruang di lokasi itu saja, pilih ruang pertamanya
    const lok = e.target.value; lokSimpan(lok);
    f.querySelectorAll('#roomPick [data-lok]').forEach(l => { l.hidden = l.dataset.lok !== lok; });
    const r = f.querySelector(`#roomPick [data-lok="${lok}"] input`); if (r) r.checked = true;
  }
  if (w && e.type === 'input') return; // masih mengetik; dihitung saat pilih / Enter / pindah kolom
  if (w) {
    const v = wktBaca(f, w), lama = x[w].value, dur = lama && x.selesai.value ? toMin(x.selesai.value) - toMin(x.mulai.value) : 60;
    x[w].value = v;
    if (w === 'selesai') f.dataset.selesaiDiubah = 1;
    // jam mulai digeser: jam selesai ikut, selama belum diatur sendiri atau jadi terbalik
    if (w === 'mulai' && v && v !== lama && (!f.dataset.selesaiDiubah || toMin(x.selesai.value || '00:00') <= toMin(v))) wktSet(f, 'selesai', fromMin(Math.min(toMin(v) + (dur > 0 ? dur : 60), G1)));
  }
  const b = ruangFromForm(f);
  const pakai = roomConflicts(b.roomId, b.tanggal, fromMin(G0), fromMin(G1), b.id).sort((p, q) => p.mulai.localeCompare(q.mulai));
  $('#terpakai').textContent = pakai.length ? `Sudah dipesan: ${pakai.map(p => `${jam(p.mulai)}–${jam(p.selesai)}`).join(', ')}` : '';
  if (e && e.target.name === 'peserta') f.querySelectorAll('[name^=porsi_]').forEach(x => { if (!x.dataset.diubah) x.value = b.peserta || 1; });
  if (e && /^porsi_/.test(e.target.name)) e.target.dataset.diubah = 1;
  f.querySelectorAll('[data-kp]').forEach(x => { x.hidden = !f.querySelector(`[name=konsumsi][value=${x.dataset.kp}]`).checked; });
  f.querySelector('[data-kc]').hidden = b.konsumsi.jenis === 'none';
  f.querySelector('[data-g]').hidden = !b.gcal;
  const err = b.judul || e ? ruangErrors(b) : [];
  $('#avail').innerHTML = err.length ? `<div class="alert">${err.join('<br>')}</div>` : `<div class="alert info">${room(b.roomId).nama} tersedia ${fd(b.tanggal)}, ${jam(b.mulai)}–${jam(b.selesai)}.</div>`;
}

function gcalUrl(b) {
  const r = room(b.roomId), f = (d, t) => d.replace(/-/g, '') + 'T' + t.replace(':', '') + '00';
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(b.judul)}&dates=${f(b.tanggal, b.mulai)}/${f(b.tanggal, b.selesai)}&ctz=Asia/Jakarta&location=${encodeURIComponent(r.nama + ' · Kantor Momiasi')}`;
}
/* perpanjang meeting: tombol +15/+30/+60 menit, yang menabrak booking berikutnya dinonaktifkan */
function roomWaktu(b) {
  const next = S.roomb.filter(x => x.id !== b.id && x.roomId === b.roomId && x.tanggal === b.tanggal && ['menunggu_hcga', 'disetujui'].includes(x.status) && toMin(x.mulai) >= toMin(b.selesai)).sort((x, y) => x.mulai.localeCompare(y.mulai))[0];
  const batas = next ? toMin(next.mulai) : 23 * 60 + 59;
  const ext = [15, 30, 60].map(x => { const ok = toMin(b.selesai) + x <= batas; return `<button class="btn" data-act="room-ext" data-id="${b.id}" data-m="${x}"${ok ? '' : ` disabled title="Bentrok dengan booking berikutnya"`}>+${x} mnt</button>`; }).join('');
  return { ext, info: next ? `Ruangan kosong sampai ${jam(next.mulai)}, lalu dipakai "${esc(next.judul)}"` : 'Tidak ada booking lain setelahnya hari itu' };
}
function vRuangDetail(id) {
  const b = S.roomb.find(x => x.id === id);
  if (!b) return notFound();
  const u = user(b.userId), r = room(b.roomId), st = roomState(b), m = me();
  let act = '';
  if (isHCGA() && b.status === 'menunggu_hcga') {
    const c = roomConflicts(b.roomId, b.tanggal, b.mulai, b.selesai, b.id).filter(x => x.status === 'disetujui');
    act = `<div class="act amber"><div><b>Menunggu persetujuan HCGA</b><p>${c.length ? `Perhatian: bentrok dengan "${esc(c[0].judul)}".` : 'Slot tersedia.'}${b.konsumsi.jenis !== 'none' ? ` Termasuk konsumsi: ${konsTeks(b.konsumsi).toLowerCase()}.` : ''}</p></div><div class="btns"><button class="btn danger" data-act="room-reject" data-id="${b.id}">Tolak</button><button class="btn primary" data-act="room-approve" data-id="${b.id}">Setujui</button></div></div>`;
  } else if (isHCGA() && b.status === 'disetujui' && b.konsumsi?.status === 'menunggu') {
    act = `<div class="act amber"><div><b>Konsumsi meeting menunggu persetujuan</b><p>${konsTeks(b.konsumsi)} untuk ${b.peserta} peserta${b.konsumsi.catatan ? ' · ' + esc(b.konsumsi.catatan) : ''}. Ruangannya sudah terpesan.</p></div><div class="btns"><button class="btn danger" data-act="rk-tolak" data-id="${b.id}">Tolak konsumsi</button><button class="btn primary" data-act="rk-ok" data-id="${b.id}">Setujui konsumsi</button></div></div>`;
  } else if (st === 'berlangsung' && (b.userId === m.id || isHCGA())) {
    const w = roomWaktu(b);
    act = `<div class="act"><div><b>Meeting berlangsung · selesai ${jam(b.selesai)}</b><p>${w.info}. Selesaikan lebih awal supaya ruangan bisa dipakai orang lain, atau perpanjang bila butuh tambahan waktu.</p></div><div class="btns">${w.ext}<button class="btn" data-act="room-end" data-id="${b.id}">Selesai sekarang</button></div></div>`;
  } else if (b.userId === m.id && ['menunggu_hcga', 'disetujui'].includes(st)) {
    act = `<div class="act"><div><b>${st === 'disetujui' ? 'Booking disetujui' : 'Menunggu persetujuan HCGA'}</b><p>${st === 'disetujui' ? `Ruangan sudah terkonfirmasi untuk Anda. Batalkan bila tidak jadi dipakai supaya bisa dipesan orang lain. ${roomWaktu(b).info}.` : 'Slot ini sudah ditahan untuk Anda sampai ada keputusan.'}</p></div><div class="btns">${st === 'disetujui' ? `${roomWaktu(b).ext}<a class="btn" href="${gcalUrl(b)}" target="_blank" rel="noopener">${ic('cal')} Tambah ke Google Calendar</a>` : ''}<button class="btn danger" data-act="room-cancel" data-id="${b.id}">Batalkan</button></div></div>`;
  }
  return `<a class="back" href="#/ruang?v=kalender&d=${b.tanggal}">${ic('left')} Ruang meeting</a>
  <div class="page-head"><div><div class="eyebrow num">${b.no}</div><h1>${esc(b.judul)}</h1><p class="muted">${r.nama} · ${fd(b.tanggal)} · ${jam(b.mulai)}–${jam(b.selesai)}</p></div>${pill(st)}</div>
  ${ajuBar('ruang', b)}${act}
  <div class="cols-main"><div>${card('Detail booking', `<div class="card-b"><dl class="d"><dt>Pemesan</dt><dd>${esc(u.nama)} · ${esc(u.dept)}</dd><dt>Ruangan</dt><dd>${r.nama} · maks. ${r.kap} orang</dd><dt>Waktu</dt><dd>${fd(b.tanggal)}, ${jam(b.mulai)}–${jam(b.selesai)}</dd><dt>Peserta</dt><dd>${b.peserta} orang</dd><dt>Konsumsi</dt><dd>${konsTeks(b.konsumsi)}${b.konsumsi.jenis !== 'none' && b.konsumsi.catatan ? ' · ' + esc(b.konsumsi.catatan) : ''}${KONS_ST[b.konsumsi.status] ? `<span class="s">${KONS_ST[b.konsumsi.status]}${b.konsumsi.alasan ? ': ' + esc(b.konsumsi.alasan) : ''}</span>` : ''}</dd><dt>Google Calendar</dt><dd>${b.gcal ? (b.status === 'disetujui' ? 'Event dibuat, undangan terkirim' : 'Dibuat setelah disetujui') : 'Tidak'}${b.tamu ? `<br><span class="muted">${esc(b.tamu)}</span>` : ''}</dd></dl></div>`)}</div>
  <div>${card('Riwayat', `<div class="card-b">${timeline(b.log)}</div>`)}</div></div>`;
}

function vLayarSemua() {
  const d = new Date(), all = S.rooms.map(roomStatus);
  return `<div class="layar multi"><div class="lh"><div class="lw">${LOGO()}</div><div class="clock">${pad(d.getHours())}.${pad(d.getMinutes())}</div></div>
    <div class="lgrid">${all.map(x => `<div class="lcol ${x.cls}"><div class="lroom">${x.r.nama} · ${x.r.kap} orang</div><div class="lstate">${x.state}</div><div class="lcur">${x.main}</div><div class="lsub">${x.sub}</div>${x.prog != null ? `<div class="meter big"><span style="width:${Math.round(x.prog * 100)}%"></span></div>` : '<div class="band"></div>'}
      <div class="lnext"><h4>Berikutnya</h4>${x.next.length ? x.next.slice(0, 4).map(b => `<div><span>${jam(b.mulai)}–${jam(b.selesai)}</span><span>${esc(b.judul)}</span></div>`).join('') : '<div><span>–</span><span>Tidak ada lagi hari ini</span></div>'}</div></div>`).join('')}</div>
    <a class="exit" href="#/ruang">Keluar dari mode layar</a></div>`;
}
function vLayar(id) {
  if (id === 'semua') return vLayarSemua();
  const r = room(id);
  if (!r) return notFound();
  const n = nowMin();
  const list = S.roomb.filter(b => b.roomId === id && b.tanggal === TODAY && b.status === 'disetujui' && roomState(b) !== 'hangus').sort((a, b) => a.mulai.localeCompare(b.mulai));
  const cur = list.find(b => toMin(b.mulai) <= n && n < toMin(b.selesai));
  const next = list.filter(b => toMin(b.mulai) > n);
  const d = new Date();
  let cls = 'free', state = 'Tersedia', main = next.length ? `Kosong sampai ${jam(next[0].mulai)}` : 'Kosong sepanjang sisa hari ini', sub = 'Pesan lewat Momiasi HCS';
  if (cur) { cls = 'busy'; state = 'Sedang dipakai'; main = esc(cur.judul); sub = `${esc(user(cur.userId).nama)} · sampai ${jam(cur.selesai)}`; }
  return `<div class="layar ${cls}"><div class="lh"><div class="lw">${LOGO()}</div><div class="clock">${pad(d.getHours())}.${pad(d.getMinutes())}</div></div>
    <div class="lroom">${r.nama} · ${r.kap} orang</div>
    <div class="lstate">${state}</div><div class="lcur">${main}</div><div class="lsub">${sub}</div>
    <div class="band"></div>
    <div class="lnext"><h4>Jadwal hari ini</h4>${list.length ? list.map(b => `<div><span>${jam(b.mulai)}–${jam(b.selesai)}</span><span>${esc(b.judul)}</span></div>`).join('') : '<div><span>–</span><span>Belum ada booking</span></div>'}</div>
    <a class="exit" href="#/ruang">Keluar dari mode layar</a></div>`;
}

/* ===== PERSETUJUAN ===== */
/* pilihan fungsi HC per akun (hanya untuk peran Admin / Super Admin) */
const fungsiChips = u => ['admin', 'superadmin'].includes(u.role) ? `<div class="hcf-chips" role="group" aria-label="Fungsi HC ${esc(u.nama)}">${Object.keys(HC_FUNGSI).map(f => { const on = fungsiOf(u).includes(f); return `<button type="button" class="hcf-chip${on ? ' on' : ''}" data-act="user-fungsi" data-id="${u.id}" data-f="${f}" aria-pressed="${on}" title="${HC_FUNGSI_L[f]}">${HC_FUNGSI[f]}</button>`; }).join('')}</div>` : '<span class="faint">–</span>';
function delegKartu() { const g = S.delegasi; return card('Delegasi saat cuti', `<form class="card-b" data-form="delegasi">${g && g.from === me().id ? `<div class="alert info" style="margin-bottom:12px">Approval Anda didelegasikan ke <b>${esc(user(g.to).nama)}</b> pada ${fds(g.mulai)} – ${fds(g.sampai)}. <button type="button" class="btn sm" data-act="deleg-clear" style="margin-left:8px">Hapus delegasi</button></div>` : ''}
      <div class="fgrid"><div class="f"><label>Delegasikan ke</label><select name="to">${opts(S.users.filter(u => u.id !== me().id && !['Driver'].includes(u.posisi)).map(u => [u.id, `${u.nama} · ${u.jabatan}`]), g?.to || 'u6')}</select></div><div></div>
      <div class="f"><label>Mulai</label><input type="date" name="mulai" value="${g?.mulai || TODAY}"></div><div class="f"><label>Sampai</label><input type="date" name="sampai" value="${g?.sampai || addDays(TODAY, 5)}"></div></div>
      <div class="form-foot"><button class="btn">Simpan delegasi</button></div></form>`, '', 'Pengajuan tim diteruskan ke orang yang Anda tunjuk'); }
/* daftar sub-modul persetujuan per modul (HC melihat semua; atasan/direktur hanya yang relevan) */
/* tab persetujuan HC, dikelompokkan per divisi */
function apprDivisi(p) {
  const L = lndPending(true), T = taPending(true);
  return [
    ['lnd', 'LnD & PM', [['training', 'Pelatihan', L.hc], ['piagam', 'Piagam', L.piagam], ['karir', 'Career Movement', karirPendingHC()]]],
    ['ga', 'GA & Admin', [['dinas', 'Dinas', p.dinas], ['pesan', 'Tiket & Uang Muka', p.pesan], ['finance', 'Proses Finance', p.finance], ['settle', 'Realisasi', p.settle], ['konsumsi', 'Konsumsi', [...p.kons, ...p.ruangKons]], ['aset', 'Permintaan Pembelian', p.aset], ['akun', 'Pendaftar Akun', regPending()]]],
    ['ta', 'TA', [['fpk', 'FPK', T.hc]]]];
}
function karirApprTable(list) {
  return list.length ? `<div class="tw"><table class="t"><thead><tr><th>No.</th><th>Jenis</th><th>Posisi tujuan</th><th class="hide-sm">Kandidat</th><th>Pengaju</th><th></th></tr></thead><tbody>${list.map(k => `<tr class="click" data-href="#/karir/${k.id}"><td class="num">${k.no}<span class="s">${fd(k.tglAju)}</span></td><td>${KM_JENIS[k.jenis]}</td><td><b>${esc(k.tujuan.jabatan)}</b><span class="s">${esc(k.tujuan.level)} · ${esc(k.tujuan.dept)}</span></td><td class="hide-sm">${k.kandidat.map(id => esc(user(id).nama)).join(', ')}</td><td>${userCell(k.userId)}</td><td class="r"><a class="btn sm primary" href="#/karir/${k.id}">Tinjau</a></td></tr>`).join('')}</tbody></table></div>` : empty('Tidak ada pengajuan career movement yang menunggu.');
}
function vPersetujuan(q) {
  const p = isHCGA() ? pending(true) : pending();
  if (!isHCGA()) {
    const L = lndPending(), T = taPending();
    return `<div class="page-head"><div><h1>Persetujuan</h1><p class="muted">Pengajuan tim Anda yang menunggu keputusan.</p></div></div>
    ${card('Perjalanan dinas', p.atasan.length ? tripTable(p.atasan, true) : empty('Tidak ada pengajuan yang menunggu.'), '', p.atasan.length ? `${p.atasan.length} menunggu` : '')}
    ${card('Permintaan pembelian', p.asetAtasan.length ? asetTable(p.asetAtasan, true) : empty('Tidak ada pengajuan yang menunggu.'), '', p.asetAtasan.length ? `${p.asetAtasan.length} menunggu` : '')}
    ${isDir() || T.dir.length ? card('Permintaan karyawan (FPK)', T.dir.length ? fpkTable(T.dir) : empty('Tidak ada FPK yang menunggu.'), '', T.dir.length ? T.dir.length + ' menunggu' : '') : ''}
    ${card('Pengajuan training', L.atasan.length ? trTable(L.atasan, true) : empty('Tidak ada pengajuan training yang menunggu.'), '', L.atasan.length ? `${L.atasan.length} menunggu` : '')}
    ${delegKartu()}`;
  }
  const G = apprDivisi(p), jml = its => its.reduce((a, x) => a + x[2].length, 0);
  const div = G.find(g => g[2].some(x => x[0] === q.tab)) || G.find(g => g[0] === q.div) || G.find(g => jml(g[2])) || G[0];
  const its = div[2], tab = its.some(x => x[0] === q.tab) ? q.tab : (its.find(x => x[2].length) || its[0])[0];
  let body = '';
  {
    if (tab === 'dinas' || tab === 'pesan' || tab === 'finance' || tab === 'settle') body = tripTable(p[tab], true);
    if (tab === 'mobil') body = p.mobil.length ? `<div class="tw"><table class="t"><thead><tr><th>Tanggal & jam</th><th>Pemohon</th><th>Tujuan</th><th></th></tr></thead><tbody>${p.mobil.map(c => `<tr class="click" data-href="#/mobil/${c.id}"><td class="num">${relDay(c.tanggal)}<span class="s">${carJam(c)}</span></td><td>${userCell(c.userId)}</td><td>${esc(c.tujuan)}<span class="s">${c.penumpang} orang</span></td><td class="r"><a class="btn sm" href="#/mobil/${c.id}">Jadwalkan</a></td></tr>`).join('')}</tbody></table></div>` : empty('Tidak ada permintaan mobil.');
    if (tab === 'aset') body = asetTable(p.aset, true);
    if (tab === 'konsumsi') {
      const mendadak = p.kons.length + p.konsAntar.length ? konsTable([...p.kons, ...p.konsAntar].sort((a, b) => (a.tanggal + a.jam).localeCompare(b.tanggal + b.jam)), true, true) : '';
      const meeting = (p.ruangKons.length ? `<h3 class="psub">Konsumsi meeting <span class="muted">· ruang sudah terpesan, tinggal setujui konsumsinya</span></h3><div class="tw"><table class="t"><thead><tr><th>Waktu</th><th>Pemesan</th><th>Meeting</th><th>Konsumsi</th><th></th></tr></thead><tbody>${p.ruangKons.map(b => `<tr class="click" data-href="#/ruang/${b.id}"><td class="num">${relDay(b.tanggal)}<span class="s">${jam(b.mulai)}–${jam(b.selesai)}</span></td><td>${userCell(b.userId)}</td><td>${esc(b.judul)}<span class="s">${room(b.roomId).nama} · ${b.peserta} orang</span></td><td>${konsItems(b.konsumsi).map(x => `${KONSUMSI[x.j]}<span class="s">${x.porsi} porsi</span>`).join('')}${b.konsumsi.catatan ? `<span class="s">${esc(b.konsumsi.catatan)}</span>` : ''}</td><td class="r"><div class="btns" style="justify-content:flex-end;flex-wrap:nowrap"><button class="btn sm danger" data-act="rk-tolak" data-id="${b.id}">Tolak</button><button class="btn sm primary" data-act="rk-ok" data-id="${b.id}">Setujui</button></div></td></tr>`).join('')}</tbody></table></div>` : '');
      body = mendadak && meeting ? `<h3 class="psub">Konsumsi non-meeting <span class="muted">· tamu, lembur &amp; kebutuhan lain di luar meeting</span></h3>${mendadak}${meeting}` : mendadak || meeting || empty('Tidak ada pengajuan konsumsi yang menunggu.');
    }
    if (tab === 'akun') body = regTable();
    if (tab === 'training') body = trTable(lndPending(true).hc, true);
    if (tab === 'fpk') body = fpkTable(taPending(true).hc);
    if (tab === 'piagam') { const pg = lndPending(true).piagam; body = pg.length ? `<div class="list">${pg.map(({ t, u }) => `<div class="row nw" data-href="#/training/${t.id}" role="link" tabindex="0"><span class="rm"><span class="rt">${esc(user(u).nama)}</span><span class="rs">${esc(t.judul)} · ${fds(t.tanggal)}</span></span><span class="rr"><button class="btn sm" data-act="pg-reject" data-id="${t.id}" data-u="${u}">Tolak</button><button class="btn sm primary" data-act="pg-approve" data-id="${t.id}" data-u="${u}">Acc piagam</button></span></div>`).join('')}</div>` : empty('Tidak ada pengajuan piagam.'); }
    if (tab === 'ruang') body = p.ruang.length ? `<div class="tw"><table class="t"><thead><tr><th>Waktu</th><th>Pemesan</th><th>Meeting</th><th class="hide-sm">Konsumsi</th><th></th></tr></thead><tbody>${p.ruang.map(b => { const c = roomConflicts(b.roomId, b.tanggal, b.mulai, b.selesai, b.id).filter(x => x.status === 'disetujui'); return `<tr class="click" data-href="#/ruang/${b.id}"><td class="num">${relDay(b.tanggal)}<span class="s">${jam(b.mulai)}–${jam(b.selesai)}</span></td><td>${userCell(b.userId)}</td><td>${esc(b.judul)}<span class="s">${room(b.roomId).nama} · ${b.peserta} orang${c.length ? ' · <b style="color:var(--red)">bentrok</b>' : ''}</span></td><td class="hide-sm">${b.konsumsi.jenis === 'none' ? '<span class="faint">–</span>' : konsItems(b.konsumsi).map(x => `${KONSUMSI[x.j]}<span class="s">${x.porsi} porsi</span>`).join('')}</td><td class="r"><div class="btns" style="justify-content:flex-end;flex-wrap:nowrap"><button class="btn sm danger" data-act="room-reject" data-id="${b.id}">Tolak</button><button class="btn sm primary" data-act="room-approve" data-id="${b.id}">Setujui</button></div></td></tr>`; }).join('')}</tbody></table></div>` : empty('Tidak ada booking yang menunggu.');
  if (tab === 'karir') body = karirApprTable(karirPendingHC());
  }
  const tf = { dinas: 'ga', pesan: 'ga', finance: 'ga', settle: 'ga', mobil: 'ga', ruang: 'ga', konsumsi: 'ga', aset: 'ga', fpk: 'ta', training: 'lnd', piagam: 'lnd' }[tab];
  const lihat = tf && !hcBoleh(tf) ? `<div class="alert info hcf-info">${ic('eye')}<span>Approval ini dipegang <b>tim ${HC_FUNGSI[tf]}</b> (${hcFungsiIds(tf).map(id => esc(user(id).nama.split(' ')[0])).join(', ')}). Anda bisa melihat${tf === 'ta' ? ', kecuali FPK yang menunggu persetujuan HC Manager' : ''}${tf === 'ga' ? ', kecuali yang memang menunggu persetujuan Anda' : ''}.</span></div>` : '';
  const cnt = n => `<span class="c${n ? ' due' : ''}"${n ? ` title="${n} belum diproses"` : ''}>${n}</span>`;
  return `<div class="page-head"><div><h1>Persetujuan</h1><p class="muted">Semua yang menunggu tindakan tim HC${fungsiOf(me()).length ? ` · fungsi Anda: <b>${fungsiOf(me()).map(f => HC_FUNGSI[f]).join(', ')}</b>` : ''}.</p></div></div>
  <div class="tabs divtabs">${G.map(g => `<a href="#/persetujuan?div=${g[0]}" class="${g === div ? 'on' : ''}">${g[1]} ${cnt(jml(g[2]))}</a>`).join('')}</div>
  ${its.length > 1 ? `<div class="tabs">${its.map(([k, l, list]) => `<a href="#/persetujuan?tab=${k}" class="${tab === k ? 'on' : ''}">${l} ${cnt(list.length)}</a>`).join('')}</div>` : ''}
  ${lihat}${fbar('appr', { dept: true })}
  <section class="card">${body}</section>`;
}

/* ===== LAPORAN ===== */
function reportData(ym) {
  const inM = s => s && s.slice(0, 7) === ym;
  const depts = [...new Set(S.users.map(u => u.dept))];
  const trips = S.trips.filter(t => inM(t.berangkat) && !['ditolak', 'dibatalkan'].includes(t.status));
  const dinas = depts.map(d => { const ts = trips.filter(t => user(t.userId).dept === d); return { dept: d, n: ts.length, hari: ts.reduce((a, t) => a + allowance(t).days, 0), ca: ts.reduce((a, t) => a + (t.caPaidAt ? t.ca : 0), 0), real: ts.reduce((a, t) => a + (t.settlement?.verifiedAt ? t.settlement.dibayar ?? settleTotal(t) : 0), 0) }; }).filter(x => x.n);
  const caOpen = S.trips.filter(t => t.caPaidAt && ['siap', 'settlement'].includes(t.status)).map(t => ({ t, umur: Math.max(0, daysBetween(t.pulang, TODAY)) }));
  const cars = S.cars.filter(c => inM(c.tanggal) && c.status === 'selesai');
  const mobil = S.vehicles.map(v => { const cs = cars.filter(c => c.assign?.vehicleId === v.id); return { v, n: cs.length, km: cs.reduce((a, c) => a + (c.trip ? c.trip.odoEnd - c.trip.odoStart : 0), 0), bbm: cs.reduce((a, c) => a + (c.trip?.bbm || 0), 0), tolpk: cs.reduce((a, c) => a + (c.trip ? c.trip.tol + c.trip.parkir : 0), 0) }; });
  const ext = cars.filter(c => c.assign && c.assign.type !== 'kantor');
  // working days in month up to today (or full month if past)
  const [y, mo] = ym.split('-').map(Number); let wd = 0;
  for (let d = new Date(y, mo - 1, 1); d.getMonth() === mo - 1; d.setDate(d.getDate() + 1)) { if (iso(d) > TODAY) break; if (d.getDay() % 6) wd++; }
  const ruang = S.rooms.map(r => { const bs = S.roomb.filter(b => b.roomId === r.id && inM(b.tanggal) && b.tanggal <= TODAY && b.status === 'disetujui'); const mins = bs.reduce((a, b) => a + toMin(b.selesai) - toMin(b.mulai), 0); return { r, n: bs.length, jam: mins / 60, util: wd ? mins / (wd * 9 * 60) : 0 }; });
  const pend = [];
  S.trips.filter(t => ['menunggu_atasan', 'menunggu_hcga', 'pemesanan', 'finance', 'settlement'].includes(t.status)).forEach(t => pend.push({ jenis: 'Dinas', no: t.no, siapa: user(t.userId).nama, tahap: ST[t.status][0], umur: (Date.now() - t.log[t.log.length - 1].t) / 864e5, href: `#/dinas/${t.id}` }));
  S.cars.filter(c => c.status === 'menunggu_hcga').forEach(c => pend.push({ jenis: 'Mobil', no: c.no, siapa: user(c.userId).nama, tahap: 'Menunggu HCGA', umur: (Date.now() - c.log[c.log.length - 1].t) / 864e5, href: `#/mobil/${c.id}` }));
  S.aset.filter(a => ['menunggu_atasan', 'menunggu_hcga'].includes(a.status)).forEach(a => pend.push({ jenis: 'Aset', no: a.no, siapa: user(a.userId).nama, tahap: apprNow(a) ? 'Menunggu ' + user(apprNow(a).uid).nama : 'Menunggu HCGA', umur: (Date.now() - a.log[a.log.length - 1].t) / 864e5, href: `#/aset/${a.id}` }));
  S.roomb.filter(b => b.status === 'menunggu_hcga').forEach(b => pend.push({ jenis: 'Ruang', no: b.no, siapa: user(b.userId).nama, tahap: 'Menunggu HCGA', umur: b.log.length ? (Date.now() - b.log[b.log.length - 1].t) / 864e5 : 0, href: `#/ruang/${b.id}` }));
  pend.sort((a, b) => b.umur - a.umur);
  return { dinas, caOpen, mobil, ext, ruang, pend, wd };
}
const umurTxt = d => d < 1 / 24 ? 'baru saja' : d < 1 ? Math.round(d * 24) + ' jam' : Math.floor(d) + ' hari';

function vLaporan(q) {
  const months = [0, 1, 2].map(i => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - i); return iso(d).slice(0, 7); });
  const ym = q.m || months[0];
  const R = reportData(ym);
  const mLabel = s => `${BULAN[+s.slice(5) - 1]} ${s.slice(0, 4)}`;
  const dl = k => `<button class="btn sm" data-act="csv" data-k="${k}" data-m="${ym}">${ic('dl')} Excel</button>`;
  const sum = (a, k) => a.reduce((x, y) => x + y[k], 0);
  const m6 = [5, 4, 3, 2, 1, 0].map(monthKey);
  return `<div class="page-head"><div><h1>Laporan</h1><p class="muted">Ringkasan biaya dan pemakaian fasilitas GA.</p></div><select style="width:auto" data-nav="laporan">${months.map(m => `<option value="${m}" ${m === ym ? 'selected' : ''}>${mLabel(m)}</option>`).join('')}</select></div>
  <div class="cols">
    <div>${card('CA perjalanan dinas dicairkan', `<div class="card-b">${colChart(m6.map(m => ({ label: BLN[+m.slice(5) - 1], value: caMonth(m), tip: `${mLabel(m)}: ${rp(caMonth(m))}` })), rpc, v => v ? rpc(v).replace('Rp ', '') : '0')}</div>`, '', '6 bulan terakhir')}</div>
    <div>${card('Kepadatan ruang meeting', `<div class="card-b">${heatCard(4)}</div>`, '', '4 minggu terakhir')}</div>
  </div>
  ${card('Biaya perjalanan dinas per departemen', R.dinas.length ? `<div class="tw"><table class="t"><thead><tr><th>Departemen</th><th class="r">Perjalanan</th><th class="r">Hari dinas</th><th class="r">CA dicairkan</th><th class="r">Realisasi (terverifikasi)</th></tr></thead><tbody>${R.dinas.map(x => `<tr><td>${esc(x.dept)}</td><td class="r num">${x.n}</td><td class="r num">${x.hari}</td><td class="r num">${rp(x.ca)}</td><td class="r num">${rp(x.real)}</td></tr>`).join('')}</tbody><tfoot><tr><td>Total</td><td class="r num">${sum(R.dinas, 'n')}</td><td class="r num">${sum(R.dinas, 'hari')}</td><td class="r num">${rp(sum(R.dinas, 'ca'))}</td><td class="r num">${rp(sum(R.dinas, 'real'))}</td></tr></tfoot></table></div>` : empty('Tidak ada perjalanan dinas di bulan ini.'), dl('dinas'), `berangkat di ${mLabel(ym)} · tidak termasuk tiket & hotel`)}
  ${card('CA belum di-settle', R.caOpen.length ? `<div class="tw"><table class="t"><thead><tr><th>No.</th><th>Karyawan</th><th>Tujuan</th><th class="r">CA</th><th>Status</th><th class="r">Lewat sejak pulang</th></tr></thead><tbody>${R.caOpen.map(({ t, umur }) => `<tr class="click" data-href="#/dinas/${t.id}"><td class="num">${t.no}</td><td>${userCell(t.userId)}</td><td>${esc(t.tujuan)}<span class="s">pulang ${fds(t.pulang)}</span></td><td class="r num">${rp(t.ca)}</td><td>${tripPill(t)}</td><td class="r num">${umur} hari</td></tr>`).join('')}</tbody></table></div>` : empty('Semua CA sudah di-settle.'), dl('ca'), 'semua periode')}
  <div class="cols">
  ${card('Pemakaian mobil kantor', `<div class="tw"><table class="t"><thead><tr><th>Kendaraan</th><th class="r">Trip</th><th class="r">Jarak</th><th class="r">BBM</th><th class="r">Tol & parkir</th></tr></thead><tbody>${R.mobil.map(x => `<tr><td>${esc(x.v.nama.replace('Daihatsu ', '').replace('Toyota ', ''))}<span class="s num">${x.v.plat}</span></td><td class="r num">${x.n}</td><td class="r num">${x.km} km</td><td class="r num">${rp(x.bbm)}</td><td class="r num">${rp(x.tolpk)}</td></tr>`).join('')}</tbody><tfoot><tr><td>Total</td><td class="r num">${sum(R.mobil, 'n')}</td><td class="r num">${sum(R.mobil, 'km')} km</td><td class="r num">${rp(sum(R.mobil, 'bbm'))}</td><td class="r num">${rp(sum(R.mobil, 'tolpk'))}</td></tr></tfoot></table></div>
    <div class="card-b" style="border-top:1px solid var(--line-2)">${kv('Mobil eksternal & transportasi umum', `${R.ext.length} trip · ${rp(R.ext.reduce((a, c) => a + (c.assign.biaya || 0), 0))}`)}</div>`, dl('mobil'))}
  ${card('Pemakaian ruang meeting', `<div class="tw"><table class="t"><thead><tr><th>Ruangan</th><th class="r">Booking</th><th class="r">Jam terpakai</th><th class="r">Utilisasi</th></tr></thead><tbody>${R.ruang.map(x => `<tr><td>${x.r.nama}<span class="s">${x.r.kap} orang</span></td><td class="r num">${x.n}</td><td class="r num">${x.jam.toLocaleString('id-ID', { maximumFractionDigits: 1 })} jam</td><td class="r num">${Math.round(x.util * 100)}%</td></tr>`).join('')}</tbody></table></div><div class="card-b muted" style="font-size:12px;border-top:1px solid var(--line-2)">Utilisasi = jam terpakai (booking disetujui) ÷ ${R.wd} hari kerja × 9 jam.</div>`, dl('ruang'))}
  </div>
  ${card('Permintaan pembelian per kategori', (() => { const rows = ASET_KAT.map(k => { const xs = S.aset.filter(a => a.kategori === k && a.no.includes('/' + ym.replace('-', '/') + '/')); return { k, n: xs.length, ok: xs.filter(a => !['menunggu_atasan', 'menunggu_hcga', 'ditolak', 'dibatalkan'].includes(a.status)).length, done: xs.filter(a => a.status === 'selesai').length, nilai: xs.filter(a => a.beli).reduce((s, a) => s + a.beli.total, 0) }; }).filter(r => r.n); return rows.length ? `<div class="tw"><table class="t"><thead><tr><th>Kategori</th><th class="r">Pengajuan</th><th class="r">Disetujui</th><th class="r">Selesai</th><th class="r">Nilai dibeli</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r.k}</td><td class="r num">${r.n}</td><td class="r num">${r.ok}</td><td class="r num">${r.done}</td><td class="r num">${rp(r.nilai)}</td></tr>`).join('')}</tbody><tfoot><tr><td>Total</td><td class="r num">${sum(rows, 'n')}</td><td class="r num">${sum(rows, 'ok')}</td><td class="r num">${sum(rows, 'done')}</td><td class="r num">${rp(sum(rows, 'nilai'))}</td></tr></tfoot></table></div>` : empty('Tidak ada pengajuan aset di bulan ini.'); })(), dl('aset'), `diajukan di ${mLabel(ym)}`)}
  ${card('Approval tertunda', R.pend.length ? `<div class="tw"><table class="t"><thead><tr><th>Jenis</th><th>No.</th><th>Pemohon</th><th>Tahap</th><th class="r">Menunggu</th></tr></thead><tbody>${R.pend.map(x => `<tr class="click" data-href="${x.href}"><td><span class="tag">${x.jenis}</span></td><td class="num">${x.no}</td><td>${esc(x.siapa)}</td><td>${x.tahap}</td><td class="r num">${umurTxt(x.umur)}</td></tr>`).join('')}</tbody></table></div>` : empty('Tidak ada approval tertunda.'), dl('pend'), 'saat ini')}`;
}

/* ===== PENGATURAN: template pesan akun ===== */
const AKUN_CONTOH = k => { const kt = AKUN_TPL[k].grup.startsWith('kontrak'); return { nama: kt ? 'Rina Pratiwi' : me().nama.split(' ')[0], email: me().email, link: /^a360/.test(k) ? situsHCS() + '#/isi360/…' : kt ? situsHCS() + (/atasan/.test(k) ? '#/review/…' : '#/lnd-tugas') : situsHCS() + '?aktivasi=1#…', situs: situsHCS(), dinilai: 'Rina Pratiwi', posisi: 'Content Writer', peran: 'rekan kerja (Colleagues)', jumlah: 29, batas: fdl(addDays(TODAY, 7)), akhir: fdl(addDays(TODAY, 30)), atasan: me().nama, jenis: /^prob/.test(k) ? 'masa probation' : 'kontrak PKWT' }; };
function vTemplat() {
  if (!isHCGA()) return noAccess();
  return `<div class="page-head"><div><div class="eyebrow">Sistem</div><h1>Templat Pesan</h1><p class="muted">Pesan WhatsApp & email yang dikirim tim HCGA ke karyawan. Semua tim HCGA bisa mengubahnya.</p></div></div>${vAkunTpl()}`;
}
function vAkunTpl() {
  const grup = Object.keys(AKUN_GRUP).map(g => [g, Object.keys(AKUN_TPL).filter(k => AKUN_TPL[k].grup === g)]);
  return `<p class="muted" style="margin:0 0 12px;max-width:680px">Klik variabel untuk menyisipkannya; isinya diganti otomatis saat pesan dibuat. Template untuk kandidat ada di <a class="link" href="#/ta-set">Pengaturan Talenta</a>.</p>
  <nav class="tplnav" aria-label="Kelompok template">${grup.map(([g, ks]) => `<a href="#" data-act="tpl-lompat" data-g="${g}">${AKUN_GRUP[g]} <span class="c">${ks.length}</span></a>`).join('')}</nav>
  <form data-form="akuntpl" data-live="akuntpl" novalidate>${grup.map(([g, ks]) => `<h2 class="tplgrup" id="tg-${g}">${AKUN_GRUP[g]}</h2>` + ks.map(k => { const t = akunTpl(k), ubah = !!(S.akunTpl || {})[k] || !!akunTplLama(k).wa;
    return card(esc(t.judul), `<div class="card-b form"><p class="muted" style="margin:0 0 12px;font-size:13px">${esc(t.ket)}</p>
      <div class="f"><label for="at-${k}-s">Subjek email</label><input type="text" id="at-${k}-s" name="${k}_subjek" value="${esc(t.subjek)}"></div>
      <div class="f"><label for="at-${k}-w">Isi pesan</label><textarea id="at-${k}-w" name="${k}_wa" rows="9" style="font-family:inherit" data-tpl="${k}">${esc(t.wa)}</textarea>
        <div class="tvars">${t.vars.map(v => `<button type="button" class="tvar" data-act="tpl-var" data-k="${k}" data-v="${v}">{${v}}</button>`).join('')}</div></div>
      <div class="tprev"><div class="rc-nh">Pratinjau</div><pre class="msg" id="at-${k}-p"></pre></div></div>`,
      ubah ? `<button type="button" class="btn sm" data-act="tpl-reset" data-k="${k}">Kembalikan teks bawaan</button>` : '<span class="muted" style="font-size:12.5px">Teks bawaan</span>');
  }).join('')).join('')}
  <div id="formErr"></div>
  <div class="form-foot"><button class="btn primary">Simpan template</button></div></form>`;
}
function liveAkunTpl(f) {
  Object.keys(AKUN_TPL).forEach(k => { const p = $('#at-' + k + '-p'); if (p) p.textContent = fillTpl(f.elements[k + '_wa'].value, AKUN_CONTOH(k)); });
}

/* ===== PENGATURAN: divisi ===== */
function vDivisi() {
  const ds = divisiList();
  return `<p class="muted" style="margin:0 0 16px;max-width:680px">Divisi dipakai di data karyawan, akun, FPK, filter, dan anggaran pelatihan. Mengubah nama divisi ikut memperbarui semua data yang memakainya.</p>
  ${card('Daftar divisi', `<div class="tw"><table class="t"><thead><tr><th>Divisi</th><th class="r">Karyawan aktif</th><th class="r hide-sm">FPK</th><th></th></tr></thead><tbody>${ds.map(d => { const n = divisiAnggota(d), f = S.fpk.filter(x => x.dept === d).length;
    return `<tr><td><b data-noi18n>${esc(d)}</b></td><td class="r num">${n}</td><td class="r num hide-sm">${f}</td><td class="r"><div class="btns" style="justify-content:flex-end;flex-wrap:nowrap"><button class="btn sm ghost" data-act="div-ren" data-d="${esc(d)}">${ic('edit')} Ubah nama</button><button class="btn sm ghost danger" data-act="div-del" data-d="${esc(d)}"${n ? ` aria-disabled="true" title="Masih ada ${n} karyawan aktif"` : ''}>Hapus</button></div></td></tr>`; }).join('')}</tbody></table></div>`,
    `<button class="btn sm primary" data-act="div-add">${ic('plus')} Tambah divisi</button>`, `${ds.length} divisi`)}`;
}

/* ===== PENGATURAN ===== */
function vPengaturan(q) {
  const tab = q.tab || 'tarif';
  const tabs = `<div class="tabs"><a href="#/pengaturan?tab=tarif" class="${tab === 'tarif' ? 'on' : ''}">Tarif & Kebijakan</a><a href="#/pengaturan?tab=karyawan" class="${tab === 'karyawan' ? 'on' : ''}">Karyawan & Peran</a><a href="#/pengaturan?tab=divisi" class="${tab === 'divisi' ? 'on' : ''}">Divisi</a><a href="#/pengaturan?tab=peran" class="${tab === 'peran' ? 'on' : ''}">Hak Akses Peran</a><a href="#/pengaturan?tab=ruang" class="${tab === 'ruang' ? 'on' : ''}">Ruang Rapat</a><a href="#/pengaturan?tab=alur" class="${tab === 'alur' ? 'on' : ''}">Alur Persetujuan</a></div>`;
  let body = '';
  if (tab === 'alur') body = vAlur(q);
  if (tab === 'divisi') body = vDivisi();
  if (tab === 'pesan') { setTimeout(() => go('#/templat'), 0); body = ''; }   // dulu tab di sini, sekarang menu sendiri
  if (tab === 'tarif') {
    const num = (n, v) => `<input type="number" name="${n}" value="${v}" min="0" step="1000">`;
    body = `<form data-form="tarif">
    ${card('Daily allowance kategori A', `<div class="tw"><table class="t"><thead><tr><th>Level jabatan</th>${Object.values(WIL).map(w => `<th class="r">${w}</th>`).join('')}</tr></thead><tbody>${LEVELS.filter(lv => S.rateA[lv]).map(lv => [lv, S.rateA[lv]]).map(([p, r]) => `<tr><td><b>${p}</b></td>${Object.keys(WIL).map(k => `<td>${num(`A|${p}|${k}`, r[k])}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="card-b muted" style="font-size:12.5px">Berlaku untuk shooting di luar kota, event, seminar, atau awarding. Nominal per hari.</div>`)}
    ${card('Daily allowance kategori B', `<div class="tw"><table class="t"><thead><tr><th>Kategori</th><th>Kendaraan</th><th class="r">Transport</th><th class="r">Lunch</th></tr></thead><tbody>${S.rateB.map(b => `<tr><td>${esc(b.kategori)}</td><td>${esc(b.kendaraan)}</td><td>${num(`B|${b.id}|transport`, b.transport)}</td><td>${num(`B|${b.id}|lunch`, b.lunch)}</td></tr>`).join('')}</tbody></table></div><div class="card-b muted" style="font-size:12.5px">Berlaku untuk visit vendor, gudang, shooting di Bandung, meeting client. Nominal per hari kunjungan.</div>`)}
    ${card('Kelas transportasi berdasarkan zona', `<div class="tw"><table class="t"><thead><tr><th>Moda</th><th>Ketentuan</th>${Object.values(ZONA).map(z => `<th>${z}</th>`).join('')}</tr></thead><tbody>${S.zona.map((z, i) => `<tr><td><b>${z.moda}</b></td><td>${esc(z.ket)}</td>${['z1', 'z2', 'z3'].map(k => `<td><select name="Z|${i}|${k}" style="height:32px">${opts(['Ekonomi', 'Bisnis', 'Eksekutif'], z[k])}</select></td>`).join('')}</tr>`).join('')}</tbody></table></div>`)}
    <div class="form-foot"><button class="btn primary">Simpan perubahan tarif</button></div></form>`;
  }
  if (tab === 'karyawan') {
    const akunPill = a => a === 'aktif' ? '<span class="pill teal">Aktif</span>' : a === 'undangan' ? '<span class="pill amber">Undangan terkirim</span>' : a === 'menunggu' ? '<span class="pill amber">Menunggu persetujuan</span>' : '<span class="pill gray">Nonaktif</span>';
    const nA = S.users.filter(u => u.akun === 'aktif').length, nU = S.users.filter(u => u.akun === 'undangan').length;
    body = `<div class="alert info" style="margin-bottom:16px">Akun dibuat oleh Super Admin (satu per satu atau import Excel), sekaligus menentukan perannya. Karyawan menerima email undangan, membuat password sendiri, lalu bisa login. Karyawan juga bisa mendaftar sendiri dari halaman login (email kantor atau pribadi); pendaftar muncul di <a href="#/persetujuan?tab=akun">Persetujuan → Pendaftar akun</a>. Karyawan resign cukup dinonaktifkan.<br><b>Fungsi HC menentukan siapa yang meng-approve</b>: GA (perjalanan dinas, mobil, ruang rapat, konsumsi, permintaan pembelian, Asesmen 360°), LnD (pelatihan, piagam, orientasi, Penilaian 360°), TA (FPK, kandidat, kontrak). Selama satu fungsi belum diisi, semua admin HC tetap bisa approve fungsi itu.</div>` + fbar('users', { dept: true, ph: 'Cari nama atau email…' }) + card('Karyawan & akun', `<div class="tw"><table class="t"><thead><tr><th>Nama & email</th><th class="hide-sm">Departemen</th><th>Level</th><th>Atasan (approver)</th><th>Peran</th><th>Fungsi HC</th><th>Akun</th><th></th></tr></thead><tbody>${S.users.slice().sort(byNamaU).map(u => `<tr><td><b>${esc(u.nama)}</b><span class="s">${esc(u.email || '')}</span></td><td class="hide-sm">${esc(u.dept)}</td><td><select data-act-change="user-level" data-id="${u.id}" style="height:32px;width:auto">${opts(LEVELS, u.level || 'Staff')}</select></td><td><select data-act-change="user-atasan" data-id="${u.id}" style="height:32px">${opts([['', '— (langsung HCGA)'], ...S.users.filter(x => x.id !== u.id && x.posisi !== 'Driver').map(x => [x.id, x.nama])], u.atasan || '')}</select></td><td><select data-act-change="user-role" data-id="${u.id}" style="height:32px;width:auto">${opts(Object.entries(ROLES), u.role)}</select></td><td>${fungsiChips(u)}</td><td>${akunPill(u.akun)}</td><td class="r"><div class="btns" style="justify-content:flex-end;flex-wrap:nowrap">${u.akun === 'undangan' ? `<button class="btn sm" data-act="invite-view" data-id="${u.id}">Lihat undangan</button>` : u.akun === 'aktif' ? (u.id !== me().id && (isSuper() || !['admin', 'superadmin'].includes(u.role)) ? `<button class="btn sm ghost" data-act="reset-link" data-id="${u.id}">Kirim link reset</button>` : '') + (HCGA_IDS.includes(u.id) ? '' : `<button class="btn sm ghost" data-act="akun-off" data-id="${u.id}">Nonaktifkan</button>`) : `<button class="btn sm" data-act="akun-on" data-id="${u.id}">Aktifkan</button>`}</div></td></tr>`).join('')}</tbody></table></div>`, `<div class="btns"><button class="btn sm" data-act="user-import">${ic('dl')} Import Excel</button><button class="btn sm primary" data-act="user-add">${ic('plus')} Tambah</button></div>`, `${nA} aktif · ${nU} menunggu aktivasi`);
  }
  if (tab === 'peran') {
    const Y = '<span class="ok">✓</span>', N = '<span class="faint">–</span>', T = '<span class="muted" style="font-size:12px">tim sendiri</span>';
    const rows = [
      ['Mengajukan dinas, mobil, ruang, konsumsi, aset & training', Y, Y, Y, Y],
      ['Mengerjakan tugas LnD (onboarding, tes, reaction, 360°)', Y, Y, Y, Y],
      ['Menyetujui pengajuan dinas & training', N, T, N, N],
      ['Menyetujui permintaan pembelian sebelum HC', '<span class="muted" style="font-size:12px">bila ditunjuk</span>', T, N, N],
      ['Atur alur approval', N, N, N, Y],
      ['Mentor onboarding & acc tugas onboarding', N, T, Y, Y],
      ['Melihat riwayat training & hasil 360°', N, T, Y, Y],
      ['Persetujuan HC (dinas, mobil, ruang, konsumsi, aset, training, piagam)', N, N, Y, Y],
      ['Proses operasional (tiket & CA, jadwalkan mobil, beli aset, daftar mobil kantor)', N, N, Y, Y],
      ['Kelola onboarding, progres training, penilaian 360°, bank soal & template LnD', N, N, Y, Y],
      ['Dashboard modul & laporan', N, N, Y, Y],
      ['Kelola karyawan, akun & peran', N, N, N, Y],
      ['Ubah tarif, kebijakan & data ruang meeting', N, N, N, Y]
    ];
    body = `<div class="alert info" style="margin-bottom:16px">Peran diatur per karyawan di tab <a href="#/pengaturan?tab=karyawan">Karyawan & peran</a>. Persetujuan atasan selalu mengikuti kolom <b>Atasan</b> masing-masing karyawan.</div>` + card('Hak akses per peran', `<div class="tw"><table class="t matrix"><thead><tr><th>Akses</th>${Object.values(ROLES).map(r => `<th class="c">${r}<span class="s">${S.users.filter(u => ROLES[u.role] === r).length} orang</span></th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(c => `<td class="c">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
  }
  if (tab === 'ruang') {
    body = card('Ruang meeting', `<div class="tw"><table class="t"><thead><tr><th>Ruangan</th><th>Lokasi</th><th class="r">Kapasitas</th><th>Fasilitas</th></tr></thead><tbody>${S.rooms.map(r => `<tr><td><b>${r.nama}</b></td><td>${LOKASI[lokRoom(r)]}</td><td class="r num">${r.kap} orang</td><td>${r.fas ? esc(r.fas) : '<span class="faint">–</span>'}</td></tr>`).join('')}</tbody></table></div><div class="card-b muted" style="font-size:12.5px">Aturan: booking langsung terkonfirmasi bila ruang kosong · tanpa check-in, ruangan dipegang pemesan sampai jam selesai · konsumsi meeting disetujui HCGA.</div>`);
  }
  return `<div class="page-head"><div><h1>Pengaturan</h1><p class="muted">Master data yang dipakai perhitungan otomatis.</p></div></div>${tabs}${body}`;
}

/* ===== LOGIN ===== */
function vLogin(q) {
  const demo = Object.entries(PERSONA).map(([k, id]) => `<button type="button" class="demo-acc" data-act="login-fill" data-email="${user(id).email}"><b>${PLABEL[k]}</b><span>${user(id).email}</span></button>`).join('');
  return `<div class="auth"><form class="authbox" data-form="login" novalidate><div class="authtop">${prefControls()}</div>
    <div class="lw" style="width:150px">${LOGO()}</div>
    <h1 style="margin-top:22px">Masuk</h1><p class="muted" style="margin:4px 0 20px">Momiasi HCS · Human Capital System</p>
    <div class="form"><div class="f"><label for="lemail">Email kantor</label><input type="email" id="lemail" name="email" placeholder="nama@momiasi.id" autocomplete="username"></div>
    <div class="f"><label for="lpass">Password</label>${pwIn('id="lpass" name="password" autocomplete="current-password"')}</div>
    <div id="formErr"></div>
    <button class="btn primary" style="height:42px">Masuk</button>
    <a class="link" href="#" data-act="forgot" style="text-align:center">Lupa password?</a>
    <p class="muted" style="text-align:center;margin:4px 0 0;font-size:13px">Belum punya akun? <a class="link" href="#/daftar">Daftar di sini</a></p></div>
    <div class="demo-box"><div class="muted" style="font-size:12px;margin-bottom:6px">Akun demo prototype (password bebas):</div>${demo}</div>
  </form></div>`;
}
function vAktivasi(q) {
  const u = user(q.u);
  if (!u.id) return notFound();
  return `<div class="auth"><form class="authbox" data-form="aktivasi" data-id="${u.id}" novalidate>
    <div class="lw" style="width:150px">${LOGO()}</div>
    <h1 style="margin-top:22px">Aktifkan Akun</h1><p class="muted" style="margin:4px 0 20px">Halo ${esc(u.nama.split(' ')[0])}, buat password untuk ${esc(u.email)}.</p>
    <div class="form"><div class="f"><label>Password baru</label>${pwIn('name="p1" autocomplete="new-password"')}<span class="hint">Minimal 8 karakter.</span></div>
    <div class="f"><label>Ulangi password</label>${pwIn('name="p2" autocomplete="new-password"')}</div>
    <div id="formErr"></div>
    <button class="btn primary" style="height:42px">Aktifkan & masuk</button></div>
  </form></div>`;
}

function vSoon(k) {
  const info = {
    ta: { d: 'Proses rekrutmen dari permintaan karyawan baru sampai onboarding.', ide: ['Permintaan tambahan karyawan (manpower request) dengan approval', 'Lowongan & database kandidat', 'Jadwal interview & penilaian interviewer', 'Offering letter', 'Checklist onboarding karyawan baru'] },
    lnd: { d: 'Pengembangan kompetensi karyawan: training, sertifikasi, dan evaluasinya.', ide: ['Rencana training tahunan & budget', 'Pengajuan training / sertifikasi eksternal dengan approval', 'Jadwal & absensi training internal', 'Evaluasi training & feedback peserta', 'Riwayat training per karyawan'] }
  }[k];
  return `<div class="page-head"><div><div class="eyebrow">${GROUPS[k]}</div><h1>${GROUPS[k]}</h1><p class="muted">${info.d}</p></div><span class="pill gray">Segera hadir</span></div>
  ${card('Modul ini sedang disiapkan', `<div class="card-b"><p style="margin:0 0 12px">Submodul ${GROUPS[k]} akan dirancang di tahap berikutnya. Berikut usulan awal untuk didiskusikan:</p><ul class="soon">${info.ide.map(x => `<li>${x}</li>`).join('')}</ul></div>`)}`;
}

/* ===== pendaftaran mandiri ===== */
const regPending = () => S.users.filter(u => u.akun === 'menunggu').sort((a, b) => (a.daftarAt || 0) - (b.daftarAt || 0));
function regTable() {
  const L = regPending();
  if (!L.length) return empty('Tidak ada pendaftar yang menunggu.');
  return `<div class="tw"><table class="t"><thead><tr><th>Nama & email</th><th>Company</th><th>Divisi & jabatan</th><th class="hide-sm">WhatsApp</th><th class="hide-sm">Mendaftar</th><th></th></tr></thead><tbody>${L.map(u => `<tr><td><b>${esc(u.nama)}</b><span class="s">${esc(u.email)}</span></td><td>${esc(u.company || '–')}</td><td>${esc(u.dept || '–')}<span class="s">${esc(u.jabatan || '–')}</span></td><td class="hide-sm num">${esc(u.hp || '–')}</td><td class="hide-sm num">${u.daftarAt ? fdt(u.daftarAt) : '–'}</td><td class="r"><div class="btns" style="justify-content:flex-end;flex-wrap:nowrap"><button class="btn sm danger" data-act="reg-reject" data-id="${u.id}">Tolak</button><button class="btn sm primary" data-act="reg-approve" data-id="${u.id}">Setujui</button></div></td></tr>`).join('')}</tbody></table></div>
  <div class="card-b muted" style="font-size:12.5px">Pendaftaran terbuka untuk email apa pun (termasuk Gmail), jadi pastikan pendaftar memang karyawan Momiasi: cek nama, divisi & no. WhatsApp sebelum menyetujui. Saat menyetujui, tentukan atasan (approver) dan level supaya alur persetujuan berjalan benar.</div>`;
}
function vDaftar() {
  return `<div class="auth"><form class="authbox" data-form="daftar" novalidate><div class="authtop">${prefControls()}</div>
    <div class="lw" style="width:150px">${LOGO()}</div>
    <h1 style="margin-top:22px">Daftar Akun</h1><p class="muted" style="margin:4px 0 20px">Untuk karyawan Momiasi yang belum punya akun. Akun aktif setelah disetujui HC.</p>
    <div class="form"><div class="f"><label>Nama lengkap</label><input type="text" name="nama" autocomplete="name" required></div>
    <div class="f"><label>Email</label><input type="email" name="email" placeholder="nama@momiasi.id atau nama@gmail.com" autocomplete="username" required><span class="hint">Boleh email kantor atau email pribadi (Gmail, dll). Email ini dipakai untuk masuk.</span></div>
    <div class="f"><label>No. WhatsApp</label><input type="tel" name="hp" placeholder="08xxxxxxxxxx" autocomplete="tel"></div>
    <div class="fgrid"><div class="f"><label>Company</label><select name="company">${opts(COMPANIES)}</select></div><div class="f"><label>Divisi</label><select name="dept">${opts(divisiList())}</select></div></div>
    <div class="f"><label>Jabatan</label><input type="text" name="jabatan" placeholder="mis. Content Writer" required></div>
    <div class="f"><label>Password</label>${pwIn('name="p1" autocomplete="new-password"')}<span class="hint">Minimal 8 karakter.</span></div>
    <div class="f"><label>Ulangi password</label>${pwIn('name="p2" autocomplete="new-password"')}</div>
    <div id="formErr"></div>
    <button class="btn primary" style="height:42px">Kirim pendaftaran</button>
    <a class="link" href="#/login" style="text-align:center">Sudah punya akun? Masuk</a></div></form></div>`;
}
function vDaftarSent() {
  return `<div class="auth"><div class="authbox"><div class="lw" style="width:150px">${LOGO()}</div>
    <h1 style="margin-top:22px">Pendaftaran Terkirim</h1><p class="muted" style="margin:6px 0 18px">Tim HC akan memeriksa data Anda. Setelah disetujui, Anda bisa masuk memakai email dan password yang baru dibuat.</p>
    <a class="btn" href="#/login">Ke halaman masuk</a></div></div>`;
}

function notFound() { return `<div class="page-head"><h1>Halaman Tidak Ditemukan</h1></div><a class="btn" href="#/">Kembali ke beranda</a>`; }
function noAccess() { return `<div class="page-head"><div><h1>Tidak Ada Akses</h1><p class="muted">Halaman ini tidak tersedia untuk peran ${PLABEL[S.persona]}.</p></div></div><a class="btn" href="#/">Kembali ke beranda</a>`; }
