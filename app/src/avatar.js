/* ---------- Avatar kartun: dirakit sendiri di Akun saya, tampil di seluruh aplikasi ----------
   Konfigurasi disimpan di profil (u.avatar). Ukuran kecil: berkedip sesekali. Ukuran besar (perakit & Akun saya):
   bernapas, mata mengikuti kursor, rambut/hijab bergoyang menyusul, lompat lentur, melambai, kaget. */
const AV_OPSI = {
  skin: ['#FBE0CC', '#F3C9A8', '#E0A77E', '#B97A52', '#85543A'],
  hair: [['jumbai', 'Jumbai'], ['bob', 'Bob'], ['keriting', 'Keriting'], ['cepol', 'Cepol'], ['hijab', 'Hijab'], ['botak', 'Botak']],
  hc: ['#3A2621', '#6E4230', '#A8683E', '#E2B77A', '#2F6B5C', '#B85C86', '#5D7DB0'],
  pose: [['salam', 'Salam dua jari'], ['lipat', 'Tangan dilipat'], ['pinggang', 'Tangan di pinggang']],
  baju: [['polos', 'Kaos'], ['garis', 'Kaos garis'], ['jaket', 'Jaket']],
  shirt: ['#8CC7D9', '#F08C6A', '#9DBCE6', '#F4D9A6', '#8FCBB4', '#E7A8C3'],
  ex: [['senyum', 'Senyum'], ['ceria', 'Ceria'], ['kalem', 'Kalem']],
  acc: [['tidak', 'Tanpa aksesori'], ['kacamata', 'Kacamata'], ['topi', 'Topi']],
  bg: ['#E4F0EA', '#E9EEF5', '#F5E9F0', '#F4ECDF', '#EDF1EF'],
};
const AV_LABEL = { skin: 'Warna kulit', hair: 'Rambut / hijab', hc: 'Warna rambut / hijab', pose: 'Pose', baju: 'Baju', shirt: 'Warna baju', ex: 'Ekspresi', acc: 'Aksesori', bg: 'Latar' };
const AV_DEF = { skin: '#F3C9A8', hair: 'jumbai', hc: '#6E4230', pose: 'salam', baju: 'polos', shirt: '#8FCBB4', ex: 'senyum', acc: 'tidak', bg: '#E4F0EA' };
let AV_N = 0;
function avDk(c, f) { const n = parseInt(c.slice(1), 16), m = v => Math.min(255, Math.round(v * f)); return '#' + ((1 << 24) + (m(n >> 16) << 16) + (m(n >> 8 & 255) << 8) + m(n & 255)).toString(16).slice(1); }
/* data-r menandai bagian yang digerakkan mesin animasi */
function avArt(cfg) {
  const a = { ...AV_DEF, ...cfg }, n = ++AV_N, s = a.skin, h = a.hc, sd = avDk(s, .9), sh = a.shirt, shd = avDk(sh, .86);
  let back = '', front = '';
  if (a.hair === 'jumbai') front = `<path d="M34 47 Q30 26 50 20 Q56 12 66 17 Q74 13 80 20 L77 23 Q90 28 87 46 Q84 36 76 34 L80 29 Q70 33 62 30 L64 25 Q54 32 44 33 Q37 39 34 47Z" fill="${h}"/>`;
  if (a.hair === 'bob') { back = `<path d="M31 52 Q28 19 60 17 Q92 19 89 52 L90 72 Q85 77 80 70 L40 70 Q35 77 30 72Z" fill="${h}"/>`; front = `<path d="M34 46 Q35 21 60 20 Q85 21 86 46 Q80 35 72 37 Q65 29 58 35 Q50 29 44 37 Q38 37 34 46Z" fill="${h}"/>`; }
  if (a.hair === 'keriting') front = [[40, 31], [50, 23], [62, 21], [74, 24], [82, 33], [36, 41], [85, 42], [46, 27], [69, 20], [57, 19]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.5" fill="${h}"/>`).join('');
  if (a.hair === 'cepol') { back = `<circle cx="60" cy="15" r="10" fill="${h}"/>`; front = `<path d="M34 46 Q35 21 60 20 Q85 21 86 46 Q78 31 60 30 Q42 31 34 46Z" fill="${h}"/>`; }
  if (a.hair === 'hijab') { back = `<path d="M28 56 Q26 15 60 13 Q94 15 92 56 Q97 84 82 96 L38 96 Q23 84 28 56Z" fill="${h}"/>`; front = `<path d="M35 44 Q37 22 60 21 Q83 22 85 44 Q73 30 60 30 Q47 30 35 44Z" fill="${avDk(h, .86)}"/>`; }
  const ears = a.hair === 'hijab' ? '' : `<g data-r="ears"><ellipse cx="32" cy="53" rx="5.2" ry="6.4" fill="${s}"/><ellipse cx="32.4" cy="53.4" rx="2.5" ry="3.3" fill="#EFA59A" opacity=".6"/><ellipse cx="88" cy="53" rx="5.2" ry="6.4" fill="${s}"/><ellipse cx="87.6" cy="53.4" rx="2.5" ry="3.3" fill="#EFA59A" opacity=".6"/></g>`;
  const eye = x => `<g transform="translate(${x} 51)"><g class="avlid"><g class="avpup"><ellipse rx="4.2" ry="5" fill="#2A1E1A"/><circle cx="1.5" cy="-1.8" r="1.6" fill="#fff"/><circle cx="-1.4" cy="1.6" r=".8" fill="#fff"/></g></g></g>`;
  const tp = 'M28 124 L31 98 Q33 80 60 79 Q87 80 89 98 L92 124Z';
  let deco = '';
  if (a.baju === 'garis') deco = `<g clip-path="url(#avt${n})">${[90, 98, 106, 114].map(y => `<rect x="20" y="${y}" width="80" height="3.4" fill="#fff" opacity=".55"/>`).join('')}</g><path d="M50 80 Q60 88 70 80" stroke="${shd}" stroke-width="2.4" fill="none"/>`;
  if (a.baju === 'polos') deco = `<path d="M50 80 Q60 88 70 80" stroke="${shd}" stroke-width="2.4" fill="none"/><rect x="66" y="96" width="9" height="7" rx="1.5" fill="${shd}" opacity=".6"/>`;
  if (a.baju === 'jaket') deco = `<path d="M52 81 L68 81 L66 124 L54 124Z" fill="#F6F3EE"/>${[88, 94, 100, 106, 112, 118].map(y => `<rect x="53" y="${y}" width="14" height="2.6" fill="#7FA7CF" opacity=".7"/>`).join('')}<path d="M50 80 L56 96 L52 124 M70 80 L64 96 L68 124" stroke="${shd}" stroke-width="3" fill="none"/><path d="M48 80 Q60 76 72 80" stroke="${shd}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const sl = d => `<path d="${d}" stroke="${sh}" stroke-width="11" fill="none" stroke-linecap="round"/>`, fo = (d, c) => `<path d="${d}" stroke="${c || s}" stroke-width="8.5" fill="none" stroke-linecap="round"/>`;
  let arms = '';
  if (a.pose === 'pinggang') arms = sl('M36 88 Q25 92 23 101') + fo('M23 101 Q22 111 35 112') + `<circle cx="36" cy="112" r="5" fill="${s}"/>` + sl('M84 88 Q95 92 97 101') + fo('M97 101 Q98 111 85 112') + `<circle cx="84" cy="112" r="5" fill="${s}"/>`;
  if (a.pose === 'lipat') arms = sl('M36 88 Q30 94 33 100') + sl('M84 88 Q90 94 87 100') + fo('M33 101 Q46 112 76 104', sd) + fo('M87 101 Q74 112 44 104') + `<circle cx="45" cy="104" r="4.6" fill="${s}"/><circle cx="76" cy="104" r="4.6" fill="${sd}"/>`;
  if (a.pose === 'salam') arms = sl('M36 88 Q29 100 31 114') + fo('M31 114 L31 122');
  const up = a.pose === 'salam';
  const raised = `<g data-r="armUp" transform="translate(84 88) rotate(${up ? 0 : 70})" style="opacity:${up ? 1 : 0}">${sl('M0 0 Q9 -6 11 -16')}${fo('M11 -16 Q13 -26 11 -33')}<g transform="translate(11 -37)"><circle r="5.4" fill="${s}"/><path d="M-2 -3 L-4 -11 M2 -3 L4 -11" stroke="${s}" stroke-width="3.2" stroke-linecap="round"/></g></g>`;
  let acc = '';
  if (a.acc === 'kacamata') acc = `<g fill="rgba(255,255,255,.2)" stroke="#3A2621" stroke-width="1.6"><circle cx="49" cy="51" r="7.6"/><circle cx="71" cy="51" r="7.6"/></g><path d="M56.6 51h6.8" stroke="#3A2621" stroke-width="1.6"/>`;
  if (a.acc === 'topi') acc = `<path d="M33 36 Q35 13 60 12 Q85 13 87 36 Z" fill="${avDk(sh, .92)}"/><path d="M30 36 Q60 30 92 38" stroke="${avDk(sh, .75)}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const bc = a.hair === 'hijab' || a.hair === 'botak' ? avDk(s, .62) : avDk(h, .9);
  return `<defs><clipPath id="avc${n}"><circle cx="60" cy="60" r="58"/></clipPath><clipPath id="avt${n}"><path d="${tp}"/></clipPath></defs>
<g clip-path="url(#avc${n})"><circle cx="60" cy="60" r="60" fill="${a.bg}"/><g data-r="all"><g data-r="hb">${back}</g>
<g data-r="body"><path d="${tp}" fill="${sh}"/>${deco}<path d="M53 72 h14 v9 q-7 5 -14 0Z" fill="${sd}"/>${arms}</g>${raised}
<g data-r="head">${ears}<ellipse cx="60" cy="49" rx="27" ry="26" fill="${s}"/><g data-r="hf">${front}</g>
<ellipse cx="42" cy="61" rx="6" ry="4.6" fill="#F2A39A" opacity=".55"/><ellipse cx="78" cy="61" rx="6" ry="4.6" fill="#F2A39A" opacity=".55"/>
<path data-r="bl" d="M45 41 q4 -2 8 0" stroke="${bc}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path data-r="br" d="M67 41 q4 -2 8 0" stroke="${bc}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
${eye(49)}${eye(71)}<path d="M59 57 q1.5 1.6 3 0" stroke="${avDk(s, .8)}" stroke-width="1.5" fill="none" stroke-linecap="round"/><g data-r="mouth">${avMulut(a, 0)}</g>${acc}</g></g></g>`;
}
function avMulut(a, o) {
  const k = a.ex === 'kalem' ? 4.5 : 7;
  if (a.ex === 'ceria' && o < .2) o = .7;
  if (o < .2) return `<path d="M${60 - k} 64 Q60 ${a.ex === 'kalem' ? 66.5 : 70} ${60 + k} 64" stroke="#7A3A30" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const d = 63 + o * 9;
  return `<path d="M${59 - k} 63 Q60 ${d + 3} ${61 + k} 63 Q60 64.5 ${59 - k} 63Z" fill="#8A3A33"/><ellipse cx="60" cy="${d - 1}" rx="${k * .55}" ry="${2 + o * 1.6}" fill="#EF8C86"/>`;
}
/* ukuran kecil memakai potongan wajah supaya tetap jelas di 24–32px */
const avSvg = (cfg, besar) => `<svg viewBox="${besar ? '0 0 120 120' : '16 10 88 88'}" class="avsvg" aria-hidden="true">${avArt(cfg)}</svg>`;
/* pengganti <span class="av">inisial</span> di seluruh aplikasi */
function avHtml(u, title) {
  u = u || {}; const t = title ? ` title="${esc(u.nama || '')}"` : '';
  return u.avatar ? `<span class="av avx"${t}>${avSvg(u.avatar)}</span>` : `<span class="av"${t}>${initials(u.nama || '?')}</span>`;
}

/* ---------- mesin animasi untuk avatar besar ---------- */
const AV_MESIN = new Set();
function avHidupkan(svg, cfg) {
  const q = k => svg.querySelector(`[data-r="${k}"]`), R = { all: q('all'), hb: q('hb'), body: q('body'), armUp: q('armUp'), head: q('head'), hf: q('hf'), bl: q('bl'), br: q('br'), mouth: q('mouth'), ears: q('ears') };
  const eyes = [...svg.querySelectorAll('.avlid')], pups = [...svg.querySelectorAll('.avpup')], a = { ...AV_DEF, ...cfg };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sp = (o, t, k, d) => { o.v += (t - o.x) * k; o.v *= d; o.x += o.v; };
  const S = { look: { x: 0, y: 0 } }; ['lx', 'ly', 'tilt', 'hair', 'hairF', 'jy', 'brow', 'open', 'arm', 'armShow'].forEach(k => S[k] = { x: 0, v: 0 }); S.sq = { x: 1, v: 0 };
  let ptr = null, idleT = 0, blinkT = 1.5, blink = 0, mode = null, mt = 0, browT = 0, lastHead = 0, lastM = '', last = performance.now(), T = 0, hidup = true;
  const onMove = e => { const r = svg.getBoundingClientRect(); if (!r.width) return; const x = (e.clientX - (r.left + r.width / 2)) / (r.width * 1.5), y = (e.clientY - (r.top + r.height * .42)) / (r.height * 1.5); ptr = Math.abs(x) < 2.5 && Math.abs(y) < 2.5 ? { x, y } : null; };
  document.addEventListener('pointermove', onMove);
  const api = { act: m => { mode = m; mt = 0; }, stop: () => { hidup = false; document.removeEventListener('pointermove', onMove); AV_MESIN.delete(api); } };
  AV_MESIN.add(api);
  svg.addEventListener('click', () => api.act('hop'));
  function frame(now) {
    if (!hidup) return; if (!svg.isConnected) return api.stop();
    const dt = Math.min(.05, (now - last) / 1000); last = now; T += dt;
    if (ptr) { S.look.x = Math.max(-1, Math.min(1, ptr.x)); S.look.y = Math.max(-1, Math.min(1, ptr.y)); }
    else { idleT -= dt; if (idleT <= 0) { idleT = 1.6 + Math.random() * 2.6; S.look.x = Math.random() < .35 ? 0 : (Math.random() * 2 - 1) * .9; S.look.y = (Math.random() * 2 - 1) * .5; if (Math.random() < .3) browT = .6; } }
    sp(S.lx, S.look.x, .12, .72); sp(S.ly, S.look.y, .12, .72);
    let tTilt = S.lx.x * 6 + Math.sin(T * .9) * 2.2, sqT = 1, browTg = 0, openTg = 0, armTg = a.pose === 'salam' ? Math.sin(T * 2.2) * .06 : 0, showTg = a.pose === 'salam' ? 1 : 0;
    if (mode) { mt += dt;
      if (mode === 'hop') { if (mt < .14) sqT = .86; else if (mt < .2) { sqT = 1.12; S.jy.v -= 3.2; } else if (mt < .9) { openTg = 1; browTg = 1; } else mode = null; }
      if (mode === 'wave') { showTg = 1; armTg = Math.sin(mt * 13) * .45; openTg = .8; browTg = .6; tTilt += Math.sin(mt * 6) * 4; if (mt > 1.7) mode = null; }
      if (mode === 'wow') { browTg = 1.6; openTg = 1.3; sqT = mt < .12 ? 1.1 : 1; tTilt -= 6; if (mt > 1.2) mode = null; } }
    if (browT > 0) { browT -= dt; browTg = Math.max(browTg, .8); }
    S.jy.v += 9.8 * dt * 6; S.jy.x += S.jy.v; if (S.jy.x > 0) { if (S.jy.v > 2) S.sq.v -= S.jy.v * .03; S.jy.x = 0; S.jy.v = 0; }
    sp(S.sq, sqT, .25, .62); sp(S.tilt, tTilt, .08, .8); sp(S.brow, browTg, .2, .7); sp(S.open, openTg, .2, .7); sp(S.arm, armTg, .25, .7); sp(S.armShow, showTg, .2, .7);
    const hv = S.tilt.x - lastHead; lastHead = S.tilt.x; sp(S.hair, -hv * 18 - S.jy.v * 1.2, .09, .86); sp(S.hairF, -hv * 8, .12, .8);
    blinkT -= dt; if (blinkT <= 0) { blink = 1; blinkT = 2.2 + Math.random() * 3.2; if (Math.random() < .2) blinkT = .25; }
    const lid = blink > 0 ? Math.max(.08, 1 - Math.sin(Math.min(1, blink) * Math.PI)) : 1; if (blink > 0) { blink -= dt * 7; if (blink <= 0) blink = 0; }
    const br = reduce ? 0 : Math.sin(T * 1.7), sq = reduce ? 1 : S.sq.x, sx = 1 + (1 - sq) * .9;
    R.all.setAttribute('transform', `translate(60 118) scale(${sx} ${sq}) translate(-60 -118) translate(0 ${reduce ? 0 : S.jy.x})`);
    R.body.setAttribute('transform', `translate(60 120) scale(${1 + br * .006} ${1 + br * .012}) translate(-60 -120)`);
    R.head.setAttribute('transform', `translate(${S.lx.x * 2} ${-br * .9 + S.ly.x * 1.2}) rotate(${reduce ? 0 : S.tilt.x} 60 76)`);
    if (R.ears) R.ears.setAttribute('transform', `translate(${-S.lx.x * .5} ${S.brow.x * -.6})`);
    R.hb.setAttribute('transform', `translate(${S.lx.x * 1.2} ${-br * .6}) rotate(${reduce ? 0 : S.tilt.x * .8 + S.hair.x} 60 26)`);
    R.hf.setAttribute('transform', `rotate(${reduce ? 0 : S.hairF.x} 60 26)`);
    const by = -S.brow.x * 3; R.bl.setAttribute('transform', `translate(0 ${by}) rotate(${-S.brow.x * 7} 49 41)`); R.br.setAttribute('transform', `translate(0 ${by}) rotate(${S.brow.x * 7} 71 41)`);
    eyes.forEach(e => e.setAttribute('transform', `scale(${1 + S.brow.x * .07} ${lid * (1 + S.brow.x * .1)})`)); pups.forEach(p => p.setAttribute('transform', `translate(${S.lx.x * 1.8} ${S.ly.x * 1.6})`));
    const m = avMulut(a, Math.max(0, S.open.x) > .2 ? Math.min(1.3, S.open.x) : 0); if (m !== lastM) { R.mouth.innerHTML = m; lastM = m; }
    R.armUp.setAttribute('transform', `translate(84 88) rotate(${(1 - S.armShow.x) * 70 + S.arm.x * 40})`); R.armUp.style.opacity = Math.max(0, Math.min(1, S.armShow.x * 1.6));
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return api;
}
/* hidupkan semua avatar besar yang ada di halaman/modal (data-avhidup) */
function avPasang(root) {
  (root || document).querySelectorAll('[data-avhidup]:not([data-avon])').forEach(el => {
    el.dataset.avon = 1; const u = user(el.dataset.avhidup); if (!u?.avatar) return;
    el._av = avHidupkan(el.querySelector('svg'), u.avatar);
  });
}

/* ---------- perakit avatar ---------- */
let AV_DRAFT = null, AV_ANIM = null;
function avPerakitIsi() {
  const a = AV_DRAFT, opsi = k => AV_OPSI[k].map(x => { const v = Array.isArray(x) ? x[0] : x, l = Array.isArray(x) ? x[1] : '', on = a[k] === v;
    return Array.isArray(x) ? `<button type="button" class="avop${on ? ' on' : ''}" data-act="av-set" data-k="${k}" data-v="${v}" aria-pressed="${on}">${l}</button>`
      : `<button type="button" class="avop c${on ? ' on' : ''}" data-act="av-set" data-k="${k}" data-v="${v}" style="background:${v}" aria-label="${AV_LABEL[k]} ${v}" aria-pressed="${on}"></button>`; }).join('');
  return `<div class="aved"><div class="avst"><div class="avbig" id="avBig">${avSvg(a, true)}</div>
      <div class="avacts"><button type="button" class="btn sm" data-act="av-gerak" data-m="hop">Lompat</button><button type="button" class="btn sm" data-act="av-gerak" data-m="wave">Melambai</button><button type="button" class="btn sm" data-act="av-gerak" data-m="wow">Kaget</button></div>
      <button type="button" class="btn sm ghost" data-act="av-acak">${ic('auto')} Acak</button></div>
    <div class="avopsi">${Object.keys(AV_OPSI).map(k => `<div class="avrow"><span class="avlb">${AV_LABEL[k]}</span><div class="avsw">${opsi(k)}</div></div>`).join('')}</div></div>`;
}
function avPerakitGambar() {
  AV_ANIM && AV_ANIM.stop(); const box = document.getElementById('avBig'); if (!box) return;
  box.innerHTML = avSvg(AV_DRAFT, true); AV_ANIM = avHidupkan(box.querySelector('svg'), AV_DRAFT);
  document.querySelectorAll('.avop').forEach(b => { const on = AV_DRAFT[b.dataset.k] === b.dataset.v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
}
function avBukaPerakit() {
  const u = me(); AV_DRAFT = { ...AV_DEF, ...(u.avatar || {}) };
  modal('Avatar saya', avPerakitIsi() + (u.avatar ? `<button type="button" class="btn sm ghost danger avhapus" data-act="av-hapus">Pakai inisial saja</button>` : ''), 'Simpan avatar', () => {
    u.avatar = { ...AV_DRAFT }; AV_ANIM && AV_ANIM.stop(); closeModal(); rerender(); toast('Avatar disimpan'); return false;
  });
  setTimeout(avPerakitGambar, 0);
}
const AV_ACT = {
  'av-buka': () => avBukaPerakit(),
  'av-set': d => { AV_DRAFT[d.k] = d.v; avPerakitGambar(); AV_ANIM && AV_ANIM.act('hop'); },
  'av-gerak': d => AV_ANIM && AV_ANIM.act(d.m),
  'av-acak': () => { Object.keys(AV_OPSI).forEach(k => { const l = AV_OPSI[k], x = l[Math.floor(Math.random() * l.length)]; AV_DRAFT[k] = Array.isArray(x) ? x[0] : x; }); avPerakitGambar(); AV_ANIM && AV_ANIM.act('hop'); },
  'av-hapus': () => { const u = me(); delete u.avatar; AV_ANIM && AV_ANIM.stop(); closeModal(); rerender(); toast('Avatar dihapus, kembali ke inisial'); },
};
/* contoh avatar untuk data demo */
function avSeedDemo(users) {
  const c = { u3: { skin: '#F3C9A8', hair: 'hijab', hc: '#2F6B5C', pose: 'salam', baju: 'polos', shirt: '#E7A8C3', ex: 'senyum', acc: 'tidak', bg: '#E4F0EA' },
    u15: { skin: '#E0A77E', hair: 'hijab', hc: '#B85C86', pose: 'lipat', baju: 'garis', shirt: '#9DBCE6', ex: 'ceria', acc: 'kacamata', bg: '#F5E9F0' } };
  users.forEach(u => { if (c[u.id] && !u.avatar) u.avatar = c[u.id]; });
}
