/* ======================= SURVEY · LEADERSHIP EXCELLENCE =======================
   HC membuka satu periode; setiap karyawan aktif yang punya atasan langsung mendapat satu tugas menilai atasannya
   (17 pertanyaan, skala 1–10). Jawaban anonim: laporan hanya menampilkan rata-rata; HC melihat siapa yang sudah/belum mengisi.
   S.ldp = periode (hanya HC), S.ldj = satu baris per penilai (penilai hanya melihat barisnya sendiri). */
const LDX_DIM = [
  { d: 'Self Awareness', a: [
    ['Emotional Self Awareness', 'Apakah atasan mampu memahami dirinya sendiri dan menyampaikan pendapat serta perasaannya secara terbuka kepada tim?'],
    ['Accurate Self Assessment', 'Apakah atasan mau menerima kritik dan saran untuk memperbaiki dirinya?'],
    ['Self Confidence', 'Apakah atasan percaya diri dalam menghadapi tugas dan tanggung jawab yang sulit?']] },
  { d: 'Self Management', a: [
    ['Emotional Self Control', 'Apakah atasan mampu tetap tenang saat menghadapi tekanan atau masalah pekerjaan?'],
    ['Transparency', 'Apakah atasan mau mengakui kesalahan yang dilakukannya secara terbuka?'],
    ['Adaptability', 'Apakah atasan mampu menyesuaikan diri ketika ada perubahan atau tantangan baru dalam pekerjaan?'],
    ['Achievement', 'Apakah atasan menetapkan target kerja yang jelas dan menantang bagi dirinya maupun tim?'],
    ['Initiative', 'Apakah atasan aktif mencari peluang dan memberikan ide baru untuk meningkatkan hasil kerja?'],
    ['Optimism', 'Apakah atasan mampu melihat sisi positif dari masalah dan tetap memberikan semangat kepada tim?']] },
  { d: 'Social Awareness', a: [
    ['Empathy', 'Apakah atasan mau mendengarkan dan memahami pendapat serta kesulitan anggota tim?'],
    ['Organizational Awareness', 'Apakah atasan memahami aturan, nilai, dan budaya yang berlaku di perusahaan?']] },
  { d: 'Social Management', a: [
    ['Inspirational Leadership', 'Apakah atasan mampu memberikan semangat dan arahan agar tim memiliki tujuan kerja yang sama?'],
    ['Influence', 'Apakah atasan mampu meyakinkan tim untuk mendukung ide atau rencana kerja yang dibuat?'],
    ['Developing Others', 'Apakah atasan memberikan arahan dan masukan yang membantu anggota tim berkembang?'],
    ['Change Catalyst', 'Apakah atasan mampu mengajak tim menerima dan menjalankan perubahan di lingkungan kerja?'],
    ['Conflict Management', 'Apakah atasan mampu menyelesaikan perselisihan antaranggota tim dengan adil?'],
    ['Teamwork and Collaboration', 'Apakah atasan mampu membangun kerja sama dan mengajak seluruh anggota tim mencapai target bersama?']] }
];
/* daftar datar 17 pertanyaan: {i, d (index dimensi), aspek, q} */
const LDX_Q = LDX_DIM.flatMap((D, d) => D.a.map(([aspek, q]) => ({ d, aspek, q }))).map((x, i) => ({ ...x, i }));

const LP = id => S.ldp.find(p => p.id === id);
const ldxJwb = p => S.ldj.filter(j => j.periodeId === p.id && !j.hapus);
/* karyawan aktif yang ikut menilai: punya akun, punya atasan langsung yang juga masih aktif; driver tidak ikut */
const ldxPeserta = () => S.users.filter(u => !sudahKeluar(u) && u.akun !== 'menunggu' && u.posisi !== 'Driver' && u.role !== 'driver'
  && u.atasan && u.atasan !== u.id && user(u.atasan) && !sudahKeluar(user(u.atasan)));

/* rata-rata dari baris jawaban yang sudah terisi */
function ldxNilai(isi) {
  if (!isi.length) return { n: 0, avg: null, q: LDX_Q.map(() => null), dim: LDX_DIM.map(() => null) };
  const q = LDX_Q.map(x => avg(isi.map(j => j.s[x.i])));
  return { n: isi.length, q, dim: LDX_DIM.map((_, d) => avg(LDX_Q.filter(x => x.d === d).map(x => q[x.i]))), avg: avg(q) };
}
function ldxHasil(p) {
  const js = ldxJwb(p), isi = js.filter(j => j.s);
  const per = [...new Set(js.map(j => j.target))].map(t => { const tj = js.filter(j => j.target === t);
    return { uid: t, tot: tj.length, ...ldxNilai(tj.filter(j => j.s)) }; })
    .sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1) || user(a.uid).nama.localeCompare(user(b.uid).nama));
  return { js, tot: js.length, lewat: p.batas < TODAY, selesai: js.length > 0 && isi.length === js.length, per, ...ldxNilai(isi) };
}
const ldxPill = h => h.selesai ? '<span class="pill teal">Selesai</span>' : h.lewat ? '<span class="pill red">Lewat batas</span>' : '<span class="pill amber">Berjalan</span>';
const ldxPct = (n, t) => t ? Math.round(n / t * 100) + '%' : '–';

/* ---------- daftar survey (HC) ---------- */
function vLdxList() {
  if (!isHCGA()) return noAccess();
  const rows = S.ldp.slice().sort((a, b) => b.at - a.at);
  return `<div class="page-head"><div><div class="eyebrow">Pembelajaran & Pengembangan</div><h1>Survey</h1><p class="muted">Survey Leadership Excellence: karyawan menilai atasan langsungnya pada ${LDX_DIM.length} dimensi dan ${LDX_Q.length} aspek, skala 1–10. Jawaban anonim.</p></div><div class="btns"><a class="btn primary" href="#/lnd-survey/baru">${ic('plus')} Buka periode</a></div></div>
  ${card('Leadership Excellence', rows.length ? `<div class="tw"><table class="t"><thead><tr><th>Periode</th><th class="r">Terisi</th><th class="hide-sm">Batas</th><th class="r">Rata-rata</th><th>Status</th></tr></thead><tbody>${rows.map(p => { const h = ldxHasil(p);
    return `<tr class="click" data-href="#/lnd-survey/${p.id}"><td><b>${esc(p.judul)}</b><div class="faint" style="font-size:12px">${h.per.length} atasan dinilai</div></td><td class="r num">${h.n}/${h.tot}</td><td class="hide-sm">${fd(p.batas)}</td><td class="r num">${h.avg != null ? `<b>${f1(h.avg)}</b> / 10` : '–'}</td><td>${ldxPill(h)}</td></tr>`; }).join('')}</tbody></table></div>` : empty('Belum ada periode. Klik <b>Buka periode</b> untuk mengirim survey ke semua karyawan.'), '', 'per periode')}`;
}

/* ---------- buka periode ---------- */
function vLdxBaru() {
  if (!isHCGA()) return noAccess();
  const ps = ldxPeserta(), at = [...new Set(ps.map(u => u.atasan))].map(id => ({ u: user(id), n: ps.filter(x => x.atasan === id).length })).sort((a, b) => a.u.nama.localeCompare(b.u.nama));
  const bln = new Date().getMonth() < 6 ? 1 : 2;
  return `<a class="back" href="#/lnd-survey">${ic('left')} Survey</a>
  <div class="page-head"><div><h1>Buka periode Leadership Excellence</h1><p class="muted">Setiap karyawan mendapat tugas menilai atasan langsungnya di <b>Tugas Saya</b>, sekali per periode.</p></div></div>
  <form class="card" style="max-width:820px" data-form="ldxbaru" novalidate><div class="card-b form">
    <div class="fgrid">
      <div class="f"><label>Nama periode</label><input name="judul" value="Semester ${bln} ${new Date().getFullYear()}" maxlength="60"></div>
      <div class="f"><label>Batas pengisian</label><input type="date" name="batas" value="${addDays(TODAY, 14)}" min="${TODAY}"></div>
    </div>
    <div class="alert info"><b>${ps.length} karyawan</b> akan menilai <b>${at.length} atasan</b>. Karyawan tanpa atasan langsung, driver, dan akun yang belum aktif tidak ikut.</div>
    ${at.length ? `<div class="tw"><table class="t"><thead><tr><th>Atasan yang dinilai</th><th class="r">Penilai</th></tr></thead><tbody>${at.map(x => `<tr><td>${userCell(x.u.id)}</td><td class="r num">${x.n}</td></tr>`).join('')}</tbody></table></div>` : ''}
    <div id="formErr"></div><div class="form-foot"><a class="btn" href="#/lnd-survey">Batal</a>${ps.length ? '<button class="btn primary">Kirim ke karyawan</button>' : ''}</div>
  </div></form>`;
}

/* ---------- laporan periode (HC, anonim) ---------- */
/* tabel semua aspek dikelompokkan per dimensi; v = nilai per pertanyaan, dim = nilai per dimensi */
function ldxAspekTbl(v, dim) {
  return `<div class="tw"><table class="t r360"><thead><tr><th>Dimensi / aspek</th><th class="r">Rata-rata</th></tr></thead><tbody>${LDX_DIM.map((D, d) => `<tr class="a3g"><td>${esc(D.d)}</td><td class="r">${a360Cell(dim[d])}</td></tr>${LDX_Q.filter(x => x.d === d).map(x => `<tr><td><span class="qn sm">${x.i + 1}</span><span class="ni"><b>${esc(x.aspek)}</b> · <span class="muted">${esc(x.q)}</span></span></td><td class="r"><span class="muted">${v[x.i] != null ? f1(v[x.i]) : '–'}</span></td></tr>`).join('')}`).join('')}</tbody></table></div>`;
}
function ldxStatus(js, q, base) {
  const belum = js.filter(j => !j.s), sudah = js.filter(j => j.s), f = q.st === 'sudah' ? 'sudah' : 'belum', list = f === 'sudah' ? sudah : belum;
  const tabs = `<div class="tabs" style="margin:0 16px">${[['belum', 'Belum mengisi', belum.length], ['sudah', 'Sudah mengisi', sudah.length]].map(([k, l, n]) => `<a href="${base}${base.includes('?') ? '&' : '?'}st=${k}" class="${f === k ? 'on' : ''}">${l} <span class="c${k === 'belum' && n ? ' due' : ''}">${n}</span></a>`).join('')}</div>`;
  return card('Status pengisian', tabs + (list.length ? `<div class="list">${list.slice().sort((a, b) => user(a.uid).nama.localeCompare(user(b.uid).nama)).map(j => `<div class="row" style="cursor:default"><span class="rm"><span class="rt">${esc(user(j.uid).nama)}</span><span class="rs">${esc(user(j.uid).dept || '')} · menilai ${esc(user(j.target).nama)}</span></span><span class="rr">${j.s ? `<span class="faint" style="font-size:12px">${fdt(j.at)}</span><span class="pill teal">Sudah</span>` : '<span class="pill amber">Belum</span>'}</span></div>`).join('')}</div>` : empty(f === 'belum' ? 'Semua karyawan sudah mengisi.' : 'Belum ada yang mengisi.')), '', 'nilai per orang tidak ditampilkan');
}
function vLdxReport(id, q = {}) {
  const p = LP(id); if (!p) return notFound();
  if (!isHCGA()) return noAccess();
  const h = ldxHasil(p), belum = h.js.filter(j => !j.s).length;
  const btns = `<div class="btns"><button class="btn danger" data-act="ldx-hapus" data-id="${p.id}">${ic('trash')} Hapus survey</button><button class="btn" data-act="ldx-batas" data-id="${p.id}">Ubah batas</button>${belum ? `<button class="btn primary" data-act="ldx-ingat" data-id="${p.id}">${ic('bell')} Ingatkan ${belum} karyawan</button>` : ''}</div>`;
  if (q.a) {   // detail satu atasan
    const t = h.per.find(x => x.uid === q.a); if (!t) return notFound();
    const u = user(t.uid), js = h.js.filter(j => j.target === t.uid);
    return `<a class="back" href="#/lnd-survey/${p.id}">${ic('left')} ${esc(p.judul)}</a>
    <div class="page-head"><div><div class="eyebrow">Leadership Excellence · ${esc(p.judul)}</div><h1>${esc(u.nama)}</h1><p class="muted">${esc(u.jabatan || '')}${u.dept ? ' · ' + esc(u.dept) : ''} · dinilai oleh ${t.tot} anggota tim</p></div></div>
    <div class="tiles">${tile('Rata-rata', t.avg != null ? f1(t.avg) + ' / 10' : '–', `${t.n} dari ${t.tot} penilai`)}${LDX_DIM.map((D, d) => tile(D.d, t.dim[d] != null ? f1(t.dim[d]) : '–')).join('')}</div>
    ${card('Hasil per aspek', t.n ? ldxAspekTbl(t.q, t.dim) : empty('Belum ada anggota tim yang mengisi.'), '', `${t.n}/${t.tot} penilai · skala 1–10 · anonim`)}
    ${ldxStatus(js, q, `#/lnd-survey/${p.id}?a=${t.uid}`)}`;
  }
  const lemah = h.n ? LDX_DIM.map((D, d) => ({ D, v: h.dim[d] })).sort((a, b) => a.v - b.v)[0] : null;
  return `<a class="back" href="#/lnd-survey">${ic('left')} Survey</a>
  <div class="page-head"><div><div class="eyebrow">Leadership Excellence</div><h1>${esc(p.judul)}</h1><p class="muted">Dibuka ${fd(p.mulai)} · batas ${fd(p.batas)} ${ldxPill(h)}</p></div>${btns}</div>
  <div class="tiles">${tile('Partisipasi', ldxPct(h.n, h.tot), `${h.n} dari ${h.tot} karyawan`)}${tile('Rata-rata perusahaan', h.avg != null ? f1(h.avg) + ' / 10' : '–', `${h.per.length} atasan dinilai`)}${tile('Dimensi terendah', lemah ? esc(lemah.D.d) : '–', lemah ? f1(lemah.v) + ' / 10' : '')}</div>
  ${card('Per atasan', h.per.length ? `<div class="tw"><table class="t"><thead><tr><th>Atasan</th><th class="r">Terisi</th>${LDX_DIM.map(D => `<th class="r hide-sm">${esc(D.d)}</th>`).join('')}<th class="r">Rata-rata</th></tr></thead><tbody>${h.per.map(t => `<tr class="click" data-href="#/lnd-survey/${p.id}?a=${t.uid}"><td>${userCell(t.uid)}</td><td class="r num">${t.n}/${t.tot}</td>${t.dim.map(v => `<td class="r hide-sm">${a360Cell(v)}</td>`).join('')}<td class="r num">${t.avg != null ? `<b>${f1(t.avg)}</b>` : '–'}</td></tr>`).join('')}</tbody></table></div>` : empty('Tidak ada atasan di periode ini.'), '', 'klik untuk melihat per aspek')}
  ${card('Hasil per aspek · semua atasan', h.n ? ldxAspekTbl(h.q, h.dim) : empty('Belum ada karyawan yang mengisi.'), '', `${h.n} penilai · skala 1–10`)}
  ${ldxStatus(h.js, q, `#/lnd-survey/${p.id}`)}`;
}

/* ---------- form penilai ---------- */
function vLdxIsi(id) {
  const j = S.ldj.find(x => x.id === id), m = me();
  if (!j || j.uid !== m.id || j.hapus) return noAccess();
  const u = user(j.target), lihat = !!j.s;
  return `<a class="back" href="#/lnd-tugas${lihat ? '?f=riwayat' : ''}">${ic('left')} Tugas saya</a>
  <div class="page-head"><div><div class="eyebrow">Survey Leadership Excellence · ${esc(j.judul)}</div><h1>Penilaian untuk ${esc(u.nama)}</h1><p class="muted">Seberapa sesuai setiap pernyataan dengan atasan Anda sehari-hari?</p></div></div>
  <form class="card${lihat ? ' isilihat' : ''}" data-form="ldxisi" data-id="${j.id}" style="max-width:820px"><fieldset class="card-b form"${lihat ? ' disabled' : ''}>
    ${lihat ? `<div class="alert info">Terkirim ${fdt(j.at)}. Jawaban tidak bisa diubah lagi.</div>` : `<div class="alert info">Survey ini <b>anonim</b>. Atasan Anda tidak bisa melihat jawaban ini; HC hanya melihat rata-rata dari seluruh anggota tim.</div>`}
    <dl class="d"><dt>Atasan</dt><dd>${esc(u.nama)}${u.jabatan ? ' · ' + esc(u.jabatan) : ''}</dd><dt>Divisi</dt><dd>${esc(u.dept || '–')}</dd><dt>Batas pengisian</dt><dd>${fd(j.batas)}${j.batas < TODAY && !j.s ? ' · <span class="pill red">lewat batas, masih bisa diisi</span>' : ''}</dd></dl>
    <div class="scalehint"><span>1 = sangat tidak sesuai</span><span>10 = sangat sesuai</span></div>
    ${LDX_DIM.map((D, d) => `<fieldset class="fs"><div class="fs-t">${esc(D.d)}</div>${LDX_Q.filter(x => x.d === d).map(x => `<div class="sq"><div class="sqt"><span class="qn">${x.i + 1}</span><span><span class="ldxa">${esc(x.aspek)}</span>${esc(x.q)}</span></div>${scaleInput('s' + x.i, 10)}</div>`).join('')}</fieldset>`).join('')}
    ${lihat ? '' : `<div id="formErr"></div><div class="form-foot"><a class="btn" href="#/lnd-tugas">Nanti</a><button class="btn primary">Kirim penilaian</button></div>`}
  </fieldset></form>`;
}
/* tugas di Tugas Saya */
function ldxTasks() {
  const m = me();
  return S.ldj.filter(j => j.uid === m.id && !j.s && !j.hapus).map(j => ({ title: `Leadership Excellence · ${user(j.target).nama}`, sub: `${j.judul} · batas ${fd(j.batas)}${j.batas < TODAY ? ' (lewat)' : ''}`, href: `#/isi-lead/${j.id}`, btn: 'Isi survey' }));
}

const LDX_ACT = {
  'ldx-hapus': d => { const p = LP(d.id); if (!p) return; const js = ldxJwb(p), n = js.filter(j => j.s).length;
    modal(`Hapus survey ${esc(p.judul)}?`, `<p style="margin:0">Periode ini beserta <b>${n} jawaban</b> yang sudah masuk akan dihapus permanen dan tidak bisa dikembalikan. Tugas karyawan yang belum mengisi (${js.length - n} orang) juga ikut hilang.</p>`, 'Hapus permanen', () => {
      (async () => { for (const j of S.ldj.filter(j => j.periodeId === p.id)) await hapusData('ldj', j.id); await hapusData('ldp', p.id); })()
        .then(() => { save(); go('#/lnd-survey'); toast('Survey dihapus'); }).catch(e => { toast(e.message); rerender(); }); }, true); },
  'ldx-ingat': d => { const p = LP(d.id), b = ldxJwb(p).filter(j => !j.s);
    b.forEach(j => notify(j.uid, `Pengingat: isi survey Leadership Excellence untuk ${user(j.target).nama}, batas ${fd(j.batas)}`, `#/isi-lead/${j.id}`));
    addLog(p, 'Mengingatkan karyawan', `${b.length} orang`); save(); rerender(); toast(`Pengingat terkirim ke ${b.length} karyawan`); },
  'ldx-batas': d => { const p = LP(d.id);
    modal('Ubah batas pengisian', `<div class="f"><label>Batas baru</label><input type="date" name="batas" value="${p.batas}" min="${TODAY}"></div>`, 'Simpan', F => {
      const b = F.get('batas'); if (!b) { toast('Pilih tanggal'); return false; }
      p.batas = b; ldxJwb(p).forEach(j => { j.batas = b; }); addLog(p, 'Mengubah batas pengisian', fd(b)); rerender(); toast('Batas diubah'); }); }
};
const LDX_FORMS = {
  ldxbaru: F => {
    const judul = (F.get('judul') || '').trim(), batas = F.get('batas'), ps = ldxPeserta(), err = [];
    if (!judul) err.push('Isi nama periode.');
    if (!batas || batas < TODAY) err.push('Batas pengisian minimal hari ini.');
    if (S.ldp.some(p => p.judul.toLowerCase() === judul.toLowerCase())) err.push('Nama periode sudah dipakai.');
    if (!ps.length) err.push('Tidak ada karyawan yang bisa menilai.');
    if (err.length) { $('#formErr').innerHTML = `<div class="alert">${err.join('<br>')}</div>`; return; }
    const p = { id: 'lp' + uid(), judul, mulai: TODAY, batas, at: Date.now(), by: me().id, log: [] };
    addLog(p, 'Membuka periode', `${ps.length} karyawan`); S.ldp.push(p);
    ps.forEach(u => { const j = { id: 'lj' + uid(), periodeId: p.id, judul, uid: u.id, target: u.atasan, batas, s: null, at: null };
      S.ldj.push(j); notify(u.id, `Tugas baru: survey Leadership Excellence untuk atasan Anda, ${user(u.atasan).nama} (batas ${fd(batas)})`, `#/isi-lead/${j.id}`); });
    save(); go(`#/lnd-survey/${p.id}`); toast(`Survey terkirim ke ${ps.length} karyawan`);
  },
  ldxisi: (F, f) => {
    const j = S.ldj.find(x => x.id === f.dataset.id); if (!j || j.s) return;
    const s = LDX_Q.map(x => +F.get('s' + x.i) || null), miss = s.map((v, i) => v ? null : i + 1).filter(Boolean);
    if (miss.length) { $('#formErr').innerHTML = `<div class="alert">Belum dinilai: pertanyaan ${miss.join(', ')}.</div>`; return; }
    Object.assign(j, { s, at: Date.now() });
    save(); go('#/lnd-tugas'); toast('Terima kasih, penilaian terkirim');
  }
};

/* data contoh prototype: satu periode berjalan; sebagian karyawan sudah mengisi, Rina (u1) belum supaya tugasnya terlihat */
function ldxSeed(users, now, D) {
  const ps = users.filter(u => u.atasan && u.atasan !== u.id && u.posisi !== 'Driver' && u.role !== 'driver' && u.akun !== 'nonaktif' && users.some(x => x.id === u.atasan));
  const batas = new Date(now + 9 * D).toISOString().slice(0, 10), judul = 'Semester 2 2026';
  const p = { id: 'lp1', judul, mulai: new Date(now - 5 * D).toISOString().slice(0, 10), batas, at: now - 5 * D, by: 'u3', log: [] };
  const ldj = ps.map((u, k) => {
    const isi = u.id !== 'u1' && k % 3 !== 2, base = 6 + (u.atasan.charCodeAt(u.atasan.length - 1) % 3);
    return { id: 'lj' + (k + 1), periodeId: p.id, judul, uid: u.id, target: u.atasan, batas, at: isi ? now - (k % 4 + 1) * D : null,
      s: isi ? Array.from({ length: 17 }, (_, i) => Math.max(1, Math.min(10, base + ((i * 7 + k * 3) % 5) - 1 - (i >= 11 && i <= 12 ? 2 : 0)))) : null };
  });
  return { ldp: [p], ldj };
}
