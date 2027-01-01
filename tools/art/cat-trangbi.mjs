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
// thú cưng: xem cat-mua.mjs
// thietke/thu-thamhiem.jpeg (3 × 3: cáo, gấu, quạ; đứng, chạy, chạy) → game/art/thu-thamhiem.webp, cắt như thú cưng
// thietke/icon-thamhiem.jpeg (4 × 3: năm nơi thám hiểm, sách EXP, túi vàng, kiện hàng, mắt tinh, rương đóng, rương mở, bản đồ) → game/art/icon-thamhiem.webp
// thietke/cong-thanh.jpeg (3 × 2: hàng 1 cổng nhìn chéo, hàng 2 nhìn thẳng; nguyên, nứt, vỡ) → game/art/cong-thanh.webp, 4 cột: thêm cột cuối là cổng mở (chỉ còn hai trụ). Số cỡ ở CONG_HINH trong ui/vevaythanh.js
// thietke/icon-vaythanh.jpeg (4 × 3, nền xanh lá: trăng máu, khiên giáo, cổng đóng, cổng vỡ, tháp canh, rương đóng, rương mở, sổ tay, nắng, mưa, sương, giông) → game/art/icon-vaythanh.webp
// thietke/icon-dot19.jpeg (3 × 2, nền xanh lá: mũ, đai Cự Thú; túi vàng, rương đá quý, chồng sách, búa đe của bốn sự kiện cuối tuần) → game/art/icon-dot19.webp
// thietke/icon-ruong.jpeg (3 × 3, nền xanh lá: rương Tiếp tế, Ngoại trang, Thú cưng đóng; ba rương đó mở; Vải Lụa, móc áo, ngôi sao bộ sưu tập) → game/art/icon-ruong.webp
// thietke/icon-ngoaitrang1.jpeg (nền hồng), icon-ngoaitrang2.jpeg (nền xanh lá), 4 × 4: mỗi hàng một bộ ngoại trang, cột ngọc, áo, phụ kiện, khiên → game/art/icon-ngoaitrang1.webp, icon-ngoaitrang2.webp; xong chạy lại cat-skin.mjs vì hình khiên trên người lấy từ đây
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
  // quầng sáng vàng vẽ trên nền hồng thì ám hồng: trong khung [x, y, rộng, cao] (tính theo phần của ảnh) đổi lại thành vàng, mờ dần ra ngoài
  const quangVang = (a, k) => {
    for (let y = Math.floor(k[1] * a.h); y < (k[1] + k[3]) * a.h; y++) for (let x = Math.floor(k[0] * a.w); x < (k[0] + k[2]) * a.w; x++) {
      const i = (y * a.w + x) * 4, d = a.d, r = d[i]; if (r > 165 && r - d[i + 1] > 30 && d[i + 2] > d[i + 1] * .6 && d[i + 2] < r + 20) { d[i + 1] = Math.max(d[i + 1], r * .78); d[i + 2] = d[i + 1] * .55; } if (r > 120 && d[i + 3] < 235) d[i + 3] = Math.max(0, d[i + 3] - 75) * 1.46;
    } return a;
  };
  const thu = async (src, hang = 5, quang) => {
    const N = 96, a = tachNen(await nap(src)); if (quang) quangVang(a, quang); const c = vai(3 * N, hang * N), g = c.getContext('2d'), w = Math.floor(a.w / 3), h = Math.floor(a.h / hang);
    for (let j = 0; j < hang; j++) {
      const ds = [0, 1, 2].map(i => { const o = cat(a, i * w, j * h, w, h), v = vien(o, 60); return { o: cat(o, ...v), day: v[1] + v[3] }; }), t = (N - 6) / Math.max(...ds.flatMap(({ o }) => [o.w, o.h])), day = Math.max(...ds.map(d => d.day));
      ds.forEach((d, i) => { const o = thuNho(d.o, Math.round(d.o.w * t), Math.round(d.o.h * t)); g.putImageData(new ImageData(o.d, o.w, o.h), i * N + (N - o.w >> 1), Math.round((j + 1) * N - 3 - o.h - (day - d.day) * t)); });
    } return c.toDataURL('image/webp', .95);
  };
  // ánh sáng vàng, đỏ vẽ trên nền xanh lá thì ám xanh: điểm nào xanh lấn hơn đỏ thì kéo xanh xuống, chỗ mờ thì mờ thêm
  const boXanh = a => { const d = a.d; for (let i = 0; i < d.length; i += 4) if (d[i + 3] && d[i + 1] > d[i] * .86 && d[i + 1] > d[i + 2] + 18 && d[i + 3] < 250) { d[i + 1] = d[i] * .8; d[i + 3] = d[i + 3] * .8; } return a; };
  const cong = async src => {
    const a = tachNen(await nap(src)), w = Math.floor(a.w / 3), h = Math.floor(a.h / 2), t = 288 / w, W = 288, H = Math.round(h * t), c = vai(4 * W, 2 * H), g = c.getContext('2d');
    for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { const o = cat(a, i % 3 * w, j * h, w, h); if (i === 3) for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) { const u = x / w * 416, v = y / h * 416; if (j ? u < (v > 298 ? 92 : 88) || u > (v > 298 ? 325 : 328) : u < 120 || u > 315 || u < 126 && v < 193 || u < 130 && v > 342 || u > 288 && v < 78 || u > 304 && v > 222) continue; o.d[(y * o.w + x) * 4 + 3] = 0; } const n = thuNho(o, W, H); g.putImageData(new ImageData(n.d, n.w, n.h), i * W, j * H); }
    return c.toDataURL('image/webp', .95);
  };
  return { 'icon-ngoaitrang1.webp': await luoi(${JSON.stringify(doc('icon-ngoaitrang1', 'jpeg'))}, 4, 4), 'icon-ngoaitrang2.webp': await luoi(${JSON.stringify(doc('icon-ngoaitrang2', 'jpeg'))}, 4, 4, a => boXanh(tachXanh(a))), 'icon-ruong.webp': await luoi(${JSON.stringify(doc('icon-ruong', 'jpeg'))}, 3, 3, a => boXanh(tachXanh(a))), 'icon-dot19.webp': await luoi(${JSON.stringify(doc('icon-dot19', 'jpeg'))}, 3, 2, a => boXanh(tachXanh(a))), 'icon-trangbi.webp': await luoi(${JSON.stringify(doc('icon-trangbi'))}, 4, 3), 'icon-vukhi6.webp': await luoi(${JSON.stringify(doc('icon-vukhi6', 'jpeg'))}, 5, 1), 'icon-giap6.webp': await luoi(${JSON.stringify(doc('icon-giap6', 'jpeg'))}, 5, 1, tachXanh), 'icon-trangbi78.webp': await luoi(${JSON.stringify(doc('icon-trangbi78', 'jpeg'))}, 5, 3, tachXanh), 'icon-thuoc.webp': await luoi(${JSON.stringify(doc('icon-thuoc', 'jpeg'))}, 3, 3), 'icon-nhiemvu.webp': await luoi(${JSON.stringify(doc('icon-nhiemvu', 'jpeg'))}, 3, 1), 'icon-diemdanh.webp': await luoi(${JSON.stringify(doc('icon-diemdanh', 'jpeg'))}, 3, 1), 'icon-thanhtuu.webp': await luoi(${JSON.stringify(doc('icon-thanhtuu', 'jpeg'))}, 4, 2), 'icon-cuahang.webp': await luoi(${JSON.stringify(doc('icon-cuahang', 'jpeg'))}, 2, 2, tachVien), 'thu-thamhiem.webp': await thu(${JSON.stringify(doc('thu-thamhiem', 'jpeg'))}, 3, [0, 2 / 3, 1, 1 / 3]), 'icon-thamhiem.webp': await luoi(${JSON.stringify(doc('icon-thamhiem', 'jpeg'))}, 4, 3, a => quangVang(tachNen(a), [.25, 1 / 3, .25, 1 / 3])), 'cong-thanh.webp': await cong(${JSON.stringify(doc('cong-thanh', 'jpeg'))}), 'icon-vaythanh.webp': await luoi(${JSON.stringify(doc('icon-vaythanh', 'jpeg'))}, 4, 3, a => boXanh(tachXanh(a))), 'icon-da.webp': await luoi(await boQuang(${JSON.stringify(doc('icon-da'))}), 2, 1) };
})()`);
for (const t in kq) if (!process.argv[2] || t === process.argv[2] + '.webp') { const d = Buffer.from(kq[t].split(',')[1], 'base64'); writeFileSync(new URL('game/art/' + t, goc), d); console.log(t, d.length >> 10, 'KB'); } await b.close();
