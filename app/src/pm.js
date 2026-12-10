/* ======================= PERFORMANCE MANAGEMENT · KANBAN (trial tim HC) ======================= */
const PM_WARNA = [['teal', 'Hijau'], ['blue', 'Biru'], ['amber', 'Kuning'], ['red', 'Merah'], ['berry', 'Ungu'], ['gray', 'Abu']];
const PM_PRIO = { tinggi: ['Tinggi', 'red'], sedang: ['Sedang', 'amber'], rendah: ['Rendah', 'gray'] };
const PM_KOLOM0 = ['Belum mulai', 'Dikerjakan', 'Review atasan', 'Selesai'];
const PM_IKON = ['kanban', 'users', 'target', 'flag', 'file', 'chart', 'grad', 'bag', 'cal', 'check', 'box', 'cup', 'car', 'door', 'mail', 'bell'];
const PM_TIPE = { teks: 'Teks', angka: 'Angka', rupiah: 'Rupiah', tanggal: 'Tanggal', pilihan: 'Pilihan' };
const pmTim = () => S.users.filter(u => ['admin', 'superadmin'].includes(u.role) && u.akun !== 'nonaktif');
const pmAnggota = b => (b.anggota && b.anggota.length ? pmTim().filter(u => b.anggota.includes(u.id)) : pmTim());
const pmIkon = b => `<span class="pmico ${b.warna || 'teal'}">${ic(b.ikon || 'kanban')}</span>`;
const pmNilai = (f, v) => v == null || v === '' ? '' : f.tipe === 'rupiah' ? rp(+v) : f.tipe === 'tanggal' ? fd(v) : f.tipe === 'angka' ? (+v).toLocaleString('id-ID') : String(v);
let PM_LAST = (() => { try { return localStorage.getItem('hcs-pm-b') || ''; } catch (e) { return ''; } })();
const PMB = id => (S.pmBoards || []).find(b => b.id === id);
const PMK = id => (S.pmCards || []).find(k => k.id === id);
const pmCardsOf = (b, kol) => S.pmCards.filter(k => k.boardId === b.id && k.kolom === kol).sort((a, c) => (a.urut ?? 0) - (c.urut ?? 0));
const pmBoardNow = q => PMB(q.b) || PMB(PM_LAST) || S.pmBoards[0];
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
  const b = { id: 'pb1', nama: 'Tim HCGA', deskripsi: 'Pekerjaan harian tim HCGA: rekrutmen, GA, training, dan administrasi.', ikon: 'kanban', warna: 'teal', anggota: ['u3', 'u15'],
    isian: [{ id: 'is1', nama: 'No. referensi', tipe: 'teks', kartu: true }, { id: 'is2', nama: 'Estimasi biaya', tipe: 'rupiah', kartu: false }, { id: 'is3', nama: 'Vendor', tipe: 'pilihan', opsi: ['Internal', 'Vendor A', 'Vendor B'], kartu: false }],
    kolom: PM_KOLOM0.map((n, i) => ({ id: 'kl' + (i + 1), nama: n })),
    labels: [{ id: 'lb1', nama: 'Rekrutmen', warna: 'teal' }, { id: 'lb2', nama: 'GA', warna: 'blue' }, { id: 'lb3', nama: 'Training', warna: 'berry' }, { id: 'lb4', nama: 'Admin', warna: 'gray' }, { id: 'lb5', nama: 'Mendesak', warna: 'red' }],
    dibuat: { by: 'u3', at: now - 20 * D } };
  const d = n => addDays(TODAY, n);
  let i = 0;
  const k = (kolom, judul, o) => Object.assign({ id: 'pk' + (++i), boardId: 'pb1', isian: {}, kolom, urut: i, judul, desk: '', pic: [], tenggat: null, prio: 'sedang', labels: [], cek: [], komen: [], link: [], dibuat: { by: 'u3', at: now - (14 - i) * D }, log: [] }, o);
  const c = (t, done) => ({ id: uid(), t, done: !!done });
  const cards = [
    k('kl1', 'Rekap absensi & lembur November', { pic: ['u15'], tenggat: d(3), labels: ['lb4'], cek: [c('Tarik data mesin absensi'), c('Cocokkan dengan pengajuan lembur'), c('Kirim ke Finance')] }),
    k('kl1', 'Perpanjang KIR mobil operasional D 1234 ABC', { pic: ['u15'], tenggat: d(9), labels: ['lb2'], prio: 'rendah' }),
    k('kl1', 'Susun materi onboarding batch Januari', { pic: ['u3'], tenggat: d(20), labels: ['lb3'], desk: 'Update slide budaya kerja & SOP terbaru, sertakan video profil perusahaan.' }),
    k('kl2', 'Rekrutmen Video Editor', { isian: { is1: 'FPK/2026/11/004' }, pic: ['u15', 'u3'], tenggat: d(5), prio: 'tinggi', labels: ['lb1'],
      desk: 'Target bergabung awal Januari. Offering sudah dikirim ke 1 kandidat.',
      cek: [c('Screening CV', 1), c('Interview HR', 1), c('Tes skill', 1), c('Interview user', 1), c('Offering & tanda tangan')],
      link: [{ id: uid(), nama: 'Tracker kandidat (Sheets)', url: 'https://docs.google.com/spreadsheets/' }],
      komen: [{ id: uid(), by: 'u3', at: now - 1 * D, t: 'Tolong follow up Galih soal offering paling lambat Jumat ya.' }, { id: uid(), by: 'u15', at: now - 0.5 * D, t: 'Siap Bu, sudah saya kirim ulang via WA tadi pagi.' }] }),
    k('kl2', 'Vendor konsumsi rapat Q1 2027', { isian: { is2: 4500000, is3: 'Vendor A' }, pic: ['u15'], tenggat: d(-1), labels: ['lb2', 'lb5'], prio: 'tinggi', cek: [c('Minta 3 penawaran', 1), c('Bandingkan harga & menu'), c('Ajukan ke Manager')] }),
    k('kl3', 'Laporan training behavior evaluation Q4', { pic: ['u15'], tenggat: d(2), labels: ['lb3'], cek: [c('Kumpulkan form 360°', 1), c('Rekap nilai', 1), c('Narasi rekomendasi', 1)],
      komen: [{ id: uid(), by: 'u15', at: now - 2 * 3600e3, t: 'Draft sudah di folder Drive, mohon direview Bu.' }], link: [{ id: uid(), nama: 'Draft laporan 360° Q4', url: 'https://docs.google.com/document/' }] }),
    k('kl4', 'Update SOP perjalanan dinas 2027', { pic: ['u3'], tenggat: d(-4), labels: ['lb2'], selesaiAt: now - 3 * D, cek: [c('Revisi tarif uang harian', 1), c('Approval Direktur', 1)] }),
    k('kl4', 'Kontrak 3 karyawan Desember', { pic: ['u15'], tenggat: d(-2), labels: ['lb4'], selesaiAt: now - 1 * D }),
  ];
  const b2 = { id: 'pb2', nama: 'Rekrutmen Q1 2027', deskripsi: 'Pipeline posisi yang dibuka Januari–Maret.', ikon: 'users', warna: 'blue', anggota: ['u15'],
    isian: [{ id: 'is1', nama: 'Jumlah kebutuhan', tipe: 'angka', kartu: true }, { id: 'is2', nama: 'Target bergabung', tipe: 'tanggal', kartu: true }],
    kolom: ['Sourcing', 'Screening', 'Interview', 'Offering', 'Terisi'].map((n, j) => ({ id: 'kr' + (j + 1), nama: n })), labels: [{ id: 'lr1', nama: 'Branding', warna: 'berry' }, { id: 'lr2', nama: 'Operasional', warna: 'amber' }], dibuat: { by: 'u3', at: now - 5 * D } };
  const k2 = (kolom, judul, o) => k(kolom, judul, Object.assign({ boardId: 'pb2', pic: ['u15'] }, o));
  cards.push(k2('kr1', 'Social Media Specialist', { labels: ['lr1'], isian: { is1: 1, is2: d(45) } }), k2('kr2', 'Admin Gudang Cikarang', { labels: ['lr2'], isian: { is1: 2, is2: d(30) }, tenggat: d(6) }), k2('kr3', 'Graphic Designer', { labels: ['lr1'], isian: { is1: 1, is2: d(25) }, prio: 'tinggi' }));
  return { pmBoards: [b, b2], pmCards: cards };
}

/* ---------- tampilan board ---------- */
function vPm(q, p1) {
  if (p1 === 'atur' && PMB(q.b)) return vPmAtur(PMB(q.b));
  PM_DRAFT = null;
  if (!S.pmBoards.length) return `<div class="page-head"><div><div class="eyebrow">Performance Management</div><h1>Kanban board</h1></div></div>${card('Belum ada board', `<div class="card-b"><p class="muted" style="margin:0 0 12px">Buat board pertama untuk mencatat pekerjaan tim.</p><button class="btn primary" data-act="pm-board-new">${ic('plus')} Buat board</button></div>`)}`;
  const b = pmBoardNow(q), k = q.k && PMK(q.k), mine = me().id;
  if (PM_LAST !== b.id) { PM_LAST = b.id; try { localStorage.setItem('hcs-pm-b', b.id); } catch (e) {} }
  const all = S.pmCards.filter(x => x.boardId === b.id), telat = all.filter(x => !pmSelesai(b, x) && x.tenggat && x.tenggat < TODAY).length;
  const col = kl => { const cs = pmCardsOf(b, kl.id), last = kl.id === b.kolom[b.kolom.length - 1].id;
    return `<section class="pmcol" data-kol="${kl.id}"><div class="pmch"><b>${esc(kl.nama)}</b><span class="pmn" data-n>${cs.length}</span></div>
      <div class="pmlist" data-kol="${kl.id}">${cs.map(x => pmCard(b, x, last)).join('')}</div>
      <form class="pmadd" data-form="pm-quick" data-b="${b.id}" data-kol="${kl.id}"><input type="text" name="judul" placeholder="+ Tambah kartu" aria-label="Tambah kartu di ${esc(kl.nama)}" autocomplete="off"></form></section>`; };
  const ang = pmAnggota(b).map(u => u.id);
  return `<div class="page-head"><div class="pmhead">${pmIkon(b)}<div><div class="eyebrow">Performance Management · Kanban board</div><h1>${esc(b.nama)}</h1>${b.deskripsi ? `<p class="muted">${esc(b.deskripsi)}</p>` : ''}</div></div>
    <div class="btns"><span class="pmang" title="Anggota board: ${esc(pmAnggota(b).map(u => u.nama).join(', '))}">${pmAv(ang)}</span><button class="btn" data-act="pm-board-set" data-b="${b.id}">${ic('sliders')} Atur board</button><button class="btn primary" data-act="pm-new" data-b="${b.id}">${ic('plus')} Kartu baru</button></div></div>
  <div class="pmf">
    <input id="pmq" type="search" placeholder="Cari kartu" aria-label="Cari kartu" style="max-width:220px" value="${esc(PMF.q)}">
    <select id="pmpic" aria-label="Filter PIC"><option value="">Semua PIC</option>${opts(pmAnggota(b).map(u => [u.id, u.id === mine ? `${u.nama} (saya)` : u.nama]), PMF.p)}</select>
    <select id="pmlbl" aria-label="Filter label"><option value="">Semua label</option>${opts(b.labels.map(l => [l.id, l.nama]), PMF.l)}</select>
    <span class="muted pmsum">${all.length} kartu${telat ? ` · <span style="color:var(--red)">${telat} terlambat</span>` : ''}</span>
  </div>
  <div class="pmb">${b.kolom.map(col).join('')}</div>
  ${k && k.boardId === b.id ? pmPanel(b, k) : ''}`;
}
function pmCard(b, k, last) {
  const fs = (b.isian || []).filter(f => pmNilai(f, k.isian?.[f.id]));
  const done = k.cek.filter(c => c.done).length, s = [k.judul, k.desk, ...k.pic.map(id => user(id).nama), ...k.labels.map(id => pmLbl(b, id)?.nama), ...fs.map(f => pmNilai(f, k.isian[f.id]))].join(' ').toLowerCase();
  const kf = fs.filter(f => f.kartu);
  const lbls = k.labels.map(id => pmLbl(b, id)).filter(Boolean);
  return `<a class="pmk${last ? ' done' : ''}${PARSE_K() === k.id ? ' on' : ''}" href="${pmUrl(b, k.id)}" draggable="true" data-id="${k.id}" data-s="${esc(s)}" data-pic="${k.pic.join(' ')}" data-lbl="${k.labels.join(' ')}">
    ${lbls.length ? `<span class="pmls">${lbls.map(l => `<span class="pml ${l.warna}">${esc(l.nama)}</span>`).join('')}</span>` : ''}
    <span class="pmt">${k.prio === 'tinggi' && !last ? `<span class="pmp" title="Prioritas tinggi">!</span>` : ''}${esc(k.judul)}</span>
    ${kf.length ? `<span class="pmfs">${kf.map(f => `<span><span class="muted">${esc(f.nama)}</span> ${esc(pmNilai(f, k.isian[f.id]))}</span>`).join('')}</span>` : ''}
    <span class="pmm">${pmTenggat(k.tenggat, last)}${k.cek.length ? `<span class="pmd ${done === k.cek.length ? 'teal' : 'gray'}" title="Checklist">${ic('check')}${done}/${k.cek.length}</span>` : ''}${k.komen.length ? `<span class="pmd gray" title="Komentar">${ic('chat')}${k.komen.length}</span>` : ''}${k.link.length ? `<span class="pmd gray" title="Lampiran">${ic('file')}${k.link.length}</span>` : ''}${k.pic.length ? pmAv(k.pic) : ''}</span></a>`;
}
const PARSE_K = () => (typeof parse === 'function' ? parse().q.k : '');
let PMF = { q: '', p: '', l: '' };
const pmCocok = el => (!PMF.q || el.dataset.s.includes(PMF.q)) && (!PMF.p || el.dataset.pic.split(' ').includes(PMF.p)) && (!PMF.l || el.dataset.lbl.split(' ').includes(PMF.l));

/* ---------- panel detail kartu ---------- */
function pmPanel(b, k) {
  const done = k.cek.filter(c => c.done).length, pct = k.cek.length ? Math.round(done / k.cek.length * 100) : 0, by = user(k.dibuat?.by);
  const bebas = pmAnggota(b).filter(u => !k.pic.includes(u.id));
  const isi = (b.isian || []).map(f => { const v = k.isian?.[f.id] ?? '', a = `data-pmf="isian" data-f="${f.id}" data-id="${k.id}" aria-label="${esc(f.nama)}"`;
    const inp = f.tipe === 'pilihan' ? `<select ${a}><option value="">–</option>${opts(f.opsi || [], v)}</select>` : f.tipe === 'tanggal' ? `<input type="date" ${a} value="${esc(v)}">` : ['angka', 'rupiah'].includes(f.tipe) ? `<input type="number" ${a} value="${esc(v)}" ${f.tipe === 'rupiah' ? 'step="1000" placeholder="Rp"' : ''}>` : `<input type="text" ${a} value="${esc(v)}">`;
    return `<span class="pmk-l">${esc(f.nama)}</span><div class="pmisi">${inp}</div>`; }).join('');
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
        <span class="pmk-l">Label</span><div class="pmchips">${b.labels.map(l => `<button class="pml ${l.warna}${k.labels.includes(l.id) ? ' on' : ' off'}" data-act="pm-lbl" data-id="${k.id}" data-l="${l.id}" aria-pressed="${k.labels.includes(l.id)}">${esc(l.nama)}</button>`).join('') || '<span class="muted">Belum ada label · atur di Atur board</span>'}</div>
        ${isi}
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
  const k = Object.assign({ id: 'pk' + uid(), boardId: b.id, isian: {}, kolom: kol, urut: 1e6, judul, desk: '', pic: [me().id], tenggat: null, prio: 'sedang', labels: [], cek: [], komen: [], link: [], dibuat: { by: me().id, at: Date.now() }, log: [] }, extra);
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
      <div class="f"><label>PIC</label><select name="pic">${opts(pmAnggota(b).map(u => [u.id, u.nama]), me().id)}</select></div>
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
  'pm-board-new': () => { pmFlyTutup(); closePanels(); modal('Board baru', `<div class="form"><div class="f full"><label>Nama board</label><input type="text" name="nama" required autofocus placeholder="Contoh: Rekrutmen Q1 2027"></div><div class="f full"><label>Deskripsi</label><input type="text" name="deskripsi" placeholder="Opsional"></div><p class="muted" style="margin:0">Kolom awal: ${PM_KOLOM0.join(' · ')}. Ikon, warna, kolom, label, isian kartu, dan anggota bisa diatur setelah board dibuat.</p></div>`, 'Buat board', fd => {
    const n = fd.get('nama').trim(); if (!n) return false;
    const b = { id: 'pb' + uid(), nama: n, deskripsi: fd.get('deskripsi').trim(), ikon: 'kanban', warna: PM_WARNA[S.pmBoards.length % PM_WARNA.length][0], anggota: [], isian: [], kolom: PM_KOLOM0.map(x => ({ id: 'kl' + uid(), nama: x })), labels: [], dibuat: { by: me().id, at: Date.now() } };
    S.pmBoards.push(b); save(); go(`#/pm/atur?b=${b.id}`); }); },
  'pm-board-set': d => { PM_DRAFT = null; go(`#/pm/atur?b=${d.b}`); },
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
  if (!el.dataset.pmf) return;
  const k = PMK(el.dataset.id); if (!k) return;
  const f = el.dataset.pmf, v = el.value;
  if (f === 'kolom') pmPindah(k, v);
  else if (f === 'pic') { if (!v) return; k.pic.push(v); addLog(k, `Menambah PIC ${user(v).nama}`); pmNotif(k, `${me().nama} menugaskan Anda: "${k.judul}"`, null); }
  else if (f === 'judul') { if (!v.trim()) { el.value = k.judul; return; } k.judul = v.trim(); }
  else if (f === 'tenggat') { k.tenggat = v || null; addLog(k, v ? `Tenggat ${fd(v)}` : 'Menghapus tenggat'); }
  else if (f === 'desk') k.desk = v.trim();
  else if (f === 'isian') { const fl = (PMB(k.boardId).isian || []).find(x => x.id === el.dataset.f); k.isian = { ...(k.isian || {}), [el.dataset.f]: v === '' ? null : ['angka', 'rupiah'].includes(fl?.tipe) ? +v : v }; }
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

/* ---------- sub-menu sidebar: daftar board (flyout) ---------- */
function pmNavItem(cur, laci) {
  const on = cur === 'pm', bs = S.pmBoards || [];
  const link = (b, cls) => `<a href="${pmUrl(b)}" class="${cls}${on && PM_LAST === b.id ? ' on' : ''}">${pmIkon(b)}<span>${esc(b.nama)}</span><span class="pmfn">${S.pmCards.filter(k => k.boardId === b.id && !pmSelesai(b, k)).length || ''}</span></a>`;
  if (laci) return `<a href="#/pm" class="${on ? 'on' : ''}">${ic('kanban')}<span>Kanban board</span></a><div class="nsubl">${bs.map(b => link(b, '')).join('')}<a href="#" data-act="pm-board-new">${ic('plus')}<span>Board baru</span></a></div>`;
  return `<a href="#/pm" class="nsub${on ? ' on' : ''}" data-act="pm-fly" aria-haspopup="menu" aria-expanded="false" aria-controls="pmfly">${ic('kanban')}<span>Kanban board</span>${ic('right')}</a>`;
}
let PM_FLY_T = null;
function pmFlyIsi() {
  const bs = S.pmBoards || [], cur = parse().parts[0];
  return `<div class="pmfh">Board</div>${bs.map(b => `<a role="menuitem" href="${pmUrl(b)}" class="${cur === 'pm' && PM_LAST === b.id ? 'on' : ''}">${pmIkon(b)}<span>${esc(b.nama)}</span><span class="pmfn">${S.pmCards.filter(k => k.boardId === b.id && !pmSelesai(b, k)).length || ''}</span></a>`).join('') || '<p class="pmfe">Belum ada board</p>'}
    <div class="pmfd"></div><a role="menuitem" href="#" data-act="pm-board-new">${ic('plus')}<span>Board baru</span></a>`;
}
function pmFlyBuka(el) {
  clearTimeout(PM_FLY_T);
  let f = document.getElementById('pmfly');
  if (!f) { f = document.createElement('div'); f.id = 'pmfly'; f.className = 'pmfly'; f.setAttribute('role', 'menu'); document.body.appendChild(f);
    f.addEventListener('mouseenter', () => clearTimeout(PM_FLY_T)); f.addEventListener('mouseleave', pmFlyNanti); f.addEventListener('click', e => { if (e.target.closest('a[href^="#/"]')) pmFlyTutup(); }); }
  f.innerHTML = pmFlyIsi();
  const r = el.getBoundingClientRect(), side = el.closest('.side')?.getBoundingClientRect();
  f.style.left = Math.round((side ? side.right : r.right) + 6) + 'px';
  f.classList.add('open');
  f.style.top = Math.round(Math.max(8, Math.min(r.top - 8, window.innerHeight - f.offsetHeight - 8))) + 'px';
  el.setAttribute('aria-expanded', 'true'); el.classList.add('hov');
}
function pmFlyTutup() { clearTimeout(PM_FLY_T); document.getElementById('pmfly')?.classList.remove('open'); document.querySelectorAll('.nsub').forEach(x => { x.setAttribute('aria-expanded', 'false'); x.classList.remove('hov'); }); }
function pmFlyNanti() { clearTimeout(PM_FLY_T); PM_FLY_T = setTimeout(pmFlyTutup, 220); }
document.addEventListener('mouseover', e => { const n = e.target.closest?.('.side .nsub'); if (n && n.offsetParent) pmFlyBuka(n); });
document.addEventListener('mouseout', e => { const n = e.target.closest?.('.side .nsub'); if (n && !n.contains(e.relatedTarget)) pmFlyNanti(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') pmFlyTutup(); });
document.addEventListener('click', e => { if (!e.target.closest('#pmfly') && !e.target.closest('.nsub')) pmFlyTutup(); }, true);
window.addEventListener('hashchange', pmFlyTutup);
window.addEventListener('resize', pmFlyTutup);
PM_ACT['pm-fly'] = (d, el) => { const f = document.getElementById('pmfly'); if (f && f.classList.contains('open') && !el.matches(':hover')) return pmFlyTutup(); pmFlyBuka(el); if (el.matches(':focus-visible')) document.querySelector('#pmfly a')?.focus(); };

/* ---------- halaman atur board ---------- */
let PM_DRAFT = null;
function pmDraft(b) {
  if (!PM_DRAFT || PM_DRAFT.id !== b.id) PM_DRAFT = JSON.parse(JSON.stringify({ ...b, anggota: b.anggota || [], isian: (b.isian || []).map(f => ({ ...f, opsiTxt: (f.opsi || []).join(', ') })), labels: b.labels || [] }));
  return PM_DRAFT;
}
function vPmAtur(b) {
  const d = pmDraft(b), n = S.pmCards.filter(k => k.boardId === b.id).length;
  const geser = (jenis, i, len) => `<span class="pmord"><button type="button" class="ibtn sm" data-act="pm-d-geser" data-j="${jenis}" data-i="${i}" data-a="-1" ${i ? '' : 'disabled'} aria-label="Naik">↑</button><button type="button" class="ibtn sm" data-act="pm-d-geser" data-j="${jenis}" data-i="${i}" data-a="1" ${i < len - 1 ? '' : 'disabled'} aria-label="Turun">↓</button></span>`;
  const hapus = (jenis, i, lbl) => `<button type="button" class="pmx on" data-act="pm-d-hapus" data-j="${jenis}" data-i="${i}" aria-label="Hapus ${lbl}">${PM_TRASH}</button>`;
  const kol = d.kolom.map((x, i) => { const c = S.pmCards.filter(k => k.boardId === b.id && k.kolom === x.id).length;
    return `<div class="pmsr">${geser('kolom', i, d.kolom.length)}<input type="text" data-pd="kolom.${i}.nama" value="${esc(x.nama)}" aria-label="Nama kolom ${i + 1}"><span class="muted pmsc">${c} kartu${i === d.kolom.length - 1 ? ' · selesai' : ''}</span>${d.kolom.length > 1 ? hapus('kolom', i, 'kolom') : ''}</div>`; }).join('');
  const lbl = d.labels.map((l, i) => `<div class="pmsr"><span class="pml ${l.warna}" style="min-width:12px">&nbsp;</span><input type="text" data-pd="labels.${i}.nama" value="${esc(l.nama)}" aria-label="Nama label"><select data-pd="labels.${i}.warna" aria-label="Warna">${opts(PM_WARNA, l.warna)}</select>${hapus('labels', i, 'label')}</div>`).join('') || '<p class="muted" style="margin:0 0 8px">Belum ada label.</p>';
  const isi = d.isian.map((f, i) => `<div class="pmsr pmisr">${geser('isian', i, d.isian.length)}<input type="text" data-pd="isian.${i}.nama" value="${esc(f.nama)}" placeholder="Nama isian" aria-label="Nama isian"><select data-pd="isian.${i}.tipe" aria-label="Tipe">${opts(Object.entries(PM_TIPE), f.tipe)}</select>
      <label class="chk"><input type="checkbox" data-pd="isian.${i}.kartu" ${f.kartu ? 'checked' : ''}> Tampil di kartu</label>${hapus('isian', i, 'isian')}
      ${f.tipe === 'pilihan' ? `<input type="text" class="pmopsi" data-pd="isian.${i}.opsiTxt" value="${esc(f.opsiTxt || '')}" placeholder="Pilihan, pisahkan dengan koma: Internal, Vendor A">` : ''}</div>`).join('') || '<p class="muted" style="margin:0 0 8px">Belum ada isian khusus. Contoh: No. FPK, Estimasi biaya, Vendor.</p>';
  return `<div class="page-head"><div class="pmhead">${pmIkon(d)}<div><div class="eyebrow"><a href="${pmUrl(b)}">${ic('left')} Kembali ke board</a></div><h1>Atur board</h1><p class="muted">${esc(b.nama)} · ${n} kartu</p></div></div>
    <div class="btns"><a class="btn" href="${pmUrl(b)}" data-act="pm-d-batal" data-b="${b.id}">Batal</a><button class="btn primary" data-act="pm-d-simpan" data-b="${b.id}">Simpan perubahan</button></div></div>
  <div class="pmatur">
  ${card('Identitas board', `<div class="card-b form">
    <div class="f"><label>Nama board</label><input type="text" data-pd="nama" value="${esc(d.nama)}"></div>
    <div class="f"><label>Deskripsi</label><textarea data-pd="deskripsi" rows="2" placeholder="Untuk apa board ini dipakai">${esc(d.deskripsi || '')}</textarea></div>
    <div class="f"><label>Ikon</label><div class="pmpick">${PM_IKON.map(x => `<button type="button" class="${(d.ikon || 'kanban') === x ? 'on' : ''}" data-act="pm-d-set" data-k="ikon" data-v="${x}" aria-label="Ikon ${x}" aria-pressed="${(d.ikon || 'kanban') === x}">${ic(x)}</button>`).join('')}</div></div>
    <div class="f"><label>Warna</label><div class="pmpick">${PM_WARNA.map(([w, l]) => `<button type="button" class="pmw ${w}${(d.warna || 'teal') === w ? ' on' : ''}" data-act="pm-d-set" data-k="warna" data-v="${w}" title="${l}" aria-label="Warna ${l}" aria-pressed="${(d.warna || 'teal') === w}"></button>`).join('')}</div></div>
  </div>`)}
  ${card('Anggota board', `<div class="card-b"><p class="muted" style="margin:0 0 10px">Anggota bisa dipilih sebagai PIC kartu. Semua tim HC tetap bisa melihat board ini. Bila tidak ada yang dicentang, semua tim HC dianggap anggota.</p>
    <div class="pmmem">${pmTim().map(u => `<label class="chk pmmc"><input type="checkbox" data-pda="${u.id}" ${d.anggota.includes(u.id) ? 'checked' : ''}><span class="av">${initials(u.nama)}</span><span><b>${esc(u.nama)}</b><span class="muted">${esc(u.jabatan || '')}</span></span></label>`).join('')}</div></div>`)}
  ${card('Kolom', `<div class="card-b">${kol}<button type="button" class="btn sm" data-act="pm-d-tambah" data-j="kolom">${ic('plus')} Tambah kolom</button><p class="hint" style="margin:8px 0 0">Urutan kiri ke kanan. Kolom paling bawah dianggap selesai. Kartu di kolom yang dihapus pindah ke kolom pertama.</p></div>`)}
  ${card('Label', `<div class="card-b">${lbl}<button type="button" class="btn sm" data-act="pm-d-tambah" data-j="labels">${ic('plus')} Tambah label</button></div>`)}
  ${card('Isian kartu', `<div class="card-b"><p class="muted" style="margin:0 0 10px">Kolom isian tambahan di setiap kartu board ini. Centang "Tampil di kartu" agar nilainya terlihat langsung di board.</p>${isi}<button type="button" class="btn sm" data-act="pm-d-tambah" data-j="isian">${ic('plus')} Tambah isian</button></div>`)}
  ${card('Hapus board', `<div class="card-b"><p class="muted" style="margin:0 0 10px">Board dan ${n} kartunya dihapus permanen.</p><button type="button" class="btn danger" data-act="pm-board-del" data-b="${b.id}">Hapus board</button></div>`)}
  </div>`;
}
function pmDSet(path, v) { const ks = path.split('.'); let o = PM_DRAFT; ks.slice(0, -1).forEach(k => { o = o[k]; }); o[ks[ks.length - 1]] = v; }
document.addEventListener('input', e => { const el = e.target; if (!PM_DRAFT) return;
  if (el.dataset.pd) pmDSet(el.dataset.pd, el.type === 'checkbox' ? el.checked : el.value);
  if (el.dataset.pda) { const id = el.dataset.pda; PM_DRAFT.anggota = el.checked ? [...new Set([...PM_DRAFT.anggota, id])] : PM_DRAFT.anggota.filter(x => x !== id); } });
document.addEventListener('change', e => { const el = e.target; if (PM_DRAFT && el.dataset.pd && (el.type === 'checkbox' || el.tagName === 'SELECT')) { pmDSet(el.dataset.pd, el.type === 'checkbox' ? el.checked : el.value); if (el.tagName === 'SELECT') rerenderQuiet0(); } });
const rerenderQuiet0 = () => { const y = window.scrollY; render(); window.scrollTo(0, y); };
Object.assign(PM_ACT, {
  'pm-d-set': d => { PM_DRAFT[d.k] = d.v; rerenderQuiet0(); },
  'pm-d-tambah': d => { const L = PM_DRAFT[d.j];
    if (d.j === 'kolom') L.splice(Math.max(0, L.length - 1), 0, { id: 'kl' + uid(), nama: 'Kolom baru' });
    if (d.j === 'labels') L.push({ id: 'lb' + uid(), nama: 'Label baru', warna: PM_WARNA[L.length % PM_WARNA.length][0] });
    if (d.j === 'isian') L.push({ id: 'is' + uid(), nama: '', tipe: 'teks', kartu: false, opsiTxt: '' });
    rerenderQuiet0(); const ins = document.querySelectorAll(`[data-pd^="${d.j}."][data-pd$=".nama"]`); const t = d.j === 'kolom' ? ins[ins.length - 2] : ins[ins.length - 1]; t && (t.focus(), t.select()); },
  'pm-d-hapus': d => { PM_DRAFT[d.j].splice(+d.i, 1); rerenderQuiet0(); },
  'pm-d-geser': d => { const L = PM_DRAFT[d.j], i = +d.i, j = i + +d.a; if (j < 0 || j >= L.length) return; [L[i], L[j]] = [L[j], L[i]]; rerenderQuiet0(); },
  'pm-d-batal': d => { PM_DRAFT = null; go(pmUrl(PMB(d.b))); },
  'pm-d-simpan': d => { const b = PMB(d.b), x = PM_DRAFT;
    if (!x.nama.trim()) { toast('Nama board wajib diisi'); return; }
    if (x.kolom.some(k => !k.nama.trim())) { toast('Nama kolom tidak boleh kosong'); return; }
    if (x.isian.some(f => !f.nama.trim())) { toast('Lengkapi nama isian kartu'); return; }
    const kolIds = x.kolom.map(k => k.id), lblIds = x.labels.map(l => l.id);
    Object.assign(b, { nama: x.nama.trim(), deskripsi: (x.deskripsi || '').trim(), ikon: x.ikon, warna: x.warna, anggota: x.anggota,
      kolom: x.kolom.map(k => ({ id: k.id, nama: k.nama.trim() })), labels: x.labels.filter(l => l.nama.trim()).map(l => ({ id: l.id, nama: l.nama.trim(), warna: l.warna })),
      isian: x.isian.map(f => { const o = { id: f.id, nama: f.nama.trim(), tipe: f.tipe, kartu: !!f.kartu }; if (f.tipe === 'pilihan') o.opsi = (f.opsiTxt || '').split(',').map(s => s.trim()).filter(Boolean); return o; }) });
    S.pmCards.filter(k => k.boardId === b.id).forEach(k => {
      if (!kolIds.includes(k.kolom)) pmPindah(k, kolIds[0]);
      if (k.labels.some(id => !lblIds.includes(id))) k.labels = k.labels.filter(id => lblIds.includes(id));
      if (pmSelesai(b, k) && !k.selesaiAt) k.selesaiAt = Date.now(); else if (!pmSelesai(b, k) && k.selesaiAt) delete k.selesaiAt; });
    PM_DRAFT = null; save(); go(pmUrl(b)); toast('Board disimpan'); },
  'pm-board-del': d => { const b = PMB(d.b), ks = S.pmCards.filter(k => k.boardId === b.id);
    modal(`Hapus board ${esc(b.nama)}?`, `<p style="margin:0">Board beserta <b>${ks.length} kartu</b> di dalamnya dihapus permanen dan tidak bisa dikembalikan.</p>`, 'Hapus board', () => {
      Promise.all(ks.map(k => hapusData('pmCards', k.id))).then(() => hapusData('pmBoards', b.id)).then(() => { PM_DRAFT = null; save(); go('#/pm'); toast('Board dihapus'); }).catch(e => toast(e.message)); }, true); },
});
