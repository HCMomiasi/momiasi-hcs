/* ======================= EDIT & HAPUS =======================
   Isian form penilaian & pengajuan boleh diubah / dihapus oleh pengisinya selama prosesnya belum selesai.
   Hapus = hilang permanen (tugasnya tidak muncul lagi). */

/* isi ulang form dengan isian lama: {name: nilai}; dipanggil sesudah render (lihat app.js) */
function prefill(f, v) {
  Object.entries(v || {}).forEach(([k, x]) => f.querySelectorAll(`[name="${k}"]`).forEach(el => {
    if (el.type === 'radio') el.checked = String(el.value) === String(x);
    else if (el.type === 'checkbox') el.checked = Array.isArray(x) ? x.includes(el.value) : !!x;
    else if (el.type !== 'file') el.value = x ?? '';
  }));
}
const isiAttr = v => ` data-isi="${esc(JSON.stringify(v))}"`;
const skIsi = (p, s, c) => Object.fromEntries([...(s || []).map((v, i) => [p + i, v]), ...(c || []).map((v, i) => [p + 'c' + i, v])]);

/* ---------- form penilaian ---------- */
const ISI = {
  uif: { ambil: id => CD(id), ada: c => c.uif, milik: c => c.uif?.by === me().id, kunci: c => ['ditolak', 'mundur', 'bergabung'].includes(c.stage),
    nama: c => `User Interview Feedback ${c.nama}`, href: c => `#/uif/${c.id}`, tbl: 'cands',
    nilai: c => ({ ...skIsi('u', c.uif.s, []), ...Object.fromEntries((c.uif.c || []).map((v, i) => ['uc' + i, v])), lanjut: c.uif.lanjut, alasan: c.uif.alasan }),
    hapus: c => { c.uif = null; c.uifHapus = { by: me().id, at: Date.now() }; addLog(c, 'Menghapus User Interview Feedback', ''); notifyHC('ta', `${me().nama} menghapus User Interview Feedback ${c.nama}`, `#/kandidat/${c.id}`); } },
  pfb: { ambil: RV, ada: r => r.pfb, milik: r => r.pfb?.by === me().id, kunci: r => r.status !== 'berjalan',
    nama: r => `Probation feedback ${user(r.userId).nama}`, href: r => `#/pfb/${r.id}`, tbl: 'reviews',
    nilai: r => ({ ...skIsi('p', r.pfb.s, []), ...Object.fromEntries((r.pfb.c || []).map((v, i) => ['pc' + i, v])), kep: r.pfb.keputusan }),
    hapus: r => { r.pfb = null; r.pfbHapus = { by: me().id, at: Date.now() }; addLog(r, 'Menghapus probation feedback', ''); } },
  ecr: { ambil: RV, ada: r => r.ecr, milik: r => r.userId === me().id, kunci: r => r.status !== 'berjalan',
    nama: r => ecrNama(r), href: r => `#/ecr/${r.id}`, tbl: 'reviews',
    nilai: r => ({ ...skIsi('e', r.ecr.s, []), ...Object.fromEntries((r.ecr.c || []).map((v, i) => ['ec' + i, v])), ...Object.fromEntries((r.ecr.open || []).map((v, i) => ['o' + i, v])), plan: r.ecr.plan, alasan: r.ecr.alasan, saran: r.ecr.saran, stmt: true }),
    hapus: r => { r.ecr = null; r.ecrHapus = { by: me().id, at: Date.now() }; addLog(r, 'Menghapus ' + ecrNama(r), ''); notifyHC('ta', `${me().nama} menghapus ${ecrPendek(r).toLowerCase()}`, `#/review/${r.userId}`); } },
  perf: { ambil: RV, ada: r => r.perf, milik: r => r.perf?.by === me().id, kunci: r => r.status !== 'berjalan',
    nama: r => `Performance review ${user(r.userId).nama}`, href: r => `#/perf/${r.id}`, tbl: 'reviews',
    nilai: r => ({ positif: r.perf.positif, perbaikan: r.perf.perbaikan === '-' ? '' : r.perf.perbaikan, rek: r.perf.rek, catatan: r.perf.catatan }),
    hapus: r => { r.perf = null; r.perfHapus = { by: me().id, at: Date.now() }; addLog(r, 'Menghapus performance review', ''); notifyHC('ta', `${me().nama} menghapus performance review ${user(r.userId).nama}`, `#/review/${r.userId}`); } },
  a360: { ambil: id => S.a360j.find(x => x.id === id), ada: j => j.s, milik: j => j.uid === me().id, kunci: j => { const s = AS(j.sesiId); return s ? a360Hasil(s).selesai : j.batas < TODAY; },
    nama: j => `Assessment 360° ${user(j.target).nama}`, href: j => `#/isi360/${j.id}`, tbl: 'a360j',
    nilai: j => ({ ...skIsi('s', j.s, []), kuat: j.kuat || '', masukan: j.masukan || '' }),
    hapus: j => Object.assign(j, { s: null, kuat: '', masukan: '', at: Date.now(), hapus: true }) },
  n360: { ambil: id => S.evals.find(x => x.id === id), ada: e => n360Saya(e)?.s, milik: e => !!n360Saya(e), kunci: e => e.penilai.every(p => p.s || p.hapus),
    nama: e => `Penilaian pasca-training ${user(e.userId).nama}`, href: e => `#/n360/${e.id}`, tbl: 'evals',
    nilai: e => skIsi('s', n360Saya(e).s, []),
    hapus: e => Object.assign(n360Saya(e), { s: null, at: Date.now(), hapus: true }) }
};
const n360Saya = e => e && e.penilai.find(p => p.uid === me().id);
/* null = tidak boleh; 'kunci' = sudah selesai; 'ok' = boleh edit & hapus */
function isiBoleh(k, o) { const d = ISI[k]; if (!o || !d.ada(o) || !d.milik(o)) return null; return d.kunci(o) ? 'kunci' : 'ok'; }
/* bar di atas isian yang sudah dikirim */
function isiBar(k, o, at) {
  const b = isiBoleh(k, o); if (!b) return '';
  if (b === 'kunci') return `<div class="alert info isibar">${ic('lock')}<span>Dikirim ${at ? fdt(at) : ''}. Prosesnya sudah selesai, jadi isian ini tidak bisa diubah lagi.</span></div>`;
  return `<div class="isibar card"><span>${ic('check')}<span><b>Sudah Anda kirim</b>${at ? ' · ' + fdt(at) : ''}<span class="s">Bisa diubah atau dihapus selama prosesnya masih berjalan.</span></span></span><span class="btns"><a class="btn" href="${ISI[k].href(o)}?edit=1">${ic('edit')} Edit</a><button type="button" class="btn danger" data-act="isi-hapus" data-k="${k}" data-id="${o.id}">${ic('trash')} Hapus</button></span></div>`;
}
/* tombol kecil di baris Riwayat Tugas Saya */
function isiRowBtn(k, o) {
  if (isiBoleh(k, o) !== 'ok') return '';
  return `<a class="ibtn" href="${ISI[k].href(o)}?edit=1" title="Edit" aria-label="Edit">${ic('edit')}</a><button type="button" class="ibtn" data-act="isi-hapus" data-k="${k}" data-id="${o.id}" title="Hapus" aria-label="Hapus">${ic('trash')}</button>`;
}
const isiEditMode = (k, o, q) => !!(q && q.edit) && isiBoleh(k, o) === 'ok';
const isiFoot = (batal, kirim, edit) => `<div id="formErr"></div><div class="form-foot">${batal ? `<a class="btn" href="${batal}">Batal</a>` : ''}<button class="btn primary">${edit ? 'Simpan perubahan' : kirim}</button></div>`;

/* ---------- pengajuan ----------
   pengaju boleh edit & hapus selama masih menunggu persetujuan; edit mengulang persetujuan dari awal */
const mulaiNanti = o => `${o.tanggal} ${o.mulai}` > `${TODAY} ${fromMin(nowMin())}`;
const AJU = {
  dinas: { arr: 'trips', st: ['menunggu_atasan', 'menunggu_hcga'], label: 'pengajuan dinas', list: '#/dinas', kabari: (o, t) => dinasKabari(o, t) },
  mobil: { arr: 'cars', st: ['menunggu_hcga', 'dijadwalkan'], label: 'pemesanan mobil', list: '#/mobil', tanpaAcc: 1,
    boleh: o => !o.assign?.driverId && mulaiNanti(o), kabari: (o, t) => { if (o.pakaiDriver) notifyHC('ga', t, `#/mobil/${o.id}`); } },
  ruang: { arr: 'roomb', st: ['menunggu_hcga', 'disetujui'], label: 'booking ruang', list: '#/ruang', tanpaAcc: 1,
    boleh: o => !o.checkinAt && mulaiNanti(o), kabari: (o, t) => { if (konsItems(o.konsumsi).length) notifyHC('ga', t, '#/persetujuan?tab=konsumsi'); } },
  konsumsi: { arr: 'kons', st: ['menunggu_hcga'], label: 'pengajuan konsumsi', list: '#/konsumsi', kabari: (o, t) => notifyHC('ga', t, `#/konsumsi/${o.id}`) },
  aset: { arr: 'aset', st: ['menunggu_atasan', 'menunggu_hcga'], label: 'permintaan pembelian', list: '#/aset', kabari: (o, t) => apprKabari(o, t) },
  training: { arr: 'trainings', st: ['menunggu_atasan', 'menunggu_hcga'], label: 'pengajuan pelatihan', list: '#/training',
    kabari: (o, t) => { const a = user(o.userId).atasan; if (o.status === 'menunggu_atasan' && a) notify(a, t, `#/training/${o.id}`); else notifyHC('lnd', t, `#/training/${o.id}`); } },
  karir: { arr: 'karir', st: ['menunggu_hc'], label: 'pengajuan career movement', list: '#/karir', kabari: (o, t) => notifyHCGA(t, `#/karir/${o.id}`) },
  fpk: { arr: 'fpk', st: ['menunggu_manager', 'menunggu_direktur', 'menunggu_hcm', 'menunggu_ta'], label: 'FPK', list: '#/ta-fpk',
    kabari: (o, t) => (o.status === 'menunggu_manager' ? [user(o.userId).atasan] : S.users.filter(u => u.level === 'Direktur').map(u => u.id)).forEach(id => notify(id, t, `#/fpk/${o.id}`)) }
};
/* field yang bukan isian form: tetap dibawa saat pengajuan diubah (kecuali form mengisinya lagi, mis. peserta dinas) */
const AJU_TETAP = ['id', 'no', 'log', 'userId', 'oleh', 'tglAju', 'prog', 'tes', 'peserta', 'assign', 'at'];
const ajuMilik = o => o && (o.userId === me().id || (o.oleh && o.oleh === me().id));
function ajuBoleh(k, o) { const A = AJU[k]; return !!(o && ajuMilik(o) && A.st.includes(o.status) && (!A.boleh || A.boleh(o))); }
/* sudah ada yang menyetujui? (dipakai untuk peringatan "persetujuan diulang") */
function ajuSudahAcc(k, o) { return !AJU[k].tanpaAcc && ((o.appr || []).some(a => a.at && !a.tolak) || (k === 'fpk' && o.status !== fpkAwal(user(o.userId))) || (k === 'training' && o.status === 'menunggu_hcga' && !!trAtasan(user(o.userId))) || (k === 'dinas' && o.status === 'menunggu_hcga' && !(o.appr || []).length && !!user(o.userId).atasan)); }
function ajuBar(k, o) {
  if (!ajuBoleh(k, o)) return '';
  const ket = AJU[k].tanpaAcc ? 'Bisa diubah atau dihapus sampai waktu mulai.' : ajuSudahAcc(k, o) ? 'Sudah ada yang menyetujui. Kalau diedit, persetujuan diulang dari awal.' : 'Edit atau hapus selama belum disetujui.';
  return `<div class="isibar card"><span>${ic('edit')}<span><b>Masih bisa diubah</b><span class="s">${ket}</span></span></span><span class="btns"><a class="btn" href="#/${k}/baru?edit=${o.id}">${ic('edit')} Edit</a><button type="button" class="btn danger" data-act="aju-hapus" data-k="${k}" data-id="${o.id}">${ic('trash')} Hapus</button></span></div>`;
}
/* Super Admin yang mengajukan atas nama orang lain: form edit tetap atas nama orang itu */
function ajuUntuk(k, q) { if (!AJU[k] || !q || !q.edit) return null; const o = S[AJU[k].arr].find(x => x.id === q.edit); return o && o.userId !== me().id && o.oleh === me().id ? o.userId : null; }
const ajuFormAttr = (o, v) => ` data-edit="${o.id}"${isiAttr(v)}`;
/* simpan perubahan: isian baru menggantikan yang lama, status & persetujuan diulang dari awal */
function ajuSimpan(k, id, x, status, appr, teks) {
  const A = AJU[k], o = S[A.arr].find(y => y.id === id);
  if (!ajuBoleh(k, o)) { toast('Pengajuan ini sudah tidak bisa diubah'); return; }
  const tetap = Object.fromEntries(Object.entries(o).filter(([key]) => AJU_TETAP.includes(key)));
  Object.keys(o).forEach(key => delete o[key]);
  const inti = Object.fromEntries(Object.entries(tetap).filter(([key]) => ['id', 'no', 'log', 'userId', 'oleh'].includes(key)));
  Object.assign(o, tetap, x, inti, { status: status || o.status });
  if (appr && appr.length) o.appr = appr;
  addLog(o, 'Mengubah pengajuan', A.tanpaAcc ? '' : 'Persetujuan diulang dari awal');
  A.kabari(o, `${user(o.userId).nama} mengubah ${teks}${A.tanpaAcc ? '' : ', mohon ditinjau ulang'}`);
  save(); go(`#/${k}/${o.id}`); toast('Perubahan disimpan');
}
/* isian lama form dinas */
function dinasIsi(t) {
  const kp = KEG[t.kategori].includes(t.kegiatan) ? t.kegiatan : 'Lainnya', mp = MODA.includes(t.moda) ? t.moda : 'Lainnya', mpp = t.modaPulang ? (MODA.includes(t.modaPulang) ? t.modaPulang : 'Lainnya') : '';
  return { kategori: t.kategori, kegiatan: kp, kegLain: kp === 'Lainnya' ? t.kegiatan : '', wilayah: t.wilayah, rateB: t.rateB, tujuan: t.tujuan, negara: t.negara || '', berangkat: t.berangkat, pulang: t.pulang, keperluan: t.keperluan,
    moda: mp, modaLain: mp === 'Lainnya' ? t.moda : '', modaKet: t.modaKet || '', zona: t.zona || 'z1', pulangSama: t.modaPulang ? '0' : '1', modaPulang: mpp || 'Travel', modaPulangLain: mpp === 'Lainnya' ? t.modaPulang : '', modaPulangKet: t.modaPulangKet || '',
    hotel: !!t.hotel, ...(t.hotelInfo ? { checkin: t.hotelInfo.checkin || t.berangkat, malam: t.hotelInfo.malam || '' } : {}), hotelNote: t.hotelInfo?.note || '',
    alamat: t.lokasi?.alamat || '', lat: t.lokasi?.lat ?? '', lng: t.lokasi?.lng ?? '', caPic: t.caPic, peserta: (t.peserta || []).join(','), bukti: JSON.stringify(t.bukti || {}) };
}
const mobilIsi = c => ({ tanggal: c.tanggal, pulang: c.pulang || c.tanggal, mulai: c.mulai, mulai_t: c.mulai, selesai: c.selesai, selesai_t: c.selesai, tujuan: c.tujuan, penumpang: c.penumpang, keperluan: c.keperluan || '', pakaiDriver: c.pakaiDriver === false ? '0' : '1' });
function ruangIsi(b) { const it = konsItems(b.konsumsi);
  return { lok: lokRoom(room(b.roomId)), roomId: b.roomId, judul: b.judul, tanggal: b.tanggal, peserta: b.peserta, mulai: b.mulai, mulai_t: b.mulai, selesai: b.selesai, selesai_t: b.selesai, konsumsi: it.map(x => x.j), ...Object.fromEntries(it.map(x => ['porsi_' + x.j, x.porsi])), kcatatan: b.konsumsi?.catatan || '', gcal: !!b.gcal, tamu: b.tamu || '' }; }
const fpkIsi = x => ({ company: x.company, dept: x.dept, jabatan: x.jabatan, level: x.level, gajiMin: x.gajiMin, gajiMax: x.gajiMax, statusPeg: x.statusPeg, jumlah: x.jumlah, tesSkill: x.tesSkill || '', deadline: x.deadline, tglMinta: x.tglMinta, alasan: x.alasan, alasanKet: x.alasanKet || '',
  jobdesc: (x.jobdesc || []).join('\n'), kualifikasi: (x.kualifikasi || []).join('\n'), umurMin: x.umurMin || '', umurMax: x.umurMax || '', pendidikan: x.pendidikan || '', pengalaman: x.pengalaman || '', tambahan: x.tambahan || '', pertanyaan: (x.pertanyaan || []).join('\n'), tesList: (x.tesList || []).join('\n'), target: (x.target || []).join('\n') });
/* dipanggil sesudah render, sebelum hitungan live: siapkan pilihan yang bergantung isian lain */
function ajuPrefill(f) {
  const v = JSON.parse(f.dataset.isi);
  if (f.dataset.form === 'dinas') {
    const t = S.trips.find(x => x.id === f.dataset.edit);
    f.elements.kegiatan.innerHTML = opts(KEG[v.kategori]);
    if (t?.kategori === 'B') { f.dataset.nom0 = JSON.stringify(t.nom || {}); f.dataset.klaim0 = JSON.stringify(t.klaim || {}); }
    if (t?.hotelInfo) ['checkin', 'malam'].forEach(n => f.elements[n].dataset.touched = 1);
    if (t?.caItems?.length) f.querySelectorAll('#caRows input').forEach(i => i.dataset.touched = 1);
  }
  prefill(f, v);
  if (f.dataset.form === 'dinas' && v.lat !== '') { const c = $('#coord'); if (c) c.textContent = `Titik tersimpan: ${(+v.lat).toFixed(5)}, ${(+v.lng).toFixed(5)}`; }
}

/* objek yang sedang diedit di form pengajuan (null = pengajuan baru) */
function ajuEdit(k, q) { const id = q && q.edit; if (!id) return null; const o = S[AJU[k].arr].find(x => x.id === id); return ajuBoleh(k, o) ? o : null; }

const UBAH_ACT = {
  'isi-hapus': d => { const D = ISI[d.k], o = D.ambil(d.id); if (isiBoleh(d.k, o) !== 'ok') return toast('Isian ini sudah tidak bisa dihapus');
    modal(`Hapus ${esc(D.nama(o))}?`, `<p style="margin:0">Isian Anda dihapus permanen dan tugas ini tidak akan muncul lagi di Tugas Saya. Data yang dihapus tidak bisa dikembalikan.</p>`, 'Hapus', () => {
      D.hapus(o); save(); if (/^#\/(uif|pfb|ecr|perf|isi360|n360)\//.test(location.hash)) go('#/lnd-tugas?f=riwayat'); else rerender(); toast('Isian dihapus'); }, true); },
  'aju-hapus': d => { const A = AJU[d.k], o = S[A.arr].find(x => x.id === d.id); if (!ajuBoleh(d.k, o)) return toast('Pengajuan ini sudah tidak bisa dihapus');
    modal(`Hapus ${A.label} ini?`, `<p style="margin:0">${esc(o.no || o.judul || o.jabatan || o.acara || o.keperluan || '')} dihapus permanen, termasuk dari antrian persetujuan. Data yang dihapus tidak bisa dikembalikan.</p><p class="muted" style="margin:8px 0 0;font-size:12.5px">Kalau jejaknya perlu tetap tercatat, pakai Batalkan.</p>`, 'Hapus', async () => {
      try { await hapusData(A.arr, o.id); } catch (e) { return toast(e.message); }
      save(); go(A.list); toast(`${A.label[0].toUpperCase() + A.label.slice(1)} dihapus`); }, true); }
};
