#!/usr/bin/env python3
"""Tạo CREDITS.md và game/data/nguon.js từ danh sách nguồn trong tools/art/goc/atlas.json và lpc-skin.json (cat-skin.mjs ghi ra)."""
import json, os
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); P = lambda *a: os.path.join(G, *a)
TG_LPC = next(l for l in open(P('CREDITS-cu.md'), encoding='utf8').read().split('## Thợ săn: Universal LPC')[1].splitlines() if 'Tác giả' in l).split(':** ')[1]
c = [dict(ten=a, tg=b, gp=g, link=l) for a, b, g, l in json.load(open(P('tools/art/goc/atlas.json'), encoding='utf8'))['cred']]
c += [dict(ten='Thợ săn và trang bị: Universal LPC Spritesheet Character Generator', tg=TG_LPC, gp='CC-BY-SA 3.0 / OGA-BY 3.0 / GPL 3.0 (tùy từng lớp)', link='github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator'),
      dict(ten='Font Baloo 2 và Nunito', tg='Ek Type (Baloo 2); Vernon Adams, Cyreal, Jacques Le Bailly (Nunito)', gp='SIL Open Font License 1.1', link='fonts.google.com'),
      dict(ten='18 công trình, 8 đồ trang trí, 10 chân dung thợ săn, 15 icon nghề 2, 15 icon nghề 3, 10 icon nghề 4, icon Ngọc Truyền Kỳ, 6 icon vật phẩm nâng trang bị, 5 icon vũ khí và 5 icon giáp, trang sức bậc 6, 5 icon vũ khí và 5 icon giáp, trang sức bậc 7, 5 icon vũ khí bậc 8, 9 loài quái, 6 boss (Núi Lửa, Hư Không, Cự Thú Nuốt Trăng, Cổ Thụ Diệt Thế, Cai Ngục, Chúa Ngục), 6 icon vật phẩm Ngục Sâu, icon Nhựa Diệt Thế, 18 nguyên liệu, 6 tinh chất quái, 4 nguyên liệu Cự Thú, icon Tinh chất và Lõi thế giới, 12 icon trang bị, 2 viên đá, 15 icon kỹ năng, 24 icon món ăn uống, 5 icon thuốc, icon Danh vọng và 3 quả trứng, 8 thú cưng, 3 quái, 9 icon của sự kiện theo mùa, 3 icon nhiệm vụ ngày, 3 icon điểm danh, 8 icon thành tựu, 4 icon Cửa hàng, 32 icon ngoại trang (hình khiên trên người thu nhỏ từ đây), 3 con thú và 12 icon thám hiểm, icon ứng dụng, 12 icon giao diện, ảnh thư ký Linh và 5 icon thanh lệnh', tg='Chủ dự án tạo bằng Google Gemini cho game này', gp='dùng riêng cho game này, phi thương mại', link='thietke/')]
# Skin nghề 2, 3, 4: gộp các bộ cùng giấy phép vào một mục
skin = {}
for n in json.load(open(P('tools/art/goc/lpc-skin.json'), encoding='utf8')):
    m = skin.setdefault(' / '.join(sorted(n['gp'].split(' / '))), (dict(), dict())); m[0].update(dict.fromkeys(n['bo'])); m[1].update(dict.fromkeys(n['tg'].split(', ')))
for i, (gp, (bo, tg)) in enumerate(sorted(skin.items())): c.insert(-2, dict(ten=f"Skin nghề 2, 3, 4 và ngoại trang từ LPC, nhóm {i + 1}: {', '.join(sorted(bo))}", tg=', '.join(tg), gp=gp, link='github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator'))
# Nhạc và tiếng động: tools/am/cat-am.mjs ghi ra nguon.json
c += [dict(ten='Âm thanh: ' + a, tg=b, gp=g, link=l) for a, b, g, l in json.load(open(P('tools/am/nguon.json'), encoding='utf8'))]
with open(P('CREDITS.md'), 'w', encoding='utf8') as f:
    f.write('# Ghi nguồn\n\nHình, chữ, nhạc và tiếng động dùng trong Thợ Săn Ác Quỷ. Tạo tự động bởi `tools/art/ghi-nguon.py`; danh sách này cũng hiện trong game ở Cài đặt → Ghi nguồn.\n\nHình LPC đã được cắt, ghép và đổi tông màu; bản đã sửa giữ nguyên giấy phép của từng bộ. Nhạc và tiếng động đã được cắt, chỉnh to nhỏ và đổi sang mp3.\n')
    for n in c: f.write(f"\n## {n['ten']}\n\n- **Tác giả:** {n['tg']}\n- **Giấy phép:** {n['gp']}\n- **Nguồn:** {n['link']}\n")
open(P('game/data/nguon.js'), 'w', encoding='utf8').write('// Tạo tự động bởi tools/art/ghi-nguon.py\nexport const NGUON = ' + json.dumps(c, ensure_ascii=False, indent=1) + ';\n')
print(len(c), 'nguon')
