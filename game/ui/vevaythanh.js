// Vẽ bốn cổng và quái vây thành trên bản đồ thị trấn. Chỉ là phần nhìn; luật ở logic/vaythanh.js.
// art/cong-thanh.webp: 4 cột (nguyên, nứt, vỡ, mở) × 2 hàng (nhìn chéo, nhìn thẳng), mỗi ô 288 × 288, vẽ ở nửa cỡ
import { VT, CONG_VT } from '../data/vaythanh.js';

const O = 288, K = .5, CHAN = [[144, 204], [144, 234]];   // CHAN: điểm giữa chân cổng trong ô, theo hàng
const DUOC = [[[-52, -92], [66, -148]], [[-73, -96], [74, -96]]];   // ngọn đuốc trên hai trụ, tính từ CHAN theo px của ô
const anh = new Image(); anh.src = 'art/cong-thanh.webp';
const thang = G => G.ra[0] === 0, lat = G => G.doc[1] > 0;   // cổng thẳng; cổng chéo xuống bên phải thì lật gương
export const hienCong = S => S.ct.hall >= VT.mo;
// Đang vây thành thì đóng cổng (người còn trên đường thì vẫn đi qua cửa nhỏ), ngày thường mở
export function veCong(g, S, i, T, tinh) {
  if (!anh.complete || !anh.naturalWidth) return; const G = CONG_VT[i], C = S.r?.vt?.cong[i], cot = !C ? 3 : C.vo ? 2 : C.hp < C.mhp * .5 ? 1 : 0, h = +thang(G), rung = C?.rung > 0 && !tinh ? Math.sin(T * 70) * 1.8 : 0;
  g.save(); g.translate(G.x + rung, G.y); if (!h && lat(G)) g.scale(-1, 1); g.imageSmoothingEnabled = true; g.drawImage(anh, cot * O, h * O, O, O, -CHAN[h][0] * K, -CHAN[h][1] * K, O * K, O * K); g.restore();
}
export const denCong = () => CONG_VT.flatMap(G => DUOC[+thang(G)].map(([x, y]) => [G.x + x * K * (!thang(G) && lat(G) ? -1 : 1), G.y + y * K]));   // chỗ các ngọn đuốc, để vẽ quầng sáng ban đêm
// Thứ tự vẽ: người hay quái đứng sát cổng thì phải nằm hẳn trước hoặc hẳn sau cổng, dù cổng chạy chéo
export function yVe(p) {
  for (const G of CONG_VT) { const dx = p.x - G.x, dy = p.y - G.y; if (Math.abs(dx) > 110 || Math.abs(dy) > 110) continue; const s = dx * G.ra[0] + dy * G.ra[1], truoc = s > 0 === G.ra[1] > 0; return truoc ? Math.max(p.y, G.y + .5 + dy / 1e3) : Math.min(p.y, G.y - .5 + dy / 1e3); }
  return p.y;
}
export function trungCong(S, x, y) { if (!hienCong(S)) return null; const i = CONG_VT.findIndex(G => Math.abs(x - G.x) < 62 && y < G.y + 22 && y > G.y - 88); return i < 0 ? null : i; }
// Đá quái ném vào cổng, tên từ tháp canh. p: 0 → 1
export function veDan(g, b, p) {
  const k = Math.min(1, p * 1.6), x = b.tu.x + (b.x - b.tu.x) * k, y = b.tu.y + (b.y - b.tu.y) * k; if (k >= 1) return;
  if (b.kieu === 'nemda') { g.fillStyle = '#2a2420'; g.beginPath(); g.arc(x, y - Math.sin(k * Math.PI) * 34, 5, 0, 7); g.fill(); g.fillStyle = b.mau; g.beginPath(); g.arc(x - .7, y - Math.sin(k * Math.PI) * 34 - .7, 3.6, 0, 7); g.fill(); return; }
  const d = Math.hypot(b.x - b.tu.x, b.y - b.tu.y) || 1; g.strokeStyle = b.mau; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x - (b.x - b.tu.x) / d * 22, y - (b.y - b.tu.y) / d * 22); g.stroke();
}
// Thanh máu trên cổng trong đêm vây thành (tọa độ màn hình): bien là hàm vẽ biển gỗ của bando.js
export function mauCong(g, S, raMan, bien) {
  const V = S.r?.vt; if (!V) return; const co = 12 + S.caiDat.chu * 1.5;
  V.cong.forEach((C, i) => {
    const G = CONG_VT[i], [px, py] = raMan(G.x, G.y - (thang(G) ? 162 : 122)), h = co + 20, chu = G.ten + (C.vo ? ' vỡ' : ''); g.font = `700 ${co}px Nunito, sans-serif`; const w = Math.max(104, g.measureText(chu).width + 18); bien(px - w / 2, py - h, w, h);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = C.vo ? '#ff9a8c' : '#f6ead3'; g.fillText(chu, px, py - h + co / 2 + 4);
    g.fillStyle = '#0b0604'; g.fillRect(px - w / 2 + 7, py - 12, w - 14, 8); const k = C.mhp ? C.hp / C.mhp : 0; g.fillStyle = k > .5 ? '#6fbf5a' : k > .25 ? '#e9b04f' : '#d9604a'; g.fillRect(px - w / 2 + 8, py - 11, (w - 16) * k, 6);
  });
}
// Ngày thường: biển tên và cấp, như biển công trình
export function bienCong(g, S, raMan, bien) {
  const co = 12 + S.caiDat.chu * 1.5; g.textAlign = 'center'; g.textBaseline = 'middle';
  CONG_VT.forEach((G, i) => { const [px, py] = raMan(G.x, G.y + 24), phu = 'Cấp ' + S.vt.cap[i]; g.font = `700 ${co}px Nunito, sans-serif`; const w = g.measureText(G.ten).width + 16, h = co * 2 + 8; bien(px - w / 2, py, w, h); g.fillStyle = '#f6ead3'; g.fillText(G.ten, px, py + co / 2 + 5); g.fillStyle = '#e9b44c'; g.font = `700 ${co - 2}px Nunito, sans-serif`; g.fillText(phu, px, py + co * 1.5 + 5); });
}
