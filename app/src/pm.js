/* ======================= PERFORMANCE MANAGEMENT · KANBAN (trial tim HC) ======================= */
const PM_WARNA = [['teal', 'Hijau'], ['blue', 'Biru'], ['amber', 'Kuning'], ['red', 'Merah'], ['berry', 'Ungu'], ['gray', 'Abu']];
const PM_PRIO = { tinggi: ['Tinggi', 'red'], sedang: ['Sedang', 'amber'], rendah: ['Rendah', 'gray'] };
const PM_KOLOM0 = ['Belum mulai', 'Dikerjakan', 'Review atasan', 'Selesai'];
const pmTim = () => S.users.filter(u => ['admin', 'superadmin'].includes(u.role) && u.akun !== 'nonaktif');
const PMB = id => (S.pmBoards || []).find(b => b.id === id);
const PMK = id => (S.pmCards || []).find(k => k.id === id);
const pmCardsOf = (b, kol) => S.pmCards.filter(k => k.boardId === b.id && k.kolom === kol).sort((a, c) => (a.urut ?? 0) - (c.urut ?? 0));
const pmBoardNow = q => PMB(q.b) || S.pmBoards[0];
const pmUrl = (b, k) => `#/pm?b=${b.id}${k ? '&k=' + k : ''}`;
const pmSelesai = (b, k) => k.kolom === b.kolom[b.kolom.length - 1].id;
function pmTenggat(t, done) {
  if (!t) return '';
  const n = daysBetween(TODAY, t), cls = done ? 'gray' : n < 0 ? 'red' : n <= 2 ? 'amber' : 'gray';
  const l = n === 0 ? 'Hari ini' : n === 1 ? 'Besok' : n === -1 ? 'Kemarin' : `${dt(t).getDate()} ${BLN[dt(t).getMonth()]}`;
  return `<span class="pmd ${cls}" title="Tenggat ${fd(t)}${!done && n < 0 ? ' · terlambat' : ''}">${ic('cal')}${l}</span>`;
}
const pmAv = ids => `<span class="pmav">${ids.slice(0, 3).map(id => `<span class="av" title="${esc(user(id).nama)}">${initials(user(id).nama)}</span>`).join('')}${ids.length > 3 ? `<span class="av">+${ids.length - 3}</span>` : ''}</span>`;
const pmLbl = (b, id) => b.labels.find(l => l.id === id);

function pmSeed(now, D) {
  const b = { id: 'pb1', nama: 'Tim HCGA', kolom: PM_KOLOM0.map((n, i) => ({ id: 'kl' + (i + 1), nama: n })),
    labels: [{ id: 'lb1', nama: 'Rekrutmen', warna: 'teal' }, { id: 'lb2', nama: 'GA', warna: 'blue' }, { id: 'lb3', nama: 'Training', warna: 'berry' }, { id: 'lb4', nama: 'Admin', warna: 'gray' }, { id: 'lb5', nama: 'Mendesak', warna: 'red' }],
    dibuat: { by: 'u3', at: now - 20 * D } };
  const d = n => addDays(TODAY, n);
  let i = 0;
  const k = (kolom, judul, o) => Object.assign({ id: 'pk' + (++i), boardId: 'pb1', kolom, urut: i, judul, desk: '', pic: [], tenggat: null, prio: 'sedang', labels: [], cek: [], komen: [], link: [], dibuat: { by: 'u3', at: now - (14 - i) * D }, log: [] }, o);
  const c = (t, done) => ({ id: uid(), t, done: !!done });
  const cards = [
    k('kl1', 'Rekap absensi & lembur November', { pic: ['u15'], tenggat: d(3), labels: ['lb4'], cek: [c('Tarik data mesin absensi'), c('Cocokkan dengan pengajuan lembur'), c('Kirim ke Finance')] }),
    k('kl1', 'Perpanjang KIR mobil operasional D 1234 ABC', { pic: ['u15'], tenggat: d(9), labels: ['lb2'], prio: 'rendah' }),
    k('kl1', 'Susun materi onboarding batch Januari', { pic: ['u3'], tenggat: d(20), labels: ['lb3'], desk: 'Update slide budaya kerja & SOP terbaru, sertakan video profil perusahaan.' }),
    k('kl2', 'Rekrutmen Video Editor (FPK/2026/11/004)', { pic: ['u15', 'u3'], tenggat: d(5), prio: 'tinggi', labels: ['lb1'],
      desk: 'Target bergabung awal Januari. Offering sudah dikirim ke 1 kandidat.',
      cek: [c('Screening CV', 1), c('Interview HR', 1), c('Tes skill', 1), c('Interview user', 1), c('Offering & tanda tangan')],
      link: [{ id: uid(), nama: 'Tracker kandidat (Sheets)', url: 'https://docs.google.com/spreadsheets/' }],
      komen: [{ id: uid(), by: 'u3', at: now - 1 * D, t: 'Tolong follow up Galih soal offering paling lambat Jumat ya.' }, { id: uid(), by: 'u15', at: now - 0.5 * D, t: 'Siap Bu, sudah saya kirim ulang via WA tadi pagi.' }] }),
    k('kl2', 'Vendor konsumsi rapat Q1 2027', { pic: ['u15'], tenggat: d(-1), labels: ['lb2', 'lb5'], prio: 'tinggi', cek: [c('Minta 3 penawaran', 1), c('Bandingkan harga & menu'), c('Ajukan ke Manager')] }),
    k('kl3', 'Laporan training behavior evaluation Q4', { pic: ['u15'], tenggat: d(2), labels: ['lb3'], cek: [c('Kumpulkan form 360°', 1), c('Rekap nilai', 1), c('Narasi rekomendasi', 1)],
      komen: [{ id: uid(), by: 'u15', at: now - 2 * 3600e3, t: 'Draft sudah di folder Drive, mohon direview Bu.' }], link: [{ id: uid(), nama: 'Draft laporan 360° Q4', url: 'https://docs.google.com/document/' }] }),
    k('kl4', 'Update SOP perjalanan dinas 2027', { pic: ['u3'], tenggat: d(-4), labels: ['lb2'], selesaiAt: now - 3 * D, cek: [c('Revisi tarif uang harian', 1), c('Approval Direktur', 1)] }),
    k('kl4', 'Kontrak 3 karyawan Desember', { pic: ['u15'], tenggat: d(-2), labels: ['lb4'], selesaiAt: now - 1 * D }),
  ];
  return { pmBoards: [b], pmCards: cards };
}

/* ---------- tampilan board ---------- */
function vPm(q) {
  if (!S.pmBoards.length) return `<div class="page-head"><div><div class="eyebrow">Performance Management</div><h1>Kanban board</h1></div></div>${card('Belum ada board', `<div class="card-b"><p class="muted" style="margin:0 0 12px">Buat board pertama untuk mencatat pekerjaan tim.</p><button class="btn primary" data-act="pm-board-new">${ic('plus')} Buat board</button></div>`)}`;
  const b = pmBoardNow(q), k = q.k && PMK(q.k), mine = me().id;
  const all = S.pmCards.filter(x => x.boardId === b.id), telat = all.filter(x => !pmSelesai(b, x) && x.tenggat && x.tenggat < TODAY).length;
  const col = kl => { const cs = pmCardsOf(b, kl.id), last = kl.id === b.kolom[b.kolom.length - 1].id;
    return `<section class="pmcol" data-kol="${kl.id}"><div class="pmch"><b>${esc(kl.nama)}</b><span class="pmn" data-n>${cs.length}</span></div>
      <div class="pmlist" data-kol="${kl.id}">${cs.map(x => pmCard(b, x, last)).join('')}</div>
      <form class="pmadd" data-form="pm-quick" data-b="${b.id}" data-kol="${kl.id}"><input type="text" name="judul" placeholder="+ Tambah kartu" aria-label="Tambah kartu di ${esc(kl.nama)}" autocomplete="off"></form></section>`; };
  return `<div class="page-head"><div><div class="eyebrow">Performance Management</div><h1>Kanban board</h1><p class="muted">Pekerjaan tim, dari belum mulai sampai selesai. Trial untuk tim HC.</p></div>
    <div class="btns">${S.pmBoards.length > 1 ? `<select class="pmbsel" data-pm-board aria-label="Pilih board">${opts(S.pmBoards.map(x => [x.id, x.nama]), b.id)}</select>` : ''}<button class="btn" data-act="pm-board-set" data-b="${b.id}">${ic('sliders')} Atur board</button><button class="btn primary" data-act="pm-new" data-b="${b.id}">${ic('plus')} Kartu baru</button></div></div>
  <div class="pmf">
    <input id="pmq" type="search" placeholder="Cari kartu" aria-label="Cari kartu" style="max-width:220px" value="${esc(PMF.q)}">
    <select id="pmpic" aria-label="Filter PIC"><option value="">Semua PIC</option>${opts(pmTim().map(u => [u.id, u.id === mine ? `${u.nama} (saya)` : u.nama]), PMF.p)}</select>
    <select id="pmlbl" aria-label="Filter label"><option value="">Semua label</option>${opts(b.labels.map(l => [l.id, l.nama]), PMF.l)}</select>
    <span class="muted pmsum">${S.pmBoards.length === 1 ? `<b>${esc(b.nama)}</b> · ` : ''}${all.length} kartu${telat ? ` · <span style="color:var(--red)">${telat} terlambat</span>` : ''}</span>
  </div>
  <div class="pmb">${b.kolom.map(col).join('')}</div>
  ${k && k.boardId === b.id ? pmPanel(b, k) : ''}`;
}
function pmCard(b, k, last) {
  const done = k.cek.filter(c => c.done).length, s = [k.judul, k.desk, ...k.pic.map(id => user(id).nama), ...k.labels.map(id => pmLbl(b, id)?.nama)].join(' ').toLowerCase();
  const lbls = k.labels.map(id => pmLbl(b, id)).filter(Boolean);
  return `<a class="pmk${last ? ' done' : ''}${PARSE_K() === k.id ? ' on' : ''}" href="${pmUrl(b, k.id)}" draggable="true" data-id="${k.id}" data-s="${esc(s)}" data-pic="${k.pic.join(' ')}" data-lbl="${k.labels.join(' ')}">
    ${lbls.length ? `<span class="pmls">${lbls.map(l => `<span class="pml ${l.warna}">${esc(l.nama)}</span>`).join('')}</span>` : ''}
    <span class="pmt">${k.prio === 'tinggi' && !last ? `<span class="pmp" title="Prioritas tinggi">!</span>` : ''}${esc(k.judul)}</span>
    <span class="pmm">${pmTenggat(k.tenggat, last)}${k.cek.length ? `<span class="pmd ${done === k.cek.length ? 'teal' : 'gray'}" title="Checklist">${ic('check')}${done}/${k.cek.length}</span>` : ''}${k.komen.length ? `<span class="pmd gray" title="Komentar">${ic('chat')}${k.komen.length}</span>` : ''}${k.link.length ? `<span class="pmd gray" title="Lampiran">${ic('file')}${k.link.length}</span>` : ''}${k.pic.length ? pmAv(k.pic) : ''}</span></a>`;
}
const PARSE_K = () => (typeof parse === 'function' ? parse().q.k : '');
let PMF = { q: '', p: '', l: '' };
const pmCocok = el => (!PMF.q || el.dataset.s.includes(PMF.q)) && (!PMF.p || el.dataset.pic.split(' ').includes(PMF.p)) && (!PMF.l || el.dataset.lbl.split(' ').includes(PMF.l));

/* ---------- panel detail kartu ---------- */
function pmPanel(b, k) {
  const done = k.cek.filter(c => c.done).length, pct = k.cek.length ? Math.round(done / k.cek.length * 100) : 0, by = user(k.dibuat?.by);
  const bebas = pmTim().filter(u => !k.pic.includes(u.id));
  return `<div class="pmbg" data-act="pm-close" data-b="${b.id}"></div>
  <aside class="pmpan" role="dialog" aria-label="Detail kartu">
    <div class="pmph"><select data-pmf="kolom" data-id="${k.id}" aria-label="Kolom">${opts(b.kolom.map(x => [x.id, x.nama]), k.kolom)}</select><span class="sp"></span>
      <button class="ibtn" data-act="pm-del" data-id="${k.id}" title="Hapus kartu" aria-label="Hapus kartu">${PM_TRASH}</button>
      <button class="ibtn" data-act="pm-close" data-b="${b.id}" aria-label="Tutup">${ic('x')}</button></div>
    <div class="pmpb">
      <textarea class="pmjudul" data-pmf="judul" data-id="${k.id}" rows="2" aria-label="Judul kartu">${esc(k.judul)}</textarea>
      <div class="pmgrid">
        <span class="pmk-l">PIC</span><div class="pmchips">${k.pic.map(id => `<span class="pmchip"><span class="av">${initials(user(id).nama)}</span>${esc(user(id).nama.split(' ')[0])}<button data-act="pm-pic-x" data-id="${k.id}" data-u="${id}" aria-label="Lepas ${esc(user(id).nama)}">${ic('x')}</button></span>`).join('')}${bebas.length ? `<select class="pmplus" data-pmf="pic" data-id="${k.id}" aria-label="Tambah PIC"><option value="">+ PIC</option>${opts(bebas.map(u => [u.id, u.nama]))}</select>` : ''}</div>
        <span class="pmk-l">Tenggat</span><div><input type="date" data-pmf="tenggat" data-id="${k.id}" value="${k.tenggat || ''}" aria-label="Tenggat"> ${k.tenggat && !pmSelesai(b, k) && k.tenggat < TODAY ? '<span class="pill red">Terlambat</span>' : ''}</div>
        <span class="pmk-l">Prioritas</span><div class="pmseg">${Object.entries(PM_PRIO).map(([v, [l, c]]) => `<button class="${k.prio === v ? 'on ' + c : ''}" data-act="pm-prio" data-id="${k.id}" data-v="${v}">${l}</button>`).join('')}</div>
        <span class="pmk-l">Label</span><div class="pmchips">${b.labels.map(l => `<button class="pml ${l.warna}${k.labels.includes(l.id) ? ' on' : ' off'}" data-act="pm-lbl" data-id="${k.id}" data-l="${l.id}" aria-pressed="${k.labels.includes(l.id)}">${esc(l.nama)}</button>`).join('')}</div>
      </div>
      <h4>Deskripsi</h4>
      <textarea data-pmf="desk" data-id="${k.id}" rows="3" placeholder="Tambahkan detail pekerjaan">${esc(k.desk)}</textarea>
      <h4>Checklist ${k.cek.length ? `<span class="muted">${done}/${k.cek.length}</span>` : ''}</h4>
      ${k.cek.length ? `<div class="pmbar"><i style="width:${pct}%"></i></div>` : ''}
      <div class="pmcek">${k.cek.map(c => `<div class="pmci${c.done ? ' ok' : ''}"><button class="pmbox" data-act="pm-cek" data-id="${k.id}" data-c="${c.id}" role="checkbox" aria-checked="${c.done}" aria-label="${esc(c.t)}">${c.done ? ic('check') : ''}</button><span>${esc(c.t)}</span><button class="pmx" data-act="pm-cek-x" data-id="${k.id}" data-c="${c.id}" aria-label="Hapus item">${ic('x')}</button></div>`).join('')}</div>
      <form class="pmrow" data-form="pm-cek" data-id="${k.id}"><input type="text" name="t" placeholder="Tambah item checklist" autocomplete="off"><button class="btn sm">Tambah</button></form>
      <h4>Lampiran</h4>
      ${k.link.map(l => `<div class="pmlink">${ic('file')}<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.nama)}</a><button class="pmx" data-act="pm-link-x" data-id="${k.id}" data-l="${l.id}" aria-label="Hapus lampiran">${ic('x')}</button></div>`).join('')}
      <form class="pmrow" data-form="pm-link" data-id="${k.id}"><input name="url" type="url" placeholder="Tempel link Drive / dokumen" required><input type="text" name="nama" placeholder="Nama (opsional)" style="max-width:150px"><button class="btn sm">Tambah</button></form>
      <h4>Komentar</h4>
      <div class="pmkom">${k.komen.map(c => `<div class="pmkc"><span class="av">${initials(user(c.by).nama)}</span><div><b>${esc(user(c.by).nama)}</b> <span class="muted">${fdt(c.at)}</span><p>${esc(c.t).replace(/\n/g, '<br>')}</p></div></div>`).join('') || '<p class="muted" style="margin:0">Belum ada komentar.</p>'}</div>
      <form data-form="pm-komen" data-id="${k.id}" class="pmkf"><textarea name="t" rows="2" placeholder="Tulis komentar" required></textarea><button class="btn sm primary">Kirim</button></form>
      <p class="muted pmfoot">Dibuat ${esc(by.nama)} · ${fdt(k.dibuat?.at || Date.now())}${k.selesaiAt ? ` · selesai ${fdt(k.selesaiAt)}` : ''}</p>
    </div>
  </aside>`;
}
const PM_TRASH = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';

/* ---------- ubah data ---------- */
function pmPindah(k, kol, idx) {
  const b = PMB(k.boardId), dari = k.kolom;
  const list = pmCardsOf(b, kol).filter(x => x !== k);
  list.splice(idx == null ? list.length : Math.min(idx, list.length), 0, k);
  list.forEach((x, i) => { x.urut = i; });
  if (dari !== kol) {
    k.kolom = kol; addLog(k, `Memindahkan ke ${b.kolom.find(x => x.id === kol).nama}`);
    if (pmSelesai(b, k)) k.selesaiAt = Date.now(); else delete k.selesaiAt;
  }
}
function pmBaru(b, kol, judul, extra) {
  const k = Object.assign({ id: 'pk' + uid(), boardId: b.id, kolom: kol, urut: 1e6, judul, desk: '', pic: [me().id], tenggat: null, prio: 'sedang', labels: [], cek: [], komen: [], link: [], dibuat: { by: me().id, at: Date.now() }, log: [] }, extra);
  S.pmCards.push(k); pmPindah(k, kol); addLog(k, 'Membuat kartu');
  return k;
}
const pmNotif = (k, text, kecuali) => k.pic.filter(id => id !== kecuali && id !== me().id).forEach(id => notify(id, text, pmUrl(PMB(k.boardId), k.id)));

const PM_ACT = {
  'pm-close': d => go(pmUrl(PMB(d.b))),
  'pm-new': d => { const b = PMB(d.b);
    modal('Kartu baru', `<div class="form"><div class="f full"><label>Judul pekerjaan</label><input type="text" name="judul" required autofocus placeholder="Contoh: Rekap absensi Desember"></div>
      <div class="f"><label>Kolom</label><select name="kolom">${opts(b.kolom.map(x => [x.id, x.nama]))}</select></div>
      <div class="f"><label>Tenggat</label><input type="date" name="tenggat"></div>
      <div class="f"><label>PIC</label><select name="pic">${opts(pmTim().map(u => [u.id, u.nama]), me().id)}</select></div>
      <div class="f"><label>Prioritas</label><select name="prio">${opts(Object.entries(PM_PRIO).map(([v, [l]]) => [v, l]), 'sedang')}</select></div>
      <div class="f full"><label>Deskripsi</label><textarea name="desk" rows="3" placeholder="Opsional"></textarea></div></div>`, 'Buat kartu', fd => {
      const j = fd.get('judul').trim(); if (!j) { toast('Isi judul pekerjaan'); return false; }
      const k = pmBaru(b, fd.get('kolom'), j, { tenggat: fd.get('tenggat') || null, pic: [fd.get('pic')], prio: fd.get('prio'), desk: fd.get('desk').trim() });
      pmNotif(k, `${me().nama} menugaskan Anda: "${j}"`);
      save(); go(pmUrl(b, k.id)); }); },
  'pm-prio': d => { const k = PMK(d.id); k.prio = d.v; addLog(k, `Prioritas ${PM_PRIO[d.v][0].toLowerCase()}`); rerender(); },
  'pm-lbl': d => { const k = PMK(d.id); k.labels = k.labels.includes(d.l) ? k.labels.filter(x => x !== d.l) : [...k.labels, d.l]; rerender(); },
  'pm-pic-x': d => { const k = PMK(d.id); k.pic = k.pic.filter(x => x !== d.u); addLog(k, `Melepas PIC ${user(d.u).nama}`); rerender(); },
  'pm-cek': d => { const k = PMK(d.id), c = k.cek.find(x => x.id === d.c); c.done = !c.done; rerender(); },
  'pm-cek-x': d => { const k = PMK(d.id); k.cek = k.cek.filter(x => x.id !== d.c); rerender(); },
  'pm-link-x': d => { const k = PMK(d.id); k.link = k.link.filter(x => x.id !== d.l); rerender(); },
  'pm-del': d => { const k = PMK(d.id), b = PMB(k.boardId);
    modal('Hapus kartu?', `<p style="margin:0">Kartu <b>${esc(k.judul)}</b> beserta checklist, komentar, dan lampirannya dihapus permanen.</p>`, 'Hapus', () => {
      hapusData('pmCards', k.id).then(() => { save(); go(pmUrl(b)); toast('Kartu dihapus'); }).catch(e => toast(e.message)); }, true); },
  'pm-board-new': () => modal('Board baru', `<div class="form"><div class="f full"><label>Nama board</label><input type="text" name="nama" required autofocus placeholder="Contoh: Rekrutmen Q1"></div><p class="muted" style="margin:0">Kolom awal: ${PM_KOLOM0.join(' · ')}. Bisa diubah lewat Atur board.</p></div>`, 'Buat board', fd => {
    const n = fd.get('nama').trim(); if (!n) return false;
    const b = { id: 'pb' + uid(), nama: n, kolom: PM_KOLOM0.map(x => ({ id: 'kl' + uid(), nama: x })), labels: [], dibuat: { by: me().id, at: Date.now() } };
    S.pmBoards.push(b); save(); go(pmUrl(b)); }),
  'pm-board-set': d => { const b = PMB(d.b);
    const kRow = (x, i) => `<div class="pmsr"><input type="text" name="kn_${x.id}" value="${esc(x.nama)}" aria-label="Nama kolom ${i + 1}">${b.kolom.length > 1 ? `<label class="chk"><input type="checkbox" name="kx_${x.id}"> Hapus</label>` : ''}</div>`;
    const lRow = l => `<div class="pmsr"><input type="text" name="ln_${l.id}" value="${esc(l.nama)}" aria-label="Nama label"><select name="lw_${l.id}" aria-label="Warna">${opts(PM_WARNA, l.warna)}</select><label class="chk"><input type="checkbox" name="lx_${l.id}"> Hapus</label></div>`;
    modal('Atur board', `<div class="form"><div class="f full"><label>Nama board</label><input type="text" name="nama" value="${esc(b.nama)}" required></div>
      <div class="f full"><label>Kolom (urut kiri ke kanan)</label>${b.kolom.map(kRow).join('')}<input type="text" name="kbaru" placeholder="+ Kolom baru"><span class="hint">Kolom paling kanan dianggap selesai; kolom baru ditaruh sebelumnya. Kartu di kolom yang dihapus pindah ke kolom pertama.</span></div>
      <div class="f full"><label>Label</label>${b.labels.map(lRow).join('')}<div class="pmsr"><input type="text" name="lbaru" placeholder="+ Label baru"><select name="lbaruw" aria-label="Warna label baru">${opts(PM_WARNA, 'teal')}</select></div></div>
      <div class="f full"><button type="button" class="btn sm" data-act="pm-board-new">${ic('plus')} Buat board lain</button></div></div>`, 'Simpan', fd => {
      b.nama = fd.get('nama').trim() || b.nama;
      b.kolom.forEach(x => { x.nama = (fd.get('kn_' + x.id) || '').trim() || x.nama; });
      let hapus = b.kolom.filter(x => fd.get('kx_' + x.id));
      if (hapus.length === b.kolom.length) hapus = hapus.slice(1);
      b.kolom = b.kolom.filter(x => !hapus.includes(x));
      const kb = (fd.get('kbaru') || '').trim(); if (kb) b.kolom.splice(Math.max(0, b.kolom.length - 1), 0, { id: 'kl' + uid(), nama: kb });   // sebelum kolom selesai
      hapus.forEach(x => S.pmCards.filter(k => k.boardId === b.id && k.kolom === x.id).forEach(k => pmPindah(k, b.kolom[0].id)));
      b.labels.forEach(l => { l.nama = (fd.get('ln_' + l.id) || '').trim() || l.nama; l.warna = fd.get('lw_' + l.id) || l.warna; });
      const lx = b.labels.filter(l => fd.get('lx_' + l.id)).map(l => l.id);
      b.labels = b.labels.filter(l => !lx.includes(l.id));
      if (lx.length) S.pmCards.forEach(k => { if (k.boardId === b.id && k.labels.some(id => lx.includes(id))) k.labels = k.labels.filter(id => !lx.includes(id)); });
      const lb = (fd.get('lbaru') || '').trim(); if (lb) b.labels.push({ id: 'lb' + uid(), nama: lb, warna: fd.get('lbaruw') });
      closeModal(); rerender(); toast('Board disimpan'); return false; }); },
};
const PM_FORMS = {
  'pm-quick': (fd, f) => { const j = fd.get('judul').trim(); if (!j) return; const b = PMB(f.dataset.b); pmBaru(b, f.dataset.kol, j); rerender(); const n = document.querySelector(`.pmadd[data-kol="${f.dataset.kol}"] input`); n && n.focus(); },
  'pm-cek': (fd, f) => { const t = fd.get('t').trim(); if (!t) return; PMK(f.dataset.id).cek.push({ id: uid(), t, done: false }); rerender(); const n = document.querySelector('form[data-form="pm-cek"] input'); n && n.focus(); },
  'pm-link': (fd, f) => { const url = fd.get('url').trim(); if (!/^https?:\/\//i.test(url)) { toast('Link harus diawali https://'); return; }
    const k = PMK(f.dataset.id), nama = fd.get('nama').trim() || url.replace(/^https?:\/\/(www\.)?/, '').slice(0, 48); k.link.push({ id: uid(), nama, url }); addLog(k, 'Menambah lampiran', nama); rerender(); },
  'pm-komen': (fd, f) => { const t = fd.get('t').trim(); if (!t) return; const k = PMK(f.dataset.id); k.komen.push({ id: uid(), by: me().id, at: Date.now(), t }); pmNotif(k, `${me().nama} berkomentar di "${k.judul}"`); rerender(); },
};

/* ---------- ubah field langsung (tanpa tombol simpan) ---------- */
document.addEventListener('change', e => {
  const el = e.target;
  if (el.matches('[data-pm-board]')) { go(pmUrl(PMB(el.value))); return; }
  if (!el.dataset.pmf) return;
  const k = PMK(el.dataset.id); if (!k) return;
  const f = el.dataset.pmf, v = el.value;
  if (f === 'kolom') pmPindah(k, v);
  else if (f === 'pic') { if (!v) return; k.pic.push(v); addLog(k, `Menambah PIC ${user(v).nama}`); pmNotif(k, `${me().nama} menugaskan Anda: "${k.judul}"`, null); }
  else if (f === 'judul') { if (!v.trim()) { el.value = k.judul; return; } k.judul = v.trim(); }
  else if (f === 'tenggat') { k.tenggat = v || null; addLog(k, v ? `Tenggat ${fd(v)}` : 'Menghapus tenggat'); }
  else if (f === 'desk') k.desk = v.trim();
  rerender();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('.pmpan') && !$('#modal').classList.contains('open')) { const b = PMB(PMK(parse().q.k)?.boardId); b && go(pmUrl(b)); } });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && e.target.matches('.pmjudul')) { e.preventDefault(); e.target.blur(); } });

/* ---------- filter ---------- */
function pmFilter() {
  if (!$('#pmq')) return;
  PMF = { q: $('#pmq').value.toLowerCase().trim(), p: $('#pmpic').value, l: $('#pmlbl').value };
  document.querySelectorAll('.pmcol').forEach(c => { let n = 0;
    c.querySelectorAll('.pmk').forEach(k => { const ok = pmCocok(k); k.hidden = !ok; n += ok; });
    c.querySelector('[data-n]').textContent = n; });
}
document.addEventListener('input', e => { if (e.target.id === 'pmq') pmFilter(); });
document.addEventListener('change', e => { if (e.target.id === 'pmpic' || e.target.id === 'pmlbl') pmFilter(); });

/* ---------- drag & drop ---------- */
let PM_DRAG = null;
document.addEventListener('dragstart', e => { const k = e.target.closest?.('.pmk'); if (!k) return; PM_DRAG = k.dataset.id; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', PM_DRAG); setTimeout(() => k.classList.add('drag'), 0); });
document.addEventListener('dragend', () => { PM_DRAG = null; document.querySelectorAll('.pmk.drag').forEach(x => x.classList.remove('drag')); document.querySelectorAll('.pmgap').forEach(x => x.remove()); document.querySelectorAll('.pmlist.over').forEach(x => x.classList.remove('over')); });
function pmIdx(list, y) { const ks = [...list.querySelectorAll('.pmk:not(.drag):not([hidden])')]; const i = ks.findIndex(k => { const r = k.getBoundingClientRect(); return y < r.top + r.height / 2; }); return [i < 0 ? ks.length : i, ks]; }
document.addEventListener('dragover', e => {
  const list = PM_DRAG && e.target.closest?.('.pmcol')?.querySelector('.pmlist'); if (!list) return;
  e.preventDefault(); e.dataTransfer.dropEffect = 'move';
  document.querySelectorAll('.pmlist.over').forEach(x => x !== list && x.classList.remove('over')); list.classList.add('over');
  const [i, ks] = pmIdx(list, e.clientY); let g = document.querySelector('.pmgap'); if (!g) { g = document.createElement('div'); g.className = 'pmgap'; }
  if (ks[i]) list.insertBefore(g, ks[i]); else list.appendChild(g);
});
document.addEventListener('drop', e => {
  const list = PM_DRAG && e.target.closest?.('.pmcol')?.querySelector('.pmlist'); if (!list) return;
  e.preventDefault();
  const k = PMK(PM_DRAG); const all = [...list.querySelectorAll('.pmk:not(.drag), .pmgap')]; const idx = all.findIndex(x => x.classList.contains('pmgap'));
  const vis = all.slice(0, idx < 0 ? all.length : idx).filter(x => x.classList.contains('pmk')).map(x => x.dataset.id);
  // posisi di antara semua kartu kolom (termasuk yang tersembunyi filter): sesudah kartu terlihat terakhir di atas celah
  const order = pmCardsOf(PMB(k.boardId), list.dataset.kol).filter(x => x !== k).map(x => x.id);
  const pos = vis.length ? order.indexOf(vis[vis.length - 1]) + 1 : 0;
  PM_DRAG = null; pmPindah(k, list.dataset.kol, pos); rerender(); pmFilter();
});
