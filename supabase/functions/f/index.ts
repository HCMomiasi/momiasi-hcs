// Momiasi HCS · link pendek lampiran: hcga.momiasi.com/f/<kode> → halaman itu memanggil fungsi ini (tanpa login).
// Kode acak 10 karakter per berkas (uploads.kode). Mengembalikan URL bertanda tangan berumur pendek;
// link pendeknya sendiri permanen karena URL baru dibuat setiap kali dibuka.
// Dokumen karyawan yang dipindah ke Google Drive HC (doc / drive_id terisi) tidak pernah dilayani di sini.
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

const H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
const out = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: H });
const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const TIPE: Record<string, string> = { jpg: 'gambar', jpeg: 'gambar', png: 'gambar', webp: 'gambar', gif: 'gambar', heic: 'gambar', pdf: 'pdf' };

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: H });
  const k = new URL(req.url).searchParams.get('k') || '';
  if (!/^[A-Za-z0-9]{10}$/.test(k)) return out({ error: 'Link tidak valid' }, 400);
  const { data: up } = await admin.from('uploads').select('name, path, doc, drive_id').eq('kode', k).maybeSingle();
  if (!up || up.doc || up.drive_id) return out({ error: 'File tidak ditemukan' }, 404);
  const [lihat, unduh] = await Promise.all([
    admin.storage.from('files').createSignedUrl(up.path, 600),
    admin.storage.from('files').createSignedUrl(up.path, 600, { download: up.name })]);
  if (lihat.error || unduh.error) return out({ error: 'File tidak ditemukan' }, 404);
  const ext = (up.name.split('.').pop() || '').toLowerCase();
  return out({ nama: up.name, tipe: TIPE[ext] || 'lain', url: lihat.data.signedUrl, unduh: unduh.data.signedUrl });
});
