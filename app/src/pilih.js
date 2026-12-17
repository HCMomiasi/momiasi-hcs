/* ===== PILIH NAMA =====
   Setiap <select> yang berisi banyak nama orang (karyawan / pengguna) otomatis:
   - nama diurutkan A–Z (mulai 2 nama) (pilihan bukan nama seperti "Tidak ada" / "Atasan langsung" tetap di tempatnya),
   - mulai 6 nama, di desktop dibuka sebagai daftar pendek yang bisa di-scroll + kotak cari.
   <select> aslinya tetap dipakai form (nilai & event change), jadi kode lain tidak perlu diubah.
   Di HP (layar sentuh) tetap pakai pemilih bawaan HP, yang sudah bisa di-scroll. */
const PILIH_MIN = 6;
let PILIH = null;
const pilihNorm = s => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const pilihId = v => v && v.startsWith('u:') ? v.slice(2) : v;
const pilihIds = () => new Set([...((typeof S !== 'undefined' && S?.users) || []).map(u => u.id), ...((typeof S !== 'undefined' && S?.karyawan) || []).map(k => k.id)]);

function pilihSiapkan(sel, ids) {
  const orang = [...sel.options].filter(o => ids.has(pilihId(o.value)));
  sel.dataset.pilih = orang.length >= PILIH_MIN ? '1' : '0';
  if (orang.length < 2) return;
  const nilai = sel.value;
  [sel, ...sel.querySelectorAll('optgroup')].forEach(g => {
    const slot = [...g.children].filter(o => o.tagName === 'OPTION' && ids.has(pilihId(o.value)));
    if (slot.length < 2) return;
    const urut = [...slot].sort((a, b) => a.text.localeCompare(b.text, 'id', { sensitivity: 'base' }));
    if (urut.every((o, i) => o === slot[i])) return;
    const tanda = slot.map(o => { const m = document.createComment(''); g.insertBefore(m, o); return m; });
    tanda.forEach((m, i) => { g.insertBefore(urut[i], m); m.remove(); });
  });
  if (sel.value !== nilai) sel.value = nilai;
}
function pilihScan(root) {
  const list = root.tagName === 'SELECT' ? [root] : root.querySelectorAll ? [...root.querySelectorAll('select')] : [];
  if (!list.length) return;
  const ids = pilihIds();
  list.forEach(s => { if (!s.multiple) pilihSiapkan(s, ids); });
}
new MutationObserver(ms => {
  const sel = new Set();
  for (const m of ms) {
    if (m.target.tagName === 'SELECT') sel.add(m.target);
    else if (m.target.tagName === 'OPTGROUP' && m.target.parentNode) sel.add(m.target.parentNode);
    for (const n of m.addedNodes) if (n.nodeType === 1 && n.tagName !== 'OPTION' && n.tagName !== 'OPTGROUP') sel.add(n);
  }
  sel.forEach(pilihScan);
}).observe(document.documentElement, { childList: true, subtree: true });

/* ---------- daftar + kotak cari ---------- */
const pilihSentuh = () => matchMedia('(pointer: coarse)').matches && !matchMedia('(pointer: fine)').matches;
function pilihTutup(fokus) {
  if (!PILIH) return;
  const { sel, box } = PILIH; PILIH = null;
  box.remove();
  sel.removeAttribute('aria-expanded');
  if (fokus) sel.focus();
}
function pilihBuka(sel, q = '') {
  pilihTutup();
  const box = document.createElement('div');
  box.className = 'pilih';
  const lid = 'pilih-l-' + Math.random().toString(36).slice(2, 8);
  const label = sel.getAttribute('aria-label') || sel.closest('.f')?.querySelector('label')?.textContent || '';
  const cari = LANG === 'en' ? 'Search name…' : 'Cari nama…';
  box.innerHTML = `<div class="pilih-c">${ic('search')}<input type="text" role="combobox" aria-expanded="true" aria-controls="${lid}" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="${cari}" aria-label="${esc(label ? `${cari.replace('…', '')} · ${label}` : cari)}"></div><ul class="pilih-l" role="listbox" id="${lid}"></ul>`;
  const list = box.querySelector('ul'), inp = box.querySelector('input');
  const items = [];
  const tambah = (o, grup) => {
    const li = document.createElement('li');
    li.className = 'pilih-o' + (o.disabled ? ' dis' : '') + (o.selected ? ' on' : '') + (o.value === '' ? ' kosong' : '');
    li.setAttribute('role', 'option'); li.id = `${lid}-${items.length}`;
    li.setAttribute('aria-selected', o.selected); if (o.disabled) li.setAttribute('aria-disabled', 'true');
    li.textContent = o.text;
    list.append(li); items.push({ li, o, grup, teks: pilihNorm(o.text) });
  };
  [...sel.children].forEach(c => {
    if (c.tagName === 'OPTION') tambah(c, null);
    else if (c.tagName === 'OPTGROUP') {
      const h = document.createElement('li'); h.className = 'pilih-g'; h.setAttribute('role', 'presentation'); h.textContent = c.label; list.append(h);
      [...c.children].forEach(o => tambah(o, h));
    }
  });
  const nihil = document.createElement('li'); nihil.className = 'pilih-n'; nihil.textContent = LANG === 'en' ? 'No matching name' : 'Tidak ada nama yang cocok'; nihil.hidden = true; list.append(nihil);
  document.body.append(box);
  PILIH = { sel, box, items, inp, akt: -1 };
  sel.setAttribute('aria-expanded', 'true');
  inp.value = q;
  pilihSaring(); pilihLetak();
  const awal = items.findIndex(x => x.o.selected && !x.li.hidden);
  pilihAktif(awal >= 0 && !q ? awal : items.findIndex(x => !x.li.hidden && !x.o.disabled), 'center');
  inp.focus();
  inp.addEventListener('input', () => { pilihSaring(); pilihAktif(PILIH.items.findIndex(x => !x.li.hidden && !x.o.disabled)); });
  inp.addEventListener('keydown', pilihTombol);
  list.addEventListener('mousedown', e => e.preventDefault());
  list.addEventListener('click', e => { const li = e.target.closest('.pilih-o'); const x = li && PILIH?.items.find(y => y.li === li); if (x && !x.o.disabled) pilihAmbil(x); });
  list.addEventListener('mousemove', e => { const li = e.target.closest('.pilih-o'); const i = li ? PILIH.items.findIndex(y => y.li === li) : -1; if (i >= 0 && i !== PILIH.akt && !PILIH.items[i].o.disabled) pilihAktif(i, null); });
}
function pilihSaring() {
  const { items, inp, box } = PILIH, kata = pilihNorm(inp.value).split(/\s+/).filter(Boolean);
  let ada = 0;
  items.forEach(x => { x.li.hidden = kata.length ? (x.o.value === '' || !kata.every(k => x.teks.includes(k))) : false; if (!x.li.hidden) ada++; });
  box.querySelectorAll('.pilih-g').forEach(h => { h.hidden = !items.some(x => x.grup === h && !x.li.hidden); });
  box.querySelector('.pilih-n').hidden = ada > 0;
}
function pilihAktif(i, blok = 'nearest') {
  const P = PILIH; if (!P) return;
  if (P.akt >= 0) P.items[P.akt]?.li.classList.remove('akt');
  P.akt = i;
  if (i < 0) { P.inp.removeAttribute('aria-activedescendant'); return; }
  const li = P.items[i].li; li.classList.add('akt'); P.inp.setAttribute('aria-activedescendant', li.id);
  if (blok) li.scrollIntoView({ block: blok });
}
function pilihGeser(d) {
  const P = PILIH, vis = P.items.map((x, i) => i).filter(i => !P.items[i].li.hidden && !P.items[i].o.disabled);
  if (!vis.length) return;
  const pos = vis.indexOf(P.akt);
  pilihAktif(d === 'awal' ? vis[0] : d === 'akhir' ? vis[vis.length - 1] : vis[pos < 0 ? 0 : Math.max(0, Math.min(vis.length - 1, pos + d))]);
}
function pilihTombol(e) {
  const k = e.key;
  if (k === 'ArrowDown') { e.preventDefault(); pilihGeser(1); }
  else if (k === 'ArrowUp') { e.preventDefault(); pilihGeser(-1); }
  else if (k === 'PageDown') { e.preventDefault(); pilihGeser(8); }
  else if (k === 'PageUp') { e.preventDefault(); pilihGeser(-8); }
  else if (k === 'Home' && !PILIH.inp.value) { e.preventDefault(); pilihGeser('awal'); }
  else if (k === 'End' && !PILIH.inp.value) { e.preventDefault(); pilihGeser('akhir'); }
  else if (k === 'Enter') { e.preventDefault(); const x = PILIH.items[PILIH.akt]; if (x) pilihAmbil(x); }
  else if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); pilihTutup(true); }
  else if (k === 'Tab') pilihTutup(false);
}
function pilihAmbil(x) {
  const sel = PILIH.sel;
  pilihTutup(true);
  if (sel.value === x.o.value) return;
  sel.value = x.o.value;
  sel.dispatchEvent(new Event('input', { bubbles: true }));
  sel.dispatchEvent(new Event('change', { bubbles: true }));
}
function pilihLetak() {
  const { sel, box } = PILIH, r = sel.getBoundingClientRect(), vw = innerWidth, vh = innerHeight;
  const w = Math.min(Math.max(r.width, 280), 380, vw - 16);
  box.style.width = w + 'px';
  box.style.left = Math.max(8, Math.min(r.left, vw - w - 8)) + 'px';
  const bawah = vh - r.bottom - 12, atas = r.top - 12;
  const tinggi = Math.min(box.scrollHeight, 360);
  if (bawah < tinggi && atas > bawah) { box.style.top = ''; box.style.bottom = (vh - r.top + 4) + 'px'; box.style.maxHeight = Math.min(360, atas) + 'px'; }
  else { box.style.bottom = ''; box.style.top = (r.bottom + 4) + 'px'; box.style.maxHeight = Math.min(360, Math.max(bawah, 160)) + 'px'; }
}

document.addEventListener('mousedown', e => {
  if (PILIH && !PILIH.box.contains(e.target) && e.target !== PILIH.sel) pilihTutup(false);
  const sel = e.target.closest?.('select[data-pilih="1"]');
  if (!sel || e.button !== 0 || sel.disabled || pilihSentuh()) return;
  e.preventDefault();
  if (PILIH?.sel === sel) { pilihTutup(true); return; }
  sel.focus(); pilihBuka(sel);
}, true);
document.addEventListener('keydown', e => {
  const sel = e.target;
  if (sel.tagName !== 'SELECT' || sel.dataset.pilih !== '1' || sel.disabled || pilihSentuh() || e.ctrlKey || e.metaKey) return;
  if (['Enter', ' ', 'ArrowDown', 'ArrowUp', 'F4'].includes(e.key) || (e.altKey && e.key === 'ArrowDown')) { e.preventDefault(); pilihBuka(sel); }
  else if (e.key.length === 1 && !e.altKey) { e.preventDefault(); pilihBuka(sel, e.key); }
}, true);
addEventListener('resize', () => pilihTutup(false));
addEventListener('scroll', e => { if (PILIH && !PILIH.box.contains(e.target)) pilihTutup(false); }, true);
addEventListener('hashchange', () => pilihTutup(false));
