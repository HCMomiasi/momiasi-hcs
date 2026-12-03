/* ===== OTP (verifikasi 2 langkah) =====
   Wajib untuk akun yang bisa melihat data seluruh karyawan: Admin, Super Admin, dan HCGA Manager.
   Prototype hanya meniru alurnya (kode 6 angka apa pun diterima); versi online memakai TOTP Supabase
   dan server menolak akses HC dari sesi yang belum lolos OTP. */
const perluOtp = u => !!u && (['admin', 'superadmin'].includes(u.role) || u.jabatan === 'HCGA Manager');
let OTP = { uid: null, mode: 'masuk', qr: '', secret: '', factorId: '' };   // mode: pasang | masuk
const kodeInput = () => `<div class="f"><label for="otpkode">Kode 6 angka</label><input id="otpkode" name="kode" class="otpk num" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" placeholder="000000" autofocus></div>`;
function vOtp() {
  const u = user(OTP.uid);
  if (!OTP.uid || !u.id) return `<div class="auth"><div class="authbox"><div class="lw" style="width:150px">${LOGO()}</div><h1 style="margin-top:22px">Sesi berakhir</h1><p class="muted">Silakan masuk lagi.</p><a class="btn" href="#/login">Ke halaman masuk</a></div></div>`;
  const keluar = `<a class="link" href="#" data-act="otp-keluar" style="text-align:center">Keluar</a>`;
  if (OTP.mode === 'pasang') return `<div class="auth"><form class="authbox wide" data-form="otp" novalidate>
    <div class="lw" style="width:150px">${LOGO()}</div>
    <h1 style="margin-top:22px">Aktifkan verifikasi 2 langkah</h1>
    <p class="muted" style="margin:4px 0 18px">Akun ${esc(ROLES[u.role] || 'HC')} bisa membuka data seluruh karyawan, jadi selain password, masuk juga butuh kode dari HP Anda. Cukup diatur sekali.</p>
    <ol class="otpstep">
      <li><b>Pasang aplikasi authenticator di HP</b><span>Google Authenticator atau Microsoft Authenticator, gratis di Play Store / App Store.</span></li>
      <li><b>Pindai kode QR ini dari aplikasi</b><span>Tekan tombol + lalu "Scan a QR code".</span>
        <div class="otpqr">${OTP.qr ? `<img src="${esc(OTP.qr)}" alt="Kode QR untuk aplikasi authenticator" width="168" height="168">` : '<div class="otpqr-ph">Contoh<br>kode QR</div>'}
        <div><span class="muted" style="font-size:12.5px">Tidak bisa memindai? Ketik kunci ini di aplikasi:</span><code class="otpsec" data-noi18n>${esc((OTP.secret || '').replace(/(.{4})/g, '$1 ').trim())}</code><button type="button" class="btn sm" data-act="otp-salin">Salin kunci</button></div></div></li>
      <li><b>Masukkan kode 6 angka yang muncul di aplikasi</b>${kodeInput()}</li>
    </ol>
    <div id="formErr"></div>
    <div class="form"><button class="btn primary" style="height:42px">Aktifkan & masuk</button>${keluar}</div>
  </form></div>`;
  return `<div class="auth"><form class="authbox" data-form="otp" novalidate>
    <div class="lw" style="width:150px">${LOGO()}</div>
    <h1 style="margin-top:22px">Masukkan kode verifikasi</h1>
    <p class="muted" style="margin:4px 0 18px">Buka aplikasi authenticator di HP Anda, lalu ketik 6 angka untuk Momiasi HCS (${esc(u.email)}).</p>
    <div class="form">${kodeInput()}<div id="formErr"></div>
    <button class="btn primary" style="height:42px">Masuk</button>
    <p class="muted" style="text-align:center;margin:4px 0 0;font-size:13px">HP hilang atau ganti HP? Minta Super Admin lain menekan <b>Reset OTP</b> di akun Anda.</p>${keluar}</div>
  </form></div>`;
}
const otpErr = m => { const el = $('#formErr'); if (el) el.innerHTML = `<div class="alert">${m}</div>`; };
const otpKode = fd => (fd.get('kode') || '').replace(/\D/g, '');
/* prototype: tiru alur (kode apa pun yang 6 angka) */
let otpMulai = u => {
  S.otp = S.otp || {};
  OTP = { uid: u.id, mode: S.otp[u.id] ? 'masuk' : 'pasang', qr: '', secret: 'JBSW Y3DP EHPK 3PXP JBSW Y3DP EHPK 3PXP'.replace(/ /g, ''), factorId: '' };
  go('#/otp');
};
let otpCek = async kode => {
  if (kode.length !== 6) return otpErr('Kode harus 6 angka.');
  const u = user(OTP.uid);
  S.otp[u.id] = S.otp[u.id] || Date.now();
  S.persona = u.role === 'superadmin' ? 'superadmin' : 'admin'; S.meId = u.id; S.loggedIn = true; OTP.uid = null; save(); go('#/'); toast(`Selamat datang, ${u.nama.split(' ')[0]}`);
};
let otpReset = async u => { if (S.otp) delete S.otp[u.id]; rerender(); toast(`OTP ${u.nama} direset. Saat masuk berikutnya, ia akan diminta memindai QR baru.`); };
const OTP_ACT = {
  'otp-keluar': () => { OTP.uid = null; ACT.logout(); },
  'otp-salin': () => { const s = OTP.secret || ''; navigator.clipboard?.writeText(s).then(() => toast('Kunci disalin'), () => toast('Salin manual kunci di atas')); },
  'otp-reset': d => { const u = user(d.id); modal(`Reset OTP ${esc(u.nama)}?`, `<p style="margin:0">Pakai ini bila HP ${esc(u.nama.split(' ')[0])} hilang atau ganti HP. Saat masuk berikutnya, ia diminta memindai kode QR baru. Pastikan permintaan ini benar dari orangnya (telepon atau tanya langsung).</p>`, 'Reset OTP', () => { otpReset(u); }, true); }
};
const OTP_FORMS = { otp: async fd => { const b = $('#view form, #bare form')?.querySelector('button.primary'); if (b) b.disabled = true; try { await otpCek(otpKode(fd)); } finally { if (b && b.isConnected) b.disabled = false; } } };
document.addEventListener('input', e => { if (e.target.id === 'otpkode') { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6); if (e.target.value.length === 6) e.target.form.requestSubmit(); } });
