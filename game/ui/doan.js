// Ba con thú thám hiểm trên bản đồ: lúc nghỉ thì quanh quẩn trước Tòa thị chính, lên đường thì nối đuôi nhau chạy ra cổng nam, về thì từ cổng chạy vào.
// Chỉ là phần nhìn, không ghi vào bản lưu.
import { duongDi, CONG } from '../logic/duong.js';
import { dangDi, moTH } from '../logic/thamhiem.js';

const NHA = [{ x: 1272, y: 764 }, { x: 1330, y: 800 }, { x: 1510, y: 772 }], CO = [44, 54, 42], anh = new Image(); anh.src = 'art/thu-thamhiem.webp';   // 3 × 3 ô 96: đứng, chạy, chạy
let ds = [], cu = null, di = false, luc = 0;
const veNha = o => Object.assign(o, { x: NHA[o.i].x, y: NHA[o.i].y, mat: o.i === 2 ? -1 : 1, duong: [], cho: 0, chay: false, nghi: 2 + Math.random() * 6, an: di });

// Gọi mỗi lần vẽ thị trấn; trả về những con đang thấy được
export function buocDoan(S, T, tinh) {
  if (!moTH(S)) { cu = null; ds = []; return ds; }
  const dt = T - luc, d = dangDi(S); luc = T;
  if (cu !== S || dt > 2 || tinh && d !== di) { cu = S; di = d; ds = NHA.map((_, i) => veNha({ i })); }   // vừa mở game, khôi phục bản lưu hoặc xem chỗ khác quay lại
  else if (d !== di) { di = d; for (const o of ds) { if (!di && o.an) Object.assign(o, { x: CONG.x, y: CONG.y }); o.duong = duongDi(o, di ? CONG : NHA[o.i]); o.cho = o.i * .45; o.nhanh = 165; o.an = false; } }
  if (!tinh) for (const o of ds) buoc(o, Math.min(.1, Math.max(0, dt)));
  return ds.filter(o => !o.an);
}
function buoc(o, dt) {
  if (o.an) return; if (o.cho > 0) { o.cho -= dt; return; }
  if (!o.duong.length) {
    if (di) { o.an = true; return; } if (o.chay) { o.chay = false; o.nghi = 3 + Math.random() * 7; } if ((o.nghi -= dt) > 0) return;
    o.duong = [{ x: NHA[o.i].x + (Math.random() - .5) * 56, y: NHA[o.i].y + (Math.random() - .5) * 22 }]; o.nhanh = 42;
  }
  let q = o.nhanh * dt; o.chay = true;
  while (q > 0 && o.duong.length) { const p = o.duong[0], dx = p.x - o.x, dy = p.y - o.y, k = Math.hypot(dx, dy); if (Math.abs(dx) > 3) o.mat = dx > 0 ? 1 : -1; if (k <= q) { o.x = p.x; o.y = p.y; o.duong.shift(); q -= k; } else { o.x += dx / k * q; o.y += dy / k * q; q = 0; } }
}
const bay = o => o.i === 2 && o.chay ? 13 : 0;   // quạ bay thấp
export function veCon(g, o, T) {
  if (!anh.complete || !anh.naturalWidth) return; const c = CO[o.i], cot = o.chay ? 1 + Math.floor(T / (o.nhanh > 100 ? .12 : .2) + o.i * .5) % 2 : 0;
  g.fillStyle = '#0005'; g.beginPath(); g.ellipse(o.x, o.y, c * .34, c * .1, 0, 0, 7); g.fill();
  g.save(); g.translate(o.x, o.y + 2 - bay(o)); g.scale(o.mat, 1); g.imageSmoothingEnabled = true; g.drawImage(anh, cot * 96, o.i * 96, 96, 96, -c / 2, -c, c, c); g.restore();
}
// Chỗ chiếc đèn bão của Quạ, để ban đêm có quầng sáng; null là không thấy
export function denBao() { const o = ds[2]; return o && !o.an ? { x: o.x + o.mat * (o.chay ? 2 : 13), y: o.y - 9 - bay(o) * .6 } : null; }
export function trungCon(x, y, z) { let tot = null, m = Math.max(24, 24 / z); for (const o of ds) { const d = Math.hypot(x - o.x, y - o.y + CO[o.i] * .45); if (!o.an && d < m) { m = d; tot = o.i; } } return tot; }
