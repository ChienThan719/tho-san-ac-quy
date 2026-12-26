// Thời tiết: S.troi (có lưu) { k: loại của hôm nay ('' là trời quang), tu: giây trong ngày bắt đầu }. Phần ảnh hưởng nằm ở CONG_TRAN.troi, chỉ tính cho người đang săn (troiCua trong thosan.js).
import { TROI, BAO_TROI } from '../data/troi.js';
import { TOI } from './thoigian.js';
import { chiSo, noi } from './thosan.js';
import { luc, bay, dangSan } from './san.js';

export const troiMoi = () => ({ k: '', tu: 0 });
// Thời tiết đang diễn ra lúc này, '' là không có
export const dangTroi = S => { const t = S.troi, T = t && TROI[t.k]; return T && S.gio >= t.tu && S.gio < t.tu + T.tg ? t.k : ''; };
export const conTroi = S => S.troi.tu + TROI[S.troi.k].tg - S.gio;
export function quayTroi(S, R = Math.random) {
  let x = R(), k = ''; for (const m in TROI) if (!k && (x -= TROI[m].tiLe) < 0) k = m; const le = 30;   // chừa ra lúc rạng sáng và chập tối
  return S.troi = { k, tu: k ? Math.floor(le + R() * (TOI - 2 * le - TROI[k].tg)) : 0 };
}
export function buocTroi(S, dt, R = Math.random) {
  const L = luc(S); if (L.gioCu >= TOI && S.gio < TOI) quayTroi(S, R); L.gioCu = S.gio;   // vừa sang ngày mới
  const k = dangTroi(S), T = TROI[k]; if (k !== L.troi) { if (k && L.troi != null) L.tin.push(BAO_TROI[k]); L.troi = k; L.noiT = 1.5; L.setT = T?.set?.nhip; } if (!k) return;
  const ds = dangSan(S).filter(h => !h.chet), ai = d => d[Math.floor(R() * d.length)]; if (!ds.length) return;
  if ((L.noiT -= dt) <= 0) { L.noiT = 9; const c = ds.filter(h => !h.r.noi); if (c.length) noi(ai(c), k, R); }
  if (T.set && (L.setT -= dt) <= 0) { L.setT += T.set.nhip; const h = ai(ds), d = Math.min(h.hp - 1, chiSo(h).hp * T.set.hp); if (d > 0) h.hp -= d; L[h.r.c].bay.push({ x: h.r.x, y: h.r.y, kieu: 'set', vong: 46, mau: '#ffe98a', chu: '', t: 0 }); if (d >= 1) bay(S, h.r.c, h.r, 50, '-' + Math.round(d), '#ffe98a'); }
}
export const docTroi = x => TROI[x?.k] && x.tu >= 0 && x.tu < TOI ? { k: x.k, tu: x.tu } : troiMoi();
