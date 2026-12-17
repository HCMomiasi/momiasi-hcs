/* ===== APPROVAL BERLAPIS =====
   S.alur[jenis][level pengaju] = daftar lapis: 'atasan' | 'lv:<level>' | 'u:<id>'. HCGA selalu menjadi tahap akhir (tidak ditulis).
   Saat diajukan, lapis diterjemahkan jadi orang dan disimpan di pengajuan (appr), jadi perubahan alur hanya berlaku untuk pengajuan baru.
   Di versi online daftar ini dihitung ulang server (fungsi alur_approval); logikanya harus sama dengan alurUntuk(). */
const ALUR_MAX = 3;
const ALUR_LEVELS = ['Koordinator', 'Manager', 'Direktur'];
function alurDefault() { return { aset: { Intern: ['lv:Koordinator', 'lv:Manager'], Staff: ['lv:Koordinator', 'lv:Manager'], Officer: ['lv:Koordinator', 'lv:Manager'], Supervisor: ['lv:Manager'], Koordinator: ['lv:Manager'], Manager: ['lv:Direktur'], Direktur: [] } }; }
const alurAktif = u => u && u.akun === 'aktif';
/* perjalanan dinas: selama Super Admin belum menyimpan alur 'dinas', semua level cukup lewat atasan langsung (perilaku lama) */
const alurDinasDiatur = () => !!S.alur && Object.prototype.hasOwnProperty.call(S.alur, 'dinas');
const alurLapis = (jenis, lv) => jenis === 'dinas' && !alurDinasDiatur() ? ['atasan'] : (S.alur?.[jenis]?.[lv] || []);
const lapisLabel = s => s === 'atasan' ? 'Atasan langsung' : s.startsWith('lv:') ? s.slice(3) : s.startsWith('u:') ? 'Ditunjuk' : s;
function alurCari(u, s) {
  if (s.startsWith('u:')) return S.users.find(x => x.id === s.slice(2));
  let x = S.users.find(y => y.id === u.atasan);
  if (s === 'atasan') return x;
  for (let i = 0; x && i < 10; i++) { if ((x.level || 'Staff') === s.slice(3) && alurAktif(x)) return x; const n = x.atasan; x = S.users.find(y => y.id === n); }
  return null;
}
/* hasil: [{ s, uid, skip }] — skip berisi alasan bila lapis dilewati */
function alurRinci(u, jenis) {
  const seen = new Set([u.id]);
  return alurLapis(jenis, u.level || 'Staff').map(s => {
    const x = alurCari(u, s);
    if (!x) return { s, skip: s === 'atasan' ? 'belum punya atasan' : s.startsWith('u:') ? 'orangnya sudah tidak ada' : `tidak ada ${s.slice(3)} di garis atasannya` };
    if (!alurAktif(x)) return { s, skip: `akun ${x.nama} tidak aktif` };
    if (seen.has(x.id)) return { s, skip: x.id === u.id ? 'pengaju sendiri' : `${x.nama} sudah ada di lapis sebelumnya` };
    seen.add(x.id);
    return { s, uid: x.id };
  });
}
const alurUntuk = (u, jenis) => alurRinci(u, jenis).filter(x => !x.skip).map(({ s, uid }) => ({ s, uid }));

const apprNow = a => a.status === 'menunggu_atasan' ? (a.appr || []).find(x => !x.at) : null;
const apprBoleh = (a, id) => { const x = apprNow(a); return !!x && a.userId !== id && (x.uid === id || delegasiAktif(x.uid) === id); };
const apprTerlibat = (a, id) => (a.appr || []).some(x => x.uid === id || x.by === id || delegasiAktif(x.uid) === id);
const apprMenunggu = id => S.aset.filter(a => apprBoleh(a, id));
const apprPill = a => { const x = apprNow(a); return x ? `<span class="pill amber">Menunggu ${esc(user(x.uid).nama.split(' ')[0])}</span>` : pill(a.status); };
const alurTeks = list => [...list.map(x => `${esc(user(x.uid).nama)} (${esc(x.s.startsWith('lv:') ? lapisLabel(x.s) : user(x.uid).jabatan || lapisLabel(x.s))})`), 'HCGA'].join(' → ');
/* karyawan yang menjadi approver (koordinator, orang yang ditunjuk) ikut mendapat menu Persetujuan */
function navOf() {
  const n = NAV[S.persona];
  if (S.persona === 'driver' || n.some(x => x[0] === 'persetujuan') || ![...S.aset, ...S.trips].some(a => apprTerlibat(a, me().id))) return n;
  const k = NAV_ALL.persetujuan;
  return [n[0], ['persetujuan', k[0], k[1], k[2]], ...n.slice(1)];
}
function apprKabari(a, teks, link = `#/aset/${a.id}`) {
  const x = apprNow(a);
  if (!x) return notifyHC('ga', teks, link);
  notify(x.uid, teks, link);
  const dg = delegasiAktif(x.uid); if (dg && dg !== a.userId) notify(dg, `(Delegasi) ${teks}`, link);
}
/* perjalanan dinas: pengajuan baru punya t.appr (alur berlapis); pengajuan lama tanpa appr tetap ke atasan langsung */
const dinasBoleh = (t, id) => t.status === 'menunggu_atasan' && t.userId !== id && (t.appr?.length ? apprBoleh(t, id) : canApproveAtasan(t, id));
const dinasKabari = (t, teks) => apprKabari(t, teks, `#/dinas/${t.id}`);
/* status di daftar: alur berlapis menampilkan nama approver yang sedang giliran */
const tripPill = t => t.status === 'menunggu_atasan' && t.appr?.length && apprNow(t) ? `<span class="pill amber">Menunggu ${esc(user(apprNow(t).uid).nama.split(' ')[0])}</span>` : pill(tstat(t));

/* ---------- kartu status alur di halaman pengajuan ---------- */
function apprCard(a, k = 'aset') {
  if (!a.appr?.length) return '';
  const now = apprNow(a), hcDone = !['menunggu_atasan', 'menunggu_hcga', 'ditolak', 'dibatalkan'].includes(a.status);
  const stop = ['ditolak', 'dibatalkan'].includes(a.status);
  const li = (cls, role, nama, st, note, aksi) => `<li class="${cls}"><div><b>${nama}</b><span class="s">${role}</span>${note ? `<q>${esc(note)}</q>` : ''}</div><div class="apst">${st}${aksi || ''}</div></li>`;
  return card('Alur persetujuan', `<ol class="aplist">${a.appr.map((x, i) => {
    const u = user(x.uid), wakil = x.by && x.by !== x.uid ? ` · oleh ${esc(user(x.by).nama)} (delegasi)` : '';
    const role = `Lapis ${i + 1} · ${esc(x.s.startsWith('lv:') ? lapisLabel(x.s) : u.jabatan || lapisLabel(x.s))}${wakil}`;
    const st = x.tolak ? `<span class="apx">Ditolak</span><span class="s">${fdt(x.at)}</span>` : x.at ? `<span class="apok">Disetujui</span><span class="s">${fdt(x.at)}</span>` : x === now ? '<span class="apnow">Menunggu</span>' : `<span class="faint">${stop ? 'Tidak diproses' : 'Belum giliran'}</span>`;
    const ganti = !x.at && !stop && isHCGA() ? `<button class="btn sm" data-act="appr-ganti" data-k="${k}" data-id="${a.id}" data-i="${i}">Ganti</button>` : '';
    return li(x.tolak ? 'bad' : x.at ? 'done' : x === now ? 'cur' : '', role, esc(u.nama), st, x.note, ganti);
  }).join('')}${li(hcDone ? 'done' : a.status === 'menunggu_hcga' ? 'cur' : a.status === 'ditolak' && !a.appr.some(x => x.tolak) ? 'bad' : '', 'Tahap akhir', k === 'trips' ? 'Tim GA' : 'HCGA', hcDone ? '<span class="apok">Disetujui</span>' : a.status === 'menunggu_hcga' ? '<span class="apnow">Menunggu</span>' : a.status === 'ditolak' && !a.appr.some(x => x.tolak) ? '<span class="apx">Ditolak</span>' : `<span class="faint">${stop ? 'Tidak diproses' : 'Belum giliran'}</span>`)}</ol>`);
}

/* ---------- pengaturan: alur per level pengaju ---------- */
const ALUR_JENIS = { dinas: 'Perjalanan dinas', aset: 'Permintaan pembelian' };
function alurSelect(jenis, lv, i, val) {
  const org = S.users.filter(u => alurAktif(u) && u.posisi !== 'Driver').sort((a, b) => a.nama.localeCompare(b.nama)).map(u => ['u:' + u.id, `${u.nama} · ${u.jabatan || u.level}`]);
  if (val && val.startsWith('u:') && !org.some(o => o[0] === val)) org.push([val, `${user(val.slice(2))?.nama || 'Tidak dikenal'} (tidak aktif)`]);
  return `<select name="${jenis}|${lv}|${i}" aria-label="Pengaju ${lv}, lapis ${i + 1}"><option value="">Tidak ada</option><optgroup label="Ikut garis atasan pengaju">${opts([['atasan', 'Atasan langsung'], ...ALUR_LEVELS.map(l => ['lv:' + l, l])], val)}</optgroup><optgroup label="Orang tertentu">${opts(org, val)}</optgroup></select>`;
}
function vAlur(q) {
  const jenis = ALUR_JENIS[q.j] ? q.j : 'dinas', cfg = Object.fromEntries(LEVELS.map(lv => [lv, alurLapis(jenis, lv)]));
  const cekU = S.users.filter(u => alurAktif(u) && u.posisi !== 'Driver').sort((a, b) => a.nama.localeCompare(b.nama));
  const rinci = cekU.map(u => ({ u, r: alurRinci(u, jenis) }));
  const kosong = rinci.filter(x => x.r.length && x.r.every(y => y.skip)), sebagian = rinci.filter(x => x.r.some(y => y.skip) && x.r.some(y => !y.skip));
  const sub = `<div class="kseg alurseg" role="tablist" aria-label="Jenis pengajuan">${Object.entries(ALUR_JENIS).map(([k, l]) => `<a role="tab" href="#/pengaturan?tab=alur&j=${k}" class="${k === jenis ? 'on' : ''}" aria-selected="${k === jenis}">${l}</a>`).join('')}</div>`;
  const ket = jenis === 'dinas' ? (alurDinasDiatur() ? '' : `<div class="alert info" style="margin:0 0 14px">Alur perjalanan dinas belum diatur, jadi semua pengajuan masih <b>atasan langsung → GA</b> seperti sebelumnya. Ubah lapisnya lalu simpan untuk mulai memakai alur berlapis. Berlaku untuk kategori A dan B.</div>`) : '';
  return `${sub}${ket}<form data-form="alur"><input type="hidden" name="jenis" value="${jenis}">${card(ALUR_JENIS[jenis], `<div class="tw"><table class="t alur"><thead><tr><th>Pengaju</th>${[...Array(ALUR_MAX)].map((_, i) => `<th>Lapis ${i + 1}</th>`).join('')}<th>Tahap akhir</th></tr></thead><tbody>${LEVELS.map(lv => `<tr><td><b>${lv}</b><span class="s">${cekU.filter(u => (u.level || 'Staff') === lv).length} orang</span></td>${[...Array(ALUR_MAX)].map((_, i) => `<td>${alurSelect(jenis, lv, i, cfg[lv]?.[i] || '')}</td>`).join('')}<td>${jenis === 'dinas' ? 'GA' : 'HCGA'}</td></tr>`).join('')}</tbody></table></div>
    <div class="card-b muted" style="font-size:12.5px">Semua lapis kosong berarti pengajuan langsung ke ${jenis === 'dinas' ? 'tim GA' : 'HCGA'}. Koordinator, Manager, dan Direktur dicari dari garis atasan pengaju; lapis yang tidak ada orangnya dilewati. Perubahan berlaku untuk pengajuan baru.</div>`, '', 'per level pengaju')}
    <div class="form-foot" style="margin:0 0 20px"><button class="btn primary">Simpan alur</button></div></form>
  ${kosong.length ? `<div class="alert" style="margin:16px 0"><b>${kosong.length} orang langsung ke ${jenis === 'dinas' ? 'tim GA' : 'HCGA'}</b> karena semua lapisnya kosong: ${kosong.map(x => esc(x.u.nama)).join(', ')}. Periksa kolom atasan dan level mereka di tab Karyawan & peran.</div>` : ''}
  ${card('Hasil per karyawan', `<div class="tw"><table class="t"><thead><tr><th>Pengaju</th><th>Level</th><th>Alur persetujuan</th></tr></thead><tbody>${rinci.map(({ u, r }) => `<tr><td><b>${esc(u.nama)}</b><span class="s">${esc(u.dept || '')}</span></td><td>${esc(u.level || 'Staff')}</td><td>${alurTeks(r.filter(x => !x.skip))}${r.filter(x => x.skip).map(x => `<span class="s">${esc(lapisLabel(x.s))} dilewati: ${esc(x.skip)}</span>`).join('')}</td></tr>`).join('')}</tbody></table></div>`, '', sebagian.length ? `${sebagian.length} orang tidak melalui semua lapis` : 'berdasarkan alur yang tersimpan')}`;
}

const APPR_ACT = {
  'appr-ok': d => { const a = S.aset.find(x => x.id === d.id);
    modal('Setujui permintaan pembelian?', `<p style="margin:0">${esc(user(a.userId).nama)} · ${esc(a.nama)} × ${a.qty} · perkiraan ${rp(a.harga * a.qty)}</p>${noteField('Catatan')}`, 'Setujui', fd => {
      if (!apprBoleh(a, me().id)) { toast('Pengajuan ini sudah diproses'); return; }
      const x = apprNow(a), note = fd.get('note').trim();
      Object.assign(x, { at: Date.now(), by: me().id }, note ? { note } : {});
      addLog(a, 'Menyetujui', note);
      if (!a.appr.some(y => !y.at)) a.status = 'menunggu_hcga';
      const n = apprNow(a);
      apprKabari(a, `Pembelian ${a.nama} dari ${user(a.userId).nama} menunggu persetujuan ${n ? 'Anda' : 'HCGA'}`);
      notify(a.userId, `Pengajuan ${a.nama} disetujui ${me().nama}, diteruskan ke ${n ? user(n.uid).nama : 'HCGA'}`, `#/aset/${a.id}`);
      rerender(); toast(`Disetujui, diteruskan ke ${n ? user(n.uid).nama : 'HCGA'}`);
    }); },
  'appr-tolak': d => { const a = S.aset.find(x => x.id === d.id);
    modal('Tolak permintaan pembelian?', noteField('Alasan', true), 'Tolak', fd => {
      const note = fd.get('note').trim(); if (!note) { toast('Alasan wajib diisi'); return false; }
      if (!apprBoleh(a, me().id)) { toast('Pengajuan ini sudah diproses'); return; }
      Object.assign(apprNow(a), { at: Date.now(), by: me().id, tolak: true, note });
      a.status = 'ditolak'; addLog(a, 'Menolak', note);
      notify(a.userId, `Pengajuan ${a.nama} ditolak ${me().nama}: ${note}`, `#/aset/${a.id}`);
      rerender(); toast('Pengajuan ditolak');
    }, true); },
  'appr-ganti': d => { const dn = d.k === 'trips', a = (dn ? S.trips : S.aset).find(x => x.id === d.id), x = a.appr[+d.i];
    const ada = a.appr.map(y => y.uid);
    const list = S.users.filter(u => alurAktif(u) && u.posisi !== 'Driver' && u.id !== a.userId && !ada.includes(u.id)).sort((p, q) => p.nama.localeCompare(q.nama));
    modal(`Ganti approver lapis ${+d.i + 1}`, `<p style="margin:0">Pengganti ${esc(user(x.uid).nama)} untuk pengajuan ini saja.</p><div class="f"><label>Approver baru</label><select name="uid"><option value="">Pilih orang</option>${opts(list.map(u => [u.id, `${u.nama} · ${u.jabatan || u.level}`]))}</select></div>${noteField('Alasan', true)}`, 'Ganti', fd => {
      const uid = fd.get('uid'), note = fd.get('note').trim();
      if (!uid || !note) { toast('Pilih approver dan isi alasannya'); return false; }
      if (x.at) { toast('Lapis ini sudah diproses'); return; }
      const lama = user(x.uid).nama, giliran = apprNow(a) === x;
      x.uid = uid; x.s = 'u:' + uid;
      addLog(a, `Mengganti approver ${lama} menjadi ${user(uid).nama}`, note);
      if (giliran) dn ? dinasKabari(a, `Dinas ${user(a.userId).nama} ke ${a.tujuan} menunggu persetujuan Anda`) : apprKabari(a, `Pembelian ${a.nama} dari ${user(a.userId).nama} menunggu persetujuan Anda`);
      rerender(); toast('Approver diganti');
    }); }
};
const APPR_FORMS = {
  alur: fd => {
    const out = { ...(S.alur || {}) }, j0 = fd.get('jenis');
    if (!ALUR_JENIS[j0]) return;
    out[j0] = Object.fromEntries(LEVELS.map(lv => [lv, []]));
    for (const [k, v] of fd.entries()) { const [j, lv] = k.split('|'); if (j === j0 && v && !out[j][lv].includes(v)) out[j][lv].push(v); }
    S.alur = out; rerender(); toast(`Alur ${ALUR_JENIS[j0].toLowerCase()} disimpan, berlaku untuk pengajuan baru`);
  }
};
