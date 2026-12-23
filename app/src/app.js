/* ===== shell ===== */
function parse() {
  const h = (IS_ARTIFACT ? ROUTE : location.hash).slice(1) || '/';
  const [path, qs] = h.split('?');
  return { parts: path.split('/').filter(Boolean), q: Object.fromEntries(new URLSearchParams(qs || '')) };
}
const BNAV_PENDEK = { dinas: 'Dinas', mobil: 'Mobil', ruang: 'Rapat', konsumsi: 'Konsumsi', aset: 'Pembelian', kal: 'Kalender', 'lnd-tugas': 'Tugas', jadwal: 'Jadwal', training: 'Pelatihan', pm: 'Kanban' };
function navHtml(cur, counts, laci) {
  let last = undefined, h = '', grupDone = {};
  navOf().forEach(([k, l, i, g]) => {
    if (g !== last && g) h += `<div class="ngroup">${GROUPS[g]}</div>`;
    if (g !== last && !g && last) h += `<div class="ngap"></div>`;
    last = g;
    const lc = k === 'lnd-tugas' ? lndTaskCount() + taTasks().length + a360Tasks().length + karirTasks().length + ldxTasks().length : 0;
    if (k === 'pm') { h += pmNavItem(cur, laci); return; }
    const ng = navGrupOf(k);
    if (ng) { if (grupDone[ng.id]) return; const gh = grupNavItem(ng, cur, laci); if (gh !== null) { grupDone[ng.id] = true; h += gh; return; } }
    h += `<a href="#/${k}" class="${cur === k ? 'on' : ''} ${SOON.includes(k) ? 'soonl' : ''}">${ic(i)}<span>${SOON.includes(k) ? 'Submodul segera hadir' : l}</span>${k === 'persetujuan' && counts ? `<span class="cnt">${counts}</span>` : ''}${lc ? `<span class="cnt">${lc}</span>` : ''}${cntHtml(navCnt(k))}</a>`;
  });
  return h;
}
function renderShell(cur, title) {
  $('#prefs').innerHTML = prefControls();
  NAVC = null;
  const u = me(), cnt = pendingCount();
  $('#nav').innerHTML = navHtml(cur, cnt);
  $('#who').innerHTML = `<button type="button" class="mebtn" data-act="akun-saya" title="Akun saya">${avHtml(u)}<span class="who"><b>${esc(u.nama)}</b><span>${esc(u.jabatan)}</span></span></button><button class="ibtn" data-act="logout" title="Keluar" aria-label="Keluar" style="margin-left:auto">${ic('logout')}</button>`;
  const g = (NAV_ALL[cur] && NAV_ALL[cur][2]) || (['onb', 'l360', 'n360', 'tes', 'reaction', 'lnd-karyawan'].includes(cur) ? 'lnd' : ['fpk', 'kandidat', 'review', 'hrscore', 'uif', 'pfb', 'ecr', 'perf'].includes(cur) ? 'ta' : ['km-nilai', 'km-kal', 'km-surat'].includes(cur) ? 'perf' : null);
  $('#ttl').innerHTML = g && g !== 'sys' && !SOON.includes(cur) ? `<span class="muted" style="font-weight:500">${GROUPS[g]}</span> <span class="faint">/</span> ${esc(title)}` : esc(title);
  const items = navOf().filter(x => !SOON.includes(x[0]) && !DASH.includes(x[0]) && !['karyawan', 'asm360'].includes(x[0]));
  let b = '';
  if (items.length > 1) {
    const vis = items.length > 4 && navOf().length > 5 ? items.slice(0, 4) : items;
    b = vis.map(([k, l, i]) => `<a href="#/${k}" class="${cur === k ? 'on' : ''}">${ic(i)}<span>${BNAV_PENDEK[k] || l.split(' ')[0]}</span>${k === 'persetujuan' && cnt ? `<span class="cnt">${cnt}</span>` : ''}</a>`).join('');
    if (items.length > 5 || navOf().length > items.length) b += `<button data-act="more" class="${['karyawan', 'asm360'].includes(cur) || items.slice(4).some(x => x[0] === cur) || SOON.includes(cur) ? 'on' : ''}">${ic('more')}<span>Lainnya</span></button>`;
  }
  $('#bnav').innerHTML = b;
  $('#bnav').style.display = b ? '' : 'none';
  $('#drawerNav').innerHTML = navHtml(cur, cnt, true);
  const un = S.notifs.filter(n => n.userId === u.id && !n.read).length;
  $('#bellDot').innerHTML = un ? `<span class="dot">${un}</span>` : '';
  $('#persona').value = S.persona;
  $('#meTop').innerHTML = avHtml(u);
}

const TITLES = { karir: 'Career Movement', kpi: 'KPI', 'km-nilai': 'Penilaian Assessment', 'km-kal': 'Calibration Meeting', 'km-surat': 'Surat Career Movement', templat: 'Templat Pesan', karyawan: 'Data Karyawan', 'ta-reminder': 'Pengingat Kontrak', beranda: 'Beranda', dinas: 'Perjalanan Dinas', mobil: 'Pemesanan Mobil', ruang: 'Ruang Rapat', persetujuan: 'Persetujuan', jadwal: 'Jadwal Saya', armada: 'Armada & Pengemudi', laporan: 'Laporan', pengaturan: 'Pengaturan', aset: 'Permintaan Pembelian', kal: 'Kalender Tim', konsumsi: 'Pengajuan Konsumsi', 'ta-fpk': 'Permintaan Karyawan', fpk: 'FPK', 'ta-kandidat': 'Kandidat', kandidat: 'Kandidat', 'ta-jadwal': 'Jadwal Wawancara', 'ta-kontrak': 'Masa Percobaan & Kontrak', review: 'Masa Percobaan & Kontrak', 'ta-set': 'Pengaturan Talenta', hrscore: 'Wawancara HR', uif: 'Umpan Balik Wawancara User', pfb: 'Umpan Balik Masa Percobaan', ecr: 'Tinjauan Kontrak', self: 'Refleksi Diri', perf: 'Tinjauan Kinerja', 'lnd-tugas': 'Tugas Saya', training: 'Pengajuan Pelatihan', 'lnd-tim': 'Tim Saya', 'lnd-onb': 'Orientasi Karyawan Baru', onb: 'Orientasi Karyawan Baru', 'lnd-training': 'Progres Pelatihan', 'lnd-360': 'Penilaian 360°', 'lnd-survey': 'Survey', 'isi-lead': 'Leadership Excellence', survey: 'Survey Leadership', l360: 'Penilaian 360°', asm360: 'Asesmen 360°', isi360: 'Asesmen 360°', n360: 'Penilaian 360°', 'lnd-riwayat': 'Riwayat Pelatihan', 'lnd-karyawan': 'Riwayat Pelatihan', 'lnd-set': 'Pengaturan Pembelajaran', tes: 'Tes', reaction: 'Formulir Reaksi', 'dash-ga': 'Dasbor', 'dash-ta': 'Dasbor', 'dash-lnd': 'Dasbor', ta: 'Akuisisi Talenta', lnd: 'Pembelajaran & Pengembangan', pm: 'Papan Kanban' };
let layarTimer = null;

function render() {
  const { parts, q } = parse();
  const home = S.persona === 'driver' ? 'jadwal' : 'beranda';
  const p0 = parts[0] || home, p1 = parts[1];
  ATAS_NAMA = p1 === 'baru' ? q.untuk || ajuUntuk(p0, q) : null;
  clearInterval(layarTimer);
  closePanels();
  $('#persona').value = S.persona;
  if (!S.loggedIn && !['login', 'aktivasi', 'layar', 'daftar', 'survey'].includes(p0)) { if (IS_ARTIFACT) { ROUTE = '#/login'; render(); } else location.replace('#/login'); return; }
  if (p0 === 'login' || p0 === 'aktivasi' || p0 === 'daftar') {
    document.body.classList.add('bare');
    $('#bare').innerHTML = p0 === 'login' ? vLogin(q) : p0 === 'daftar' ? (p1 === 'terkirim' ? vDaftarSent() : vDaftar()) : vAktivasi(q);
    document.title = (p0 === 'daftar' ? 'Daftar' : 'Masuk') + ' · Momiasi HCS';
    return;
  }
  if (['sppd', 'layar', 'piagam', 'konfirmasi', 'offer', 'pr', 'formulir', 'survey'].includes(p0)) {
    document.body.classList.add('bare');
    $('#bare').innerHTML = p0 === 'sppd' ? vSPPD(p1) : p0 === 'piagam' ? vPiagam(p1, parts[2]) : p0 === 'konfirmasi' ? vKonfirmasi(p1, parts[2]) : p0 === 'offer' ? vOffer(p1) : p0 === 'formulir' ? vFormulir(p1) : p0 === 'survey' ? vLdxPublik(p1) : p0 === 'pr' ? vPR(p1) : vLayar(p1);
    if (p0 === 'layar') layarTimer = setInterval(() => { if (parse().parts[0] === 'layar') $('#bare').innerHTML = vLayar(p1); }, 20000);
    document.title = ({ sppd: 'SPPD', piagam: 'Piagam', konfirmasi: 'Konfirmasi interview', offer: 'Offering letter', formulir: 'Formulir interview', survey: 'Survey Leadership Excellence', pr: 'Performance review', layar: 'Layar ruang' })[p0] + ' · Momiasi HCS';
    window.scrollTo(0, 0);
    return;
  }
  document.body.classList.remove('bare');
  if (p0 === 'armada') { go('#/mobil?v=status'); return; }   // modul Armada & driver dihapus; daftar mobil kantor ada di Booking mobil
  const allowed = navOf().map(x => x[0]);
  const detailOk = { dinas: S.persona !== 'driver', mobil: true, ruang: S.persona !== 'driver', aset: S.persona !== 'driver', konsumsi: S.persona !== 'driver', training: S.persona !== 'driver', onb: true, l360: true, n360: true, tes: true, reaction: true, 'lnd-karyawan': true, 'lnd-onb': false };
  const freeRoute = ['onb', 'l360', 'n360', 'tes', 'reaction', 'lnd-karyawan', 'fpk', 'kandidat', 'review', 'hrscore', 'uif', 'pfb', 'ecr', 'perf', 'isi360', 'karir', 'km-nilai', 'km-kal', 'km-surat', 'isi-lead'];
  let html;
  if (!allowed.includes(p0) && !(p1 && detailOk[p0]) && !(freeRoute.includes(p0) && p1)) html = noAccess();
  else if (p0 === 'beranda') html = vBeranda();
  else if (p0 === 'dinas') html = p1 === 'baru' ? vDinasForm(q) : p1 ? vDinasDetail(p1) : vDinasList(q);
  else if (p0 === 'mobil') html = p1 === 'baru' ? vMobilForm(q) : p1 ? vMobilDetail(p1) : vMobilList(q);
  else if (p0 === 'ruang') html = p1 === 'baru' ? vRuangForm(q) : p1 ? vRuangDetail(p1) : vRuang(q);
  else if (p0 === 'persetujuan') html = vPersetujuan(q);
  else if (p0 === 'jadwal') html = vJadwal();
  else if (p0 === 'laporan') html = vLaporan(q);
  else if (p0 === 'pengaturan') html = vPengaturan(q);
  else if (p0 === 'templat') html = vTemplat();
  else if (SOON.includes(p0)) html = vSoon(p0);
  else if (p0 === 'dash-ga') html = vDashGA();
  else if (p0 === 'dash-ta') html = vDashTAReal();
  else if (p0 === 'ta-fpk') html = vFpkList(q);
  else if (p0 === 'fpk') html = p1 === 'baru' ? vFpkForm(q) : vFpkDetail(p1);
  else if (p0 === 'ta-kandidat') html = vCandList(q);
  else if (p0 === 'kandidat') html = vCandDetail(p1);
  else if (p0 === 'ta-jadwal') html = vTaJadwal();
  else if (p0 === 'ta-kontrak') html = vTaKontrak(q);
  else if (p0 === 'ta-reminder') html = vTaReminder(q);
  else if (p0 === 'karyawan') html = p1 ? vKaryawanDetail(p1) : vKaryawan(q);
  else if (p0 === 'ta-set') html = vTaSet();
  else if (p0 === 'asm360') html = p1 === 'baru' ? vA360New(q) : p1 ? vA360Report(p1) : vA360(q);
  else if (p0 === 'isi360') html = vA360Isi(p1, q);
  else if (p0 === 'review') html = vReview(p1);
  else if (p0 === 'hrscore') html = vHrScore(p1);
  else if (p0 === 'uif') html = vUif(p1, q);
  else if (p0 === 'pfb') html = vPfb(p1, q);
  else if (p0 === 'ecr') html = vEcr(p1, q);
  else if (p0 === 'perf') html = vPerf(p1, q);
  else if (p0 === 'dash-lnd') html = vDashLndReal();
  else if (p0 === 'lnd-tugas') html = vLndTugas(q);
  else if (p0 === 'training') html = p1 === 'baru' ? (TR_PESERTA = trPesertaAwal(q), vTrainingForm(q)) : p1 ? vTrainingDetail(p1) : vTrainingList(q);
  else if (p0 === 'lnd-tim') html = vLndRiwayat('tim');
  else if (p0 === 'lnd-onb') html = vLndOnb();
  else if (p0 === 'onb') html = vOnbDetail(p1);
  else if (p0 === 'lnd-training') html = vLndTraining(q);
  else if (p0 === 'lnd-360') html = vLnd360();
  else if (p0 === 'lnd-survey') html = p1 === 'baru' ? vLdxBaru() : p1 ? vLdxReport(p1, q) : vLdxList();
  else if (p0 === 'isi-lead') html = vLdxIsi(p1);
  else if (p0 === 'l360') html = p1 === 'baru' ? vL360New(q) : vL360Report(p1);
  else if (p0 === 'n360') html = vN360(p1, q);
  else if (p0 === 'lnd-riwayat') html = vLndRiwayat('all');
  else if (p0 === 'lnd-karyawan') html = vLndKaryawan(p1);
  else if (p0 === 'lnd-set') html = vLndSet(q);
  else if (p0 === 'tes') html = vTes(p1, parts[2]);
  else if (p0 === 'reaction') html = vReaction(p1);
  else if (p0 === 'aset') html = p1 === 'baru' ? vAsetForm(q) : p1 ? vAsetDetail(p1) : vAsetList(q);
  else if (p0 === 'pm') html = vPm(q, p1);
  else if (p0 === 'karir') html = p1 === 'baru' ? vKarirForm(q) : p1 ? vKarirDetail(p1) : vKarir(q);
  else if (p0 === 'kpi') html = vKpi();
  else if (p0 === 'km-nilai') html = vKmNilai(p1, q);
  else if (p0 === 'km-kal') html = vKmKal(p1);
  else if (p0 === 'km-surat') html = vKmSurat(p1);
  else if (p0 === 'kal') html = vKal(q);
  else if (p0 === 'konsumsi') html = p1 === 'baru' ? vKonsForm(q) : p1 ? vKonsDetail(p1) : vKonsList(q);
  else html = notFound();
  renderShell(p0, TITLES[p0] || '');
  $('#view').innerHTML = html;
  adminBar(p0, p1);
  document.title = `${TITLES[p0] || 'Beranda'} · Momiasi HCS`;
  document.querySelectorAll('#view form[data-isi]').forEach(f => { try { ajuPrefill(f); } catch (e) { console.warn(e); } });
  const live = $('#view form[data-live]');
  if (live) LIVE[live.dataset.live] && LIVE[live.dataset.live](live);
  initMaps();
  setupFilter();
  if (p0 === 'pm') { pmFilter(); pmSorot(); }
  hidupkan(parts.join('/') + '|' + S.persona);
  kalIngat();
  kunciApproval();
}
/* ---------- approval per fungsi HC: tombol approve/tolak milik fungsi lain disembunyikan & ditolak bila dipaksa ---------- */
const trS = id => S.trips.find(x => x.id === id)?.status, apS = (arr, id) => arr.find(x => x.id === id)?.status;
const APPR_F = {
  'trip-approve': d => trS(d.id) === 'menunggu_hcga' ? 'ga' : null, 'trip-reject': d => trS(d.id) === 'menunggu_hcga' ? 'ga' : null,
  'trip-bayar': () => 'ga', 'settle-verify': () => 'ga', 'settle-revise': () => 'ga', 'kembali-ok': () => 'ga', 'kembali-revisi': () => 'ga',
  'car-reject': d => apS(S.cars, d.id) === 'menunggu_hcga' ? 'ga' : null,
  'room-approve': () => 'ga', 'room-reject': () => 'ga', 'rk-ok': () => 'ga', 'rk-tolak': () => 'ga',
  'ks-ok': () => 'ga', 'ks-tolak': () => 'ga',
  'aset-approve': d => apS(S.aset, d.id) === 'menunggu_hcga' ? 'ga' : null, 'aset-reject': d => apS(S.aset, d.id) === 'menunggu_hcga' ? 'ga' : null,
  'tr-approve': d => apS(S.trainings, d.id) === 'menunggu_hcga' ? 'lnd' : null, 'tr-reject': d => apS(S.trainings, d.id) === 'menunggu_hcga' ? 'lnd' : null,
  'pg-approve': () => 'lnd', 'pg-reject': () => 'lnd',
  'ot-acc': d => OB(d.o)?.tasks.find(k => k.id === d.k)?.verif === 'hc' ? 'lnd' : null, 'ot-revisi': d => OB(d.o)?.tasks.find(k => k.id === d.k)?.verif === 'hc' ? 'lnd' : null,
  'fpk-approve': d => apS(S.fpk, d.id) === 'menunggu_ta' ? 'ta' : null, 'fpk-reject': d => apS(S.fpk, d.id) === 'menunggu_ta' ? 'ta' : null,
};
const FORM_F = { assign: () => 'ga' };
function apprFungsi(el) {
  const f = el.matches('form[data-form]') ? FORM_F[el.dataset.form]?.(el.dataset) : el.dataset.act && APPR_F[el.dataset.act]?.(el.dataset);
  return f && isHCGA() && !hcBoleh(f) ? f : null;
}
const apprTeks = f => `Approval ini dipegang tim ${HC_FUNGSI[f]}`;
function kunciApproval() {
  if (!isHCGA()) return;
  document.querySelectorAll('#view [data-act], #view form[data-form]').forEach(el => {
    const f = apprFungsi(el); if (!f) return;
    if (el.matches('form')) { el.querySelectorAll('input,select,textarea,button').forEach(x => x.disabled = true); if (!el.querySelector('.hcf-note')) el.insertAdjacentHTML('afterbegin', `<span class="hcf-note">${ic('eye')}${apprTeks(f)}</span>`); return; }
    el.hidden = true;
    const box = el.parentElement;
    if (box && !box.querySelector(':scope > .hcf-note')) box.insertAdjacentHTML('beforeend', `<span class="hcf-note">${ic('eye')}Dipegang tim ${HC_FUNGSI[f]}</span>`);
  });
}
function go(h) { if (IS_ARTIFACT) { ROUTE = h; render(); window.scrollTo(0, 0); return; } if (location.hash === h) render(); else location.hash = h; }
function rerender() { save(); const y = window.scrollY; render(); window.scrollTo(0, y); }

/* ===== filter & search (semua daftar) ===== */
const FSTATE = {};
function fbar(key, o = {}) {
  const st = FSTATE[key] || {};
  return `<div class="fbar" data-fkey="${key}"><label class="fsearch">${ic('search')}<input type="search" id="fq" placeholder="${o.ph || 'Cari nama, nomor, tujuan…'}" value="${esc(st.q || '')}" aria-label="Cari"></label>${o.status === false ? '' : `<select id="fst" aria-label="Filter status"><option value="">Semua status</option></select>`}${o.dept ? `<select id="fdept" aria-label="Filter divisi">${opts([['', 'Semua divisi'], ...divisiList().map(x => [x, x])], st.dept || '')}</select>` : ''}<span class="fcount muted" id="fcount"></span></div>`;
}
function filterRows(bar) { return [...$('#view').querySelectorAll('tbody tr, .list > .row, .fi')].filter(r => (bar.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_FOLLOWING) && !r.closest('.fi .fi') && !(r.closest('.fi') && r.closest('.fi') !== r)); }
function setupFilter() {
  const bar = $('#view .fbar'); if (!bar) return;
  const st = FSTATE[bar.dataset.fkey] || {}, sel = $('#fst');
  if (sel) { const vals = [...new Set(filterRows(bar).flatMap(r => [...r.querySelectorAll('.pill')].map(p => p.textContent.trim())))].filter(Boolean).sort(); sel.insertAdjacentHTML('beforeend', vals.map(v => `<option ${v === st.status ? 'selected' : ''}>${esc(v)}</option>`).join('')); }
  applyFilter(true);
}
/* halaman tabel (Data karyawan): 20 / 50 / 100 baris, diingat per browser */
const PER_OPS = [20, 50, 100];
let PER = (() => { try { return +localStorage.getItem('hcs-per') || 20; } catch (e) { return 20; } })();
function pagerHtml(n, page, pages) {
  const a = (page - 1) * PER + 1, b = Math.min(page * PER, n);
  const nums = [...Array(pages)].map((_, i) => i + 1).filter(p => pages <= 7 || p === 1 || p === pages || Math.abs(p - page) <= 1);
  const btns = nums.map((p, i) => `${i && p - nums[i - 1] > 1 ? '<span class="pg-gap">…</span>' : ''}<button type="button" class="pg-n${p === page ? ' on' : ''}" data-act="pg" data-p="${p}"${p === page ? ' aria-current="page"' : ''}>${p}</button>`).join('');
  return `<label class="pg-per">Tampilkan <select id="perpage" aria-label="Baris per halaman">${PER_OPS.map(v => `<option ${v === PER ? 'selected' : ''}>${v}</option>`).join('')}</select> per halaman</label>
    <span class="pg-info num">${n ? `${a}–${b} dari ${n}` : '0 data'}</span>
    <div class="pg-nav"><button type="button" class="ibtn" data-act="pg" data-p="${page - 1}" ${page <= 1 ? 'disabled' : ''} aria-label="Halaman sebelumnya">${ic('left')}</button>${btns}<button type="button" class="ibtn" data-act="pg" data-p="${page + 1}" ${page >= pages ? 'disabled' : ''} aria-label="Halaman berikutnya">${ic('right')}</button></div>`;
}
/* teks baris untuk pencarian: isi dropdown (semua nama di kolom Atasan, dsb.) tidak ikut, hanya pilihan yang sedang terpilih */
function barisTeks(r) {
  let s = '';
  const w = document.createTreeWalker(r, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeName === 'SELECT' || n.nodeName === 'DATALIST' ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  for (let n = w.nextNode(); n; n = w.nextNode()) if (n.nodeType === 3) s += n.data + ' ';
  r.querySelectorAll('select').forEach(x => { if (x.selectedOptions[0]) s += x.selectedOptions[0].text + ' '; });
  return s;
}
function applyFilter(keepPage) {
  const bar = $('#view .fbar'); if (!bar) return;
  const prev = FSTATE[bar.dataset.fkey] || {};
  const st = FSTATE[bar.dataset.fkey] = { q: ($('#fq') || {}).value || '', status: ($('#fst') || {}).value || '', dept: ($('#fdept') || {}).value || '', page: keepPage === true ? prev.page || 1 : typeof keepPage === 'number' ? keepPage : 1 };
  const words = st.q.toLowerCase().split(/\s+/).filter(Boolean), rows = filterRows(bar); let n = 0;
  // saat mencari, baris yang NAMA-nya cocok naik ke atas (urutan lain tetap); tanpa kata cari kembali ke urutan asal
  rows.forEach((r, i) => { if (r.dataset.urut == null) r.dataset.urut = i; });
  const namaCocok = r => { const c = r.cells ? r.cells[0] : r, b = c && c.querySelector('b, strong'); const t = (b || c || r).textContent.toLowerCase(); return words.length && words.every(w => t.includes(w)) ? 0 : 1; };
  const kunci = new Map(rows.map(r => [r, namaCocok(r)]));
  [...new Set(rows.map(r => r.parentNode))].forEach(par => { const anak = rows.filter(r => r.parentNode === par), urut = [...anak].sort((x, y) => kunci.get(x) - kunci.get(y) || x.dataset.urut - y.dataset.urut); if (urut.some((r, i) => r !== anak[i])) urut.forEach(r => par.appendChild(r)); });
  rows.sort((x, y) => kunci.get(x) - kunci.get(y) || x.dataset.urut - y.dataset.urut);
  rows.forEach(r => { const raw = barisTeks(r), tx = raw.toLowerCase(); const ok = words.every(w => tx.includes(w)) && (!st.status || [...r.querySelectorAll('.pill')].some(p => p.textContent.trim() === st.status)) && (!st.dept || raw.includes(st.dept)); r.hidden = !ok; if (ok) n++; });
  const any = st.q || st.status || st.dept;
  $('#fcount').textContent = any ? `${n} dari ${rows.length} ditampilkan` : `${rows.length} data`;
  const pg = $('#pager');
  if (pg) {
    const vis = rows.filter(r => !r.hidden), pages = Math.max(1, Math.ceil(vis.length / PER));
    st.page = Math.min(Math.max(1, st.page), pages);
    vis.forEach((r, i) => { r.hidden = i < (st.page - 1) * PER || i >= st.page * PER; });
    pg.hidden = vis.length <= PER_OPS[0];
    pg.innerHTML = pg.hidden ? '' : pagerHtml(vis.length, st.page, pages);
  }
  $('#view').querySelectorAll('.fnone').forEach(x => x.remove());
  if (any && !n) bar.insertAdjacentHTML('afterend', `<div class="fnone">Tidak ada data yang cocok. <button class="btn sm" data-act="freset">Hapus filter</button></div>`);
}

/* ===== feedback ===== */
let toastT;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2800); }
let modalCb = null;
function modal(title, body, ok, cb, danger) {
  $('#modal').innerHTML = `<div class="mback" data-act="mclose"></div><form class="mbox" data-form="modal" novalidate><div class="mh"><h3>${title}</h3><button type="button" class="ibtn" data-act="mclose" aria-label="Tutup">${ic('x')}</button></div><div class="mb">${body}</div><div class="mf"><button type="button" class="btn" data-act="mclose">Batal</button><button class="btn ${danger ? 'danger-solid' : 'primary'}">${ok}</button></div></form>`;
  $('#modal').classList.add('open');
  modalCb = cb;
  setTimeout(() => { const f = $('#modal [autofocus]') || $('#modal input,#modal textarea'); f && f.focus(); }, 30);
}
function closeModal() { $('#modal').classList.remove('open'); $('#modal').innerHTML = ''; modalCb = null; }
function closePanels() { $('#npanel').classList.remove('open'); $('#drawer').classList.remove('open'); }
const noteField = (lbl, req) => `<div class="f"><label>${lbl}</label><textarea name="note" ${req ? 'required' : ''} placeholder="${req ? 'Wajib diisi' : 'Opsional'}"></textarea></div>`;

/* ===== actions ===== */
const T = id => S.trips.find(x => x.id === id);
const C = id => S.cars.find(x => x.id === id);
const B = id => S.roomb.find(x => x.id === id);

/* ganti email sendiri (prototype); versi cloud menimpa lewat cloud.js */
let gantiEmail = async (email, pw) => {
  const u = me();
  if (!pw) throw new Error('Masukkan password Anda saat ini');
  if (S.users.some(x => x.id !== u.id && x.email === email)) throw new Error('Email ini sudah dipakai akun lain');
  const lama = u.email; u.email = email;
  notifyHCGA(`${u.nama} mengganti email login dari ${lama} ke ${email}`, '#/pengaturan?tab=karyawan'); save();
};
const ACT = {
  'akun-saya': () => {
    const u = me();
    modal('Akun saya', `<div class="akn">${u.avatar ? `<button type="button" class="aknav" data-act="av-buka" data-avhidup="${u.id}" title="Ubah avatar">${avSvg(u.avatar, true)}</button>` : `<span class="av">${initials(u.nama)}</span>`}<div style="min-width:0"><b>${esc(u.nama)}</b><span class="muted">${esc([u.jabatan, u.dept].filter(x => x && x !== '-').join(' · '))}</span><button type="button" class="aknlink" data-act="av-buka">${u.avatar ? 'Ubah avatar' : 'Buat avatar kartun'}</button></div><button type="button" class="btn sm ghost" data-act="logout">${ic('logout')} Keluar</button></div>
      <div class="f"><label>Email login sekarang</label><div class="akn-now num" data-noi18n>${esc(u.email)}</div></div>
      <fieldset class="akn-ganti"><legend>Ganti email login</legend>
        <div class="f"><label for="aknMail">Email baru</label><input type="email" id="aknMail" name="email" autocomplete="email" placeholder="nama@gmail.com"></div>
        <div class="f"><label for="aknPw">Password saat ini</label>${pwIn('id="aknPw" name="pw" autocomplete="current-password"')}<span class="hint">Untuk memastikan ini benar-benar Anda. Setelah diganti, masuk berikutnya pakai email baru dengan password yang sama.</span></div>
        <div id="aknErr"></div></fieldset>`, 'Simpan email baru', fd => {
      const email = (fd.get('email') || '').trim().toLowerCase(), err = m => { $('#aknErr').innerHTML = m ? `<div class="alert">${esc(m)}</div>` : ''; };
      if (!email) { err('Isi email baru.'); return false; }
      if (cekEmail(email)) { err(cekEmail(email)); return false; }
      if (email === me().email) { err('Email baru sama dengan email sekarang.'); return false; }
      const btn = $('#modal .mf .btn:last-child'); btn.disabled = true; err('');
      gantiEmail(email, fd.get('pw') || '').then(() => { closeModal(); rerender(); toast(`Email login diganti ke ${email}`); }, e => { btn.disabled = false; err(e.message); });
      return false;
    });
    setTimeout(() => avPasang(document.getElementById('modal')), 0);
  },
  'pw-lihat': (d, b) => { const i = b.previousElementSibling, lihat = i.type === 'password'; i.type = lihat ? 'text' : 'password'; const t = lihat ? 'Sembunyikan password' : 'Lihat password'; b.innerHTML = ic(lihat ? 'eyeoff' : 'eye'); b.setAttribute('aria-pressed', lihat); b.setAttribute('aria-label', t); b.title = t; i.focus(); const n = i.value.length; i.setSelectionRange(n, n); },
  mclose: closeModal,
  print: () => IS_ARTIFACT ? toast(NO_FILE_MSG) : window.print(),
  more: () => $('#drawer').classList.add('open'),
  'mclose-drawer': () => $('#drawer').classList.remove('open'),
  bell: () => {
    const u = me(), list = S.notifs.filter(n => n.userId === u.id).slice(0, 15);
    $('#nlist').innerHTML = list.length ? list.map(n => `<a href="${n.link}" class="${n.read ? '' : 'unread'}" data-nid="${n.id}">${esc(n.text)}<small>${fdt(n.t)}</small></a>`).join('') : empty('Belum ada notifikasi.');
    $('#npanel').classList.toggle('open');
  },
  readall: () => { S.notifs.forEach(n => { if (n.userId === me().id) n.read = true; }); save(); renderShell(parse().parts[0] || 'beranda', $('#ttl').textContent); ACT.bell(); ACT.bell(); },
  reset: () => modal('Reset data contoh?', '<p style="margin:0">Semua perubahan yang Anda buat di prototype akan dihapus dan kembali ke data awal.</p>', 'Reset', () => { S = seed(); save(); go('#/'); toast('Data contoh dikembalikan'); }, true),

  'trip-approve': d => {
    const t = T(d.id);
    const bayarB = t.kategori === 'B' && t.status === 'menunggu_hcga', kalA = t.kategori === 'A' && t.status === 'menunggu_hcga';
    const pesan = [t.hotel && 'hotel', (perluTiket(t.moda) || perluTiket(t.modaPulang)) && 'tiket'].filter(Boolean).join(' & ');
    const kalO = kalA ? { jenis: 'trips', id: t.id, no: t.no, tgl: TODAY, judul: `${pesan ? 'Booking ' + pesan : 'Persiapan dinas'} · ${user(t.userId).nama.split(' ')[0]} ke ${t.tujuan}`, catatan: `Dinas ${range(t.berangkat, t.pulang)} · ${modaTeks(t, ' / ')}${t.hotel ? ` · hotel ${nights(t)} malam` : ''}` } : null;
    modal(bayarB ? 'Setujui reimburse?' : 'Setujui perjalanan dinas?', `<p style="margin:0">${esc(user(t.userId).nama)}${t.peserta?.length ? ` + ${t.peserta.length} orang` : ''} · ${esc(t.tujuan)} · ${range(t.berangkat, t.pulang)} · ${t.kategori === 'B' ? `reimburse diajukan ${rp(rombongan(t).aju)} (maks. ${rp(rombongan(t).max)})` : `CA ${rp(t.ca)}`}</p>${bayarB ? `<p style="margin:8px 0 14px">Setelah disetujui, pengajuan masuk ke <b>Proses Finance</b>. Tandai selesai setelah dananya dibayar.</p><div class="f"><label for="opsNom">Nominal disetujui (Rp)</label><input type="number" id="opsNom" name="disetujui" value="${rombongan(t).aju}" min="0" max="${rombongan(t).aju}" step="1" inputmode="numeric"><span class="hint">Bisa diturunkan bila tidak sesuai struk. Kalau diturunkan, tulis alasannya di catatan.</span></div>` : ''}${noteField('Catatan')}${kalO ? kalOpsiHtml(kalO) : ''}`, 'Setujui', fd => {
      const nomB = bayarB ? Math.round(+fd.get('disetujui')) : 0, ajuB = bayarB ? rombongan(t).aju : 0;
      if (bayarB) {
        if (t.status !== 'menunggu_hcga') { toast('Pengajuan ini sudah diproses'); return; }
        if (String(fd.get('disetujui')).trim() === '' || !(nomB >= 0)) { toast('Isi nominal yang disetujui'); return false; }
        if (nomB > ajuB) { toast(`Nominal tidak boleh lebih dari yang diajukan (${rp(ajuB)})`); return false; }
        if (nomB < ajuB && !fd.get('note').trim()) { toast('Tulis alasan nominal diturunkan di catatan'); return false; }
      }
      if (t.status === 'menunggu_atasan' && t.appr?.length) {
        if (!dinasBoleh(t, me().id)) { toast('Pengajuan ini sudah diproses'); return; }
        const note = fd.get('note').trim();
        Object.assign(apprNow(t), { at: Date.now(), by: me().id }, note ? { note } : {});
        addLog(t, 'Menyetujui', note);
        if (!t.appr.some(y => !y.at)) t.status = 'menunggu_hcga';
        const nx = apprNow(t);
        dinasKabari(t, `${user(t.userId).nama} · dinas ke ${t.tujuan} menunggu persetujuan ${nx ? 'Anda' : 'GA'}`);
        notify(t.userId, `Dinas ke ${t.tujuan} disetujui ${me().nama}, diteruskan ke ${nx ? user(nx.uid).nama : 'GA'}`, `#/dinas/${t.id}`);
        rerender(); toast(`Disetujui, diteruskan ke ${nx ? user(nx.uid).nama : 'tim GA'}`); return;
      }
      addLog(t, 'Menyetujui', fd.get('note'));
      if (t.status === 'menunggu_atasan') { t.status = 'menunggu_hcga'; notifyHC('ga', `${user(t.userId).nama} · dinas ke ${t.tujuan} menunggu persetujuan HCGA`, `#/dinas/${t.id}`); notify(t.userId, `Dinas ke ${t.tujuan} disetujui atasan, diteruskan ke HCGA`, `#/dinas/${t.id}`); }
      else if (t.kategori === 'B') { const rb = rombongan(t);
        const note = fd.get('note').trim(), turun = nomB < rb.aju;
        t.settlement = { at: Date.now(), disetujui: nomB, ...(turun ? { alasan: note } : {}), langsung: true, items: rb.rows.flatMap(r => [['bensin', r.ajuB], ['makan', r.ajuM]].filter(([, v]) => v).map(([j, v]) => ({ j, ket: `${j === 'makan' ? 'Makan' : 'Bensin'} · ${r.nama}`, nominal: v, bukti: r.bukti.join(', ') }))) };
        t.status = 'finance';
        notify(t.userId, `Ops visit ke ${t.tujuan} disetujui HCGA sebesar ${rp(nomB)}${turun ? ` dari ${rp(rb.aju)} (${note})` : ''}. Sedang diproses Finance.`, `#/dinas/${t.id}`); }
      else { t.status = 'pemesanan'; if (kalO) kalDariApproval(fd, kalO); notify(t.userId, `Dinas ke ${t.tujuan} disetujui HCGA. Tiket & CA sedang diproses.`, `#/dinas/${t.id}`); }
      (t.peserta || []).forEach(x => { if (t.status !== 'menunggu_hcga') notify(x, `Perjalanan dinas ke ${t.tujuan} (${range(t.berangkat, t.pulang)}) disetujui HCGA`, `#/dinas/${t.id}`); });
      rerender(); toast('Pengajuan disetujui');
    });
  },
  'trip-bayar': d => {
    const t = T(d.id), nom = opsDisetujui(t);
    modal('Reimburse sudah dibayar?', `<p style="margin:0">${esc(t.no)} · <b>${rp(nom)}</b> ke ${esc(user(t.userId).nama)}. Pastikan Finance sudah mentransfer. Pengajuan ditandai selesai dan ${esc(user(t.userId).nama.split(' ')[0])} mendapat notifikasi.</p>`, 'Selesai, sudah dibayar', () => {
      if (t.status !== 'finance') { toast('Pengajuan ini sudah diproses'); return; }
      t.settlement.dibayar = nom; t.settlement.verifiedAt = Date.now(); t.status = 'selesai'; addLog(t, `Menandai reimburse ${rp(nom)} sudah dibayar`);
      notify(t.userId, `Reimburse ${rp(nom)} untuk ops visit ke ${t.tujuan} sudah dibayar.`, `#/dinas/${t.id}`);
      rerender(); toast('Ops visit selesai');
    });
  },
  'trip-reject': d => {
    const t = T(d.id);
    modal('Tolak perjalanan dinas?', noteField('Alasan penolakan', true), 'Tolak', fd => {
      if (!fd.get('note').trim()) { toast('Alasan penolakan wajib diisi'); return false; }
      if (t.status === 'menunggu_atasan' && t.appr?.length) { if (!dinasBoleh(t, me().id)) { toast('Pengajuan ini sudah diproses'); return; } Object.assign(apprNow(t), { at: Date.now(), by: me().id, tolak: true, note: fd.get('note').trim() }); }
      t.rejectedAt = t.status === 'menunggu_atasan' ? 'atasan' : 'hcga';
      t.status = 'ditolak'; addLog(t, 'Menolak', fd.get('note'));
      notify(t.userId, `Dinas ke ${t.tujuan} ditolak: ${fd.get('note')}`, `#/dinas/${t.id}`);
      rerender(); toast('Pengajuan ditolak');
    }, true);
  },
  'trip-cancel': d => {
    const t = T(d.id);
    modal('Batalkan pengajuan?', '<p style="margin:0">Pengajuan akan ditarik dan tidak diproses lagi.</p>', 'Batalkan pengajuan', () => { t.status = 'dibatalkan'; addLog(t, 'Membatalkan'); rerender(); toast('Pengajuan dibatalkan'); }, true);
  },
  'bukti-del': (d, el) => { const f = el.closest('form'), m = JSON.parse(f.elements.bukti.value || '{}'); (m[d.id] || []).splice(+d.i, 1); f.elements.bukti.value = JSON.stringify(m); liveDinas(f); },
  'pes-del': (d, el) => { const f = el.closest('form'); f.elements.peserta.value = f.elements.peserta.value.split(',').filter(x => x && x !== d.id).join(','); liveDinas(f); },
  'settle-open': d => { $('#settleSlot').innerHTML = settleForm(T(d.id)); liveSettle($('#settleForm')); $('#settleSlot').scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  'settle-close': () => { $('#settleSlot').innerHTML = ''; },
  'settle-add': () => { $('#sRows').insertAdjacentHTML('beforeend', settleRowHtml({ ket: '', nominal: '', bukti: '' }, T($('#settleForm').dataset.id))); $('#sRows tr:last-child input').focus(); liveSettle($('#settleForm')); },
  'settle-del': (d, el) => { el.closest('tr').remove(); liveSettle($('#settleForm')); },
  'settle-verify': d => {
    const t = T(d.id), diff = t.ca - settleTotal(t);
    if (t.kategori === 'B') { const h = reimbHitung(t);
      return modal('Verifikasi reimburse?', `<p style="margin:0">Transfer <b>${rp(h.bayar)}</b> ke ${esc(user(t.userId).nama)}.${h.potong ? ` Struk ${rp(h.potong)} di atas batas tarif tidak diganti.` : ''}</p>`, 'Verifikasi & tandai dibayar', () => {
        t.status = 'pengembalian'; t.settlement.verifiedAt = Date.now(); t.settlement.dibayar = h.bayar; addLog(t, `Memverifikasi reimburse · dibayar ${rp(h.bayar)}`);
        notify(t.userId, `Reimburse ${t.no} sebesar ${rp(h.bayar)} sudah ditransfer. Konfirmasi apakah ada dana yang dikembalikan.`, `#/dinas/${t.id}`); rerender(); toast('Reimburse diverifikasi');
      }); }
    modal('Verifikasi settlement?', `<p style="margin:0">${diff > 0 ? `Sisa CA <b>${rp(diff)}</b>. Di tahap berikutnya karyawan mengembalikannya dan melampirkan bukti transfer.` : diff < 0 ? `Kekurangan <b>${rp(-diff)}</b> akan dibayarkan ke karyawan.` : 'Realisasi sama dengan CA.'}</p>`, 'Verifikasi', () => {
      t.status = 'pengembalian'; t.settlement.verifiedAt = Date.now(); addLog(t, 'Memverifikasi settlement');
      notify(t.userId, `Settlement ${t.no} sudah diverifikasi. Konfirmasi apakah ada dana yang dikembalikan.`, `#/dinas/${t.id}`); rerender(); toast('Settlement diverifikasi');
    });
  },
  'kembali-ok': d => {
    const t = T(d.id);
    modal('Dana sudah diterima?', `<p style="margin:0">Pengembalian <b>${rp(t.kembali.nominal)}</b> dari ${esc(user(t.userId).nama)} sudah masuk ke rekening perusahaan.</p>`, 'Ya, selesaikan', () => {
      t.kembali.diterimaAt = Date.now(); t.status = 'selesai'; addLog(t, `Mengonfirmasi pengembalian dana ${rp(t.kembali.nominal)} diterima`);
      notify(t.userId, `Pengembalian dana ${t.no} sebesar ${rp(t.kembali.nominal)} sudah diterima HCGA. Perjalanan dinas selesai.`, `#/dinas/${t.id}`); rerender(); toast('Perjalanan dinas selesai');
    });
  },
  'kembali-revisi': d => {
    const t = T(d.id);
    modal('Minta revisi pengembalian', noteField('Yang perlu diperbaiki', true), 'Kirim', fd => {
      if (!fd.get('note').trim()) { toast('Catatan wajib diisi'); return false; }
      t.kembali.revisi = fd.get('note').trim(); t.status = 'pengembalian'; addLog(t, 'Meminta revisi pengembalian dana', fd.get('note'));
      notify(t.userId, `Pengembalian dana ${t.no} perlu direvisi: ${fd.get('note')}`, `#/dinas/${t.id}`); rerender(); toast('Dikembalikan ke karyawan');
    });
  },
  'tanpa-reimb': d => {
    const t = T(d.id);
    modal('Selesaikan tanpa reimburse?', `<p style="margin:0 0 12px">${esc(t.no)} · ${esc(user(t.userId).nama)} · ${esc(t.tujuan)}. Perjalanan langsung ditandai selesai dan karyawan tidak bisa mengajukan reimburse lagi.</p>${noteField('Alasan', true)}`, 'Selesaikan', fd => {
      const note = fd.get('note').trim();
      if (!note) { toast('Alasan wajib diisi'); return false; }
      t.status = 'selesai'; t.tanpaReimb = { at: Date.now(), by: me().id }; addLog(t, 'Menyelesaikan tanpa reimburse', note);
      tripOrang(t).forEach(x => notify(x, `Perjalanan dinas ${t.no} ke ${t.tujuan} diselesaikan tanpa reimburse: ${note}`, `#/dinas/${t.id}`));
      rerender(); toast('Perjalanan dinas selesai');
    });
  },
  'settle-revise': d => {
    const t = T(d.id);
    modal('Minta revisi settlement', noteField('Yang perlu diperbaiki', true), 'Kirim', fd => {
      if (!fd.get('note').trim()) { toast('Catatan wajib diisi'); return false; }
      t.status = 'siap'; addLog(t, 'Meminta revisi settlement', fd.get('note'));
      notify(t.userId, `Settlement ${t.no} perlu direvisi: ${fd.get('note')}`, `#/dinas/${t.id}`); rerender(); toast('Dikembalikan ke karyawan');
    });
  },

  'car-reject': d => {
    const c = C(d.id);
    modal('Tolak booking mobil?', noteField('Alasan', true), 'Tolak', fd => {
      if (!fd.get('note').trim()) { toast('Alasan wajib diisi'); return false; }
      c.status = 'ditolak'; addLog(c, 'Menolak', fd.get('note')); notify(c.userId, `Booking mobil ke ${c.tujuan} ditolak`, `#/mobil/${c.id}`); rerender(); toast('Booking ditolak');
    }, true);
  },
  'car-cancel': d => { const c = C(d.id); modal('Batalkan booking mobil?', '<p style="margin:0">Mobil & driver akan dilepas untuk permintaan lain.</p>', 'Batalkan', () => { c.status = 'dibatalkan'; addLog(c, 'Membatalkan'); if (c.assign?.driverId) notify(c.assign.driverId, `Tugas ke ${c.tujuan} dibatalkan`, '#/jadwal'); rerender(); toast('Booking dibatalkan'); }, true); },
  'car-accept': d => {
    const c = C(d.id); c.status = 'dijadwalkan'; addLog(c, 'Menerima jadwal');
    notify(c.userId, `Driver ${me().nama.split(' ')[0]} siap mengantar ke ${c.tujuan}, ${relDay(c.tanggal).toLowerCase()} ${jam(c.mulai)}`, `#/mobil/${c.id}`);
    notifyHC('ga', `${me().nama} menerima jadwal ${c.no}`, `#/mobil/${c.id}`); rerender(); toast('Jadwal diterima');
  },
  'car-decline': d => {
    const c = C(d.id);
    modal('Tolak jadwal menyetir?', noteField('Alasan', true), 'Tolak jadwal', fd => {
      if (!fd.get('note').trim()) { toast('Alasan wajib diisi'); return false; }
      addLog(c, 'Menolak jadwal', fd.get('note'));
      c.status = 'menunggu_hcga'; c.declined = (c.declined || []).concat(me().id); c.assign = null;
      notifyHC('ga', `${me().nama} menolak jadwal ${c.no}: ${fd.get('note')}. Pilih driver lain.`, `#/mobil/${c.id}`);
      rerender(); toast('Jadwal ditolak, dikembalikan ke HCGA');
    }, true);
  },
  'car-start': d => {
    const c = C(d.id), v = veh(c.assign.vehicleId);
    modal('Mulai perjalanan', `<div class="f"><label>Odometer awal (km)</label><input type="number" name="odo" value="${v.odo}" min="0" inputmode="numeric" autofocus></div>`, 'Mulai', fd => {
      c.status = 'berjalan'; c.trip = { odoStart: +fd.get('odo') || v.odo, startAt: Date.now() }; addLog(c, 'Memulai perjalanan');
      if (c.assign.driverId && c.userId !== me().id) notify(c.userId, `Driver ${user(c.assign.driverId).nama.split(' ')[0]} sudah berangkat ke ${c.tujuan}`, `#/mobil/${c.id}`); rerender(); toast('Perjalanan dimulai');
    });
  },
  'car-finish': d => {
    const c = C(d.id);
    modal('Selesaikan perjalanan', `<div class="fgrid"><div class="f full"><label>Odometer akhir (km)</label><input type="number" name="odo" min="${c.trip.odoStart}" value="${c.trip.odoStart}" inputmode="numeric" autofocus><span class="hint">Odometer awal ${c.trip.odoStart.toLocaleString('id-ID')} km</span></div>
      <div class="f"><label>BBM (Rp)</label><input type="number" name="bbm" min="0" step="1000" value="0"></div><div class="f"><label>Tol (Rp)</label><input type="number" name="tol" min="0" step="1000" value="0"></div><div class="f"><label>Parkir (Rp)</label><input type="number" name="parkir" min="0" step="1000" value="0"></div><div class="f"><label>Foto struk</label><input type="file" name="struk" accept="image/*" multiple></div></div>`, 'Selesai', fd => {
      const end = +fd.get('odo');
      if (end < c.trip.odoStart) { toast('Odometer akhir lebih kecil dari awal'); return false; }
      Object.assign(c.trip, { odoEnd: end, bbm: +fd.get('bbm') || 0, tol: +fd.get('tol') || 0, parkir: +fd.get('parkir') || 0, endAt: Date.now() });
      c.status = 'selesai'; veh(c.assign.vehicleId).odo = end; addLog(c, 'Menyelesaikan perjalanan', `${end - c.trip.odoStart} km`);
      rerender(); toast('Perjalanan selesai dicatat');
    });
  },

  slot: d => go(`#/ruang/baru?room=${d.room}&date=${d.date}&start=${d.start}`),
  'room-approve': d => {
    const b = B(d.id), c = roomConflicts(b.roomId, b.tanggal, b.mulai, b.selesai, b.id).filter(x => x.status === 'disetujui');
    if (c.length) { toast(`Bentrok dengan "${c[0].judul}". Tolak atau minta ganti jam.`); return; }
    b.status = 'disetujui'; addLog(b, 'Menyetujui' + (b.konsumsi.jenis !== 'none' ? ' & konfirmasi konsumsi' : ''));
    notify(b.userId, `Booking ${room(b.roomId).nama} "${b.judul}" disetujui${b.gcal ? ', undangan Google Calendar terkirim' : ''}`, `#/ruang/${b.id}`);
    rerender(); toast('Booking ruang disetujui');
  },
  'room-reject': d => {
    const b = B(d.id);
    modal('Tolak booking ruang?', noteField('Alasan', true), 'Tolak', fd => {
      if (!fd.get('note').trim()) { toast('Alasan wajib diisi'); return false; }
      b.status = 'ditolak'; addLog(b, 'Menolak', fd.get('note')); notify(b.userId, `Booking ruang "${b.judul}" ditolak: ${fd.get('note')}`, `#/ruang/${b.id}`); rerender(); toast('Booking ditolak');
    }, true);
  },
  'rk-ok': d => { const b = B(d.id); b.konsumsi.status = 'disetujui'; addLog(b, 'Menyetujui konsumsi meeting', konsTeks(b.konsumsi)); notify(b.userId, `Konsumsi untuk "${b.judul}" disetujui HCGA`, `#/ruang/${b.id}`); rerender(); toast('Konsumsi meeting disetujui'); },
  'rk-tolak': d => {
    const b = B(d.id);
    modal('Tolak konsumsi meeting?', '<p style="margin:0 0 10px">Booking ruangnya tetap berlaku, hanya konsumsinya yang ditolak.</p>' + noteField('Alasan', true), 'Tolak konsumsi', fd => {
      if (!fd.get('note').trim()) { toast('Alasan wajib diisi'); return false; }
      b.konsumsi.status = 'ditolak'; b.konsumsi.alasan = fd.get('note').trim(); addLog(b, 'Menolak konsumsi meeting', fd.get('note'));
      notify(b.userId, `Konsumsi untuk "${b.judul}" ditolak HCGA: ${fd.get('note')}`, `#/ruang/${b.id}`); rerender(); toast('Konsumsi meeting ditolak');
    }, true);
  },
  'room-checkin': d => { const b = B(d.id); b.checkinAt = Date.now(); addLog(b, 'Check-in'); rerender(); toast(`Check-in berhasil · ${room(b.roomId).nama}`); },
  'room-end': d => {
    const b = B(d.id), baru = fromMin(Math.max(nowMin(), toMin(b.mulai) + 1));
    modal('Selesaikan meeting sekarang?', `<p style="margin:0">${esc(b.judul)} · ${room(b.roomId).nama}. Jam selesai diubah dari ${jam(b.selesai)} menjadi ${jam(baru)} dan ruangan langsung bisa dipesan orang lain.</p>`, 'Selesaikan', () => {
      const lama = b.selesai; b.selesai = baru; addLog(b, 'Menyelesaikan meeting lebih awal', `${jam(lama)} → ${jam(baru)}`);
      if (b.userId !== me().id) notify(b.userId, `Meeting "${b.judul}" di ${room(b.roomId).nama} ditandai selesai ${jam(baru)} oleh HCGA`, `#/ruang/${b.id}`);
      rerender(); toast('Meeting selesai, ruangan dilepas');
    });
  },
  'room-ext': d => {
    const b = B(d.id), lama = b.selesai, baru = fromMin(toMin(lama) + (+d.m));
    const c = roomConflicts(b.roomId, b.tanggal, b.mulai, baru, b.id);
    if (c.length) return toast(`Tidak bisa diperpanjang: bentrok dengan "${c[0].judul}" mulai ${jam(c[0].mulai)}`);
    b.selesai = baru; addLog(b, `Memperpanjang meeting ${d.m} menit`, `${jam(lama)} → ${jam(baru)}`);
    if (b.userId !== me().id) notify(b.userId, `Meeting "${b.judul}" di ${room(b.roomId).nama} diperpanjang sampai ${jam(baru)} oleh HCGA`, `#/ruang/${b.id}`);
    rerender(); toast(`Diperpanjang sampai ${jam(baru)}`);
  },
  'room-cancel': d => { const b = B(d.id); modal('Batalkan booking ruang?', '<p style="margin:0">Slot akan dilepas untuk orang lain.</p>', 'Batalkan', () => { b.status = 'dibatalkan'; addLog(b, 'Membatalkan'); rerender(); toast('Booking dibatalkan'); }, true); },

  'deleg-clear': () => { S.delegasi = null; rerender(); toast('Delegasi dihapus'); },
  'veh-add': () => modal('Tambah mobil kantor', `<div class="fgrid"><div class="f full"><label>Nama / model</label><input type="text" name="nama" placeholder="mis. Toyota Avanza" autofocus required></div><div class="f"><label>Plat nomor</label><input type="text" name="plat" placeholder="B 1234 ABC" required></div><div class="f"><label>Kursi penumpang</label><input type="number" name="kursi" value="6" min="1"></div></div>`, 'Simpan', fd => {
    if (!fd.get('nama').trim() || !fd.get('plat').trim()) { toast('Nama dan plat wajib diisi'); return false; }
    S.vehicles.push({ id: 'v' + uid(), nama: fd.get('nama').trim(), plat: fd.get('plat').trim().toUpperCase(), kursi: +fd.get('kursi') || 1, odo: 0 });
    rerender(); toast('Mobil kantor ditambahkan');
  }),
  csv: d => exportCsv(d.k, d.m),
  pg: d => { applyFilter(+d.p); const t = $('#view .fbar'); if (t) t.scrollIntoView({ block: 'start', behavior: 'smooth' }); },
  freset: () => { const bar = $('#view .fbar'); if (bar) delete FSTATE[bar.dataset.fkey]; rerender(); },
  theme: () => { THEME = THEME_NEXT[THEME]; setPref('hcs-theme', THEME); applyTheme(); rerender(); toast(THEME_LABEL[THEME][LANG === 'en' ? 1 : 0]); },
  lang: () => { LANG = LANG === 'en' ? 'id' : 'en'; setPref('hcs-lang', LANG); applyLang(); rerender(); },
  logout: () => { S.loggedIn = false; save(); go('#/login'); },
  'login-fill': d => { $('#lemail').value = d.email; $('#lpass').value = 'demo1234'; $('#lpass').focus(); },
  forgot: () => modal('Lupa password', `<p style="margin:0">Masukkan email kantor. Link untuk membuat password baru akan dikirim ke email tersebut.</p><div class="f"><label>Email</label><input type="email" name="email" placeholder="nama@momiasi.id" autofocus></div>`, 'Kirim link', () => toast('Link reset password terkirim (simulasi)')),
  'div-add': () => { if (!isSuper()) return; modal('Tambah divisi', `<div class="f"><label for="divNama">Nama divisi</label><input type="text" id="divNama" name="nama" maxlength="60" autofocus placeholder="mis. Customer Service"></div>`, 'Tambah', fd => {
    const n = (fd.get('nama') || '').trim().replace(/\s+/g, ' ');
    if (!n) { toast('Nama divisi wajib diisi'); return false; }
    if (divisiList().some(x => x.toLowerCase() === n.toLowerCase())) { toast(`Divisi ${n} sudah ada`); return false; }
    S.divisi = [...divisiList(), n]; rerender(); toast(`Divisi ${n} ditambahkan`); }); },
  'div-ren': d => { if (!isSuper()) return; const lama = d.d; modal(`Ubah nama divisi ${esc(lama)}`, `<div class="f"><label for="divNama">Nama baru</label><input type="text" id="divNama" name="nama" maxlength="60" value="${esc(lama)}" autofocus></div><p class="muted" style="margin:8px 0 0;font-size:13px">${divisiAnggota(lama)} karyawan, ${S.fpk.filter(x => x.dept === lama).length} FPK, dan anggaran pelatihan divisi ini ikut berganti nama.</p>`, 'Simpan', fd => {
    const n = (fd.get('nama') || '').trim().replace(/\s+/g, ' ');
    if (!n) { toast('Nama divisi wajib diisi'); return false; }
    if (n === lama) return;
    if (divisiList().some(x => x !== lama && x.toLowerCase() === n.toLowerCase())) { toast(`Divisi ${n} sudah ada`); return false; }
    S.divisi = divisiList().map(x => x === lama ? n : x);
    S.users.forEach(u => { if (u.dept === lama) u.dept = n; });
    (S.karyawan || []).forEach(k => { if (k.dept === lama) k.dept = n; });
    S.fpk.forEach(f => { if (f.dept === lama) f.dept = n; });
    if (S.lndBudget && lama in S.lndBudget) S.lndBudget = Object.fromEntries(Object.entries(S.lndBudget).map(([k, v]) => [k === lama ? n : k, v]));
    rerender(); toast(`${lama} sekarang bernama ${n}`); }); },
  'div-del': d => { if (!isSuper()) return; const x = d.d, n = divisiAnggota(x);
    if (n) { toast(`Masih ada ${n} karyawan aktif di ${x}. Pindahkan dulu ke divisi lain.`); return; }
    if (divisiList().length <= 1) { toast('Minimal harus ada satu divisi'); return; }
    modal(`Hapus divisi ${esc(x)}?`, '<p style="margin:0">Divisi tidak muncul lagi di pilihan. Data lama (FPK, riwayat karyawan yang sudah keluar) tetap menyimpan nama divisi ini.</p>', 'Hapus', () => {
      S.divisi = divisiList().filter(y => y !== x);
      if (S.lndBudget && x in S.lndBudget) { const b = { ...S.lndBudget }; delete b[x]; S.lndBudget = b; }
      rerender(); toast(`Divisi ${x} dihapus`); }, true); },
  'user-fungsi': d => { if (!isSuper()) return; const u = user(d.id), fs = fungsiOf(u), on = fs.includes(d.f);
    u.fungsiHC = on ? fs.filter(x => x !== d.f) : [...fs, d.f].sort((a, b) => Object.keys(HC_FUNGSI).indexOf(a) - Object.keys(HC_FUNGSI).indexOf(b));
    rerender(); toast(`${u.nama.split(' ')[0]} ${on ? 'tidak lagi di' : 'masuk'} fungsi ${HC_FUNGSI[d.f]}`); },
  'akun-off': d => { const u = user(d.id); modal(`Nonaktifkan akun ${esc(u.nama)}?`, '<p style="margin:0">Karyawan tidak bisa login lagi. Riwayat pengajuannya tetap tersimpan untuk laporan.</p>', 'Nonaktifkan', () => { u.akun = 'nonaktif'; rerender(); toast('Akun dinonaktifkan'); }, true); },
  'reg-approve': d => { const u = user(d.id);
    modal(`Setujui akun ${esc(u.nama)}`, `<p class="muted" style="margin:0">${esc(u.email)} · ${esc(u.hp || 'tanpa no. WA')}</p><div class="fgrid">
      <div class="f"><label>Company</label><select name="company">${opts(COMPANIES, u.company)}</select></div><div class="f"><label>Divisi</label><select name="dept">${opts([...new Set([...divisiList(), u.dept].filter(Boolean))], u.dept)}</select></div>
      <div class="f full"><label>Jabatan</label><input type="text" name="jabatan" value="${esc(u.jabatan || '')}"></div>
      <div class="f full"><label>Level</label><select name="level">${opts(LEVELS, u.level || 'Staff')}</select><span class="hint">Uang saku dinas luar kota mengikuti level ini.</span></div>
      <div class="f full"><label>Atasan (approver)</label><select name="atasan"><option value="">Tanpa atasan</option>${opts(S.users.filter(x => x.akun === 'aktif' && x.id !== u.id && x.posisi !== 'Driver').map(x => [x.id, `${x.nama} · ${x.jabatan || x.dept}`]))}</select></div>
      ${isSuper() ? `<div class="f full"><label>Peran</label><select name="role">${opts(Object.entries(ROLES), 'karyawan')}</select></div>` : ''}</div>`, 'Setujui & aktifkan', fd => {
      const f = Object.fromEntries(['company', 'dept', 'jabatan', 'level', 'atasan', 'role'].map(k => [k, (fd.get(k) || '').trim()]));
      if (!f.jabatan) { toast('Isi jabatan'); return false; }
      if (!f.atasan && !confirmNoAtasan(u)) return false;
      regApply(u, f);
    }); },
  'reg-reject': d => { const u = user(d.id); modal(`Tolak pendaftaran ${esc(u.nama)}?`, '<p style="margin:0">Data pendaftaran dihapus. Bila memang karyawan, ia bisa mendaftar ulang.</p>', 'Tolak', () => regReject(u), true); },
  'adm-edit': d => {
    const o = S[d.k].find(x => x.id === d.id); if (!o) return;
    const keys = Object.keys(o).filter(k => !ADM_SKIP.test(k) && ['string', 'number', 'boolean'].includes(typeof o[k]));
    if (!keys.length) return toast('Tidak ada data yang bisa diedit langsung di sini');
    modal(`Edit ${ADM_NAMA[d.k] || 'data'}${o.no ? ' · ' + esc(o.no) : ''}`, `<div class="fgrid">${keys.map(k => `<div class="f${typeof o[k] === 'string' && o[k].length > 60 ? ' full' : ''}"><label>${admLabel(k)}</label>${admInput(k, o[k])}</div>`).join('')}</div><p class="muted" style="margin:0;font-size:12.5px">Status & persetujuan tetap mengikuti alurnya masing-masing. Perubahan dicatat di riwayat.</p>`, 'Simpan', fd => {
      const ub = [];
      keys.forEach(k => { const v = typeof o[k] === 'boolean' ? fd.get(k) === 'on' : typeof o[k] === 'number' ? +fd.get(k) || 0 : (fd.get(k) ?? '').toString().trim(); if (v !== o[k]) { ub.push(`${admLabel(k)}: ${o[k]} → ${v}`); o[k] = v; } });
      if (!ub.length) return;
      if (Array.isArray(o.log)) addLog(o, 'Diedit admin', ub.join('; '));
      rerender(); toast('Perubahan disimpan');
    });
  },
  'adm-del': d => {
    const o = S[d.k].find(x => x.id === d.id); if (!o) return;
    modal(`Hapus ${ADM_NAMA[d.k] || 'data'}?`, `<p style="margin:0"><b>${esc(o.no || o.judul || o.nama || o.tujuan || user(o.userId).nama || '')}</b> akan dihapus permanen beserta riwayatnya dan tidak bisa dikembalikan.</p>`, 'Hapus permanen', () => {
      hapusData(d.k, d.id).then(() => { go(ADM_BACK[d.k] || '#/'); toast('Data dihapus'); }).catch(e => toast(e.message));
    }, true);
  },
  'akun-on': d => { user(d.id).akun = 'aktif'; rerender(); toast('Akun diaktifkan kembali'); },
  'reset-link': d => { const u = user(d.id), link = `${location.href.split('#')[0]}#/aktivasi?u=${u.id}`;
    const p = akunPesan('reset', u, link); sendModal(`Link reset password · ${u.nama}`, [{ ke: u.nama, hp: u.hp || '', email: u.email, subjek: p.subjek, text: p.text }]); },
  'invite-view': d => { const u = user(d.id), m = akunPesan('undangan', u, location.origin + location.pathname + '#/aktivasi?u=' + u.id); modal('Email undangan', `<div class="mail"><div class="muted" style="font-size:12px">Kepada: ${esc(u.email)}<br>Subjek: ${esc(m.subjek)}</div><pre class="msg">${esc(m.text)}</pre><p><a class="btn primary sm" href="#/aktivasi?u=${u.id}" data-act="mclose-go" data-href2="#/aktivasi?u=${u.id}">Aktifkan akun</a></p></div>`, 'Kirim ulang', () => { toast(`Undangan dikirim ulang ke ${u.email}`); }); },
  'mclose-go': d => { closeModal(); S.loggedIn = false; save(); go(d.href2); },
  'user-add': () => modal('Tambah karyawan', `<div class="fgrid"><div class="f full"><label>Nama lengkap</label><input type="text" name="nama" autofocus></div><div class="f full"><label>Email kantor</label><input type="email" name="email" placeholder="nama@momiasi.id"></div><div class="f"><label>Jabatan</label><input type="text" name="jabatan"></div><div class="f"><label>Level</label><select name="level">${opts(LEVELS, 'Staff')}</select></div><div class="f"><label>Departemen</label><input type="text" name="dept" list="deptList"><datalist id="deptList">${divisiList().map(x => `<option value="${esc(x)}">`).join('')}</datalist></div><div class="f"><label>Peran</label><select name="role">${opts(Object.entries(ROLES), 'karyawan')}</select></div><div class="f"><label>Atasan</label><select name="atasan">${opts([['', '—'], ...S.users.filter(x => x.posisi !== 'Driver').map(x => [x.id, x.nama])])}</select></div></div><p class="muted" style="margin:0;font-size:12.5px">Email undangan aktivasi langsung dikirim ke karyawan.</p>`, 'Simpan & kirim undangan', fd => {
    const nama = fd.get('nama').trim(), email = fd.get('email').trim().toLowerCase();
    if (!nama) { toast('Nama wajib diisi'); return false; }
    if (cekEmail(email)) { toast(cekEmail(email)); return false; }
    if (S.users.some(u => u.email === email)) { toast('Email sudah terdaftar'); return false; }
    S.users.push({ id: 'u' + uid(), nama, email, jabatan: fd.get('jabatan').trim() || '-', level: fd.get('level') || 'Staff', dept: fd.get('dept').trim() || '-', atasan: fd.get('atasan') || null, akun: 'undangan', role: fd.get('role') || 'karyawan' });
    rerender(); toast(`Undangan terkirim ke ${email}`);
  }),
  'user-import': () => modal('Import karyawan dari Excel', `<ol style="margin:0;padding-left:18px;line-height:1.7"><li>Unduh template, isi satu baris per karyawan.</li><li>Simpan sebagai CSV, lalu unggah di sini.</li><li>Sistem membuat akun & mengirim email undangan ke semua karyawan sekaligus.</li></ol><button type="button" class="btn sm" data-act="tpl" style="align-self:flex-start">${ic('dl')} Unduh template</button><div class="f"><label>File CSV</label><input type="file" name="file" accept=".csv,text/csv"></div>`, 'Import & kirim undangan', fd => {
    const f = fd.get('file');
    if (!f || !f.size) { toast('Pilih file CSV dulu'); return false; }
    f.text().then(txt => {
      const rows = txt.replace(/^\ufeff/, '').split(/\r?\n/).filter(Boolean).map(l => l.split(/[;,]/).map(x => x.replace(/^"|"$/g, '').trim()));
      const head = rows.shift().map(h => h.toLowerCase());
      const ix = k => head.indexOf(k);
      let n = 0;
      const salah = []; rows.forEach(r => { const email = (r[ix('email')] || '').trim().toLowerCase(); if (!email || S.users.some(u => u.email === email)) return; if (cekEmail(email)) { salah.push(email); return; } const at = S.users.find(u => u.email === (r[ix('email_atasan')] || '').toLowerCase()); S.users.push({ id: 'u' + uid(), nama: r[ix('nama')] || email, email, jabatan: r[ix('jabatan')] || '-', level: LEVELS.find(l => l.toLowerCase() === (r[ix('level')] || '').trim().toLowerCase()) || 'Staff', dept: r[ix('departemen')] || '-', atasan: at ? at.id : null, akun: 'undangan', role: ({ 'super admin': 'superadmin', admin: 'admin', atasan: 'atasan' })[(r[ix('peran')] || '').toLowerCase()] || 'karyawan' }); n++; });
      rerender(); toast(`${n} karyawan diimport, undangan terkirim` + (salah.length ? `. ${salah.length} baris dilewati karena email salah ketik: ${salah.slice(0, 3).join(', ')}${salah.length > 3 ? ', …' : ''}` : ''));
    });
  }),
  tpl: () => { if (IS_ARTIFACT) return toast(NO_FILE_MSG); const csv = '\ufeffnama;email;jabatan;level;departemen;email_atasan;peran\r\nContoh Nama;contoh.nama@momiasi.id;Content Writer;Staff;Branding;dimas.hakim@momiasi.id;Karyawan\r\n'; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'template-karyawan.csv'; document.body.appendChild(a); a.click(); a.remove(); },
  'ca-add': () => { $('#caRows').insertAdjacentHTML('beforeend', caRowHtml({ jenis: CA_JENIS[1], ket: '', nominal: '' })); $('#caRows tr:last-child [name=caNom]').focus(); liveDinas($('form[data-form=dinas]')); },
  'ca-del': (d, el) => { el.closest('tr').remove(); liveDinas($('form[data-form=dinas]')); },
  'geo-search': async () => {
    if (IS_ARTIFACT) return toast('Pencarian peta tidak tersedia di link prototype. Tempel link Google Maps di kolom bawahnya.');
    const q = $('#alamat').value.trim() || $('#tujuan').value.trim();
    if (!q) { toast('Ketik nama tempat atau alamat dulu'); return; }
    $('#geoRes').innerHTML = '<div class="muted" style="padding:8px 0">Mencari…</div>';
    try {
      const r = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=5&countrycodes=id,sg,my,th&q=' + encodeURIComponent(q), { headers: { 'Accept-Language': 'id' } });
      const js = await r.json();
      $('#geoRes').innerHTML = js.length ? js.map(x => `<button type="button" data-act="geo-pick" data-lat="${x.lat}" data-lng="${x.lon}" data-name="${esc(x.display_name)}">${esc(x.display_name)}</button>`).join('') : '<div class="muted" style="padding:8px 0">Tidak ketemu. Klik langsung di peta atau tempel link Google Maps.</div>';
    } catch (e) { $('#geoRes').innerHTML = '<div class="muted" style="padding:8px 0">Pencarian gagal. Klik langsung di peta.</div>'; }
  },
  'geo-pick': d => { if (!$('#alamat').value.trim()) $('#alamat').value = d.name.split(',').slice(0, 3).join(','); $('#geoRes').innerHTML = ''; setPin(+d.lat, +d.lng, true); }
};

let NOAT = null;
function confirmNoAtasan(u) { if (NOAT === u.id) return true; NOAT = u.id; toast('Belum memilih atasan: pengajuan dinas & training akan langsung ke HCGA. Klik Setujui lagi bila memang benar.'); return false; }
function regApply(u, f) { Object.assign(u, f, { role: f.role || 'karyawan', atasan: f.atasan || null, akun: 'aktif' }); notify(u.id, 'Akun Anda disetujui HC. Selamat datang di Momiasi HCS!', '#/'); rerender(); toast(`Akun ${u.nama} aktif`); const m = akunPesan('disetujui', u); sendModal(`Kabari ${u.nama}`, [{ ke: u.nama, hp: u.hp || '', email: u.email, subjek: m.subjek, text: m.text }]); }
function regReject(u) { S.users = S.users.filter(x => x !== u); rerender(); toast('Pendaftaran ditolak'); }

/* ===== admin: edit & hapus data di semua modul (hanya HC) ===== */
const ADM_ROUTE = { dinas: 'trips', mobil: 'cars', ruang: 'roomb', aset: 'aset', konsumsi: 'kons', training: 'trainings', onb: 'onb', fpk: 'fpk', kandidat: 'cands', l360: 'evals' };
const ADM_NAMA = { trips: 'perjalanan dinas', cars: 'booking mobil', roomb: 'booking ruang', aset: 'permintaan pembelian', kons: 'pengajuan konsumsi', trainings: 'training', onb: 'onboarding', fpk: 'FPK', cands: 'kandidat', evals: 'penilaian 360°', vehicles: 'kendaraan', reviews: 'review kontrak' };
const ADM_BACK = { trips: '#/dinas', cars: '#/mobil', roomb: '#/ruang', aset: '#/aset', kons: '#/konsumsi', trainings: '#/lnd-training', onb: '#/lnd-onb', fpk: '#/ta-fpk', cands: '#/ta-kandidat', evals: '#/lnd-360', vehicles: '#/mobil?v=status' };
function adminBar(p0, p1) {
  const k = ADM_ROUTE[p0];
  if (!isHCGA() || !k || !p1 || p1 === 'baru' || !S[k].some(x => x.id === p1)) return;
  const back = $('#view .back') || $('#view .ptool');
  const bar = `<div class="adminbar"><span class="muted">Admin</span><button class="btn sm" data-act="adm-edit" data-k="${k}" data-id="${p1}">${ic('edit')} Edit data</button><button class="btn sm danger" data-act="adm-del" data-k="${k}" data-id="${p1}">Hapus</button></div>`;
  if (back) back.insertAdjacentHTML('afterend', bar); else $('#view').insertAdjacentHTML('afterbegin', bar);
}
// field yang diatur lewat alurnya sendiri (status, approval, log, lampiran) tidak ikut diedit langsung
const ADM_SKIP = /^(infoTolak|rangkuman|berkas|dok|odo|servis|pajak|kir|items|pesan|antar|lok|id|userId|no|status|log|tok|prog|tasks|penilai|invites|offer|settlement|booking|assign|caItems|hotelInfo|konsumsi|beli|pre|post|uif|hr|ecr|self|pfb|perf|reminders|agenda|files|file|lat|lng|fpkId|dept|gcal|trip|declined|terima|caPaidAt|rejectedAt|appr|tes|stage|trainingId|qs|at|by|picTA|tglMulai|.*At)$/;
const ADM_LABEL = { jam: 'Jam dibutuhkan', alasan: 'Alasan', catatan: 'Catatan', lainKet: 'Konsumsi lainnya', tujuan: 'Tujuan', keperluan: 'Keperluan', kegiatan: 'Kegiatan', berangkat: 'Tanggal berangkat', pulang: 'Tanggal pulang', ca: 'Cash advance (Rp)', tanggal: 'Tanggal', mulai: 'Jam mulai', selesai: 'Jam selesai', judul: 'Judul', peserta: 'Jumlah peserta', nama: 'Nama', harga: 'Harga (Rp)', qty: 'Jumlah', kategori: 'Kategori', jabatan: 'Jabatan', jumlah: 'Jumlah dibutuhkan', gajiMin: 'Gaji minimum', gajiMax: 'Gaji maksimum', email: 'Email', hp: 'No. WhatsApp', sumber: 'Sumber', vendor: 'Vendor', penyelenggara: 'Penyelenggara', mode: 'Mode', lokasi: 'Lokasi', alamat: 'Alamat', negara: 'Negara', wilayah: 'Wilayah', zona: 'Zona', moda: 'Moda transport', modaPulang: 'Moda pulang', modaKet: 'Nama kendaraan', modaPulangKet: 'Nama kendaraan pulang', roomId: 'Ruangan', tamu: 'Tamu', link: 'Link', penumpang: 'Penumpang', pakaiDriver: 'Pakai driver', plat: 'Plat nomor', kursi: 'Kursi', odo: 'Odometer (km)', servis: 'Servis berikut', pajak: 'Pajak STNK', kir: 'Uji KIR', level: 'Level', company: 'Company', statusPeg: 'Status kepegawaian', alasan: 'Alasan', tglMinta: 'Tanggal permintaan', join: 'Tanggal bergabung', trainingNama: 'Nama training', cv: 'CV', tglLamar: 'Tanggal melamar', hotel: 'Perlu hotel', caPic: 'PIC cash advance' };
const admLabel = k => ADM_LABEL[k] || k.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase());
function admInput(k, v) {
  const sel = { roomId: S.rooms.map(r => [r.id, r.nama]), wilayah: Object.entries(WIL), zona: Object.entries(ZONA), moda: MODA, modaPulang: [['', 'Sama dengan berangkat'], ...MODA.filter(m => m !== 'Tidak perlu tiket')], level: LEVELS, company: COMPANIES, statusPeg: ['PKWT', 'PKWTT', 'Magang'], kategori: typeof v === 'string' && /^[AB]$/.test(v) ? [['A', 'Kategori A'], ['B', 'Kategori B']] : null, rateB: S.rateB.map(b => [b.id, `${b.kategori} · ${b.kendaraan}`]), caPic: S.users.filter(u => u.akun === 'aktif').map(u => [u.id, u.nama]) }[k];
  if (sel) return `<select name="${k}">${opts(sel, v)}</select>`;
  if (typeof v === 'boolean') return `<label class="check"><input type="checkbox" name="${k}" ${v ? 'checked' : ''}> Ya</label>`;
  if (typeof v === 'number') return `<input type="number" name="${k}" value="${v}">`;
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return `<input type="date" name="${k}" value="${v}">`;
  if (/^\d{2}:\d{2}$/.test(v)) return `<input type="time" name="${k}" value="${v}" step="900">`;
  return String(v).length > 60 ? `<textarea name="${k}">${esc(v)}</textarea>` : `<input type="text" name="${k}" value="${esc(v)}">`;
}
let hapusData = (k, id) => { S[k] = S[k].filter(x => x.id !== id); return Promise.resolve(); };

/* ===== forms ===== */
const FORMS = {
  login: fd => {
    const email = fd.get('email').trim().toLowerCase();
    const u = S.users.find(x => x.email === email);
    const err = m => { $('#formErr').innerHTML = `<div class="alert">${m}</div>`; };
    if (!email || !fd.get('password')) return err('Isi email dan password.');
    if (!u) return err('Email belum terdaftar. Hubungi HCGA.');
    if (u.akun === 'undangan') return err('Akun belum diaktifkan. Cek email undangan dari HCGA.');
    if (u.akun === 'nonaktif') return err('Akun ini sudah dinonaktifkan.');
    S.persona = u.role === 'superadmin' ? 'superadmin' : u.role === 'admin' ? 'admin' : u.posisi === 'Driver' ? 'driver' : u.role === 'atasan' ? 'atasan' : 'karyawan';
    S.meId = u.id; S.loggedIn = true; save(); go('#/'); toast(`Selamat datang, ${u.nama.split(' ')[0]}`);
  },
  aktivasi: (fd, f) => {
    const u = user(f.dataset.id);
    if ((fd.get('p1') || '').length < 8) { $('#formErr').innerHTML = '<div class="alert">Password minimal 8 karakter.</div>'; return; }
    if (fd.get('p1') !== fd.get('p2')) { $('#formErr').innerHTML = '<div class="alert">Password tidak sama.</div>'; return; }
    u.akun = 'aktif'; save();
    notifyHCGA(`${u.nama} sudah mengaktifkan akun`, '#/pengaturan?tab=karyawan');
    toast('Akun aktif. Silakan masuk.'); go('#/login');
  },
  daftar: fd => {
    const g = k => (fd.get(k) || '').trim(), err = m => { $('#formErr').innerHTML = `<div class="alert">${m}</div>`; };
    const email = g('email').toLowerCase();
    if (g('nama').length < 3 || !g('jabatan')) return err('Isi nama lengkap dan jabatan.');
    if (cekEmail(email)) return err(esc(cekEmail(email)));
    if ((fd.get('p1') || '').length < 8) return err('Password minimal 8 karakter.');
    if (fd.get('p1') !== fd.get('p2')) return err('Password tidak sama.');
    if (S.users.some(u => u.email === email)) return err('Email ini sudah terdaftar.');
    S.users.push({ id: 'u' + uid(), nama: g('nama'), email, hp: g('hp'), company: g('company'), dept: g('dept'), jabatan: g('jabatan'), role: 'karyawan', level: 'Staff', posisi: 'Staff', atasan: null, akun: 'menunggu', daftarAt: Date.now() });
    notifyHCGA(`${g('nama')} (${g('dept')}) mendaftar akun, menunggu persetujuan`, '#/persetujuan?tab=akun'); save(); go('#/daftar/terkirim');
  },
  modal: fd => { const r = modalCb && modalCb(fd); if (r !== false) closeModal(); },
  dinas: (fd, f) => {
    const t = tripFromForm(f), err = [];
    if (!t.tujuan) err.push('Kota tujuan wajib diisi.');
    if (t.kegPilih === 'Lainnya' && !t.kegiatan) err.push('Sebutkan jenis kegiatannya.');
    if (t.kategori === 'A' && t.hotel && (!t.hotelInfo.malam || t.hotelInfo.malam < 1)) err.push('Isi jumlah malam hotel.');
    if (t.caItems.some(x => x.nominal && !x.jenis)) err.push('Lengkapi kebutuhan CA.');
    if (t.kategori === 'A' && t.wilayah === 'intl' && !t.negara) err.push('Negara tujuan wajib diisi untuk perjalanan internasional.');
    if (!t.keperluan) err.push('Maksud perjalanan wajib diisi.');
    if (!t.berangkat || !t.pulang || t.pulang < t.berangkat) err.push('Periksa tanggal berangkat dan kembali.');
    else if (t.kategori === 'B') rombongan(t).rows.forEach(r => { const n = t.nom?.[r.id] || {};
      if (n.bensin > r.bensin) err.push(`Bensin ${esc(r.nama)} melebihi batas ${rp(r.bensin)}.`);
      if (n.makan > r.makan) err.push(`Makan ${esc(r.nama)} melebihi batas ${rp(r.makan)}.`);
      const kosong = ['bensin', 'makan'].filter(j => r[j] && (n[j] == null || n[j] === ''));
      if (kosong.length) err.push(`Isi nominal ${kosong.join(' & ')} ${esc(r.nama)} sesuai struk.`);
      else if (r.aju > 0 && !r.bukti.length) err.push(`Lampirkan bukti struk untuk ${esc(r.nama)}.`); });
    if (err.length) { $('#formErr').innerHTML = `<div class="alert">${err.join('<br>')}</div>`; return; }
    if (t.kategori === 'B') { t.moda = 'Tidak perlu tiket'; t.zona = ''; t.hotel = false; t.caItems = []; t.ca = 0; t.caPic = pengaju().id; }
    else { delete t.klaim; }
    if (t.kategori === 'B') { delete t.reimb; delete t.kendaraan; const ids = tripOrang(t);
      t.klaim = Object.fromEntries(ids.map(id => [id, klaimOf(t, id)]));
      const pick = o => Object.fromEntries(Object.entries(o || {}).filter(([id, v]) => ids.includes(id) && (Array.isArray(v) ? v.length : Object.keys(v).length)));
      t.nom = pick(t.nom); t.bukti = pick(t.bukti); }
    else { delete t.nom; delete t.bukti; }
    t.peserta = t.peserta.filter(x => x !== t.userId);
    if (t.kategori === 'B' || !t.modaKet) delete t.modaKet;
    if (t.kategori === 'B' || !t.modaPulang || !modaBeda(t)) { delete t.modaPulang; delete t.modaPulangKet; }
    else if (!t.modaPulangKet) delete t.modaPulangKet;
    if (!perluTiket(t.moda) && !perluTiket(t.modaPulang)) t.zona = '';
    if (!t.hotel) t.hotelInfo = null;
    delete t.kegPilih; delete t.modaPilih; delete t.modaPulangPilih;
    const u = pengaju(), appr = alurUntuk(u, 'dinas');
    if (f.dataset.edit) return ajuSimpan('dinas', f.dataset.edit, t, appr.length ? 'menunggu_atasan' : 'menunggu_hcga', appr, `perjalanan dinas ke ${t.tujuan}`);
    Object.assign(t, { id: 't' + uid(), no: nextNo('PD'), status: appr.length ? 'menunggu_atasan' : 'menunggu_hcga', log: [] }, appr.length ? { appr } : {});
    addLog(t, 'Mengajukan'); atasNamaSimpan(t, `mengajukan perjalanan dinas ke ${t.tujuan}`, `#/dinas/${t.id}`);
    S.trips.push(t);
    if (t.caPic !== u.id) notify(t.caPic, `${u.nama} menunjuk Anda sebagai penerima CA dinas ke ${t.tujuan}`, `#/dinas/${t.id}`);
    t.peserta.filter(x => x !== t.caPic).forEach(x => notify(x, `${u.nama} mengikutkan Anda dalam perjalanan dinas ke ${t.tujuan} (${range(t.berangkat, t.pulang)})`, `#/dinas/${t.id}`));
    dinasKabari(t, `${u.nama} mengajukan perjalanan dinas ke ${t.tujuan}`);
    save(); go(`#/dinas/${t.id}`); toast(`Terkirim ke ${appr.length ? user(appr[0].uid).nama : 'tim GA'}`);
  },
  booking: (fd, f) => {
    const t = T(f.dataset.id);
    for (const n of ['transport', 'transportPulang']) if (f.elements[n] && !fd.get(n).trim()) { toast(n === 'transportPulang' ? 'Isi detail tiket pulang terlebih dahulu' : 'Isi detail tiket terlebih dahulu'); f.elements[n].focus(); return; }
    const adaTiket = !!(f.elements.transport || f.elements.transportPulang);
    if (!fd.get('cair')) { toast('Tandai CA sudah ditransfer untuk melanjutkan'); return; }
    const files = [...(f.elements.files.files || [])].map(x => x.name);
    t.booking = { transport: (fd.get('transport') || '').trim(), kode: (fd.get('kode') || '').trim(), hotel: (fd.get('hotel') || '').trim(), files: files.length ? files : (adaTiket ? ['e-ticket.pdf'] : []) };
    if (f.elements.transportPulang) Object.assign(t.booking, { transportPulang: fd.get('transportPulang').trim(), kodePulang: (fd.get('kodePulang') || '').trim() });
    t.caPaidAt = Date.now(); t.status = 'siap';
    addLog(t, adaTiket ? 'Memesan tiket & hotel, mencairkan CA' : 'Mencairkan CA');
    notify(t.userId, `Tiket & CA untuk dinas ke ${t.tujuan} sudah siap`, `#/dinas/${t.id}`);
    rerender(); toast('Disimpan, karyawan sudah dinotifikasi');
  },
  kembali: (fd, f) => {
    const t = T(f.dataset.id), err = m => { f.querySelector('#formErr').innerHTML = `<div class="alert" style="margin-top:10px">${m}</div>`; };
    if (fd.get('ada') !== 'ya') {
      t.kembali = { tidak: true, at: Date.now() }; t.status = 'selesai'; addLog(t, 'Tidak ada dana yang dikembalikan');
      rerender(); return toast('Perjalanan dinas selesai');
    }
    const nominal = +fd.get('nominal') || 0, alasan = (fd.get('alasan') || '').trim(), file = f.elements.bukti.files[0], bukti = file ? fileRef(file).file : t.kembali?.bukti;
    if (nominal < 1000) return err('Isi nominal yang dikembalikan.');
    if (!alasan) return err('Tulis kenapa dana dikembalikan.');
    if (!bukti) return err('Lampirkan bukti transfer (foto atau PDF).');
    t.kembali = { nominal, alasan, bukti, at: Date.now() }; t.status = 'cek_kembali'; addLog(t, `Mengembalikan dana ${rp(nominal)}`, alasan);
    notifyHC('ga', `${user(t.userId).nama} mengembalikan dana ${t.no} sebesar ${rp(nominal)}`, `#/dinas/${t.id}`);
    rerender(); toast('Bukti pengembalian terkirim ke HCGA');
  },
  settle: (fd, f) => {
    const t = T(f.dataset.id);
    const B = t.kategori === 'B';
    const rows = [...f.querySelectorAll('#sRows tr')].map(tr => ({ ...(B ? { j: tr.querySelector('[name=j]').value } : {}), ket: tr.querySelector('[name=ket]').value.trim(), nominal: +tr.querySelector('[name=nominal]').value || 0, bukti: (tr.querySelector('[name=bukti]').files[0] || {}).name || (tr.querySelector('.s') ? tr.querySelector('.s').textContent : '') })).filter(x => x.ket || x.nominal);
    if (!rows.length) { toast('Tambahkan minimal satu baris'); return; }
    if (B) {
      if (rows.some(x => !x.nominal)) { toast('Isi nominal tiap struk'); return; }
      if (rows.some(x => !x.bukti)) { toast('Lampirkan struk (foto/PDF) di setiap baris'); return; }
      rows.forEach(x => { if (!x.ket) x.ket = x.j === 'makan' ? 'Makan' : 'Bensin'; });
    } else if (rows.some(x => !x.ket)) { toast('Lengkapi keterangan tiap baris'); return; }
    t.settlement = { at: Date.now(), items: rows }; t.status = 'settlement';
    addLog(t, B ? 'Mengajukan reimburse' : 'Mengajukan settlement');
    notifyHC('ga', `${user(t.userId).nama} mengajukan ${B ? 'reimburse' : 'settlement'} ${t.no}`, `#/dinas/${t.id}`);
    rerender(); toast(`${B ? 'Reimburse' : 'Settlement'} terkirim ke HCGA`);
  },
  mobil: (fd, f) => {
    const c = { tanggal: fd.get('tanggal'), pulang: fd.get('pulang') || fd.get('tanggal'), mulai: fd.get('mulai'), selesai: fd.get('selesai'), tujuan: fd.get('tujuan').trim(), penumpang: +fd.get('penumpang') || 1, keperluan: fd.get('keperluan').trim(), pakaiDriver: fd.get('pakaiDriver') !== '0' };
    const err = [];
    if (!c.tujuan) err.push('Tujuan wajib diisi.');
    if (!c.tanggal || c.tanggal < TODAY) err.push('Tanggal tidak valid.');
    if (!c.mulai || !c.selesai) err.push('Isi jam berangkat dan perkiraan jam kembali (mis. 09:30).');
    else if (c.pulang < c.tanggal) err.push('Tanggal pulang tidak boleh sebelum tanggal berangkat.');
    else if (`${c.pulang} ${c.selesai}` <= `${c.tanggal} ${c.mulai}`) err.push('Waktu kembali harus setelah waktu berangkat.');
    const vid = (f.querySelector('[name=vehicleId]:checked') || {}).value, v = veh(vid);
    if (!err.length && (!vid || carBusy('vehicleId', vid, c).length || v.kursi < c.penumpang)) err.push('Pilih mobil kantor yang masih kosong di jam ini. Bila semua terpakai, silakan atur transportasi sendiri.');
    if (err.length) { $('#formErr').innerHTML = `<div class="alert">${err.join('<br>')}</div>`; return; }
    if (f.dataset.edit) return ajuSimpan('mobil', f.dataset.edit, { ...c, userId: pengaju().id, assign: { type: 'kantor', vehicleId: vid, driverId: null, note: '' } }, null, null, `pemakaian ${v.nama} ${v.plat} ke ${c.tujuan}, ${relDay(c.tanggal).toLowerCase()} ${jam(c.mulai)}`);
    /* booking mobil langsung terjadwal ke mobil yang dipilih pemohon */
    Object.assign(c, { id: 'c' + uid(), no: nextNo('BM'), userId: pengaju().id, status: 'dijadwalkan', assign: { type: 'kantor', vehicleId: vid, driverId: null, note: '' }, log: [] });
    addLog(c, `Memesan ${v.nama} ${v.plat}`); atasNamaSimpan(c, `memesan mobil ke ${c.tujuan}`, `#/mobil/${c.id}`); S.cars.push(c);
    if (c.pakaiDriver) notifyHC('ga', `${pengaju().nama} memakai ${v.nama} ${v.plat} ke ${c.tujuan}, ${relDay(c.tanggal).toLowerCase()} ${jam(c.mulai)}: siapkan driver`, `#/mobil/${c.id}`);
    save(); go(`#/mobil/${c.id}`); toast(`${v.nama} dijadwalkan untuk Anda`);
  },
  assign: (fd, f) => {
    const c = C(f.dataset.id), type = fd.get('type');
    if (type === 'kantor') {
      const needD = c.pakaiDriver !== false && drivers().length > 0;
      if (!fd.get('vehicleId') || (needD && !fd.get('driverId'))) { toast('Pilih mobil dan driver yang tersedia'); return; }
      c.assign = { type, vehicleId: fd.get('vehicleId'), driverId: needD ? fd.get('driverId') : null, note: fd.get('note') };
      if (needD) notify(c.assign.driverId, `Jadwal menyetir baru: ${c.tujuan}, ${relDay(c.tanggal).toLowerCase()} ${jam(c.mulai)}. Mohon terima atau tolak.`, '#/jadwal');
      c.status = needD ? 'menunggu_driver' : 'dijadwalkan';
    } else { c.assign = { type, vendor: type === 'eksternal' ? fd.get('vendor') : '', biaya: +fd.get('biaya') || 0, note: fd.get('note') || (type === 'umum' ? 'Reimburse dengan bukti' : '') }; c.status = 'dijadwalkan'; }
    addLog(c, type === 'kantor' ? 'Menjadwalkan mobil kantor' : type === 'eksternal' ? `Mengarahkan ke mobil eksternal (${c.assign.vendor})` : 'Mengarahkan ke transportasi umum', fd.get('note'));
    if (c.status === 'dijadwalkan') notify(c.userId, `Booking mobil ke ${c.tujuan} sudah dijadwalkan`, `#/mobil/${c.id}`);
    rerender(); toast(c.status === 'menunggu_driver' ? 'Menunggu konfirmasi driver' : 'Perjalanan dijadwalkan');
  },
  ruang: (fd, f) => {
    const b = ruangFromForm(f), err = ruangErrors(b);
    if (!b.judul) err.unshift('Judul meeting wajib diisi.');
    if (err.length) { $('#formErr').innerHTML = `<div class="alert">${err.join('<br>')}</div>`; return; }
    if (f.dataset.edit) { delete b.id; return ajuSimpan('ruang', f.dataset.edit, { ...b, userId: pengaju().id }, null, null, `booking ${room(b.roomId).nama} "${b.judul}" (konsumsi: ${konsTeks(b.konsumsi)})`); }
    delete b.id;
    /* booking ruang langsung disetujui bila slot kosong (bentrok dicek di sini & di server) */
    Object.assign(b, { id: 'b' + uid(), no: nextNo('RM'), userId: pengaju().id, status: 'disetujui', log: [] });
    addLog(b, 'Memesan'); atasNamaSimpan(b, `memesan ${room(b.roomId).nama} (${b.judul})`, `#/ruang/${b.id}`); S.roomb.push(b);
    const ks = konsItems(b.konsumsi).length;
    if (ks) notifyHC('ga', `Konsumsi meeting perlu disetujui: ${konsTeks(b.konsumsi)} untuk "${b.judul}" (${pengaju().nama}, ${relDay(b.tanggal).toLowerCase()} ${jam(b.mulai)})`, '#/persetujuan?tab=konsumsi');
    save(); go(`#/ruang?v=kalender&d=${b.tanggal}`); toast(`${room(b.roomId).nama} berhasil dipesan${ks ? '. Konsumsi menunggu persetujuan HCGA' : b.gcal ? ', undangan Google Calendar dikirim' : ''}`);
  },
  delegasi: fd => {
    if (fd.get('sampai') < fd.get('mulai')) { toast('Tanggal selesai harus setelah tanggal mulai'); return; }
    S.delegasi = { from: me().id, to: fd.get('to'), mulai: fd.get('mulai'), sampai: fd.get('sampai') };
    notify(fd.get('to'), `${me().nama} mendelegasikan approval ke Anda (${fds(fd.get('mulai'))}–${fds(fd.get('sampai'))})`, '#/persetujuan');
    rerender(); toast('Delegasi disimpan');
  },
  tarif: fd => {
    for (const [k, v] of fd.entries()) {
      const [t, a, b] = k.split('|');
      if (t === 'A') S.rateA[a][b] = +v || 0;
      if (t === 'B') S.rateB.find(x => x.id === a)[b] = +v || 0;
      if (t === 'Z') S.zona[+a][b] = v;
    }
    rerender(); toast('Tarif disimpan, berlaku untuk pengajuan baru');
  }
};

Object.assign(ACT, RUANG_ACT, APPR_ACT, ASET_ACT, KS_ACT, LND_ACT, TA_ACT, KR_ACT, A360_ACT, PM_ACT, AV_ACT, KAL_ACT, UBAH_ACT, KARIR_ACT, LDX_ACT);
Object.assign(FORMS, {
  akuntpl: fd => {
    const baru = {}, err = [];
    Object.keys(AKUN_TPL).forEach(k => { const s = (fd.get(k + '_subjek') || '').trim(), w = (fd.get(k + '_wa') || '').trim();
      if (!s || !w) err.push(`${AKUN_TPL[k].judul}: subjek dan isi pesan wajib diisi.`);
      if (k === 'undangan' && !w.includes('{link}')) err.push('Undangan akun baru harus memuat {link}, supaya karyawan bisa membuat password.');
      if (/^a360/.test(k) && !w.includes('{link}')) err.push(`${AKUN_TPL[k].judul}: harus memuat {link}, supaya penilai bisa membuka form.`);
      if (k === 'reset' && !w.includes('{link}')) err.push('Link reset password harus memuat {link}.');
      if (AKUN_TPL[k].grup === 'kontrak' && !w.includes('{link}')) err.push(`${AKUN_GRUP.kontrak} · ${AKUN_TPL[k].judul}: harus memuat {link}, supaya form evaluasi bisa dibuka.`);
      if (s !== AKUN_TPL[k].subjek || w !== AKUN_TPL[k].wa) baru[k] = { subjek: s, wa: w }; });
    if (err.length) { $('#formErr').innerHTML = `<div class="alert">${err.join('<br>')}</div>`; return; }
    S.akunTpl = baru; rerender(); toast('Template pesan disimpan');
  }
});
Object.assign(ACT, {
  'tpl-var': d => { const t = $(`textarea[data-tpl="${d.k}"]`), v = `{${d.v}}`, a = t.selectionStart ?? t.value.length, b = t.selectionEnd ?? a; t.value = t.value.slice(0, a) + v + t.value.slice(b); t.focus(); t.selectionStart = t.selectionEnd = a + v.length; liveAkunTpl(t.form); },
  'tpl-lompat': d => { $('#tg-' + d.g)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  'tpl-reset': d => { const f = $('form[data-form=akuntpl]'); f.elements[d.k + '_subjek'].value = AKUN_TPL[d.k].subjek; f.elements[d.k + '_wa'].value = AKUN_TPL[d.k].wa; liveAkunTpl(f); toast('Teks bawaan dipasang, klik Simpan template untuk menyimpan'); }
});
Object.assign(FORMS, APPR_FORMS, ASET_FORMS, KS_FORMS, LND_FORMS, TA_FORMS, A360_FORMS, PM_FORMS, KARIR_FORMS, LDX_FORMS);
const LIVE = {
  fpk: f => { const n = f.elements.pertanyaan.value.split('\n').filter(x => x.trim()).length; $('#qCount').textContent = `${n} pertanyaan${n < 10 ? ' · minimal 10' : ''}`; },
  aset: liveAset,
  kons: liveKons,
  akuntpl: liveAkunTpl,
  training: liveTraining,
  l360: liveL360,
  a360: liveA360,
  dinas: liveDinas,
  settle: liveSettle,
  kembali: liveKembali,
  ruang: liveRuang,
  mobil: (f, e) => {
    const x = f.elements;
    if (e && e.target.name === 'tanggal' && (!x.pulang.dataset.diubah || x.pulang.value < x.tanggal.value)) x.pulang.value = x.tanggal.value;
    if (e && e.target.name === 'pulang') x.pulang.dataset.diubah = 1;
    x.pulang.min = x.tanggal.value || TODAY;
    const n = x.tanggal.value && x.pulang.value >= x.tanggal.value ? daysBetween(x.tanggal.value, x.pulang.value) + 1 : 0;
    $('#cLama').textContent = n > 1 ? `${n} hari · mobil dipakai sampai tanggal pulang` : '';
    if (!(e && e.target.name === 'vehicleId')) mobilPilihan(f);
  },
  assign: f => { const t = (f.querySelector('[name=type]:checked') || {}).value; f.querySelectorAll('[data-t]').forEach(el => { el.hidden = !el.dataset.t.split(' ').includes(t); }); }
};

/* ===== csv ===== */
function exportCsv(k, ym) {
  if (IS_ARTIFACT) return toast(NO_FILE_MSG);
  const R = reportData(ym);
  let rows;
  if (k === 'dinas') rows = [['Departemen', 'Perjalanan', 'Hari dinas', 'CA dicairkan', 'Realisasi']].concat(R.dinas.map(x => [x.dept, x.n, x.hari, x.ca, x.real]));
  if (k === 'ca') rows = [['No', 'Karyawan', 'Tujuan', 'Pulang', 'CA', 'Hari sejak pulang']].concat(R.caOpen.map(({ t, umur }) => [t.no, user(t.userId).nama, t.tujuan, t.pulang, t.ca, umur]));
  if (k === 'mobil') rows = [['Kendaraan', 'Plat', 'Trip', 'Km', 'BBM', 'Tol & parkir']].concat(R.mobil.map(x => [x.v.nama, x.v.plat, x.n, x.km, x.bbm, x.tolpk]));
  if (k === 'ruang') rows = [['Ruangan', 'Booking', 'Jam terpakai', 'Utilisasi %']].concat(R.ruang.map(x => [x.r.nama, x.n, x.jam.toFixed(1), Math.round(x.util * 100)]));
  if (k === 'aset') rows = [['No', 'Pemohon', 'Barang', 'Kategori', 'Qty', 'Nilai', 'Status']].concat(S.aset.filter(a => a.no.includes('/' + ym.replace('-', '/') + '/')).map(a => [a.no, user(a.userId).nama, a.nama, a.kategori, a.qty, asetTotal(a), ST[a.status] ? ST[a.status][0] : a.status]));
  if (k === 'pend') rows = [['Jenis', 'No', 'Pemohon', 'Tahap', 'Menunggu (hari)']].concat(R.pend.map(x => [x.jenis, x.no, x.siapa, x.tahap, x.umur.toFixed(1)]));
  const csv = '﻿' + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = `laporan-${k}-${ym}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
  toast('File diunduh');
}

/* ===== events ===== */
document.addEventListener('click', e => {
  const wa = e.target.closest('a[data-wa]'); if (wa && wa.dataset.wa && !wa.classList.contains('sent')) { markSent(wa.dataset.wa, 'wa'); wa.classList.add('sent'); wa.insertAdjacentHTML('beforeend', ' ✓'); }
  const ml = e.target.closest('a[data-mail]'); if (ml && ml.dataset.mail && !ml.classList.contains('sent')) { markSent(ml.dataset.mail, 'mail'); ml.classList.add('sent'); ml.insertAdjacentHTML('beforeend', ' ✓'); }
  const a = e.target.closest('[data-act]');
  if (a) { e.preventDefault(); e.stopPropagation(); const af = apprFungsi(a); if (af) { toast(apprTeks(af)); return; } ACT[a.dataset.act] && ACT[a.dataset.act](a.dataset, a); return; }
  const n = e.target.closest('[data-nid]');
  if (n) { const x = S.notifs.find(y => y.id === n.dataset.nid); if (x) { x.read = true; save(); } }
  if (IS_ARTIFACT) { const an = e.target.closest('a[href^="#/"]'); if (an) { e.preventDefault(); go(an.getAttribute('href')); return; } }
  if (!e.target.closest('#npanel') && !e.target.closest('[data-act=bell]')) $('#npanel').classList.remove('open');
  const r = e.target.closest('[data-href]');
  if (r && !e.target.closest('a,button,input,select,textarea')) go(r.dataset.href);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closePanels(); }
  if (e.key === 'Enter' && e.target.matches('[data-href]')) go(e.target.dataset.href);
});
document.addEventListener('submit', e => {
  const f = e.target.closest('form[data-form]');
  if (!f) return;
  e.preventDefault();
  f.querySelectorAll('.wcbi[data-wkt]').forEach(i => { const v = wktBaca(f, i.dataset.wkt); if (v) f.elements[i.dataset.wkt].value = v; });   // jam yang diketik manual ikut tersimpan
  const af = apprFungsi(f); if (af) { toast(apprTeks(af)); return; }
  FORMS[f.dataset.form] && FORMS[f.dataset.form](new FormData(f), f);
});
document.addEventListener('input', e => {
  if (e.target.id === 'fq') { applyFilter(); return; }
  const f = e.target.closest('form[data-live]');
  if (['ca', 'caNom', 'caKet', 'malam', 'checkin'].includes(e.target.name)) e.target.dataset.touched = 1;
  if (f && LIVE[f.dataset.live]) LIVE[f.dataset.live](f, e);
});
document.addEventListener('change', e => {
  if (e.target.id === 'fst' || e.target.id === 'fdept') { applyFilter(); return; }
  if (e.target.id === 'perpage') { PER = +e.target.value || 20; try { localStorage.setItem('hcs-per', PER); } catch (x) {} applyFilter(); return; }
  if (e.target.matches('.csel-all')) document.querySelectorAll('.csel').forEach(x => { if (!x.closest('tr').hidden) x.checked = e.target.checked; });
  if (e.target.matches('.csel, .csel-all')) { const n = document.querySelectorAll('.csel:checked').length, b = $('#selbar'); if (b) { b.hidden = !n; $('#selN').textContent = n; } return; }
  if (e.target.id === 'persona') { S.persona = e.target.value; S.meId = null; S.loggedIn = true; save(); go('#/'); render(); toast(`Sekarang melihat sebagai ${PLABEL[S.persona]} · ${me().nama}`); return; }
  if (e.target.id === 'untuk') { const { parts, q } = parse(); if (e.target.value) q.untuk = e.target.value; else delete q.untuk; const qs = new URLSearchParams(q).toString(); go('#/' + parts.join('/') + (qs ? '?' + qs : '')); return; }
  if (e.target.dataset.nav === 'laporan') { go(`#/laporan?m=${e.target.value}`); return; }
  if (e.target.dataset.nav === 'kand') { go(`#/ta-kandidat?f=${e.target.dataset.f}${e.target.value ? '&fpk=' + e.target.value : ''}`); return; }
  const ac = e.target.dataset.actChange;
  if (ac && KARIR_CHANGE[ac]) { KARIR_CHANGE[ac](e.target.dataset, e.target); return; }
  if (ac === 'user-level') { user(e.target.dataset.id).level = e.target.value; save(); toast('Level diperbarui'); }
  if (ac === 'user-atasan') { const a = e.target.value ? user(e.target.value) : null; user(e.target.dataset.id).atasan = e.target.value || null; if (a && a.role === 'karyawan') { a.role = 'atasan'; save(); rerender(); toast(`Atasan diperbarui · ${a.nama} otomatis jadi peran Atasan`); return; } save(); toast('Atasan diperbarui'); }
  if (ac === 'user-role') { const u = user(e.target.dataset.id); if (u.role === 'superadmin' && e.target.value !== 'superadmin' && S.users.filter(x => x.role === 'superadmin').length === 1) { e.target.value = 'superadmin'; toast('Minimal harus ada satu Super Admin'); return; } u.role = e.target.value; save(); toast(`${u.nama} sekarang ${ROLES[u.role]}`); }
  const f = e.target.closest('form[data-live]');
  if (f && LIVE[f.dataset.live] && (e.target.type === 'radio' || e.target.type === 'checkbox' || e.target.tagName === 'SELECT' || e.target.type === 'date')) LIVE[f.dataset.live](f, e);
});
window.addEventListener('hashchange', render);
const TIP = document.getElementById('tip');
function showTip(el, x, y) { TIP.textContent = el.dataset.tip; TIP.classList.add('on'); const w = TIP.offsetWidth, h = TIP.offsetHeight; TIP.style.left = Math.min(window.innerWidth - w - 8, Math.max(8, x - w / 2)) + 'px'; TIP.style.top = (y - h - 12 < 4 ? y + 18 : y - h - 12) + 'px'; }
document.addEventListener('mousemove', e => { const el = e.target.closest('[data-tip]'); if (el) showTip(el, e.clientX, e.clientY); else TIP.classList.remove('on'); });
document.addEventListener('focusin', e => { const el = e.target.closest('[data-tip]'); if (el) { const r = el.getBoundingClientRect(); showTip(el, r.left + r.width / 2, r.top); } });
document.addEventListener('focusout', () => TIP.classList.remove('on'));
document.addEventListener('scroll', () => TIP.classList.remove('on'), true);
// refresh time-dependent states (check-in, now line) every minute
setInterval(() => { const p = parse().parts[0]; if (!$('#modal').classList.contains('open') && !document.querySelector('#view form') && ['beranda', 'ruang', undefined].includes(p)) rerender(); }, 60000);

/* ---------- tampilan lebih hidup: ikon berwarna di poin angka, angka menghitung naik, kartu muncul bergantian ---------- */
var HIDUP_TERAKHIR = '';
function hidupkan(kunci) {
  const HIDUP_IKON = [[/dinas|perjalanan/i, 'bag'], [/\bca\b|biaya|budget|anggaran|rp/i, 'chart'], [/ruang|rapat|meeting/i, 'door'], [/mobil|driver|armada/i, 'car'],
  [/konsumsi|katering/i, 'cup'], [/aset/i, 'box'], [/posisi|kandidat|hire|rekrut|karyawan|peserta|pic/i, 'users'], [/training|pelatihan|kepuasan|onboarding|orientasi/i, 'grad'],
  [/kontrak|probation|percobaan/i, 'flag'], [/terlambat|tenggat/i, 'bell'], [/selesai|tepat|disetujui/i, 'check'], [/360|penilaian|asesmen|skor|nilai/i, 'target'], [/kartu|tugas/i, 'kanban']];
  const HIDUP_WARNA = ['teal', 'blue', 'amber', 'berry'];
  const baru = kunci !== HIDUP_TERAKHIR; HIDUP_TERAKHIR = kunci;
  const gerak = baru && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('#view .tile').forEach((t, i) => {
    if (!t.querySelector('.tic')) {
      const lbl = t.querySelector('.tl')?.textContent || '', m = HIDUP_IKON.find(([r]) => r.test(lbl));
      t.insertAdjacentHTML('afterbegin', `<span class="tic ${HIDUP_WARNA[i % 4]}" aria-hidden="true">${ic(m ? m[1] : 'chart')}</span>`);
    }
    if (gerak) { const v = t.querySelector('.tv'); if (v) hitungNaik(v); }
  });
  if (gerak) [...document.querySelectorAll('#view .tile, #view .card, #view .pmcol, #view .modcard')].slice(0, 14).forEach((el, i) => {
    el.classList.remove('muncul'); void el.offsetWidth; el.style.animationDelay = `${i * 45}ms`; el.classList.add('muncul');
  });
}
function hitungNaik(el) {
  const tn = [...el.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.textContent)) || (el.childNodes.length === 1 && el.firstChild.nodeType === 3 ? el.firstChild : null);
  if (!tn) return;
  const asli = tn.textContent, m = asli.match(/(\d{1,3}(?:\.\d{3})+|\d+)(,\d+)?/); if (!m) return;
  const bulat = +m[1].replace(/\./g, ''), des = m[2] ? m[2].slice(1).length : 0, nilai = bulat + (des ? +('0.' + m[2].slice(1)) : 0);
  if (!nilai) return;
  const fmt = x => x.toLocaleString('id-ID', { minimumFractionDigits: des, maximumFractionDigits: des, useGrouping: m[1].includes('.') });
  const t0 = performance.now(), dur = 750, depan = asli.slice(0, m.index), belakang = asli.slice(m.index + m[0].length);
  const step = now => { if (!tn.isConnected) return; const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    tn.textContent = k < 1 ? depan + fmt(nilai * e) + belakang : asli; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
$('#persona').innerHTML = Object.keys(PERSONA).map(k => `<option value="${k}">${PLABEL[k]} · ${user(PERSONA[k]).nama}</option>`).join('');
document.querySelectorAll('.lw-slot').forEach(el => { el.innerHTML = LOGO(); });
render();
