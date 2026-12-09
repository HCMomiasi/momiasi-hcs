// Momiasi HCS · offering letter berkop → PDF di Drive HC (lewat Apps Script humancapital@momiasi.id).
// Dipanggil kandidat setelah menandatangani ({ tok }) atau tim HC dari halaman kandidat ({ cid }).
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';
import { encodeBase64 } from 'jsr:@std/encoding@1/base64';

const H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Content-Type': 'application/json' };
const out = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: H });
const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const LOGO_URL = 'https://hcga.momiasi.com/kop-logo.jpg';   // logo kop (docs/kop-logo.jpg)
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const tglPanjang = (s: string) => { const [y, m, d] = s.split('-').map(Number); return `${d} ${BULAN[m - 1]} ${y}`; };
const rp = (n: number) => 'Rp' + Math.round(n || 0).toLocaleString('id-ID');
const b64 = (u?: string) => (typeof u === 'string' && /^data:image\/(png|jpeg);base64,/.test(u) ? u.split(',')[1] : '');
const KET = ['Pemberitahuan mengenai keputusan pembaharuan kontrak kepada perusahaan selambat-lambatnya 30 hari sebelum kontrak berakhir.', 'Ketika kontrak berakhir kompensasi dan benefit yang didapatkan dapat dinegosiasikan kembali kepada perusahaan dengan melihat performance karyawan selama masa kontrak sebelumnya.', 'Apabila mengundurkan diri sebelum masa kontrak berakhir maka akan dikenakan penalti senilai (sisa kontrak x total gaji perbulan).', 'Apabila dikemudian hari ada perselisihan antara kedua belah pihak yang tidak diatur dalam surat perjanjian ini maka diselesaikan dengan cara musyawarah.'];

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: H });
  try {
    const b = await req.json();
    let q;
    if (typeof b.tok === 'string' && b.tok.length >= 16) q = admin.from('cands').select('id, data').eq('data->offer->>tok', b.tok);
    else {
      const jwt = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
      const { data: { user } } = await admin.auth.getUser(jwt);
      if (!user) return out({ error: 'Sesi berakhir, silakan login ulang' }, 401);
      const { data: p } = await admin.from('profiles').select('role, akun').eq('id', user.id).single();
      if (!p || !['admin', 'superadmin'].includes(p.role) || p.akun !== 'aktif') return out({ error: 'Hanya tim HC' }, 403);
      q = admin.from('cands').select('id, data').eq('id', String(b.cid || ''));
    }
    const { data: c } = await q.maybeSingle();
    if (!c) return out({ error: 'Kandidat tidak ditemukan' }, 404);
    const o = c.data.offer;
    if (!o || o.resp !== 'terima' || !o.ttd) return out({ error: 'Offering belum ditandatangani kandidat' }, 409);
    if (b.tok && o.pdf) return out({ ok: true, id: o.pdf.id, url: o.pdf.url });   // kandidat hanya memicu sekali

    const { data: f } = await admin.from('fpk').select('data').eq('id', c.data.fpkId).maybeSingle();
    const { data: sets } = await admin.from('settings').select('key, data').in('key', ['taOffer', 'taTtd']);
    const set = Object.fromEntries((sets || []).map(r => [r.key, r.data]));
    const k = { perusahaan: 'MOMIASI INDONESIA', alamat: 'Jl. Moch. Ramdan No. 54, Regol, Kota Bandung', kota: 'Bandung', ttdNama: 'Sri Ayu Roswadina N.W', ttdJabatan: 'HCGA Momiasi', email: 'humancapital@momiasi.id', wa: '+62 813-8119-1021', waktuKerja: "Senin - Jum'at pukul 08.00 - 16.00 WIB", ketentuan: KET, ...(set.taOffer || {}), ...(o.kop || {}) };
    const posisi = f?.data?.jabatan || '', nama = c.data.nama, pokok = o.gajiPokok ?? o.gaji ?? 0, tjab = o.tunjJabatan || 0, tunj = (o.tunjHarian || 0) * (o.hariKerja || 0), benefit: string[] = Array.isArray(o.benefit) ? o.benefit : o.benefit ? [o.benefit] : [], periode = o.periode ?? o.durasi;
    const tgl = o.tglSurat || new Date((o.sentAt || Date.now()) + 7 * 3600e3).toISOString().slice(0, 10);
    const ttd = set.taTtd || {};
    const isi = {
      perusahaan: k.perusahaan, alamat: k.alamat, kotaTgl: `${k.kota}, ${tglPanjang(tgl)}`, nama, posisi,
      pembuka: [`Selamat kepada ${nama} yang lolos sampai dengan tahap akhir dalam proses rekrutmen posisi ${posisi}. Kami dengan senang hati menyambut anda untuk bergabung dengan Momiasi Indonesia.`, `Berikut kami sampaikan terkait penawaran kerja pada posisi ${posisi} sebagai berikut:`],
      syarat: [['Nama', nama], ['Posisi', posisi], ['Status', o.statusPeg || ''], ['Waktu Kerja', o.waktuKerja || k.waktuKerja], ['Gaji', rp(pokok + tjab + tunj)], ...(periode ? [['Periode', `${periode} Bulan`]] : []), ['Waktu Mulai Bekerja', o.mulai ? tglPanjang(o.mulai) : 'on confirmation']],
      kompensasi: [['Gaji Pokok', rp(pokok)], ...(tjab ? [['Tunjangan Jabatan', rp(tjab)]] : []), ...(tunj ? [['Tunjangan makan dan transport', `${rp(o.tunjHarian)} x ${o.hariKerja} = ${rp(tunj)}`]] : []), ...(tjab || tunj ? [['Total Gaji (Gross)', rp(pokok + tjab + tunj)]] : []), ...(benefit.length ? [['Benefit', benefit.join('\n')]] : [])],
      ketentuan: o.ketentuan || k.ketentuan,
      penutup: [`Harap tinjau kembali penawaran yang diberikan dalam surat ini. Apabila terdapat pertanyaan lebih lanjut terkait penawaran pekerjaan ini silahkan menghubungi contact person kami HCGA melalui email ${k.email} atau whatsapp ${k.wa}.`, 'Bila ditemukan di kemudian hari kesalahan terhadap penerbitan Surat Penawaran Kerja ini, maka dari pihak perusahaan akan membuat penyesuaian ulang sebagaimana mestinya.', 'Terima kasih atas perhatiannya, kami tunggu kehadiranmu dalam tim.'],
      ttdNama: k.ttdNama, ttdJabatan: k.ttdJabatan, jobdesk: o.jobdesk || f?.data?.jobdesc || [],
    };

    const LOGO = encodeBase64(new Uint8Array(await (await fetch(LOGO_URL)).arrayBuffer()));
    const { data: cfg } = await admin.from('private_config').select('value').eq('key', 'drive').single();
    const g0 = cfg?.value;
    if (!g0?.url) return out({ error: 'Koneksi Google belum diatur HC' }, 503);
    const r = await fetch(g0.url, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ kunci: g0.kunci, doc: 'offering', judul: `Offering Letter ${nama} - ${posisi}`, lama: o.pdf?.id || o.pdfLama || '', isi,
        logo: LOGO, ttdHc: b64(ttd.ttd), stempel: b64(ttd.stempel), ttdKandidat: b64(o.ttd) }) });
    const g = await r.json().catch(() => ({ error: 'Respon Google tidak valid (' + r.status + ')' }));
    if (!g.ok) {
      console.error('offering gagal:', r.status, String(g.error || '').slice(0, 500));
      return out({ error: /offering is not defined|base64|Invalid argument|Argumen tidak valid|Utilities/i.test(g.error || '') ? 'Apps Script belum diperbarui untuk offering letter' : 'Google Docs: ' + (g.error || 'gagal') }, 502);
    }
    const pdf = { id: g.id, url: g.url, at: Date.now() };
    const { data: c2 } = await admin.from('cands').select('data').eq('id', c.id).single();
    if (c2?.data?.offer) { const d = c2.data; d.offer = { ...d.offer, pdf }; delete d.offer.pdfLama; await admin.from('cands').update({ data: d }).eq('id', c.id); }
    return out({ ok: true, id: g.id, url: g.url });
  } catch (e) {
    return out({ error: String((e as Error).message || e) }, 500);
  }
});
