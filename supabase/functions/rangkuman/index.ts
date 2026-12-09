// Momiasi HCS · rangkuman kandidat (penilaian Interview HR, formulir, psikotest, Interview user) → Google Docs di Drive HC.
// Isi disusun di HCS oleh tim HC; fungsi ini memeriksa peran, mengganti path screenshot dengan URL sementara,
// lalu meneruskan ke Google Apps Script milik humancapital@momiasi.id (konfigurasi sama dengan "ke-drive").
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

const H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Content-Type': 'application/json' };
const out = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: H });
const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
type Isi = { teks?: string; tebal?: number; sub?: number; tabel?: string[][]; gambar?: string };

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: H });
  try {
    const jwt = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
    const { data: { user } } = await admin.auth.getUser(jwt);
    if (!user) return out({ error: 'Sesi berakhir, silakan login ulang' }, 401);
    const { data: p } = await admin.from('profiles').select('role, akun').eq('id', user.id).single();
    if (!p || !['admin', 'superadmin'].includes(p.role) || p.akun !== 'aktif') return out({ error: 'Hanya tim HC' }, 403);

    const b = await req.json();
    if (JSON.stringify(b).length > 200_000) return out({ error: 'Rangkuman terlalu besar' }, 400);
    const { data: c } = await admin.from('cands').select('data').eq('id', String(b.cid || '')).maybeSingle();
    if (!c) return out({ error: 'Kandidat tidak ditemukan' }, 404);
    const teksData = JSON.stringify(c.data);
    const bagian = await Promise.all((Array.isArray(b.bagian) ? b.bagian : []).slice(0, 20).map(async (s: { judul?: string; isi?: Isi[] }) => ({
      judul: String(s.judul || '').slice(0, 120),
      isi: await Promise.all((Array.isArray(s.isi) ? s.isi : []).slice(0, 80).map(async (x: Isi) => {
        if (typeof x.gambar === 'string') {
          if (!teksData.includes(JSON.stringify(x.gambar))) return { teks: '(gambar tidak valid)' };   // hanya berkas milik kandidat ini
          const { data: u } = await admin.storage.from('files').createSignedUrl(x.gambar, 600);
          return u ? { gambar: u.signedUrl, teks: String(x.teks || '') } : { teks: '(gambar tidak ditemukan)' };
        }
        if (Array.isArray(x.tabel)) return { tabel: x.tabel.slice(0, 60).map(r => (Array.isArray(r) ? r : []).slice(0, 8).map(v => String(v ?? '').slice(0, 3000))) };
        return { teks: String(x.teks ?? '').slice(0, 10000), tebal: x.tebal ? 1 : 0, sub: x.sub ? 1 : 0 };
      })) })));

    const { data: cfg } = await admin.from('private_config').select('value').eq('key', 'drive').single();
    const g0 = cfg?.value;
    if (!g0?.url) return out({ error: 'Koneksi Google belum diatur HC' }, 503);
    const r = await fetch(g0.url, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ kunci: g0.kunci, doc: 'rangkuman', id: typeof b.id === 'string' ? b.id : '', judul: String(b.judul || 'Rangkuman kandidat').slice(0, 200), sub: String(b.sub || '').slice(0, 300), bagian }) });
    const g = await r.json().catch(() => ({ error: 'Respon Google tidak valid (' + r.status + ')' }));
    if (!g.ok) console.error('rangkuman gagal:', r.status, String(g.error || '').slice(0, 500));
    if (!g.ok) return out({ error: /rangkuman is not defined|base64|Invalid argument|Argumen tidak valid|Utilities/i.test(g.error || '') ? 'Apps Script belum diperbarui untuk rangkuman Google Docs' : 'Google Docs: ' + (g.error || 'gagal') }, 502);
    return out({ ok: true, id: g.id, url: g.url });
  } catch (e) {
    return out({ error: String((e as Error).message || e) }, 500);
  }
});
