// Salinan dari app/src/data.js (cekEmail) — ubah keduanya bersamaan.
export const EMAIL_DOMAIN = ['gmail.com', 'googlemail.com', 'yahoo.com', 'yahoo.co.id', 'ymail.com', 'hotmail.com', 'outlook.com', 'outlook.co.id', 'live.com', 'icloud.com', 'momiasi.id', 'momiasi.com', 'littlemommies.id'];
export const EMAIL_TLD_SALAH = ['con', 'cmo', 'cm', 'cpm', 'comm', 'coom', 'ocm', 'vom', 'xom', 'om', 'c', 'co.od', 'id.co', 'og', 'ogr', 'nett', 'nte'];
function jarakEdit(a: string, b: string): number {
  const d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } }
  return d[b.length];
}
/** '' bila email wajar; selain itu pesan kesalahan yang bisa langsung ditampilkan. */
export function cekEmail(raw: unknown): string {
  const e = String(raw || '').trim().toLowerCase();
  if (!e) return 'Email wajib diisi.';
  if (!/^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(e) || /\.\.|^\.|\.@|@-|-\./.test(e)) return 'Format email tidak valid. Contoh: nama@gmail.com';
  const [lokal, dom] = e.split('@');
  if (EMAIL_DOMAIN.includes(dom)) return '';
  const saran = ((d?: string) => d && `${lokal}@${d}`)(EMAIL_DOMAIN.map(d => [d, jarakEdit(dom, d)] as [string, number]).filter(([d, n]) => n <= 2 && dom.length >= 6 && d.split('.')[0] !== dom).sort((a, b) => a[1] - b[1])[0]?.[0]);
  if (saran) return `Sepertinya ada salah ketik. Maksud Anda ${saran}?`;
  const tld = dom.split('.').slice(1).join('.'), akhir = dom.split('.').pop() || '';
  if (EMAIL_TLD_SALAH.includes(akhir) || EMAIL_TLD_SALAH.includes(tld)) return `Akhiran ".${akhir}" sepertinya salah ketik (misalnya .com). Periksa lagi email Anda.`;
  return '';
}
