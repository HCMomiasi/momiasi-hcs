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
const pmAv = ids => `<span class="pmav">${ids.slice(0, 3).map(id => avHtml(user(id), 1)).join('')}${ids.length > 3 ? `<span class="av">+${ids.length - 3}</span>` : ''}</span>`;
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
  // riwayat kartu selesai beberapa minggu terakhir (untuk report)
  [['Rekap lembur Oktober', 'u15', 62, 55, 57, ['lb4']], ['Vendor ATK 2027', 'u15', 58, 49, 47, ['lb2']], ['Training Excel lanjutan', 'u3', 52, 40, 38, ['lb3']], ['Rekrutmen Admin Finance', 'u15', 50, 30, 28, ['lb1']],
   ['Servis berkala Avanza', 'u15', 41, 36, 33, ['lb2']], ['Onboarding batch November', 'u3', 39, 26, 25, ['lb3']], ['Kontrak 5 karyawan Nov', 'u15', 33, 27, 24, ['lb4']], ['Rekrutmen Content Writer', 'u3', 30, 15, 12, ['lb1']],
   ['Asuransi kendaraan 2027', 'u15', 24, 16, 14, ['lb2']], ['Rekap absensi Oktober', 'u15', 20, 17, 17, ['lb4']], ['Evaluasi vendor katering', 'u3', 16, 8, 10, ['lb2']], ['Sosialisasi SOP cuti', 'u3', 12, 6, 5, ['lb4']],
   ['Rekrutmen Driver', 'u15', 10, 2, 4, ['lb1']]].forEach(([j, pic, mulai, selesai, tg, lb]) => cards.push(k('kl4', j, { pic: [pic], labels: lb, dibuat: { by: 'u3', at: now - mulai * D }, selesaiAt: now - selesai * D, tenggat: d(-tg) })));
  return { pmBoards: [b, b2], pmCards: cards };
}

/* ---------- tampilan board ---------- */
function vPm(q, p1) {
  if (p1 === 'atur' && PMB(q.b)) return vPmAtur(PMB(q.b));
  if (p1 === 'report') { PM_DRAFT = null; return vPmReport(q); }
  PM_DRAFT = null;
  if (!S.pmBoards.length) return `<div class="page-head"><div><div class="eyebrow">Ruang Kerja</div><h1>Papan Kanban</h1></div></div>${card('Belum ada board', `<div class="card-b"><p class="muted" style="margin:0 0 12px">Buat board pertama untuk mencatat pekerjaan tim.</p><button class="btn primary" data-act="pm-board-new">${ic('plus')} Buat board</button></div>`)}`;
  const b = pmBoardNow(q), k = q.k && PMK(q.k), mine = me().id;
  if (PM_LAST !== b.id) { PM_LAST = b.id; try { localStorage.setItem('hcs-pm-b', b.id); } catch (e) {} }
  const all = S.pmCards.filter(x => x.boardId === b.id), telat = all.filter(x => !pmSelesai(b, x) && x.tenggat && x.tenggat < TODAY).length;
  const col = kl => { const last = kl.id === b.kolom[b.kolom.length - 1].id, semua = pmCardsOf(b, kl.id), batas = Date.now() - 14 * 864e5;
    const lama = last && !PM_ARSIP[b.id] ? semua.filter(x => x.selesaiAt && x.selesaiAt < batas) : [], cs = semua.filter(x => !lama.includes(x));
    return `<section class="pmcol" data-kol="${kl.id}"><div class="pmch"><b>${esc(kl.nama)}</b><span class="pmn" data-n>${cs.length}</span></div>
      <div class="pmlist" data-kol="${kl.id}">${cs.map(x => pmCard(b, x, last)).join('')}</div>
      ${lama.length ? `<button class="pmold" data-act="pm-arsip" data-b="${b.id}">Tampilkan ${lama.length} kartu selesai &gt; 14 hari</button>` : last && PM_ARSIP[b.id] ? `<button class="pmold" data-act="pm-arsip" data-b="${b.id}">Sembunyikan kartu lama</button>` : ''}
      <form class="pmadd" data-form="pm-quick" data-b="${b.id}" data-kol="${kl.id}"><input type="text" name="judul" placeholder="+ Tambah kartu" aria-label="Tambah kartu di ${esc(kl.nama)}" autocomplete="off"></form></section>`; };
  const ang = pmAnggota(b).map(u => u.id);
  return `<div class="page-head"><div class="pmhead">${pmIkon(b)}<div><div class="eyebrow">Ruang Kerja · Papan Kanban</div><h1 data-noi18n>${esc(b.nama)}</h1>${b.deskripsi ? `<p class="muted" data-noi18n>${esc(b.deskripsi)}</p>` : ''}</div></div>
    <div class="btns"><span class="pmang" title="Anggota board: ${esc(pmAnggota(b).map(u => u.nama).join(', '))}">${pmAv(ang)}</span><a class="btn" href="#/pm/report?b=${b.id}">${ic('chart')} Laporan</a><button class="btn" data-act="pm-board-set" data-b="${b.id}">${ic('sliders')} Atur papan</button><button class="btn primary" data-act="pm-new" data-b="${b.id}">${ic('plus')} Kartu baru</button></div></div>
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
  return `<a class="pmk${last ? ' done' : ''}${PARSE_K() === k.id ? ' on' : ''}" href="${pmUrl(b, k.id)}" draggable="false" data-id="${k.id}" data-s="${esc(s)}" data-pic="${k.pic.join(' ')}" data-lbl="${k.labels.join(' ')}">
    ${lbls.length ? `<span class="pmls">${lbls.map(l => `<span class="pml ${l.warna}">${esc(l.nama)}</span>`).join('')}</span>` : ''}
    <span class="pmt" data-noi18n>${k.prio === 'tinggi' && !last ? `<span class="pmp" title="Prioritas tinggi">!</span>` : ''}${esc(k.judul)}</span>
    ${kf.length ? `<span class="pmfs">${kf.map(f => `<span><span class="muted">${esc(f.nama)}</span> ${esc(pmNilai(f, k.isian[f.id]))}</span>`).join('')}</span>` : ''}
    <span class="pmm">${pmTenggat(k.tenggat, last)}${k.cek.length ? `<span class="pmd ${done === k.cek.length ? 'teal' : 'gray'}" title="Checklist">${ic('check')}${done}/${k.cek.length}</span>` : ''}${k.komen.length ? `<span class="pmd gray" title="Komentar">${ic('chat')}${k.komen.length}</span>` : ''}${k.link.length ? `<span class="pmd gray" title="Lampiran">${ic('file')}${k.link.length}</span>` : ''}${k.pic.length ? pmAv(k.pic) : ''}</span></a>`;
}
const PARSE_K = () => (typeof parse === 'function' ? parse().q.k : '');
let PMF = { q: '', p: '', l: '' };
const PM_ARSIP = {};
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
        <span class="pmk-l">PIC</span><div class="pmchips">${k.pic.map(id => `<span class="pmchip">${avHtml(user(id))}${esc(user(id).nama.split(' ')[0])}<button data-act="pm-pic-x" data-id="${k.id}" data-u="${id}" aria-label="Lepas ${esc(user(id).nama)}">${ic('x')}</button></span>`).join('')}${bebas.length ? `<select class="pmplus" data-pmf="pic" data-id="${k.id}" aria-label="Tambah PIC"><option value="">+ PIC</option>${opts(bebas.map(u => [u.id, u.nama]))}</select>` : ''}</div>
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
      <div class="pmkom">${k.komen.map(c => `<div class="pmkc">${avHtml(user(c.by))}<div><b>${esc(user(c.by).nama)}</b> <span class="muted">${fdt(c.at)}</span><p>${esc(c.t).replace(/\n/g, '<br>')}</p></div></div>`).join('') || '<p class="muted" style="margin:0">Belum ada komentar.</p>'}</div>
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
  'pm-arsip': d => { PM_ARSIP[d.b] = !PM_ARSIP[d.b]; rerender(); },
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
  if (f === 'kolom') { pmPindah(k, v); PM_FLASH = k.id; }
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

/* ---------- drag & drop halus (pointer: mouse, trackpad, layar sentuh) ----------
   Kartu "diangkat" mengikuti kursor, kartu lain bergeser memberi ruang dengan animasi,
   lalu kartu meluncur ke tempat barunya. Di layar sentuh: tekan & tahan sebentar untuk mengangkat. */
let PMD = null, PM_SUPPRESS = false, PM_FLASH = null;
const PM_EASE = 'cubic-bezier(.2,.8,.2,1)';
function pmFlip(list, fn) {
  const els = [...document.querySelectorAll('.pmlist .pmk:not(.pmsrc), .pmlist .pmph0')], pos = new Map(els.map(e => [e, e.getBoundingClientRect()]));
  fn();
  els.forEach(e => { const a = pos.get(e), b = e.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top; if (!dx && !dy) return;
    e.style.transition = 'none'; e.style.transform = `translate(${dx}px,${dy}px)`; e.getBoundingClientRect();
    e.style.transition = `transform 200ms ${PM_EASE}`; e.style.transform = ''; });
}
function pmMulai(e) {
  const d = PMD, k = d.el, r = k.getBoundingClientRect();
  d.on = true; d.dx = d.x0 - r.left; d.dy = d.y0 - r.top;
  const g = k.cloneNode(true); g.classList.add('pmghost'); g.removeAttribute('href'); g.style.width = r.width + 'px'; g.style.left = r.left + 'px'; g.style.top = r.top + 'px';
  document.body.appendChild(g); d.g = g; requestAnimationFrame(() => g.classList.add('up'));
  const ph = document.createElement('div'); ph.className = 'pmph0'; ph.style.height = r.height + 'px'; d.ph = ph;
  k.classList.add('pmsrc'); k.after(ph); k.style.display = 'none';
  document.body.classList.add('pmdragging'); navigator.vibrate?.(8);
  pmGerak(e);
}
function pmGerak(e) {
  const d = PMD; d.x = e.clientX; d.y = e.clientY;
  d.g.style.transform = `translate(${d.x - d.dx - parseFloat(d.g.style.left)}px,${d.y - d.dy - parseFloat(d.g.style.top)}px) rotate(1.5deg) scale(1.03)`;
  const at = document.elementFromPoint(d.x, d.y), col = at?.closest('.pmcol'), list = col?.querySelector('.pmlist');
  document.querySelectorAll('.pmcol.over').forEach(c => c !== col && c.classList.remove('over')); col && col.classList.add('over');
  if (list) { const ks = [...list.querySelectorAll('.pmk:not(.pmsrc):not([hidden])')];
    const nx = ks.find(k => { const r = k.getBoundingClientRect(); return d.y < r.top + r.height / 2; });
    if ((nx ? d.ph.nextElementSibling !== nx : list.lastElementChild !== d.ph) || d.ph.parentNode !== list) pmFlip(list, () => nx ? list.insertBefore(d.ph, nx) : list.appendChild(d.ph)); }
  pmAutoScroll();
}
function pmAutoScroll() {
  const d = PMD; if (!d || !d.on) return; cancelAnimationFrame(d.raf);
  const b = document.querySelector('.pmb'), br = b?.getBoundingClientRect(), E = 60; let sx = 0, sy = 0;
  if (br) { if (d.x < br.left + E) sx = -Math.ceil((br.left + E - d.x) / 4); else if (d.x > br.right - E) sx = Math.ceil((d.x - br.right + E) / 4); }
  const list = d.ph.parentNode, lr = list?.getBoundingClientRect();
  if (lr && list.scrollHeight > list.clientHeight) { if (d.y < lr.top + 40) sy = -8; else if (d.y > lr.bottom - 40) sy = 8; }
  if (!sy) { if (d.y < 70) sy = -10; else if (d.y > innerHeight - 70) sy = 10; }
  if (sx || sy) { if (sx && b) b.scrollLeft += sx; if (sy) (lr && list.scrollHeight > list.clientHeight && (d.y < lr.top + 40 || d.y > lr.bottom - 40) ? list : document.scrollingElement).scrollBy(0, sy); d.raf = requestAnimationFrame(() => pmGerak({ clientX: d.x, clientY: d.y })); }
}
function pmLepas() {
  const d = PMD; PMD = null; clearTimeout(d.hold); cancelAnimationFrame(d.raf);
  document.body.classList.remove('pmdragging'); document.querySelectorAll('.pmcol.over').forEach(c => c.classList.remove('over'));
  if (!d.on) return;
  PM_SUPPRESS = true; setTimeout(() => { PM_SUPPRESS = false; }, 50);
  const list = d.ph.parentNode, r = d.ph.getBoundingClientRect();
  d.g.classList.add('drop'); d.g.style.transform = `translate(${r.left - parseFloat(d.g.style.left)}px,${r.top - parseFloat(d.g.style.top)}px)`;
  const k = PMK(d.el.dataset.id), kol = list.dataset.kol, before = [...list.children].slice(0, [...list.children].indexOf(d.ph)).filter(x => x.classList.contains('pmk') && !x.classList.contains('pmsrc')).map(x => x.dataset.id);
  const order = pmCardsOf(PMB(k.boardId), kol).filter(x => x !== k).map(x => x.id), pos = before.length ? order.indexOf(before[before.length - 1]) + 1 : 0;
  const pindahKolom = k.kolom !== kol;
  setTimeout(() => { d.g.remove(); pmPindah(k, kol, pos); PM_FLASH = pindahKolom ? k.id : null; rerender(); }, 190);
}
document.addEventListener('pointerdown', e => {
  const k = e.target.closest?.('.pmlist .pmk'); if (!k || e.button > 0 || e.target.closest('button,input,select,textarea')) return;
  PMD = { el: k, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, id: e.pointerId, touch: e.pointerType === 'touch', on: false };
  if (PMD.touch) PMD.hold = setTimeout(() => { if (PMD && !PMD.on) { k.classList.add('pmhold'); pmMulai({ clientX: PMD.x, clientY: PMD.y }); } }, 280);
});
document.addEventListener('pointermove', e => {
  const d = PMD; if (!d || e.pointerId !== d.id) return;
  if (!d.on) { const far = Math.hypot(e.clientX - d.x0, e.clientY - d.y0);
    if (d.touch) { d.x = e.clientX; d.y = e.clientY; if (far > 10) { clearTimeout(d.hold); PMD = null; } return; }
    if (far > 5) pmMulai(e); return; }
  e.preventDefault(); pmGerak(e);
});
document.addEventListener('pointerup', e => { if (PMD && e.pointerId === PMD.id) pmLepas(); });
document.addEventListener('pointercancel', e => { if (PMD && e.pointerId === PMD.id) { if (PMD.on) pmLepas(); else { clearTimeout(PMD.hold); PMD = null; } } });
document.addEventListener('touchmove', e => { if (PMD && PMD.on) e.preventDefault(); }, { passive: false });
document.addEventListener('click', e => { if (PM_SUPPRESS && e.target.closest('.pmk')) { e.preventDefault(); e.stopPropagation(); } }, true);
document.addEventListener('dragstart', e => { if (e.target.closest?.('.pmk')) e.preventDefault(); });
document.addEventListener('contextmenu', e => { if (PMD && PMD.touch) e.preventDefault(); });
/* kartu yang baru pindah kolom (drag atau ganti status) diberi sorotan singkat */
function pmSorot() { if (!PM_FLASH) return; const el = document.querySelector(`.pmlist .pmk[data-id="${PM_FLASH}"]`); PM_FLASH = null; if (!el) return; el.classList.add('pmflash'); el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); setTimeout(() => el.classList.remove('pmflash'), 900); }

/* ---------- menu induk (sub-menu flyout): beberapa menu digabung di bawah satu nama ---------- */
const NAV_GRUP = [
  { id: 'fas', nama: 'Pemesanan & Fasilitas', ikon: 'cal', isi: ['ruang', 'mobil', 'konsumsi'] },
  { id: 'rec', nama: 'Rekrutmen', ikon: 'users', isi: ['ta-fpk', 'ta-kandidat', 'ta-jadwal'] },
  { id: 'aset', nama: 'Manajemen Aset', ikon: 'box', isi: ['aset'], tetap: true },
  { id: 'ktr', nama: 'Kontrak Karyawan', ikon: 'file', isi: ['ta-kontrak', 'ta-reminder'] },
  { id: 'perf', nama: 'Performance Management', ikon: 'target', isi: ['kpi', 'karir'] },
  { id: 'lrn', nama: 'Pembelajaran', ikon: 'grad', isi: ['lnd-onb', 'lnd-training', 'lnd-riwayat', 'lnd-360'] },
];
/* angka penanda (badge) menu yang ada di dalam menu induk */
/* angka = pekerjaan yang menunggu tindakan saya di menu itu (dihitung sekali per render) */
let NAVC = null;
function navHitung() {
  const p = pending(), m = me().id, hc = isHCGA(), T = taPending(), L = lndPending(), n = a => a.length;
  const sayaDinas = S.trips.filter(t => t.userId === m && ['perlu_settle', 'pengembalian'].includes(tstat(t)));
  const c = {
    dinas: n(p.atasan) + n(sayaDinas) + (hc ? n(p.dinas) + n(p.pesan) + n(p.finance) + n(p.settle) : 0),
    mobil: hc ? n(p.mobil) : 0,
    ruang: hc ? n(p.ruang) + n(p.ruangKons) : 0,
    konsumsi: hc ? n(p.kons) : 0,
    aset: hc ? n(p.aset) : n(p.asetAtasan),
    'ta-fpk': n(T.hc) + n(T.dir),
    'ta-kandidat': hcBoleh('ta') ? S.cands.filter(c => c.stage === 'hr' && !c.hr && lastInv(c, 'hr')?.status === 'hadir' && lastInv(c, 'hr').tgl <= TODAY).length : 0,
    'ta-reminder': hcBoleh('ta') ? remTodo().length : 0,
    training: n(L.atasan) + n(L.hc),
    'lnd-training': n(L.piagam),
    karir: n(karirPendingHC()),
  };
  return c;
}
const navCnt = k => { if (!NAVC) NAVC = navHitung(); return NAVC[k] || 0; };
const cntHtml = n => n ? `<span class="cnt">${n}</span>` : '';
const navGrupOf = k => NAV_GRUP.find(g => g.isi.includes(k));
const grupItems = g => g.isi.filter(k => navOf().some(x => x[0] === k)).map(k => [k, NAV_ALL[k][0], NAV_ALL[k][1]]);
/* null = tampilkan seperti menu biasa (bila peran ini hanya punya 1 menu dari grupnya) */
function grupNavItem(g, cur, laci) {
  const its = grupItems(g); if (its.length < (g.tetap ? 1 : 2)) return null;
  const on = g.isi.includes(cur), nm = esc(g.nama), tot = its.reduce((a, [k]) => a + navCnt(k), 0);
  if (laci) return `<a href="#/${its[0][0]}" class="${on ? 'on' : ''}">${ic(g.ikon)}<span>${nm}</span></a><div class="nsubl">${its.map(([k, l, i]) => `<a href="#/${k}" class="${cur === k ? 'on' : ''}">${ic(i)}<span>${l}</span>${cntHtml(navCnt(k))}</a>`).join('')}</div>`;
  return `<a href="#/${its[0][0]}" class="nsub${on ? ' on' : ''}" data-act="pm-fly" data-sub="${g.id}" aria-haspopup="menu" aria-expanded="false" aria-controls="pmfly">${ic(g.ikon)}<span>${nm}</span>${cntHtml(tot)}${ic('right')}</a>`;
}
function grupFlyIsi(g) {
  const cur = parse().parts[0];
  return `<div class="pmfh">${esc(g.nama)}</div>${grupItems(g).map(([k, l, i]) => `<a role="menuitem" href="#/${k}" class="${cur === k ? 'on' : ''}"><span class="pmico gray">${ic(i)}</span><span>${l}</span>${cntHtml(navCnt(k))}</a>`).join('')}`;
}

/* ---------- sub-menu sidebar: daftar board (flyout) ---------- */
function pmNavItem(cur, laci) {
  const on = cur === 'pm', bs = S.pmBoards || [];
  const link = (b, cls) => `<a href="${pmUrl(b)}" class="${cls}${on && !parse().parts[1] && PM_LAST === b.id ? ' on' : ''}">${pmIkon(b)}<span>${esc(b.nama)}</span><span class="pmfn">${S.pmCards.filter(k => k.boardId === b.id && !pmSelesai(b, k)).length || ''}</span></a>`;
  if (laci) return `<a href="#/pm" class="${on ? 'on' : ''}">${ic('kanban')}<span>Papan Kanban</span></a><div class="nsubl">${bs.map(b => link(b, '')).join('')}<a href="#/pm/report?b=semua">${ic('chart')}<span>Laporan</span></a><a href="#" data-act="pm-board-new">${ic('plus')}<span>Papan Baru</span></a></div>`;
  return `<a href="#/pm" class="nsub${on ? ' on' : ''}" data-act="pm-fly" aria-haspopup="menu" aria-expanded="false" aria-controls="pmfly">${ic('kanban')}<span>Papan Kanban</span>${ic('right')}</a>`;
}
let PM_FLY_T = null;
function pmFlyIsi() {
  const bs = S.pmBoards || [], cur = parse().parts[0];
  return `<div class="pmfh">Papan</div>${bs.map(b => `<a role="menuitem" href="${pmUrl(b)}" class="${cur === 'pm' && !parse().parts[1] && PM_LAST === b.id ? 'on' : ''}">${pmIkon(b)}<span>${esc(b.nama)}</span><span class="pmfn">${S.pmCards.filter(k => k.boardId === b.id && !pmSelesai(b, k)).length || ''}</span></a>`).join('') || '<p class="pmfe">Belum ada board</p>'}
    <div class="pmfd"></div><a role="menuitem" href="#/pm/report?b=semua" class="${cur === 'pm' && parse().parts[1] === 'report' ? 'on' : ''}">${ic('chart')}<span>Laporan</span></a><a role="menuitem" href="#" data-act="pm-board-new">${ic('plus')}<span>Papan Baru</span></a>`;
}
function pmFlyBuka(el) {
  clearTimeout(PM_FLY_T);
  let f = document.getElementById('pmfly');
  if (!f) { f = document.createElement('div'); f.id = 'pmfly'; f.className = 'pmfly'; f.setAttribute('role', 'menu'); document.body.appendChild(f);
    f.addEventListener('mouseenter', () => clearTimeout(PM_FLY_T)); f.addEventListener('mouseleave', pmFlyNanti); f.addEventListener('click', e => { if (e.target.closest('a[href^="#/"]')) pmFlyTutup(); }); }
  const ng = NAV_GRUP.find(x => x.id === el.dataset.sub);
  f.innerHTML = ng ? grupFlyIsi(ng) : pmFlyIsi();
  const r = el.getBoundingClientRect(), side = el.closest('.side')?.getBoundingClientRect();
  f.style.left = Math.round((side ? side.right : r.right) + 6) + 'px';
  f.classList.add('open');
  f.style.top = Math.round(Math.max(8, Math.min(r.top - 8, window.innerHeight - f.offsetHeight - 8))) + 'px';
  document.querySelectorAll('.nsub.hov').forEach(x => { if (x !== el) { x.classList.remove('hov'); x.setAttribute('aria-expanded', 'false'); } });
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
  return `<div class="page-head"><div class="pmhead">${pmIkon(d)}<div><div class="eyebrow"><a href="${pmUrl(b)}">${ic('left')} Kembali ke board</a></div><h1>Atur Papan</h1><p class="muted">${esc(b.nama)} · ${n} kartu</p></div></div>
    <div class="btns"><a class="btn" href="${pmUrl(b)}" data-act="pm-d-batal" data-b="${b.id}">Batal</a><button class="btn primary" data-act="pm-d-simpan" data-b="${b.id}">Simpan perubahan</button></div></div>
  <div class="pmatur">
  ${card('Identitas board', `<div class="card-b form">
    <div class="f"><label>Nama board</label><input type="text" data-pd="nama" value="${esc(d.nama)}"></div>
    <div class="f"><label>Deskripsi</label><textarea data-pd="deskripsi" rows="2" placeholder="Untuk apa board ini dipakai">${esc(d.deskripsi || '')}</textarea></div>
    <div class="f"><label>Ikon</label><div class="pmpick">${PM_IKON.map(x => `<button type="button" class="${(d.ikon || 'kanban') === x ? 'on' : ''}" data-act="pm-d-set" data-k="ikon" data-v="${x}" aria-label="Ikon ${x}" aria-pressed="${(d.ikon || 'kanban') === x}">${ic(x)}</button>`).join('')}</div></div>
    <div class="f"><label>Warna</label><div class="pmpick">${PM_WARNA.map(([w, l]) => `<button type="button" class="pmw ${w}${(d.warna || 'teal') === w ? ' on' : ''}" data-act="pm-d-set" data-k="warna" data-v="${w}" title="${l}" aria-label="Warna ${l}" aria-pressed="${(d.warna || 'teal') === w}"></button>`).join('')}</div></div>
  </div>`)}
  ${card('Anggota board', `<div class="card-b"><p class="muted" style="margin:0 0 10px">Anggota bisa dipilih sebagai PIC kartu. Semua tim HC tetap bisa melihat board ini. Bila tidak ada yang dicentang, semua tim HC dianggap anggota.</p>
    <div class="pmmem">${pmTim().map(u => `<label class="chk pmmc"><input type="checkbox" data-pda="${u.id}" ${d.anggota.includes(u.id) ? 'checked' : ''}>${avHtml(u)}<span><b>${esc(u.nama)}</b><span class="muted">${esc(u.jabatan || '')}</span></span></label>`).join('')}</div></div>`)}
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

/* ---------- report kanban ---------- */
const PM_PER = [['bulan', 'Bulan ini'], ['bulanlalu', 'Bulan lalu'], ['3bulan', '3 bulan terakhir'], ['rentang', 'Rentang tanggal']];
function pmPeriode(q) {
  const t = dt(TODAY), awalBln = o => iso(new Date(t.getFullYear(), t.getMonth() + o, 1));
  const p = q.p || '3bulan';
  if (p === 'bulan') return { p, dari: awalBln(0), sampai: TODAY };
  if (p === 'bulanlalu') return { p, dari: awalBln(-1), sampai: addDays(awalBln(0), -1) };
  if (p === 'rentang' && q.dari && q.sampai) return { p, dari: q.dari <= q.sampai ? q.dari : q.sampai, sampai: q.dari <= q.sampai ? q.sampai : q.dari };
  return { p: p === 'rentang' ? 'rentang' : '3bulan', dari: awalBln(-2), sampai: TODAY };
}
const pmTgl = ts => iso(new Date(ts));
function pmData(q) {
  const per = pmPeriode(q), bs = q.b && q.b !== 'semua' && PMB(q.b) ? [PMB(q.b)] : S.pmBoards;
  const B = id => bs.find(b => b.id === id);
  const kartu = S.pmCards.filter(k => B(k.boardId)).map(k => { const b = B(k.boardId), selesai = pmSelesai(b, k), sAt = selesai && k.selesaiAt ? pmTgl(k.selesaiAt) : null, dAt = pmTgl(k.dibuat?.at || Date.now());
      return { k, b, selesai, sAt, dAt, kol: b.kolom.find(x => x.id === k.kolom)?.nama || '', lama: sAt ? Math.max(0, Math.round((k.selesaiAt - (k.dibuat?.at || k.selesaiAt)) / 864e5)) : null,
        telat: !selesai && k.tenggat && k.tenggat < TODAY, tepat: sAt && k.tenggat ? sAt <= k.tenggat : null }; })
    .filter(x => x.dAt <= per.sampai && (!x.selesai || (x.sAt && x.sAt >= per.dari)));
  const done = kartu.filter(x => x.sAt && x.sAt >= per.dari && x.sAt <= per.sampai), jalan = kartu.filter(x => !x.selesai), telat = jalan.filter(x => x.telat);
  const tw = done.filter(x => x.tepat !== null), avg = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : null;
  const ring = { total: kartu.length, selesai: done.length, jalan: jalan.length, telat: telat.length, tepat: tw.length ? Math.round(tw.filter(x => x.tepat).length / tw.length * 100) : null, lama: avg(done.map(x => x.lama)) };
  const ids = [...new Set(kartu.flatMap(x => x.k.pic))];
  const pic = ids.map(id => { const m = kartu.filter(x => x.k.pic.includes(id)), md = done.filter(x => x.k.pic.includes(id)), mt = md.filter(x => x.tepat !== null);
    return { id, nama: user(id).nama, aktif: m.filter(x => !x.selesai).length, selesai: md.length, telat: m.filter(x => x.telat).length, tepat: mt.length ? Math.round(mt.filter(x => x.tepat).length / mt.length * 100) : null, lama: avg(md.map(x => x.lama)) }; })
    .sort((a, b) => b.aktif + b.selesai - (a.aktif + a.selesai));
  // minggu (Senin) dari awal periode sampai akhir, maks 14 minggu terakhir
  const senin = s => { const d = dt(s); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return iso(d); };
  let w = senin(per.dari); const mg = []; while (w <= per.sampai) { mg.push(w); w = addDays(w, 7); }
  const minggu = mg.slice(-14).map(m => ({ m, dibuat: S.pmCards.filter(k => B(k.boardId) && senin(pmTgl(k.dibuat?.at || 0)) === m).length, selesai: kartu.filter(x => x.sAt && senin(x.sAt) === m).length }));
  const dekat = jalan.filter(x => x.k.tenggat && daysBetween(TODAY, x.k.tenggat) <= 7).sort((a, b) => a.k.tenggat < b.k.tenggat ? -1 : 1);
  return { per, bs, kartu, done, ring, pic, minggu, dekat };
}
function vPmReport(q) {
  const D = pmData(q), { per, bs, ring } = D, satu = bs.length === 1 && q.b && q.b !== 'semua';
  const pct = ring.total ? Math.round(ring.selesai / Math.max(1, ring.selesai + ring.jalan) * 100) : 0;
  const hari = v => v == null ? '–' : `${v.toLocaleString('id-ID', { maximumFractionDigits: 1 })} hari`;
  const persen = v => v == null ? '–' : v + '%';
  const qs = o => '#/pm/report?' + new URLSearchParams(Object.fromEntries(Object.entries({ b: q.b || 'semua', p: per.p, dari: per.p === 'rentang' ? per.dari : '', sampai: per.p === 'rentang' ? per.sampai : '', ...o }).filter(([, v]) => v))).toString();
  const bar = (v, max, cls) => `<span class="pmrb"><i class="${cls || ''}" style="width:${max ? Math.max(v ? 3 : 0, v / max * 100) : 0}%"></i></span>`;
  // progres per kolom (satu board) / per board (semua)
  const prog = satu ? (() => { const b = bs[0], n = b.kolom.map(c => ({ c, n: D.kartu.filter(x => x.k.kolom === c.id).length })), mx = Math.max(1, ...n.map(x => x.n));
      return `<div class="pmrl">${n.map(({ c, n: v }, i) => `<div class="pmrr"><span>${esc(c.nama)}${i === b.kolom.length - 1 ? ' <span class="muted">· selesai</span>' : ''}</span>${bar(v, mx, i === b.kolom.length - 1 ? 'ok' : '')}<b class="num">${v}</b></div>`).join('')}</div>`; })()
    : `<div class="pmrl">${bs.map(b => { const m = D.kartu.filter(x => x.b === b), s = D.done.filter(x => x.b === b).length, j = m.filter(x => !x.selesai).length, t = m.filter(x => x.telat).length;
        return `<div class="pmrr pmrrb"><a href="${qs({ b: b.id })}">${pmIkon(b)}<span><span class="pmrn">${esc(b.nama)}</span>${t ? `<span class="pmrx">${t} terlambat</span>` : ''}</span></a><span class="pmrb dua"><i class="ok" style="width:${s + j ? s / (s + j) * 100 : 0}%"></i></span><b class="num">${s}/${s + j}</b></div>`; }).join('') || empty('Belum ada board.')}</div>`;
  const mxW = Math.max(1, ...D.minggu.flatMap(x => [x.dibuat, x.selesai]));
  const tren = D.minggu.length ? `<div class="pmtren" role="img" aria-label="Kartu dibuat dan selesai per minggu">${D.minggu.map(x => { const d0 = dt(x.m);
      return `<div class="pmtw" data-tip="Minggu ${d0.getDate()} ${BLN[d0.getMonth()]}: ${x.dibuat} dibuat · ${x.selesai} selesai" tabindex="0"><div class="pmtb"><i class="a" style="height:${x.dibuat / mxW * 100}%"></i><i class="b" style="height:${x.selesai / mxW * 100}%"></i></div><span>${d0.getDate()} ${BLN[d0.getMonth()]}</span></div>`; }).join('')}</div>
    <div class="pmleg"><span><i class="a"></i>Dibuat</span><span><i class="b"></i>Selesai</span></div>` : empty('Tidak ada data di periode ini.');
  const mxP = Math.max(1, ...D.pic.map(p => p.aktif));
  const picT = D.pic.length ? `<div class="tw"><table class="t pmrt"><thead><tr><th>PIC</th><th>Aktif</th><th class="r">Selesai</th><th class="r">Terlambat</th><th class="r">Tepat waktu</th><th class="r">Rata-rata lama</th></tr></thead><tbody>${D.pic.map(p => `<tr><td><span class="pmrp">${avHtml(user(p.id))}${esc(p.nama)}</span></td><td><span class="pmra">${bar(p.aktif, mxP)}<b class="num">${p.aktif}</b></span></td><td class="r num">${p.selesai}</td><td class="r num">${p.telat ? `<span style="color:var(--red);font-weight:600">${p.telat}</span>` : 0}</td><td class="r num">${persen(p.tepat)}</td><td class="r num">${hari(p.lama)}</td></tr>`).join('')}</tbody></table></div>` : empty('Belum ada kartu dengan PIC.');
  const dekatT = D.dekat.length ? `<div class="tw"><table class="t"><thead><tr><th>Kartu</th>${satu ? '' : '<th>Board</th>'}<th>Kolom</th><th>PIC</th><th>Tenggat</th><th>Status</th></tr></thead><tbody>${D.dekat.map(x => { const n = daysBetween(TODAY, x.k.tenggat);
      return `<tr class="pmrlink" data-href="${pmUrl(x.b, x.k.id)}" tabindex="0"><td data-noi18n><b style="font-weight:550">${esc(x.k.judul)}</b></td>${satu ? '' : `<td>${esc(x.b.nama)}</td>`}<td>${esc(x.kol)}</td><td>${x.k.pic.map(id => esc(user(id).nama.split(' ')[0])).join(', ') || '–'}</td><td class="num">${fd(x.k.tenggat)}</td><td>${n < 0 ? `<span class="pill red">Terlambat ${-n} hari</span>` : n === 0 ? '<span class="pill amber">Hari ini</span>' : `<span class="pill amber">${n} hari lagi</span>`}</td></tr>`; }).join('')}</tbody></table></div>` : empty('Tidak ada kartu terlambat atau jatuh tempo dalam 7 hari.');
  const judulBoard = satu ? bs[0].nama : 'Semua board';
  return `<div class="page-head pmrh"><div class="pmhead">${satu ? pmIkon(bs[0]) : `<span class="pmico">${ic('chart')}</span>`}<div><div class="eyebrow"><a href="${satu ? pmUrl(bs[0]) : '#/pm'}">${ic('left')} Kembali ke board</a></div><h1>Laporan Kanban</h1><p class="muted">${esc(judulBoard)} · ${fdl(per.dari)} – ${fdl(per.sampai)}</p></div></div>
    <div class="btns pmnp"><button class="btn" data-act="pm-rep-xlsx">${ic('dl')} Unduh Excel</button><button class="btn" data-act="pm-rep-cetak">${ic('print')} Cetak / PDF</button></div></div>
  <div class="pmrf pmnp">
    <select data-pmr="b" aria-label="Board"><option value="semua">Semua board</option>${opts(S.pmBoards.map(b => [b.id, b.nama]), satu ? bs[0].id : '')}</select>
    <select data-pmr="p" aria-label="Periode">${opts(PM_PER, per.p)}</select>
    ${per.p === 'rentang' ? `<input type="date" data-pmr="dari" value="${per.dari}" aria-label="Dari"><span class="muted">s/d</span><input type="date" data-pmr="sampai" value="${per.sampai}" aria-label="Sampai">` : ''}
  </div>
  <div class="tiles pmtiles">
    ${tile('Kartu di periode', ring.total, `${ring.jalan} berjalan`)}
    ${tile('Selesai', ring.selesai, `${pct}% dari kartu periode ini`)}
    ${tile('Terlambat', ring.telat, ring.telat ? 'masih berjalan, lewat tenggat' : 'tidak ada', ring.telat ? 'down' : '')}
    ${tile('Tepat waktu', persen(ring.tepat), `rata-rata ${hari(ring.lama)} pengerjaan`)}
  </div>
  <div class="pmrg">
    ${card(satu ? 'Progres per kolom' : 'Progres per board', `<div class="card-b">${prog}</div>`, '', satu ? 'posisi kartu saat ini' : 'selesai / total')}
    ${card('Tren per minggu', `<div class="card-b">${tren}</div>`, '', 'kartu dibuat vs selesai')}
  </div>
  ${card('Beban & kinerja per PIC', picT, '', 'kartu dengan lebih dari satu PIC dihitung untuk setiap PIC')}
  ${card('Terlambat & mendekati tenggat', dekatT, '', '≤ 7 hari')}
  <p class="muted pmrfoot">Dicetak ${fdt(Date.now())} oleh ${esc(me().nama)} · Momiasi HCS</p>`;
}
document.addEventListener('change', e => { const el = e.target; if (!el.dataset.pmr) return;
  const { q } = parse(), n = { ...q, [el.dataset.pmr]: el.value };
  if (el.dataset.pmr === 'p' && el.value === 'rentang' && !n.dari) { const per = pmPeriode({ p: '3bulan' }); n.dari = per.dari; n.sampai = per.sampai; }
  if (n.p !== 'rentang') { delete n.dari; delete n.sampai; }
  go('#/pm/report?' + new URLSearchParams(n).toString()); });
let PM_XLSX = null;
const pmXlsxLib = () => PM_XLSX || (PM_XLSX = new Promise((ok, no) => { if (window.XLSX) return ok(window.XLSX); const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; s.onload = () => ok(window.XLSX); s.onerror = () => { PM_XLSX = null; no(new Error('Gagal memuat pustaka Excel, periksa koneksi internet')); }; document.head.appendChild(s); }));
Object.assign(PM_ACT, {
  'pm-report': d => { pmFlyTutup(); closePanels(); go(`#/pm/report?b=${d.b || 'semua'}`); },
  'pm-rep-cetak': () => window.print(),
  'pm-rep-xlsx': async () => {
    const { q } = parse(), D = pmData(q), satu = D.bs.length === 1 && q.b && q.b !== 'semua', r = D.ring;
    toast('Menyiapkan file Excel…');
    try {
      const X = await pmXlsxLib(), wb = X.utils.book_new(), tgl = s => s ? fdl(s) : '';
      const add = (nama, rows, w) => { const ws = X.utils.aoa_to_sheet(rows); if (w) ws['!cols'] = w.map(x => ({ wch: x })); X.utils.book_append_sheet(wb, ws, nama); };
      add('Ringkasan', [['Laporan Kanban · Momiasi HCS'], ['Board', satu ? D.bs[0].nama : 'Semua board'], ['Periode', `${tgl(D.per.dari)} – ${tgl(D.per.sampai)}`], ['Dibuat', `${fdt(Date.now())} · ${me().nama}`], [],
        ['Kartu di periode', r.total], ['Selesai', r.selesai], ['Berjalan', r.jalan], ['Terlambat', r.telat], ['Tepat waktu (%)', r.tepat ?? ''], ['Rata-rata lama pengerjaan (hari)', r.lama == null ? '' : +r.lama.toFixed(1)], [],
        ['Minggu (Senin)', 'Dibuat', 'Selesai'], ...D.minggu.map(m => [tgl(m.m), m.dibuat, m.selesai])], [32, 26, 12]);
      add('Per PIC', [['PIC', 'Aktif', 'Selesai', 'Terlambat', 'Tepat waktu (%)', 'Rata-rata lama (hari)'], ...D.pic.map(p => [p.nama, p.aktif, p.selesai, p.telat, p.tepat ?? '', p.lama == null ? '' : +p.lama.toFixed(1)])], [26, 8, 9, 10, 15, 20]);
      const fl = satu ? (D.bs[0].isian || []) : [];
      add('Daftar kartu', [['Board', 'Kartu', 'Kolom', 'Status', 'PIC', 'Label', 'Prioritas', 'Tenggat', 'Dibuat', 'Selesai', 'Lama (hari)', 'Tepat waktu', 'Checklist', ...fl.map(f => f.nama)],
        ...D.kartu.map(x => [x.b.nama, x.k.judul, x.kol, x.selesai ? 'Selesai' : x.telat ? 'Terlambat' : 'Berjalan', x.k.pic.map(id => user(id).nama).join(', '), x.k.labels.map(id => pmLbl(x.b, id)?.nama).filter(Boolean).join(', '), PM_PRIO[x.k.prio]?.[0] || '', tgl(x.k.tenggat), tgl(x.dAt), tgl(x.sAt), x.lama ?? '', x.tepat == null ? '' : x.tepat ? 'Ya' : 'Tidak', x.k.cek.length ? `${x.k.cek.filter(c => c.done).length}/${x.k.cek.length}` : '', ...fl.map(f => x.k.isian?.[f.id] ?? '')])],
        [18, 36, 16, 11, 24, 18, 10, 14, 14, 14, 10, 11, 10, ...fl.map(() => 16)]);
      add('Terlambat & dekat', [['Kartu', 'Board', 'Kolom', 'PIC', 'Tenggat', 'Sisa hari'], ...D.dekat.map(x => [x.k.judul, x.b.nama, x.kol, x.k.pic.map(id => user(id).nama).join(', '), tgl(x.k.tenggat), daysBetween(TODAY, x.k.tenggat)])], [36, 18, 16, 24, 14, 10]);
      const nm = (satu ? D.bs[0].nama : 'semua-board').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      X.writeFile(wb, `report-kanban-${nm}-${D.per.dari}_${D.per.sampai}.xlsx`);
      toast('File Excel diunduh');
    } catch (e) { toast(e.message); }
  },
});
