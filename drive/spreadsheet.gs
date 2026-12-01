/**
 * Momiasi HCS → Spreadsheet cadangan (1 file, 1 tab per jenis data). Dipasang dari akun humancapital@momiasi.id.
 * Pasang: script.google.com → New project → tempel → Save → pilih fungsi "pasang" → Run → izinkan.
 * Sengaja proyek terpisah (bukan dari menu Extensions di spreadsheet) supaya kunci tidak terlihat oleh orang yang diberi akses spreadsheet.
 * Data mengalir satu arah: HCS → spreadsheet. Mengubah isi spreadsheet tidak mengubah HCS.
 */
const KUNCI = '__KUNCI__';
const SUMBER = 'https://yfrdbidnkceuvulsccdr.supabase.co/functions/v1/ke-sheet';
const NAMA_FILE = 'Momiasi HCS - Data cadangan';
const ZONA = 'Asia/Jakarta';

function pasang() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('sheet')) {
    const ss = SpreadsheetApp.create(NAMA_FILE);
    ss.setSpreadsheetLocale('id_ID'); ss.setSpreadsheetTimeZone(ZONA);
    p.setProperty('sheet', ss.getId());
  }
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'sinkron') ScriptApp.deleteTrigger(t); });
  isiUlang();
  ScriptApp.newTrigger('sinkron').timeBased().everyMinutes(1).create();
  Logger.log('Siap: ' + SpreadsheetApp.openById(p.getProperty('sheet')).getUrl());
}
/** Salin ulang semua data (aman dijalankan kapan saja; tidak menggandakan baris). */
function isiUlang() { PropertiesService.getScriptProperties().deleteProperty('sejak'); sinkron(); }

function sinkron() {
  const kunci = LockService.getScriptLock();
  if (!kunci.tryLock(5000)) return;
  try {
    const p = PropertiesService.getScriptProperties(), ss = SpreadsheetApp.openById(p.getProperty('sheet'));
    const r = UrlFetchApp.fetch(SUMBER, { method: 'post', contentType: 'application/json', payload: JSON.stringify({ kunci: KUNCI, sejak: p.getProperty('sejak') }), muteHttpExceptions: true });
    const b = JSON.parse(r.getContentText());
    if (!b.ok) throw new Error('HCS: ' + (b.error || r.getResponseCode()));
    // tab terhapus / diganti nama → salin ulang semuanya di putaran berikutnya
    const kurang = p.getProperty('sejak') && b.tab.some(t => !ss.getSheetByName(t.nama));
    b.tab.forEach(t => tulis(ss, t));
    const kosong = ss.getSheets().filter(s => /^(Sheet|Lembar) ?1$|^Sheet1$/.test(s.getName()) && s.getLastRow() === 0);
    if (kosong.length && ss.getSheets().length > 1) ss.deleteSheet(kosong[0]);
    SpreadsheetApp.flush();
    if (kurang) p.deleteProperty('sejak'); else p.setProperty('sejak', b.kini); // hanya maju bila semua tab berhasil ditulis
  } finally { kunci.releaseLock(); }
}

function tulis(ss, t) {
  let sh = ss.getSheetByName(t.nama);
  const n = t.kepala.length;
  if (!sh) {
    sh = ss.insertSheet(t.nama, ss.getSheets().length);
    if (sh.getMaxColumns() < n) sh.insertColumnsAfter(sh.getMaxColumns(), n - sh.getMaxColumns());
    sh.setFrozenRows(1); sh.hideColumns(1);
    sh.getRange(1, 1, 1, n).setFontWeight('bold').setBackground('#E5F2EE');
    t.kepala.forEach((k, i) => { const f = { t: 'General', n: '#,##0', d: 'dd/mm/yyyy', w: 'dd/mm/yyyy hh:mm' }[k[1]]; sh.getRange(2, i + 1, sh.getMaxRows() - 1, 1).setNumberFormat(f); });
  }
  if (sh.getMaxColumns() < n) sh.insertColumnsAfter(sh.getMaxColumns(), n - sh.getMaxColumns());
  const judul = t.kepala.map(k => k[0]);
  if (sh.getRange(1, 1, 1, n).getValues()[0].join('|') !== judul.join('|')) sh.getRange(1, 1, 1, n).setValues([judul]);
  if (!t.baris.length && !t.hapus.length) return;

  const akhir = sh.getLastRow(), ada = {};
  if (akhir > 1) sh.getRange(2, 1, akhir - 1, 1).getValues().forEach((v, i) => { if (v[0] !== '') ada[String(v[0]).replace(/^'/, '')] = i + 2; });
  const baru = [];
  t.baris.forEach(r => {
    const isi = r.map((v, i) => nilai(v, t.kepala[i][1]));
    if (ada[r[0]]) sh.getRange(ada[r[0]], 1, 1, n).setValues([isi]); else baru.push(isi);
  });
  if (baru.length) {
    const mulai = Math.max(akhir, 1) + 1, perlu = mulai + baru.length - 1 - sh.getMaxRows();
    if (perlu > 0) {
      const lama = sh.getMaxRows(); sh.insertRowsAfter(lama, perlu + 200);
      t.kepala.forEach((k, i) => sh.getRange(lama + 1, i + 1, perlu + 200, 1).setNumberFormat({ t: 'General', n: '#,##0', d: 'dd/mm/yyyy', w: 'dd/mm/yyyy hh:mm' }[k[1]]));
    }
    sh.getRange(mulai, 1, baru.length, n).setValues(baru);
  }
  const idBaru = {}; t.baris.forEach(r => { idBaru[r[0]] = 1; });
  t.hapus.forEach(h => { if (ada[h[0]] && !idBaru[h[0]]) sh.getRange(ada[h[0]], n).setValue('Dihapus ' + Utilities.formatDate(new Date(h[1]), ZONA, 'dd/MM/yyyy HH:mm')); });
}
/** Teks selalu ditulis sebagai teks (awalan ') supaya isian karyawan tidak pernah jalan sebagai rumus. */
function nilai(v, j) {
  if (v === '' || v === null || v === undefined) return '';
  if (j === 'n') return Number(v);
  if (j === 'w') return new Date(v);
  if (j === 'd') return Utilities.parseDate(v, ZONA, 'yyyy-MM-dd');
  return "'" + v;
}
