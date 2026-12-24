// Bảng tin làng. S.bt = { o: 3 ô, chuyen: số bước đã xong của 7 người, ai: người đang kể chuyện hoặc -1 }
// Ô trống: { cho: giây tới yêu cầu mới }. Ô có việc: { ai, loai, khu, nl?, can, co, treo: giây đã dán, vang, ch: có phải chuyện không }
import { demNV } from './nhiemvu.js';
import { BANG_TIN as B, LOAI_YC, DAN_LANG, CHUYEN } from '../data/bangtin.js';
import { NGUYEN_LIEU, DS_KHU, khuCuaQuai } from '../data/quai.js';
import { bacTG } from '../data/thegioi.js';
import { trongTran } from './thosan.js';
import { khuCua, luc } from './san.js';
import { thuVang } from './kinhte.js';

export const btMoi = () => ({ o: Array.from({ length: B.so }, () => ({ cho: 0 })), chuyen: DAN_LANG.map(() => 0), ai: -1 });
const c3 = CHUYEN[0].buoc.length, boc = (R, ds) => ds[Math.floor(R() * ds.length)];
// thuong: chỉ lấy yêu cầu thường (lúc người chơi đổi cái khác). Khu lấy theo nơi thợ săn đang được đi săn, để yêu cầu luôn làm được.
export function taoYC(S, R, thuong) {
  const b = S.bt, dang = b.o.filter(q => q.loai), khu = boc(R, [...new Set(trongTran(S).map(khuCua))].filter(k => DS_KHU.includes(k)).concat(trongTran(S).length ? [] : 'rung')) || 'rung';
  let ai, loai, ch = false; const con = CHUYEN.map((c, i) => i).filter(i => b.chuyen[i] < c3 && !dang.some(q => q.ai === i));
  if (!thuong && !dang.some(q => q.ch) && con.length) { ai = con.includes(b.ai) ? b.ai : boc(R, con); b.ai = ai; ch = true; loai = CHUYEN[ai].buoc[b.chuyen[ai]][0]; }
  else { ai = boc(R, DAN_LANG.map((d, i) => i).filter(i => !dang.some(q => q.ai === i))); loai = boc(R, LOAI_YC); }
  const n = S.nhip, q = { ai, loai, khu, can: B[loai], co: 0, treo: 0, ch, vang: Math.max(B.vangIt, n.t > 0 ? Math.round(n.vang / n.t * 60 * B.phut) : 0) };
  if (loai === 'mat') q.nl = boc(R, Object.keys(NGUYEN_LIEU).filter(k => !NGUYEN_LIEU[k].hiem && khuCuaQuai(NGUYEN_LIEU[k].quai) === khu)) + '.' + bacTG(S);
  return q;
}
export const coYC = (S, q) => q.loai === 'mat' ? Math.min(q.can, S.kho[q.nl] || 0) : q.co;
export const xongYC = (S, q) => !!q.loai && coYC(S, q) >= q.can;
export const coXong = S => S.bt.o.some(q => xongYC(S, q));
export const loiYC = (S, q) => q.ch ? CHUYEN[q.ai].buoc[S.bt.chuyen[q.ai]][1] : DAN_LANG[q.ai].loi[q.loai === 'mat' ? 0 : 1];
// Thưởng của một yêu cầu; chuyện dân làng ×1,5, làm tròn từng món
export const thuongYC = q => { const k = q.ch ? B.heChuyen : 1; return { dv: Math.round(B.dv * k), da: Math.round(B.da * k), vang: Math.round(q.vang * k) }; };
export function buocBT(S, dt, R = Math.random) {
  S.bt.o.forEach((q, i) => { if (q.loai) q.treo = Math.min(B.doi, q.treo + dt); else if ((q.cho -= dt) <= 0) S.bt.o[i] = taoYC(S, R); });
}
export const troiBT = (S, giay) => { for (const q of S.bt.o) if (q.loai) q.treo = Math.min(B.doi, q.treo + giay); else q.cho = Math.max(0, q.cho - giay); };   // lúc vắng mặt
export function demYC(S, m) {   // quái ở khu săn vừa gục
  for (const q of S.bt?.o || []) if (q.khu === m.khu && q.co < q.can && (q.loai === 'hunt' || q.loai === 'str' && m.hang === 'tinhanh')) if (++q.co >= q.can) luc(S).tin.push(`Xong việc giúp ${DAN_LANG[q.ai].ten}. Tới Bảng tin làng nhận quà`);
}
// Nộp hoặc nhận quà. Trả về { ten, dv, da, vang, camOn? }
export function nhanYC(S, i) {
  const q = S.bt.o[i]; if (!q || !xongYC(S, q)) return null; const t = { ten: DAN_LANG[q.ai].ten, ...thuongYC(q) };
  if (q.loai === 'mat' && !(S.kho[q.nl] -= q.can)) delete S.kho[q.nl];
  if (q.ch && ++S.bt.chuyen[q.ai] >= c3) { t.camOn = CHUYEN[q.ai].camOn; t.da += B.daChuyen; S.bt.ai = -1; }
  S.dv += t.dv; S.da += t.da; thuVang(S, t.vang); S.bt.o[i] = { cho: B.cho }; demNV(S, 'bt'); return t;
}
export const doiDuoc = (S, q) => !!q.loai && q.treo >= B.doi && !xongYC(S, q);
export function doiYC(S, i, R = Math.random) { const q = S.bt.o[i]; if (!q || !doiDuoc(S, q)) return false; S.bt.o[i] = taoYC(S, R, true); return true; }
export function docBT(x) {
  const M = btMoi(); if (!x || typeof x !== 'object') return M; const so = (v, a, b) => Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : a, chuyen = M.chuyen.map((_, i) => Math.floor(so(x.chuyen?.[i], 0, c3)));
  const o = M.o.map((t, i) => {
    const q = x.o?.[i]; if (!q?.loai) return { cho: so(q?.cho, 0, B.cho) };
    const [k, b] = String(q.nl || '').split('.'), dung = LOAI_YC.includes(q.loai) && DAN_LANG[q.ai] && DS_KHU.includes(q.khu) && (q.loai !== 'mat' || NGUYEN_LIEU[k] && !NGUYEN_LIEU[k].hiem && +b >= 0 && +b <= 5) && (!q.ch || CHUYEN[q.ai].buoc[chuyen[q.ai]]?.[0] === q.loai); if (!dung) return t;
    return { ai: q.ai, loai: q.loai, khu: q.khu, can: B[q.loai], co: Math.floor(so(q.co, 0, B[q.loai])), treo: so(q.treo, 0, B.doi), ch: !!q.ch, vang: Math.round(so(q.vang, B.vangIt, 1e15)), ...(q.loai === 'mat' ? { nl: k + '.' + +b } : {}) };
  });
  return { o, chuyen, ai: chuyen[x.ai] < c3 ? x.ai : -1 };
}
