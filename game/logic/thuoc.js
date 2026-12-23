// Tiệm thuốc: pha bằng nguyên liệu như nấu món, thợ săn tự mua và tự uống.
// S.thuoc = { tu: tự pha, cap: cấp nâng cấp thuốc, bat: { loại: cho mua }, co: { loại: số chai theo bậc } }. h.chai[loại] là danh sách bậc các chai đang mang.
// Lúc chạy: h.r.thuoc[loại] = { t, b } đang có hiệu lực, h.r.cdT[loại] giây chờ uống lại, h.diThuoc: lệnh đi mua thuốc.
import { NAU } from '../data/bep.js';
import { THUOC, DS_THUOC, MANG_THUOC as M, NANG_THUOC } from '../data/thuoc.js';
import { GIA_DICH_VU } from '../data/congtrinh.js';
import { BO } from '../data/boss.js';
import { capCT, coNL, truNL } from './thitran.js';
import { tra } from './kinhte.js';
import { giaChuoi } from './nangct.js';
import { noi } from './thosan.js';
import { bay, taiKhu } from './san.js';

const bac0 = () => [0, 0, 0, 0, 0, 0], nlCua = (b, me = 1) => ({ loai: 'thường', bac: b, sl: NAU.nl * me });
export const thuocMoi = () => ({ tu: true, cap: 0, bat: Object.fromEntries(DS_THUOC.map(k => [k, k === 'mau'])), co: Object.fromEntries(DS_THUOC.map(k => [k, bac0()])) });
export const bacThuoc = S => Math.min(5, capCT(S, 'shop'));
export const hoiMau = (S, b) => Math.round(THUOC.mau.hp[b] * (1 + NANG_THUOC.moi * S.thuoc.cap));
export function xetPha(S, b, me = 1) { const co = coNL(S, nlCua(b)); return { co, duoc: b > 0 && b <= bacThuoc(S) && co >= NAU.nl * me }; }
export function pha(S, k, b, me = 1) { if (!THUOC[k] || !xetPha(S, b, me).duoc) return false; truNL(S, nlCua(b, me)); S.thuoc.co[k][b] += NAU.phan * me; return true; }
// Tự pha các loại đang cho mua
export function buocThuoc(S) {
  const q = S.thuoc; if (!q.tu) return;
  for (let b = bacThuoc(S); b > 0; b--) for (const k of DS_THUOC) if (q.bat[k]) while (q.co[k][b] < NAU.tuDuoi && coNL(S, nlCua(b)) >= NAU.nl + NAU.chuaLai) pha(S, k, b);
}
export function xetNangThuoc(S, n = 1) { const cap = S.thuoc.cap; n = Math.min(n, NANG_THUOC.max - cap); const gia = giaChuoi({ goc: NANG_THUOC.gia, tang: NANG_THUOC.tang }, cap, n); return { cap, n, gia, duoc: n > 0 && S.vang >= gia }; }
export function nangThuoc(S, n = 1) { const x = xetNangThuoc(S, n); if (!x.duoc) return 0; S.vang -= x.gia; S.thuoc.cap += x.n; return x.n; }

// --- thợ săn mua ---
const soChai = (h, k) => h.chai?.[k]?.length || 0;
export const giuLai = S => M.giuLuot * GIA_DICH_VU[Math.min(5, capCT(S, 'food'))];
// Bậc cao nhất còn hàng mà mua xong vẫn còn giu vàng; −1 là không có. Bậc 0 (không cần pha) chỉ bán khi Tiệm thuốc cấp 0.
export function bacBan(S, h, k, giu) { const cao = bacThuoc(S); for (let b = cao; b >= (cao ? 1 : 0); b--) if ((!b || S.thuoc.co[k][b] > 0) && h.vang - GIA_DICH_VU[b] >= giu) return b; return -1; }
export const nenMua = (S, h) => !h.no && DS_THUOC.some(k => S.thuoc.bat[k] && soChai(h, k) <= M.muaKhi && bacBan(S, h, k, giuLai(S)) >= 0);
export const canThuoc = (S, h) => DS_THUOC.filter(k => S.thuoc.bat[k] && soChai(h, k) < M.mang);   // loại còn chỗ trong túi
// Mua lần lượt mỗi loại một chai cho đều, tới khi đủ hoặc hết tiền. Trả về số chai.
export function muaThuoc(S, h, giu) {
  let n = 0, con = true;
  while (con) { con = false; for (const k of canThuoc(S, h)) { const b = bacBan(S, h, k, giu); if (b < 0) continue; if (b) S.thuoc.co[k][b]--; tra(S, h, GIA_DICH_VU[b]); ((h.chai ||= {})[k] ||= []).push(b); n++; con = true; } }
  return n;
}

// --- thợ săn uống ---
export const heThuoc = r => ({ toc: r?.thuoc?.tocDo ? THUOC.tocDo.x[r.thuoc.tocDo.b] : 1, atk: r?.thuoc?.sucManh ? THUOC.sucManh.he[r.thuoc.sucManh.b] : 0, def: r?.thuoc?.phongNgu ? THUOC.phongNgu.he[r.thuoc.phongNgu.b] : 0 });
export const heNhat = h => h.r?.thuoc?.mayMan ? THUOC.mayMan.x : 1;
export function troiThuoc(r, dt) { for (const o of [r.cdT, r.thuoc]) if (o) for (const k in o) { if (o === r.cdT) o[k] -= dt; else if ((o[k].t -= dt) <= 0) delete o[k]; } }
// Đang gặp địch đáng uống thuốc tăng sức: Thủ lĩnh, boss, bí cảnh, Ngục Sâu
function dichLon(S, h) {
  const r = h.r; if (r.st === 'boss') return !!S.r.boss?.m; if (r.st === 'bc') return r.c === 'ng' ? taiKhu(S, 'ng').quai.some(m => m.hp > 0) : !!S.r[r.c]?.luot?.m;
  return taiKhu(S, r.c).quai.some(m => m.id === r.mt && m.hp > 0 && m.hang === 'thulinh');
}
export function uongThuoc(S, h, c, R) {
  const r = h.r; let lon = null;
  for (const k of DS_THUOC) {
    if (!soChai(h, k) || r.cdT?.[k] > 0) continue;
    if (k === 'mau') { const rut = r.st === 'boss' && BO[S.r.boss?.k]?.rut; if (!(h.hp < c.hp * (rut ? rut + .05 : M.uongKhi))) continue; }   // boss Hư Không: rút về ở 55% HP nên uống sớm hơn, dưới 60%
    else if (k === 'mayMan') { if (r.st !== 'san') continue; } else if (!(lon ??= dichLon(S, h))) continue;
    const ds = h.chai[k], b = Math.max(...ds), T = THUOC[k]; ds.splice(ds.indexOf(b), 1); (r.cdT ||= {})[k] = T.cd;
    if (k === 'mau') { const n = Math.min(c.hp - h.hp, hoiMau(S, b)); h.hp += n; bay(S, r.c, r, 82, '+' + Math.round(n), '#8df0b0', true); if (!r.noi && R() < .3) noi(h, 'uongThuoc', R); }
    else { (r.thuoc ||= {})[k] = { t: Array.isArray(T.tg) ? T.tg[b] : T.tg, b }; bay(S, r.c, r, 82, T.ten.replace('Thuốc ', '').replace(/^./, x => x.toUpperCase()), '#ffe9a8', true); }
  }
}

// --- bản lưu ---
const soDem = (v, tran = Infinity) => Number.isInteger(v) && v > 0 ? Math.min(v, tran) : 0;
export function docThuoc(x) {
  const m = thuocMoi(); if (!x || typeof x !== 'object') return m;
  return { tu: x.tu !== false, cap: soDem(x.cap, NANG_THUOC.max), bat: Object.fromEntries(DS_THUOC.map(k => [k, typeof x.bat?.[k] === 'boolean' ? x.bat[k] : m.bat[k]])), co: Object.fromEntries(DS_THUOC.map(k => [k, bac0().map((_, b) => b ? soDem(x.co?.[k]?.[b]) : 0)])) };
}
export const docChai = x => Object.fromEntries(DS_THUOC.map(k => [k, (Array.isArray(x?.[k]) ? x[k] : []).filter(b => Number.isInteger(b) && b >= 0 && b <= 5).slice(0, M.mang)]).filter(([, d]) => d.length));
