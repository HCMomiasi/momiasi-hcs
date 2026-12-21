/* ======================= SURVEY · LEADERSHIP EXCELLENCE =======================
   HC membuka periode dan memilih atasan yang bisa dinilai, lalu membagikan satu link form publik (#/survey/:id).
   Siapa pun bisa mengisi tanpa akun HCS: menulis nama, memilih atasan, menjawab 17 pertanyaan (skala 1–10).
   HC melihat rata-rata dan rekap nama + atasan yang dinilai; nilai per orang tidak ditampilkan.
   S.ldp = periode (hanya HC), S.ldj = satu baris per penilaian (data.publik = true untuk isian form publik). */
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
/* calon atasan yang dinilai: akun aktif (bukan driver) yang punya bawahan aktif, atau level Supervisor ke atas */
const LDX_LEVEL = ['Supervisor', 'Koordinator', 'Manager', 'Direktur'];
function ldxKandidat() {
  const ada = u => u && !sudahKeluar(u) && u.akun !== 'menunggu' && u.posisi !== 'Driver' && u.role !== 'driver';
  const punyaTim = new Set(S.users.filter(u => ada(u) && u.atasan && u.atasan !== u.id).map(u => u.atasan));
  return S.users.filter(u => ada(u) && (punyaTim.has(u.id) || LDX_LEVEL.includes(u.level))).map(u => ({ u, tim: punyaTim.has(u.id) }))
    .sort((a, b) => a.u.nama.localeCompare(b.u.nama));
}
const ldxNama = j => j.nama || user(j.uid)?.nama || '–';
const ldxLink = p => `${situsHCS()}#/survey/${p.id}`;

/* rata-rata dari baris jawaban yang sudah terisi */
function ldxNilai(isi) {
  if (!isi.length) return { n: 0, avg: null, q: LDX_Q.map(() => null), dim: LDX_DIM.map(() => null) };
  const q = LDX_Q.map(x => avg(isi.map(j => j.s[x.i])));
  return { n: isi.length, q, dim: LDX_DIM.map((_, d) => avg(LDX_Q.filter(x => x.d === d).map(x => q[x.i]))), avg: avg(q) };
}
function ldxHasil(p) {
  const js = ldxJwb(p), isi = js.filter(j => j.s), tugas = js.filter(j => !j.publik && !j.open);   // tugas = baris lama dari Tugas Saya
  const ids = [...new Set([...(p.targets || []), ...js.map(j => j.target)])].filter(id => user(id)?.id);
  const per = ids.map(t => ({ uid: t, ...ldxNilai(isi.filter(j => j.target === t)) }))
    .sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1) || user(a.uid).nama.localeCompare(user(b.uid).nama));
  return { js, isi, per, orang: new Set(isi.map(j => ldxNama(j).toLowerCase())).size, lewat: p.batas < TODAY,
    tugasBelum: tugas.filter(j => !j.s), ...ldxNilai(isi) };
}
const ldxPill = (p, h) => !p.terbuka ? '<span class="pill gray">Form ditutup</span>' : h.lewat ? '<span class="pill red">Lewat batas</span>' : '<span class="pill teal">Dibuka</span>';

/* ---------- daftar survey (HC) ---------- */
function vLdxList() {
  if (!isHCGA()) return noAccess();
  const rows = S.ldp.slice().sort((a, b) => b.at - a.at);
  return `<div class="page-head"><div><div class="eyebrow">Pembelajaran & Pengembangan</div><h1>Survey</h1><p class="muted">Survey Leadership Excellence lewat form publik: siapa pun bisa mengisi tanpa akun HCS, memilih atasan yang dinilai, ${LDX_DIM.length} dimensi dan ${LDX_Q.length} aspek, skala 1–10. Nilai per orang tidak ditampilkan.</p></div><div class="btns"><a class="btn primary" href="#/lnd-survey/baru">${ic('plus')} Buka periode</a></div></div>
  ${card('Leadership Excellence', rows.length ? `<div class="tw"><table class="t"><thead><tr><th>Periode</th><th class="r">Penilaian</th><th class="hide-sm">Batas</th><th class="r">Rata-rata</th><th>Status</th></tr></thead><tbody>${rows.map(p => { const h = ldxHasil(p);
    return `<tr class="click" data-href="#/lnd-survey/${p.id}"><td><b>${esc(p.judul)}</b><div class="faint" style="font-size:12px">${h.per.length} atasan</div></td><td class="r num">${h.n}</td><td class="hide-sm">${fd(p.batas)}</td><td class="r num">${h.avg != null ? `<b>${f1(h.avg)}</b> / 10` : '–'}</td><td>${ldxPill(p, h)}</td></tr>`; }).join('')}</tbody></table></div>` : empty('Belum ada periode. Klik <b>Buka periode</b>, pilih atasan yang dinilai, lalu bagikan link form-nya.'), '', 'per periode')}`;
}

/* ---------- buka periode: pilih atasan yang bisa dinilai ---------- */
function vLdxBaru() {
  if (!isHCGA()) return noAccess();
  const ks = ldxKandidat(), bln = new Date().getMonth() < 6 ? 1 : 2;
  return `<a class="back" href="#/lnd-survey">${ic('left')} Survey</a>
  <div class="page-head"><div><h1>Buka periode Leadership Excellence</h1><p class="muted">Setelah dibuka, Anda mendapat satu link form publik. Siapa pun yang membuka link bisa mengisi tanpa akun HCS: menulis nama, memilih atasan, lalu menilai.</p></div></div>
  <form class="card" style="max-width:820px" data-form="ldxbaru" novalidate><div class="card-b form">
    <div class="fgrid">
      <div class="f"><label>Nama periode</label><input name="judul" value="Semester ${bln} ${new Date().getFullYear()}" maxlength="60"></div>
      <div class="f"><label>Batas pengisian</label><input type="date" name="batas" value="${addDays(TODAY, 14)}" min="${TODAY}"></div>
    </div>
    <div class="f full"><label>Atasan yang bisa dinilai</label><span class="hint">Tercentang otomatis: yang punya anggota tim aktif. Nama, jabatan, dan divisi atasan yang dipilih akan terlihat di form publik.</span></div>
    ${ks.length ? `<div class="tw"><table class="t"><thead><tr><th style="width:36px"><input type="checkbox" data-ldxsemua checked aria-label="Pilih semua"></th><th>Atasan</th><th class="r hide-sm">Anggota tim</th></tr></thead><tbody>${ks.map(({ u, tim }) => `<tr><td><input type="checkbox" name="t" value="${u.id}"${tim ? ' checked' : ''} aria-label="${esc(u.nama)}"></td><td>${userCell(u.id)}</td><td class="r num hide-sm">${S.users.filter(x => x.atasan === u.id && !sudahKeluar(x)).length || '–'}</td></tr>`).join('')}</tbody></table></div>` : empty('Belum ada atasan di data karyawan.')}
    <div id="formErr"></div><div class="form-foot"><a class="btn" href="#/lnd-survey">Batal</a>${ks.length ? '<button class="btn primary">Buka periode</button>' : ''}</div>
  </div></form>`;
}

/* ---------- laporan periode (HC) ---------- */
/* tabel semua aspek dikelompokkan per dimensi; v = nilai per pertanyaan, dim = nilai per dimensi */
function ldxAspekTbl(v, dim) {
  return `<div class="tw"><table class="t r360"><thead><tr><th>Dimensi / aspek</th><th class="r">Rata-rata</th></tr></thead><tbody>${LDX_DIM.map((D, d) => `<tr class="a3g"><td>${esc(D.d)}</td><td class="r">${a360Cell(dim[d])}</td></tr>${LDX_Q.filter(x => x.d === d).map(x => `<tr><td><span class="qn sm">${x.i + 1}</span><span class="ni"><b>${esc(x.aspek)}</b> · <span class="muted">${esc(x.q)}</span></span></td><td class="r"><span class="muted">${v[x.i] != null ? f1(v[x.i]) : '–'}</span></td></tr>`).join('')}`).join('')}</tbody></table></div>`;
}
/* rekap pengisi: nama + atasan yang dinilai + waktu; nilai per orang tidak ditampilkan */
function ldxPengisi(isi, satu) {
  const L = isi.slice().sort((a, b) => b.at - a.at);
  return card('Rekap pengisi', L.length ? `<div class="tw"><table class="t"><thead><tr><th>Nama pengisi</th>${satu ? '' : '<th>Atasan yang dinilai</th>'}<th class="r">Dikirim</th></tr></thead><tbody>${L.map(j => `<tr><td><b>${esc(ldxNama(j))}</b></td>${satu ? '' : `<td>${esc(user(j.target).nama)}</td>`}<td class="r num">${fdt(j.at)}</td></tr>`).join('')}</tbody></table></div>` : empty('Belum ada yang mengisi.'), '', `${L.length} penilaian · nilai per orang tidak ditampilkan`);
}
function ldxLinkCard(p) {
  if (!p.terbuka) return card('Form publik', `<div class="card-b muted">Form sedang ditutup; link tidak bisa dipakai untuk mengisi. Buka lagi bila periode ini masih berjalan.</div>`, `<button class="btn sm primary" data-act="ldx-terbuka" data-id="${p.id}" data-on="1">Buka form</button>`);
  return card('Form publik', `<div class="card-b"><p class="muted" style="margin:0 0 10px">Bagikan link ini lewat WhatsApp atau email. Siapa pun yang membukanya bisa mengisi tanpa akun HCS: menulis nama, memilih atasan, lalu menilai.</p>
    <div class="ldxlink"><input readonly value="${esc(ldxLink(p))}" aria-label="Link form"><button class="btn sm primary" data-act="ldx-salin" data-id="${p.id}">Salin link</button><a class="btn sm" href="#/survey/${p.id}" target="_blank" rel="noopener">Lihat form</a></div></div>`,
    `<button class="btn sm" data-act="ldx-terbuka" data-id="${p.id}" data-on="0">Tutup form</button>`, p.batas < TODAY ? 'lewat batas, form tidak menerima isian' : `dibuka sampai ${fd(p.batas)}`);
}
function vLdxReport(id, q = {}) {
  const p = LP(id); if (!p) return notFound();
  if (!isHCGA()) return noAccess();
  const h = ldxHasil(p);
  const btns = `<div class="btns"><button class="btn danger" data-act="ldx-hapus" data-id="${p.id}">${ic('trash')} Hapus survey</button><button class="btn" data-act="ldx-batas" data-id="${p.id}">Ubah batas</button>${h.tugasBelum.length ? `<button class="btn" data-act="ldx-ingat" data-id="${p.id}">${ic('bell')} Ingatkan ${h.tugasBelum.length} karyawan</button>` : ''}</div>`;
  if (q.a) {   // detail satu atasan
    const t = h.per.find(x => x.uid === q.a); if (!t) return notFound();
    const u = user(t.uid);
    return `<a class="back" href="#/lnd-survey/${p.id}">${ic('left')} ${esc(p.judul)}</a>
    <div class="page-head"><div><div class="eyebrow">Leadership Excellence · ${esc(p.judul)}</div><h1>${esc(u.nama)}</h1><p class="muted">${esc(u.jabatan || '')}${u.dept ? ' · ' + esc(u.dept) : ''} · ${t.n} penilaian</p></div></div>
    <div class="tiles">${tile('Rata-rata', t.avg != null ? f1(t.avg) + ' / 10' : '–', `${t.n} penilai`)}${LDX_DIM.map((D, d) => tile(D.d, t.dim[d] != null ? f1(t.dim[d]) : '–')).join('')}</div>
    ${card('Hasil per aspek', t.n ? ldxAspekTbl(t.q, t.dim) : empty('Belum ada yang menilai atasan ini.'), '', `${t.n} penilai · skala 1–10`)}
    ${ldxPengisi(h.isi.filter(j => j.target === t.uid), true)}`;
  }
  const lemah = h.n ? LDX_DIM.map((D, d) => ({ D, v: h.dim[d] })).sort((a, b) => a.v - b.v)[0] : null;
  return `<a class="back" href="#/lnd-survey">${ic('left')} Survey</a>
  <div class="page-head"><div><div class="eyebrow">Leadership Excellence</div><h1>${esc(p.judul)}</h1><p class="muted">Dibuka ${fd(p.mulai)} · batas ${fd(p.batas)} ${ldxPill(p, h)}</p></div>${btns}</div>
  <div class="tiles">${tile('Penilaian masuk', String(h.n), `dari ${h.orang} orang`)}${tile('Rata-rata perusahaan', h.avg != null ? f1(h.avg) + ' / 10' : '–', `${h.per.filter(t => t.n).length} dari ${h.per.length} atasan sudah dinilai`)}${tile('Dimensi terendah', lemah ? esc(lemah.D.d) : '–', lemah ? f1(lemah.v) + ' / 10' : '')}</div>
  ${ldxLinkCard(p)}
  ${card('Per atasan', h.per.length ? `<div class="tw"><table class="t"><thead><tr><th>Atasan</th><th class="r">Penilai</th>${LDX_DIM.map(D => `<th class="r hide-sm">${esc(D.d)}</th>`).join('')}<th class="r">Rata-rata</th></tr></thead><tbody>${h.per.map(t => `<tr class="click" data-href="#/lnd-survey/${p.id}?a=${t.uid}"><td>${userCell(t.uid)}</td><td class="r num">${t.n}</td>${t.dim.map(v => `<td class="r hide-sm">${a360Cell(v)}</td>`).join('')}<td class="r num">${t.avg != null ? `<b>${f1(t.avg)}</b>` : '–'}</td></tr>`).join('')}</tbody></table></div>` : empty('Tidak ada atasan di periode ini.'), '', 'klik untuk melihat per aspek')}
  ${card('Hasil per aspek · semua atasan', h.n ? ldxAspekTbl(h.q, h.dim) : empty('Belum ada yang mengisi.'), '', `${h.n} penilaian · skala 1–10`)}
  ${ldxPengisi(h.isi)}`;
}

/* ---------- pertanyaan (dipakai form publik & form lama di Tugas Saya) ---------- */
const ldxSoal = () => `<div class="scalehint"><span>1 = sangat tidak sesuai</span><span>10 = sangat sesuai</span></div>
  ${LDX_DIM.map((D, d) => `<fieldset class="fs"><div class="fs-t">${esc(D.d)}</div>${LDX_Q.filter(x => x.d === d).map(x => `<div class="sq"><div class="sqt"><span class="qn">${x.i + 1}</span><span><span class="ldxa">${esc(x.aspek)}</span>${esc(x.q)}</span></div>${scaleInput('s' + x.i, 10)}</div>`).join('')}</fieldset>`).join('')}`;
const ldxAmbil = F => { const s = LDX_Q.map(x => +F.get('s' + x.i) || null); return { s, miss: s.map((v, i) => v ? null : i + 1).filter(Boolean) }; };

/* ---------- form publik #/survey/:id (tanpa login) ---------- */
/* info form: lokal dari S; di cloud diganti RPC lead_publik (lihat cloud.js). null = tidak ada / ditutup, 'muat' = sedang memuat */
let ldxPublikInfo = pid => {
  const p = LP(pid); if (!p || !p.terbuka) return null;
  return { id: p.id, judul: p.judul, batas: p.batas, buka: p.batas >= TODAY,
    targets: (p.targets || []).map(user).filter(u => u && u.id).map(u => ({ id: u.id, nama: u.nama, jabatan: u.jabatan, dept: u.dept })).sort((a, b) => a.nama.localeCompare(b.nama)) };
};
/* kirim jawaban; di cloud diganti RPC lead_publik_kirim. Melempar Error berisi pesan untuk pengisi. */
let ldxPublikKirim = async (pid, nama, target, s) => {
  const p = LP(pid), nm = nama.trim();
  if (!p || !p.terbuka || p.batas < TODAY) throw new Error('Survey ini sudah ditutup');
  if (S.ldj.some(j => j.periodeId === pid && j.target === target && (j.nama || '').trim().toLowerCase() === nm.toLowerCase())) throw new Error('Nama ini sudah menilai atasan tersebut');
  S.ldj.push({ id: 'lj' + uid(), periodeId: pid, judul: p.judul, target, batas: p.batas, s, at: Date.now(), nama: nm, publik: true }); save();
};
const LDX_PUB = { nama: '', sudah: [], terkirim: null };   // isian di tab ini: nama diingat, atasan yang sudah dinilai ditandai
function vLdxPublik(pid) {
  const info = ldxPublikInfo(pid), head = t => `<div class="lw" style="width:130px">${LOGO()}</div><h1 style="margin-top:18px">Survey Leadership Excellence</h1><p class="muted" style="margin:4px 0 18px">${t}</p>`;
  const wrap = b => `<div class="cand"><div class="cand-in wide">${b}</div></div>`;
  if (info === 'muat') return wrap('<p class="muted">Memuat…</p>');
  if (!info) return wrap(head('Momiasi Indonesia') + '<div class="alert">Link ini tidak ditemukan, atau form sudah ditutup oleh HC.</div>');
  const sub = `${esc(info.judul)} · Momiasi Indonesia`;
  if (!info.buka) return wrap(head(sub) + `<div class="alert">Form ini sudah ditutup sejak ${fd(info.batas)}. Terima kasih atas perhatiannya.</div>`);
  if (LDX_PUB.terkirim) { const t = info.targets.find(x => x.id === LDX_PUB.terkirim);
    return wrap(head(sub) + `<div class="alert info">Terima kasih, ${esc(LDX_PUB.nama)}. Penilaian untuk <b>${esc(t ? t.nama : 'atasan')}</b> sudah kami terima.</div>
      <div class="btns" style="margin-top:14px">${info.targets.some(x => !LDX_PUB.sudah.includes(x.id)) ? '<button class="btn primary" data-act="ldx-lagi">Nilai atasan lain</button>' : ''}</div>`); }
  const pil = info.targets.map(t => `<option value="${t.id}"${LDX_PUB.sudah.includes(t.id) ? ' disabled' : ''}>${esc(t.nama)}${t.jabatan ? ' · ' + esc(t.jabatan) : ''}${LDX_PUB.sudah.includes(t.id) ? ' (sudah Anda nilai)' : ''}</option>`).join('');
  return wrap(head(`${sub} · dibuka sampai ${fd(info.batas)}`) + `
    <p style="margin:0 0 12px">Seberapa sesuai setiap pernyataan dengan atasan yang Anda pilih, sejauh yang Anda lihat sehari-hari?</p>
    <div class="alert info" style="margin-bottom:16px">Jawaban <b>anonim</b> bagi atasan yang dinilai. Tim HC hanya melihat nama Anda dan atasan yang Anda nilai, bukan nilai yang Anda berikan.</div>
    <form data-form="ldxpublik" data-p="${esc(pid)}" class="form" novalidate>
      <div class="fgrid"><div class="f"><label for="ldxn">Nama lengkap Anda</label><input id="ldxn" name="nama" value="${esc(LDX_PUB.nama)}" maxlength="80" autocomplete="name"></div>
      <div class="f"><label for="ldxt">Atasan yang dinilai</label><select id="ldxt" name="target"><option value="">Pilih atasan…</option>${pil}</select></div></div>
      ${ldxSoal()}
      <div id="formErr"></div><button class="btn primary" style="height:42px">Kirim penilaian</button>
    </form>`);
}

/* ---------- form lama di Tugas Saya (periode dengan tugas per karyawan) ---------- */
function vLdxIsi(id) {
  const j = S.ldj.find(x => x.id === id), m = me();
  if (!j || j.uid !== m.id || j.hapus) return noAccess();
  const u = user(j.target), lihat = !!j.s;
  return `<a class="back" href="#/lnd-tugas${lihat ? '?f=riwayat' : ''}">${ic('left')} Tugas saya</a>
  <div class="page-head"><div><div class="eyebrow">Survey Leadership Excellence · ${esc(j.judul)}</div><h1>Penilaian untuk ${esc(u.nama)}</h1><p class="muted">Seberapa sesuai setiap pernyataan dengan atasan Anda sehari-hari?</p></div></div>
  <form class="card${lihat ? ' isilihat' : ''}" data-form="ldxisi" data-id="${j.id}" style="max-width:820px"><fieldset class="card-b form"${lihat ? ' disabled' : ''}>
    ${lihat ? `<div class="alert info">Terkirim ${fdt(j.at)}. Jawaban tidak bisa diubah lagi.</div>` : '<div class="alert info">Survey ini <b>anonim</b>. Atasan Anda tidak bisa melihat jawaban ini.</div>'}
    <dl class="d"><dt>Atasan</dt><dd>${esc(u.nama)}${u.jabatan ? ' · ' + esc(u.jabatan) : ''}</dd><dt>Batas pengisian</dt><dd>${fd(j.batas)}</dd></dl>
    ${ldxSoal()}
    ${lihat ? '' : `<div id="formErr"></div><div class="form-foot"><a class="btn" href="#/lnd-tugas">Nanti</a><button class="btn primary">Kirim penilaian</button></div>`}
  </fieldset></form>`;
}
function ldxTasks() {
  const m = me();
  return S.ldj.filter(j => j.uid === m.id && !j.s && !j.hapus && !j.publik).map(j => ({ title: `Leadership Excellence · ${user(j.target).nama}`, sub: `${j.judul} · batas ${fd(j.batas)}${j.batas < TODAY ? ' (lewat)' : ''}`, href: `#/isi-lead/${j.id}`, btn: 'Isi survey' }));
}

const LDX_ACT = {
  'ldx-terbuka': d => { const p = LP(d.id); if (!p) return; p.terbuka = d.on === '1';
    addLog(p, p.terbuka ? 'Membuka form publik' : 'Menutup form publik'); save(); rerender(); toast(p.terbuka ? 'Form dibuka; bagikan link-nya' : 'Form ditutup'); },
  'ldx-salin': d => { const p = LP(d.id), t = ldxLink(p), inp = $('.ldxlink input');
    const manual = () => { inp.focus(); inp.select(); toast('Link sudah terpilih; tekan Ctrl+C / Cmd+C untuk menyalin'); };
    try { navigator.clipboard.writeText(t).then(() => toast('Link disalin'), manual); } catch (e) { manual(); } },
  'ldx-lagi': () => { LDX_PUB.terkirim = null; render(); window.scrollTo(0, 0); },
  'ldx-hapus': d => { const p = LP(d.id); if (!p) return; const n = ldxJwb(p).filter(j => j.s).length;
    modal(`Hapus survey ${esc(p.judul)}?`, `<p style="margin:0">Periode ini beserta <b>${n} penilaian</b> yang sudah masuk akan dihapus permanen dan tidak bisa dikembalikan. Link form-nya juga tidak bisa dipakai lagi.</p>`, 'Hapus permanen', () => {
      (async () => { for (const j of S.ldj.filter(j => j.periodeId === p.id)) await hapusData('ldj', j.id); await hapusData('ldp', p.id); })()
        .then(() => { save(); go('#/lnd-survey'); toast('Survey dihapus'); }).catch(e => { toast(e.message); rerender(); }); }, true); },
  'ldx-ingat': d => { const p = LP(d.id), b = ldxHasil(p).tugasBelum;
    b.forEach(j => notify(j.uid, `Pengingat: isi survey Leadership Excellence untuk ${user(j.target).nama}, batas ${fd(j.batas)}`, `#/isi-lead/${j.id}`));
    addLog(p, 'Mengingatkan karyawan', `${b.length} orang`); save(); rerender(); toast(`Pengingat terkirim ke ${b.length} karyawan`); },
  'ldx-batas': d => { const p = LP(d.id);
    modal('Ubah batas pengisian', `<div class="f"><label>Batas baru</label><input type="date" name="batas" value="${p.batas}" min="${TODAY}"></div>`, 'Simpan', F => {
      const b = F.get('batas'); if (!b) { toast('Pilih tanggal'); return false; }
      p.batas = b; ldxJwb(p).filter(j => !j.publik).forEach(j => { j.batas = b; }); addLog(p, 'Mengubah batas pengisian', fd(b)); rerender(); toast('Batas diubah'); }); }
};
const LDX_FORMS = {
  ldxbaru: (F, f) => {
    const judul = (F.get('judul') || '').trim(), batas = F.get('batas'), targets = F.getAll('t'), err = [];
    if (!judul) err.push('Isi nama periode.');
    if (!batas || batas < TODAY) err.push('Batas pengisian minimal hari ini.');
    if (S.ldp.some(p => p.judul.toLowerCase() === judul.toLowerCase())) err.push('Nama periode sudah dipakai.');
    if (!targets.length) err.push('Pilih minimal satu atasan yang bisa dinilai.');
    if (err.length) { $('#formErr').innerHTML = `<div class="alert">${err.join('<br>')}</div>`; return; }
    const p = { id: 'lp' + uid(), judul, mulai: TODAY, batas, terbuka: true, targets, at: Date.now(), by: me().id, log: [] };
    addLog(p, 'Membuka periode', `${targets.length} atasan`); S.ldp.push(p);
    save(); go(`#/lnd-survey/${p.id}`); toast('Periode dibuka · salin link form untuk dibagikan');
  },
  ldxpublik: async (F, f) => {
    const pid = f.dataset.p, nama = (F.get('nama') || '').trim(), target = F.get('target') || '', { s, miss } = ldxAmbil(F), err = [];
    if (nama.length < 2) err.push('Isi nama lengkap Anda.');
    if (!target) err.push('Pilih atasan yang dinilai.');
    if (miss.length) err.push(`Belum dinilai: pertanyaan ${miss.join(', ')}.`);
    const gagal = m => { $('#formErr').innerHTML = `<div class="alert">${m}</div>`; $('#formErr').scrollIntoView({ block: 'center' }); };
    if (err.length) return gagal(err.join('<br>'));
    const btn = f.querySelector('button.primary'); btn.disabled = true; btn.textContent = 'Mengirim…';
    try { await ldxPublikKirim(pid, nama, target, s); }
    catch (e) { btn.disabled = false; btn.textContent = 'Kirim penilaian'; return gagal(esc(e.message || 'Gagal mengirim, coba lagi.')); }
    Object.assign(LDX_PUB, { nama, terkirim: target }); LDX_PUB.sudah.push(target); render(); window.scrollTo(0, 0);
  },
  ldxisi: (F, f) => {
    const j = S.ldj.find(x => x.id === f.dataset.id); if (!j || j.s) return;
    const { s, miss } = ldxAmbil(F);
    if (miss.length) { $('#formErr').innerHTML = `<div class="alert">Belum dinilai: pertanyaan ${miss.join(', ')}.</div>`; return; }
    Object.assign(j, { s, at: Date.now() });
    save(); go('#/lnd-tugas'); toast('Terima kasih, penilaian terkirim');
  }
};
/* centang "pilih semua" di form buka periode */
document.addEventListener('change', e => { if (e.target.matches('[data-ldxsemua]')) e.target.closest('table').querySelectorAll('input[name=t]').forEach(c => { c.checked = e.target.checked; }); });

/* data contoh prototype: satu periode dibuka dengan form publik; beberapa orang sudah mengisi */
function ldxSeed(users, now, D) {
  const ada = users.filter(u => u.posisi !== 'Driver' && u.role !== 'driver' && u.akun !== 'nonaktif');
  const targets = [...new Set(ada.filter(u => u.atasan && u.atasan !== u.id && users.some(x => x.id === u.atasan)).map(u => u.atasan))];
  const batas = new Date(now + 9 * D).toISOString().slice(0, 10), judul = 'Semester 2 2026';
  const p = { id: 'lp1', judul, terbuka: true, targets, mulai: new Date(now - 5 * D).toISOString().slice(0, 10), batas, at: now - 5 * D, by: 'u3', log: [] };
  const nama = ['Andi Pratama', 'Bunga Lestari', 'Citra Ayu', 'Dedi Kurnia', 'Eka Saputra', 'Fitri Handayani', 'Gilang Ramadhan', 'Hana Pertiwi', 'Indra Wijaya', 'Joko Susilo'];
  const ldj = nama.map((nm, k) => { const t = targets[k % targets.length], base = 6 + (t.charCodeAt(t.length - 1) % 3);
    return { id: 'lj' + (k + 1), periodeId: p.id, judul, target: t, batas, nama: nm, publik: true, at: now - (k % 5 + 1) * D,
      s: Array.from({ length: 17 }, (_, i) => Math.max(1, Math.min(10, base + ((i * 7 + k * 3) % 5) - 1 - (i >= 11 && i <= 12 ? 2 : 0)))) }; });
  return { ldp: [p], ldj };
}
