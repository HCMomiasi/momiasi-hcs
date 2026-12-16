/* ===== Ruang Kerja · Kalender Tim =====
   Seperti papan kanban: tim HC bisa membuat beberapa kalender (per fungsi), masing-masing punya nama, warna,
   anggota, dan kategori acara. Tampilan gabungan bisa menyembunyikan kalender tertentu. */
const KAL_ULANG = { '': 'Tidak berulang', harian: 'Setiap hari', mingguan: 'Setiap minggu', bulanan: 'Setiap bulan' };
const KAL_VIEW = [['bulan', 'Bulan'], ['minggu', 'Minggu'], ['agenda', 'Agenda']];
const KAL_JAM0 = 7, KAL_JAM1 = 21, KAL_PX = 44;
const KC = id => (S.calCals || []).find(c => c.id === id);
const KE = id => (S.calEvents || []).find(e => e.id === id);
function kalOff() { try { return JSON.parse(localStorage.getItem('hcs-kal-off') || '[]'); } catch (e) { return []; } }
function kalOffSet(a) { try { localStorage.setItem('hcs-kal-off', JSON.stringify(a)); } catch (e) {} }
function kalSenin(s) { const g = dt(s).getDay(); return addDays(s, g === 0 ? -6 : 1 - g); }
function kalUrl(v, d) { return `#/kal?v=${v}&d=${d}`; }
function kalJam(e) { return e.seharian ? 'Sepanjang hari' : `${jam(e.jamMulai)}–${jam(e.jamSelesai)}`; }

// Semua kemunculan satu acara (termasuk yang berulang) yang bersinggungan dengan rentang [a, b]
function kalKejadian(e, a, b) {
  const dur = Math.max(0, daysBetween(e.mulai, e.selesai || e.mulai)), out = [];
  const push = s => { const z = addDays(s, dur); if (z >= a && s <= b) out.push({ e, tgl: s, akhir: z }); };
  if (!e.ulang) { push(e.mulai); return out; }
  const batas = e.ulangSampai && e.ulangSampai < b ? e.ulangSampai : b;
  let s = e.mulai, n = 0;
  if (e.ulang !== 'bulanan' && s < a) { const step = e.ulang === 'harian' ? 1 : 7; s = addDays(s, Math.max(0, Math.floor((daysBetween(s, a) - dur) / step)) * step); }
  if (e.ulang === 'bulanan') {
    const x0 = dt(e.mulai), d0 = x0.getDate();
    for (let k = 0; k < 600; k++) { const x = new Date(x0.getFullYear(), x0.getMonth() + k, d0); if (x.getDate() !== d0) continue; const t = iso(x); if (t > batas) break; push(t); }
    return out;
  }
  while (s <= batas && n++ < 800) { push(s); s = addDays(s, e.ulang === 'harian' ? 1 : 7); }
  return out;
}
function kalAcara(a, b) {
  const off = kalOff();
  return (S.calEvents || []).filter(e => KC(e.calId) && !off.includes(e.calId)).flatMap(e => kalKejadian(e, a, b))
    .sort((x, y) => x.tgl.localeCompare(y.tgl) || (y.e.seharian - x.e.seharian) || (x.e.jamMulai || '').localeCompare(y.e.jamMulai || ''));
}
const kalPada = (list, d) => list.filter(o => o.tgl <= d && o.akhir >= d);
const kalWarna = e => (KC(e.calId) || {}).warna || 'teal';
const kalOrang = e => [...new Set([e.pic, ...(e.peserta || [])].filter(Boolean))];

function vKal(q) {
  const v = KAL_VIEW.some(x => x[0] === q.v) ? q.v : 'bulan', d = /^\d{4}-\d\d-\d\d$/.test(q.d || '') ? q.d : TODAY;
  if (!S.calCals) S.calCals = []; if (!S.calEvents) S.calEvents = [];
  const head = `<div class="page-head"><div><div class="eyebrow">Ruang Kerja</div><h1>Kalender Tim</h1><p class="muted">Agenda bersama tim HC. Setiap fungsi bisa punya kalender sendiri.</p></div>
    <div class="btns"><button class="btn" data-act="kal-cal-new">${ic('plus')} Kalender baru</button>${S.calCals.length ? `<button class="btn primary" data-act="kal-new" data-tgl="${d}">${ic('plus')} Acara</button>` : ''}</div></div>`;
  if (!S.calCals.length) return head + card('Belum ada kalender', `<div class="card-b"><p class="muted" style="margin:0 0 12px">Buat kalender pertama, misalnya Kalender HCGA atau Kalender Rekrutmen.</p><button class="btn primary" data-act="kal-cal-new">${ic('plus')} Buat kalender</button></div>`);
  const off = kalOff();
  const side = `<aside class="kals"><div class="kals-t">Kalender</div>${S.calCals.map(c => { const n = S.calEvents.filter(e => e.calId === c.id).length;
    return `<div class="kalc ${c.warna}${off.includes(c.id) ? ' off' : ''}"><button type="button" class="kalcb" data-act="kal-tog" data-id="${c.id}" aria-pressed="${!off.includes(c.id)}" title="${off.includes(c.id) ? 'Tampilkan' : 'Sembunyikan'}"><span class="kalsw">${ic('check')}</span><span class="kaln" data-noi18n>${esc(c.nama)}</span><span class="kalnn">${n}</span></button><button type="button" class="ibtn" data-act="kal-cal-set" data-id="${c.id}" aria-label="Atur ${esc(c.nama)}" title="Atur kalender">${ic('sliders')}</button></div>`; }).join('')}</aside>`;
  let judul, prev, next, body;
  if (v === 'bulan') {
    const x = dt(d), m0 = iso(new Date(x.getFullYear(), x.getMonth(), 1)), m1 = iso(new Date(x.getFullYear(), x.getMonth() + 1, 0));
    judul = `${BULAN[x.getMonth()]} ${x.getFullYear()}`;
    prev = iso(new Date(x.getFullYear(), x.getMonth() - 1, 1)); next = iso(new Date(x.getFullYear(), x.getMonth() + 1, 1));
    const a = kalSenin(m0), mg = Math.ceil((daysBetween(a, m1) + 1) / 7), b = addDays(a, mg * 7 - 1), list = kalAcara(a, b);
    body = `<div class="kmon"><div class="kmh">${['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(h => `<div>${h}</div>`).join('')}</div><div class="kmg" style="grid-template-rows:repeat(${mg},minmax(104px,1fr))">${Array.from({ length: mg * 7 }, (_, i) => {
      const t = addDays(a, i), xs = kalPada(list, t), lain = t < m0 || t > m1, wk = i % 7 > 4;
      return `<div class="kd${lain ? ' lain' : ''}${t === TODAY ? ' hari' : ''}${wk ? ' wk' : ''}" data-act="kal-new" data-tgl="${t}"><span class="kdn">${dt(t).getDate()}</span>
        ${xs.slice(0, 3).map(o => `<button type="button" class="kev ${kalWarna(o.e)}${o.e.seharian || o.tgl !== o.akhir ? ' full' : ''}" data-act="kal-ev" data-id="${o.e.id}" data-tgl="${o.tgl}" title="${esc((o.e.seharian ? '' : jam(o.e.jamMulai) + ' ') + o.e.judul)}"><span class="kj" data-noi18n>${esc(o.e.judul)}</span></button>`).join('')}
        ${xs.length > 3 ? `<button type="button" class="kmore" data-act="kal-goto" data-tgl="${t}">+${xs.length - 3} lagi</button>` : ''}</div>`; }).join('')}</div></div>`;
  } else if (v === 'minggu') {
    const a = kalSenin(d), b = addDays(a, 6), list = kalAcara(a, b), hari = Array.from({ length: 7 }, (_, i) => addDays(a, i));
    judul = dt(a).getMonth() === dt(b).getMonth() ? `${dt(a).getDate()}–${dt(b).getDate()} ${BULAN[dt(b).getMonth()]} ${dt(b).getFullYear()}` : `${fds(a)} – ${fds(b)} ${dt(b).getFullYear()}`;
    prev = addDays(a, -7); next = addDays(a, 7);
    const H = (KAL_JAM1 - KAL_JAM0) * KAL_PX;
    const kolom = t => { const xs = kalPada(list, t).filter(o => !o.e.seharian && o.tgl === o.akhir), lane = [];
      const pos = xs.map(o => { const m0 = toMin(o.e.jamMulai), m1 = Math.max(m0 + 30, toMin(o.e.jamSelesai)); let l = lane.findIndex(z => z <= m0); if (l < 0) { l = lane.length; lane.push(0); } lane[l] = m1; return { o, m0, m1, l }; });
      const nL = Math.max(1, lane.length);
      return `<div class="kwc${t === TODAY ? ' hari' : ''}" data-act="kal-new" data-tgl="${t}" style="height:${H}px">${pos.map(({ o, m0, m1, l }) => { const top = Math.max(0, (m0 - KAL_JAM0 * 60) / 60 * KAL_PX), h = Math.max(22, (m1 - m0) / 60 * KAL_PX - 2);
        return `<button type="button" class="kev kwe ${kalWarna(o.e)}" data-act="kal-ev" data-id="${o.e.id}" data-tgl="${o.tgl}" style="top:${top}px;height:${h}px;left:calc(${l * 100 / nL}% + 2px);width:calc(${100 / nL}% - 4px)"><span class="kj" data-noi18n>${esc(o.e.judul)}</span><span class="kt">${jam(o.e.jamMulai)}–${jam(o.e.jamSelesai)}</span></button>`; }).join('')}
        ${t === TODAY && nowMin() > KAL_JAM0 * 60 && nowMin() < KAL_JAM1 * 60 ? `<span class="know" style="top:${(nowMin() - KAL_JAM0 * 60) / 60 * KAL_PX}px"></span>` : ''}</div>`; };
    const allday = hari.map(t => `<div class="kwa" data-act="kal-new" data-tgl="${t}">${kalPada(list, t).filter(o => o.e.seharian || o.tgl !== o.akhir).map(o => `<button type="button" class="kev full ${kalWarna(o.e)}" data-act="kal-ev" data-id="${o.e.id}" data-tgl="${o.tgl}"><span class="kj" data-noi18n>${esc(o.e.judul)}</span></button>`).join('')}</div>`).join('');
    body = `<div class="kweek"><div class="kwh"><div></div>${hari.map((t, i) => `<a href="${kalUrl('minggu', t)}" class="${t === TODAY ? 'hari' : ''}"><span>${['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'][i]}</span><b>${dt(t).getDate()}</b></a>`).join('')}</div>
      <div class="kwrow"><div class="kwl">Seharian</div>${allday}</div>
      <div class="kwbody"><div class="kwl">${Array.from({ length: KAL_JAM1 - KAL_JAM0 }, (_, i) => `<span style="height:${KAL_PX}px">${pad(KAL_JAM0 + i)}.00</span>`).join('')}</div>${hari.map(kolom).join('')}</div></div>`;
  } else {
    const a = d, b = addDays(d, 44), list = kalAcara(a, b);
    judul = `${fds(a)} – ${fds(b)} ${dt(b).getFullYear()}`; prev = addDays(a, -45); next = addDays(a, 45);
    const hari = [...new Set(list.flatMap(o => Array.from({ length: daysBetween(o.tgl, o.akhir) + 1 }, (_, i) => addDays(o.tgl, i)).filter(t => t >= a && t <= b)))].sort();
    body = hari.length ? `<div class="kag">${hari.map(t => `<div class="kagd${t === TODAY ? ' hari' : ''}"><div class="kagt"><b>${dt(t).getDate()}</b><span>${HARI[dt(t).getDay()]}, ${BLN[dt(t).getMonth()]}${t === TODAY ? ' · Hari ini' : ''}</span></div><div class="kagl">${kalPada(list, t).map(o => { const c = KC(o.e.calId);
      return `<button type="button" class="kagr" data-act="kal-ev" data-id="${o.e.id}" data-tgl="${o.tgl}"><span class="kagj">${kalJam(o.e)}</span><span class="kdot ${c.warna}"></span><span class="kagn"><b data-noi18n>${esc(o.e.judul)}</b><span class="s"><span data-noi18n>${esc(c.nama)}</span>${o.e.ulang ? ` · ${KAL_ULANG[o.e.ulang]}` : ''}${o.tgl !== o.akhir ? ` · ${range(o.tgl, o.akhir)}` : ''}</span></span>${kalOrang(o.e).length ? pmAv(kalOrang(o.e)) : ''}</button>`; }).join('')}</div></div>`).join('')}</div>`
      : `<div class="empty" style="margin:16px">Tidak ada acara dalam 45 hari ke depan.</div>`;
  }
  const bar = `<div class="ktool"><div class="knav"><a class="ibtn" href="${kalUrl(v, prev)}" aria-label="Sebelumnya">${ic('left')}</a><a class="btn sm" href="${kalUrl(v, TODAY)}">Hari ini</a><a class="ibtn" href="${kalUrl(v, next)}" aria-label="Berikutnya">${ic('right')}</a><h2>${judul}</h2></div>
    <div class="kseg" role="tablist">${KAL_VIEW.map(([k, n]) => `<a href="${kalUrl(k, d)}" class="${k === v ? 'on' : ''}" role="tab" aria-selected="${k === v}">${n}</a>`).join('')}</div></div>`;
  return head + `<div class="kal">${side}<section class="card kalm">${bar}${body}</section></div>`;
}

/* ===== form & detail ===== */
function kalCalBody(c) {
  const tim = pmTim(), ang = c.anggota || [];
  return `<div class="fgrid"><div class="f full"><label>Nama kalender</label><input type="text" name="nama" value="${esc(c.nama || '')}" placeholder="mis. Kalender Rekrutmen" autofocus required></div>
    <div class="f full"><label>Warna</label><div class="kswatch">${PM_WARNA.map(([k, n]) => `<label class="${k}" title="${n}"><input type="radio" name="warna" value="${k}"${(c.warna || 'teal') === k ? ' checked' : ''}><span></span></label>`).join('')}</div></div>
    <div class="f full"><label>Kategori acara</label><input type="text" name="kategori" value="${esc((c.kategori || []).map(k => k.nama).join(', '))}" placeholder="mis. Rapat, Deadline, Event"><span class="hint">Pisahkan dengan koma.</span></div>
    <div class="f full"><label>Anggota</label><div class="kppl">${tim.map(u => `<label><input type="checkbox" name="anggota" value="${u.id}"${ang.includes(u.id) ? ' checked' : ''}>${avHtml(u)}<span>${esc(u.nama)}</span></label>`).join('')}</div><span class="hint">Kosongkan bila untuk semua tim HC.</span></div></div>
    ${c.id ? `<p style="margin:4px 0 0"><a href="#" class="link" style="color:var(--red)" data-act="kal-cal-del" data-id="${c.id}">Hapus kalender ini</a></p>` : ''}`;
}
function kalCalSimpan(c, fd) {
  const nama = (fd.get('nama') || '').trim();
  if (!nama) { toast('Isi nama kalender'); return false; }
  const lama = c.kategori || [], kat = (fd.get('kategori') || '').split(',').map(x => x.trim()).filter(Boolean);
  Object.assign(c, { nama, warna: fd.get('warna') || 'teal', anggota: fd.getAll('anggota'), kategori: kat.map(n => lama.find(k => k.nama === n) || { id: 'kk' + uid(), nama: n }) });
  if (!KC(c.id)) { c.id = 'kc' + uid(); c.dibuat = { by: me().id, at: Date.now() }; S.calCals.push(c); }
  rerender(); toast('Kalender disimpan');
}
const kalAnggota = c => c && c.anggota && c.anggota.length ? pmTim().filter(u => c.anggota.includes(u.id)) : pmTim();
function kalKatOpts(c, sel) { return `<option value="">Tanpa kategori</option>${opts((c?.kategori || []).map(k => [k.id, k.nama]), sel || '')}`; }
function kalForm(e) {
  const baru = !e.id, c = KC(e.calId) || S.calCals[0], ppl = kalAnggota(c);
  modal(baru ? 'Acara baru' : 'Ubah acara', `<div class="fgrid kform">
    <div class="f full"><label>Judul</label><input type="text" name="judul" value="${esc(e.judul || '')}" placeholder="mis. Rapat mingguan HCGA" autofocus required></div>
    <div class="f"><label>Kalender</label><select name="kalCal">${opts(S.calCals.map(x => [x.id, x.nama]), c.id)}</select></div>
    <div class="f"><label>Kategori</label><select name="kat">${kalKatOpts(c, e.kat)}</select></div>
    <div class="f full"><label class="check"><input type="checkbox" name="seharian"${e.seharian ? ' checked' : ''}> Sepanjang hari</label></div>
    <div class="f"><label>Tanggal mulai</label><input type="date" name="mulai" value="${e.mulai || TODAY}" required></div>
    <div class="f"><label>Tanggal selesai</label><input type="date" name="selesai" value="${e.selesai || e.mulai || TODAY}"></div>
    <div class="f" data-kjam${e.seharian ? ' hidden' : ''}><label>Jam mulai</label><input type="time" name="jamMulai" value="${e.jamMulai || '09:00'}" step="900"></div>
    <div class="f" data-kjam${e.seharian ? ' hidden' : ''}><label>Jam selesai</label><input type="time" name="jamSelesai" value="${e.jamSelesai || '10:00'}" step="900"></div>
    <div class="f"><label>Berulang</label><select name="ulang">${opts(Object.entries(KAL_ULANG), e.ulang || '')}</select></div>
    <div class="f" data-ksampai${e.ulang ? '' : ' hidden'}><label>Berulang sampai</label><input type="date" name="ulangSampai" value="${e.ulangSampai || ''}"><span class="hint">Kosongkan bila tanpa batas.</span></div>
    <div class="f"><label>PIC</label><select name="pic"><option value="">—</option>${opts(ppl.map(u => [u.id, u.nama]), e.pic || (baru ? me().id : ''))}</select></div>
    <div class="f full"><label>Peserta</label><div class="kppl" data-kppl>${kalPplHtml(ppl, e.peserta || [])}</div></div>
    <div class="f full"><label class="check"><input type="checkbox" name="ingat"${e.ingat !== false ? ' checked' : ''}> Kirim pengingat H-1 ke PIC & peserta</label></div>
    <div class="f full"><label>Catatan</label><textarea name="catatan" rows="2" placeholder="Agenda, link meeting, atau hal yang perlu disiapkan">${esc(e.catatan || '')}</textarea></div>
  </div>`, baru ? 'Simpan acara' : 'Simpan', fd => kalAcaraSimpan(e, fd));
}
const kalPplHtml = (ppl, sel) => ppl.map(u => `<label><input type="checkbox" name="peserta" value="${u.id}"${sel.includes(u.id) ? ' checked' : ''}>${avHtml(u)}<span>${esc(u.nama)}</span></label>`).join('');
function kalAcaraSimpan(e, fd) {
  const g = n => (fd.get(n) || '').trim(), seharian = !!fd.get('seharian');
  const o = { judul: g('judul'), calId: g('kalCal'), kat: g('kat'), seharian, mulai: g('mulai'), selesai: g('selesai') || g('mulai'), jamMulai: seharian ? '' : g('jamMulai'), jamSelesai: seharian ? '' : g('jamSelesai'),
    ulang: g('ulang'), ulangSampai: g('ulang') ? g('ulangSampai') : '', pic: g('pic'), peserta: fd.getAll('peserta'), ingat: !!fd.get('ingat'), catatan: g('catatan') };
  const salah = !o.judul ? 'Isi judul acara' : !o.mulai ? 'Isi tanggal mulai' : o.selesai < o.mulai ? 'Tanggal selesai tidak boleh sebelum tanggal mulai'
    : !seharian && (!o.jamMulai || !o.jamSelesai) ? 'Isi jam mulai dan selesai' : !seharian && o.selesai === o.mulai && o.jamSelesai <= o.jamMulai ? 'Jam selesai harus setelah jam mulai'
    : o.ulangSampai && o.ulangSampai < o.mulai ? 'Tanggal akhir pengulangan tidak boleh sebelum tanggal mulai' : '';
  if (salah) { toast(salah); return false; }
  const baru = !e.id, lamaOrang = baru ? [] : kalOrang(e);
  Object.assign(e, o);
  if (baru) { e.id = 'ke' + uid(); e.dibuat = { by: me().id, at: Date.now() }; S.calEvents.push(e); }
  else e.diubah = { by: me().id, at: Date.now() };
  delete e.ingatLog;
  kalOrang(e).filter(id => id !== me().id && !lamaOrang.includes(id)).forEach(id => notify(id, `${me().nama} menambahkan Anda ke acara ${e.judul} · ${fds(e.mulai)}${e.seharian ? '' : ' ' + jam(e.jamMulai)}`, kalUrl('minggu', e.mulai)));
  rerender(); toast(baru ? 'Acara ditambahkan' : 'Acara disimpan');
}
const kalOrg = id => { const u = user(id); return `<span class="korg">${avHtml(u)}<span><b>${esc(u.nama)}</b><span class="muted">${esc(u.jabatan || '')}</span></span></span>`; };
function kalDetail(e, tgl) {
  const c = KC(e.calId), kat = (c.kategori || []).find(k => k.id === e.kat), akhir = addDays(tgl, daysBetween(e.mulai, e.selesai || e.mulai));
  const orang = (e.peserta || []).filter(id => id !== e.pic);
  modal(`<span class="kdot ${c.warna}" style="margin-right:8px"></span><span data-noi18n>${esc(e.judul)}</span>`, `<dl class="d kdl">
    <dt>Waktu</dt><dd>${tgl === akhir ? fd(tgl) : `${fd(tgl)} – ${fd(akhir)}`}<br><span class="muted">${kalJam(e)}${e.ulang ? ` · ${KAL_ULANG[e.ulang]}${e.ulangSampai ? ' sampai ' + fds(e.ulangSampai) : ''}` : ''}</span></dd>
    <dt>Kalender</dt><dd><span data-noi18n>${esc(c.nama)}</span>${kat ? ` · <span class="pml ${c.warna}" data-noi18n>${esc(kat.nama)}</span>` : ''}</dd>
    ${e.pic ? `<dt>PIC</dt><dd>${kalOrg(e.pic)}</dd>` : ''}
    ${orang.length ? `<dt>Peserta</dt><dd><div class="kpes">${orang.map(kalOrg).join('')}</div></dd>` : ''}
    ${e.sumber && KAL_SUMBER[e.sumber.jenis] ? `<dt>Pengajuan</dt><dd><a class="link" href="${KAL_SUMBER[e.sumber.jenis][1]}${e.sumber.id}" data-act="kal-src" data-href2="${KAL_SUMBER[e.sumber.jenis][1]}${e.sumber.id}">${KAL_SUMBER[e.sumber.jenis][0]}${e.sumber.no ? ' · ' + esc(e.sumber.no) : ''}</a><br><span class="muted" style="font-size:12px">Ikut terhapus bila pengajuan dibatalkan.</span></dd>` : ''}
    ${e.catatan ? `<dt>Catatan</dt><dd style="white-space:pre-line" data-noi18n>${esc(e.catatan)}</dd>` : ''}
    <dt>Pengingat</dt><dd>${e.ingat ? 'H-1 ke PIC & peserta' : 'Tidak ada'}</dd>
    </dl><p class="muted" style="margin:10px 0 0;font-size:12px">Dibuat ${esc(user(e.dibuat?.by)?.nama || '')} · ${fdt(e.dibuat?.at || Date.now())}${e.ulang ? '. Perubahan berlaku untuk semua pengulangan.' : ''} · <a href="#" class="link" style="color:var(--red)" data-act="kal-del" data-id="${e.id}">Hapus acara</a></p>`,
  'Ubah', () => { setTimeout(() => kalForm(e), 0); });
}

const KAL_ACT = {
  'kal-new': (d, el, ev) => { if (!S.calCals?.length) return; const off = kalOff(), c = S.calCals.find(x => !off.includes(x.id)) || S.calCals[0]; kalForm({ calId: c.id, mulai: d.tgl || TODAY, selesai: d.tgl || TODAY, peserta: [] }); },
  'kal-src': d => { closeModal(); go(d.href2); },
  'kal-goto': d => go(kalUrl('minggu', d.tgl)),
  'kal-ev': d => { const e = KE(d.id); if (e) kalDetail(e, d.tgl || e.mulai); },
  'kal-tog': d => { const a = kalOff(), i = a.indexOf(d.id); i < 0 ? a.push(d.id) : a.splice(i, 1); kalOffSet(a); rerender(); },
  'kal-cal-new': () => modal('Kalender baru', kalCalBody({}), 'Buat kalender', fd => kalCalSimpan({}, fd)),
  'kal-cal-set': d => { const c = KC(d.id); modal(`Atur ${esc(c.nama)}`, kalCalBody(c), 'Simpan', fd => kalCalSimpan(c, fd)); },
  'kal-cal-del': d => { const c = KC(d.id), n = S.calEvents.filter(e => e.calId === c.id).length; closeModal();
    modal(`Hapus ${esc(c.nama)}?`, `<p style="margin:0">Kalender beserta ${n} acaranya akan dihapus permanen dan tidak bisa dikembalikan.</p>`, 'Hapus permanen', () => { S.calEvents = S.calEvents.filter(e => e.calId !== c.id); S.calCals = S.calCals.filter(x => x.id !== c.id); rerender(); toast('Kalender dihapus'); }, true); },
  'kal-del': d => { const e = KE(d.id); closeModal();
    modal('Hapus acara?', `<p style="margin:0"><b data-noi18n>${esc(e.judul)}</b>${e.ulang ? ' beserta semua pengulangannya' : ''} akan dihapus permanen.</p>`, 'Hapus permanen', () => { S.calEvents = S.calEvents.filter(x => x.id !== e.id); rerender(); toast('Acara dihapus'); }, true); },
};
// interaksi di dalam form acara (modal)
document.addEventListener('change', ev => {
  const t = ev.target; if (!t.closest || !t.closest('#modal .kform')) return;
  const f = t.closest('form');
  if (t.name === 'seharian') f.querySelectorAll('[data-kjam]').forEach(x => { x.hidden = t.checked; });
  if (t.name === 'ulang') f.querySelector('[data-ksampai]').hidden = !t.value;
  if (t.name === 'mulai' && f.elements.selesai.value < t.value) f.elements.selesai.value = t.value;
  if (t.name === 'kalCal') { const c = KC(t.value), sel = [...f.querySelectorAll('[name=peserta]:checked')].map(x => x.value), ppl = kalAnggota(c);
    f.elements.kat.innerHTML = kalKatOpts(c); f.querySelector('[data-kppl]').innerHTML = kalPplHtml(ppl, sel);
    const pic = f.elements.pic.value; f.elements.pic.innerHTML = `<option value="">—</option>${opts(ppl.map(u => [u.id, u.nama]), ppl.some(u => u.id === pic) ? pic : '')}`; }
});

// Pengingat H-1: dijalankan saat anggota tim HC membuka aplikasi; tiap kemunculan hanya dikirim sekali.
function kalIngat() {
  if (!S.calEvents?.length || !['admin', 'superadmin'].includes(me()?.role)) return;
  const besok = addDays(TODAY, 1); let ubah = kalSinkron();
  S.calEvents.forEach(e => {
    if (!e.ingat || (e.ingatLog || {})[besok] || !KC(e.calId)) return;
    if (!kalKejadian(e, besok, besok).some(o => o.tgl === besok)) return;
    kalOrang(e).forEach(id => notify(id, `Pengingat: ${e.judul} besok${e.seharian ? '' : ' pukul ' + jam(e.jamMulai)}`, kalUrl('minggu', besok)));
    e.ingatLog = { [besok]: 1 }; ubah = true;
  });
  if (ubah) save();
}

function kalSeed(now, D) {
  const d = n => addDays(TODAY, n), sen = kalSenin(TODAY);
  const cals = [
    { id: 'kc1', nama: 'Kalender HCGA', warna: 'teal', anggota: [], kategori: [{ id: 'kk1', nama: 'Rapat' }, { id: 'kk2', nama: 'Deadline' }, { id: 'kk3', nama: 'Event' }], dibuat: { by: 'u3', at: now - 30 * D } },
    { id: 'kc2', nama: 'Rekrutmen', warna: 'blue', anggota: [], kategori: [{ id: 'kk4', nama: 'Job fair' }, { id: 'kk5', nama: 'Wawancara' }], dibuat: { by: 'u3', at: now - 20 * D } },
    { id: 'kc3', nama: 'Pembelajaran', warna: 'berry', anggota: [], kategori: [{ id: 'kk6', nama: 'Pelatihan' }, { id: 'kk7', nama: 'Onboarding' }], dibuat: { by: 'u15', at: now - 15 * D } },
  ];
  let i = 0;
  const ev = (calId, judul, o) => Object.assign({ id: 'ke' + (++i), calId, judul, kat: '', seharian: false, mulai: TODAY, selesai: TODAY, jamMulai: '09:00', jamSelesai: '10:00', ulang: '', ulangSampai: '', pic: 'u3', peserta: [], ingat: true, catatan: '', dibuat: { by: 'u3', at: now - 10 * D } }, o);
  const evs = [
    ev('kc1', 'Rapat mingguan tim HCGA', { kat: 'kk1', mulai: addDays(sen, -21), selesai: addDays(sen, -21), ulang: 'mingguan', peserta: ['u15'], catatan: 'Review papan kanban & agenda minggu ini.' }),
    ev('kc1', 'Batas input lembur & absensi', { kat: 'kk2', seharian: true, mulai: d(3), selesai: d(3), pic: 'u15', jamMulai: '', jamSelesai: '' }),
    ev('kc1', 'Tutup buku payroll', { kat: 'kk2', seharian: true, mulai: d(9), selesai: d(9), pic: 'u15', jamMulai: '', jamSelesai: '', ulang: 'bulanan' }),
    ev('kc1', 'Year-end gathering', { kat: 'kk3', mulai: d(11), selesai: d(11), jamMulai: '16:00', jamSelesai: '20:00', peserta: ['u15'], catatan: 'Venue: rooftop kantor. Konsumsi via pengajuan konsumsi.' }),
    ev('kc1', 'Servis berkala mobil operasional', { seharian: true, mulai: d(-2), selesai: d(-2), pic: 'u15', jamMulai: '', jamSelesai: '' }),
    ev('kc2', 'Job fair kampus UI', { kat: 'kk4', seharian: true, mulai: d(5), selesai: d(6), jamMulai: '', jamSelesai: '', peserta: ['u15'] }),
    ev('kc2', 'Sync kebutuhan tim konten', { mulai: d(1), selesai: d(1), jamMulai: '13:00', jamSelesai: '14:00' }),
    ev('kc2', 'Panel interview Video Editor', { kat: 'kk5', mulai: d(2), selesai: d(2), jamMulai: '10:00', jamSelesai: '11:30', peserta: ['u15'] }),
    ev('kc3', 'Training Excel lanjutan', { kat: 'kk6', mulai: d(1), selesai: d(1), jamMulai: '09:30', jamSelesai: '12:00', pic: 'u15' }),
    ev('kc3', 'Orientasi karyawan baru', { kat: 'kk7', mulai: d(7), selesai: d(7), jamMulai: '09:00', jamSelesai: '15:00', pic: 'u15', peserta: ['u3'] }),
    ev('kc3', 'Evaluasi program pelatihan 2026', { mulai: d(-5), selesai: d(-5), jamMulai: '14:00', jamSelesai: '15:30' }),
  ];
  return { calCals: cals, calEvents: evs };
}

/* ===== Dari persetujuan GA ke Kalender Tim =====
   Saat HCGA menyetujui perjalanan dinas / pengajuan konsumsi, bisa langsung dibuatkan acara (judul bisa diubah).
   Acara mengikuti pengajuannya: ikut terhapus bila pengajuan dibatalkan/dihapus, dan ikut pindah bila jadwal konsumsi berubah. */
function kalOpsiHtml(o) {
  if (!S.calCals?.length) return '';
  const off = kalOff(), c0 = S.calCals.find(x => !off.includes(x.id)) || S.calCals[0];
  return `<div class="kopsi"><label class="check"><input type="checkbox" name="kalAdd" checked> Tambahkan ke Kalender Tim</label>
    <div class="fgrid" data-kaladd>
      <div class="f full"><label>Judul acara</label><input type="text" name="kalJudul" value="${esc(o.judul)}"></div>
      <div class="f"><label>Kalender</label><select name="kalCal">${opts(S.calCals.map(x => [x.id, x.nama]), c0.id)}</select></div>
      <div class="f"><label>Tanggal</label><input type="date" name="kalTgl" value="${o.tgl}"></div>
      ${o.jam ? `<div class="f"><label>Jam mulai</label><input type="time" name="kalJam" value="${o.jam}" step="900"></div><div class="f"><label>Jam selesai</label><input type="time" name="kalJamS" value="${o.jamS || fromMin(Math.min(toMin(o.jam) + 30, 23 * 60 + 45))}" step="900"></div>` : ''}
    </div></div>`;
}
function kalDariApproval(fd, o) {
  if (!fd.get('kalAdd') || !S.calCals?.length) return;
  const judul = (fd.get('kalJudul') || '').trim() || o.judul, tgl = fd.get('kalTgl') || o.tgl, jm = fd.get('kalJam') || '', js = fd.get('kalJamS') || '';
  const seharian = !jm || !js || js <= jm;
  const e = { id: 'ke' + uid(), calId: KC(fd.get('kalCal')) ? fd.get('kalCal') : S.calCals[0].id, judul, kat: '', seharian, mulai: tgl, selesai: tgl, jamMulai: seharian ? '' : jm, jamSelesai: seharian ? '' : js,
    ulang: '', ulangSampai: '', pic: me().id, peserta: [], ingat: true, catatan: o.catatan || '', sumber: { jenis: o.jenis, id: o.id, no: o.no, tgl: o.srcTgl || '', jam: o.srcJam || '' }, dibuat: { by: me().id, at: Date.now() } };
  S.calEvents.push(e);
}
const KAL_SUMBER = { trips: ['Perjalanan dinas', '#/dinas/'], kons: ['Pengajuan konsumsi', '#/konsumsi/'] };
function kalSinkron() {
  if (!S.calEvents?.length) return false;
  let ubah = false;
  S.calEvents = S.calEvents.filter(e => {
    if (!e.sumber || !S[e.sumber.jenis]) return true;
    const src = S[e.sumber.jenis].find(x => x.id === e.sumber.id);
    if (!src || ['dibatalkan', 'ditolak'].includes(src.status)) { ubah = true; return false; }
    if (e.sumber.jenis === 'kons' && e.sumber.tgl && (src.tanggal !== e.sumber.tgl || src.jam !== e.sumber.jam)) {
      e.mulai = e.selesai = src.tanggal;
      if (!e.seharian && src.jam) { const dur = toMin(e.jamSelesai) - toMin(e.jamMulai); e.jamMulai = src.jam; e.jamSelesai = fromMin(Math.min(toMin(src.jam) + Math.max(15, dur), 23 * 60 + 45)); }
      e.sumber.tgl = src.tanggal; e.sumber.jam = src.jam; delete e.ingatLog; ubah = true;
    }
    return true;
  });
  return ubah;
}
document.addEventListener('change', ev => { const t = ev.target; if (t.name === 'kalAdd' && t.closest('#modal')) { const b = t.closest('.kopsi').querySelector('[data-kaladd]'); if (b) b.hidden = !t.checked; } });
