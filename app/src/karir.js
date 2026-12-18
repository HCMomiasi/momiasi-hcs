/* ======================= PERFORMANCE MANAGEMENT · CAREER MOVEMENT =======================
   Promosi / demosi: Manager+ mengajukan (talent mapping) → HC approve → assessment (promosi saja) →
   calibration meeting → surat penawaran/pemberitahuan (ditandatangani karyawan) → administrasi (kontrak baru,
   data karyawan diperbarui, onboarding role baru) → selesai.
   S.karir      : satu baris per pengajuan (pengaju, HC, penilai & peserta kalibrasi yang ada di "akses")
   S.karirNilai : satu baris per isian penilai (nilai assessment per kandidat, atau evaluasi calibration)
   S.karirSurat : surat penawaran & kontrak baru; hanya HC dan karyawan yang bersangkutan yang bisa membuka */
const KM_KAT = { hard: 'Hard skill', soft: 'Soft skill', behavior: 'Behavior' };
const KM_KOM = [
  { k: 'panel', l: 'Interview panel', kat: 'hard' },
  { k: 'tes', l: 'Promotion test', kat: 'hard' },
  { k: 'psiko', l: 'Psikotes', kat: 'soft', file: 1 },
  { k: 'a360', l: 'Asesmen 360°', kat: 'behavior', a360: 1 },
  { k: 'sharing', l: 'Sharing session', kat: 'behavior' },
  { k: 'micro', l: 'Micro teaching', kat: 'behavior' },
  { k: 'buku', l: 'Bedah buku', kat: 'behavior' }
];
const KM_ST = { menunggu_hc: ['Menunggu HC', 'amber'], assessment: ['Assessment', 'blue'], kalibrasi: ['Calibration', 'blue'], offering: ['Offering', 'amber'], administrasi: ['Administrasi', 'teal'], selesai: ['Selesai', 'gray'], ditolak: ['Ditolak', 'red'], dibatalkan: ['Dibatalkan', 'gray'] };
const KM_ONB = ['Serah terima pekerjaan lama', 'Penjelasan job description baru', 'Update akses & tools kerja', 'Pengumuman ke tim terkait'];
const KM_JENIS = { promosi: 'Promosi', demosi: 'Demosi' };
const KMK = id => (S.karir || []).find(k => k.id === id);
const KMS = id => (S.karirSurat || []).find(s => s.id === id);
const kmPill = k => { const [l, c] = KM_ST[k.status] || [k.status, 'gray']; return `<span class="pill ${c}">${l}</span>`; };
const kmBolehAju = () => isHCGA() || ['Manager', 'Direktur'].includes(me().level);
const kmKom = k => KM_KOM.filter(c => k.asm && k.asm[c.k] && k.asm[c.k].aktif);
/* siapa saja yang terlibat selain pengaju & HC: penilai assessment + peserta calibration */
const kmAkses = k => [...new Set([...KM_KOM.flatMap(c => (k.asm?.[c.k]?.aktif && k.asm[c.k].penilai) || []), ...(k.kal?.peserta || [])])];
const kmIkut = (k, m = me().id) => k.userId === m || (k.akses || []).includes(m);
const kmNilaiOf = (k, kom) => (S.karirNilai || []).filter(n => n.karirId === k.id && n.kom === kom);
const kmSuratOf = (k, kid, jenis) => (S.karirSurat || []).filter(s => s.karirId === k.id && s.kandidat === kid && s.jenis === jenis).sort((a, b) => (b.ver || 1) - (a.ver || 1))[0];
// komponen yang dipilih pengaju (pengajuan lama tanpa pilihan = semua komponen)
const kmPilihan = k => Array.isArray(k.komponen) && k.komponen.length ? k.komponen : KM_KOM.map(c => c.k);
const kmKurangKat = ks => Object.keys(KM_KAT).filter(kat => !KM_KOM.some(c => c.kat === kat && ks.includes(c.k)));
const kmKomList = ks => Object.entries(KM_KAT).map(([kat, l]) => `<span class="kmkl"><b>${l}:</b> ${KM_KOM.filter(c => c.kat === kat && ks.includes(c.k)).map(c => c.l).join(', ') || '–'}</span>`).join('');
const kmJudulTujuan = k => `${esc(k.tujuan.jabatan)} · ${esc(k.tujuan.level)} · ${esc(k.tujuan.dept)}`;

/* ---------- skor ---------- */
// nilai satu komponen untuk satu kandidat (rata-rata penilai; 360 & yang diinput HC memakai hasil tersimpan)
function kmSkor(k, kom, kid) {
  const c = KM_KOM.find(x => x.k === kom);
  if (c.a360) { const v = k.asm?.a360?.hasil?.[kid]; return v == null ? null : v; }
  const xs = kmNilaiOf(k, kom).filter(n => n.kandidat === kid && n.s != null).map(n => +n.s);
  return xs.length ? avg(xs) : null;
}
function kmRekap(k, kid) {
  const per = {};
  Object.keys(KM_KAT).forEach(kat => { const vs = kmKom(k).filter(c => c.kat === kat).map(c => kmSkor(k, c.k, kid)).filter(v => v != null); per[kat] = vs.length ? avg(vs) : null; });
  const ada = Object.values(per).filter(v => v != null);
  return { per, total: ada.length ? avg(ada) : null };
}
const kmSel = v => v == null ? '<span class="faint">–</span>' : a360Cell(v);
function kmSkorTbl(k, detail) {
  const kom = kmKom(k);
  if (!kom.length) return empty('Tidak ada komponen assessment.');
  const head = detail ? kom.map(c => `<th class="r">${esc(c.l)}<span class="s">${KM_KAT[c.kat]}</span></th>`).join('') : Object.values(KM_KAT).map(l => `<th class="r">${l}</th>`).join('');
  return `<div class="tw"><table class="t kmt"><thead><tr><th>Kandidat</th>${head}<th class="r">Rata-rata</th></tr></thead><tbody>${k.kandidat.map(kid => { const u = user(kid), r = kmRekap(k, kid);
    return `<tr><td><b>${esc(u.nama)}</b>${(k.kal?.terpilih || []).includes(kid) ? ' <span class="pill teal">Terpilih</span>' : ''}<span class="s">${esc(u.jabatan || '')} · ${esc(u.dept)}</span></td>${detail ? kom.map(c => `<td class="r">${kmSel(kmSkor(k, c.k, kid))}</td>`).join('') : Object.keys(KM_KAT).map(kat => `<td class="r">${kmSel(r.per[kat])}</td>`).join('')}<td class="r"><b>${r.total == null ? '–' : f1(r.total)}</b></td></tr>`; }).join('')}</tbody></table></div>`;
}

/* ---------- tahapan ---------- */
function kmSteps(k) {
  const urut = ['menunggu_hc', ...(k.jenis === 'promosi' ? ['assessment'] : []), 'kalibrasi', 'offering', 'administrasi', 'selesai'];
  const i = urut.indexOf(k.status), L = { menunggu_hc: 'Approval HC', assessment: 'Assessment', kalibrasi: 'Calibration', offering: k.jenis === 'promosi' ? 'Offering' : 'Surat', administrasi: 'Administrasi', selesai: 'Selesai' };
  return [{ l: 'Pengajuan', done: true }, ...urut.map((s, j) => ({ l: L[s], done: i > j || k.status === 'selesai' }))];
}

/* ---------- tugas (Tugas Saya) ---------- */
function karirTasks() {
  const m = me().id, out = [];
  (S.karir || []).forEach(k => {
    if (k.status === 'assessment') kmKom(k).filter(c => !c.a360 && k.asm[c.k].penilai.includes(m)).forEach(c => {
      const isi = kmNilaiOf(k, c.k).filter(n => n.uid === m && n.s != null).length;
      if (isi < k.kandidat.length) out.push({ title: `${c.l} · ${KM_JENIS[k.jenis]} ${esc(k.tujuan.jabatan)}`, sub: `${k.kandidat.length} kandidat · ${isi ? `${isi} sudah dinilai` : 'belum dinilai'}${k.asm[c.k].tanggal ? ' · ' + fd(k.asm[c.k].tanggal) : ''}`, href: `#/km-nilai/${k.id}?k=${c.k}`, btn: 'Isi penilaian' });
    });
    if (k.status === 'kalibrasi' && (k.kal?.peserta || []).includes(m) && !kmNilaiOf(k, 'kal').some(n => n.uid === m))
      out.push({ title: `Calibration meeting · ${KM_JENIS[k.jenis]} ${esc(k.tujuan.jabatan)}`, sub: `Tulis evaluasi & pilih kandidat${k.kal.tanggal ? ' · meeting ' + fd(k.kal.tanggal) : ''}`, href: `#/km-kal/${k.id}`, btn: 'Isi evaluasi' });
  });
  (S.karirSurat || []).filter(s => s.kandidat === m && s.resp === 'menunggu').forEach(s => out.push({ title: s.jenis === 'kontrak' ? 'Kontrak kerja baru' : s.karirJenis === 'demosi' ? 'Surat pemberitahuan perubahan jabatan' : 'Surat penawaran promosi', sub: `${esc(s.isi.jabatan)} · menunggu tanda tangan Anda`, href: `#/km-surat/${s.id}`, btn: 'Baca & tanda tangan' }));
  return out;
}
const karirPendingHC = () => isHCGA() ? (S.karir || []).filter(k => k.status === 'menunggu_hc') : [];

/* ---------- daftar ---------- */
function vKarir(q) {
  const m = me(), hc = isHCGA();
  if (!hc && !kmBolehAju() && !(S.karir || []).some(k => kmIkut(k))) return noAccess();
  const tab = q.f === 'selesai' ? 'selesai' : 'aktif', akhir = ['selesai', 'ditolak', 'dibatalkan'];
  const semua = (S.karir || []).filter(k => hc || kmIkut(k, m.id));
  const list = semua.filter(k => tab === 'selesai' ? akhir.includes(k.status) : !akhir.includes(k.status)).sort((a, b) => (b.tglAju || '').localeCompare(a.tglAju || ''));
  const n = f => semua.filter(k => f === 'selesai' ? akhir.includes(k.status) : !akhir.includes(k.status)).length;
  const rows = list.map(k => `<tr class="click" data-href="#/karir/${k.id}"><td class="num">${k.no}<span class="s">${fd(k.tglAju)}</span></td><td><span class="pill ${k.jenis === 'promosi' ? 'blue' : 'gray'}">${KM_JENIS[k.jenis]}</span></td><td><b>${esc(k.tujuan.jabatan)}</b><span class="s">${esc(k.tujuan.level)} · ${esc(k.tujuan.dept)}</span></td><td class="hide-sm">${k.kandidat.map(id => esc(user(id).nama.split(' ')[0])).join(', ')}</td><td class="hide-sm">${esc(user(k.userId).nama)}</td><td>${kmPill(k)}</td></tr>`).join('');
  return `<div class="page-head"><div><div class="eyebrow">Performance Management</div><h1>Career Movement</h1><p class="muted">Promosi & demosi: talent mapping → approval HC → assessment → calibration meeting → offering → administrasi & onboarding role baru.</p></div>${kmBolehAju() ? `<a class="btn primary" href="#/karir/baru">${ic('plus')} Ajukan</a>` : ''}</div>
  <div class="tabs">${[['aktif', 'Berjalan'], ['selesai', 'Selesai']].map(([k, l]) => `<a href="#/karir${k === 'aktif' ? '' : '?f=selesai'}" class="${tab === k ? 'on' : ''}">${l} <span class="c">${n(k)}</span></a>`).join('')}</div>
  ${card(tab === 'aktif' ? 'Pengajuan berjalan' : 'Riwayat', list.length ? `<div class="tw"><table class="t"><thead><tr><th>No.</th><th>Jenis</th><th>Posisi tujuan</th><th class="hide-sm">Kandidat</th><th class="hide-sm">Pengaju</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>` : empty(tab === 'aktif' ? (kmBolehAju() ? 'Belum ada pengajuan. Klik Ajukan untuk mengusulkan promosi atau demosi.' : 'Belum ada pengajuan.') : 'Belum ada yang selesai.'))}`;
}

/* ---------- form pengajuan (talent mapping) ---------- */
const kmKandRow = id => `<div class="a3row">${upick('kandidat', id, me().id)}<button type="button" class="ibtn" data-act="a3-del" aria-label="Hapus kandidat">${ic('x')}</button></div>`;
function vKarirForm(q) {
  if (!kmBolehAju()) return noAccess();
  const ed = ajuEdit('karir', q), jenis = ed ? ed.jenis : q.j === 'demosi' ? 'demosi' : 'promosi';
  return `<a class="back" href="${ed ? '#/karir/' + ed.id : '#/karir'}">${ic('left')} Career Movement</a>
  <div class="page-head"><div><h1>${ed ? `Ubah Pengajuan <span class="faint num">${ed.no}</span>` : 'Ajukan Promosi / Demosi'}</h1><p class="muted">Diajukan ke HC. Setelah disetujui, ${jenis === 'promosi' ? 'kandidat mengikuti assessment lalu calibration meeting' : 'langsung ke calibration meeting'}.</p></div></div>
  <form class="card" style="max-width:820px" data-form="karir" novalidate${ed ? ajuFormAttr(ed, { jenis: ed.jenis, jabatan: ed.tujuan.jabatan, level: ed.tujuan.level, dept: ed.tujuan.dept, alasan: ed.alasan, komponen: ed.komponen || [] }) : ''}><div class="card-b form"><div class="fgrid">
    <div class="f full"><span class="lb">Jenis</span><div class="choice"><label><input type="radio" name="jenis" value="promosi"${jenis === 'promosi' ? ' checked' : ''}><span><b>Promosi</b><span>Naik jabatan / level · melalui assessment</span></span></label><label><input type="radio" name="jenis" value="demosi"${jenis === 'demosi' ? ' checked' : ''}><span><b>Demosi</b><span>Turun jabatan / level · tanpa assessment</span></span></label></div></div>
    <div class="f full"><label>Posisi tujuan</label><input type="text" name="jabatan" placeholder="mis. Content Lead"></div>
    <div class="f"><label>Level</label><select name="level">${opts(LEVELS, 'Koordinator')}</select></div>
    <div class="f"><label>Divisi</label><select name="dept">${opts(divisiList(), me().dept)}</select></div>
    <div class="f full kmkom"><span class="lb">Komponen assessment</span><div class="kmkg">${Object.entries(KM_KAT).map(([kat, l]) => `<div class="kmkc"><div class="kmkc-h">${l}</div>${KM_KOM.filter(c => c.kat === kat).map(c => `<label><input type="checkbox" name="komponen" value="${c.k}"> ${c.l}</label>`).join('')}</div>`).join('')}</div>
      <span class="hint">Pilih minimal satu di setiap kategori. Penilai dan jadwal tiap komponen diatur HC setelah pengajuan disetujui.</span></div>
    <div class="f full"><label>Alasan</label><textarea name="alasan" rows="4" placeholder="Kebutuhan posisi, hasil talent mapping, pertimbangan kinerja…"></textarea></div>
    <div class="f full"><span class="lb">Kandidat</span><div id="kmKand">${(ed ? ed.kandidat : ['']).map(kmKandRow).join('')}</div>
      <div style="margin-top:8px"><button type="button" class="btn sm" data-act="km-kand-add">${ic('plus')} Tambah kandidat</button></div>
      <span class="hint">Boleh lebih dari satu, dari divisi mana pun. Kandidat tidak diberi tahu sampai tahap surat.</span></div>
    <div class="f full"><label for="kmLamp">Lampiran <span class="faint">(opsional)</span></label>${ed && (ed.lampiran || []).length ? trLampLama(ed.lampiran) : ''}<input type="file" id="kmLamp" name="lampiran" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,image/*"><span class="hint">Hasil talent mapping, data kinerja, dsb. Maks 10 MB per file.</span></div>
  </div><div id="formErr"></div>
  <div class="form-foot"><a class="btn" href="${ed ? '#/karir/' + ed.id : '#/karir'}">Batal</a><button class="btn primary">${ed ? 'Simpan perubahan' : 'Kirim ke HC'}</button></div></div></form>`;
}

/* ---------- detail ---------- */
function vKarirDetail(id) {
  const k = KMK(id); if (!k) return notFound();
  const m = me(), hc = isHCGA();
  if (!hc && !kmIkut(k, m.id)) return noAccess();
  const lihatNilai = hc || k.userId === m.id || ['kalibrasi', 'offering', 'administrasi', 'selesai'].includes(k.status);
  let act = '';
  if (k.status === 'menunggu_hc' && hc) act = `<div class="act amber"><div><b>Menunggu persetujuan HC</b><p>${k.jenis === 'promosi' ? 'Setelah disetujui, atur komponen assessment dan penilainya.' : 'Demosi tanpa assessment: setelah disetujui langsung ke calibration meeting.'}</p></div><div class="btns"><button class="btn danger" data-act="km-tolak" data-id="${k.id}">Tolak</button><button class="btn primary" data-act="km-setuju" data-id="${k.id}">Setujui</button></div></div>`;
  else if (k.status === 'menunggu_hc') act = `<div class="act"><div><b>Menunggu persetujuan HC</b><p>Anda akan mendapat notifikasi saat ada keputusan.</p></div></div>`;
  else if (k.status === 'assessment' && hc) { const bl = kmKom(k).filter(c => k.kandidat.some(kid => kmSkor(k, c.k, kid) == null)).length;
    act = `<div class="act"><div><b>Assessment berjalan</b><p>${bl ? `${bl} komponen belum lengkap nilainya.` : 'Semua komponen sudah ada nilainya.'} Lanjutkan ke calibration meeting bila sudah cukup.</p></div><button class="btn primary" data-act="km-ke-kal" data-id="${k.id}">Lanjut ke calibration</button></div>`; }
  else if (k.status === 'kalibrasi') { const sudah = kmNilaiOf(k, 'kal').some(n => n.uid === m.id), ikut = (k.kal?.peserta || []).includes(m.id);
    act = `<div class="act${ikut && !sudah ? ' amber' : ''}"><div><b>Calibration meeting${k.kal?.tanggal ? ' · ' + fd(k.kal.tanggal) : ''}</b><p>${ikut ? (sudah ? 'Evaluasi Anda sudah terkirim, masih bisa diubah sampai HC mengunci keputusan.' : 'Tulis evaluasi dan pilih kandidat yang Anda rekomendasikan.') : 'Para penilai menulis evaluasi dan memilih kandidat.'}</p></div><div class="btns">${ikut ? `<a class="btn${sudah ? '' : ' primary'}" href="#/km-kal/${k.id}">${sudah ? 'Ubah evaluasi' : 'Isi evaluasi'}</a>` : ''}${hc ? `<button class="btn primary" data-act="km-kunci" data-id="${k.id}">Kunci keputusan</button>` : ''}</div></div>`; }
  else if (k.status === 'offering' && hc) { const ok = (k.kal.terpilih || []).some(kid => kmSuratOf(k, kid, 'offer')?.resp === 'setuju');
    act = `<div class="act"><div><b>${k.jenis === 'promosi' ? 'Offering' : 'Surat pemberitahuan'}</b><p>Buat surat untuk kandidat terpilih. Setelah ditandatangani, lanjut ke administrasi.</p></div>${ok ? `<button class="btn primary" data-act="km-ke-adm" data-id="${k.id}">Lanjut ke administrasi</button>` : ''}</div>`; }
  else if (k.status === 'administrasi' && hc) { const siap = kmAdmSiap(k);
    act = `<div class="act"><div><b>Administrasi & onboarding role baru</b><p>Kirim kontrak baru, perbarui data karyawan, lalu centang onboarding.</p></div>${siap ? `<button class="btn primary" data-act="km-selesai" data-id="${k.id}">Selesaikan</button>` : ''}</div>`; }
  else if (k.status === 'ditolak') act = `<div class="act"><div><b>Ditolak HC</b><p>${esc(k.alasanTolak || '')}</p></div></div>`;
  return `<a class="back" href="#/karir">${ic('left')} Career Movement</a>
  <div class="page-head"><div><div class="eyebrow num">${k.no} · ${KM_JENIS[k.jenis]}</div><h1>${esc(k.tujuan.jabatan)}</h1><p class="muted">${esc(k.tujuan.level)} · ${esc(k.tujuan.dept)} · diajukan ${esc(user(k.userId).nama)}, ${fd(k.tglAju)}</p></div>${kmPill(k)}</div>
  <div class="card kmline"><div class="card-b">${stepLine(kmSteps(k))}</div></div>
  ${ajuBar('karir', k)}${act}
  <div class="kmstack">
    ${lihatNilai && k.jenis === 'promosi' && k.status !== 'menunggu_hc' ? card('Nilai kandidat', kmSkorTbl(k, true), '', 'skala 1–10') : card('Kandidat', `<div class="list">${k.kandidat.map(kid => { const u = user(kid); return `<div class="row" style="cursor:default"><span class="rm"><span class="rt">${esc(u.nama)}${(k.kal?.terpilih || []).includes(kid) ? ' <span class="pill teal">Terpilih</span>' : ''}</span><span class="rs">${esc(u.jabatan || '')} · ${esc(u.level || '')} · ${esc(u.dept)}</span></span></div>`; }).join('')}</div>`)}
    ${k.jenis === 'promosi' && ['assessment', 'kalibrasi', 'offering', 'administrasi', 'selesai'].includes(k.status) ? kmAsmCard(k, hc) : ''}
    ${['kalibrasi', 'offering', 'administrasi', 'selesai'].includes(k.status) ? kmKalCard(k, hc) : ''}
    ${['offering', 'administrasi', 'selesai'].includes(k.status) ? kmOfferCard(k, hc) : ''}
    ${['administrasi', 'selesai'].includes(k.status) ? kmAdmCard(k, hc) : ''}
  </div>
  <div class="cols-main"><div>
    ${card('Detail pengajuan', `<div class="card-b"><dl class="d"><dt>Pengaju</dt><dd>${esc(user(k.userId).nama)} · ${esc(user(k.userId).jabatan || '')}</dd><dt>Posisi tujuan</dt><dd>${kmJudulTujuan(k)}</dd>${k.jenis === 'promosi' ? `<dt>Komponen assessment</dt><dd class="kmkls">${kmKomList(k.status === 'menunggu_hc' ? kmPilihan(k) : kmKom(k).map(c => c.k))}</dd>` : ''}<dt>Alasan</dt><dd style="white-space:pre-line">${esc(k.alasan)}</dd>${(k.lampiran || []).length ? `<dt>Lampiran</dt><dd class="trlamp">${k.lampiran.map(x => trLampChip(x, k.userId)).join('')}</dd>` : ''}</dl></div>`)}
  </div><div>${card('Riwayat', `<div class="card-b">${timeline(k.log)}</div>`)}</div></div>`;
}
function kmAsmCard(k, hc) {
  const bisa = hc && k.status === 'assessment';
  const rows = KM_KOM.map(c => { const a = k.asm[c.k] || {};
    if (!a.aktif) return bisa ? `<tr class="kmoff"><td><b>${c.l}</b><span class="s">${KM_KAT[c.kat]} · tidak dipakai</span></td><td colspan="2"></td><td class="r"><button class="btn sm ghost" data-act="km-asm" data-id="${k.id}" data-k="${c.k}">Pakai</button></td></tr>` : '';
    const isi = c.a360 ? k.kandidat.filter(kid => a.hasil?.[kid] != null).length : k.kandidat.filter(kid => kmSkor(k, c.k, kid) != null).length;
    const pn = c.a360 ? '<span class="muted">Dari modul Asesmen 360°</span>' : a.penilai.length ? a.penilai.map(id => { const sdh = kmNilaiOf(k, c.k).filter(n => n.uid === id && n.s != null).length === k.kandidat.length; return `<span class="kmpn${sdh ? ' ok' : ''}" title="${sdh ? 'Sudah menilai semua kandidat' : 'Belum lengkap'}">${sdh ? ic('check') : ''}${esc(user(id).nama.split(' ')[0])}</span>`; }).join(' ') : '<span class="faint">Belum ada penilai</span>';
    const tombol = !bisa ? '' : c.a360 ? `<button class="btn sm" data-act="km-360" data-id="${k.id}">Ambil nilai</button>` : `<button class="btn sm ghost" data-act="km-asm" data-id="${k.id}" data-k="${c.k}">Atur</button>`;
    return `<tr><td><b>${c.l}</b><span class="s">${KM_KAT[c.kat]}${a.tanggal ? ' · ' + fd(a.tanggal) : ''}</span></td><td>${pn}</td><td class="r num">${isi}/${k.kandidat.length}</td><td class="r">${tombol}</td></tr>`; }).join('');
  const kurang360 = bisa && k.asm.a360?.aktif ? k.kandidat.filter(kid => !a360Of(kid)) : [];
  return card('Komponen assessment', `<div class="tw"><table class="t"><thead><tr><th>Komponen</th><th>Penilai</th><th class="r">Kandidat dinilai</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>${kurang360.length ? `<div class="card-b muted" style="font-size:12.5px">Belum ada Asesmen 360° untuk ${kurang360.map(kid => `<a href="#/asm360/baru?u=${kid}">${esc(user(kid).nama)}</a>`).join(', ')}. Kirim dulu, lalu klik Ambil nilai setelah penilai mengisi.</div>` : ''}`, '', bisa ? 'HC menunjuk penilai tiap komponen' : '');
}
function kmKalCard(k, hc) {
  const ev = kmNilaiOf(k, 'kal'), ps = k.kal?.peserta || [];
  const suara = kid => ev.filter(e => (e.pilih || []).includes(kid)).length;
  const isi = ps.map(id => { const e = ev.find(x => x.uid === id);
    return `<div class="kmev"><div class="kmev-h"><b>${esc(user(id).nama)}</b>${e ? `<span class="faint">${fdt(e.at)}</span>` : '<span class="pill amber">Belum mengisi</span>'}</div>${e ? `<p>${esc(e.teks)}</p><div class="kmev-p">Memilih: ${(e.pilih || []).length ? e.pilih.map(kid => `<b>${esc(user(kid).nama)}</b>`).join(', ') : '<span class="faint">tidak ada</span>'}</div>` : ''}</div>`; }).join('');
  return card('Calibration meeting', `<div class="card-b"><div class="kmvote">${k.kandidat.map(kid => `<span><b>${esc(user(kid).nama)}</b> ${suara(kid)} suara</span>`).join('')}</div>${isi || empty('Belum ada peserta.')}${k.kal?.catatan ? `<div class="alert info" style="margin-top:12px"><b>Keputusan HC:</b> ${esc(k.kal.catatan)}</div>` : ''}</div>`,
    hc && k.status === 'kalibrasi' ? `<button class="btn sm ghost" data-act="km-peserta" data-id="${k.id}">Atur peserta</button>` : '', `${ev.length}/${ps.length} evaluasi`);
}
function kmOfferCard(k, hc) {
  const T = k.kal.terpilih || [];
  if (!T.length) return card(k.jenis === 'promosi' ? 'Offering' : 'Surat', empty('Tidak ada kandidat terpilih.'));
  const rows = T.map(kid => { const s = kmSuratOf(k, kid, 'offer'), u = user(kid);
    const st = !s ? '<span class="pill gray">Belum dibuat</span>' : s.resp === 'setuju' ? `<span class="pill teal">Ditandatangani</span>` : s.resp === 'tolak' ? '<span class="pill red">Ditolak</span>' : '<span class="pill amber">Menunggu tanda tangan</span>';
    const btn = !hc || k.status !== 'offering' ? (s ? `<a class="btn sm ghost" href="#/km-surat/${s.id}">Lihat</a>` : '') : !s || s.resp === 'tolak' ? `<button class="btn sm primary" data-act="km-surat" data-id="${k.id}" data-u="${kid}">${s ? 'Buat ulang' : 'Buat surat'}</button>` : `<a class="btn sm ghost" href="#/km-surat/${s.id}">Lihat</a>`;
    return `<div class="row nw" style="cursor:default"><span class="rm"><span class="rt">${esc(u.nama)}</span><span class="rs">${s ? `${esc(s.isi.jabatan)} · efektif ${fd(s.isi.efektif)}${s.resp === 'tolak' && s.alasanTolak ? ' · "' + esc(s.alasanTolak) + '"' : ''}` : esc(u.jabatan || '')}</span></span><span class="rr">${st}${btn}</span></div>`; }).join('');
  return card(k.jenis === 'promosi' ? 'Offering' : 'Surat pemberitahuan', `<div class="list">${rows}</div>`);
}
const kmAdmKand = k => (k.kal.terpilih || []).filter(kid => kmSuratOf(k, kid, 'offer')?.resp === 'setuju');
const kmAdmSiap = k => kmAdmKand(k).length && kmAdmKand(k).every(kid => { const a = k.adm?.[kid] || {}; return kmSuratOf(k, kid, 'kontrak')?.resp === 'setuju' && a.dataAt && KM_ONB.every(x => a.onb?.[x]); });
function kmAdmCard(k, hc) {
  const bisa = hc && k.status === 'administrasi';
  return card('Administrasi & onboarding role baru', `<div class="list">${kmAdmKand(k).map(kid => { const u = user(kid), a = k.adm?.[kid] || {}, kt = kmSuratOf(k, kid, 'kontrak'), of = kmSuratOf(k, kid, 'offer');
    const kontrak = !kt ? (bisa ? `<button class="btn sm primary" data-act="km-kontrak" data-id="${k.id}" data-u="${kid}">Kirim kontrak baru</button>` : '<span class="faint">Belum dikirim</span>') : kt.resp === 'setuju' ? `<span class="pill teal">Ditandatangani</span> <a class="link" href="#/km-surat/${kt.id}">Lihat</a>` : kt.resp === 'tolak' ? `<span class="pill red">Ditolak</span>${bisa ? ` <button class="btn sm" data-act="km-kontrak" data-id="${k.id}" data-u="${kid}">Kirim ulang</button>` : ''}` : `<span class="pill amber">Menunggu tanda tangan</span> <a class="link" href="#/km-surat/${kt.id}">Lihat</a>`;
    const data = a.dataAt ? `<span class="pill teal">Diperbarui ${fdt(a.dataAt)}</span>` : bisa && kt?.resp === 'setuju' ? `<button class="btn sm primary" data-act="km-terapkan" data-id="${k.id}" data-u="${kid}">Perbarui data karyawan</button>` : '<span class="faint">Setelah kontrak ditandatangani</span>';
    return `<div class="kmadm"><div class="kmadm-h"><b>${esc(u.nama)}</b><span class="muted">${esc(of.isi.jabatan)} · ${esc(of.isi.level)} · ${esc(of.isi.dept)} · efektif ${fd(of.isi.efektif)}</span></div>
      <dl class="d"><dt>Kontrak baru</dt><dd>${kontrak}</dd><dt>Data karyawan</dt><dd>${data}<span class="s">Jabatan, level, divisi, dan atasan diganti sesuai surat${kt?.isi.statusPeg ? `; status ${esc(kt.isi.statusPeg)}` : ''}.</span></dd>
      <dt>Onboarding role baru</dt><dd><div class="kmonb">${KM_ONB.map(x => `<label><input type="checkbox" data-act-change="km-onb" data-id="${k.id}" data-u="${kid}" data-x="${esc(x)}"${a.onb?.[x] ? ' checked' : ''}${bisa ? '' : ' disabled'}> ${esc(x)}</label>`).join('')}</div></dd></dl></div>`; }).join('') || empty('Belum ada kandidat yang menandatangani surat.')}</div>`);
}

/* ---------- form penilai assessment ---------- */
function vKmNilai(id, q) {
  const k = KMK(id), c = KM_KOM.find(x => x.k === q.k), m = me().id;
  if (!k || !c || c.a360) return notFound();
  const a = k.asm?.[c.k];
  if (!a?.aktif || !a.penilai.includes(m)) return noAccess();
  const kunci = k.status !== 'assessment', lama = kmNilaiOf(k, c.k).filter(n => n.uid === m);
  const blok = kid => { const u = user(kid), n = lama.find(x => x.kandidat === kid) || {};
    return `<fieldset class="fs"><div class="fs-t">${esc(u.nama)} <span class="muted">· ${esc(u.jabatan || '')} · ${esc(u.dept)}</span></div><div class="fgrid">
      <div class="f"><label>Nilai (1–10)</label><input type="number" name="s_${kid}" min="1" max="10" step="0.5" inputmode="decimal" value="${n.s ?? ''}"></div>
      ${c.file ? `<div class="f"><label>Hasil psikotes <span class="faint">(opsional)</span>${n.file ? ` <span class="faint">· sekarang: ${esc(n.file.file)}</span>` : ''}</label><input type="file" name="f_${kid}" accept=".pdf,image/*"></div>` : '<div></div>'}
      <div class="f full"><label>Catatan</label><textarea name="c_${kid}" rows="3" placeholder="Kekuatan, area pengembangan, hal yang menonjol…">${esc(n.catatan || '')}</textarea></div></div></fieldset>`; };
  return `<a class="back" href="#/lnd-tugas">${ic('left')} Tugas Saya</a>
  <div class="page-head"><div><div class="eyebrow">${KM_JENIS[k.jenis]} · ${KM_KAT[c.kat]}</div><h1>${c.l}</h1><p class="muted">Posisi tujuan: ${kmJudulTujuan(k)}${a.tanggal ? ` · jadwal ${fd(a.tanggal)}` : ''}. Skala 1 = sangat kurang · 10 = sangat baik.</p></div></div>
  ${kunci ? '<div class="alert info" style="margin-bottom:16px">Assessment sudah ditutup, nilai tidak bisa diubah.</div>' : ''}
  <form class="card" style="max-width:820px" data-form="km-nilai" data-id="${k.id}" data-k="${c.k}" novalidate><fieldset class="card-b form"${kunci ? ' disabled' : ''}>
    ${k.kandidat.map(blok).join('')}
    <div id="formErr"></div><div class="form-foot"><a class="btn" href="#/lnd-tugas">Batal</a><button class="btn primary">${lama.length ? 'Simpan perubahan' : 'Kirim penilaian'}</button></div></fieldset></form>`;
}
/* ---------- form calibration ---------- */
function vKmKal(id) {
  const k = KMK(id), m = me().id;
  if (!k) return notFound();
  if (!(k.kal?.peserta || []).includes(m)) return noAccess();
  const e = kmNilaiOf(k, 'kal').find(x => x.uid === m) || {}, kunci = k.status !== 'kalibrasi';
  return `<a class="back" href="#/karir/${k.id}">${ic('left')} ${k.no}</a>
  <div class="page-head"><div><div class="eyebrow">Calibration meeting${k.kal.tanggal ? ' · ' + fd(k.kal.tanggal) : ''}</div><h1>${KM_JENIS[k.jenis]} ${esc(k.tujuan.jabatan)}</h1><p class="muted">${kmJudulTujuan(k)}. Tulis evaluasi Anda dan pilih kandidat yang direkomendasikan. Keputusan akhir dikunci HC.</p></div></div>
  ${k.jenis === 'promosi' ? card('Rekap nilai assessment', kmSkorTbl(k, true), '', 'skala 1–10') : ''}
  ${kunci ? '<div class="alert info" style="margin-bottom:16px">Keputusan sudah dikunci, evaluasi tidak bisa diubah.</div>' : ''}
  <form class="card" data-form="km-kal" data-id="${k.id}" novalidate><fieldset class="card-b form"${kunci ? ' disabled' : ''}>
    <div class="f"><label>Evaluasi</label><textarea name="teks" rows="5" placeholder="Pertimbangan Anda atas tiap kandidat…">${esc(e.teks || '')}</textarea></div>
    <div class="f"><span class="lb">Kandidat yang Anda pilih</span><div class="kmpil">${k.kandidat.map(kid => `<label><input type="checkbox" name="pilih" value="${kid}"${(e.pilih || []).includes(kid) ? ' checked' : ''}><span><b>${esc(user(kid).nama)}</b>${k.jenis === 'promosi' && kmRekap(k, kid).total != null ? ` <span class="faint">· rata-rata ${f1(kmRekap(k, kid).total)}</span>` : ''}</span></label>`).join('')}</div><span class="hint">Boleh lebih dari satu, atau tidak memilih siapa pun.</span></div>
    <div id="formErr"></div><div class="form-foot"><a class="btn" href="#/karir/${k.id}">Batal</a><button class="btn primary">${e.at ? 'Simpan perubahan' : 'Kirim evaluasi'}</button></div></fieldset></form>`;
}

/* ---------- surat (penawaran / pemberitahuan / kontrak baru) ---------- */
function kmLetter(s) {
  const k = { ...ofrCfg() }, t = S.taTtd || {}, x = s.isi, u = user(s.kandidat), kontrak = s.jenis === 'kontrak', demosi = s.karirJenis === 'demosi';
  const baris = rows => `<table class="olt">${rows.filter(Boolean).map(([a, b]) => `<tr><td>${a}</td><td>:</td><td>${b}</td></tr>`).join('')}</table>`;
  const judul = kontrak ? 'ADENDUM PERJANJIAN KERJA' : demosi ? 'SURAT PEMBERITAHUAN PERUBAHAN JABATAN' : 'SURAT PENAWARAN PROMOSI JABATAN';
  const total = (x.gajiPokok || 0) + (x.tunjJabatan || 0);
  const pembuka = kontrak ? `Sehubungan dengan perubahan jabatan ${esc(u.nama)} yang berlaku sejak ${fdl(x.efektif)}, dengan ini disepakati perubahan perjanjian kerja sebagai berikut:`
    : demosi ? `Berdasarkan hasil evaluasi dan calibration meeting, perusahaan memutuskan perubahan jabatan ${esc(u.nama)} sebagai berikut:`
    : `Selamat! Berdasarkan hasil assessment dan calibration meeting, kami dengan senang hati menawarkan promosi jabatan kepada ${esc(u.nama)} dengan ketentuan sebagai berikut:`;
  return `<div class="letter olet">
    <div class="okop"><img src="${KOP_LOGO}" alt=""><div><b>${esc(k.perusahaan)}</b><span>${esc(k.alamat).replace(/\n/g, '<br>')}</span></div></div>
    <h2>${judul}</h2>
    <p>${esc(k.kota)}, ${fdl(s.tglSurat)}</p>
    <p><b>${esc(u.nama)}</b><br>${esc(x.jabatanLama || '')}${x.deptLama ? ' · ' + esc(x.deptLama) : ''}</p>
    <p>${pembuka}</p>
    ${baris([['Jabatan baru', esc(x.jabatan)], ['Level', esc(x.level)], ['Divisi', esc(x.dept)], x.atasan ? ['Atasan langsung', esc(user(x.atasan).nama)] : null, ['Berlaku mulai', fdl(x.efektif)], kontrak ? ['Status kepegawaian', esc(x.statusPeg)] : null, kontrak && x.kontrakAkhir ? ['Masa kontrak', `${fdl(x.kontrakMulai || x.efektif)} – ${fdl(x.kontrakAkhir)}`] : null])}
    ${total ? `<p class="osub">Kompensasi</p>${baris([['Gaji Pokok', rpT(x.gajiPokok)], x.tunjJabatan ? ['Tunjangan Jabatan', rpT(x.tunjJabatan)] : null, x.tunjJabatan ? ['<b>Total Gaji (Gross)</b>', `<b>${rpT(total)}</b>`] : null])}` : ''}
    ${x.catatan ? `<p style="white-space:pre-line">${esc(x.catatan)}</p>` : ''}
    <p>${kontrak ? 'Ketentuan lain dalam perjanjian kerja sebelumnya tetap berlaku sepanjang tidak diubah oleh adendum ini.' : demosi ? 'Mohon tanda tangani surat ini sebagai tanda Anda telah menerima pemberitahuan ini.' : 'Apabila Anda menerima penawaran ini, mohon tanda tangani surat ini. Kontrak kerja baru akan dikirim setelahnya.'} Pertanyaan dapat disampaikan ke HCGA melalui ${esc(k.email)} atau WhatsApp ${esc(k.wa)}.</p>
    <div class="ottd"><div><span>${kontrak ? 'Karyawan,' : 'Menyetujui,'}</span><div class="osig">${s.ttd ? `<img class="ottk" src="${s.ttd}" alt="Tanda tangan ${esc(u.nama)}">` : ''}</div><b>${esc(u.nama)}</b><span>${esc(x.jabatan)}</span></div>
      <div><span>Hormat kami,</span><div class="osig">${t.stempel ? `<img class="ostp" src="${t.stempel}" alt="">` : ''}${t.ttd ? `<img class="ottk" src="${t.ttd}" alt="Tanda tangan ${esc(k.ttdNama)}">` : ''}</div><b>${esc(k.ttdNama)}</b><span>${esc(k.ttdJabatan)}</span></div></div>
  </div>`;
}
function vKmSurat(id) {
  const s = KMS(id), m = me().id;
  if (!s) return notFound();
  if (!isHCGA() && s.kandidat !== m) return noAccess();
  const saya = s.kandidat === m, nama = s.jenis === 'kontrak' ? 'Kontrak kerja baru' : s.karirJenis === 'demosi' ? 'Surat pemberitahuan perubahan jabatan' : 'Surat penawaran promosi';
  const st = s.resp === 'setuju' ? `<div class="alert info">Ditandatangani ${fdt(s.respAt)}.</div>` : s.resp === 'tolak' ? `<div class="alert">Ditolak ${fdt(s.respAt)}${s.alasanTolak ? `: "${esc(s.alasanTolak)}"` : ''}.</div>` : '';
  const aksi = saya && s.resp === 'menunggu' ? `<form class="card" data-form="km-ttd" data-id="${s.id}" style="margin-top:16px"><div class="card-b form">${sigPad()}<div id="formErr"></div><div class="form-foot">${s.jenis === 'offer' && s.karirJenis === 'promosi' ? `<button type="button" class="btn danger" data-act="km-surat-tolak" data-id="${s.id}">Tolak</button>` : ''}<button class="btn primary">${s.jenis === 'offer' && s.karirJenis === 'promosi' ? 'Terima & tanda tangani' : 'Tanda tangani'}</button></div></div></form>` : '';
  return `<a class="back" href="${saya ? '#/lnd-tugas' : '#/karir/' + s.karirId}">${ic('left')} ${saya ? 'Tugas Saya' : 'Career Movement'}</a>
  <div class="page-head"><div><h1>${nama}</h1><p class="muted">${esc(user(s.kandidat).nama)} · ${esc(s.isi.jabatan)}${s.ver > 1 ? ` · versi ${s.ver}` : ''}</p></div></div>
  ${st}<div class="kmsurat">${kmLetter(s)}</div>${aksi}`;
}

/* ---------- KPI (belum dibahas) ---------- */
function vKpi() {
  return `<div class="page-head"><div><div class="eyebrow">Performance Management</div><h1>KPI</h1><p class="muted">Penetapan target, realisasi, dan penilaian kinerja karyawan.</p></div></div>
  ${card('KPI', `<div class="empty">Modul KPI sedang disiapkan bersama tim HC. Untuk sementara, gunakan Career Movement untuk promosi dan demosi.</div>`)}`;
}

/* ---------- aksi ---------- */
const kmUserRows = (ids, name) => `<div data-km-rows>${(ids.length ? ids : ['']).map(id => `<div class="a3row">${upick(name, id, '')}<button type="button" class="ibtn" data-act="a3-del" aria-label="Hapus">${ic('x')}</button></div>`).join('')}</div><div style="margin-top:8px"><button type="button" class="btn sm" data-act="km-row-add" data-n="${name}">${ic('plus')} Tambah</button></div>`;
function kmSimpanNilai(k, kom, kid, x) {
  const id = `kn-${k.id}-${kom}-${kid || 'x'}-${me().id}`;
  let n = S.karirNilai.find(y => y.id === id);
  if (!n) { n = { id, karirId: k.id, kom, kandidat: kid || null, uid: me().id }; S.karirNilai.push(n); }
  Object.assign(n, x, { at: Date.now() });
}
const KARIR_ACT = {
  'km-kand-add': () => $('#kmKand').insertAdjacentHTML('beforeend', kmKandRow('')),
  'km-row-add': (d, el) => el.closest('.f').querySelector('[data-km-rows]').insertAdjacentHTML('beforeend', `<div class="a3row">${upick(d.n, '', '')}<button type="button" class="ibtn" data-act="a3-del" aria-label="Hapus">${ic('x')}</button></div>`),
  'km-setuju': d => { const k = KMK(d.id);
    modal('Setujui pengajuan?', k.jenis === 'promosi' ? `<p style="margin:0 0 10px">Komponen pilihan pengaju langsung aktif dengan penilai awal: pengaju dan Anda. Atur penilai dan jadwal tiap komponen setelah ini.</p><div class="kmkls">${kmKomList(kmPilihan(k))}</div>` : '<p style="margin:0">Demosi langsung ke calibration meeting dengan peserta awal: pengaju dan Anda.</p>', 'Setujui', () => {
      const pj = k.userId, hc = me().id;
      if (k.jenis === 'promosi') {
        const pil = kmPilihan(k);
        k.asm = Object.fromEntries(KM_KOM.map(c => [c.k, { aktif: pil.includes(c.k), tanggal: '', penilai: c.a360 ? [] : c.k === 'psiko' || c.k === 'tes' ? [hc] : [...new Set([pj, hc])], hasil: {} }]));
        k.status = 'assessment';
      } else { k.kal = { peserta: [...new Set([pj, hc])], tanggal: '', terpilih: [] }; k.status = 'kalibrasi'; }
      k.akses = kmAkses(k); addLog(k, 'Menyetujui pengajuan');
      notify(k.userId, `${KM_JENIS[k.jenis]} ${k.tujuan.jabatan} disetujui HC, lanjut ke ${k.jenis === 'promosi' ? 'assessment' : 'calibration meeting'}`, `#/karir/${k.id}`);
      k.akses.filter(id => id !== me().id && id !== k.userId).forEach(id => notify(id, `Anda ditunjuk sebagai ${k.status === 'assessment' ? 'penilai' : 'peserta calibration'} ${KM_JENIS[k.jenis].toLowerCase()} ${k.tujuan.jabatan}`, '#/lnd-tugas'));
      rerender(); toast('Disetujui'); }); },
  'km-tolak': d => { const k = KMK(d.id);
    modal('Tolak pengajuan?', noteField('Alasan', true), 'Tolak', fd => { const n = fd.get('note').trim(); if (!n) { toast('Alasan wajib diisi'); return false; }
      k.status = 'ditolak'; k.alasanTolak = n; addLog(k, 'Menolak', n); notify(k.userId, `${KM_JENIS[k.jenis]} ${k.tujuan.jabatan} ditolak HC: ${n}`, `#/karir/${k.id}`); rerender(); toast('Ditolak'); }, true); },
  'km-asm': d => { const k = KMK(d.id), c = KM_KOM.find(x => x.k === d.k), a = k.asm[c.k];
    modal(`${c.l} · ${KM_KAT[c.kat]}`, `<label class="kmchk"><input type="checkbox" name="aktif"${a.aktif ? ' checked' : ''}> Pakai komponen ini</label>
      <div class="f"><label>Jadwal <span class="faint">(opsional)</span></label><input type="date" name="tanggal" value="${a.tanggal || ''}"></div>
      <div class="f"><span class="lb">Penilai</span>${kmUserRows(a.penilai, 'pn')}<span class="hint">${c.file ? 'Biasanya tim HC: memasukkan skor dan mengunggah hasil psikotes.' : 'Penilai mendapat tugas di Tugas Saya untuk menilai semua kandidat.'}</span></div>`, 'Simpan', fd => {
      const pn = [...new Set(fd.getAll('pn').filter(Boolean))], aktif = fd.get('aktif') === 'on';
      if (aktif && !pn.length) { toast('Pilih minimal satu penilai'); return false; }
      if (!aktif && !KM_KOM.some(x => x.k !== c.k && x.kat === c.kat && k.asm[x.k]?.aktif)) { toast(`${KM_KAT[c.kat]} minimal harus punya satu komponen`); return false; }
      if (pn.some(id => k.kandidat.includes(id))) { toast('Kandidat tidak bisa menjadi penilai'); return false; }
      const baru = pn.filter(id => !a.penilai.includes(id));
      Object.assign(a, { aktif, tanggal: fd.get('tanggal') || '', penilai: pn }); k.akses = kmAkses(k);
      addLog(k, `Mengatur ${c.l}`, aktif ? pn.map(id => user(id).nama).join(', ') : 'tidak dipakai');
      if (aktif) baru.filter(id => id !== me().id).forEach(id => notify(id, `Tugas baru: ${c.l} untuk ${KM_JENIS[k.jenis].toLowerCase()} ${k.tujuan.jabatan}`, `#/km-nilai/${k.id}?k=${c.k}`));
      rerender(); toast('Disimpan'); }); },
  'km-360': d => { const k = KMK(d.id), h = k.asm.a360.hasil = k.asm.a360.hasil || {}; let n = 0;
    k.kandidat.forEach(kid => { const s = a360Of(kid), r = s && a360Hasil(s); if (r && r.avg != null) { h[kid] = Math.round(r.avg * 10) / 10; n++; } });
    addLog(k, 'Mengambil nilai Asesmen 360°', `${n} kandidat`); rerender(); toast(n ? `Nilai 360° ${n} kandidat diambil` : 'Belum ada hasil 360° untuk kandidat'); },
  'km-ke-kal': d => { const k = KMK(d.id), bl = kmKom(k).filter(c => k.kandidat.some(kid => kmSkor(k, c.k, kid) == null));
    const def = [...new Set([...kmKom(k).flatMap(c => k.asm[c.k].penilai), k.userId, me().id])];
    modal('Lanjut ke calibration meeting?', `${bl.length ? `<div class="alert" style="margin:0">Nilai belum lengkap di: ${bl.map(c => c.l).join(', ')}. Penilai tidak bisa mengisi lagi setelah ini.</div>` : ''}
      <div class="f"><label>Tanggal meeting <span class="faint">(opsional)</span></label><input type="date" name="tanggal" min="${TODAY}"></div>
      <div class="f"><span class="lb">Peserta (para penilai)</span>${kmUserRows(def, 'ps')}<span class="hint">Setiap peserta menulis evaluasi dan memilih kandidat.</span></div>`, 'Lanjut', fd => {
      const ps = [...new Set(fd.getAll('ps').filter(Boolean))]; if (!ps.length) { toast('Pilih minimal satu peserta'); return false; }
      k.kal = { peserta: ps, tanggal: fd.get('tanggal') || '', terpilih: [] }; k.status = 'kalibrasi'; k.akses = kmAkses(k);
      addLog(k, 'Menutup assessment, lanjut ke calibration meeting');
      ps.filter(id => id !== me().id).forEach(id => notify(id, `Calibration meeting ${KM_JENIS[k.jenis].toLowerCase()} ${k.tujuan.jabatan}: tulis evaluasi Anda`, `#/km-kal/${k.id}`));
      rerender(); toast('Lanjut ke calibration'); }); },
  'km-peserta': d => { const k = KMK(d.id);
    modal('Peserta calibration meeting', `<div class="f"><label>Tanggal meeting</label><input type="date" name="tanggal" value="${k.kal.tanggal || ''}"></div><div class="f"><span class="lb">Peserta</span>${kmUserRows(k.kal.peserta, 'ps')}</div>`, 'Simpan', fd => {
      const ps = [...new Set(fd.getAll('ps').filter(Boolean))]; if (!ps.length) { toast('Pilih minimal satu peserta'); return false; }
      ps.filter(id => !k.kal.peserta.includes(id) && id !== me().id).forEach(id => notify(id, `Calibration meeting ${KM_JENIS[k.jenis].toLowerCase()} ${k.tujuan.jabatan}: tulis evaluasi Anda`, `#/km-kal/${k.id}`));
      k.kal.peserta = ps; k.kal.tanggal = fd.get('tanggal') || ''; k.akses = kmAkses(k); addLog(k, 'Mengatur peserta calibration'); rerender(); toast('Disimpan'); }); },
  'km-kunci': d => { const k = KMK(d.id), ev = kmNilaiOf(k, 'kal'), suara = kid => ev.filter(e => (e.pilih || []).includes(kid)).length;
    modal('Kunci keputusan calibration', `<p class="muted" style="margin:0">${ev.length} dari ${k.kal.peserta.length} peserta sudah mengisi evaluasi.</p><div class="f"><span class="lb">Kandidat terpilih</span><div class="kmpil">${k.kandidat.map(kid => `<label><input type="checkbox" name="pilih" value="${kid}"${suara(kid) ? ' checked' : ''}><span><b>${esc(user(kid).nama)}</b> <span class="faint">· ${suara(kid)} suara</span></span></label>`).join('')}</div></div>${noteField('Catatan keputusan')}`, 'Kunci', fd => {
      const T = fd.getAll('pilih');
      k.kal.terpilih = T; k.kal.catatan = fd.get('note').trim(); k.kal.at = Date.now(); k.status = T.length ? 'offering' : 'selesai';
      addLog(k, 'Mengunci keputusan calibration', T.length ? T.map(id => user(id).nama).join(', ') : 'tidak ada kandidat terpilih');
      notify(k.userId, `Hasil calibration ${KM_JENIS[k.jenis].toLowerCase()} ${k.tujuan.jabatan}: ${T.length ? T.map(id => user(id).nama).join(', ') : 'tidak ada kandidat terpilih'}`, `#/karir/${k.id}`);
      rerender(); toast('Keputusan dikunci'); }); },
  'km-surat': d => { const k = KMK(d.id), u = user(d.u), lama = kmSuratOf(k, d.u, 'offer'), v = lama?.isi || { jabatan: k.tujuan.jabatan, level: k.tujuan.level, dept: k.tujuan.dept, atasan: k.jenis === 'promosi' ? k.userId : u.atasan, efektif: addDays(TODAY, 14) };
    modal(`${k.jenis === 'promosi' ? 'Surat penawaran promosi' : 'Surat pemberitahuan'} · ${esc(u.nama)}`, `<div class="fgrid"><div class="f full"><label>Jabatan baru</label><input type="text" name="jabatan" value="${esc(v.jabatan)}"></div>
      <div class="f"><label>Level</label><select name="level">${opts(LEVELS, v.level)}</select></div><div class="f"><label>Divisi</label><select name="dept">${opts(divisiList(), v.dept)}</select></div>
      <div class="f"><label>Atasan langsung</label>${upick('atasan', v.atasan, d.u)}</div><div class="f"><label>Berlaku mulai</label><input type="date" name="efektif" value="${v.efektif}"></div>
      <div class="f"><label>Gaji pokok <span class="faint">(opsional)</span></label><input type="number" name="gajiPokok" min="0" step="50000" value="${v.gajiPokok || ''}"></div><div class="f"><label>Tunjangan jabatan <span class="faint">(opsional)</span></label><input type="number" name="tunjJabatan" min="0" step="50000" value="${v.tunjJabatan || ''}"></div>
      <div class="f full"><label>Catatan di surat <span class="faint">(opsional)</span></label><textarea name="catatan" rows="3">${esc(v.catatan || '')}</textarea></div></div>`, 'Kirim ke karyawan', fd => {
      const x = { jabatan: fd.get('jabatan').trim(), level: fd.get('level'), dept: fd.get('dept'), atasan: fd.get('atasan') || null, efektif: fd.get('efektif'), gajiPokok: +fd.get('gajiPokok') || 0, tunjJabatan: +fd.get('tunjJabatan') || 0, catatan: fd.get('catatan').trim(), jabatanLama: u.jabatan || '', deptLama: u.dept || '' };
      if (!x.jabatan || !x.efektif) { toast('Isi jabatan dan tanggal berlaku'); return false; }
      const s = { id: 'ks' + uid(), karirId: k.id, karirJenis: k.jenis, karirNo: k.no, kandidat: d.u, jenis: 'offer', ver: (lama?.ver || 0) + 1, isi: x, tglSurat: TODAY, resp: 'menunggu', sentAt: Date.now(), by: me().id };
      S.karirSurat.push(s); addLog(k, `Mengirim surat ke ${u.nama}`, x.jabatan);
      notify(d.u, k.jenis === 'promosi' ? `Selamat! Ada surat penawaran promosi untuk Anda sebagai ${x.jabatan}` : 'Ada surat pemberitahuan perubahan jabatan untuk Anda', `#/km-surat/${s.id}`);
      rerender(); toast('Surat terkirim'); }); },
  'km-surat-tolak': d => { const s = KMS(d.id);
    modal('Tolak penawaran?', noteField('Alasan', true), 'Tolak', fd => { const n = fd.get('note').trim(); if (!n) { toast('Alasan wajib diisi'); return false; }
      Object.assign(s, { resp: 'tolak', alasanTolak: n, respAt: Date.now() }); notifyHCGA(`${user(s.kandidat).nama} menolak penawaran ${s.isi.jabatan}`, `#/karir/${s.karirId}`); save(); go('#/lnd-tugas'); toast('Tanggapan terkirim'); }, true); },
  'km-ke-adm': d => { const k = KMK(d.id); k.status = 'administrasi'; addLog(k, 'Lanjut ke administrasi'); rerender(); toast('Lanjut ke administrasi'); },
  'km-kontrak': d => { const k = KMK(d.id), of = kmSuratOf(k, d.u, 'offer'), lama = kmSuratOf(k, d.u, 'kontrak'), kt = KT(user(d.u));
    modal(`Kontrak baru · ${esc(user(d.u).nama)}`, `<div class="fgrid"><div class="f"><label>Status kepegawaian</label><select name="statusPeg">${opts(['PKWTT', 'PKWT'], lama?.isi.statusPeg || (kt.statusKontrak === 'PKWT' ? 'PKWT' : 'PKWTT'))}</select></div><div></div>
      <div class="f"><label>Mulai</label><input type="date" name="mulai" value="${lama?.isi.kontrakMulai || of.isi.efektif}"></div><div class="f"><label>Berakhir <span class="faint">(khusus PKWT)</span></label><input type="date" name="akhir" value="${lama?.isi.kontrakAkhir || ''}"></div>
      <div class="f full"><label>Catatan <span class="faint">(opsional)</span></label><textarea name="catatan" rows="3">${esc(lama?.isi.catatan || '')}</textarea></div></div>`, 'Kirim ke karyawan', fd => {
      const sp = fd.get('statusPeg'), akhir = fd.get('akhir');
      if (sp === 'PKWT' && !akhir) { toast('Isi tanggal berakhir kontrak PKWT'); return false; }
      const s = { id: 'ks' + uid(), karirId: k.id, karirJenis: k.jenis, karirNo: k.no, kandidat: d.u, jenis: 'kontrak', ver: (lama?.ver || 0) + 1, isi: { ...of.isi, catatan: fd.get('catatan').trim(), statusPeg: sp, kontrakMulai: fd.get('mulai') || of.isi.efektif, kontrakAkhir: sp === 'PKWT' ? akhir : '' }, tglSurat: TODAY, resp: 'menunggu', sentAt: Date.now(), by: me().id };
      S.karirSurat.push(s); addLog(k, `Mengirim kontrak baru ke ${user(d.u).nama}`, sp); notify(d.u, 'Kontrak kerja baru menunggu tanda tangan Anda', `#/km-surat/${s.id}`); rerender(); toast('Kontrak terkirim'); }); },
  'km-terapkan': d => { const k = KMK(d.id), u = user(d.u), kt = kmSuratOf(k, d.u, 'kontrak'), x = kt.isi;
    modal('Perbarui data karyawan?', `<p style="margin:0">Data <b>${esc(u.nama)}</b> diganti:</p><dl class="d" style="margin-top:8px"><dt>Jabatan</dt><dd>${esc(u.jabatan || '–')} → <b>${esc(x.jabatan)}</b></dd><dt>Level</dt><dd>${esc(u.level || '–')} → <b>${esc(x.level)}</b></dd><dt>Divisi</dt><dd>${esc(u.dept || '–')} → <b>${esc(x.dept)}</b></dd><dt>Atasan</dt><dd>${esc(user(u.atasan)?.nama || '–')} → <b>${esc(user(x.atasan)?.nama || '–')}</b></dd><dt>Kontrak</dt><dd><b>${esc(x.statusPeg)}</b> mulai ${fd(x.kontrakMulai)}${x.kontrakAkhir ? ' s.d. ' + fd(x.kontrakAkhir) : ''}</dd></dl>`, 'Perbarui', () => {
      Object.assign(u, { jabatan: x.jabatan, level: x.level, dept: x.dept, atasan: x.atasan || null });
      const r = krEnsure(u); Object.assign(r, { statusKontrak: x.statusPeg, kontrakMulai: x.kontrakMulai, kontrakAkhir: x.kontrakAkhir || null }); addLog(r, `${KM_JENIS[k.jenis]} ke ${x.jabatan}`, k.no);
      ((k.adm = k.adm || {})[d.u] = k.adm[d.u] || {}).dataAt = Date.now(); addLog(k, `Memperbarui data karyawan ${u.nama}`, `${x.jabatan} · ${x.level}`);
      notify(d.u, `Data jabatan Anda sudah diperbarui: ${x.jabatan}`, '#/beranda'); rerender(); toast('Data karyawan diperbarui'); }); },
  'km-selesai': d => { const k = KMK(d.id); k.status = 'selesai'; addLog(k, 'Menyelesaikan proses'); notify(k.userId, `${KM_JENIS[k.jenis]} ${k.tujuan.jabatan} selesai diproses`, `#/karir/${k.id}`); rerender(); toast('Selesai'); }
};
const KARIR_CHANGE = {
  'km-onb': (d, el) => { const k = KMK(d.id), a = ((k.adm = k.adm || {})[d.u] = k.adm[d.u] || {}); a.onb = a.onb || {};
    if (el.checked) a.onb[d.x] = Date.now(); else delete a.onb[d.x]; save(); rerender(); }
};
const KARIR_FORMS = {
  karir: (fd, f) => {
    const kand = [...new Set(fd.getAll('kandidat').filter(Boolean))], x = { jenis: fd.get('jenis'), tujuan: { jabatan: fd.get('jabatan').trim(), level: fd.get('level'), dept: fd.get('dept') }, alasan: fd.get('alasan').trim(), kandidat: kand };
    if (x.jenis === 'promosi') x.komponen = fd.getAll('komponen');
    const err = [];
    if (!x.tujuan.jabatan) err.push('Isi posisi tujuan.');
    if (!x.alasan) err.push('Alasan wajib diisi.');
    if (!kand.length) err.push('Pilih minimal satu kandidat.');
    if (x.jenis === 'promosi' && kmKurangKat(x.komponen).length) err.push(`Pilih minimal satu komponen assessment untuk ${kmKurangKat(x.komponen).map(k => KM_KAT[k].toLowerCase()).join(', ')}.`);
    if (err.length) { $('#formErr').innerHTML = `<div class="alert">${err.join('<br>')}</div>`; return; }
    x.lampiran = [...JSON.parse(fd.get('lampiranLama') || '[]'), ...[...f.elements.lampiran.files].map(y => fileRef(y))];
    if (f.dataset.edit) { ajuSimpan('karir', f.dataset.edit, { ...x, akses: KMK(f.dataset.edit)?.akses || [] }, 'menunggu_hc', null, `pengajuan ${KM_JENIS[x.jenis].toLowerCase()} ${x.tujuan.jabatan}`); return; }
    S.seq.CM = Math.max(S.seq.CM || 0, ...S.karir.map(y => +String(y.no).split('/')[3] || 0));   // prototype: lanjut dari nomor data contoh
    const k = { id: 'km' + uid(), no: nextNo('CM'), userId: me().id, tglAju: TODAY, status: 'menunggu_hc', akses: [], log: [], ...x };
    addLog(k, 'Mengajukan'); S.karir.push(k);
    notifyHCGA(`${me().nama} mengajukan ${KM_JENIS[x.jenis].toLowerCase()} ${x.tujuan.jabatan} (${kand.length} kandidat)`, `#/karir/${k.id}`);
    save(); go(`#/karir/${k.id}`); toast('Pengajuan terkirim ke HC');
  },
  'km-nilai': (fd, f) => {
    const k = KMK(f.dataset.id), kom = f.dataset.k, err = [];
    const v = k.kandidat.map(kid => ({ kid, s: fd.get('s_' + kid), c: (fd.get('c_' + kid) || '').trim(), file: f.elements['f_' + kid]?.files[0] }));
    v.forEach(x => { const n = +x.s; if (x.s === '' || !(n >= 1 && n <= 10)) err.push(`Nilai ${user(x.kid).nama} harus 1–10.`); });
    if (err.length) { $('#formErr').innerHTML = `<div class="alert">${err.join('<br>')}</div>`; return; }
    const ub = kmNilaiOf(k, kom).some(n => n.uid === me().id);
    v.forEach(x => kmSimpanNilai(k, kom, x.kid, { s: +x.s, catatan: x.c, ...(x.file ? { file: fileRef(x.file) } : {}) }));
    if (!ub) addLog(k, `Mengisi ${KM_KOM.find(c => c.k === kom).l}`);
    save(); go('#/lnd-tugas'); toast(ub ? 'Perubahan disimpan' : 'Penilaian terkirim');
  },
  'km-kal': (fd, f) => {
    const k = KMK(f.dataset.id), teks = fd.get('teks').trim();
    if (!teks) { $('#formErr').innerHTML = '<div class="alert">Tulis evaluasi Anda.</div>'; return; }
    const ub = kmNilaiOf(k, 'kal').some(n => n.uid === me().id);
    kmSimpanNilai(k, 'kal', null, { teks, pilih: fd.getAll('pilih') });
    if (!ub) { addLog(k, 'Mengisi evaluasi calibration'); notifyHCGA(`${me().nama} mengisi evaluasi calibration ${k.tujuan.jabatan}`, `#/karir/${k.id}`); }
    save(); go(`#/karir/${k.id}`); toast(ub ? 'Perubahan disimpan' : 'Evaluasi terkirim');
  },
  'km-ttd': (fd, f) => {
    const s = KMS(f.dataset.id), ttd = sigAmbil(f);
    if (!ttd) { $('#formErr').innerHTML = '<div class="alert">Gambar tanda tangan Anda dulu.</div>'; return; }
    Object.assign(s, { resp: 'setuju', ttd, respAt: Date.now() });
    notifyHCGA(`${me().nama} menandatangani ${s.jenis === 'kontrak' ? 'kontrak baru' : 'surat'} ${s.isi.jabatan}`, `#/karir/${s.karirId}`);
    save(); go(`#/km-surat/${s.id}`); toast('Terima kasih, sudah ditandatangani');
  }
};

/* data contoh prototype: satu promosi sedang assessment (Dimas), satu menunggu HC (Maya) */
function karirSeed(now, D) {
  const iso = n => { const d = new Date(now + n * D); return d.toISOString().slice(0, 10); };
  const L = (by, act, ago, note) => ({ t: now - ago, by, act, note: note || '' });
  const karir = [
    { id: 'km1', no: 'CM/2026/12/001', jenis: 'promosi', userId: 'u2', tglAju: iso(-9), status: 'assessment', tujuan: { jabatan: 'Content Lead', level: 'Koordinator', dept: 'Branding' },
      alasan: 'Tim konten bertambah jadi 6 orang dan butuh lead yang mengkoordinasi kalender konten harian. Dari talent mapping Q4, tiga orang ini paling siap.', kandidat: ['u1', 'u12', 'u16'], lampiran: [], komponen: ['panel', 'tes', 'psiko', 'a360', 'sharing', 'buku'],
      asm: { panel: { aktif: true, tanggal: iso(-3), penilai: ['u2', 'u3'], hasil: {} }, tes: { aktif: true, tanggal: iso(-4), penilai: ['u3'], hasil: {} }, psiko: { aktif: true, tanggal: iso(-5), penilai: ['u3'], hasil: {} },
        a360: { aktif: true, tanggal: '', penilai: [], hasil: { u12: 7.4 } }, sharing: { aktif: true, tanggal: iso(2), penilai: ['u2', 'u6'], hasil: {} }, micro: { aktif: false, tanggal: '', penilai: [], hasil: {} }, buku: { aktif: true, tanggal: iso(4), penilai: ['u6'], hasil: {} } },
      akses: ['u2', 'u3', 'u6'], log: [L('u2', 'Mengajukan', 9 * D), L('u3', 'Menyetujui pengajuan', 8 * D), L('u3', 'Mengisi Psikotes', 5 * D), L('u3', 'Mengisi Promotion test', 4 * D), L('u2', 'Mengisi Interview panel', 3 * D)] },
    { id: 'km2', no: 'CM/2026/12/002', jenis: 'promosi', userId: 'u8', tglAju: iso(-1), status: 'menunggu_hc', tujuan: { jabatan: 'Social Media Lead', level: 'Supervisor', dept: 'Marketing & Sales' },
      alasan: 'Nadia sudah dua kuartal memimpin campaign besar dan konsisten melampaui target engagement.', kandidat: ['u7'], lampiran: [], komponen: ['panel', 'psiko', 'a360', 'micro'], akses: [], log: [L('u8', 'Mengajukan', 1 * D)] }];
  const N = (kom, kid, by, s, c, ago) => ({ id: `kn-km1-${kom}-${kid}-${by}`, karirId: 'km1', kom, kandidat: kid, uid: by, s, catatan: c, at: now - ago });
  const karirNilai = [
    N('psiko', 'u1', 'u3', 7.5, 'Stabil, teliti, cocok untuk koordinasi.', 5 * D), N('psiko', 'u12', 'u3', 8, 'Inisiatif tinggi, perlu dilatih delegasi.', 5 * D), N('psiko', 'u16', 'u3', 6.5, 'Cenderung bekerja sendiri.', 5 * D),
    N('tes', 'u1', 'u3', 8, 'Penyusunan kalender konten rapi.', 4 * D), N('tes', 'u12', 'u3', 7, 'Ide kuat, timeline kurang realistis.', 4 * D), N('tes', 'u16', 'u3', 6, 'Fokus di visual, brief kurang lengkap.', 4 * D),
    N('panel', 'u1', 'u2', 8, 'Paham alur kerja tim.', 3 * D), N('panel', 'u12', 'u2', 8.5, 'Paling siap memimpin diskusi.', 3 * D), N('panel', 'u16', 'u2', 6.5, 'Masih perlu pengalaman koordinasi.', 3 * D)];
  return { karir, karirNilai, karirSurat: [] };
}
