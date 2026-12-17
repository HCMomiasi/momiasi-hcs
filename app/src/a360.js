/* ======================= ASSESSMENT 360° KARYAWAN =======================
   Dikelola Admin GA (HCGA). Satu sesi = satu karyawan yang dinilai; tiap penilai punya baris jawaban sendiri (S.a360j)
   supaya jawaban tetap anonim: penilai hanya melihat barisnya, laporan hanya menampilkan rata-rata & komentar tanpa nama.
   Hasilnya dipakai di langkah 3 review probation/kontrak (modul TA) dan di dokumen Performance Review. */
const A360_KAT = {
  lead: {
    l: 'Lead', dari: 'Atasan → karyawan', judul: 'Assessment 360° · Lead to Team',
    desk: 'Penilaian dari atasan terhadap kinerja, keterampilan, dan sikap anggota timnya.',
    qs: ['Karyawan ini selalu beresin tugas tepat waktu dan hasil kerjanya sesuai harapan.', 'Dia ngerti banget peran dan tanggung jawabnya di tim.', 'Konsisten banget tiap kali ngejar target kerja, nggak setengah-setengah.', 'Hasil kerjanya rapi, detailnya juga oke banget — kelihatan teliti.', 'Nggak perlu disuruh, dia udah gercep ngerjain tugas sendiri.', 'Jago banget kalau soal cari solusi pas ada masalah.', 'Sering kasih ide atau saran buat bantu tim jadi lebih baik.', 'Kalau lagi ada situasi mendesak, dia tetap tenang dan bisa handle dengan baik.', 'Cara dia nyampein informasi jelas dan gampang dipahami.', 'Cepat tanggap kalau dikasih arahan atau feedback dari atasan.', 'Terbuka banget kalau dikasih kritik atau masukan, nggak baperan.', 'Enak banget diajak kerja bareng, teamwork-nya dapet banget.', 'Kontribusinya kerasa banget di proyek bareng atau kerja tim.', 'Bisa jaga hubungan baik juga sama orang dari divisi lain.', 'Nggak pelit bantuin rekan tim lain kalau ada yang kesusahan.', 'Tahu banget cara atur prioritas kerja tanpa perlu diarahkan terus.', 'Nggak cuma fokus jangka pendek, tapi mikir juga ke tujuan jangka panjang.', 'Bisa kerja mandiri tanpa harus terus diawasi.', 'Tanggung jawabnya tinggi banget, bisa diandalkan.', 'Cepat banget adaptasi sama perubahan di kantor.', 'Rajin upgrade skill dan cari ilmu baru.', 'Aktif banget minta feedback demi berkembang lebih baik.', 'Nggak kaget atau ngeluh kalau ada sistem atau teknologi baru, langsung nyesuaiin.', 'Sikap kerjanya selalu profesional, bahkan dalam situasi sulit.', 'Taat aturan dan jaga etika kerja dengan baik.', 'Jadi contoh yang baik buat rekan kerja soal nilai-nilai perusahaan.', 'Bawa aura positif di lingkungan kerja, bikin suasana jadi lebih nyaman.'],
    kuat: 'Boleh dong tuliskan yang paling menjadi kekuatan rekan kerja ini dalam mendukung pekerjaan atau kerja sama tim selama ini',
    masukan: 'Nah coba dong kasih masukan evaluasi buat dia selama kalian kerjasama ini, isi yang jujur yaa'
  },
  colleague: {
    l: 'Colleagues', dari: 'Rekan → karyawan', judul: 'Assessment 360° · Colleagues',
    desk: 'Nilai setiap pernyataan berdasarkan pengamatan dan pengalaman Anda bekerja dengan rekan ini. Berikan penilaian secara objektif dan jujur guna mendukung pengembangan tim.',
    qs: ['Dia selalu aktif nyumbang ide pas diskusi atau rapat tim.', 'Dia selalu siap bantuin temen tim yang butuh bantuan.', 'Kerja samanya oke banget, gampang diajak kolaborasi.', 'Selalu peduli sama kesuksesan tim, bukan cuma kerja sendiri aja.', 'Dia bisa kerja bareng tim dengan baik dan kompak.', 'Dia punya andil besar dalam ngebantu tim mencapai target.', 'Dia selalu kasih usaha maksimal di setiap tugas yang dikerjain.', 'Dia selalu ngerjain tugas tepat waktu dan bisa diandalkan.', 'Kerjaannya selalu serius dan profesional banget.', 'Dia punya komitmen tinggi buat perusahaan, nggak setengah-setengah.', 'Dia bener-bener totalitas dalam ngerjain tugasnya.', 'Kontribusinya kelihatan banget buat suksesnya tim.', 'Jago banget ngadepin tekanan dan situasi kerja yang ribet.', 'Dia nyampein info dengan jelas dan gampang dipahami.', 'Selalu dengerin pendapat dan masukan dari orang lain dengan baik.', 'Nggak baperan, terbuka banget sama kritik dan saran dari tim.', 'Dia kreatif banget, sering kasih ide-ide baru buat tim.', 'Dia nggak nunggu disuruh, selalu punya inisiatif buat ningkatin cara kerja tim.', 'Dia sering kasih solusi kreatif buat ngatasin masalah tim.', 'Dia nggak ragu buat ambil tanggung jawab lebih kalau dibutuhin.', 'Dia selalu siap bantu tim buat nyari solusi bareng-bareng.', 'Dia selalu mau belajar dan ningkatin skill biar makin jago.', 'Dia cepat banget beradaptasi sama perubahan di tempat kerja.', 'Dia bisa ngatasin perbedaan pendapat di tim dengan cara yang baik.', 'Selalu jaga suasana kerja tetap nyaman walau ada konflik.', 'Jago jadi penengah kalau ada situasi sulit di kantor.', 'Pandai bangun hubungan baik sama tim.', 'Gampang akrab dan nyambung sama siapa aja di tim.', 'Bikin suasana kerja jadi nyaman, terbuka, dan penuh kerja sama.'],
    kuat: 'Boleh dong tuliskan yang paling menjadi kekuatan rekan kerja ini dalam mendukung pekerjaan atau kerja sama tim selama ini',
    masukan: 'Nah coba dong kasih masukan evaluasi buat dia selama kalian kerjasama ini, isi yang jujur yaa'
  },
  superior: {
    l: 'Superior', dari: 'Tim → atasannya', judul: 'Assessment 360° · Superior',
    desk: 'Nilai setiap pernyataan berdasarkan pengalaman Anda bekerja dengan atasan ini, dalam mendukung tim dan pengembangan Anda. Berikan penilaian secara objektif dan jujur.',
    qs: ['Atasan saya selalu ngasih arahan yang jelas soal tujuan tim, jadi kita tahu harus ngapain.', 'Atasan saya support banget, saya ngerasa terbantu buat ngejar target.', 'Atasan saya kasih feedback yang membangun, bukan cuma kritik doang.', 'Atasan saya tahu cara menghargai usaha saya dan nggak pelit apresiasi.', 'Atasan saya welcome banget sama ide baru dan masukan dari anggota tim.', 'Cara komunikasinya jelas dan nggak ribet, gampang dipahami tim.', 'Atasan saya gampang diajak ngobrol kalau ada pertanyaan atau masalah.', 'Sering ngadain meeting bareng tim buat update progres dan ngobrolin tantangan bareng.', 'Atasan saya support banget soal pengembangan karir.', 'Atasan saya kasih kesempatan buat belajar hal baru dan ningkatin kemampuan.', 'Atasan saya ngebantu saya ngeliat sisi mana yang masih bisa saya kembangin lagi.', 'Tugas yang dikasih selalu pas, sesuai kemampuan.', 'Saya dikasih kepercayaan buat ambil keputusan sendiri kalau dibutuhin.', 'Kalau saya salah, nggak langsung nyalahin, tapi lebih ke ngajarin supaya saya bisa belajar dari situ.', 'Atasan saya jago banget bangun semangat kerja bareng, bikin tim makin solid.', 'Suasana kerja dibuat positif dan nyaman.', 'Kalau ada konflik di tim, atasan saya bisa handle dengan cara yang bijak dan efektif.'],
    kuat: 'Boleh dong tuliskan yang paling menjadi kekuatan atasan ini dalam mendukung pekerjaan atau kerja sama tim selama ini',
    masukan: 'Berikan evaluasi yang diharapkan untuk Lead/Head tersebut'
  }
};
// aspek penilaian (urut sesuai pernyataan di form) — dari dokumen "List Pertanyaan Kuesioner 360 Karyawan"
Object.entries({
  lead: [['Kinerja dan Produktivitas', 4], ['Inisiatif dan Problem Solving', 4], ['Komunikasi', 3], ['Kolaborasi dan Kerja Sama', 4], ['Kepemimpinan Diri', 4], ['Adaptabilitas dan Pengembangan Diri', 4], ['Sikap dan Perilaku', 4]],
  colleague: [['Kolaborasi', 5], ['Kontribusi terhadap Tim', 2], ['Etika Kerja', 3], ['Kinerja Kerja', 3], ['Komunikasi', 3], ['Inisiatif dan Ide Baru', 5], ['Pengembangan Diri dan Adaptabilitas', 2], ['Penyelesaian Konflik', 3], ['Relasi dan Interaksi', 3]],
  superior: [['Gaya Kepemimpinan', 5], ['Komunikasi', 3], ['Pengembangan Diri', 3], ['Delegasi dan Pemberdayaan', 3], ['Kerja Sama Tim', 3]]
}).forEach(([k, a]) => { let i = 0; A360_KAT[k].asp = a.map(([n, c]) => { const x = { n, from: i, to: i + c }; i += c; return x; }); });
const A360_URUT = ['lead', 'colleague', 'superior'];
const A360_SKALA = '1 = sangat tidak setuju · 2–4 = tidak setuju · 5 = netral · 6–8 = setuju · 9–10 = sangat setuju';

const AS = id => S.a360.find(x => x.id === id);
const a360Jwb = s => S.a360j.filter(j => j.sesiId === s.id && !j.hapus);
const a360Of = uid => S.a360.filter(s => s.userId === uid).sort((a, b) => b.at - a.at)[0];
const bawahan = uid => S.users.filter(u => u.atasan === uid && !sudahKeluar(u) && u.posisi !== 'Driver');
function a360Hasil(s) { return a360Hitung(a360Jwb(s), s.batas); }
/* js: baris jawaban {kat, s, kuat?, masukan?}; kom: komentar yang sudah dipisah dari nilainya (hasil RPC untuk atasan di cloud) */
function a360Hitung(js, batas, kom) {
  const isi = js.filter(j => j.s);
  const per = Object.fromEntries(A360_URUT.map(k => { const kj = js.filter(j => j.kat === k), ki = kj.filter(j => j.s);
    const q = A360_KAT[k].qs.map((_, i) => ki.length ? avg(ki.map(j => j.s[i])) : null);
    return [k, { n: ki.length, tot: kj.length, avg: ki.length ? avg(ki.map(j => avg(j.s))) : null, q,
      asp: A360_KAT[k].asp.map(a => ({ n: a.n, from: a.from, to: a.to, v: ki.length ? avg(q.slice(a.from, a.to)) : null })) }]; }));
  // rata-rata keseluruhan = rata-rata dari tiap kategori yang terisi, supaya kategori dengan banyak penilai tidak mendominasi
  const ada = A360_URUT.map(k => per[k].avg).filter(v => v != null);
  const urut = a => a.slice().sort((x, y) => x.localeCompare(y));   // urutan alfabet, bukan urutan mengisi: tidak bisa ditebak siapa penulisnya
  return { js, n: isi.length, tot: js.length, per, avg: ada.length ? avg(ada) : null, lewat: batas < TODAY,
    selesai: js.length > 0 && (isi.length === js.length || (batas < TODAY && isi.length > 0)),
    kuat: urut(kom ? kom.kuat || [] : isi.map(j => j.kuat).filter(Boolean)), masukan: urut(kom ? kom.masukan || [] : isi.map(j => j.masukan).filter(Boolean)) };
}
/* ringkasan 360 untuk sebuah review: HC menghitung dari datanya sendiri; di cloud, atasan memakai RPC a360_hasil (lihat cloud.js) */
let a360Untuk = r => { if (!r || r.userId === me().id) return null; const s = a360Review(r); return s ? a360Hasil(s) : null; };
const a360Cell = v => v == null ? '<span class="faint">–</span>' : `<span class="hm" style="background:${HEAT[Math.min(5, Math.max(1, Math.round((v - 1) / 9 * 5)))]};color:${v >= 7.5 ? '#fff' : 'var(--ink)'}">${f1(v)}</span>`;
/* tabel nilai per aspek untuk satu kategori penilai */
function a360AspekTbl(h, k) {
  const K = A360_KAT[k], P = h.per[k];
  return `<div class="tw"><table class="t a3asp"><thead><tr><th>${K.l} <span class="faint" style="font-weight:400">· ${P.n} penilai</span></th><th class="r">Nilai</th></tr></thead><tbody>${P.asp.map(a => `<tr><td>${esc(a.n)}</td><td class="r">${a360Cell(a.v)}</td></tr>`).join('')}<tr class="tot"><td>Rata-rata</td><td class="r">${P.avg != null ? f1(P.avg) : '–'}</td></tr></tbody></table></div>`;
}
/* kartu "Hasil Assessment 360°" untuk atasan sebelum mengisi performance review */
function a360Referensi(h) {
  if (h === 'muat') return card('Hasil Assessment 360°', `<div class="card-b muted">Memuat hasil…</div>`);
  if (!h || !h.n) return card('Hasil Assessment 360°', empty(h ? 'Belum ada penilai yang mengisi.' : 'Belum ada assessment 360° untuk karyawan ini.'));
  const ks = A360_URUT.filter(k => h.per[k].n);
  const li = (t, a) => `<div><div class="a3kt">${t}</div>${a.length ? `<ul class="a3kom">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p class="faint" style="margin:4px 0 0">–</p>'}</div>`;
  return card('Hasil Assessment 360°', `<div class="a3ref">${ks.map(k => a360AspekTbl(h, k)).join('')}</div>
    <div class="card-b a3refk">${li('Kekuatan', h.kuat)}${li('Masukan evaluasi', h.masukan)}</div>`, '', `rata-rata ${f1(h.avg)} / 10 · ${h.n} dari ${h.tot} penilai · anonim`);
}
const a360Pill = (s, h) => h.selesai ? '<span class="pill teal">Selesai</span>' : h.lewat ? '<span class="pill red">Lewat batas</span>' : '<span class="pill amber">Berjalan</span>';

/* ---------- daftar (Admin GA) ---------- */
function vA360(q) {
  if (!isHCGA()) return noAccess();
  const rows = S.a360.slice().sort((a, b) => b.at - a.at);
  const perlu = S.reviews.filter(r => r.status === 'berjalan' && !S.a360.some(s => s.userId === r.userId && s.at > Date.now() - 120 * 864e5)).map(r => ({ r, u: user(r.userId) })).filter(x => x.u && !sudahKeluar(x.u)).sort((a, b) => a.r.akhir.localeCompare(b.r.akhir));
  return `<div class="page-head"><div><div class="eyebrow">Administrasi</div><h1>Asesmen 360°</h1><p class="muted">Penilaian kinerja karyawan dari atasan (Lead), rekan (Colleagues), dan bawahan (Superior). Jawaban anonim; hasilnya masuk ke review probation & kontrak.</p></div><div class="btns"><a class="btn" href="#/templat">Templat pesan</a><a class="btn primary" href="#/asm360/baru">${ic('plus')} Kirim assessment</a></div></div>
  ${perlu.length ? card('Perlu dikirim', `<div class="list">${perlu.slice(0, 8).map(({ r, u }) => row({ href: `#/asm360/baru?u=${u.id}`, title: esc(u.nama), sub: `${r.jenis === 'probation' ? 'Probation' : 'PKWT'} berakhir ${fd(r.akhir)} · ${esc(u.dept)}`, right: `<a class="btn sm" href="#/asm360/baru?u=${u.id}">Kirim 360°</a>` })).join('')}</div>`, '', 'review probation & kontrak yang sedang berjalan') : ''}
  ${card('Assessment', rows.length ? `<div class="tw"><table class="t"><thead><tr><th>Karyawan dinilai</th><th class="r">Terisi</th><th class="hide-sm">Batas</th><th class="r">Rata-rata</th><th>Status</th></tr></thead><tbody>${rows.map(s => { const h = a360Hasil(s);
    return `<tr class="click" data-href="#/asm360/${s.id}"><td>${userCell(s.userId)}</td><td class="r num">${h.n}/${h.tot}</td><td class="hide-sm">${fd(s.batas)}</td><td class="r num">${h.avg != null ? `<b>${f1(h.avg)}</b> / 10` : '–'}</td><td>${a360Pill(s, h)}</td></tr>`; }).join('')}</tbody></table></div>` : empty('Belum ada assessment 360°.'))}`;
}

/* ---------- kirim assessment ---------- */
/* pilihan karyawan dengan kotak cari (dipakai di form 360°) */
function a360Pool(ex) {
  const u0 = ex && user(ex);
  return S.users.filter(u => u.id !== ex && !sudahKeluar(u) && u.posisi !== 'Driver')
    .sort((a, b) => (b.dept === u0?.dept) - (a.dept === u0?.dept) || a.nama.localeCompare(b.nama));
}
function upick(name, val, ex, ph = 'Pilih karyawan…') {
  const u = val && user(val);
  return `<div class="upick" data-ex="${ex || ''}"><input type="hidden" name="${name}" value="${val || ''}"><button type="button" class="upick-btn" data-act="upick-open" aria-haspopup="listbox"><span class="upick-v ${u ? '' : 'ph'}">${u ? `${esc(u.nama)} <span class="faint">· ${esc(u.dept)}</span>` : ph}</span>${ic('down')}</button></div>`;
}
function upickOpen(box) {
  document.querySelectorAll('.upick-pop').forEach(p => p.remove());
  const ex = box.dataset.ex, cur = box.querySelector('input[type=hidden]').value, pool = a360Pool(ex);
  const pop = document.createElement('div'); pop.className = 'upick-pop';
  pop.innerHTML = `<div class="upick-s">${ic('search')}<input type="search" placeholder="Cari nama, jabatan, atau divisi…" aria-label="Cari karyawan" autocomplete="off"></div><div class="upick-list" role="listbox"></div>`;
  box.appendChild(pop);
  const q = pop.querySelector('input'), list = pop.querySelector('.upick-list');
  const kembar = new Set(pool.map(u => u.nama).filter((n, i, a) => a.indexOf(n) !== i));
  let act = 0, shown = [];
  const draw = () => {
    const t = q.value.trim().toLowerCase();
    shown = pool.filter(u => !t || `${u.nama} ${u.jabatan || ''} ${u.dept}`.toLowerCase().includes(t)).slice(0, 60);
    act = Math.min(act, Math.max(0, shown.length - 1));
    list.innerHTML = shown.length ? shown.map((u, i) => `<button type="button" role="option" class="upick-it${i === act ? ' on' : ''}${u.id === cur ? ' sel' : ''}" data-v="${u.id}"><b>${esc(u.nama)}</b><span>${esc(u.jabatan || '')}${u.jabatan ? ' · ' : ''}${esc(u.dept)}${kembar.has(u.nama) ? ' · ' + esc(u.email || '') : ''}</span></button>`).join('') : '<div class="upick-none">Tidak ada yang cocok</div>';
    list.querySelector('.on')?.scrollIntoView({ block: 'nearest' });
  };
  const pilih = id => {
    const u = user(id); box.querySelector('input[type=hidden]').value = id;
    box.querySelector('.upick-v').className = 'upick-v'; box.querySelector('.upick-v').innerHTML = `${esc(u.nama)} <span class="faint">· ${esc(kembar.has(u.nama) ? u.email : u.dept)}</span>`;
    pop.remove(); box.querySelector('.upick-btn').focus();
    box.dispatchEvent(new CustomEvent('upick', { bubbles: true, detail: { name: box.querySelector('input[type=hidden]').name, value: id } }));
  };
  q.addEventListener('input', () => { act = 0; draw(); });
  q.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); act = Math.min(act + 1, shown.length - 1); draw(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); act = Math.max(act - 1, 0); draw(); }
    else if (e.key === 'Enter') { e.preventDefault(); shown[act] && pilih(shown[act].id); }
    else if (e.key === 'Escape') { e.preventDefault(); pop.remove(); box.querySelector('.upick-btn').focus(); }
  });
  list.addEventListener('mousedown', e => { const b = e.target.closest('.upick-it'); if (b) { e.preventDefault(); pilih(b.dataset.v); } });
  draw(); q.focus();
}
document.addEventListener('mousedown', e => { if (!e.target.closest('.upick')) document.querySelectorAll('.upick-pop').forEach(p => p.remove()); });
document.addEventListener('upick', e => { if (e.detail.name === 'userId' && e.target.closest('form[data-form=a360]')) go(`#/asm360/baru?u=${e.detail.value}`); });
function a360Row(kat, uid, ex) {
  return `<div class="a3row">${upick('pn_' + kat, uid, ex)}<button type="button" class="ibtn" data-act="a3-del" aria-label="Hapus penilai">${ic('x')}</button></div>`;
}
function vA360New(q) {
  if (!isHCGA()) return noAccess();
  const u = q.u && user(q.u), rv = u && reviewFor(u);
  const saran = !u ? {} : { lead: u.atasan && !sudahKeluar(user(u.atasan)) ? [u.atasan] : [], superior: bawahan(u.id).map(x => x.id), colleague: [] };
  const blok = k => { const K = A360_KAT[k], list = saran[k] || [];
    return `<fieldset class="fs a3k"><div class="fs-t">${K.l} <span class="muted">· ${K.dari}</span></div>
      <p class="muted a3hint">${k === 'lead' ? 'Otomatis: atasan langsung.' : k === 'superior' ? (u && !list.length ? 'Karyawan ini tidak punya bawahan, bagian ini boleh dikosongkan.' : 'Otomatis: semua bawahan langsung.') : 'Pilih rekan yang sering bekerja bersama. Rekan satu divisi tampil paling atas.'}</p>
      <div data-rows="${k}">${(list.length ? list : k === 'superior' ? [] : ['']).map(id => a360Row(k, id, u?.id)).join('')}</div>
      <div><button type="button" class="btn sm" data-act="a3-add" data-k="${k}">${ic('plus')} Tambah ${K.l.toLowerCase()}</button></div></fieldset>`; };
  return `<a class="back" href="#/asm360">${ic('left')} Assessment 360°</a>
  <div class="page-head"><div><h1>Kirim Asesmen 360°</h1><p class="muted">Setiap penilai mendapat tugas di HCS. Jawaban anonim: laporan hanya menampilkan rata-rata dan komentar tanpa nama.</p></div></div>
  <form class="card" style="max-width:820px" data-form="a360" data-live="a360" novalidate><div class="card-b form">
    <div class="fgrid">
      <div class="f"><label>Karyawan yang dinilai</label>${upick('userId', u?.id, '')}</div>
      <div class="f"><label>Batas pengisian</label><input type="date" name="batas" value="${addDays(TODAY, 7)}" min="${TODAY}"></div>
    </div>
    ${u ? `<p class="muted" style="margin:0;font-size:12.5px">${esc(u.jabatan || '')} · ${esc(u.dept)} · atasan ${esc(user(u.atasan)?.nama || '–')}${rv && rv.status === 'berjalan' ? ` · hasil masuk ke review ${rv.jenis === 'probation' ? 'probation' : 'kontrak PKWT'} (berakhir ${fd(rv.akhir)})` : ''}</p>
    ${A360_URUT.map(blok).join('')}` : '<p class="muted" style="margin:0">Pilih karyawan dulu; penilai Lead dan Superior terisi otomatis.</p>'}
    <div id="formErr"></div><div class="form-foot"><a class="btn" href="#/asm360">Batal</a>${u ? '<button class="btn primary">Kirim ke penilai</button>' : ''}</div>
  </div></form>`;
}

/* ---------- laporan (anonim) ---------- */
function a360Ringkas(s, h) {
  return `<div class="tiles">${tile('Rata-rata keseluruhan', h.avg != null ? f1(h.avg) + ' / 10' : '–', `${h.n} dari ${h.tot} penilai`)}${A360_URUT.filter(k => h.per[k].tot).map(k => tile(A360_KAT[k].l, h.per[k].avg != null ? f1(h.per[k].avg) : '–', `${A360_KAT[k].dari} · ${h.per[k].n}/${h.per[k].tot}`)).join('')}</div>`;
}
function vA360Report(id) {
  const s = AS(id); if (!s) return notFound();
  if (!isHCGA()) return noAccess();
  const u = user(s.userId), h = a360Hasil(s), belum = h.js.filter(j => !j.s);
  const katCard = k => { const K = A360_KAT[k], P = h.per[k]; if (!P.tot) return '';
    return card(`${K.l} · ${K.dari}`, P.n ? `<div class="tw"><table class="t r360"><thead><tr><th>Aspek / pernyataan</th><th class="r">Rata-rata</th></tr></thead><tbody>${P.asp.map(a => `<tr class="a3g"><td>${esc(a.n)}</td><td class="r">${a360Cell(a.v)}</td></tr>${K.qs.slice(a.from, a.to).map((q, x) => `<tr><td><span class="qn sm">${a.from + x + 1}</span><span class="ni">${esc(q)}</span></td><td class="r"><span class="muted">${P.q[a.from + x] != null ? f1(P.q[a.from + x]) : '–'}</span></td></tr>`).join('')}`).join('')}</tbody></table></div>` : empty('Belum ada penilai yang mengisi.'), '', `${P.n}/${P.tot} penilai · skala 1–10`); };
  const kom = (t, a) => card(t, a.length ? `<div class="card-b"><ul class="a3kom">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : empty('Belum ada.'), '', 'tanpa nama · urut abjad');
  return `<a class="back" href="#/asm360">${ic('left')} Assessment 360°</a>
  <div class="page-head"><div><div class="eyebrow">Laporan Asesmen 360°</div><h1>${esc(u.nama)}</h1><p class="muted">${esc(u.jabatan || '')} · ${esc(u.dept)} · dikirim ${fds(new Date(s.at).toISOString().slice(0, 10))} · batas ${fd(s.batas)} ${a360Pill(s, h)}</p></div>
    <div class="btns">${reviewFor(u) ? `<a class="btn" href="#/review/${u.id}">Review kontrak</a>` : ''}<button class="btn" data-act="a3-batas" data-id="${s.id}">Ubah batas</button>${belum.length ? (Object.keys(s.kirim || {}).length ? `<button class="btn primary" data-act="a3-ingat" data-id="${s.id}">${ic('chat')} Ingatkan ${belum.length} penilai</button>` : `<button class="btn primary" data-act="a3-kirim" data-id="${s.id}">${ic('chat')} Kirim via WA / email</button>`) : ''}</div></div>
  ${a360Ringkas(s, h)}
  <div class="cols"><div>${kom('Kekuatan', h.kuat)}</div><div>${kom('Masukan evaluasi', h.masukan)}</div></div>
  ${A360_URUT.map(katCard).join('')}
  ${card('Status pengisian', `<div class="list">${A360_URUT.flatMap(k => h.js.filter(j => j.kat === k).map(j => `<div class="row" style="cursor:default"><span class="rm"><span class="rt">${esc(user(j.uid).nama)}</span><span class="rs">${A360_KAT[k].l}</span></span><span class="rr">${j.s ? '<span class="pill teal">Sudah mengisi</span>' : `${chanTags((s.kirim || {})[j.id] || {})}<span class="pill amber">Belum mengisi</span>`}</span></div>`)).join('')}</div>`, '', 'nilai per orang tidak ditampilkan')}`;
}

/* ---------- form penilai ---------- */
function vA360Isi(id, q) {
  const j = S.a360j.find(x => x.id === id), m = me();
  if (!j || j.uid !== m.id) return noAccess();
  if (j.hapus) return `<a class="back" href="#/lnd-tugas">${ic('left')} Tugas saya</a><div class="alert info">Penilaian ini sudah Anda hapus.</div>`;
  const ed = isiEditMode('a360', j, q), lihat = j.s && !ed;
  const u = user(j.target), K = A360_KAT[j.kat];
  return `<a class="back" href="#/lnd-tugas">${ic('left')} Tugas saya</a>
  <div class="page-head"><div><div class="eyebrow">${K.judul}</div><h1>Penilaian untuk ${esc(u.nama)}</h1><p class="muted">${esc(K.desk)}</p></div></div>
  ${j.s ? isiBar('a360', j, j.at) : ''}<form class="card${lihat ? ' isilihat' : ''}" data-form="a360isi" data-id="${j.id}"${j.s ? isiAttr(ISI.a360.nilai(j)) : ''} style="max-width:820px"><fieldset class="card-b form"${lihat ? ' disabled' : ''}>
    <div class="alert info">Kuesioner ini <b>anonim</b>. Nama Anda tidak ditampilkan di laporan; HC hanya melihat rata-rata dan komentar tanpa nama. Silakan menilai seobjektif mungkin.</div>
    <dl class="d"><dt>Dinilai</dt><dd>${esc(u.nama)} · ${esc(u.jabatan || '')}</dd><dt>Divisi</dt><dd>${esc(u.dept)}</dd><dt>Anda sebagai</dt><dd>${K.l} (${K.dari.toLowerCase()})</dd><dt>Batas pengisian</dt><dd>${fd(j.batas)}${j.batas < TODAY && !j.s ? ' · <span class="pill red">lewat batas, masih bisa diisi</span>' : ''}</dd></dl>
    <div class="scalehint"><span>1 = sangat tidak setuju</span><span>10 = sangat setuju</span></div>
    ${K.qs.map((q, i) => `<div class="sq"><div class="sqt"><span class="qn">${i + 1}</span>${esc(q)}</div>${scaleInput('s' + i, 10)}</div>`).join('')}
    <div class="f"><label>${esc(K.kuat)}</label><textarea name="kuat" rows="3"></textarea></div>
    <div class="f"><label>${esc(K.masukan)}</label><textarea name="masukan" rows="3"></textarea></div>
    ${lihat ? '' : isiFoot(ed ? '#/isi360/' + j.id : '#/lnd-tugas', 'Kirim penilaian', ed).replace('>Batal<', ed ? '>Batal<' : '>Nanti<')}
  </fieldset></form>`;
}
function a360Pesan(j, ingat) {
  const p = user(j.uid), t0 = user(j.target), K = A360_KAT[j.kat];
  const peran = { lead: 'atasan (Lead)', colleague: 'rekan kerja (Colleagues)', superior: 'anggota tim (Superior)' }[j.kat];
  const t = akunTpl(ingat ? 'a360_ingat' : 'a360_kirim');
  const v = { nama: p.nama.split(' ')[0], dinilai: t0.nama, posisi: t0.jabatan || t0.dept, peran, jumlah: K.qs.length, batas: hariTgl(j.batas), link: `${situsHCS()}#/isi360/${j.id}` };
  const text = fillTpl(t.wa, v);
  return { ke: `${p.nama} · ${K.l}`, hp: p.hp || '', email: p.email || '', subjek: fillTpl(t.subjek, v), text, ref: `a3:${j.sesiId}:${j.id}` };
}
function a360Kirim(s, ingat) {
  const rows = a360Jwb(s).filter(j => !j.s).map(j => a360Pesan(j, ingat)), kosong = rows.filter(r => !r.hp).length;
  if (!rows.length) return toast('Semua penilai sudah mengisi');
  sendModal(`${ingat ? 'Ingatkan penilai' : 'Kirim ke penilai'} · ${user(s.userId).nama}`, rows, null, kosong ? `${kosong} penilai belum punya nomor WhatsApp di Data karyawan; kirim lewat email.` : '');
}
function a360Tandai(sid, jid, ch) {
  const s = AS(sid), j = S.a360j.find(x => x.id === jid); if (!s || !j) return;
  ((s.kirim = s.kirim || {})[jid] = s.kirim[jid] || {})[ch + 'At'] = Date.now();
  addLog(s, `Mengirim pesan 360° via ${ch === 'wa' ? 'WhatsApp' : 'email'}`, user(j.uid).nama);
}
function a360Tasks() {
  const m = me();
  return S.a360j.filter(j => j.uid === m.id && !j.s && !j.hapus).map(j => ({ title: `Assessment 360° · ${user(j.target).nama}`, sub: `Sebagai ${A360_KAT[j.kat].l.toLowerCase()} · batas ${fd(j.batas)}${j.batas < TODAY ? ' (lewat)' : ''}`, href: `#/isi360/${j.id}`, btn: 'Isi penilaian' }));
}

const A360_ACT = {
  'a3-add': d => { const f = $('form[data-form=a360]'); $(`[data-rows="${d.k}"]`).insertAdjacentHTML('beforeend', a360Row(d.k, '', f.elements.userId.value)); },
  'a3-del': (d, el) => el.closest('.a3row').remove(),
  'upick-open': (d, el) => { const box = el.closest('.upick'); box.querySelector('.upick-pop') ? box.querySelector('.upick-pop').remove() : upickOpen(box); },
  'a3-ingat': d => { const s = AS(d.id), b = a360Jwb(s).filter(j => !j.s);
    b.forEach(j => notify(j.uid, `Pengingat: assessment 360° untuk ${user(s.userId).nama}, batas ${fd(j.batas)}`, `#/isi360/${j.id}`));
    addLog(s, 'Mengingatkan penilai', `${b.length} orang`); save(); rerender(); a360Kirim(s, true); },
  'a3-kirim': d => a360Kirim(AS(d.id), false),
  'a3-batas': d => { const s = AS(d.id);
    modal('Ubah batas pengisian', `<div class="f"><label>Batas baru</label><input type="date" name="batas" value="${s.batas}" min="${TODAY}"></div>`, 'Simpan', F => {
      const b = F.get('batas'); if (!b) { toast('Pilih tanggal'); return false; }
      s.batas = b; a360Jwb(s).forEach(j => { j.batas = b; }); addLog(s, 'Mengubah batas pengisian', fd(b)); rerender(); toast('Batas diubah'); }); }
};
const A360_FORMS = {
  a360: (F, f) => {
    const userId = F.get('userId'), batas = F.get('batas');
    const pn = A360_URUT.flatMap(k => [...f.querySelectorAll(`[name=pn_${k}]`)].map(x => ({ uid: x.value, kat: k }))).filter(x => x.uid);
    const err = [];
    if (!userId) err.push('Pilih karyawan yang dinilai.');
    if (!batas || batas < TODAY) err.push('Batas pengisian minimal hari ini.');
    if (!pn.length) err.push('Tambahkan minimal satu penilai.');
    if (new Set(pn.map(x => x.uid)).size !== pn.length) err.push('Ada orang yang dipilih lebih dari sekali.');
    if (pn.some(x => x.uid === userId)) err.push('Karyawan tidak bisa menilai dirinya sendiri.');
    if (err.length) { $('#formErr').innerHTML = `<div class="alert">${err.join('<br>')}</div>`; return; }
    const rv = reviewFor(user(userId)), now = Date.now();
    const s = { id: 'as' + uid(), userId, batas, at: now, by: me().id, reviewId: rv && rv.status === 'berjalan' ? rv.id : null, log: [] };
    addLog(s, 'Mengirim assessment 360°', `${pn.length} penilai`);
    S.a360.push(s);
    pn.forEach(x => { const j = { id: 'aj' + uid(), sesiId: s.id, uid: x.uid, kat: x.kat, target: userId, batas, s: null, kuat: '', masukan: '', at: null };
      S.a360j.push(j); notify(x.uid, `Tugas baru: assessment 360° untuk ${user(userId).nama} (batas ${fd(batas)})`, `#/isi360/${j.id}`); });
    if (rv && rv.status === 'berjalan') addLog(rv, 'Assessment 360° dikirim', `${pn.length} penilai`);
    save(); go(`#/asm360/${s.id}`); toast(`Tugas masuk ke ${pn.length} penilai di HCS`); a360Kirim(s, false);
  },
  a360isi: (fd, f) => {
    const j = S.a360j.find(x => x.id === f.dataset.id), K = A360_KAT[j.kat], s = K.qs.map((_, i) => +fd.get('s' + i) || null);
    const miss = s.map((v, i) => v ? null : i + 1).filter(Boolean);
    if (miss.length) { $('#formErr').innerHTML = `<div class="alert">Belum dinilai: pernyataan ${miss.join(', ')}.</div>`; return; }
    const ub = !!j.s; Object.assign(j, { s, kuat: fd.get('kuat').trim(), masukan: fd.get('masukan').trim(), at: Date.now() });
    save(); go(ub ? '#/lnd-tugas?f=riwayat' : '#/lnd-tugas'); toast(ub ? 'Perubahan disimpan' : 'Terima kasih, penilaian terkirim');
  }
};
function liveA360(f, e) { if (e && e.target.name === 'userId') go(`#/asm360/baru${e.target.value ? '?u=' + e.target.value : ''}`); }
/* data contoh prototype: satu assessment selesai (Nadia, review kontrak rv3) & satu berjalan (Putri; Rina punya tugas mengisi) */
function a360Seed(now, D) {
  const sc = (n, base) => Array.from({ length: n }, (_, i) => Math.max(5, Math.min(10, base + ((i * 7) % 5) - 2)));
  const L = (act, ago, note) => ({ t: now - ago, by: 'u3', act, note: note || '' });
  const iso = n => addDays(TODAY, n);
  const a360 = [
    { id: 'as1', userId: 'u7', batas: iso(-38), at: now - 45 * D, by: 'u3', reviewId: 'rv3', log: [L('Mengirim assessment 360°', 45 * D, '3 penilai')] },
    { id: 'as2', userId: 'u12', batas: iso(5), at: now - 2 * D, by: 'u3', reviewId: null, log: [L('Mengirim assessment 360°', 2 * D, '3 penilai')] }];
  const a360j = [
    { id: 'aj1', sesiId: 'as1', uid: 'u8', kat: 'lead', target: 'u7', batas: iso(-38), s: sc(27, 8), kuat: 'Konsisten mengejar target engagement dan rajin bikin report mingguan.', masukan: 'Dokumentasi brief perlu lebih rapi supaya tim desain tidak bolak-balik bertanya.', at: now - 41 * D },
    { id: 'aj2', sesiId: 'as1', uid: 'u10', kat: 'colleague', target: 'u7', batas: iso(-38), s: sc(29, 8), kuat: 'Gampang diajak kolaborasi, cepat bantu kalau ada campaign mendadak.', masukan: 'Kadang terlalu banyak pegang tugas sekaligus, perlu lebih tegas soal prioritas.', at: now - 40 * D },
    { id: 'aj3', sesiId: 'as1', uid: 'u1', kat: 'colleague', target: 'u7', batas: iso(-38), s: sc(29, 7), kuat: 'Ide konten selalu segar.', masukan: 'Lebih sering update progres di grup tim.', at: now - 39 * D },
    { id: 'aj4', sesiId: 'as2', uid: 'u2', kat: 'lead', target: 'u12', batas: iso(5), s: sc(27, 7), kuat: 'Eksekusi konten cepat.', masukan: 'Perlu lebih teliti di caption.', at: now - 1 * D },
    { id: 'aj5', sesiId: 'as2', uid: 'u1', kat: 'colleague', target: 'u12', batas: iso(5), s: null, kuat: '', masukan: '', at: null },
    { id: 'aj6', sesiId: 'as2', uid: 'u16', kat: 'colleague', target: 'u12', batas: iso(5), s: null, kuat: '', masukan: '', at: null }];
  return { a360, a360j };
}
/* sesi 360° yang dipakai sebuah review kontrak: yang ditautkan, atau yang terbaru untuk karyawan itu dalam 120 hari terakhir */
function a360Review(r) {
  if (!r || !S.a360) return null;
  return S.a360.find(s => s.reviewId === r.id) || S.a360.filter(s => s.userId === r.userId && s.at > Date.now() - 120 * 864e5).sort((a, b) => b.at - a.at)[0] || null;
}
function a360Singkat(h) { return A360_URUT.filter(k => h.per[k].avg != null).map(k => `${A360_KAT[k].l} ${f1(h.per[k].avg)}`).join(' · '); }
