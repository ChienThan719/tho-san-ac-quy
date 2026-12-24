// Bảng Nhiệm vụ ngày. Chỉ vẽ lại khi có việc xong, nhận quà hoặc đổi (dauNV); số đếm và giờ thì ghi tại chỗ (capNhatNV).
import { NV, VIEC, LOI_NV } from '../data/nhiemvu.js';
import { tenViec, xongNV, moDuoc, quaRuong, doiDuocNV, conGiay, chuQuaNV } from '../logic/nhiemvu.js';
import { so, soGon } from '../logic/dinhdang.js';
import { icon } from './icon.js';

export const hinhNV = i => `<span class="hnv" aria-hidden="true" style="background-position:${i * 50}% 0"></span>`;   // 0 cuộn giấy, 1 rương đóng, 2 rương mở
export const dauNV = S => JSON.stringify([S.nv.ngay, S.nv.ds.map(q => q.k + (q.nhan ? 2 : +xongNV(q))), S.nv.doi, S.nv.ruong]);
const gio = () => { const p = Math.ceil(conGiay(Date.now()) / 60), g = Math.floor(p / 60); return `Nhiệm vụ mới sau ${g ? g + ' giờ ' : ''}${p % 60 || !g ? p % 60 + ' phút' : ''}`.trim(); };
const TT = '<span class="tinhthe">✦</span>', dem = q => `${so(q.co)} / ${so(VIEC[q.k].can)}`;

export function bangNhiemVu(S, tam) {
  const N = S.nv, n = N.ds.filter(q => q.nhan).length, cho = N.ds.filter(q => xongNV(q) && !q.nhan).length, B = NV.ruong;
  const viec = (q, i) => { const v = VIEC[q.k], x = xongNV(q), ten = tenViec(q.k); return `<div class="viecnv ${q.nhan ? 'roi' : x ? 'xong' : ''}"><div><b>${ten}</b>${v.phu ? `<small>${v.phu}</small>` : ''}<div class="tiennv"><i data-nvt="${i}" style="width:${q.co / v.can * 100}%"></i><b data-nv="${i}">${dem(q)}</b></div></div>
    <div class="nutviec"><span class="quanv">${icon('da')} ${NV.da}</span>${q.nhan ? '<b class="hop">Đã nhận</b>' : x ? `<button class="nut chinh" data-act="nhannv:${i}" aria-label="Nhận quà: ${ten}">Nhận</button>` : `<button class="nut" data-act="toinv:${q.k}" aria-label="Tới chỗ làm: ${ten}">Tới</button>${doiDuocNV(S, q) ? `<button class="nut" data-act="doinv:${i}" aria-label="Đổi việc khác thay cho: ${ten}">Đổi</button>` : ''}`}</div></div>`; };
  return { ten: 'Nhiệm vụ ngày', html: `<div class="linhnv"><span class="anhlinh" aria-hidden="true"></span><p><b>Linh</b>${tam.linhNV || LOI_NV.moi[N.ngay % LOI_NV.moi.length]}</p></div>
    ${N.bu ? `<p class="hop">Quà hôm qua bạn quên nhận đã tự cộng: ${chuQuaNV(N.bu)}.</p>` : ''}
    <div class="ruongnv ${moDuoc(S) ? 'san' : ''}">${hinhNV(N.ruong ? 2 : 1)}<div><b>Rương ngày</b>${N.ruong || moDuoc(S) ? '' : `<small>nhận đủ ${N.ds.length} việc để mở</small>`}<div class="nacnv" role="img" aria-label="Đã nhận ${n} trên ${N.ds.length} nhiệm vụ">${N.ds.map((q, i) => `<i class="${i < n ? 'co' : ''}"></i>`).join('')}</div><p class="quanv"><span>${icon('da')} ${B.da}</span><span>${TT} ${B.tinhThe} Tinh thể cộng điểm</span>${N.ruong ? '' : `<span>${icon('vang')} <span data-nvv>${soGon(quaRuong(S).vang)}</span></span>`}</p></div>
      ${N.ruong ? '<b class="hop">Đã mở hôm nay</b>' : moDuoc(S) ? '<button class="nut chinh" data-act="moruong">Mở rương</button>' : ''}</div>
    ${cho > 1 ? `<button class="nut chinh" data-act="nhannv">Nhận hết ${cho} phần quà</button>` : ''}${N.ds.map(viec).join('')}
    <p class="phu"><span data-nvg>${gio()}</span>. Chỉ đếm khi bạn đang mở game.${N.doi < NV.doi ? ` Hôm nay còn đổi được ${NV.doi - N.doi} việc.` : ''}</p>` };
}
const ghi = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
export function capNhatNV(S, n) {
  for (const e of n.querySelectorAll('[data-nv]')) { const q = S.nv.ds[e.dataset.nv]; ghi(e, dem(q)); n.querySelector(`[data-nvt="${e.dataset.nv}"]`).style.width = q.co / VIEC[q.k].can * 100 + '%'; }
  ghi(n.querySelector('[data-nvv]'), soGon(quaRuong(S).vang)); ghi(n.querySelector('[data-nvg]'), gio());
}
