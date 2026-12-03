// Momiasi HCS · karyawan mengganti email login sendiri.
// Konfirmasi dengan password saat ini (email sistem belum bisa dipakai untuk link verifikasi).
// Email langsung berganti di akun login dan profil; HC mendapat notifikasi sebagai jejak.
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';
import { cekEmail } from '../_shared/email.ts';

const H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Content-Type': 'application/json' };
const out = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: H });
const URL_ = Deno.env.get('SUPABASE_URL')!;
const admin = createClient(URL_, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: H });
  if (req.method !== 'POST') return out({ error: 'Metode tidak didukung' }, 405);
  try {
    const jwt = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
    const { data: { user } } = await admin.auth.getUser(jwt);
    if (!user?.email) return out({ error: 'Sesi berakhir, silakan login ulang' }, 401);
    const { data: prof } = await admin.from('profiles').select('data, role, akun').eq('id', user.id).single();
    if (!prof || prof.akun !== 'aktif') return out({ error: 'Akun tidak aktif' }, 403);
    // akun HC wajib sudah lolos OTP
    const hc = ['admin', 'superadmin'].includes(prof.role) || prof.data?.jabatan === 'HCGA Manager';
    let aal = '';
    try { aal = JSON.parse(atob(jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).aal; } catch (_) { /* token tidak terbaca */ }
    if (hc && aal !== 'aal2') return out({ error: 'Masuk ulang dan masukkan kode OTP dulu' }, 403);

    const b = await req.json();
    const email = String(b.email || '').trim().toLowerCase(), password = String(b.password || '');
    const salah = cekEmail(email);
    if (salah) return out({ error: salah }, 400);
    if (email === user.email.toLowerCase()) return out({ error: 'Email baru sama dengan email sekarang' }, 400);
    if (!password) return out({ error: 'Masukkan password Anda saat ini' }, 400);

    // cek password tanpa menyentuh sesi yang sedang dipakai
    const cek = createClient(URL_, Deno.env.get('SUPABASE_ANON_KEY')!, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error: pe } = await cek.auth.signInWithPassword({ email: user.email, password });
    if (pe) return out({ error: /invalid/i.test(pe.message) ? 'Password salah' : /rate|many/i.test(pe.message) ? 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.' : pe.message }, 400);

    const { data: dipakai } = await admin.from('profiles').select('id').eq('data->>email', email).neq('id', user.id).maybeSingle();
    if (dipakai) return out({ error: 'Email ini sudah dipakai akun lain' }, 409);
    const { error: ue } = await admin.auth.admin.updateUserById(user.id, { email, email_confirm: true });
    if (ue) return out({ error: /already|exists|registered/i.test(ue.message) ? 'Email ini sudah dipakai akun lain' : ue.message }, 400);
    const lama = prof.data?.email || user.email;
    const { error: de } = await admin.from('profiles').update({ data: { ...prof.data, email } }).eq('id', user.id);
    if (de) { await admin.auth.admin.updateUserById(user.id, { email: user.email, email_confirm: true }); return out({ error: de.message }, 500); }

    const { data: hcs } = await admin.from('profiles').select('id').in('role', ['admin', 'superadmin']).eq('akun', 'aktif').neq('id', user.id);
    if (hcs?.length) await admin.from('notifs').insert(hcs.map(h => { const nid = crypto.randomUUID().slice(0, 10);
      return { id: nid, data: { id: nid, userId: h.id, text: `${prof.data?.nama || 'Karyawan'} mengganti email login dari ${lama} ke ${email}`, link: '#/pengaturan?tab=karyawan', t: Date.now(), read: false } }; }));
    return out({ ok: true, email });
  } catch (e) {
    return out({ error: String((e as Error).message || e) }, 500);
  }
});
