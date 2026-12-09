/**
 * Momiasi HCS → Google Drive
 * Menerima berkas dari server HCS (Supabase Edge Function "ke-drive") lalu menyimpannya
 * ke folder DATA KARYAWAN sesuai jenis dokumen. Dipasang dari akun humancapital@momiasi.id.
 *
 * Juga membuat event Google Calendar + link Google Meet untuk interview online (kalender akun ini),
 * dan rangkuman kandidat di Google Docs (folder "Rangkuman Kandidat HCS" di My Drive akun ini).
 *
 * Cara pasang: script.google.com → New project → tempel kode ini → Deploy → New deployment
 * → Type: Web app → Execute as: Me → Who has access: Anyone → Deploy → salin Web app URL.
 * Untuk Google Meet: di editor, Services (+) → Google Calendar API → Add. Setelah kode diganti,
 * Deploy → Manage deployments → ikon pensil → Version: New version → Deploy (URL tetap sama).
 */
const KUNCI = '__KUNCI__';                                   // harus sama dengan yang tersimpan di HCS
const ROOT = '1Ce1RFzyBVFjIicxg9VeJHKBmAGVNIGca';            // folder DATA KARYAWAN

function doPost(e) {
  try {
    const b = JSON.parse(e.postData.contents);
    if (b.kunci !== KUNCI) return kirim({ error: 'Akses ditolak' });
    if (b.cek) return kirim({ ok: true, root: DriveApp.getFolderById(ROOT).getName() });
    if (b.kal) return kirim(kalender(b));
    if (b.doc === 'rangkuman') return kirim(rangkuman(b));
    const folder = b.folderId ? DriveApp.getFolderById(b.folderId) : folderAnak(DriveApp.getFolderById(ROOT), b.folderName || 'Dokumen Lainnya');
    const file = folder.createFile(Utilities.newBlob(Utilities.base64Decode(b.data), b.mime || 'application/octet-stream', b.name));
    file.setDescription('Diunggah lewat Momiasi HCS oleh ' + (b.oleh || '-') + (b.konteks ? ' · ' + b.konteks : ''));
    return kirim({ ok: true, id: file.getId(), url: file.getUrl(), folder: folder.getName() });
  } catch (err) {
    return kirim({ error: String(err) });
  }
}
function folderAnak(induk, nama) {
  const it = induk.getFoldersByName(nama);
  return it.hasNext() ? it.next() : induk.createFolder(nama);
}
function kirim(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// ---- Google Calendar + Meet (interview online) ----
// kal: 'simpan' (buat baru bila belum ada id, atau ubah), 'tamu' (tambah satu tamu), 'batal' (hapus event).
function kalender(b) {
  const cal = 'primary';
  if (b.kal === 'batal') {
    try { Calendar.Events.remove(cal, b.id, { sendUpdates: 'all' }); }
    catch (err) { if (!/not found|deleted|404|410/i.test(String(err))) throw err; }
    return { ok: true };
  }
  if (b.kal === 'tamu') {
    const ev = Calendar.Events.get(cal, b.id), at = ev.attendees || [];
    if (!at.some(a => String(a.email).toLowerCase() === String(b.email).toLowerCase())) at.push({ email: b.email });
    Calendar.Events.patch({ attendees: at }, cal, b.id, { sendUpdates: 'all' });
    return { ok: true };
  }
  const ev = { summary: b.judul, description: b.deskripsi || '', location: b.meet || 'Google Meet',
    start: { dateTime: b.mulai, timeZone: 'Asia/Jakarta' }, end: { dateTime: b.selesai, timeZone: 'Asia/Jakarta' },
    attendees: (b.tamu || []).filter(String).map(e => ({ email: e })) };
  let r;
  if (b.id) r = Calendar.Events.patch(ev, cal, b.id, { sendUpdates: 'all' });
  else if (b.meet) r = Calendar.Events.insert(ev, cal, { sendUpdates: 'all' });   // link Meet tetap dari Pengaturan TA
  else {
    ev.conferenceData = { createRequest: { requestId: Utilities.getUuid(), conferenceSolutionKey: { type: 'hangoutsMeet' } } };
    r = Calendar.Events.insert(ev, cal, { conferenceDataVersion: 1, sendUpdates: 'all' });
    for (let n = 0; n < 5 && !r.hangoutLink; n++) { Utilities.sleep(1000); r = Calendar.Events.get(cal, r.id); }
  }
  return { ok: true, id: r.id, meet: b.meet || r.hangoutLink || '', url: r.htmlLink };
}

// ---- Rangkuman kandidat → Google Docs ----
// b: { id? (dokumen lama untuk diperbarui), judul, sub, bagian: [{ judul, isi: [{ teks, tebal, sub } | { tabel } | { gambar (URL sementara), teks }] }] }
function rangkuman(b) {
  let doc = null;
  if (b.id) { try { doc = DocumentApp.openById(b.id); } catch (err) { doc = null; } }
  if (!doc) {
    doc = DocumentApp.create(b.judul);
    DriveApp.getFileById(doc.getId()).moveTo(folderAnak(DriveApp.getRootFolder(), 'Rangkuman Kandidat HCS'));
  } else doc.setName(b.judul);
  const body = doc.getBody();
  body.clear();
  body.setMarginTop(48).setMarginBottom(48).setMarginLeft(56).setMarginRight(56);
  const judul = body.getParagraphs()[0]; judul.setText(b.judul); judul.setHeading(DocumentApp.ParagraphHeading.TITLE);
  const N = DocumentApp.ParagraphHeading.NORMAL;
  if (b.sub) body.appendParagraph(b.sub).setHeading(N).editAsText().setForegroundColor('#66726D');
  (b.bagian || []).forEach(s => {
    body.appendParagraph(s.judul).setHeading(DocumentApp.ParagraphHeading.HEADING1);
    (s.isi || []).forEach(x => {
      if (x.tabel) {
        const t = body.appendTable(x.tabel.map(r => r.map(v => String(v))));
        t.setBorderColor('#C9D0CC');
        if (x.tabel.length > 1 && x.tabel[0].length > 2) { const h = t.getRow(0); for (let i = 0; i < h.getNumCells(); i++) h.getCell(i).setBackgroundColor('#E5F2EE').editAsText().setBold(true); }
        else for (let i = 0; i < t.getNumRows(); i++) t.getRow(i).getCell(0).setBackgroundColor('#F4F5F4').setWidth(170);
      } else if (x.gambar) {
        try {
          const img = body.appendParagraph('').setHeading(N).appendInlineImage(UrlFetchApp.fetch(x.gambar).getBlob());
          const w = img.getWidth(), maks = 420; if (w > maks) img.setHeight(Math.round(img.getHeight() * maks / w)).setWidth(maks);
          if (x.teks) body.appendParagraph(x.teks).setHeading(N).editAsText().setForegroundColor('#97A19C').setFontSize(9);
        } catch (err) { body.appendParagraph('(gambar ' + (x.teks || '') + ' gagal dimuat)'); }
      } else {
        const p = body.appendParagraph(String(x.teks || '')).setHeading(x.sub ? DocumentApp.ParagraphHeading.HEADING3 : N);
        p.editAsText().setForegroundColor(x.sub ? '#155C4C' : '#17201D').setFontSize(x.sub ? 12 : 11).setBold(!!x.tebal || !!x.sub);
      }
    });
  });
  doc.saveAndClose();
  return { ok: true, id: doc.getId(), url: doc.getUrl() };
}
