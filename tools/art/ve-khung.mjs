// Vẽ bộ khung pixel của giao diện ra game/art/khung/*.png: node tools/art/ve-khung.mjs
// Tự vẽ hoàn toàn bằng code. Một điểm vẽ hiện thành 2 × 2 px trong ui/khung.css; ảnh xuất gấp 4 (PHONG) để nét trên màn iPad. Đổi cỡ thì sửa cả số cắt border-image bên đó.
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
const RA = new URL('../../game/art/khung/', import.meta.url); mkdirSync(RA, { recursive: true });

// --- ghi PNG bảng màu ---
const PHONG = 4;
const BANG = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ n >>> 1 : n >>> 1; return n >>> 0; });
const crc = b => { let c = 0xffffffff; for (const x of b) c = BANG[(c ^ x) & 255] ^ c >>> 8; return (c ^ 0xffffffff) >>> 0; };
const so4 = n => [n >>> 24, n >>> 16 & 255, n >>> 8 & 255, n & 255], khoi = (ten, d) => { const b = [...Buffer.from(ten), ...d]; return [...so4(d.length), ...b, ...so4(crc(b))]; };
function ghi(ten, { w, h, d }) {
  const mau = [], ma = new Map(), hang = []; for (let y = 0; y < h; y++) { const g = [0]; for (let x = 0; x < w; x++) { const c = d[y * w + x] || '#0000'; if (!ma.has(c)) { ma.set(c, mau.length); mau.push(rgba(c)); } g.push(...Array(PHONG).fill(ma.get(c))); } for (let i = 0; i < PHONG; i++) hang.push(...g); }
  if (mau.length > 256) throw new Error(ten + ': quá nhiều màu');
  writeFileSync(new URL(ten + '.png', RA), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, ...khoi('IHDR', [...so4(w * PHONG), ...so4(h * PHONG), 8, 3, 0, 0, 0]), ...khoi('PLTE', mau.flatMap(c => c.slice(0, 3))), ...khoi('tRNS', mau.map(c => c[3])), ...khoi('IDAT', deflateSync(Buffer.from(hang), { level: 9 })), ...khoi('IEND', [])]));
}
// --- dụng cụ ---
const rgba = c => { const s = c.slice(1), k = s.length < 6 ? [...s].map(x => x + x) : s.match(/../g); return [...k.slice(0, 3).map(x => parseInt(x, 16)), k[3] ? parseInt(k[3], 16) : 255]; };
const hex = v => '#' + v.map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join(''), tron = (a, b, t) => { const x = rgba(a), y = rgba(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
let hat = 7; const R = () => (hat = hat * 16807 % 2147483647) / 2147483647;
const anh = (w, h = w) => ({ w, h, d: Array(w * h).fill(null) }), cham = (a, x, y, c) => { if (x >= 0 && y >= 0 && x < a.w && y < a.h) a.d[y * a.w + x] = c; };
const goc = (w, h, c, le = 0) => (x, y) => { x -= le; y -= le; const W = w - 2 * le, H = h - 2 * le; return x >= 0 && y >= 0 && x < W && y < H && Math.min(x, W - 1 - x) + Math.min(y, H - 1 - y) >= c; };   // hình chữ nhật vát góc c, thụt vào le
// Tô một mảng có viền, mép sáng ở trên trái, mép tối ở dưới phải. than: màu hoặc hàm (x, y)
function mang(a, m, { vien, sang, toi, than, toi2 }) {
  const trong = (x, y) => m(x, y) && m(x - 1, y) && m(x + 1, y) && m(x, y - 1) && m(x, y + 1);
  for (let y = 0; y < a.h; y++) for (let x = 0; x < a.w; x++) if (m(x, y)) {
    const v = !trong(x, y), duoi = !trong(x, y + 1), phai = !trong(x + 1, y), tren = !trong(x, y - 1), trai = !trong(x - 1, y);
    const c = v ? vien : duoi ? toi : tren ? sang : phai ? toi2 || toi : trai ? tron(rgbaHex(sang), rgbaHex(typeof than === 'function' ? than(x, y) || vien : than || vien), .45) : typeof than === 'function' ? than(x, y) : than; if (c) cham(a, x, y, c);
  }
}
const rgbaHex = c => hex(rgba(c)), doc = (h, ...m) => (x, y) => { const t = Math.max(0, Math.min(.999, (y - 2) / (h - 4))) * (m.length - 1), i = Math.floor(t); return tron(m[i], m[i + 1], Math.round((t - i) * 6) / 6); };   // chuyển màu từ trên xuống, chia nấc cho ra nét pixel
const DONG = { vien: '#0b0604', sang: '#f0d596', toi: '#6d4d24', than: '#b98f4c' }, DONG_MO = { vien: '#0b0604', sang: '#a98a58', toi: '#3d2b17', than: '#6e5532' };

// --- khung bảng: viền đồng, nẹp gỗ, bốn góc bọc đồng có đinh ---
function khungBang(ten, V) {
  const a = anh(48), m = goc(48, 48, 3), t = goc(48, 48, 3, 4), g = goc(48, 48, 2, 7), vanh = (x, y) => m(x, y) && !t(x, y);
  mang(a, vanh, V); for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) if (t(x, y) && !g(x, y)) cham(a, x, y, x + y < 47 ? '#3a2818' : '#2c1d11'); for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) if (g(x, y) && !goc(48, 48, 2, 8)(x, y)) cham(a, x, y, '#0b0604');
  const k = (x, y) => x >= 0 && y >= 0 && x + y >= 3 && (y < 6 && x < 15 || x < 6 && y < 15 || x + y < 14) && !(y > 3 && y < 6 && x === 14 || x > 3 && x < 6 && y === 14);
  const b = anh(16); mang(b, k, { ...V, than: tron(V.than, '#000000', .12) }); for (const [x, y, c] of [[5, 5, V.sang], [6, 5, V.than], [5, 6, V.than], [6, 6, V.toi], [4, 5, V.vien], [4, 6, V.vien], [7, 5, V.vien], [7, 6, V.vien], [5, 4, V.vien], [6, 4, V.vien], [5, 7, V.vien], [6, 7, V.vien]]) cham(b, x, y, c);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const c = b.d[y * 16 + x]; if (c) for (const [X, Y] of [[x, y], [47 - x, y], [x, 47 - y], [47 - x, 47 - y]]) cham(a, X, Y, c); }
  ghi(ten, a);
}
khungBang('bang', DONG);

// --- nút: thường, nhấn; vàng, gỗ, đỏ ---
function nut(ten, V, m1, m2) {
  for (const nhan of [false, true]) {
    const a = anh(24), g = goc(24, 24, 2); mang(a, g, nhan ? { vien: V.vien, sang: V.toi, toi: V.sang, than: doc(24, m2, m1) } : { ...V, than: doc(24, m1, m2) });
    if (!nhan) for (let x = 0; x < 24; x++) for (const y of [20, 21]) if (g(x, y + 2) && g(x - 1, y) && g(x + 1, y)) cham(a, x, y, y === 21 ? V.toi : tron(m2, V.toi, .55));   // chân nút dày
    ghi(ten + (nhan ? '-nhan' : ''), a);
  }
}
nut('nut-vang', { vien: '#1f1005', sang: '#fff0bf', toi: '#8c561b' }, '#f6cd74', '#d99a3d'); nut('nut-go', { vien: '#0b0604', sang: '#94764d', toi: '#1b110a' }, '#4b3724', '#332416'); nut('nut-do', { vien: '#180503', sang: '#e59a80', toi: '#4a130b' }, '#a33a28', '#7c2417');

// --- ô: chìm, có viền đồng mờ; ô đang chọn viền sáng ---
function o(ten, v, nen, tam) { const a = anh(24); mang(a, goc(24, 24, 2), v); const g = goc(24, 24, 1, 3); mang(a, g, { vien: '#0b0604', sang: tron(nen, '#000000', .45), toi: tam, than: nen }); ghi(ten, a); }
o('o', DONG_MO, '#211812', '#35281c'); o('o-chon', DONG, '#402d15', '#6a4c22'); o('o-tim', { vien: '#0b0604', sang: '#d9b0ff', toi: '#4e2d6e', than: '#8f5fc0' }, '#231a2b', '#3a2a48');
// tấm nhỏ trên bản đồ: vàng, đá quý, giờ
{ const a = anh(24); mang(a, goc(24, 24, 3), DONG_MO); mang(a, goc(24, 24, 2, 3), { vien: '#0b0604', sang: '#33251aee', toi: '#0f0905ee', than: '#1c130dee' }); ghi('the', a); }
// rãnh của thanh tiến độ và của dãy tab
{ const a = anh(12); mang(a, goc(12, 12, 1), { vien: '#6b5435', sang: '#070403', toi: '#2a1d13', than: '#120c08' }); ghi('ranh', a); }

// --- tờ giấy da: mép rách, chỉ ở bốn góc vì phần giữa bị kéo dài ---
{ const a = anh(48), giua = i => i > 8 && i < 39, le = Array.from({ length: 48 }, (_, i) => !giua(i) && R() < .4 ? 1 : 0), m = (x, y) => x >= le[y] && x < 48 - le[47 - y] && y >= le[(x + 5) % 48] * !giua(x) && y < 48 - le[(x + 41) % 48] * !giua(x) && goc(48, 48, 3)(x, y);
  mang(a, m, { vien: '#4a2d13', sang: '#fff4d6', toi: '#c39d63', than: (x, y) => R() < .1 && !giua(x) && !giua(y) ? '#e6cfa0' : '#efdcb4' }); ghi('giay', a); }

// --- nền: da thuộc tối và ván gỗ, lát liền mép ---
{ const a = anh(64), n = Array.from({ length: 64 * 64 }, R), l = (x, y) => { let s = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) s += n[((y + j + 64) % 64) * 64 + (x + i + 64) % 64]; return s / 9; };
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const v = l(x, y); cham(a, x, y, v > .6 ? '#231a13' : v > .54 ? '#201710' : v < .4 ? '#18110b' : v < .46 ? '#1a130d' : '#1d150e'); } ghi('nen', a); }
{ const a = anh(96, 32); for (let v = 0; v < 2; v++) { const noi = v ? 70 : 22; for (let y = 0; y < 16; y++) { let k = R(), van = 0; for (let x = 0; x < 96; x++) { if (--van < 0) { k = R(); van = 5 + R() * 16; } const t = y === 15 ? '#0d0704' : y === 0 ? '#54391f' : x === noi ? '#120a05' : x === noi + 1 ? '#4c331c' : k < .18 ? '#2e1e11' : k < .4 ? '#3f2a17' : '#372413'; cham(a, x, v * 16 + y, t); } }
  } ghi('go', a); }

// --- họa tiết hai bên tên bảng (bên phải lật gương) và viên thoi trước đề mục ---
const thoi = (a, cx, cy, r) => mang(a, (x, y) => Math.abs(x - cx) + Math.abs(y - cy) <= r, DONG);
{ const a = anh(48, 11); for (let x = 0; x < 36; x++) { const t = x / 35, c = hex([...rgba('#c9a25c').slice(0, 3), 255 * Math.round(t * 8) / 8]); cham(a, x, 5, c); if (x > 14) cham(a, x, 6, hex([...rgba('#5a3f1e').slice(0, 3), 255 * Math.round(t * 8) / 8])); } for (const [x, y] of [[30, 3], [31, 4], [30, 8], [31, 7], [29, 2], [29, 9]]) cham(a, x, y, '#c9a25c'); thoi(a, 39, 5, 5); cham(a, 45, 5, '#c9a25c'); cham(a, 46, 5, '#c9a25c'); ghi('hoatiet', a); }
{ const a = anh(9); thoi(a, 4, 4, 4); ghi('thoi', a); }
