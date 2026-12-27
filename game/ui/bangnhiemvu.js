// Bảng Hằng ngày, 3 ngăn: Nhiệm vụ, Điểm danh, Thành tựu (tam.ngan: 'nv', 'dd', 'tt'; ngăn 'tt' ở bangthanhtuu.js). Chỉ vẽ lại khi có việc xong, nhận quà hoặc đổi (dauNV); số đếm và giờ thì ghi tại chỗ (capNhatNV).
import { NV, VIEC, LOI_NV } from '../data/nhiemvu.js';
import { DDANH } from '../data/diemdanh.js';
import { ngayDD, chuaNhanDD, mocDuoc, coQuaDD, loiDD, tenQua } from '../logic/diemdanh.js';
import { coQuaNV, tenViec, xongNV, moDuoc, quaRuong, doiDuocNV, conGiay, chuQuaNV } from '../logic/nhiemvu.js';
import { so, soGon } from '../logic/dinhdang.js';
import { icon, hinhNL, hinhDD } from './icon.js';
import { dongTuan } from './bangtuan.js';
import { hinhRuong } from './bangruong.js';
import { conFree } from '../logic/ruong.js';
import { coQuaTT } from '../logic/thanhtuu.js';
import { nganThanhTuu, dauTT, capNhatTT } from './bangthanhtuu.js';

export const hinhNV = i => `<span class="hnv" aria-hidden="true" style="background-position:${i * 50}% 0"></span>`;   // 0 cuộn giấy, 1 rương đóng, 2 rương mở
export const dauNV = S => JSON.stringify([S.nv.ngay, S.nv.ds.map(q => q.k + (q.nhan ? 2 : +xongNV(q))), S.nv.doi, S.nv.ruong, S.dd.tong, S.dd.nhan, S.dd.moc, dauTT(S)]);
const gio = () => { const p = Math.ceil(conGiay(Date.now()) / 60), g = Math.floor(p / 60); return `${g ? g + ' giờ ' : ''}${p % 60 || !g ? p % 60 + ' phút' : ''}`.trim(); };
const dem = q => `${so(q.co)} / ${so(VIEC[q.k].can)}`;

const linh = loi => `<div class="linhnv"><span class="anhlinh" aria-hidden="true"></span><p><b>Linh</b>${loi}</p></div>`, loiViec = S => LOI_NV.moi[S.nv.ngay % LOI_NV.moi.length];

function nganNhiemVu(S, tam) {
  const N = S.nv, n = N.ds.filter(q => q.nhan).length, cho = N.ds.filter(q => xongNV(q) && !q.nhan).length, B = NV.ruong;
  const viec = (q, i) => { const v = VIEC[q.k], x = xongNV(q), ten = tenViec(q.k); return `<div class="viecnv ${q.nhan ? 'roi' : x ? 'xong' : ''}"><div><b>${ten}</b>${v.phu ? `<small>${v.phu}</small>` : ''}<div class="tiennv"><i data-nvt="${i}" style="width:${q.co / v.can * 100}%"></i><b data-nv="${i}">${dem(q)}</b></div></div>
    <div class="nutviec"><span class="quanv">${icon('da')} ${NV.da}</span>${q.nhan ? '<b class="hop">Đã nhận</b>' : x ? `<button class="nut chinh" data-act="nhannv:${i}" aria-label="Nhận quà: ${ten}">Nhận</button>` : `<button class="nut" data-act="toinv:${q.k}" aria-label="Tới chỗ làm: ${ten}">Tới</button>${doiDuocNV(S, q) ? `<button class="nut" data-act="doinv:${i}" aria-label="Đổi việc khác thay cho: ${ten}">Đổi</button>` : ''}`}</div></div>`; };
  return `${linh(tam.linhNV || loiViec(S))}
    ${N.bu ? `<p class="hop">Quà hôm qua bạn quên nhận đã tự cộng: ${chuQuaNV(N.bu)}.</p>` : ''}
    <div class="ruongnv ${moDuoc(S) ? 'san' : ''}">${hinhNV(N.ruong ? 2 : 1)}<div><b>Rương ngày</b>${N.ruong || moDuoc(S) ? '' : `<small>nhận đủ ${N.ds.length} việc để mở</small>`}<div class="nacnv" role="img" aria-label="Đã nhận ${n} trên ${N.ds.length} nhiệm vụ">${N.ds.map((q, i) => `<i class="${i < n ? 'co' : ''}"></i>`).join('')}</div><p class="quanv"><span>${icon('da')} ${B.da}</span><span>${hinhDD(0)} ${B.tinhThe} Tinh thể cộng điểm</span>${N.ruong ? '' : `<span>${icon('vang')} <span data-nvv>${soGon(quaRuong(S).vang)}</span></span>`}</p></div>
      ${N.ruong ? '<b class="hop">Đã mở hôm nay</b>' : moDuoc(S) ? '<button class="nut chinh" data-act="moruong">Mở rương</button>' : ''}</div>
    ${cho > 1 ? `<button class="nut chinh" data-act="nhannv">Nhận hết ${cho} phần quà</button>` : ''}${N.ds.map(viec).join('')}
    <p class="phu">Nhiệm vụ mới sau <span data-nvg>${gio()}</span>. Chỉ đếm khi bạn đang mở game.${N.doi < NV.doi ? ` Hôm nay còn đổi được ${NV.doi - N.doi} việc.` : ''}</p>${conFree(S) ? `<div class="nhactuan">${hinhRuong('tiepte')}<p><b>Rương Tiếp tế miễn phí</b><small>Hôm nay chưa mở, ở Shop trang bị.</small></p><button class="nut ngan" data-act="quayruong">Tới</button></div>` : ''}${dongTuan()}`;
}
const hinhQua = k => k === 'da' ? `<span class="daqua">${icon('da')}</span>` : k === 'tinhThe' ? hinhDD(0) : hinhNL(k);
function nganDiemDanh(S, tam) {
  const D = S.dd, nay = ngayDD(S), cuoi = DDANH.qua.length, o = (q, i) => { const n = i + 1, xong = n < nay || n === nay && D.nhan; return `<div class="ngaydd ${xong ? 'xong' : n === nay ? 'nay' : ''} ${n === cuoi ? 'lon' : ''}" role="listitem"><b>Ngày ${n}</b><div class="quadd">${Object.entries(q).map(([k, s]) => `<span>${hinhQua(k)}<b>${so(s)}</b><small>${tenQua(k)}</small></span>`).join('')}</div>${xong ? '<span class="tich" role="img" aria-label="đã nhận"></span>' : ''}</div>`; };
  const moc = ([n, da], i) => `<div class="${i < D.moc ? 'xong' : ''}"><b>${n} ngày</b><span class="quanv">${icon('da')} ${da}</span>${i < D.moc ? '<b class="hop">Đã nhận</b>' : i === D.moc && mocDuoc(S) ? `<button class="nut chinh" data-act="nhanmoc" aria-label="Nhận ${da} đá quý của mốc ${n} ngày">Nhận</button>` : `<small>${Math.min(n, D.tong)} / ${n}</small>`}</div>`;
  return `${linh(tam.linhNV || (D.nhan ? loiViec(S) : loiDD(S)))}${chuaNhanDD(S) ? `<button class="nut chinh" data-act="nhandd">${hinhDD(1)}Nhận quà ngày ${nay}</button>` : `<p class="sau">Quà ngày ${nay % cuoi + 1} mở sau <span data-nvg>${gio()}</span></p>`}
    <div class="luoidd" role="list">${DDANH.qua.map(o).join('')}</div><h3>Đã điểm danh ${so(D.tong)} ngày</h3><div class="mocdd">${DDANH.moc.map(moc).join('')}</div><p class="phu">Hôm nào mở game thì được tính một ngày. Nghỉ vài hôm cũng không mất, lần sau nhận tiếp.</p>`;
}
export function bangHangNgay(S, tam) {
  const n = tam.ngan ||= chuaNhanDD(S) ? 'dd' : 'nv', nut = (k, ten, qua) => `<button data-act="ngannv:${k}" aria-pressed="${n === k}"${qua ? ` class="cocham" aria-label="${ten}, có quà chưa nhận"` : ''}>${ten}</button>`;
  return { ten: 'Hằng ngày', html: `<div class="chon rong" role="group" aria-label="Phần đang xem">${nut('nv', 'Nhiệm vụ', coQuaNV(S))}${nut('dd', 'Điểm danh', coQuaDD(S))}${nut('tt', 'Thành tựu', coQuaTT(S))}</div>${(n === 'tt' ? nganThanhTuu : n === 'dd' ? nganDiemDanh : nganNhiemVu)(S, tam, linh)}` };
}
const ghi = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
export function capNhatNV(S, n) {
  for (const e of n.querySelectorAll('[data-nv]')) { const q = S.nv.ds[e.dataset.nv]; ghi(e, dem(q)); n.querySelector(`[data-nvt="${e.dataset.nv}"]`).style.width = q.co / VIEC[q.k].can * 100 + '%'; }
  capNhatTT(S, n); ghi(n.querySelector('[data-nvv]'), soGon(quaRuong(S).vang)); ghi(n.querySelector('[data-nvg]'), gio());
}
