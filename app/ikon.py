"""Buat ikon tab browser & ikon layar utama HP dari simbol di assets/logo-full.png. Jalankan sekali kalau logo berubah."""
import pathlib, struct, zlib
A = pathlib.Path(__file__).parent / 'assets'

def baca(path):
    d, p, z = path.read_bytes(), 8, b''
    while p < len(d):
        n, t = struct.unpack('>I4s', d[p:p + 8]); b = d[p + 8:p + 8 + n]; p += 12 + n
        if t == b'IHDR': w, h, bit, jenis, *_ = struct.unpack('>IIBBBBB', b); assert (bit, jenis) == (8, 6)
        if t == b'IDAT': z += b
    r, s, prev, rows = zlib.decompress(z), w * 4, bytearray(w * 4), []
    for y in range(h):
        f, c = r[y * (s + 1)], bytearray(r[y * (s + 1) + 1:(y + 1) * (s + 1)])
        for i in range(s):
            a, b, e = c[i - 4] if i > 3 else 0, prev[i], prev[i - 4] if i > 3 else 0
            if f == 1: c[i] = c[i] + a & 255
            elif f == 2: c[i] = c[i] + b & 255
            elif f == 3: c[i] = c[i] + (a + b) // 2 & 255
            elif f == 4:
                q = a + b - e; pa, pb, pc = abs(q - a), abs(q - b), abs(q - e)
                c[i] = c[i] + (a if pa <= pb and pa <= pc else b if pb <= pc else e) & 255
        rows.append(c); prev = c
    return w, h, rows

def tulis(path, n, px):
    raw = b''.join(b'\0' + bytes(v for x in range(n) for v in px[y * n + x]) for y in range(n))
    ch = lambda t, b: struct.pack('>I', len(b)) + t + b + struct.pack('>I', zlib.crc32(t + b))
    path.write_bytes(b'\x89PNG\r\n\x1a\n' + ch(b'IHDR', struct.pack('>IIBBBBB', n, n, 8, 6, 0, 0, 0)) + ch(b'IDAT', zlib.compress(raw, 9)) + ch(b'IEND', b''))

w, h, rows = baca(A / 'logo-full.png')
BATAS = 215  # simbol ada di kiri kolom ini; sisanya tulisan
pts = [(x, y) for y in range(232) for x in range(BATAS) if rows[y][x * 4 + 3] > 20]
x0, x1, y0, y1 = min(p[0] for p in pts), max(p[0] for p in pts), min(p[1] for p in pts), max(p[1] for p in pts)
print('simbol', x0, y0, x1, y1)
alpha = {(x, y): rows[y][x * 4 + 3] for x, y in pts}
WARNA = (0x42, 0xB2, 0x9A)

def ikon(nama, n, tebal, isi, bg=None):
    """tebal: garis ditambah sekian px (skala logo) supaya terbaca di ukuran kecil; isi: porsi bidang yang dipakai simbol."""
    a = alpha
    if tebal:
        a = {}
        off = [(i, j) for i in range(-tebal, tebal + 1) for j in range(-tebal, tebal + 1) if i * i + j * j <= tebal * tebal]
        for (x, y), v in alpha.items():
            for i, j in off:
                if a.get((x + i, y + j), 0) < v: a[x + i, y + j] = v
    sisi = (max(x1 - x0, y1 - y0) + 1 + 2 * tebal) / isi
    ox, oy, k, SS = (x0 + x1) / 2 - sisi / 2, (y0 + y1) / 2 - sisi / 2, sisi / n, 8
    px = []
    for Y in range(n):
        for X in range(n):
            v = sum(a.get((round(ox + (X + (i + .5) / SS) * k), round(oy + (Y + (j + .5) / SS) * k)), 0) for i in range(SS) for j in range(SS)) / SS / SS / 255
            px.append((*(round(c * v + 255 * (1 - v)) for c in WARNA), 255) if bg else (*WARNA, round(v * 255)))
    tulis(A / nama, n, px)

ikon('favicon-32.png', 32, 4, 1)
ikon('favicon-192.png', 192, 2, 1)
ikon('apple-touch-icon.png', 180, 0, .68, True)
