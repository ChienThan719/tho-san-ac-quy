#!/usr/bin/env python3
"""Tạo CREDITS.md và game/data/nguon.js từ danh sách nguồn trong tools/art/goc/atlas.json."""
import json, os
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); P = lambda *a: os.path.join(G, *a)
TG_LPC = next(l for l in open(P('CREDITS-cu.md'), encoding='utf8').read().split('## Thợ săn: Universal LPC')[1].splitlines() if 'Tác giả' in l).split(':** ')[1]
c = [dict(ten=a, tg=b, gp=g, link=l) for a, b, g, l in json.load(open(P('tools/art/goc/atlas.json'), encoding='utf8'))['cred']]
c += [dict(ten='Thợ săn và trang bị: Universal LPC Spritesheet Character Generator', tg=TG_LPC, gp='CC-BY-SA 3.0 / OGA-BY 3.0 / GPL 3.0 (tùy từng lớp)', link='github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator'),
      dict(ten='Font Baloo 2 và Nunito', tg='Ek Type (Baloo 2); Vernon Adams, Cyreal, Jacques Le Bailly (Nunito)', gp='SIL Open Font License 1.1', link='fonts.google.com'),
      dict(ten='Icon trang bị: 496 pixel art icons for medieval/fantasy RPG', tg='Henrique Lazarini (7Soul1)', gp='CC0', link='opengameart.org/content/496-pixel-art-icons-for-medievalfantasy-rpg'),
      dict(ten='Icon trang bị: Roguelike/RPG Items', tg='Joe Williamson (@JoeCreates)', gp='CC-BY-SA 3.0', link='opengameart.org/content/roguelikerpg-items'),
      dict(ten='18 công trình, 8 đồ trang trí, 10 chân dung thợ săn, 2 quái Rừng Sương, 6 nguyên liệu, icon ứng dụng, 12 icon giao diện, ảnh thư ký Linh và 5 icon thanh lệnh', tg='Chủ dự án tạo bằng Google Gemini cho game này', gp='dùng riêng cho game này, phi thương mại', link='thietke/')]
with open(P('CREDITS.md'), 'w', encoding='utf8') as f:
    f.write('# Ghi nguồn\n\nHình và chữ dùng trong Thợ Săn Ác Quỷ. Tạo tự động bởi `tools/art/ghi-nguon.py`; danh sách này cũng hiện trong game ở Cài đặt → Ghi nguồn.\n\nHình LPC đã được cắt, ghép và đổi tông màu; bản đã sửa giữ nguyên giấy phép của từng bộ.\n')
    for n in c: f.write(f"\n## {n['ten']}\n\n- **Tác giả:** {n['tg']}\n- **Giấy phép:** {n['gp']}\n- **Nguồn:** {n['link']}\n")
open(P('game/data/nguon.js'), 'w', encoding='utf8').write('// Tạo tự động bởi tools/art/ghi-nguon.py\nexport const NGUON = ' + json.dumps(c, ensure_ascii=False, indent=1) + ';\n')
print(len(c), 'nguon')
