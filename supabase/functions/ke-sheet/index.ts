// Momiasi HCS · sumber data untuk spreadsheet cadangan. Dipanggil Apps Script milik HC tiap menit dengan kunci rahasia
// (private_config 'sheet'); mengembalikan baris yang berubah sejak `sejak`. Hanya membaca, tanpa gaji & nilai (lihat peta.js).
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';
import { TAB, konteks, kepala, baris } from './peta.js';

const out = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { 'Content-Type': 'application/json' } });
const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const hash = async (s: string) => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
async function semua(q: (a: number, b: number) => any) {
  const rows: any[] = [];
  for (let a = 0; ; a += 1000) { const { data, error } = await q(a, a + 999); if (error) throw error; rows.push(...data); if (data.length < 1000) return rows; }
}

Deno.serve(async req => {
  if (req.method !== 'POST') return out({ error: 'Metode tidak didukung' }, 405);
  try {
    const { kunci, sejak } = await req.json().catch(() => ({}));
    const { data: cfg } = await admin.from('private_config').select('value').eq('key', 'sheet').maybeSingle();
    const benar = cfg?.value?.kunci;
    if (!benar || typeof kunci !== 'string') return out({ error: 'Akses ditolak' }, 403);
    const [a, b] = await Promise.all([hash(kunci), hash(benar)]);
    let beda = 0; a.forEach((x, i) => { beda |= x ^ b[i]; });
    if (beda) return out({ error: 'Akses ditolak' }, 403);

    const kini = new Date().toISOString();
    // tumpang tindih 2 menit: transaksi yang baru selesai tidak terlewat (penulisan di sheet idempoten per ID)
    const dari = sejak && !isNaN(Date.parse(sejak)) ? new Date(Date.parse(sejak) - 120000).toISOString() : '1970-01-01T00:00:00Z';
    const [hasil, hapus] = await Promise.all([
      Promise.all(TAB.map(t => semua((x, y) => admin.from(t.tbl).select('id, data, created_at, updated_at').gte('updated_at', dari).order('created_at').order('id').range(x, y)))),
      semua((x, y) => admin.from('sheet_hapus').select('tbl, row_id, at').gte('at', dari).order('at').range(x, y))]);
    let ctx = konteks({});
    if (hasil.some(r => r.length)) {
      const [users, vehicles, rooms, fpk] = await Promise.all([
        semua((x, y) => admin.from('profiles').select('id, data').order('id').range(x, y)), semua((x, y) => admin.from('vehicles').select('id, data').order('id').range(x, y)),
        admin.from('settings').select('data').eq('key', 'rooms').maybeSingle().then(r => r.data?.data || []), semua((x, y) => admin.from('fpk').select('id, data').order('id').range(x, y))]);
      ctx = konteks({ users: users.map(r => ({ ...r.data, id: r.id })), vehicles: vehicles.map(r => ({ ...r.data, id: r.id })), rooms, fpk: fpk.map(r => ({ ...r.data, id: r.id })) });
    }
    return out({ ok: true, kini, tab: TAB.map((t, i) => ({ nama: t.nama, kepala: kepala(t), baris: hasil[i].map(r => baris(t, r, ctx)),
      hapus: hapus.filter(h => h.tbl === t.tbl).map(h => [h.row_id, Date.parse(h.at)]) })) });
  } catch (e) {
    console.error(e);
    return out({ error: 'Gagal membaca data' }, 500);
  }
});
