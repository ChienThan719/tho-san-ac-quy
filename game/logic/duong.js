// Tìm đường trong thị trấn: lưới ô 40, ưu tiên đường đá, tránh công trình. Mỗi điểm đến tính một lần rồi nhớ.
import { BAN_DO, GIENG, CONG_TRINH } from '../data/congtrinh.js';
import { HINH } from '../art/hinh.js';

const O = 40, CO = BAN_DO.w / O, HA = BAN_DO.h / O, F = [GIENG.x, GIENG.y], q = (x, y) => [F[0] + x, F[1] + y];
export const CONG = { x: 1400, y: 1625 };          // cổng nam, người mới đi vào từ đây
// Cổng ra từng khu săn, điểm bên trong và bên ngoài tường: tây nam ra Rừng Sương, nam ra Đầm Lầy, đông nam ra Núi Lửa
// Điểm qua mép giữa hai khu săn, tính trên bản đồ lớn.
export const MEP = { 'rung/dam': { x: 2100, y: 2100 }, 'dam/nui': { x: 3500, y: 2100 }, 'rung/nui': { x: 2800, y: 1680 } };
export const CONG_SAN = { rung: { trong: { x: 835, y: 1179 }, ngoai: { x: 640, y: 1296 } }, dam: { trong: { x: 1400, y: 1540 }, ngoai: { x: 1400, y: 1700 } }, nui: { trong: { x: 1965, y: 1179 }, ngoai: { x: 2160, y: 1296 } } };
// Đường đá, khớp hình nền (AX và ST2 trong tools/art/nen-thitran.js).
const DUONG_DA = [
  [F, q(-784, -470)], [F, q(-784, 470)], [F, q(784, 470)], [F, q(0, 870)],
  [q(-915, 45), q(-660, -60), q(-420, 30), F], [F, q(420, 30), q(660, -60), q(920, 45)], [q(-420, 30), q(-420, 150), q(-740, 225)], [q(420, 30), q(420, 150), q(765, 225)],
  [F, q(0, -175)], [q(0, -175), q(-345, -245)], [q(0, -175), q(350, -245)], [q(-200, 120), q(-270, 320), q(-145, 480), q(0, 500)], [q(200, 120), q(270, 320), q(145, 480), q(0, 500)],
];
const cachDoan = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy); };
const tamDuong = (x, y) => { let m = 1e9; for (const P of DUONG_DA) for (let i = 1; i < P.length; i++) m = Math.min(m, cachDoan(x, y, P[i - 1], P[i])); return m; };

export const rongCT = id => HINH[id][2] * HINH[id][4];
// chân công trình là hình thoi
export const trongNha = (id, x, y, le = 0) => { const c = CONG_TRINH[id], w = rongCT(id); return Math.abs(x - c.x) / (w * .5 + le) + Math.abs(y - (c.y - w * .1)) / (w * .28 + le) < 1; };
const NHA = Object.keys(CONG_TRINH);
export function diDuoc(x, y) {
  if (Math.hypot(x - F[0], (y - F[1] - 14) * 1.6) < 46) return false;
  const trong = Math.abs(x - F[0]) / 1204 + Math.abs(y - F[1]) / 722 < .95 || (Math.abs(x - CONG.x) < 50 && y > F[1] && y < CONG.y + O);
  return trong && !NHA.some(id => trongNha(id, x, y, 6));
}
// cửa quay về phía quảng trường
export function cua(id) { const c = CONG_TRINH[id], w = rongCT(id), s = id === 'hall' || c.x > F[0] ? -1 : 1; return { x: c.x + s * w * .25, y: c.y + w * .06 + 16 }; }

let gia; // giá đi qua từng ô, 0 = không qua được
const giaO = () => gia ||= Float32Array.from({ length: CO * HA }, (_, i) => { const x = (i % CO + .5) * O, y = (Math.floor(i / CO) + .5) * O; return ![[0, 0], [20, 0], [-20, 0], [0, 20], [0, -20], [12, 12], [-12, 12], [12, -12], [-12, -12]].every(([a, b]) => diDuoc(x + a, y + b)) ? 0 : tamDuong(x, y) < 30 ? 1 : 2.2; });
function oGan({ x, y }) {
  const g = giaO(), cx = Math.floor(x / O), cy = Math.floor(y / O); let tot = -1, m = 1e9;
  for (let j = Math.max(0, cy - 6); j <= Math.min(HA - 1, cy + 6); j++) for (let i = Math.max(0, cx - 6); i <= Math.min(CO - 1, cx + 6); i++) { const k = j * CO + i; if (!g[k]) continue; const d = Math.hypot((i + .5) * O - x, (j + .5) * O - y); if (d < m) { m = d; tot = k; } }
  return tot;
}
const nho = new Map();
function truong(dich) {   // ô nào cũng biết ô kế tiếp để tới đích
  if (nho.has(dich)) return nho.get(dich);
  const g = giaO(), xa = new Float64Array(CO * HA).fill(1e9), ke = new Int32Array(CO * HA).fill(-1), dong = [[0, dich]]; xa[dich] = 0;
  while (dong.length) {
    let v = 0; for (let i = 1; i < dong.length; i++) if (dong[i][0] < dong[v][0]) v = i;
    const [d, k] = dong[v]; dong[v] = dong[dong.length - 1]; dong.pop(); if (d > xa[k]) continue;
    const x = k % CO, y = Math.floor(k / CO);
    for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) {
      const X = x + dx, Y = y + dy, n = Y * CO + X; if ((!dx && !dy) || X < 0 || Y < 0 || X >= CO || Y >= HA || !g[n]) continue;
      if (dx && dy && (!g[y * CO + X] || !g[Y * CO + x])) continue;
      const m = d + (dx && dy ? 1.414 : 1) * (g[n] + g[k]) / 2; if (m < xa[n]) { xa[n] = m; ke[n] = k; dong.push([m, n]); }
    }
  }
  nho.set(dich, ke); return ke;
}
// Đường đi từ a tới b: danh sách điểm, điểm cuối đúng bằng b.
export function duongDi(a, b) {
  const dich = oGan(b); let k = oGan(a); if (dich < 0 || k < 0) return [{ x: b.x, y: b.y }];
  const ke = truong(dich), P = [];
  for (let i = 0; k >= 0 && i < CO * HA; i++) { P.push([(k % CO + .5) * O, (Math.floor(k / CO) + .5) * O]); if (k === dich) break; k = ke[k]; }
  // làm mềm các góc
  const M = P.map((p, i) => { const t = P[Math.max(0, i - 1)], s = P[Math.min(P.length - 1, i + 1)]; return { x: (t[0] + 2 * p[0] + s[0]) / 4, y: (t[1] + 2 * p[1] + s[1]) / 4 }; });
  M.shift(); M.pop(); M.push({ x: b.x, y: b.y }); return M;
}
