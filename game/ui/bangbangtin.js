// Bảng tin làng và mục Danh vọng của Cây Thế Giới.
import { BANG_TIN, DAN_LANG, CHUYEN } from '../data/bangtin.js';
import { NUT_DV, NHANH_DV } from '../data/danhvong.js';
import { NGUYEN_LIEU, KHU } from '../data/quai.js';
import { coYC, xongYC, loiYC, thuongYC, doiDuoc } from '../logic/bangtin.js';
import { xetDV } from '../logic/danhvong.js';
import { so, soGon, phanTram } from '../logic/dinhdang.js';
import { icon, hinhNL } from './icon.js';

export const hinhDV = '<span class="hth dv" aria-hidden="true" style="background-position:100% 50%"></span>';
const viec = q => { const k = KHU[q.khu].ten; if (q.loai === 'mat') { const [n, b] = q.nl.split('.'); return `${hinhNL(q.nl)} Nộp ${q.can} ${NGUYEN_LIEU[n].ten} bậc ${b}`; } return q.loai === 'hunt' ? `Hạ ${q.can} quái ở ${k}` : `Hạ ${q.can} Tinh anh ở ${k}`; };
const qua = t => `<span>${hinhDV} ${t.dv}</span><span>${icon('da')} ${so(t.da)}</span><span>${icon('vang')} ${soGon(t.vang)}</span>`;

export function bangBangTin(S, camOn) {
  const to = (q, i) => {
    if (!q.loai) return `<div class="togiay trong"><p>Yêu cầu mới sẽ được dán sau ${Math.max(1, Math.ceil(q.cho / 60))} phút.</p></div>`;
    const co = coYC(S, q), ten = DAN_LANG[q.ai].ten, mat = q.loai === 'mat', con = Math.max(1, Math.ceil((BANG_TIN.doi - q.treo) / 60));
    return `<div class="togiay ${xongYC(S, q) ? 'xong' : ''}"><div class="dau"><b>${ten}</b>${q.ch ? `<small>Chuyện dân làng, bước ${S.bt.chuyen[q.ai] + 1} / ${CHUYEN[q.ai].buoc.length}</small>` : ''}</div><p>“${loiYC(S, q)}”</p>
      <p class="viec">${viec(q)}</p><div class="tien" role="img" aria-label="Đã được ${co} trên ${q.can}"><i style="width:${co / q.can * 100}%"></i><b>${co} / ${q.can}</b></div><div class="qua">${qua(thuongYC(q))}</div>
      <div class="doi"><button class="nut chinh" data-act="nhanyc:${i}" aria-label="${mat ? 'Nộp cho' : 'Nhận quà của'} ${ten}" ${xongYC(S, q) ? '' : 'disabled'}>${mat ? 'Nộp' : 'Nhận quà'}</button>${doiDuoc(S, q) ? `<button class="nut" data-act="doiyc:${i}" aria-label="Đổi yêu cầu của ${ten}">Đổi cái khác</button>` : ''}</div>${doiDuoc(S, q) || xongYC(S, q) ? '' : `<small>Đổi được sau ${con} phút</small>`}</div>`;
  };
  const b = S.bt.chuyen, n = CHUYEN[0].buoc.length;
  return `${camOn ? `<div class="togiay camon" role="status"><div class="dau"><b>${camOn.ten}</b><small>Hết chuyện, tặng thêm ${BANG_TIN.daChuyen} đá quý</small></div><p>“${camOn.camOn}”</p></div>` : ''}<div class="dong"><span>Danh vọng đang có<small>Dùng ở Cây Thế Giới</small></span><b>${hinhDV} ${so(S.dv)}</b></div>
    <div class="cacto">${S.bt.o.map(to).join('')}</div><p class="phu">Xong một yêu cầu thì ${BANG_TIN.cho / 60} phút sau có cái mới. Quái chỉ được đếm khi bạn đang mở game.</p>
    <h3>Chuyện dân làng</h3>${DAN_LANG.map((d, i) => `<div class="dong"><span>${d.ten}</span><b>${b[i] >= n ? 'Đã trọn chuyện' : b[i] || S.bt.o.some(q => q.ch && q.ai === i) ? `${b[i]} / ${n} bước` : 'Chưa kể'}</b></div>`).join('')}`;
}
const muc = (k, cap) => { const n = NUT_DV[k], v = n.moi * cap; return !cap ? 'chưa nâng' : k === 'phong' ? `đang +${v} chỗ` : `đang ${v < 0 ? '−' : '+'}${phanTram(Math.abs(v))}`; };
export function khoiDanhVong(S) {
  return `<h3>Danh vọng</h3><div class="dong"><span>Đang có<small>Nhận ở Bảng tin làng</small></span><b>${hinhDV} ${so(S.dv)}</b></div>${NHANH_DV.map(([ten, ds]) => `<h4>${ten}</h4>${ds.map(k => { const x = xetDV(S, k); return `<div class="nangcs"><div><b>${NUT_DV[k].ten}</b><small>Cấp ${x.cap} / ${x.max} · ${muc(k, x.cap)}</small></div>${x.het ? '<b>Tối đa</b>' : `<div class="nut2"><button class="nut" data-act="nangcay:${k}" aria-label="Nâng ${NUT_DV[k].ten}" ${x.duoc ? '' : 'disabled'}>+1<small>${hinhDV} ${x.gia}</small></button></div>`}</div>`; }).join('')}`).join('')}`;
}
