#!/usr/bin/env python3
"""Tạo hình công trình cho game: game/art/congtrinh.webp + game/art/hinh.js.
- Công trình cũ: cắt từ tools/art/goc/atlas.png (bộ LPC, xem CREDITS.md).
- 4 công trình mới: tách nền hồng khỏi thietke/*.png (Gemini), thu về cùng cỡ điểm ảnh với bộ cũ.
- Icon: nếu có thietke/icon-app.png hoặc thietke/icon-giaodien.png thì cắt luôn.
Chạy: python3 tools/art/cat-hinh.py"""
import json, os
import numpy as np
from PIL import Image, ImageDraw
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
P = lambda *a: os.path.join(G, *a)
atlas = Image.open(P('tools/art/goc/atlas.png')).convert('RGBA')
meta = json.load(open(P('tools/art/goc/atlas.json'), encoding='utf8'))
R, FX = meta['r'], meta['fx']
K = .85 * .92          # 1 điểm ảnh nguồn = K đơn vị bản đồ
cut = lambda n: atlas.crop((R[n][0], R[n][1], R[n][0] + R[n][2], R[n][1] + R[n][3]))

def tach_nen(im):
    """Bỏ nền hồng #FF00FF, trả lại màu thật ở mép và quầng sáng."""
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    key = np.array([255., 0., 255.])
    m = np.minimum(a[..., 0], a[..., 2]) - a[..., 1]
    al = 1 - np.clip((m - 36) / (215 - 36), 0, 1)
    c = (a - (1 - al[..., None]) * key) / np.maximum(al[..., None], .05)
    c = np.clip(c, 0, 255)
    # khử ánh hồng còn sót: xanh dương không vượt quá màu lớn hơn trong hai màu kia
    du = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]
    s = np.clip(du - 12, 0, 255)
    c[..., 2] -= s; c[..., 0] -= s * np.clip(1 - (c[..., 0] - c[..., 2] - s) / 60, 0, 1)   # khói xám thì khử cả đỏ, quầng lửa thì giữ đỏ
    al[al < .06] = 0
    return Image.fromarray(np.dstack([c, al * 255]).astype(np.uint8), 'RGBA')

def do_den(a):
    """Tìm đèn lồng, cửa sổ sáng, lửa trong ảnh gốc. Trả về [x, y, bán kính, màu] theo điểm ảnh gốc."""
    r, g, b, al = [a[..., i].astype(np.int32) for i in range(4)]
    out = []
    for mau, m in (('v', (r > 225) & (g > 140) & (b < 170) & (r - b > 80) & (al > 200)), ('x', (b > 185) & (g > 175) & (r < 150) & (al > 200)),
                   ('d', (r > 215) & (g < 130) & (b < 120) & (al > 200))):
        n = 32; h, w = m.shape[0] // n, m.shape[1] // n
        o = m[:h * n, :w * n].reshape(h, n, w, n).sum((1, 3)); xong = np.zeros_like(o, bool)
        for y, x in zip(*np.unravel_index(np.argsort(-o, axis=None), o.shape)):
            if xong[y, x] or o[y, x] < 45: continue
            y0, y1, x0, x1 = max(0, y - 1), min(h, y + 2), max(0, x - 1), min(w, x + 2)
            v = np.where(xong[y0:y1, x0:x1], 0, o[y0:y1, x0:x1]); xong[y0:y1, x0:x1] = True
            yy, xx = np.nonzero(m[y0 * n:y1 * n, x0 * n:x1 * n])
            out.append([x0 * n + xx.mean(), y0 * n + yy.mean(), 60 + 2.2 * float(v.sum()) ** .5, mau])
    return sorted(out, key=lambda e: -e[2])[:12]

def moi(ten, rong, chan, lat=False, khoi=()):
    """Công trình Gemini -> (ảnh, neo x, neo y, hiệu ứng). lat = lật gương. khoi = [x ống khói, y miệng ống, màu, trái, phải]
    theo điểm ảnh gốc: xóa khói vẽ sẵn phía trên miệng ống, game tự vẽ khói bay."""
    a = np.asarray(tach_nen(Image.open(P('thietke', ten + '.png')))).copy()
    for x, y, _, t, p in khoi: a[:y, t:p, 3] = 0
    if lat: a = a[:, ::-1].copy()
    im = Image.fromarray(a, 'RGBA'); bb = im.getchannel('A').point(lambda v: 255 if v > 90 else 0).getbbox(); im = im.crop(bb)
    w = round(rong / K); tl = w / im.width
    # thu nhỏ với alpha nhân sẵn để mép không viền
    p = np.asarray(im).astype(np.float32); p[..., :3] *= p[..., 3:] / 255
    chs = [Image.fromarray(p[..., i]).resize((w, round(im.height * tl)), Image.LANCZOS) for i in range(4)]
    q = np.dstack([np.asarray(c) for c in chs]); al = np.clip(q[..., 3:], 0, 255)
    q[..., :3] = q[..., :3] * 255 / np.maximum(al, 1)
    al = np.where(al > 200, 255, np.where(al < 20, 0, al))
    q = np.clip(np.dstack([np.clip(q[..., :3], 0, 255) * 1.06, al]), 0, 255)
    im = Image.fromarray(q.astype(np.uint8), 'RGBA'); ax, ay = im.width / 2, im.height * chan
    X = lambda x: round(((x - bb[0]) * tl - ax) * K); Y = lambda y: round(((y - bb[1]) * tl - ay) * K)
    e = {'sang': [[X(x), Y(y), round(r * tl * K), m] for x, y, r, m in do_den(a)]}
    if khoi: e['khoi'] = [[X(1024 - x if lat else x), Y(y), m] for x, y, m, *_ in khoi]
    return im, ax, ay, e

def bang_tin():
    im = Image.new('RGBA', (150, 160)); d = ImageDraw.Draw(im); X, Y = 75, 150
    f = lambda c, x, y, w, h: d.rectangle([X + x, Y + y, X + x + w - 1, Y + y + h - 1], fill=c)
    for s in (-46, 38):
        f('#2e1d12', s, -92, 10, 92); f('#5a3a22', s + 2, -92, 6, 92); f('#3b2616', s, -40, 10, 4)
    f('#2e1d12', -54, -108, 108, 10); f('#7a4a26', -52, -106, 104, 6); f('#9b6234', -56, -112, 112, 5)
    f('#2e1d12', -44, -96, 88, 58)
    for i in range(4): f('#7c5230' if i % 2 else '#8a5c36', -42, -94 + i * 14, 84, 13)
    for x, y, c in ((-34, -88, '#efe3c2'), (-8, -85, '#e6d7ad'), (18, -89, '#f2e8cf')):
        f('#3d2817', x + 1, y + 2, 20, 28); f(c, x, y, 20, 28); f('#c0392b', x + 8, y, 4, 4)
        for l in range(4): f('#8a7350', x + 3, y + 8 + l * 5, 8 if l == 3 else 14, 2)
    return im

def thanh_dan():
    t, c = cut('tomb').crop((0, 2, R['tomb'][2], R['tomb'][3])), cut('crys').crop((0, 0, 60, 61)); im = Image.new('RGBA', (max(t.width, c.width) + 8, t.height + 34))
    im.alpha_composite(c, ((im.width - c.width) // 2, 0)); im.alpha_composite(t, ((im.width - t.width) // 2, 34)); return im

H = {}   # tên -> (ảnh, tỉ lệ, neo x, neo y)
for k, f in FX.items():
    H[k] = (cut('b_' + k), K, f['a'][0], f['a'][1] - 24 / K)
t = cut('tworld'); H['tree'] = (t, .62, t.width / 2, t.height - 30 / .62)
b = bang_tin(); H['board'] = (b, .9, 75, 150 - 10)
b = thanh_dan(); H['altar'] = (b, 1.0, b.width / 2, b.height - 12)
# Công trình Gemini: id: (file, rộng theo đơn vị bản đồ, vị trí chân tính từ trên, lật gương, khói).
# Lật gương để cửa quay về phía quảng trường. Chưa có file thì giữ hình cũ.
GEMINI = {
    'hall': ('toathichinh', 290, .84), 'tree': ('caythegioi', 270, .84), 'board': ('bangtin', 150, .84),
    'food': ('quanan', 245, .82, True, [(385, 163, 'g', 340, 560)]), 'tavern': ('quanruou', 245, .82, False, [(457, 143, 'g', 420, 620)]),
    'inn': ('nhatro', 250, .82, True, [(342, 135, 'g', 318, 480), (733, 285, 'g', 705, 890)]),
    'temple': ('dientho', 225, .84, True), 'altar': ('thanhdan', 185, .78),
    'shop': ('tiemthuoc', 215, .82, True, [(420, 163, 'g', 385, 540), (507, 700, 'p', 0, 0)]),
    'eq': ('shoptrangbi', 220, .82, False, [(427, 176, 'g', 395, 560)]), 'smith': ('loren', 225, .84, False, [(615, 116, 'd', 560, 860)]),
    'market': ('cho', 245, .80), 'aca': ('hocvien', 215, .86), 'train': ('tapluyen', 235, .78, True),
    'bank': ('nganhang', 225, .82, True), 'library': ('thuvien', 205, .86, True), 'spring': ('suoinuoc', 215, .76), 'stele': ('biada', 180, .84)}
HU = {}
for k, (f, *ts) in GEMINI.items():
    if not os.path.exists(P('thietke', f + '.png')): print('chưa có', f + '.png'); continue
    im, ax, ay, HU[k] = moi(f, *ts); H[k] = (im, K, ax, ay); FX.pop(k, None)
    if k in ('bank', 'library', 'spring', 'stele'):
        g = np.asarray(im).astype(np.float32); y = g[..., :3] @ np.array([.3, .59, .11])
        g = np.dstack([y * .62 + 14, y * .62 + 15, y * .66 + 22, g[..., 3]])
        H[k + '_khoa'] = (Image.fromarray(np.clip(g, 0, 255).astype(np.uint8), 'RGBA'), K, ax, ay)
for i in range(5): f = cut(f'fire{i}'); f = f.crop((0, 4, f.width, f.height - 4)); H[f'lua{i}'] = (f, .85, f.width / 2, f.height)

W, x, y, hh, out = 1500, 0, 0, 0, {}
sheet = Image.new('RGBA', (W, 4000))
for n, (im, k, ax, ay) in sorted(H.items(), key=lambda e: -e[1][0].height):
    if x + im.width + 2 > W: x, y, hh = 0, y + hh + 2, 0
    sheet.paste(im, (x, y)); out[n] = [x, y, im.width, im.height, round(k, 4), round(ax, 1), round(ay, 1)]
    x += im.width + 2; hh = max(hh, im.height)
sheet = sheet.crop((0, 0, W, y + hh))
os.makedirs(P('game/art'), exist_ok=True)
sheet.save(P('game/art/congtrinh.webp'), quality=93, alpha_quality=100, method=6)

# hiệu ứng động: toạ độ tính từ chân công trình, theo đơn vị bản đồ
hu = dict(HU)
for k, f in FX.items():
    o = {}
    if 'glow' in f: o['sang'] = [[round((g[0] + g[2] / 2) * K), round((g[1] + g[3] / 2) * K + 24), round(max(g[2], g[3]) * K), 'v'] for g in f['glow']]
    if 'fire' in f: o['lua'] = [[round(a * K), round(-b * K + 26), c] for a, b, c in f['fire']]
    if 'smoke' in f: o['khoi'] = [[round(a * K), round(b * K + 24), c] for a, b, c in f['smoke']]
    if o: hu[k] = o
with open(P('game/art/hinh.js'), 'w', encoding='utf8') as f:
    f.write('// Tạo tự động bởi tools/art/cat-hinh.py, đừng sửa tay.\n// tên: [x, y, rộng, cao, tỉ lệ, neo x, neo y]\nexport const HINH = {\n')
    f.write(',\n'.join(f'  {n}: {json.dumps(v)}' for n, v in sorted(out.items()))); f.write('\n};\n')
    f.write('// hiệu ứng: sang (đèn đêm) [x, y, bán kính, v = vàng, x = xanh, d = đỏ], lua [x, y, cỡ], khoi [x, y, màu]\nexport const HIEU_UNG = ' + json.dumps(hu) + ';\n')

# ---- icon giao diện: một ảnh lưới 4 cột × 3 hàng trên nền hồng ----
TEN_ICON = ['vang', 'da', 'ngay', 'dem', 'thosan', 'xaydung', 'kho', 'caidat', 'nguyenlieu', 'khoa', 'nangcap', 'thitran']
co = os.path.exists(P('thietke/icon-giaodien.png'))
if co:
    a = tach_nen(Image.open(P('thietke/icon-giaodien.png'))); cw, ch, N = a.width / 4, a.height / 3, 96
    s = Image.new('RGBA', (N * 4, N * 3))
    for i in range(12):
        o = a.crop((round(i % 4 * cw), round(i // 4 * ch), round((i % 4 + 1) * cw), round((i // 4 + 1) * ch)))
        o = o.crop(o.getchannel('A').point(lambda v: 255 if v > 60 else 0).getbbox()); o.thumbnail((N - 8, N - 8), Image.LANCZOS)
        s.paste(o, (i % 4 * N + (N - o.width) // 2, i // 4 * N + (N - o.height) // 2))
    s.save(P('game/art/icon.webp'), lossless=True)
open(P('game/art/hinh.js'), 'a', encoding='utf8').write('// thứ tự icon trong art/icon.webp (lưới 4 × 3); rỗng = chưa có hình, dùng icon tạm\nexport const ICON = ' + json.dumps(TEN_ICON if co else []) + ';\n')

# ---- icon ứng dụng ----
if os.path.exists(P('thietke/icon-app.png')): app = Image.open(P('thietke/icon-app.png')).convert('RGB')
else:  # tạm: Bia đá dũng cảm trên nền tối
    yy, xx = np.mgrid[0:1024, 0:1024]; d = np.clip(np.hypot(xx - 512, yy - 470) / 700, 0, 1)[..., None]
    app = Image.fromarray((np.array([104, 40, 34]) * (1 - d) + np.array([18, 12, 14]) * d).astype(np.uint8)).convert('RGBA')
    t = tach_nen(Image.open(P('thietke/biada.png'))).crop((250, 70, 770, 590)).resize((1024, 1024), Image.LANCZOS)
    app.alpha_composite(t); app = app.convert('RGB')
q = min(app.size); app = app.crop(((app.width - q) // 2, (app.height - q) // 2, (app.width + q) // 2, (app.height + q) // 2))
for n in (180, 192, 512): app.resize((n, n), Image.LANCZOS).save(P(f'game/art/app-{n}.png'), optimize=True)
print('congtrinh.webp', sheet.size, os.path.getsize(P('game/art/congtrinh.webp')) // 1024, 'KB')
