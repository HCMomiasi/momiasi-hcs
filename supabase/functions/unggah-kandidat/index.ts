// Momiasi HCS · kandidat mengunggah screenshot psikotest dari halaman formulir (tanpa login).
// Body: { tok, name, mime, data (base64) } → disimpan di Storage files/kandidat/<id kandidat>/… dan dicatat di uploads.
// Hanya berlaku selama formulir kandidat belum dikirim; maksimal 5 MB per file dan 12 file per kandidat.
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';
import { decodeBase64 } from 'jsr:@std/encoding@1/base64';

const H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Content-Type': 'application/json' };
const out = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: H });
const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const JENIS: Record<string, string> = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'application/pdf': 'pdf' };

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: H });
  try {
    const { tok, name, mime, data } = await req.json();
    if (typeof tok !== 'string' || tok.length < 16) return out({ error: 'Link tidak valid' }, 400);
    if (!JENIS[mime]) return out({ error: 'Format file harus gambar (PNG/JPG) atau PDF' }, 400);
    if (typeof data !== 'string' || data.length > 7_000_000) return out({ error: 'Ukuran file maksimal 5 MB' }, 400);
    const { data: c } = await admin.from('cands').select('id, data').eq('data->berkas->>tok', tok).maybeSingle();
    if (!c) return out({ error: 'Link tidak valid' }, 404);
    if (c.data?.dok?.formulir?.oleh === 'kandidat') return out({ error: 'Formulir sudah dikirim' }, 409);
    const pre = `kandidat/${c.id}/`;
    const { count } = await admin.from('uploads').select('id', { count: 'exact', head: true }).like('path', pre + '%');
    if ((count || 0) >= 12) return out({ error: 'Batas unggahan tercapai, hubungi tim TA' }, 429);
    const { data: f } = await admin.from('fpk').select('owner').eq('id', c.data?.fpkId || '').maybeSingle();
    let owner = f?.owner;
    if (!owner) { const { data: p } = await admin.from('profiles').select('id').eq('role', 'superadmin').limit(1).maybeSingle(); owner = p?.id; }
    if (!owner) return out({ error: 'Penyimpanan belum siap' }, 500);
    const dasar = String(name || 'file').replace(/\.[^.]*$/, '').replace(/[^A-Za-z0-9 _-]+/g, ' ').trim().slice(0, 60) || 'file';
    const nama = `${dasar}.${JENIS[mime]}`, path = `${pre}${crypto.randomUUID().slice(0, 8)}-${nama.replace(/\s+/g, '_')}`;
    const { error: e1 } = await admin.storage.from('files').upload(path, decodeBase64(data), { contentType: mime, upsert: false });
    if (e1) return out({ error: 'Gagal menyimpan file' }, 500);
    const { error: e2 } = await admin.from('uploads').insert({ name: nama, path, owner });
    if (e2) { await admin.storage.from('files').remove([path]); return out({ error: 'Gagal mencatat file' }, 500); }
    return out({ ok: true, path, name: nama });
  } catch (e) {
    return out({ error: String((e as Error).message || e) }, 500);
  }
});
