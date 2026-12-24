// Ngăn Thành tựu của bảng Hằng ngày. Chỉ vẽ lại khi đạt mốc hoặc nhận thưởng (dauTT); số trên thanh ghi tại chỗ (capNhatTT).
import { NHOM_TT, THANH_TUU, LOI_TT } from '../data/thanhtuu.js';
import { DS_TT, TONG_MOC, datTT, daNhan, choTT, mocTT, viecTT, tienTT, huyChuong } from '../logic/thanhtuu.js';
import { so } from '../logic/dinhdang.js';
import { icon, hinhTT } from './icon.js';

export const dauTT = S => DS_TT.map(k => datTT(S, k) + '/' + daNhan(S, k)).join();
function dongTT(S, k) {
  const T = THANH_TUU[k], n = T.moc.length, x = daNhan(S, k), m = mocTT(S, k), cho = choTT(S, k), t = m && tienTT(S, k);
  return `<div class="viecnv tt ${m ? cho ? 'xong' : '' : 'roi'}">${hinhTT(huyChuong(S, k))}<div><b>${T.ten}</b> <span class="mocc" role="img" aria-label="Đã nhận ${x} trên ${n} mốc">${T.moc.map((_, i) => `<i class="${i < x ? 'co' : ''}"></i>`).join('')}</span><small>${viecTT(k, Math.min(x, n - 1))}</small>${m ? `<div class="tiennv"><i data-tti="${k}" style="width:${t.phan * 100}%"></i><b data-tt="${k}">${t.chu}</b></div>` : ''}</div>
    <div class="nutviec">${m ? `<span class="quanv">${icon('da')} ${m[1]}</span>${cho ? `<button class="nut chinh" data-act="nhantt:${k}" aria-label="Nhận ${m[1]} đá quý: ${T.ten}">Nhận</button>` : ''}` : '<b class="hop">Xong hết</b>'}</div></div>`;
}
export function nganThanhTuu(S, tam, linh) {
  const dat = DS_TT.reduce((a, k) => a + datTT(S, k), 0), cho = DS_TT.filter(k => choTT(S, k)), soCho = cho.reduce((a, k) => a + choTT(S, k), 0), da = cho.reduce((a, k) => a + THANH_TUU[k].moc.slice(daNhan(S, k), datTT(S, k)).reduce((x, m) => x + m[1], 0), 0);
  const loi = soCho ? LOI_TT.dat[dat % LOI_TT.dat.length] : dat === TONG_MOC ? LOI_TT.het[7] : LOI_TT.nhan[3];
  return `${linh(tam.linhNV || loi)}<div class="tiennv tongtt"><i style="width:${dat / TONG_MOC * 100}%"></i><b>Đã xong ${dat} / ${TONG_MOC} mốc</b></div>${soCho > 1 ? `<button class="nut chinh" data-act="nhantt">Nhận hết ${soCho} mốc: ${so(da)} đá quý</button>` : ''}
    ${cho.length ? `<h3>Chờ nhận</h3>${cho.map(k => dongTT(S, k)).join('')}` : ''}${NHOM_TT.map((ten, i) => { const ds = DS_TT.filter(k => THANH_TUU[k].nhom === i && !cho.includes(k)); return ds.length ? `<h3 class="nhomtt">${hinhTT(4 + i)}${ten}</h3>${ds.map(k => dongTT(S, k)).join('')}` : ''; }).join('')}
    <p class="phu">Đã đạt thì không mất, để bao lâu nhận cũng được.</p>`;
}
export function capNhatTT(S, n) {
  for (const e of n.querySelectorAll('[data-tt]')) { const t = tienTT(S, e.dataset.tt), w = t.phan * 100 + '%', i = n.querySelector(`[data-tti="${e.dataset.tt}"]`); if (e.textContent !== t.chu) e.textContent = t.chu; if (i.style.width !== w) i.style.width = w; }
}
