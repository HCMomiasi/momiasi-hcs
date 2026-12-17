/* ===== ADMINISTRASI · data karyawan (khusus HC) & TA · reminder kontrak =====
   S.karyawan = direktori seluruh karyawan, termasuk yang belum punya akun. Baris yang tersambung akun
   (userId) memakai identitas dari akun; data kontrak selalu disimpan di baris ini (bukan di profil akun). */
const PEG = ['PKWT', 'Probation', 'PKWTT', 'Magang', 'Berakhir'];
const KONTRAK_KEYS = ['statusKontrak', 'join', 'kontrakMulai', 'kontrakAkhir', 'probAkhir'];
const KR = id => S.karyawan.find(k => k.id === id);
const krOf = u => S.karyawan.find(k => k.userId === u.id);
/* data kontrak milik akun ATAU baris direktori */
const KT = x => !x ? {} : S.karyawan.includes(x) ? x : krOf(x) || {};
const krUser = k => k.userId ? S.users.find(u => u.id === k.userId) : null;
function kd(k) {
  const u = krUser(k);
  return u ? { nama: u.nama, jabatan: u.jabatan || '', level: u.level || 'Staff', dept: u.dept || '', company: u.company || COMPANIES[0], atasan: u.atasan || null, email: u.email || '', hp: u.hp || k.hp || '' }
    : { nama: k.nama, jabatan: k.jabatan || '', level: k.level || 'Staff', dept: k.dept || '', company: k.company || COMPANIES[0], atasan: k.atasan || null, email: k.email || '', hp: k.hp || '' };
}
const krAktif = k => !k.keluar && krUser(k)?.akun !== 'nonaktif';
// karyawan (akun) yang sudah ditandai keluar di Data karyawan atau akunnya nonaktif: tidak masuk daftar tugas mana pun
const sudahKeluar = u => !u || u.akun === 'nonaktif' || !!KT(u).keluar;
const fdy = s => s ? `${fds(s)} ${s.slice(0, 4)}` : '–';
const sisaL = n => n < 0 ? `lewat ${-n} hari` : n === 0 ? 'hari ini' : `${n} hari lagi`;
/* pastikan ada baris direktori untuk akun u (dipakai saat data kontrak diisi) */
function krEnsure(u) {
  let k = krOf(u);
  if (!k) { k = S.karyawan.find(x => !x.userId && x.email && x.email.toLowerCase() === (u.email || '').toLowerCase()); if (k) k.userId = u.id; }
  if (!k) { k = { id: 'kr-' + u.id, userId: u.id, statusKontrak: '', join: null, kontrakMulai: null, kontrakAkhir: null, probAkhir: null, reminders: [], log: [] }; S.karyawan.push(k); }
  return k;
}
/* di server dikerjakan trigger database; di prototype dikerjakan di sini */
let krSync = () => { S.users.filter(u => u.akun !== 'menunggu').forEach(krEnsure); };

function karyawanSeed(users, d) {
  const rows = users.map(u => { const k = { id: 'kr-' + u.id, userId: u.id, reminders: [], log: [] }; ['statusKontrak', 'join', 'kontrakMulai', 'kontrakAkhir', 'probAkhir'].forEach(x => { k[x] = u[x] ?? null; delete u[x]; }); return k; });
  const x = (id, nama, jabatan, level, dept, atasan, email, hp, st, m, a) => rows.push({ id, userId: null, nama, jabatan, level, dept, company: COMPANIES[0], atasan, email, hp, statusKontrak: st, join: d(m), kontrakMulai: d(m), kontrakAkhir: a == null ? null : d(a), probAkhir: null, reminders: [], log: [] });
  x('kr-x1', 'Contoh Wahyu', 'Staff Gudang', 'Staff', 'SCM', 'u14', 'contoh.wahyu@gmail.com', '081211110001', 'PKWT', -359, 6);
  x('kr-x2', 'Contoh Dewi', 'Host Live', 'Staff', 'Marketing & Sales', 'u11', 'contoh.dewi@gmail.com', '081211110002', 'PKWT', -320, 45);
  x('kr-x3', 'Contoh Ilham', 'Desainer Magang', 'Staff', 'Branding', 'u2', 'contoh.ilham@gmail.com', '', 'Magang', -78, 12);
  x('kr-x4', 'Contoh Sinta', 'Staff Finance', 'Officer', 'Finance', null, '', '081211110004', 'PKWT', -368, -3);
  return rows;
}

/* ---------- daftar ---------- */
const stPeg = k => { const s = k.statusKontrak || ''; return s ? `<span class="pill ${s === 'PKWTT' ? 'teal' : s === 'Berakhir' ? 'red' : s === 'Probation' ? 'amber' : s === 'Magang' ? 'gray' : 'blue'}">${s}</span>` : '<span class="pill gray">Belum diisi</span>'; };
const sisaTag = e => { if (!e) return ''; const n = daysBetween(TODAY, e); return n > 60 ? '' : `<span class="s" style="color:var(--${n <= 7 ? 'red' : 'amber'})">${sisaL(n)}</span>`; };
const byNama = (a, b) => kd(a).nama.localeCompare(kd(b).nama, 'id', { sensitivity: 'base' });
/* urutan tabel Data karyawan: klik judul kolom (?urut=nama|dept|level&arah=naik|turun) */
const KR_URUT = { nama: byNama, dept: (a, b) => (kd(a).dept || '~').localeCompare(kd(b).dept || '~', 'id', { sensitivity: 'base' }) || byNama(a, b), level: (a, b) => LEVELS.indexOf(kd(a).level) - LEVELS.indexOf(kd(b).level) || byNama(a, b) };
function krTh(q, key, label, cls) {
  const on = (q.urut in KR_URUT ? q.urut : 'nama') === key, turun = on && q.arah !== 'turun' ? 'turun' : 'naik';
  const ket = key === 'level' ? ['Intern → Direktur', 'Direktur → Intern'] : ['A–Z', 'Z–A'];
  const href = `#/karyawan?${q.tab === 'keluar' ? 'tab=keluar&' : ''}urut=${key}${turun === 'turun' ? '&arah=turun' : ''}`;
  return `<th${cls ? ` class="${cls}"` : ''} aria-sort="${on ? (q.arah === 'turun' ? 'descending' : 'ascending') : 'none'}"><a class="thsort${on ? ' on' : ''}" href="${href}" title="Urutkan ${ket[turun === 'turun' ? 1 : 0]}">${label}<span class="arr" aria-hidden="true">${on ? (q.arah === 'turun' ? '↓' : '↑') : '↕'}</span></a></th>`;
}
function vKaryawan(q) {
  if (!isHCGA()) return noAccess();
  krSync();
  const tab = q.tab === 'keluar' ? 'keluar' : 'aktif', act = S.karyawan.filter(krAktif), out = S.karyawan.filter(k => !krAktif(k));
  const fu = KR_URUT[q.urut] || byNama, L = (tab === 'aktif' ? act : out).slice().sort((a, b) => q.arah === 'turun' ? fu(b, a) : fu(a, b));
  const noEnd = act.filter(k => krKurang(k)).length, near = act.filter(k => { const e = contractEnd(k); return e && daysBetween(TODAY, e) <= 30; }).length;
  const tb = L.map(k => { const x = kd(k), e = contractEnd(k), u = krUser(k); return `<tr class="click" data-href="#/karyawan/${k.id}"><td><b>${esc(x.nama)}</b><span class="s">${esc(x.jabatan || '–')}</span></td><td>${esc(x.level)}</td><td>${esc(x.dept || '–')}<span class="s">${esc(x.company)}</span></td><td class="hide-sm">${x.atasan ? esc(user(x.atasan).nama) : '<span class="faint">–</span>'}</td><td class="hide-sm">${x.hp ? `<span class="num">${esc(x.hp)}</span>` : '<span class="faint">No. HP kosong</span>'}<span class="s">${esc(x.email || 'Email kosong')}</span></td><td>${stPeg(k)}<span class="s">${u ? '' : 'belum punya akun'}</span></td><td class="num hide-sm">${fdy(k.kontrakMulai || k.join)}</td><td class="num">${e ? fdy(e) + sisaTag(e) : krKurang(k) ? '<span style="color:var(--amber)">Belum diisi</span>' : '<span class="faint">–</span>'}</td></tr>`; }).join('');
  return `<div class="page-head"><div><div class="eyebrow">Administrasi</div><h1>Data Karyawan</h1><p class="muted">Data kerja dan masa kontrak. Hanya tim HC yang bisa membuka halaman ini.</p></div><div class="btns"><button class="btn" data-act="kr-export">${ic('dl')} Export</button><button class="btn" data-act="kr-import">Import Excel</button><button class="btn primary" data-act="kr-edit">${ic('plus')} Tambah karyawan</button></div></div>
  <div class="tiles">${tile('Karyawan aktif', act.length, `${act.filter(k => k.userId).length} punya akun · ${act.filter(k => !k.userId).length} belum`)}${tile('Kontrak berakhir ≤ 30 hari', near, '<a class="link" href="#/ta-reminder">Buka Reminder kontrak</a>')}${tile('Data kontrak belum lengkap', noEnd, 'status atau tanggal akhir kosong')}</div>
  <div class="tabs"><a href="#/karyawan" class="${tab === 'aktif' ? 'on' : ''}">Aktif <span class="c">${act.length}</span></a><a href="#/karyawan?tab=keluar" class="${tab === 'keluar' ? 'on' : ''}">Sudah Keluar <span class="c">${out.length}</span></a></div>
  ${L.length ? fbar('kr' + tab, { dept: true, ph: 'Cari nama, jabatan, email…' }) + `<section class="card"><div class="tw"><table class="t krt"><thead><tr>${krTh(q, 'nama', 'Karyawan')}${krTh(q, 'level', 'Level')}${krTh(q, 'dept', 'Divisi')}<th class="hide-sm">Atasan</th><th class="hide-sm">Kontak</th><th>Status</th><th class="hide-sm">Awal kontrak</th><th>Akhir kontrak</th></tr></thead><tbody>${tb}</tbody></table></div><div class="pager" id="pager" hidden></div></section>` : card('Data karyawan', empty(tab === 'aktif' ? 'Belum ada data.' : 'Belum ada karyawan yang keluar.'))}`;
}
const krKurang = k => !k.statusKontrak || (['PKWT', 'Magang'].includes(k.statusKontrak) && !k.kontrakAkhir) || (k.statusKontrak === 'Probation' && !k.probAkhir);

/* ---------- detail + riwayat HCS ---------- */
function vKaryawanDetail(id) {
  if (!isHCGA()) return noAccess();
  const k = KR(id); if (!k) return notFound();
  const x = kd(k), u = krUser(k), e = contractEnd(k), m = k.kontrakMulai || k.join;
  const total = m && e ? daysBetween(m, e) : 0, pct = total > 0 ? Math.max(0, Math.min(100, Math.round(daysBetween(m, TODAY) / total * 100))) : null;
  const sec = (title, list, href, t, s) => card(title, list.length ? `<div class="list">${list.slice(0, 5).map(o => row({ href: href(o), title: t(o), sub: s(o), right: ST[o.status] ? pill(o.status) : '' })).join('')}</div>` : empty('Belum ada.'), list.length > 5 ? `<span class="muted" style="font-size:12.5px">5 terbaru dari ${list.length}</span>` : list.length ? `<span class="muted num" style="font-size:12.5px">${list.length}</span>` : '');
  const last = a => a.slice().reverse(), tglOf = o => o.berangkat || o.tanggal || o.join || o.akhir || '', own = a => u ? last(a.filter(o => o.userId === u.id)).sort((p, q) => tglOf(q).localeCompare(tglOf(p))) : [];
  const tr = u ? last(S.trainings.filter(t => t.userId === u.id || t.peserta.includes(u.id))) : [], rv = own(S.reviews), onb = own(S.onb);
  const rem = krReminders(k, true);
  const hist = !u ? card('Riwayat di HCS', empty('Belum ada riwayat karena karyawan ini belum punya akun HCS. Riwayat muncul setelah akunnya aktif dengan email yang sama.'))
    : sec('Perjalanan dinas', own(S.trips), o => `#/dinas/${o.id}`, o => esc(o.tujuan), o => `${esc(o.no)} · ${range(o.berangkat, o.pulang)}`)
    + sec('Permintaan pembelian', own(S.aset), o => `#/aset/${o.id}`, o => esc(o.nama), o => `${esc(o.no)} · ${o.qty} unit`)
    + sec('Booking mobil', own(S.cars), o => `#/mobil/${o.id}`, o => esc(o.tujuan), o => `${esc(o.no)} · ${fdy(o.tanggal)}`)
    + sec('Training', tr, o => `#/training/${o.id}`, o => esc(o.judul), o => `${esc(o.no)} · ${fdy(o.tanggal)}`)
    + sec('Onboarding', onb, o => `#/onb/${o.id}`, o => `Bergabung ${fdy(o.join)}`, o => o.status === 'berjalan' ? 'Sedang berjalan' : 'Selesai')
    + sec('Review probation & kontrak', rv, o => o.status === 'selesai' ? `#/pr/${o.id}` : `#/review/${o.userId}`, o => o.jenis === 'probation' ? 'Probation' : 'Kontrak', o => `Berakhir ${fdy(o.akhir)}${o.keputusan ? ' · ' + esc(o.keputusan.hasil) : ''}`);
  return `<a class="back" href="#/karyawan">${ic('left')} Data karyawan</a>
  <div class="page-head"><div><div class="eyebrow">Administrasi</div><h1>${esc(x.nama)}</h1><p class="muted">${esc(x.jabatan || '–')} · ${esc(x.dept || '–')}</p></div><div class="btns">${!krAktif(k) ? `${k.keluar ? `<button class="btn" data-act="kr-back" data-id="${k.id}">Aktifkan lagi</button>` : ''}` : `<button class="btn" data-act="kr-out" data-id="${k.id}">Tandai keluar</button>`}${!u ? `<button class="btn danger" data-act="kr-del" data-id="${k.id}">Hapus</button>` : ''}<button class="btn primary" data-act="kr-edit" data-id="${k.id}">${ic('edit')} Edit data</button></div></div>
  <div class="cols-main"><div>${hist}</div><div>
    ${card('Kontrak', `<div class="card-b">${kv('Status', stPeg(k))}${kv('Tanggal join', fdy(k.join))}${kv('Awal kontrak', fdy(k.kontrakMulai))}${k.statusKontrak === 'Probation' || k.probAkhir ? kv('Akhir probation', fdy(k.probAkhir)) : ''}${kv('Akhir kontrak', fdy(k.kontrakAkhir))}${k.keluar ? kv('Keluar', fdy(k.keluar)) : ''}${e && krAktif(k) ? `<div class="kbar" role="img" aria-label="${pct ?? 0}% masa ${k.statusKontrak === 'Probation' ? 'probation' : 'kontrak'} sudah berjalan"><i style="width:${pct ?? 0}%;background:var(--${daysBetween(TODAY, e) <= 7 ? 'red' : daysBetween(TODAY, e) <= 30 ? 'amber' : 'brand'})"></i></div><div class="muted" style="font-size:12.5px;margin-top:6px">${k.statusKontrak === 'Probation' ? 'Probation' : 'Kontrak'} berakhir: ${sisaL(daysBetween(TODAY, e))}</div><button class="btn sm" style="margin-top:12px" data-act="kr-remind" data-id="${k.id}">${ic('bell')} Kirim reminder</button>` : ''}</div>`)}
    ${card('Data kerja', `<div class="card-b">${kv('Level', esc(x.level))}${kv('Divisi', esc(x.dept || '–'))}${kv('Perusahaan', esc(x.company))}${kv('Atasan', x.atasan ? esc(user(x.atasan).nama) : '–')}${kv('Email', esc(x.email || '–'))}${kv('No. WhatsApp', esc(x.hp || '–'))}${kv('Akun HCS', u ? ({ aktif: 'Aktif', undangan: 'Undangan terkirim', nonaktif: 'Nonaktif' })[u.akun] || esc(u.akun) : 'Belum punya akun')}</div>`)}
    ${card('Riwayat reminder', rem.length ? `<div class="list">${rem.map(remRow).join('')}</div>` : empty('Belum pernah diingatkan.'))}
  </div></div>`;
}
const remRow = r => `<div class="row" style="cursor:default"><span class="rm"><span class="rt">${r.ke === 'karyawan' ? 'Ke karyawan' : 'Ke atasan'}${r.via ? ' · ' + (r.via === 'wa' ? 'WhatsApp' : 'Email') : ''}</span><span class="rs">${fdt(r.at)}${r.by ? ' · ' + esc(user(r.by).nama) : ''} · kontrak s.d. ${fdy(r.akhir)}</span></span></div>`;

/* ---------- form tambah / edit ---------- */
function krForm(k) {
  const u = k && krUser(k), x = k ? kd(k) : { level: 'Staff', company: COMPANIES[0] }, c = k || {}, lock = u && !isSuper();
  const dis = c2 => c2 ? ' disabled' : '';
  return `${u ? `<p class="muted" style="margin:0;font-size:12.5px">Tersambung dengan akun HCS.${lock ? ' Jabatan, level, divisi, dan atasan hanya bisa diubah Super Admin.' : ' Perubahan di sini ikut mengubah akunnya.'}</p>` : ''}<div class="fgrid">
  <div class="f full"><label>Nama lengkap</label><input type="text" name="nama" value="${esc(x.nama || '')}"${dis(lock)}${k ? '' : ' autofocus'}></div>
  <div class="f"><label>Jabatan</label><input type="text" name="jabatan" value="${esc(x.jabatan || '')}"${dis(lock)}></div><div class="f"><label>Level</label><select name="level"${dis(lock)}>${opts(LEVELS, x.level)}</select></div>
  <div class="f"><label>Divisi</label><select name="dept"${dis(lock)}>${opts([['', 'Pilih…'], ...[...new Set([...divisiList(), x.dept].filter(Boolean))].map(d => [d, d])], x.dept || '')}</select></div><div class="f"><label>Perusahaan</label><select name="company">${opts(COMPANIES, x.company)}</select></div>
  <div class="f full"><label>Atasan</label><select name="atasan"${dis(lock)}>${opts([['', 'Belum ada'], ...S.users.filter(a => a.akun === 'aktif' && a.posisi !== 'Driver' && a.id !== c.userId).map(a => [a.id, `${a.nama} · ${a.jabatan || a.dept}`])], x.atasan || '')}</select></div>
  <div class="f"><label>Email</label><input type="email" name="email" value="${esc(x.email || '')}"${dis(u)}></div><div class="f"><label>No. WhatsApp</label><input type="text" inputmode="tel" name="hp" value="${esc(x.hp || '')}" placeholder="08…"></div>
  <div class="f"><label>Status kepegawaian</label><select name="statusKontrak">${opts([['', 'Belum diisi'], ...PEG.map(s => [s, s])], c.statusKontrak || '')}</select></div><div class="f"><label>Tanggal join</label><input type="date" name="join" value="${c.join || ''}"></div>
  <div class="f"><label>Awal kontrak</label><input type="date" name="kontrakMulai" value="${c.kontrakMulai || ''}"></div><div class="f"><label>Akhir kontrak</label><input type="date" name="kontrakAkhir" value="${c.kontrakAkhir || ''}"></div>
  <div class="f"><label>Akhir probation</label><input type="date" name="probAkhir" value="${c.probAkhir || ''}"><span class="hint">Isi bila status Probation, atau PKWT yang masih masa probation</span></div></div>`;
}
function krCheck(v) {
  if (v.kontrakMulai && v.kontrakAkhir && v.kontrakAkhir <= v.kontrakMulai) return 'Akhir kontrak harus setelah awal kontrak';
  if (v.kontrakMulai && v.probAkhir && v.probAkhir <= v.kontrakMulai) return 'Akhir probation harus setelah awal kontrak';
  if (['PKWT', 'Magang'].includes(v.statusKontrak) && !v.kontrakAkhir) return 'Isi tanggal akhir kontrak';
  if (v.statusKontrak === 'Probation' && !v.probAkhir) return 'Isi tanggal akhir probation';
  return '';
}
/* review yang sedang berjalan mengikuti tanggal kontrak terbaru */
function krReviewSync(k) { const u = krUser(k), r = u && reviewFor(u), e = contractEnd(k), j = jenisAkhir(k); if (!r || !e || !j || r.keputusan) return; if (r.jenis !== j) { r.jenis = j; addLog(r, 'Jenis review diubah', j === 'probation' ? 'Probation' : 'PKWT'); } if (r.akhir !== e) { r.akhir = e; addLog(r, 'Tanggal akhir disesuaikan', fdy(e)); } }
function krSave(k, v, idn) {
  const u = krUser(k);
  if (u) {
    if (isSuper()) { Object.assign(u, idn); const a = u.atasan && user(u.atasan); if (a && a.role === 'karyawan') a.role = 'atasan'; }
    else Object.assign(u, { company: idn.company, hp: idn.hp });
    k.hp = idn.hp;
  } else Object.assign(k, idn);
  const ub = KONTRAK_KEYS.filter(x => (k[x] || '') !== (v[x] || '')).map(x => `${({ statusKontrak: 'Status', join: 'Join', kontrakMulai: 'Awal kontrak', kontrakAkhir: 'Akhir kontrak', probAkhir: 'Akhir probation' })[x]}: ${k[x] || '–'} → ${v[x] || '–'}`);
  Object.assign(k, v); if (ub.length) addLog(k, 'Mengubah data kontrak', ub.join('; '));
  krReviewSync(k);
}

/* ---------- import / export ---------- */
const KR_COL = ['nama', 'email', 'no_wa', 'jabatan', 'level', 'divisi', 'perusahaan', 'email_atasan', 'status', 'tanggal_join', 'awal_kontrak', 'akhir_kontrak', 'akhir_probation'];
function csvParse(txt) {
  txt = txt.replace(/^﻿/, ''); const head = txt.split(/\r?\n/)[0], sep = (head.match(/;/g) || []).length >= (head.match(/,/g) || []).length ? ';' : ',';
  const out = [[]]; let cur = '', qd = false;
  for (let i = 0; i < txt.length; i++) { const c = txt[i];
    if (qd) { if (c === '"' && txt[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') qd = false; else cur += c; }
    else if (c === '"') qd = true; else if (c === sep) { out[out.length - 1].push(cur.trim()); cur = ''; }
    else if (c === '\n') { out[out.length - 1].push(cur.trim()); cur = ''; out.push([]); } else if (c !== '\r') cur += c; }
  out[out.length - 1].push(cur.trim());
  return out.filter(r => r.some(Boolean));
}
/* terima 2026-12-31 atau 31/12/2026; null bila kosong, undefined bila tidak valid */
function tglIn(s) {
  if (!s || s === '-') return null;
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s), y, b, h;
  if (m) [, y, b, h] = m; else if ((m = /^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})$/.exec(s))) [, h, b, y] = m; else return undefined;
  const r = `${y}-${pad(+b)}-${pad(+h)}`, d = new Date(r + 'T00:00');
  return isNaN(d) || iso(d) !== r ? undefined : r;
}
function krImport(txt) {
  const rows = csvParse(txt), head = (rows.shift() || []).map(h => h.toLowerCase().trim()), err = []; let add = 0, upd = 0;
  if (!head.includes('nama')) return { err: ['Kolom "nama" tidak ditemukan. Pakai template yang disediakan.'], add, upd };
  rows.forEach((r, i) => {
    const g = c => (r[head.indexOf(c)] || '').trim(), no = `Baris ${i + 2}${g('nama') ? ' (' + g('nama') + ')' : ''}`;
    if (!g('nama')) return err.push(`${no}: nama kosong`);
    const tg = {}; for (const [c, key] of [['tanggal_join', 'join'], ['awal_kontrak', 'kontrakMulai'], ['akhir_kontrak', 'kontrakAkhir'], ['akhir_probation', 'probAkhir']]) { if (!head.includes(c)) continue; const t = tglIn(g(c)); if (t === undefined) return err.push(`${no}: ${c} "${g(c)}" bukan tanggal`); if (t) tg[key] = t; }
    const st = g('status') ? PEG.find(p => p.toLowerCase() === g('status').toLowerCase()) : null;
    if (g('status') && !st) return err.push(`${no}: status "${g('status')}" tidak dikenal`);
    const lv = g('level') ? LEVELS.find(p => p.toLowerCase() === g('level').toLowerCase()) : null;
    if (g('level') && !lv) return err.push(`${no}: level "${g('level')}" tidak dikenal`);
    const email = g('email').toLowerCase(), at = g('email_atasan') ? S.users.find(u => (u.email || '').toLowerCase() === g('email_atasan').toLowerCase()) : null;
    if (g('email_atasan') && !at) err.push(`${no}: atasan ${g('email_atasan')} tidak ditemukan, tetap disimpan tanpa atasan`);
    const same = email ? S.karyawan.filter(k => kd(k).email.toLowerCase() === email) : S.karyawan.filter(k => kd(k).nama.toLowerCase() === g('nama').toLowerCase());
    if (same.length > 1) return err.push(`${no}: ada lebih dari satu karyawan yang cocok, isi email`);
    let k = same[0]; const old = k || {};
    const v = { ...Object.fromEntries(KONTRAK_KEYS.map(x => [x, old[x] || null])), ...tg, ...(st ? { statusKontrak: st } : {}) }, e2 = krCheck(v);
    if (e2) return err.push(`${no}: ${e2.toLowerCase()}`);
    const x = k ? kd(k) : {}, idn = { nama: g('nama'), jabatan: g('jabatan') || x.jabatan || '', level: lv || x.level || 'Staff', dept: g('divisi') || x.dept || '', company: COMPANIES.find(c => c.toLowerCase() === g('perusahaan').toLowerCase()) || x.company || COMPANIES[0], atasan: at ? at.id : x.atasan || null, hp: g('no_wa') || x.hp || '' };
    if (!k) { k = { id: 'kr' + uid() + uid(), userId: null, email, reminders: [], log: [] }; S.karyawan.push(k); krSave(k, v, idn); add++; }
    else { if (krUser(k)) krSave(k, v, { company: x.company, hp: idn.hp, nama: x.nama, jabatan: x.jabatan, level: x.level, dept: x.dept, atasan: x.atasan }); else { krSave(k, v, idn); if (email) k.email = email; } upd++; }
  });
  return { err, add, upd };
}
function unduh(name, rows) {
  if (IS_ARTIFACT) return toast(NO_FILE_MSG);
  const csv = '﻿' + rows.map(r => r.map(v => { let s = String(v ?? ''); if (/^[=+@\t]/.test(s) || /^-\D/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; }).join(';')).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = name; document.body.appendChild(a); a.click(); a.remove();
}

/* ======================= TA · REMINDER KONTRAK ======================= */
/* template untuk karyawan yang belum punya akun HCS (tanpa tautan form) */
const TPL_TAMBAHAN = {
  offeringTtd: { judul: 'Offering bertanda tangan (selamat bergabung)', subjek: 'Selamat Bergabung di Momiasi Indonesia · {posisi}', wa: 'Halo {nama},\n\nSelamat! Terima kasih telah menyetujui dan menandatangani Surat Penawaran Kerja posisi {posisi} di Momiasi Indonesia.\n\nOffering letter yang sudah ditandatangani kedua belah pihak dapat Anda lihat dan unduh (PDF) melalui link berikut:\n{link}\n\nKami tunggu kehadiran Anda untuk proses onboarding. Informasi hari pertama akan kami sampaikan selanjutnya.\n\nSalam hangat,\nTim HCGA Momiasi Indonesia' },
  tolak: { judul: 'Informasi penolakan (kandidat)', subjek: 'Informasi Hasil Seleksi · {posisi} · Momiasi Indonesia', wa: 'Halo {nama},\n\nTerima kasih atas waktu dan minat Anda mengikuti proses rekrutmen posisi {posisi} di Momiasi Indonesia.\n\nSetelah melalui pertimbangan, saat ini kami belum dapat melanjutkan proses Anda ke tahap berikutnya.\n\nData Anda akan kami simpan untuk kesempatan lain yang sesuai.\n\nSemoga sukses selalu,\nTim Talent Acquisition Momiasi Indonesia' },
  berkas: { judul: 'Formulir interview & psikotest (kandidat)', subjek: 'Formulir Interview & Psikotest · {posisi} · Momiasi Indonesia', wa: 'Halo {nama},\n\nSebelum Interview User untuk posisi {posisi}, mohon lengkapi formulir interview dan psikotest (DISC & MBTI) melalui link berikut:\n{link}\n\nPetunjuk psikotest ada di dalam formulir. Setelah selesai, screenshot halaman hasilnya lalu unggah di formulir yang sama.\n\nTerima kasih,\nTim HCGA Momiasi Indonesia' },
  kontrak_karyawan_na: { judul: 'Reminder kontrak · karyawan belum punya akun', wa: 'Halo {nama},\n\nKami informasikan bahwa {jenis} Anda sebagai {posisi} akan berakhir pada {akhir}.\n\nTim HC akan menghubungi Anda untuk proses evaluasi bersama atasan.\n\nTerima kasih,\nTim HCGA Momiasi Indonesia', subjek: 'Pengingat {jenis} berakhir – {nama}' },
  kontrak_atasan_na: { judul: 'Reminder kontrak · atasan dari karyawan belum punya akun', wa: 'Halo {atasan},\n\nKami informasikan {jenis} {nama} ({posisi}) akan berakhir pada {akhir}.\n\nMohon infokan ke HC paling lambat {batas} apakah {nama} diperpanjang, diangkat tetap, atau tidak diperpanjang.\n\nTerima kasih,\nTim HCGA Momiasi Indonesia', subjek: 'Konfirmasi {jenis} – {nama}' }
};
const taTpls = () => ({ ...S.taTpl, ...Object.fromEntries(Object.entries(TPL_TAMBAHAN).map(([k, t]) => [k, S.taTpl[k] || { ...t }])) });
const remL = k => jenisAkhir(k) === 'probation' ? 'masa probation' : k.statusKontrak === 'Magang' ? 'masa magang' : 'kontrak PKWT';
/* pengingat untuk periode kontrak yang sekarang (perpanjangan = mulai dari nol lagi) */
function krReminders(k, all) {
  const e = contractEnd(k), own = (k.reminders || []).slice();
  if (k.userId) S.reviews.filter(r => r.userId === k.userId).forEach(r => r.reminders.forEach(x => { if (!x.kr) [].concat(x.ke).forEach(ke => own.push({ at: x.at, ke, akhir: r.akhir })); }));
  return own.filter(r => all || r.akhir === e).sort((a, b) => b.at - a.at);
}
const remSoon = h => S.karyawan.filter(k => { const e = krAktif(k) && contractEnd(k); return e && daysBetween(TODAY, e) <= h; }).sort((a, b) => contractEnd(a).localeCompare(contractEnd(b)));
const remTodo = () => remSoon(30).filter(k => !krReminders(k).some(r => r.ke === 'atasan'));
function vTaReminder(q) {
  if (!isHCGA()) return noAccess();
  krSync();
  const tab = ['30', '60', '90', 'riwayat'].includes(q.tab) ? q.tab : '30', todo = remTodo().length;
  let body;
  if (tab === 'riwayat') {
    const log = S.karyawan.flatMap(k => krReminders(k, true).map(r => ({ k, r }))).sort((a, b) => b.r.at - a.r.at);
    body = log.length ? fbar('remlog', { status: false, ph: 'Cari karyawan…' }) + `<section class="card"><div class="tw"><table class="t"><thead><tr><th>Karyawan</th><th>Dikirim ke</th><th>Lewat</th><th class="hide-sm">Oleh</th><th>Waktu</th></tr></thead><tbody>${log.map(({ k, r }) => `<tr class="click" data-href="#/karyawan/${k.id}"><td><b>${esc(kd(k).nama)}</b><span class="s">kontrak s.d. ${fdy(r.akhir)}</span></td><td>${r.ke === 'karyawan' ? 'Karyawan' : esc(r.nama || user(kd(k).atasan).nama)}</td><td>${r.via ? (r.via === 'wa' ? 'WhatsApp' : 'Email') : '–'}</td><td class="hide-sm">${r.by ? esc(user(r.by).nama) : '–'}</td><td class="num">${fdt(r.at)}</td></tr>`).join('')}</tbody></table></div></section>` : card('Riwayat reminder', empty('Belum ada reminder yang dikirim.'));
  } else {
    const L = remSoon(+tab);
    const st = (k, ke) => { const r = krReminders(k).filter(x => x.ke === ke); if (!r.length) return '<span class="faint">belum</span>'; const v = [...new Set(r.map(x => x.via).filter(Boolean))].map(x => x === 'wa' ? 'WA' : 'Email').join(' + '); return `<span class="num">${fdt(r[0].at)}</span><span class="s">${v || 'terkirim'}</span>`; };
    body = L.length ? fbar('rem' + tab, { dept: true, ph: 'Cari karyawan atau atasan…' }) + `<section class="card"><div class="tw"><table class="t"><thead><tr><th>Karyawan</th><th>User / atasan</th><th>Berakhir</th><th class="hide-sm">Reminder ke user</th><th class="hide-sm">Reminder ke karyawan</th><th>Status</th><th></th></tr></thead><tbody>${L.map(k => { const x = kd(k), e = contractEnd(k), n = daysBetween(TODAY, e), done = krReminders(k).some(r => r.ke === 'atasan');
      return `<tr class="click" data-href="#/karyawan/${k.id}"><td><b>${esc(x.nama)}</b><span class="s">${esc(x.jabatan)} · ${esc(x.dept)} · ${k.statusKontrak}</span></td><td>${x.atasan ? esc(user(x.atasan).nama) : '<span style="color:var(--amber)">Belum ada atasan</span>'}</td><td class="num">${fdy(e)}<span class="s" style="color:var(--${n <= 7 ? 'red' : n <= 30 ? 'amber' : 'muted'})">${sisaL(n)}</span></td><td class="hide-sm">${st(k, 'atasan')}</td><td class="hide-sm">${st(k, 'karyawan')}</td><td><span class="pill ${done ? 'teal' : n <= 30 ? 'red' : 'gray'}">${done ? 'Sudah diingatkan' : 'Belum diingatkan'}</span></td><td class="r"><button class="btn sm ${done ? '' : 'primary'}" data-act="kr-remind" data-id="${k.id}">${done ? 'Kirim lagi' : 'Kirim reminder'}</button></td></tr>`; }).join('')}</tbody></table></div></section>` : card('Reminder kontrak', empty(`Tidak ada kontrak yang berakhir dalam ${tab} hari.`));
  }
  const kosong = S.karyawan.filter(k => krAktif(k) && krKurang(k)).length;
  return `<div class="page-head"><div><div class="eyebrow">Akuisisi Talenta</div><h1>Pengingat Kontrak</h1><p class="muted">Ingatkan user (atasan) tentang kontrak, probation, dan magang yang akan habis, lewat WhatsApp atau email.</p></div><a class="btn" href="#/ta-set">Ubah template pesan</a></div>
  ${kosong ? `<div class="note-line">${kosong} karyawan belum punya status atau tanggal akhir kontrak, jadi tidak muncul di sini. <a class="link" href="#/karyawan">Lengkapi datanya</a></div>` : ''}
  <div class="tabs">${[['30', '≤ 30 Hari', remSoon(30).length], ['60', '≤ 60 Hari', remSoon(60).length], ['90', '≤ 90 Hari', remSoon(90).length]].map(([t, l, n]) => `<a href="#/ta-reminder?tab=${t}" class="${tab === t ? 'on' : ''}">${l} <span class="c">${n}</span></a>`).join('')}<a href="#/ta-reminder?tab=riwayat" class="${tab === 'riwayat' ? 'on' : ''}">Riwayat</a></div>
  ${todo && tab === '30' ? `<p class="muted" style="margin:0 0 12px"><b style="color:var(--red)">${todo}</b> user belum diingatkan. Reminder tercatat saat tombol WhatsApp atau Email ditekan.</p>` : ''}${body}`;
}
function remindModal(k) {
  const x = kd(k), u = krUser(k), a = x.atasan ? user(x.atasan) : null, e = contractEnd(k), T = taTpls();
  if (!e) return toast('Tanggal akhir kontrak belum diisi');
  const v = { nama: x.nama, posisi: x.jabatan, akhir: fdl(e), jenis: remL(k), batas: fdl(e <= TODAY ? TODAY : e <= addDays(TODAY, 7) ? addDays(e, -1) : addDays(TODAY, 7)), atasan: a ? a.nama : '' };
  // review hanya dibuat saat reminder benar-benar dikirim; tautan form karyawan memakai halaman tugas
  const pre = jenisAkhir(k) === 'probation' ? 'prob' : 'pkwt', msg = (key, link) => { const t = akunTpl(`${pre}_${key.replace('kontrak_', '')}${u && k.statusKontrak !== 'Magang' ? '' : '_na'}`); return { text: fillTpl(e < TODAY ? t.wa.replace(/akan berakhir/g, 'sudah berakhir') : t.wa, { ...v, link }), subjek: fillTpl(t.subjek, v) }; };
  const rows = [];
  if (a) rows.push({ ke: `${a.nama} (user / atasan)`, hp: a.hp || '', email: a.email || '', ref: `k:${k.id}:atasan`, ...msg('kontrak_atasan', u ? fakeLink('review/' + u.id) : '') });
  rows.push({ ke: `${x.nama} (karyawan)`, hp: x.hp, email: x.email, ref: `k:${k.id}:karyawan`, ...msg('kontrak_karyawan', fakeLink('tugas/')) });
  sendModal(`Reminder ${remL(k)} · ${esc(x.nama)}`, rows, null, a ? '' : 'Atasan belum diisi di Data karyawan, jadi reminder ke user belum bisa dikirim.');
}
function krMarkSent(id, ke, via) {
  const k = KR(id); if (!k) return;
  setTimeout(rerender, 50);
  const x = kd(k), u = krUser(k), e = contractEnd(k), a = x.atasan ? user(x.atasan) : null, jl = remL(k);
  const first = !krReminders(k).some(r => r.ke === ke);
  (k.reminders = k.reminders || []).push({ at: Date.now(), ke, via, akhir: e, by: me().id, nama: ke === 'atasan' && a ? a.nama : x.nama });
  addLog(k, `Mengirim reminder ke ${ke === 'atasan' ? 'user' : 'karyawan'} via ${via === 'wa' ? 'WhatsApp' : 'email'}`);
  if (u && k.statusKontrak !== 'Magang') {
    const r = ensureReview(u); r.reminders.push({ at: Date.now(), ke: [ke], kr: 1 }); addLog(r, `Mengirim pengingat ${jl} ke ${ke} via ${via === 'wa' ? 'WhatsApp' : 'email'}`);
    if (first && ke === 'karyawan' && r.jenis === 'pkwt') notify(u.id, `Kontrak Anda berakhir ${fd(r.akhir)}. Isi Employment Contract Review.`, `#/ecr/${r.id}`);
    if (first && ke === 'atasan' && a) notify(a.id, r.jenis === 'probation' ? `Probation ${u.nama} berakhir ${fd(r.akhir)}. Isi probation feedback.` : `Pengingat: ${jl} ${u.nama} berakhir ${fd(r.akhir)}`, r.jenis === 'probation' ? `#/pfb/${r.id}` : `#/review/${u.id}`);
  }
}

const KR_ACT = {
  'kr-edit': d => { const k = d.id ? KR(d.id) : null;
    modal(k ? `Edit · ${esc(kd(k).nama)}` : 'Tambah karyawan', krForm(k), 'Simpan', fd => {
      const g = n => (fd.get(n) || '').trim(), x = k ? kd(k) : {}, u = k && krUser(k), lock = u && !isSuper();
      const idn = { nama: lock ? x.nama : g('nama'), jabatan: lock ? x.jabatan : g('jabatan'), level: lock ? x.level : g('level'), dept: lock ? x.dept : g('dept'), company: g('company'), atasan: lock ? x.atasan : g('atasan') || null, hp: g('hp') };
      if (!idn.nama || !idn.jabatan) { toast('Isi nama dan jabatan'); return false; }
      const email = u ? null : g('email').toLowerCase();
      if (email && cekEmail(email)) { toast(cekEmail(email)); return false; }
      if (email && S.karyawan.some(o => o !== k && kd(o).email.toLowerCase() === email)) { toast('Email ini sudah dipakai karyawan lain'); return false; }
      const v = Object.fromEntries(KONTRAK_KEYS.map(n => [n, g(n) || null])), er = krCheck(v);
      if (er) { toast(er); return false; }
      const o = k || { id: 'kr' + uid() + uid(), userId: null, email: '', reminders: [], log: [] };
      if (!k) S.karyawan.push(o);
      if (!u) o.email = email;
      krSave(o, v, idn); krSync(); rerender(); if (!k) go(`#/karyawan/${o.id}`); toast('Data karyawan disimpan');
    }); },
  'kr-out': d => { const k = KR(d.id); modal(`Tandai ${esc(kd(k).nama)} keluar?`, `<div class="f"><label>Tanggal keluar</label><input type="date" name="tgl" value="${TODAY}"></div><p class="muted" style="margin:0;font-size:12.5px">Data pindah ke tab Sudah keluar dan tidak diingatkan lagi.${k.userId ? ' Akun HCS tetap bisa login; nonaktifkan lewat Pengaturan bila perlu.' : ''}</p>`, 'Tandai keluar', fd => { k.keluar = fd.get('tgl') || TODAY; addLog(k, 'Menandai keluar', fdy(k.keluar)); rerender(); toast('Data diperbarui'); }); },
  'kr-back': d => { const k = KR(d.id); k.keluar = null; addLog(k, 'Mengaktifkan lagi'); rerender(); toast('Karyawan aktif lagi'); },
  'kr-del': d => { const k = KR(d.id); modal(`Hapus data ${esc(kd(k).nama)}?`, '<p style="margin:0">Data karyawan dan riwayat remindernya dihapus permanen dan tidak bisa dikembalikan.</p>', 'Hapus permanen', () => { hapusData('karyawan', d.id).then(() => { save(); go('#/karyawan'); toast('Data dihapus'); }).catch(e => toast(e.message)); }, true); },
  'kr-remind': d => remindModal(KR(d.id)),
  'kr-tpl': () => unduh('template-data-karyawan.csv', [KR_COL, ['Contoh Nama', 'contoh@gmail.com', '081234567890', 'Content Writer', 'Staff', 'Branding', 'Momiasi Indonesia', '', 'PKWT', '01/01/2026', '01/01/2026', '31/12/2026', '']]),
  'kr-export': () => { krSync(); unduh(`data-karyawan-${TODAY}.csv`, [KR_COL, ...S.karyawan.filter(krAktif).sort(byNama).map(k => { const x = kd(k); return [x.nama, x.email, x.hp, x.jabatan, x.level, x.dept, x.company, x.atasan ? user(x.atasan).email : '', k.statusKontrak, k.join, k.kontrakMulai, k.kontrakAkhir, k.probAkhir]; })]); },
  'kr-import': () => modal('Import data karyawan', `<ol style="margin:0;padding-left:18px;line-height:1.7"><li>Unduh template, isi satu baris per karyawan.</li><li>Di Excel pilih Simpan Sebagai → CSV, lalu unggah di sini.</li><li>Email yang sudah ada diperbarui, yang belum ada ditambahkan. Tidak ada akun yang dibuat.</li></ol><p class="muted" style="margin:0;font-size:12.5px">Tanggal: 31/12/2026 atau 2026-12-31. Status: ${PEG.join(', ')}. Level: ${LEVELS.join(', ')}. Untuk yang sudah punya akun, hanya data kontrak dan no. WA yang diperbarui.</p><button type="button" class="btn sm" data-act="kr-tpl" style="align-self:flex-start">${ic('dl')} Unduh template</button><div class="f"><label>File CSV</label><input type="file" name="file" accept=".csv,text/csv"></div>`, 'Import', fd => {
    const f = fd.get('file'); if (!f || !f.size) { toast('Pilih file CSV dulu'); return false; }
    f.text().then(t => { krSync(); const r = krImport(t); rerender(); if (r.err.length) setTimeout(() => modal('Hasil import', `<p style="margin:0"><b>${r.add}</b> ditambahkan, <b>${r.upd}</b> diperbarui. Perlu dicek:</p><ul style="margin:0;padding-left:18px;max-height:260px;overflow:auto">${r.err.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`, 'Tutup', () => {}), 100); else toast(`${r.add} ditambahkan, ${r.upd} diperbarui`); });
  })
};
