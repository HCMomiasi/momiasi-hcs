/* ===== PENGAJUAN KONSUMSI (mendadak, di luar meeting) =====
   Alur: karyawan ajukan → HCGA setujui & pesan (dipesan) → HCGA antar (selesai). Bisa ditolak / dibatalkan pemohon. */
const KS_JENIS = { snack: 'Snack & minum', makan: 'Makan siang', malam: 'Makan malam / lembur', lain: 'Lainnya' };
const KS_STEPS = ['Diajukan', 'HCGA', 'Dipesan', 'Diantar'];
const KS_IDX = { menunggu_hcga: 1, dipesan: 2, selesai: 4 };
const KS_DONE = ['selesai', 'ditolak', 'dibatalkan'];
const ksItems = k => (k.items || []).map(x => x.j === 'lain' && k.lainKet ? `${esc(k.lainKet)}${x.porsi > 1 ? ' × ' + x.porsi : ''}` : `${KS_JENIS[x.j]} · ${x.porsi} porsi`);
const ksPorsi = k => (k.items || []).reduce((a, x) => a + (+x.porsi || 0), 0);
const ksKal = k => ({ jenis: 'kons', id: k.id, no: k.no, tgl: k.tanggal, jam: k.jam, srcTgl: k.tanggal, srcJam: k.jam, judul: `Siapkan konsumsi · ${user(k.userId).nama.split(' ')[0]}${LOKASI[k.lok] ? ' (' + LOKASI[k.lok] + ')' : ''}`, catatan: `${(k.items || []).map(x => x.j === 'lain' && k.lainKet ? k.lainKet : `${KS_JENIS[x.j]} · ${x.porsi} porsi`).join(' + ')}${k.alasan ? ' · ' + k.alasan : ''}` });
const ksWaktu = k => `${relDay(k.tanggal)} · ${jam(k.jam)}`;

function konsSeed(d, now, L, mo) {
  const H = 36e5, D = 864e5;
  const k = (id, no, userId, tanggal, j, lok, items, alasan, status, extra) => Object.assign({ id, no: `KS/${mo}/${no}`, userId, tanggal, jam: j, lok, items, lainKet: '', alasan, catatan: '', status, log: [] }, extra || {});
  return [
    k('k1', '007', 'u6', d(0), '18:30', 'ho', [{ j: 'malam', porsi: 6 }], 'Lembur shooting series Desember sampai malam, tim produksi 6 orang.', 'menunggu_hcga', { catatan: '1 tidak makan pedas', log: [L('u6', 'Mengajukan', 1 * H)] }),
    k('k2', '006', 'u11', d(0), '15:00', 'kopo', [{ j: 'snack', porsi: 4 }], 'Tamu dari brand partner datang mendadak ke gudang Kopo.', 'dipesan', { log: [L('u11', 'Mengajukan', 3 * H), L('u3', 'Menyetujui & memesan', 2 * H, 'GrabFood · Kopi & roti')], pesan: { vendor: 'GrabFood · Kopi & roti', at: now - 2 * H } }),
    k('k3', '005', 'u1', d(-2), '12:00', 'ho', [{ j: 'makan', porsi: 3 }, { j: 'lain', porsi: 1 }], 'Closing artikel sponsor, tim tidak sempat keluar makan siang.', 'selesai', { lainKet: 'Air galon 1', log: [L('u1', 'Mengajukan', 2 * D + 3 * H), L('u3', 'Menyetujui & memesan', 2 * D + 2 * H), L('u3', 'Mengantar konsumsi', 2 * D, 'Biaya Rp 186.000')], pesan: { vendor: 'Warung Padang Sederhana', at: now - 2 * D - 2 * H }, antar: { total: 186000, at: now - 2 * D } }),
    k('k4', '004', 'u7', d(-5), '19:00', 'ho', [{ j: 'malam', porsi: 2 }], 'Live streaming flash sale.', 'ditolak', { log: [L('u7', 'Mengajukan', 5 * D + 6 * H), L('u3', 'Menolak', 5 * D + 5 * H, 'Sudah termasuk budget event marketing, ajukan lewat budget tim.')] })
  ];
}

function konsRow(k, who) {
  return row({ href: `#/konsumsi/${k.id}`, tag: 'Konsumsi', title: ksItems(k).join(' + '), sub: `${who ? esc(user(k.userId).nama) + ' · ' : ''}${ksWaktu(k)} · ${LOKASI[k.lok] || '-'} · ${k.no}`, right: pill(k.status) });
}
function konsTable(list, who, aksi) {
  if (!list.length) return empty('Belum ada pengajuan konsumsi.');
  return `<div class="tw"><table class="t"><thead><tr><th>Dibutuhkan</th>${who ? '<th>Pemohon</th>' : ''}<th>Konsumsi</th><th class="hide-sm">Alasan</th><th>${aksi ? '' : 'Status'}</th></tr></thead><tbody>${list.map(k =>
    `<tr class="click" data-href="#/konsumsi/${k.id}"><td class="num">${relDay(k.tanggal)}<span class="s">${jam(k.jam)} · ${LOKASI[k.lok] || '-'}</span></td>${who ? `<td>${userCell(k.userId)}</td>` : ''}<td>${ksItems(k).join('<br>')}<span class="s num">${k.no}</span></td><td class="hide-sm ks-al">${esc(k.alasan)}</td><td${aksi ? ' class="r"' : ''}>${aksi && k.status === 'menunggu_hcga' ? `<div class="btns" style="justify-content:flex-end;flex-wrap:nowrap"><button class="btn sm danger" data-act="ks-tolak" data-id="${k.id}">Tolak</button><button class="btn sm primary" data-act="ks-ok" data-id="${k.id}">Setujui</button></div>` : aksi && k.status === 'dipesan' ? `<button class="btn sm" data-act="ks-antar" data-id="${k.id}">Sudah diantar</button>` : pill(k.status)}</td></tr>`).join('')}</tbody></table></div>`;
}

function vKonsList(q) {
  const all = (isHCGA() ? S.kons : S.kons.filter(k => k.userId === me().id)).slice().sort((a, b) => (b.tanggal + b.jam).localeCompare(a.tanggal + a.jam));
  const f = q.f || 'aktif';
  const g = { aktif: all.filter(k => !KS_DONE.includes(k.status)).sort((a, b) => (a.tanggal + a.jam).localeCompare(b.tanggal + b.jam)), selesai: all.filter(k => KS_DONE.includes(k.status)), semua: all };
  return `<div class="page-head"><div><h1>Pengajuan Konsumsi</h1><p class="muted">${isHCGA() ? 'Permintaan konsumsi mendadak di luar meeting. Setujui, pesankan, lalu tandai sudah diantar.' : 'Untuk kebutuhan konsumsi mendadak di luar meeting, misalnya lembur, tamu datang, atau shooting. HCGA yang memesan dan mengantar.'}</p></div><a class="btn primary" href="#/konsumsi/baru">${ic('plus')} Ajukan konsumsi</a></div>
  <div class="tabs">${[['aktif', 'Berjalan'], ['selesai', 'Selesai & Ditolak'], ['semua', 'Semua']].map(([k, l]) => `<a href="#/konsumsi?f=${k}" class="${f === k ? 'on' : ''}">${l} <span class="c">${g[k].length}</span></a>`).join('')}</div>
  ${fbar('kons', { dept: isHCGA(), ph: 'Cari nama, nomor, alasan…' })}
  <section class="card">${konsTable(g[f], isHCGA(), isHCGA() && f === 'aktif')}</section>
  <p class="muted" style="font-size:12.5px;margin:4px 0 16px">Konsumsi untuk meeting diajukan sekalian saat booking <a class="link" href="#/ruang">Ruang meeting</a>.</p>`;
}

function vKonsForm(q) {
  const ed = ajuEdit('konsumsi', q), n = nowMin(), jamAwal = fromMin(Math.min(22 * 60, Math.max(7 * 60, Math.ceil((n + 60) / 30) * 30))), lok = lokRuang();
  return `<a class="back" href="#/konsumsi">${ic('left')} Pengajuan konsumsi</a>
  <div class="page-head"><div><h1>${ed ? `Ubah Pengajuan Konsumsi <span class="faint num">${ed.no}</span>` : 'Ajukan Konsumsi'}</h1><p class="muted">Langsung ke HCGA. Setelah disetujui, HCGA memesan dan mengantar ke lokasi Anda.</p></div></div>
  ${ed ? '' : untukBar()}
  <form class="card ks-form" data-form="kons" data-live="kons" novalidate${ed ? ajuFormAttr(ed, { lok: ed.lok, tanggal: ed.tanggal, jam: ed.jam, jam_t: ed.jam, jenis: ed.items.map(x => x.j), ...Object.fromEntries(ed.items.map(x => ['porsi_' + x.j, x.porsi])), lainKet: ed.lainKet || '', catatan: ed.catatan || '', alasan: ed.alasan || '' }) : ''}><div class="card-b form">
    <fieldset class="fs"><div class="fs-t">Kapan & di mana</div>
      <div class="choice">${Object.entries(LOKASI).map(([k, l]) => `<label><input type="radio" name="lok" value="${k}" ${k === lok ? 'checked' : ''}><span><b>${l}</b></span></label>`).join('')}</div>
      <div class="fgrid">
        <div class="f"><label for="ks-tgl">Tanggal dibutuhkan</label><input type="date" id="ks-tgl" name="tanggal" value="${n >= 22 * 60 ? addDays(TODAY, 1) : TODAY}" min="${TODAY}"></div>
        ${wktField('jam', 'Jam harus siap', jamAwal, 6 * 60, 23 * 60)}
      </div>
      <div class="hint" id="ksWkt" style="font-size:12.5px;color:var(--muted)"></div>
    </fieldset>
    <fieldset class="fs"><div class="fs-t">Konsumsi</div>
      <div class="choice ks-j">${Object.entries(KS_JENIS).map(([k, l]) => `<div class="kons"><label><input type="checkbox" name="jenis" value="${k}"><span><b>${l}</b></span></label><div class="kporsi" data-kp="${k}" hidden><label for="ksp-${k}">${k === 'lain' ? 'Jumlah' : 'Porsi'}</label><input type="number" id="ksp-${k}" name="porsi_${k}" min="1" value="${k === 'lain' ? 1 : 3}"></div></div>`).join('')}</div>
      <span class="hint" style="font-size:12.5px;color:var(--muted)">Boleh pilih lebih dari satu.</span>
      <div class="f" data-lain hidden><label for="ks-lain">Lainnya, sebutkan</label><input type="text" id="ks-lain" name="lainKet" placeholder="mis. Kopi 5 cup, air galon, buah potong"></div>
      <div class="f"><label for="ks-cat">Catatan <span class="faint">(opsional)</span></label><input type="text" id="ks-cat" name="catatan" placeholder="mis. 1 vegetarian, tanpa pedas, antar ke studio lantai 2"></div>
    </fieldset>
    <fieldset class="fs"><div class="fs-t">Alasan</div>
      <div class="f"><label for="ks-al">Kenapa dibutuhkan</label><textarea id="ks-al" name="alasan" placeholder="mis. Lembur shooting sampai malam, tamu brand datang mendadak" required></textarea></div>
    </fieldset>
    <div id="formErr"></div>
    <div class="form-foot"><a class="btn" href="${ed ? '#/konsumsi/' + ed.id : '#/konsumsi'}">Batal</a><button class="btn primary">${ed ? 'Simpan perubahan' : 'Kirim ke HCGA'}</button></div>
  </div></form>`;
}
function liveKons(f, e) {
  if (e?.target?.name === 'lok') lokSimpan(e.target.value);
  Object.keys(KS_JENIS).forEach(k => { const on = f.querySelector(`[name=jenis][value=${k}]`).checked; f.querySelector(`[data-kp=${k}]`).hidden = !on; });
  f.querySelector('[data-lain]').hidden = !f.querySelector('[name=jenis][value=lain]').checked;
  const tg = f.elements.tanggal.value, j = f.elements.jam.value, el = $('#ksWkt');
  if (!el) return;
  if (tg === TODAY && j) { const sisa = toMin(j) - nowMin(); el.innerHTML = sisa < 0 ? '<span style="color:var(--red)">Jam ini sudah lewat.</span>' : sisa < 60 ? `<b style="color:var(--amber)">Kurang dari 1 jam lagi.</b> HCGA langsung dikabari, tapi pesanan mungkin datang sedikit terlambat.` : `${Math.floor(sisa / 60)} jam ${sisa % 60 ? (sisa % 60) + ' menit ' : ''}lagi.`; }
  else el.textContent = '';
}

function konsAction(k) {
  const m = me();
  if (isHCGA() && k.status === 'menunggu_hcga') return `<div class="act amber"><div><b>Menunggu persetujuan HCGA</b><p>${ksItems(k).join(' + ')} · ${ksWaktu(k)} di ${LOKASI[k.lok] || '-'}.</p></div><div class="btns"><button class="btn danger" data-act="ks-tolak" data-id="${k.id}">Tolak</button><button class="btn primary" data-act="ks-ok" data-id="${k.id}">Setujui & pesan</button></div></div>`;
  if (isHCGA() && k.status === 'dipesan') return `<div class="act"><div><b>Sudah dipesan${k.pesan?.vendor ? ' · ' + esc(k.pesan.vendor) : ''}</b><p>Antar ke ${esc(user(k.userId).nama)} di ${LOKASI[k.lok] || '-'} sebelum ${jam(k.jam)}, lalu tandai sudah diantar.</p></div><button class="btn primary" data-act="ks-antar" data-id="${k.id}">Sudah diantar</button></div>`;
  if (k.userId === m.id && k.status === 'menunggu_hcga') return `<div class="act"><div><b>Menunggu persetujuan HCGA</b><p>Anda akan mendapat notifikasi saat disetujui atau ditolak.</p></div><button class="btn danger" data-act="ks-batal" data-id="${k.id}">Batalkan</button></div>`;
  if (k.userId === m.id && k.status === 'dipesan') return `<div class="act"><div><b>Disetujui, sedang dipesan HCGA</b><p>Konsumsi diantar ke ${LOKASI[k.lok] || '-'} sebelum ${jam(k.jam)}.</p></div></div>`;
  return '';
}
function konsStepper(k) {
  const idx = KS_IDX[k.status] ?? 0, bad = k.status === 'ditolak' ? 1 : -1;
  return `<ol class="steps">${KS_STEPS.map((s, i) => { const c = bad >= 0 ? (i < bad ? 'done' : i === bad ? 'bad' : '') : (i < idx ? 'done' : i === idx ? 'cur' : ''); return `<li class="${c}">${i === bad ? 'Ditolak ' + s : s}</li>`; }).join('')}</ol>`;
}
function vKonsDetail(id) {
  const k = S.kons.find(x => x.id === id);
  if (!k) return notFound();
  if (!(isHCGA() || k.userId === me().id)) return noAccess();
  const u = user(k.userId);
  return `<a class="back" href="#/konsumsi">${ic('left')} Pengajuan konsumsi</a>
  <div class="page-head"><div><div class="eyebrow num">${k.no}</div><h1>${ksItems(k).join(' + ')}</h1><p class="muted">${esc(u.nama)} · ${ksWaktu(k)} · ${LOKASI[k.lok] || '-'}</p></div>${pill(k.status)}</div>
  ${ajuBar('konsumsi', k)}${k.status === 'dibatalkan' ? '' : konsStepper(k)}${konsAction(k)}
  <div class="cols-main"><div>
  ${card('Detail pengajuan', `<div class="card-b"><dl class="d"><dt>Pemohon</dt><dd>${esc(u.nama)} · ${esc(u.jabatan || '')}${u.dept ? ' · ' + esc(u.dept) : ''}</dd><dt>Dibutuhkan</dt><dd>${fd(k.tanggal)} · siap jam ${jam(k.jam)}</dd><dt>Lokasi</dt><dd>${LOKASI[k.lok] || '-'}</dd><dt>Konsumsi</dt><dd>${ksItems(k).join('<br>')}</dd>${k.catatan ? `<dt>Catatan</dt><dd>${esc(k.catatan)}</dd>` : ''}<dt>Alasan</dt><dd>${esc(k.alasan)}</dd></dl></div>`)}
  ${k.pesan || k.antar ? card('Pemesanan', `<div class="card-b"><dl class="d">${k.pesan?.vendor ? `<dt>Dipesan dari</dt><dd>${esc(k.pesan.vendor)}</dd>` : ''}${k.pesan ? `<dt>Disetujui</dt><dd>${fdt(k.pesan.at)}</dd>` : ''}${k.antar ? `<dt>Diantar</dt><dd>${fdt(k.antar.at)}</dd>${k.antar.total ? `<dt>Biaya</dt><dd class="num"><b>${rp(k.antar.total)}</b></dd>` : ''}` : ''}</dl></div>`) : ''}
  </div><div>${card('Riwayat', `<div class="card-b">${timeline(k.log)}</div>`)}</div></div>`;
}

const KS_ACT = {
  'ks-ok': d => { const k = S.kons.find(x => x.id === d.id); modal('Setujui & pesan konsumsi?', `<p style="margin:0 0 12px">${ksItems(k).join(' + ')} · ${ksWaktu(k)} · ${LOKASI[k.lok] || '-'}</p><div class="f"><label>Dipesan dari <span class="faint">(opsional)</span></label><input type="text" name="vendor" placeholder="mis. GrabFood · Warung Padang"></div>${noteField('Catatan untuk pemohon')}${kalOpsiHtml(ksKal(k))}`, 'Setujui', fd => {
    kalDariApproval(fd, ksKal(k)); k.status = 'dipesan'; k.pesan = { vendor: (fd.get('vendor') || '').trim(), at: Date.now() };
    addLog(k, 'Menyetujui & memesan', [k.pesan.vendor, (fd.get('note') || '').trim()].filter(Boolean).join(' · '));
    notify(k.userId, `Konsumsi ${relDay(k.tanggal).toLowerCase()} ${jam(k.jam)} disetujui HCGA dan sedang dipesan`, `#/konsumsi/${k.id}`); rerender(); toast('Disetujui · tandai "Sudah diantar" setelah konsumsi sampai'); }); },
  'ks-tolak': d => { const k = S.kons.find(x => x.id === d.id); modal('Tolak pengajuan konsumsi?', noteField('Alasan', true), 'Tolak', fd => { if (!fd.get('note').trim()) { toast('Alasan wajib diisi'); return false; } k.status = 'ditolak'; addLog(k, 'Menolak', fd.get('note')); notify(k.userId, `Pengajuan konsumsi ditolak: ${fd.get('note')}`, `#/konsumsi/${k.id}`); rerender(); toast('Pengajuan ditolak'); }, true); },
  'ks-antar': d => { const k = S.kons.find(x => x.id === d.id); modal('Konsumsi sudah diantar?', `<p style="margin:0 0 12px">${ksItems(k).join(' + ')} untuk ${esc(user(k.userId).nama)}.</p><div class="f"><label>Total biaya <span class="faint">(opsional)</span></label><input type="number" name="total" min="0" step="500" placeholder="0"><span class="hint">Untuk rekap pengeluaran konsumsi.</span></div>`, 'Sudah diantar', fd => {
    k.status = 'selesai'; k.antar = { total: +fd.get('total') || 0, at: Date.now() };
    addLog(k, 'Mengantar konsumsi', k.antar.total ? 'Biaya ' + rp(k.antar.total) : ''); notify(k.userId, `Konsumsi Anda sudah diantar ke ${LOKASI[k.lok] || 'lokasi'}`, `#/konsumsi/${k.id}`); rerender(); toast('Selesai'); }); },
  'ks-batal': d => { const k = S.kons.find(x => x.id === d.id); modal('Batalkan pengajuan?', '<p style="margin:0">Pengajuan ditarik dan tidak diproses HCGA.</p>', 'Batalkan', () => { k.status = 'dibatalkan'; addLog(k, 'Membatalkan'); notifyHC('ga', `${me().nama} membatalkan pengajuan konsumsi ${k.no}`, `#/konsumsi/${k.id}`); rerender(); toast('Pengajuan dibatalkan'); }, true); }
};
const KS_FORMS = {
  kons: (fd, f) => {
    const jamV = wktBaca(f, 'jam');
    const k = { tanggal: fd.get('tanggal'), jam: jamV, lok: fd.get('lok') || 'ho', items: fd.getAll('jenis').map(j => ({ j, porsi: +fd.get('porsi_' + j) || 0 })), lainKet: (fd.get('lainKet') || '').trim(), catatan: fd.get('catatan').trim(), alasan: fd.get('alasan').trim() };
    if (!k.items.some(x => x.j === 'lain')) k.lainKet = '';
    const err = [];
    if (!k.tanggal || k.tanggal < TODAY) err.push('Tanggal dibutuhkan tidak valid.');
    if (!k.jam) err.push('Isi jam dengan format 18:30 (antara 06:00 dan 23:00).');
    else if (k.tanggal === TODAY && toMin(k.jam) < nowMin()) err.push('Jam dibutuhkan sudah lewat.');
    if (!k.items.length) err.push('Pilih minimal satu jenis konsumsi.');
    if (k.items.some(x => x.porsi < 1)) err.push('Jumlah porsi minimal 1.');
    if (k.items.some(x => x.j === 'lain') && !k.lainKet) err.push('Sebutkan konsumsi "Lainnya".');
    if (!k.alasan) err.push('Alasan wajib diisi.');
    if (err.length) { $('#formErr').innerHTML = `<div class="alert">${err.join('<br>')}</div>`; return; }
    if (f.dataset.edit) return ajuSimpan('konsumsi', f.dataset.edit, { ...k, userId: pengaju().id }, 'menunggu_hcga', null, `pengajuan konsumsi ${ksItems(k).join(' + ')} untuk ${relDay(k.tanggal).toLowerCase()} ${jam(k.jam)}`);
    Object.assign(k, { id: 'k' + uid(), no: nextNo('KS'), userId: pengaju().id, status: 'menunggu_hcga', log: [] });
    addLog(k, 'Mengajukan'); atasNamaSimpan(k, `mengajukan konsumsi ${ksItems(k).join(' + ')}`, `#/konsumsi/${k.id}`); S.kons.push(k);
    const sisa = k.tanggal === TODAY ? toMin(k.jam) - nowMin() : 999;
    notifyHC('ga', `${sisa < 120 ? 'Mendadak · ' : ''}${pengaju().nama} mengajukan konsumsi ${ksItems(k).join(' + ')} untuk ${relDay(k.tanggal).toLowerCase()} ${jam(k.jam)} (${LOKASI[k.lok]})`, `#/konsumsi/${k.id}`);
    save(); go(`#/konsumsi/${k.id}`); toast('Terkirim ke HCGA');
  }
};
