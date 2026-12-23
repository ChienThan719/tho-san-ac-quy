// Số và mô tả của kỹ năng ở đúng một cấp. Trong KY_NANG, {a|b} là số ở cấp 1 và cấp tối đa, các cấp giữa tăng đều.
import { SK, SK2, N2, SK3, N3, SK4, CHUNG4, NUT4, N4 } from '../data/kynang.js';
import { KY_NANG, NGHE, NGHE2, NGHE3, NGHE4, DONG4, DONG4N } from '../data/thosan.js';
import { TT7 } from '../data/nguyetthuc.js';
import { soLe } from './dinhdang.js';
const doc = t => +t.replace('.', '').replace(',', '.'), giua = (a, b, cap, max) => a + (b - a) * (cap - 1) / (max - 1);
// Số lượng (phát, lần, quả) là số nguyên, còn lại viết tới 1 chữ số lẻ; hệ số nhân tới 2.
export function moTaKN([, , max, mota], cap = 1) {
  cap = Math.max(1, Math.min(max, cap));
  return mota.replace(/(×?)\{([^|]+)\|([^}]+)\}( phát| lần| quả)?/g, (_, x, a, b, dem = '') => { const m = dem ? 1 : x || /,\d\d/.test(a) ? 100 : 10; return x + soLe(Math.round(+(giua(doc(a), doc(b), cap, max) * m).toFixed(6)) / m) + dem; });
}
const DEM = ['soPhat', 'soLan', 'cauThem'];
const bang = (SK, max) => Object.fromEntries(Object.entries(SK).map(([n, ds]) => [n, ds.map(x => Array.from({ length: x.lv || max }, (_, i) => Object.fromEntries(Object.entries(x).map(([k, v]) => { const s = Array.isArray(v) ? +giua(...v, i + 1, x.lv || max).toFixed(6) : v; return [k, DEM.includes(k) ? Math.round(s) : s]; }))))]));
const BANG = bang(SK), BANG2 = bang(SK2, N2.cap), BANG3 = bang(SK3, N3.cap), KHONG = Object.freeze({});
export const kn = (h, i) => BANG[h.nghe][i][(h.kn?.[i] || 1) - 1];   // số của kỹ năng thứ i ở cấp người này đang có
// Trong trạng thái của vũ khí bậc 7 (h.r.tt giây, TT7) số của nghề 2, nghề 3 mạnh hơn: đổi thành, nhân, rồi cộng thẳng. Phần riêng (haiDon, stDon, tgMinh, giamTT: nhận ít sát thương hơn) ghi thêm vào số của kỹ năng.
const manh = (x, { dat, x: nhan = {}, them = {}, giamSTNhan, ...rieng }) => { const o = { ...x, ...dat, ...rieng, ...(giamSTNhan && { giamTT: giamSTNhan }) }; for (const k in nhan) o[k] = +(o[k] * nhan[k]).toFixed(6); for (const k in them) o[k] = +(o[k] + them[k]).toFixed(6); return o; };
const bangTT = (B, T) => Object.fromEntries(Object.entries(B).map(([n, ds]) => [n, ds.map((cap, i) => cap.map(x => manh(x, T[n][i])))])), TT2 = bangTT(BANG2, TT7.nghe2), TT3 = bangTT(BANG3, TT7.nghe3);
export const kn2 = h => h.n2 ? (h.r?.tt > 0 ? TT2 : BANG2)[h.nghe][h.n2.i][h.n2.cap - 1] : KHONG;   // số của kỹ năng nghề 2; chưa có thì rỗng. h.n2: { i: hướng 0–2, cap }
export const kn3 = h => h.n3 ? (h.r?.tt > 0 ? TT3 : BANG3)[h.nghe][h.n3.i][h.n3.cap - 1] : KHONG;   // như kn2, cho nghề 3. h.n3: { i: nhánh 0–2, cap }
const BANG4 = Object.fromEntries(Object.entries(SK4).map(([n, ds]) => [n, ds.map(x => bang({ k: [x.k], b: x.b }, N4.cap))])), BANGC4 = bang(CHUNG4, N4.cap), KHONG4 = Object.freeze({ p: KHONG }), BANGN4 = Object.fromEntries(Object.entries(NUT4).map(([n, x]) => [n, bang(x, N4.cap)]));
// Nút đang dùng ở dòng r: dòng 4 theo hướng nghề 2, dòng 6 theo nhánh nghề 3, chưa có nghề đó thì undefined
const nutDung = (h, r) => r === 3 ? h.n2?.i : r === 5 ? h.n3?.i : h.n4.chon[r];
// Số của cây nghề 4 người này đang có; chưa có thì rỗng. h.n4: { i: hướng 0–1, cap: cấp 7 dòng (0 là chưa học), chon: nút đã chọn của 7 dòng }
// Trả về { i, k: số dòng 1, b: số nút dòng 7 hoặc null, chieu: chiêu chủ động hoặc null }, p: số của dòng 2, 4, 6 (NUT4, luôn có, chưa học thì rỗng), kèm atk, hp, cdmg, giamSTNhan của dòng 3 và 5.
export const kn4 = h => {
  if (!h.n4) return KHONG4; const { i, cap, chon } = h.n4, B = BANG4[h.nghe][i], k = B.k[0][cap[0] - 1], b = cap[6] ? B.b[chon[6]][cap[6] - 1] : null, o = { i, k, b, chieu: b?.cd ? b : k.cd && !b?.tat ? k : null, p: {} };
  for (const r in BANGC4) if (cap[r]) Object.assign(o, BANGC4[r][chon[r]][cap[r] - 1]);
  for (const r of [1, 3, 5]) if (cap[r] && nutDung(h, r) != null) Object.assign(o.p, BANGN4[h.nghe][r][nutDung(h, r)][cap[r] - 1]); if (o.p.atkMa) o.atk = (o.atk || 0) + o.p.atkMa; return o;
};
// Các nút của dòng r (đánh số từ 0): [tên, loại, cấp tối đa, mô tả]; dòng 4, 6 chỉ có nút của nghề 2, nghề 3 đang có, chưa có thì rỗng
export const nutDong4 = (h, r, i = h.n4?.i) => r === 0 ? [NGHE4[h.nghe][i].k] : r === 6 ? NGHE4[h.nghe][i].b : r === 1 ? DONG4N[h.nghe][1] : r === 3 || r === 5 ? (x => x ? [DONG4N[h.nghe][r][x.i]] : [])(r === 3 ? h.n2 : h.n3) : DONG4[r] || [];
// Mã h.hoc của nghề 4: 11, 12 nhận hướng 0, 1; từ 13 là học nút: 13 + dòng × 3 + nút
export const maNut4 = (r, c) => 13 + r * 3 + c, nutCuaMa = ma => [Math.floor((ma - 13) / 3), (ma - 13) % 3];
export const nhanhCua = (nghe, i) => Object.keys(NGHE3).indexOf(nghe) * 3 + i;   // số thứ tự trong 15 nhánh, như 'cothu.7'
export const tenNghe = h => h.n4 ? NGHE4[h.nghe][h.n4.i].ten : h.n3 ? NGHE3[h.nghe][h.n3.i][4] : h.n2 ? NGHE2[h.nghe][h.n2.i][4] : NGHE[h.nghe].ten;
// Tên thứ sẽ học theo mã h.hoc: 0–2 kỹ năng, 3 lên cấp nghề 2, 4–6 nhận hướng 0–2, 7 lên cấp nghề 3, 8–10 nhận nhánh 0–2, 11–12 nhận hướng nghề 4, từ 13 là nút của nghề 4
export const tenHoc = (h, i) => i > 12 ? 'học ' + nutDong4(h, nutCuaMa(i)[0])[nutCuaMa(i)[1]][0] : i > 10 ? 'nhận nghề ' + NGHE4[h.nghe][i - 11].ten : i < 3 ? 'học ' + KY_NANG[h.nghe][i][0] : i === 3 ? 'học ' + NGHE2[h.nghe][h.n2.i][0] : i === 7 ? 'học ' + NGHE3[h.nghe][h.n3.i][0] : i > 7 ? 'nhận nghề ' + NGHE3[h.nghe][i - 8][4] : 'nhận nghề ' + NGHE2[h.nghe][i - 4][4];
