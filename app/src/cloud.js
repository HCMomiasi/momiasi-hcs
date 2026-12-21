/* ===== cloud: Supabase sebagai sumber data =====
   Pola: aplikasi tetap bekerja di objek S (sama seperti prototype). save() menghitung selisih
   terhadap snapshot terakhir dari server lalu mengirim insert/update per baris. Aturan bisnis
   ditegakkan di database (RLS + trigger guard); bila ditolak, pesan server ditampilkan dan data dimuat ulang. */
const CFG = window.__HCS_CLOUD__;
const BASE = location.origin + location.pathname;
const AUTH_HASH = /type=(recovery|invite|signup|magiclink)/.exec(location.hash)?.[1] || (new URLSearchParams(location.search).has('aktivasi') ? 'recovery' : null);
const sb = supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit' } });
const TBL = { users: 'profiles', vehicles: 'vehicles', trips: 'trips', cars: 'cars', roomb: 'roomb', aset: 'aset', kons: 'konsumsi', trainings: 'trainings', onb: 'onb', evals: 'evals', fpk: 'fpk', cands: 'cands', karyawan: 'karyawan', reviews: 'reviews', a360: 'a360', a360j: 'a360j', karir: 'karir', karirNilai: 'karir_nilai', karirSurat: 'karir_surat', ldp: 'lead_periode', ldj: 'lead_jawab', pmBoards: 'pm_boards', pmCards: 'pm_cards', calCals: 'cal_cals', calEvents: 'cal_events', notifs: 'notifs' };
const SETK = ['akunTpl', 'rooms', 'rateA', 'rateB', 'zona', 'lndBudget', 'ldTpl', 'qsets', 'onbTmpl', 'taTpl', 'taMeet', 'taOffer', 'taTtd', 'delegasi', 'alur', 'divisi'];
const blank = () => ({ pmBoards: [], pmCards: [], calCals: [], calEvents: [], v: 10, persona: 'karyawan', loggedIn: false, meId: null, seq: {}, delegasi: null, alur: {}, divisi: [], akunTpl: {}, rooms: [], rateA: {}, rateB: [], zona: [], lndBudget: {}, ldTpl: [], qsets: [], onbTmpl: [], taTpl: {}, taMeet: '', taOffer: null, taTtd: null, ...Object.fromEntries(Object.keys(TBL).map(k => [k, []])) });
krSync = () => {};   // baris direktori dibuat & disambungkan oleh trigger database
let SNAP = {}, SESSION = null, BUSY = 0, PUB = null;
S = blank();

/* ---------- muat data ---------- */
async function fetchAll(t, cols = 'data') {
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb.from(t).select(cols).order(t === 'settings' ? 'key' : 'id').range(from, from + 999);
    if (error) throw error;
    rows.push(...data);
    if (data.length < 1000) return rows;
  }
}
async function loadAll() {
  const keys = Object.keys(TBL);
  const [sets, ...lists] = await Promise.all([fetchAll('settings', 'key,data'), ...keys.map(k => fetchAll(TBL[k]))]);
  const n = blank(), snap = { settings: {} };
  keys.forEach((k, i) => { n[k] = lists[i].map(r => r.data); snap[k] = Object.fromEntries(n[k].map(o => [o.id, JSON.stringify(o)])); });
  sets.forEach(r => { if (SETK.includes(r.key)) n[r.key] = r.data; });
  if (!sets.some(r => r.key === 'qsets')) { const q = await sb.rpc('qsets_public'); n.qsets = q.data || []; }
  SETK.forEach(k => { snap.settings[k] = JSON.stringify(n[k] ?? null); });
  const mx = (re, src) => Math.max(0, ...[...JSON.stringify(src).matchAll(re)].map(m => +m[1]));
  n.seq = { AST: mx(/AST-\d{4}-(\d{3})/g, n.aset), PGM: mx(/PGM\/\d{4}\/\d{2}\/(\d{3})/g, n.trainings) };
  const meU = n.users.find(u => u.id === SESSION?.user.id);
  if (!['admin', 'superadmin'].includes(meU?.role)) n.users = n.users.filter(u => u.akun !== 'menunggu');
  Object.assign(n, { loggedIn: !!meU && meU.akun === 'aktif', meId: meU?.id || null, persona: meU ? personaOf(meU, n) : 'karyawan' });
  S = n; SNAP = snap;
  return meU;
}
function personaOf(u, n = S) {
  if (u.role === 'superadmin') return 'superadmin';
  if (u.role === 'admin') return 'admin';
  if (u.posisi === 'Driver') return 'driver';
  if (u.level === 'Direktur') return 'direktur';
  if (u.role === 'atasan') return 'atasan';
  return n.onb.some(o => o.userId === u.id && o.status === 'berjalan') ? 'baru' : 'karyawan';
}

/* ---------- simpan (diff -> insert/update) ---------- */
let QUEUED = false, chain = Promise.resolve();
save = function () { if (!S.loggedIn || QUEUED) return; QUEUED = true; queueMicrotask(() => { QUEUED = false; chain = chain.then(push).catch(syncFail); }); };
async function push() {
  const myId = S.meId; let changed = false;
  for (const [k, t] of Object.entries(TBL)) {
    const snap = SNAP[k] || (SNAP[k] = {});
    for (const o of [...S[k]]) {
      const j = JSON.stringify(o);
      if (snap[o.id] === j) continue;
      BUSY++;
      try {
        if (!(o.id in snap) && k === 'users') { const old = o.id, r = await fn('create', { profile: o }); Object.assign(o, r.profile); if (o.id !== old) remapId(old, o.id); }
        else if (!(o.id in snap) && k === 'notifs' && o.userId !== myId) {
          const { error } = await sb.from(t).insert({ id: o.id, data: o }); if (error) throw error;
          S.notifs = S.notifs.filter(x => x !== o); continue;
        } else {
          const q = o.id in snap ? sb.from(t).update({ data: o }).eq('id', o.id) : k === 'karyawan' ? sb.from(t).upsert({ id: o.id, data: o }) : sb.from(t).insert({ id: o.id, data: o });
          const { data, error } = await q.select('data').maybeSingle();
          if (error) throw error;
          if (!data) throw new Error('Anda tidak berhak mengubah data ini');
          // data berubah lagi selama request (mis. token link dibuat saat modal kirim terbuka): jangan ditimpa
          // dengan versi server; tandai versi server sebagai tersimpan supaya perubahan lokal ikut terkirim berikutnya
          if (JSON.stringify(o) !== j) { snap[o.id] = JSON.stringify(data.data); save(); continue; }
          for (const key in data.data) if (JSON.stringify(o[key]) !== JSON.stringify(data.data[key])) { o[key] = data.data[key]; changed = true; }
        }
        snap[o.id] = JSON.stringify(o);
      } finally { BUSY--; }
    }
  }
  for (const k of SETK) {
    const j = JSON.stringify(S[k] ?? null);
    if (SNAP.settings[k] === j || (k === 'qsets' && !isHCGA())) continue;
    const { error } = await sb.from('settings').upsert({ key: k, data: S[k] ?? null });
    if (error) throw error;
    SNAP.settings[k] = j;
  }
  if (changed) softRender();
}
function remapId(a, b) {
  for (const k of Object.keys(TBL)) S[k] = S[k].map(o => { const j = JSON.stringify(o); return j.includes(a) ? Object.assign(o, JSON.parse(j.split(a).join(b))) : o; });
}
async function syncFail(e) {
  const msg = e?.message || String(e);
  toast(/JWT|token/i.test(msg) ? 'Sesi berakhir, silakan login ulang' : 'Tidak tersimpan: ' + msg);
  try { await loadAll(); } catch (_) {}
  render();
}
function softRender() { if (!$('#modal').classList.contains('open') && !document.activeElement?.closest('form')) rerenderQuiet(); }
function rerenderQuiet() { const y = window.scrollY; render(); window.scrollTo(0, y); }
nextNo = p => `${p}/AUTO`;
hapusData = async (k, id) => {
  await chain;
  const { data, error } = await sb.from(TBL[k]).delete().eq('id', id).select('id');
  if (error) throw error;
  if (!data?.length) throw new Error('Data tidak bisa dihapus: sudah diproses atau Anda tidak berhak');
  S[k] = S[k].filter(x => x.id !== id); delete (SNAP[k] || {})[id];
};
gantiEmail = async (email, password) => {
  if (!password) throw new Error('Masukkan password Anda saat ini');
  const { data, error } = await sb.functions.invoke('ganti-email', { body: { email, password } });
  if (error) { let m = error.message; try { m = (await error.context.json()).error || m; } catch (_) {} throw new Error(m); }
  await sb.auth.refreshSession();
  const u = me(); u.email = data.email; if (SNAP.users && SNAP.users[u.id]) SNAP.users[u.id] = JSON.stringify(u);
};
async function fn(action, body = {}) {
  const { data, error } = await sb.functions.invoke('admin-user', { body: { action, redirectTo: BASE + '?aktivasi=1', ...body } });
  if (error) { let m = error.message; try { m = (await error.context.json()).error || m; } catch (_) {} throw new Error(m); }
  return data;
}

/* ---------- jadwal mobil kantor (ringkasan dari server, terlihat semua karyawan) ---------- */
/* form publik survey leadership (tanpa login): info & kirim lewat RPC lead_publik / lead_publik_kirim */
const LDXI = {};
ldxPublikInfo = pid => {
  if (!(pid in LDXI)) { LDXI[pid] = 'muat'; sb.rpc('lead_publik', { pid }).then(({ data, error }) => { LDXI[pid] = error || !data ? null : data; render(); }); }
  return LDXI[pid];
};
ldxPublikKirim = async (pid, nama, target, s) => {
  const { error } = await sb.rpc('lead_publik_kirim', { pid, nama, target, s });
  if (error) throw new Error(error.message);
};
/* hasil 360° untuk atasan (non-HC): tabel a360/a360j hanya bisa dibaca HC, jadi atasan mengambil ringkasan anonim lewat RPC */
const A3R = {};
a360Untuk = r => {
  if (!r || r.userId === me().id) return null;
  if (isHCGA()) { const s = a360Review(r); return s ? a360Hasil(s) : null; }
  if (!(r.id in A3R)) {
    A3R[r.id] = 'muat';
    sb.rpc('a360_hasil', { rid: r.id }).then(({ data, error }) => { A3R[r.id] = error || !data ? null : a360Hitung(data.js || [], data.batas, data); rerenderQuiet(); });
  }
  return A3R[r.id];
};

let ARM_T = 0;
jadwalMobil = () => {
  const m = new Map((S.armada || []).map(c => [c.id, c]));
  S.cars.forEach(c => { if (c.assign?.type === 'kantor') m.set(c.id, c); });   // milik sendiri / HC: data lengkap & terbaru
  return [...m.values()].filter(c => c.assign?.type === 'kantor' && MOBIL_ST.includes(c.status));
};
armadaSegarkan = (paksa) => {
  if (!S.loggedIn || (!paksa && Date.now() - ARM_T < 30000)) return;
  ARM_T = Date.now();
  sb.rpc('jadwal_mobil').then(({ data, error }) => { if (error || !data) return; S.armada = data; if (/^#\/mobil(\?|$)/.test(location.hash)) rerenderQuiet(); else { const f = document.querySelector('form[data-form=mobil]'); if (f) mobilPilihan(f); } });
};
setInterval(() => { if (/^#\/mobil(\?|$)/.test(location.hash) && !document.hidden) { ARM_T = 0; armadaSegarkan(); } }, 60000);

/* ---------- unggah berkas ke Storage ---------- */
document.addEventListener('change', async e => {
  const inp = e.target;
  if (inp.type !== 'file' || !S.loggedIn || !inp.files.length || inp.dataset.noup) return;
  const files = [...inp.files].filter(f => !/\.csv$/i.test(f.name));
  if (!files.length) return;
  delete inp.dataset.driveGagal;
  if (files.some(f => f.size > 10 * 1024 * 1024)) { toast('Maksimal 10 MB per file'); inp.value = ''; return; }
  const form = inp.form, btn = form && form.querySelector('button:not([type=button])'); if (btn) btn.disabled = true;
  try {
    for (const f0 of files) {
      const f = await keJpg(f0);   // foto iPhone (HEIC) disimpan sebagai JPG supaya bisa dibuka di semua perangkat
      if (f !== f0) UPL.set(fkey(f0), { file: f.name });
      const path = `${S.meId}/${Date.now()}-${f.name.replace(/[^\w.\-]+/g, '_')}`;
      const up = await sb.storage.from('files').upload(path, f); if (up.error) throw up.error;
      const r = await sb.from('uploads').insert({ name: f.name, path, viewers: viewersFor() }); if (r.error) throw r.error;
      UPL.set(fkey(f0), { ...(UPL.get(fkey(f0)) || { file: f.name }), path });   // path unik: dipakai untuk membuka berkas kandidat oleh interviewer
      if (inp.dataset.doc) {   // dokumen karyawan → langsung ke Google Drive HC, tidak disimpan di HCS
        toast('Menyimpan ke Google Drive HC…');
        const { data, error } = await sb.functions.invoke('ke-drive', { body: { path, doc: inp.dataset.doc, konteks: inp.dataset.konteks || '' } });
        if (error) {   // Drive sedang bermasalah: berkas tetap aman di HCS (hanya pengunggah, HC & atasan yang bisa membuka)
          let m = error.message; try { m = (await error.context.json()).error || m; } catch (_) {}
          inp.dataset.driveGagal = 1; toast('Belum bisa ke Google Drive (' + m + '). File disimpan sementara di HCS.');
        } else UPL.set(fkey(f0), { file: data.name, drive: data.url });
      }
    }
    if (!inp.dataset.driveGagal) toast(inp.dataset.doc ? 'Tersimpan di Google Drive HC' : files.length > 1 ? `${files.length} file terunggah` : 'File terunggah');
  } catch (err) { toast('Gagal mengunggah: ' + err.message + '. Coba pilih file lagi.'); inp.value = ''; }
  finally { if (btn) btn.disabled = false; }
}, true);
const UPL = new Map(), fkey = f => `${f.name}|${f.size}|${f.lastModified}`;
let HEIC_LIB = null;
async function keJpg(f) {
  if (!/\.hei[cf]$/i.test(f.name) && !/^image\/hei[cf]/i.test(f.type)) return f;
  try {
    toast('Mengubah foto HEIC ke JPG…');
    HEIC_LIB = HEIC_LIB || new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/heic-to@1.6.7/dist/iife/heic-to.js'; s.onload = () => ok(window.HeicTo); s.onerror = () => { HEIC_LIB = null; no(new Error('konverter gagal dimuat')); }; document.head.appendChild(s); });
    const b = await (await HEIC_LIB)({ blob: f, type: 'image/jpeg', quality: 0.85 });
    return new File([b], f.name.replace(/\.hei[cf]$/i, '') + '.jpg', { type: 'image/jpeg', lastModified: f.lastModified });
  } catch (_) { return f; }   // gagal konversi: simpan file aslinya, halaman link tetap mencoba menampilkannya
}
fileRef = f => UPL.get(fkey(f)) || { file: f.name };
/* siapa saja yang boleh membuka berkas ini selain pengunggah & HC: pemilik pengajuan yang sedang dibuka + atasannya */
function viewersFor() {
  const [p0, p1] = parse().parts, src = { dinas: S.trips, onb: S.onb, training: S.trainings, aset: S.aset, mobil: S.cars }[p0];
  const rec = src && src.find(x => x.id === p1), owner = rec?.userId;
  const ids = [owner, owner && user(owner).atasan, rec?.caPic, me().atasan, ...(rec?.peserta || [])];
  return [...new Set(ids.filter(x => x && x !== S.meId && /^[0-9a-f-]{36}$/.test(x)))];
}
document.addEventListener('click', async e => {
  const el = e.target.closest('.file'); if (!el || !S.loggedIn || e.target.closest('[data-act]')) return;
  if (el.dataset.drive) { if (isHCGA()) window.open(el.dataset.drive, '_blank', 'noopener'); else toast('Dokumen ini tersimpan di Google Drive HC dan hanya bisa dibuka tim HC'); return; }
  const name = el.dataset.f || el.textContent.trim(), w = window.open('', '_blank');
  let q = el.dataset.p ? sb.from('uploads').select('kode').eq('path', el.dataset.p) : sb.from('uploads').select('kode').eq('name', name);
  if (el.dataset.o && !el.dataset.p) q = q.eq('owner', el.dataset.o);
  const { data } = await q.order('created_at', { ascending: false }).limit(1);
  if (!data?.length) { w?.close(); return toast('File tidak ditemukan atau Anda tidak berhak membukanya'); }
  const link = `${location.origin}/f/${data[0].kode}`;   // link pendek permanen (lihat app/src/f.html & fungsi 'f')
  if (w) { w.opener = null; w.location = link; } else location.href = link;
});

/* ---------- realtime: perubahan dari pengguna lain langsung tampil tanpa refresh ---------- */
let RT = null, RQ = null;
function queueRender() {
  clearTimeout(RQ);
  RQ = setTimeout(() => {
    if ($('#modal').classList.contains('open') || document.querySelector('#view form:not([data-form^="pm-"])') || document.activeElement?.closest('form')) { RQ = null; return setTimeout(queueRender, 1500); }
    rerenderQuiet();
  }, 250);
}
function applyChange(k, p) {
  if (!S.loggedIn) return;
  const snap = SNAP[k] || (SNAP[k] = {});
  if (p.eventType === 'DELETE') { const id = p.old?.id; if (!S[k].some(o => o.id === id)) return; S[k] = S[k].filter(o => o.id !== id); delete snap[id]; return queueRender(); }
  const d = p.new?.data; if (!d || !d.id) return;
  if (k === 'notifs' && d.userId !== S.meId) return;
  if (k === 'users' && d.akun === 'menunggu' && !isHCGA()) return;
  if (k === 'users' && d.id === S.meId) return reloadSoon();   // peran / atasan saya berubah: muat ulang penuh
  const o = S[k].find(x => x.id === d.id);
  if (o && snap[d.id] !== undefined && JSON.stringify(o) !== snap[d.id]) return;   // ada perubahan lokal yang belum tersimpan
  const before = o ? JSON.stringify(o) : null;
  if (o) { Object.keys(o).forEach(key => { if (!(key in d)) delete o[key]; }); Object.assign(o, d); } else S[k].push(d);
  const after = JSON.stringify(o || d); snap[d.id] = after;
  if (before !== after) queueRender();
}
let RL = null;
function reloadSoon() { clearTimeout(RL); RL = setTimeout(async () => { try { await chain; await loadAll(); queueRender(); } catch (_) {} }, 400); }
function startRealtime() {
  stopRealtime();
  RT = sb.channel('hcs-' + S.meId);
  Object.entries(TBL).forEach(([k, t]) => RT.on('postgres_changes', { event: '*', schema: 'public', table: t }, p => applyChange(k, p)));
  RT.on('postgres_changes', { event: '*', schema: 'public', table: 'settings' }, reloadSoon);
  let first = true;
  RT.subscribe(st => { if (st === 'SUBSCRIBED') { if (!first) reloadSoon(); first = false; } });   // sambung ulang: ambil yang terlewat
}
function stopRealtime() { if (RT) { sb.removeChannel(RT); RT = null; } }

/* ---------- link untuk kandidat & karyawan ---------- */
const tokGen = () => Array.from(crypto.getRandomValues(new Uint8Array(18)), b => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join('');
fakeLink = path => {
  const [k, a, b] = path.split('/');
  if (k === 'k' || k === 'o') {
    const c = CD(a), x = c && (k === 'o' ? c.offer : c.invites.find(i => i.id === b));
    if (!x) return BASE;
    if (!x.tok) { x.tok = tokGen(); save(); }
    return `${BASE}#/${k === 'o' ? 'offer' : 'konfirmasi'}/${x.tok}`;
  }
  if (k === 'b') {   // formulir interview & psikotest kandidat
    const c = CD(a); if (!c) return BASE;
    if (!c.berkas || !c.berkas.tok) { c.berkas = { ...(c.berkas || {}), tok: tokGen() }; save(); }
    return `${BASE}#/formulir/${c.berkas.tok}`;
  }
  return BASE + ({ ecr: `#/ecr/${a}`, tugas: '#/lnd-tugas', review: `#/review/${a}` }[k] || '#/');
};

/* halaman kandidat tanpa login: isi S dengan data publik dari token lalu pakai tampilan yang sama */
const vKonfirmasi0 = vKonfirmasi, vOffer0 = vOffer, vFormulir0 = vFormulir;
let PUBF = null;
vFormulir = a => S.loggedIn && CD(a) ? vFormulir0(a) : pubForm(a);
function pubForm(tok) {
  if (PUBF && PUBF.tok === tok && PUBF.d) return vFormulirPage(PUBF.d, tok);
  if (PUBF && PUBF.tok === tok && PUBF.err) return `<div class="cand"><div class="cand-in"><div class="lw" style="width:130px">${LOGO()}</div><h1 style="margin-top:18px">Tautan Tidak Berlaku</h1><p class="muted">Link ini tidak ditemukan atau sudah tidak aktif. Hubungi tim Talent Acquisition Momiasi.</p></div></div>`;
  PUBF = { tok };
  sb.rpc('form_public', { tok }).then(({ data, error }) => { PUBF = { tok, d: data, err: error || !data }; render(); });
  return '<div class="cand"><div class="cand-in"><p class="muted">Memuat…</p></div></div>';
}
const keB64 = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1] || ''); r.onerror = () => no(new Error('File tidak bisa dibaca')); r.readAsDataURL(f); });
async function candForm(fd, f) {
  const { isi, psiko, ss, err } = fmAmbil(fd); if (err) return fmGagal(f, err);
  const tok = f.dataset.k, btn = f.querySelector('button.primary'), teks = btn.textContent; btn.disabled = true;
  try {
    const files = [];
    for (const [n, f0] of ss.entries()) {
      btn.textContent = `Mengunggah screenshot ${n + 1}/${ss.length}…`;
      const x = await keJpg(f0), mime = x.type === 'image/jpg' ? 'image/jpeg' : x.type || (/\.pdf$/i.test(x.name) ? 'application/pdf' : /\.png$/i.test(x.name) ? 'image/png' : 'image/jpeg');
      const { data, error } = await sb.functions.invoke('unggah-kandidat', { body: { tok, name: x.name, mime, data: await keB64(x) } });
      if (error) { let m = error.message; try { m = (await error.context.json()).error || m; } catch (_) {} throw new Error(m); }
      files.push(data.path);
    }
    btn.textContent = 'Mengirim formulir…';
    const { error } = await sb.rpc('form_submit', { tok, isi, psiko: { ...psiko, files } });
    if (error) throw new Error(error.message);
    PUBF.d = { ...PUBF.d, sudah: true }; render(); window.scrollTo(0, 0);
  } catch (e) { btn.disabled = false; btn.textContent = teks; fmGagal(f, e.message || 'Gagal mengirim, coba lagi.'); }
}
rkApi = async b => {
  const { data, error } = await sb.functions.invoke('rangkuman', { body: b });
  if (error) { let m = error.message; try { m = (await error.context.json()).error || m; } catch (_) {} throw new Error(m); }
  return data;
};
function pubView(kind, tok) {
  if (PUB && PUB.tok === tok && PUB.d) {
    const d = PUB.d, iv = (d.invite?.iv || []).map((n, i) => ({ id: 'iv' + i, nama: n })), keep = S;
    S = { ...S, users: [{ id: 'hc', nama: d.hc?.nama || 'Tim HC', jabatan: d.hc?.jabatan || 'HCGA', role: 'superadmin', akun: 'aktif' }, ...iv],
      fpk: [{ id: 'f', jabatan: d.jabatan, dept: d.dept, level: d.level }],
      taTtd: d.ttdHc || null,
      cands: [{ id: 'c', fpkId: 'f', nama: d.nama, email: d.email, invites: d.invite ? [{ ...d.invite, id: 'i', iv: iv.map(x => x.id) }] : [], offer: d.offer, log: [] }] };
    try { return (kind === 'offer' ? vOffer0('c') : vKonfirmasi0('c', 'i')).replace(/<div class="demo-note">[\s\S]*?<\/div>/, ''); } finally { S = keep; }
  }
  if (PUB && PUB.tok === tok && PUB.err) return `<div class="cand"><div class="cand-in"><div class="lw" style="width:130px">${LOGO()}</div><h1 style="margin-top:18px">Tautan Tidak Berlaku</h1><p class="muted">Link ini tidak ditemukan atau sudah tidak aktif. Hubungi tim Talent Acquisition Momiasi.</p></div></div>`;
  PUB = { tok };
  sb.rpc('cand_public', { tok }).then(({ data, error }) => { PUB = { tok, d: data, err: error || !data }; render(); });
  return '<div class="cand"><div class="cand-in"><p class="muted">Memuat…</p></div></div>';
}
vKonfirmasi = (a, b) => S.loggedIn && CD(a) ? vKonfirmasi0(a, b) : pubView('konfirmasi', a);
vOffer = a => S.loggedIn && CD(a) ? vOffer0(a) : pubView('offer', a);
kalApi = async b => {
  const { data, error } = await sb.functions.invoke('kalender', { body: b });
  if (error) { let m = error.message; try { m = (await error.context.json()).error || m; } catch (_) {} throw new Error(m); }
  return data;
};
// kandidat menandatangani offering → simpan TTD, lalu PDF berkop dibuat di Drive HC
async function ofrTandatangan(f) {
  const ttd = sigAmbil(f); if (!ttd) { $('#formErr').innerHTML = '<div class="alert">Gambar tanda tangan Anda di kotak terlebih dahulu.</div>'; return; }
  const b = f.querySelector('button.primary'); if (b) { b.disabled = true; b.textContent = 'Menyimpan…'; }
  const { error } = await sb.rpc('offer_respond', { tok: PUB.tok, ttd });
  if (error) { if (b) { b.disabled = false; b.textContent = 'Setuju & tanda tangani'; } return toast(error.message); }
  sb.functions.invoke('offering-pdf', { body: { tok: PUB.tok } }).catch(() => {});
  PUB.d = null; const { data } = await sb.rpc('cand_public', { tok: PUB.tok }); PUB.d = data; render(); toast('Terima kasih, penawaran sudah Anda tanda tangani');
}
ofrApi = async b => {
  const { data, error } = await sb.functions.invoke('offering-pdf', { body: b });
  if (error) { let m = error.message; try { m = (await error.context.json()).error || m; } catch (_) {} throw new Error(m); }
  return data;
};
async function candRespond(resp, alasan) {
  const { error } = await sb.rpc('cand_respond', { tok: PUB.tok, resp, alasan: alasan || '' });
  if (error) return toast(error.message);
  if (PUB.d && PUB.d.invite && PUB.d.invite.cal) await sb.functions.invoke('kalender', { body: { tok: PUB.tok } }).catch(() => {});   // hadir → kandidat jadi tamu event; lainnya → event dibatalkan
  PUB.d = null; const { data } = await sb.rpc('cand_public', { tok: PUB.tok }); PUB.d = data; render(); toast('Terima kasih, jawaban Anda terkirim');
}

/* ---------- auth ---------- */
function prodLogin(html) { return html.replace(/<div class="demo-box">[\s\S]*?<\/form>/, '</form>'); }
const vLogin0 = vLogin; vLogin = q => prodLogin(vLogin0(q));
vAktivasi = () => {
  const u = S.users.find(x => x.id === SESSION?.user.id);
  if (!u) return `<div class="auth"><div class="authbox"><div class="lw" style="width:150px">${LOGO()}</div><h1 style="margin-top:22px">Tautan Tidak Berlaku</h1><p class="muted">Link aktivasi sudah kedaluwarsa atau sudah dipakai. Minta link baru ke HCGA.</p><a class="btn" href="#/login">Ke halaman masuk</a></div></div>`;
  return `<div class="auth"><form class="authbox" data-form="aktivasi" data-id="${u.id}" novalidate>
    <div class="lw" style="width:150px">${LOGO()}</div>
    <h1 style="margin-top:22px">${u.akun === 'undangan' ? 'Aktifkan Akun' : 'Buat Kata Sandi Baru'}</h1><p class="muted" style="margin:4px 0 20px">Halo ${esc(u.nama.split(' ')[0])}, buat password untuk ${esc(u.email)}.</p>
    <div class="form"><div class="f"><label>Password baru</label>${pwIn('name="p1" autocomplete="new-password"')}<span class="hint">Minimal 8 karakter.</span></div>
    <div class="f"><label>Ulangi password</label>${pwIn('name="p2" autocomplete="new-password"')}</div>
    <div id="formErr"></div><button class="btn primary" style="height:42px">Simpan & masuk</button></div></form></div>`;
};
const authErr = m => { const el = $('#formErr'); if (el) el.innerHTML = `<div class="alert">${m}</div>`; };
async function enter(first) {
  const u = await loadAll();
  if (!u) { await sb.auth.signOut(); SESSION = null; return authErr('Akun belum terdaftar di Momiasi HCS. Hubungi HCGA.'); }
  if (u.akun === 'nonaktif') { await sb.auth.signOut(); SESSION = null; S = blank(); return authErr('Akun ini sudah dinonaktifkan.'); }
  if (u.akun === 'undangan') return go('#/aktivasi');
  startRealtime();
  go(location.hash && !/^#\/(login|aktivasi)?$/.test(location.hash) ? location.hash : '#/');
  if (first) toast(`Selamat datang, ${u.nama.split(' ')[0]}`);
}
const FORMS_CLOUD = {
  login: async fd => {
    const email = (fd.get('email') || '').trim().toLowerCase(), password = fd.get('password') || '';
    if (!email || !password) return authErr('Isi email dan password.');
    authErr('Memeriksa…');
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) return authErr(/invalid/i.test(error.message) ? 'Email atau password salah.' : /banned/i.test(error.message) ? 'Akun belum disetujui HC atau sudah dinonaktifkan. Hubungi HCGA.' : esc(error.message));
    SESSION = data.session; await enter(true);
  },
  aktivasi: async fd => {
    const p1 = fd.get('p1') || '';
    if (p1.length < 8) return authErr('Password minimal 8 karakter.');
    if (p1 !== fd.get('p2')) return authErr('Password tidak sama.');
    const { error } = await sb.auth.updateUser({ password: p1 });
    if (error) return authErr(esc(error.message));
    const u = S.users.find(x => x.id === SESSION.user.id);
    if (u.akun === 'undangan') {
      const { error: e2 } = await sb.from('profiles').update({ data: { ...u, akun: 'aktif' } }).eq('id', u.id);
      if (e2) return authErr(esc(e2.message));
      await loadAll(); notifyHCGA(`${u.nama} sudah mengaktifkan akun`, '#/pengaturan?tab=karyawan'); save();
    }
    history.replaceState(null, '', BASE + '#/'); toast('Password tersimpan'); await enter(true);
  },
  konfirmasi: (fd, f) => f.dataset.c !== 'c' ? FORMS0.konfirmasi(fd, f) : candRespond(fd.get('r'), (fd.get('alasan') || '').trim()),
  'offer-resp': (fd, f) => f.dataset.c !== 'c' ? FORMS0['offer-resp'](fd, f) : ofrTandatangan(f),
  formulir: (fd, f) => S.loggedIn && CD(f.dataset.k) ? FORMS0.formulir(fd, f) : candForm(fd, f)
};
FORMS_CLOUD.daftar = async (fd, f) => {
  const g = k => (fd.get(k) || '').trim();
  if (g('nama').length < 3 || !g('jabatan')) return authErr('Isi nama lengkap dan jabatan.');
  if (cekEmail(g('email'))) return authErr(esc(cekEmail(g('email'))));
  if ((fd.get('p1') || '').length < 8) return authErr('Password minimal 8 karakter.');
  if (fd.get('p1') !== fd.get('p2')) return authErr('Password tidak sama.');
  const btn = f.querySelector('button.primary'); btn.disabled = true; authErr('Mengirim…');
  const { error } = await sb.functions.invoke('daftar', { body: { nama: g('nama'), email: g('email'), hp: g('hp'), company: g('company'), dept: g('dept'), jabatan: g('jabatan'), password: fd.get('p1') } });
  btn.disabled = false;
  if (error) { let m = error.message; try { m = (await error.context.json()).error || m; } catch (_) {} return authErr(esc(m)); }
  go('#/daftar/terkirim');
};
regApply = async (u, f) => {
  try {
    const r = await fn('approve', { id: u.id, profile: f });
    await loadAll(); render(); toast(`Akun ${u.nama} aktif`);
    const p = r.profile;
    const m = akunPesan('disetujui', p);
    sendModal(`Kabari ${p.nama}`, [{ ke: p.nama, hp: p.hp || '', email: p.email, subjek: m.subjek, text: m.text }]);
  } catch (e) { toast(e.message); }
};
regReject = async u => { try { await fn('reject', { id: u.id }); await loadAll(); render(); toast('Pendaftaran ditolak'); } catch (e) { toast(e.message); } };
const FORMS0 = { ...FORMS }; Object.assign(FORMS, FORMS_CLOUD);
const ACT0 = { ...ACT };
Object.assign(ACT, {
  logout: async () => { stopRealtime(); await sb.auth.signOut(); SESSION = null; S = blank(); SNAP = {}; go('#/login'); },
  forgot: () => modal('Lupa password', '<p style="margin:0">Masukkan email kantor. Link untuk membuat password baru akan dikirim ke email tersebut. Jika tidak masuk dalam beberapa menit, minta link reset ke HCGA.</p><div class="f"><label>Email</label><input type="email" name="email" placeholder="nama@momiasi.id" autofocus></div><div id="lupaErr"></div>', 'Kirim link', fd => {
    const email = (fd.get('email') || '').trim().toLowerCase(); if (!email) return false;
    if (cekEmail(email)) { $('#lupaErr').innerHTML = `<div class="alert">${esc(cekEmail(email))}</div>`; return false; }
    sb.auth.resetPasswordForEmail(email, { redirectTo: BASE + '?aktivasi=1' }).then(({ error }) => toast(error ? (/rate/i.test(error.message) ? 'Terlalu banyak permintaan. Minta link reset ke HCGA.' : error.message) : 'Jika email terdaftar, link reset dikirim. Tidak masuk dalam 5 menit? Minta link ke HCGA lewat WhatsApp.'));
  }),
  'invite-view': async d => {
    const u = user(d.id); toast('Membuat link…');
    try {
      const { link } = await fn('link', { id: u.id });
      const baru = u.akun === 'undangan';
      const p = akunPesan(baru ? 'undangan' : 'reset', u, link);
      sendModal(baru ? `Undangan akun · ${u.nama}` : `Link reset password · ${u.nama}`, [{ ke: u.nama, hp: u.hp || '', email: u.email, subjek: p.subjek, text: p.text }]);
    } catch (e) { toast(e.message); }
  },
  'reset-link': d => ACT['invite-view'](d),
  'akun-off': d => { const u = user(d.id); modal(`Nonaktifkan akun ${esc(u.nama)}?`, '<p style="margin:0">Karyawan tidak bisa login lagi. Riwayat pengajuannya tetap tersimpan untuk laporan.</p>', 'Nonaktifkan', () => {
    fn('ban', { id: u.id }).then(() => { u.akun = 'nonaktif'; rerender(); toast('Akun dinonaktifkan'); }).catch(e => toast(e.message)); }, true); },
  'akun-on': d => { const u = user(d.id); fn('unban', { id: u.id }).then(() => { u.akun = 'aktif'; rerender(); toast('Akun diaktifkan kembali'); }).catch(e => toast(e.message)); },
  'offer-tolak': d => d.id !== 'c' ? ACT0['offer-tolak'](d) : candRespond('tolak'),
  reset: () => { toast('Memuat ulang data…'); loadAll().then(() => { render(); toast('Data diperbarui'); }); }
});

/* render tahan banting: satu data rusak tidak membuat halaman macet */
window.removeEventListener('hashchange', render);
const render0 = render;
render = function () {
  try { render0(); }
  catch (e) { console.error(e); document.body.classList.remove('bare'); $('#view').innerHTML = `<div class="page-head"><div><h1>Halaman Gagal Dimuat</h1><p class="muted">${esc(e.message)}</p></div></div><a class="btn" href="#/">Kembali ke beranda</a>`; }
};
window.addEventListener('hashchange', () => render());

/* ---------- boot ---------- */
async function boot() {
  document.querySelectorAll('.lw-slot').forEach(el => { el.innerHTML = LOGO(); });
  const { data } = await sb.auth.getSession();
  SESSION = data.session;
  if (AUTH_HASH && SESSION) { await loadAll(); history.replaceState(null, '', BASE + '#/aktivasi'); return render(); }
  if (SESSION) { try { await enter(false); } catch (e) { toast(e.message); go('#/login'); } }
  render();
}
sb.auth.onAuthStateChange((ev, s) => { SESSION = s; if (ev === 'SIGNED_OUT' && S.loggedIn) { S = blank(); go('#/login'); } });
setInterval(async () => {
  if (!S.loggedIn || BUSY || QUEUED || document.hidden || $('#modal').classList.contains('open') || document.activeElement?.closest('form')) return;
  try { await chain; await loadAll(); rerenderQuiet(); } catch (_) {}
}, 300000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.loggedIn) reloadSoon(); });
boot();
