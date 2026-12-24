// Cắt hình Gemini (nền hồng #FF00FF), ô 96 × 96. Chạy: node tools/art/cat-trangbi.mjs [tên file ra, ví dụ icon-trangbi78]
// thietke/icon-trangbi.png (4 × 3: kiếm, cung, trượng, khiên, thương, mũ, áo giáp, quần, găng, dây chuyền, nhẫn, đai) → game/art/icon-trangbi.webp
// thietke/icon-vukhi6.jpeg (5 × 1: kiếm, cung, trượng, khiên, thương bậc 6) → game/art/icon-vukhi6.webp
// thietke/icon-giap6.jpeg (5 × 1, nền xanh lá: áo, quần, găng, dây chuyền, nhẫn bậc 6) → game/art/icon-giap6.webp
// thietke/icon-trangbi78.jpeg (5 × 3, nền xanh lá: hàng 1 vũ khí Nguyệt Thực, hàng 2 vũ khí Diệt Thế, hàng 3 giáp và trang sức Nguyệt Thực) → game/art/icon-trangbi78.webp
// thietke/icon-thuoc.jpeg (3 × 3: thuốc hồi máu, tốc độ, sức mạnh, phòng ngự, may mắn, huy chương Danh vọng, ba quả trứng) → game/art/icon-thuoc.webp
// thietke/icon-nhiemvu.jpeg (3 × 1: cuộn giấy, rương đóng, rương mở) → game/art/icon-nhiemvu.webp
// thietke/icon-diemdanh.jpeg (3 × 1: Tinh thể cộng điểm, hộp quà, con dấu tích) → game/art/icon-diemdanh.webp
// thietke/icon-thanhtuu.jpeg (4 × 2: huy chương đồng, bạc, vàng, kim cương; bốn nhóm thành tựu) → game/art/icon-thanhtuu.webp
// thietke/icon-cuahang.jpeg (2 × 2: Thuốc tính cách, bản cao cấp, Sách triệu hồi Anh hùng, Huyền thoại) → game/art/icon-cuahang.webp
// thietke/thu-cung.jpeg (3 × 5: sói, rùa, cú, mèo, thỏ; đứng, chạy, chạy) → game/art/thucung.webp, cùng hàng cùng tỉ lệ, chân ở đáy ô
// thietke/icon-da.png (2 × 1: đá cường hóa, Đá Ánh Sáng) → game/art/icon-da.webp
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '../playwright.mjs';
const goc = new URL('../../', import.meta.url), doc = (t, duoi = 'png') => `data:image/${duoi};base64,` + readFileSync(new URL('thietke/' + t + '.' + duoi, goc)).toString('base64');
// dùng chung hàm tách nền và thu nhỏ với cat-hinh.mjs
const ma = readFileSync(new URL('./cat-hinh.mjs', import.meta.url), 'utf8').replaceAll('\r\n', '\n'), i = ma.indexOf('  const K = .85'), j = ma.indexOf('  // Tìm đèn lồng');
const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e); process.exit(1); });
const kq = await p.evaluate(`(async () => {${ma.slice(i, j)}
  // Quầng sáng quanh Đá Ánh Sáng lẫn màu nền hồng: tô lại thành nền, từ mép nửa phải vào tới viền nâu của viên đá.
  const boQuang = async src => {
    const im = new Image(); im.src = src; await im.decode(); const w = im.width, h = im.height, c = vai(w, h), g = c.getContext('2d'); g.drawImage(im, 0, 0); const o = g.getImageData(0, 0, w, h), d = o.data, qua = new Uint8Array(w * h), hang = [];
    const xet = (x, y) => { const p = (y * w + x) * 4; if (x < w / 2 || y < 0 || x >= w || y >= h || qua[y * w + x]) return; qua[y * w + x] = 1; if ((d[p] + d[p + 2]) / 2 - d[p + 1] < 18 && d[p] < 235) return; d[p] = d[p + 2] = 255; d[p + 1] = 0; hang.push([x, y]); };
    for (let y = 0; y < h; y++) xet(w - 1, y); while (hang.length) { const [x, y] = hang.pop(); xet(x + 1, y); xet(x - 1, y); xet(x, y + 1); xet(x, y - 1); }
    g.putImageData(o, 0, 0); return c.toDataURL('image/png');
  };
  // nền xanh lá, như trong cat-quai.mjs
  const tachXanh = ({ w, h, d }) => { for (let i = 0; i < d.length; i += 4) { const m = Math.max(d[i], d[i + 2]); let al = 1 - kep((d[i + 1] - m - 24) / 170, 0, 1); if (al < .08) al = 0; const q = Math.max(al, .1); d[i + 1] = Math.min(m, kep((d[i + 1] - (1 - al) * 250) / q, 0, 255)); d[i + 3] = al * 255; } return { w, h, d }; };
  // hình có màu tím, hồng: chỉ tách nền ở sát viền, bên trong giữ nguyên màu
  const tachVien = a => {
    const { w, h } = a, cu = Uint8ClampedArray.from(a.d), nen = new Uint8Array(w * h), gan = new Uint8Array(w * h), R = 4; for (let i = 0; i < w * h; i++) nen[i] = cu[i * 4] > 225 && cu[i * 4 + 1] < 45 && cu[i * 4 + 2] > 225 ? 1 : 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (nen[y * w + x]) for (let j = Math.max(0, y - R); j <= Math.min(h - 1, y + R); j++) for (let i = Math.max(0, x - R); i <= Math.min(w - 1, x + R); i++) gan[j * w + i] = 1;
    const b = tachNen(a); for (let i = 0; i < w * h; i++) if (!gan[i]) for (let k = 0; k < 4; k++) b.d[i * 4 + k] = cu[i * 4 + k]; return b;
  };
  const luoi = async (src, cot, hang, tach = tachNen) => {
    const N = 96, a = tach(await nap(src)), c = vai(cot * N, hang * N), g = c.getContext('2d'), w = Math.floor(a.w / cot), h = Math.floor(a.h / hang);
    for (let i = 0; i < cot * hang; i++) {
      let o = cat(a, i % cot * w, Math.floor(i / cot) * h, w, h); o = cat(o, ...vien(o, 60)); const t = (N - 8) / Math.max(o.w, o.h);
      o = thuNho(o, Math.round(o.w * t), Math.round(o.h * t)); g.putImageData(new ImageData(o.d, o.w, o.h), i % cot * N + (N - o.w >> 1), Math.floor(i / cot) * N + (N - o.h >> 1));
    } return c.toDataURL('image/webp', .95);
  };
  const thu = async src => {
    const N = 96, a = tachNen(await nap(src)), c = vai(3 * N, 5 * N), g = c.getContext('2d'), w = Math.floor(a.w / 3), h = Math.floor(a.h / 5);
    for (let j = 0; j < 5; j++) {
      const ds = [0, 1, 2].map(i => { const o = cat(a, i * w, j * h, w, h), v = vien(o, 60); return { o: cat(o, ...v), day: v[1] + v[3] }; }), t = (N - 6) / Math.max(...ds.flatMap(({ o }) => [o.w, o.h])), day = Math.max(...ds.map(d => d.day));
      ds.forEach((d, i) => { const o = thuNho(d.o, Math.round(d.o.w * t), Math.round(d.o.h * t)); g.putImageData(new ImageData(o.d, o.w, o.h), i * N + (N - o.w >> 1), Math.round((j + 1) * N - 3 - o.h - (day - d.day) * t)); });
    } return c.toDataURL('image/webp', .95);
  };
  return { 'icon-trangbi.webp': await luoi(${JSON.stringify(doc('icon-trangbi'))}, 4, 3), 'icon-vukhi6.webp': await luoi(${JSON.stringify(doc('icon-vukhi6', 'jpeg'))}, 5, 1), 'icon-giap6.webp': await luoi(${JSON.stringify(doc('icon-giap6', 'jpeg'))}, 5, 1, tachXanh), 'icon-trangbi78.webp': await luoi(${JSON.stringify(doc('icon-trangbi78', 'jpeg'))}, 5, 3, tachXanh), 'icon-thuoc.webp': await luoi(${JSON.stringify(doc('icon-thuoc', 'jpeg'))}, 3, 3), 'thucung.webp': await thu(${JSON.stringify(doc('thu-cung', 'jpeg'))}), 'icon-nhiemvu.webp': await luoi(${JSON.stringify(doc('icon-nhiemvu', 'jpeg'))}, 3, 1), 'icon-diemdanh.webp': await luoi(${JSON.stringify(doc('icon-diemdanh', 'jpeg'))}, 3, 1), 'icon-thanhtuu.webp': await luoi(${JSON.stringify(doc('icon-thanhtuu', 'jpeg'))}, 4, 2), 'icon-cuahang.webp': await luoi(${JSON.stringify(doc('icon-cuahang', 'jpeg'))}, 2, 2, tachVien), 'icon-da.webp': await luoi(await boQuang(${JSON.stringify(doc('icon-da'))}), 2, 1) };
})()`);
for (const t in kq) if (!process.argv[2] || t === process.argv[2] + '.webp') { const d = Buffer.from(kq[t].split(',')[1], 'base64'); writeFileSync(new URL('game/art/' + t, goc), d); console.log(t, d.length >> 10, 'KB'); } await b.close();
