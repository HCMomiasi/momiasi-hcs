// Momiasi HCS · event Google Calendar + link Google Meet untuk interview online.
// Dikirim ke Google Apps Script milik humancapital@momiasi.id (konfigurasi sama dengan "ke-drive").
// Dua jalur:
//  - HC (login): { aksi: 'simpan' | 'batal', id?, meet? (link tetap dari Pengaturan TA), judul, deskripsi, mulai, selesai, tamu[] } → { id, meet, url }
//  - Kandidat (tanpa login, dari halaman konfirmasi): { tok } → server membaca status undangan:
//      hadir → kandidat ditambahkan sebagai tamu; tolak / jadwal_ulang → event dibatalkan.
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

const H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Content-Type': 'application/json' };
const out = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: H });
const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const EMAIL = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;
const WAKTU = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:00\+07:00$/;

async function google(body: Record<string, unknown>) {
  const { data: cfg } = await admin.from('private_config').select('value').eq('key', 'drive').single();
  const c = cfg?.value;
  if (!c?.url) throw new Error('Koneksi Google belum diatur HC');
  const r = await fetch(c.url, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ kunci: c.kunci, ...body }) });
  const g = await r.json().catch(() => ({ error: 'Respon Google tidak valid (' + r.status + ')' }));
  if (!g.ok) throw new Error(/kalender is not defined|base64|Invalid argument|Argumen tidak valid|Utilities/i.test(g.error || '') ? 'Apps Script belum diperbarui untuk Google Calendar' : /Calendar is not defined/.test(g.error || '') ? 'Google Calendar API belum ditambahkan di Services Apps Script' : 'Google Calendar: ' + (g.error || 'gagal'));
  return g;
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: H });
  try {
    const b = await req.json();

    if (typeof b.tok === 'string') {
      if (b.tok.length < 16) return out({ error: 'Link tidak valid' }, 400);
      const { data: rows } = await admin.from('cands').select('data').filter('data->invites', 'cs', JSON.stringify([{ tok: b.tok }])).limit(1);
      const d = rows?.[0]?.data, i = d?.invites?.find((x: { tok?: string }) => x.tok === b.tok);
      if (!i) return out({ error: 'Link tidak valid' }, 404);
      if (!i.cal?.id) return out({ ok: true, lewat: 'tanpa event' });
      if (i.status === 'hadir' && EMAIL.test(d.email || '')) await google({ kal: 'tamu', id: i.cal.id, email: d.email });
      else if (i.status === 'tolak' || i.status === 'jadwal_ulang') await google({ kal: 'batal', id: i.cal.id });
      return out({ ok: true });
    }

    const jwt = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
    const { data: { user } } = await admin.auth.getUser(jwt);
    if (!user) return out({ error: 'Sesi berakhir, silakan login ulang' }, 401);
    const { data: p } = await admin.from('profiles').select('role, akun').eq('id', user.id).single();
    if (!p || !['admin', 'superadmin'].includes(p.role) || p.akun !== 'aktif') return out({ error: 'Hanya tim HC' }, 403);

    if (b.aksi === 'batal') {
      if (typeof b.id !== 'string' || !b.id) return out({ error: 'Event tidak valid' }, 400);
      return out(await google({ kal: 'batal', id: b.id }));
    }
    if (b.aksi !== 'simpan') return out({ error: 'Aksi tidak valid' }, 400);
    if (!WAKTU.test(b.mulai || '') || !WAKTU.test(b.selesai || '')) return out({ error: 'Waktu tidak valid' }, 400);
    const tamu = Array.isArray(b.tamu) ? b.tamu.filter((e: unknown) => typeof e === 'string' && EMAIL.test(e)).slice(0, 10) : [];
    const meet = typeof b.meet === 'string' && /^https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}$/.test(b.meet) ? b.meet : '';
    const g = await google({ kal: 'simpan', id: typeof b.id === 'string' ? b.id : '', meet, judul: String(b.judul || 'Interview').slice(0, 200),
      deskripsi: String(b.deskripsi || '').slice(0, 2000), mulai: b.mulai, selesai: b.selesai, tamu });
    return out({ ok: true, id: g.id, meet: g.meet, url: g.url });
  } catch (e) {
    return out({ error: String((e as Error).message || e) }, 502);
  }
});
