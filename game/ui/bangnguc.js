// Bảng Ngục Sâu và ô Ngục trên bản đồ. Số chạy liên tục có data-ng, ghi bởi capNhatNg để không phải dựng lại.
import { N4 } from '../data/kynang.js';
import { NGUC, CANH_NG, canhTang, HANG_NG, THUONG_NG, THU_THACH, NHANH3, DS_NHANH3 } from '../data/nguc.js';
import { tenVP, DAI_CHUA } from '../data/trangbi.js';
import { NGHE } from '../data/thosan.js';
import { bacCao, daQua, tangKe, tangDau, mocCua, congTran, soQuai, sachNg, doiDang, coTheChon, chanNguoi, chanVao, luatTuan, trongNg } from '../logic/nguc.js';
import { chiSo, dpsThe } from '../logic/thosan.js';
import { so, soGon, soLe } from '../logic/dinhdang.js';
import { hinhNL } from './icon.js';

const dong = (a, b) => `<div class="dong"><span>${a}</span><b>${b}</b></div>`, phut = t => `${Math.floor(Math.ceil(t) / 60)}:${String(Math.ceil(t) % 60).padStart(2, '0')}`;
const nhom = (ten, act, ds, dang) => `<div class="chon rong" role="group" aria-label="${ten}">${ds.map(([k, t]) => `<button data-act="${act}:${k}" aria-pressed="${dang === k}">${t}</button>`).join('')}</div>`;
const gat = (act, bat, ten, phu) => `<div class="dong"><span>${ten}<small>${phu}</small></span><button class="gat" role="switch" data-act="${act}" aria-checked="${!!bat}" aria-label="${ten}"><i></i></button></div>`;
const doNhat = K => [...Object.entries(K.nhat).map(([id, n]) => dong(`${hinhNL(id)} ${tenVP(id)}`, '+' + so(n))), ...(K.dai6 ? [dong('Đai Cự Thú bậc 6', `+${K.dai6}`)] : []), ...(K.dai ? [dong('Đai', `+${K.dai}`)] : []), ...(K.da ? [dong('Đá quý', '+' + so(K.da))] : []), dong('Vàng cho thợ săn', '+' + soGon(Math.round(K.vang)))].join('');

// Tổng kết một lượt
export function bangKetNguc(S) {
  const K = S.r?.ng?.kq; if (!K) return { ten: 'Ngục Sâu', html: '<p class="phu">Chưa có lượt nào.</p>' };
  return { ten: 'Ngục Sâu', html: `<h3>${K.vi}</h3><p>${K.luat != null ? 'Thử thách tuần' : 'Ngục'} bậc ${K.b} · ${K.qua ? 'qua được tầng ' + K.qua : 'chưa qua tầng nào'}${K.guc ? ` · ${K.guc} người gục` : ''}</p>${K.moi ? `<p>Cả thị trấn được cộng thêm ${soLe(+(K.moi * NGUC.cong * 100).toFixed(1))}% ATK và DEF.</p>` : ''}${doNhat(K)}<div class="chan"><button class="nut chinh" data-act="nguc">Về bảng Ngục Sâu</button></div>` };
}
export function bangNguc(S, { lui } = {}) {
  const N = S.ng, L = S.r?.ng?.luot, cao = bacCao(S), b = Math.min(N.bac, cao), qua = daQua(S, b), doi = doiDang(S), nguoi = coTheChon(S), luat = THU_THACH.luat[luatTuan(Date.now())], chan = chanVao(S), chanT = chanVao(S, true), T = THUONG_NG;
  const sach = h => { const s = sachNg(b, h), t = T[h]; return [...Object.entries(t.do), ...(s.sach ? [['cothu.' + N.nhanh, s.sach]] : []), ...(s.toanNang ? [['toanthu.0', s.toanNang]] : [])].map(([id, n]) => dong(`${hinhNL(id)} ${tenVP(id)}`, so(n))).join('') + (b >= NGUC.tuSach ? dong(`${hinhNL('thuctinh.0')} ${tenVP('thuctinh.' + N.nhanh)}`, t.thucTinh < 1 ? `${t.thucTinh * 100}% ra 1` : '1') : '') + (h === 'chua' && b >= N4.roi.tuBac ? dong(`${hinhNL('ngoctk.0')} ${tenVP('ngoctk.0')}`, N4.roi.chua) : '') + dong(h === 'chua' && b >= DAI_CHUA ? 'Đai Cự Thú bậc 6' : 'Đai bậc ' + Math.min(5, b), t.dai < 1 ? `${t.dai * 100}% ra 1` : '1') + dong('Đá quý, lần đầu qua', t.da); };
  return { ten: 'Ngục Sâu', html: `
    ${L ? `<h3>${L.luat != null ? 'Thử thách tuần' : 'Ngục'} bậc ${L.b}</h3><p data-ng="luot"></p>${gat('ngauto', N.auto, 'Tự động đột kích tầng tiếp', 'Tắt thì qua mỗi tầng đội đứng chờ bạn.')}
      ${L.st === 'doi' ? '<button class="nut chinh" data-act="ngtiep">Đánh tiếp</button>' : ''}<button class="nut" data-act="canh:ng">Xem đội trong Ngục</button>${lui ? '<p>Rút lui thì giữ đồ đã nhặt, chìa không trả lại.</p><div class="doi"><button class="nut" data-act="nghoi">Ở lại</button><button class="nut nguy" data-act="nglui">Rút lui</button></div>' : '<button class="nut" data-act="nghoi:co">Rút lui</button>'}`
      : S.r?.ng?.kq ? '<button class="nut" data-act="ngket">Kết quả lượt vừa rồi</button>' : ''}
    <h3>Chọn bậc và tầng</h3><div class="ngbac"><button class="nut" data-act="ngbac:-1" aria-label="Bậc thấp hơn" ${b > 0 ? '' : 'disabled'}>−</button><p><b>Bậc ${b}</b><small>${qua ? `Đã qua tầng ${qua} / ${NGUC.tang}` : 'Chưa qua tầng nào'}</small></p><button class="nut" data-act="ngbac:1" aria-label="Bậc cao hơn" ${b < cao ? '' : 'disabled'}>+</button></div>
    <p class="phu">${cao >= S.tg ? `Bậc ${cao + 1} mở khi thị trấn tới thế giới ${cao + 1} và đội qua tầng ${NGUC.tang} bậc ${cao}.` : `Qua tầng ${NGUC.tang} bậc ${cao} để mở bậc ${cao + 1}.`}</p>
    ${nhom('Bắt đầu từ tầng', 'ngtu', [[0, `Tầng kế: ${tangKe(S, b)}`], ...mocCua(S, b).map(m => [m, 'Tầng ' + m])], mocCua(S, b).includes(N.tu) ? N.tu : 0)}
    ${dong('Cảnh', canhTang(tangDau(S, b))[0])}${dong('Máu Chúa Ngục', soGon(soQuai(b, NGUC.tang, 'chua').hp))}
    <h3>Đội</h3>${nhom('Đội hình', 'ngdoi', Array.from({ length: NGUC.soDoi }, (_, i) => [i, 'Đội ' + (i + 1)]), N.chon)}
    <div class="ngo">${Array.from({ length: NGUC.doi }, (_, i) => { const h = doi[i], c = h && chanNguoi(S, h); return h ? `<button data-act="ngnguoi:${h.id}" aria-label="Bỏ ${h.ten} khỏi đội"><b>${h.ten}</b><small>${NGHE[h.nghe].ten} · ${soGon(dpsThe(h))} DPS</small>${c && !L ? `<small class="ban">${c}</small>` : ''}</button>` : '<span>Trống</span>'; }).join('')}</div>
    ${nguoi.length ? `<div class="nguoi" role="group" aria-label="Thêm vào đội">${nguoi.filter(h => !doi.includes(h)).map(h => `<button data-act="ngnguoi:${h.id}" ${doi.length >= NGUC.doi ? 'disabled' : ''}>${h.ten}<small>${NGHE[h.nghe].ten}</small></button>`).join('')}</div>` : `<p class="phu">Chưa có ai trong thị trấn đủ thức tỉnh cho thế giới ${S.tg}.</p>`}
    <button class="nut" data-act="nggoiy" ${nguoi.length ? '' : 'disabled'}>Gợi ý đội</button><p class="phu">Nên có Hiệp sĩ hoặc Chiến binh để giữ quái cho Cung thủ và Pháp sư.</p>
    ${L ? '' : gat('ngauto', N.auto, 'Tự động đột kích tầng tiếp', 'Tắt thì qua mỗi tầng đội đứng chờ bạn.')}${gat('ngtuvao', N.tuVao, 'Tự vào khi có chìa', 'Đội đang chọn rảnh là xuống Ngục.')}
    <h3>Cả thị trấn</h3>${dong('ATK và DEF', `+${soLe(+(congTran(S) * 100).toFixed(1))}%`)}<p class="phu">Từ bậc ${NGUC.tuCong}, mỗi tầng qua lần đầu cộng ${soLe(NGUC.cong * 100)}% cho mọi thợ săn, giữ mãi.</p>
    ${S.tg >= NGUC.tuSach ? `<h3>Cổ Thư và Đá Thức Tỉnh</h3><p class="phu">Chọn nhánh nghề 3 muốn nhặt. Rơi từ bậc ${NGUC.tuSach}.</p><div class="nguoi" role="group" aria-label="Nhánh nghề 3">${Object.entries(NHANH3).flatMap(([n, ds]) => ds.map(t => { const i = DS_NHANH3.indexOf(t); return `<button data-act="ngnhanh:${i}" aria-pressed="${i === N.nhanh}">${t}<small>${NGHE[n].ten}</small></button>`; })).join('')}</div>` : ''}
    <h3>Thưởng ở bậc ${b}</h3><h4>${HANG_NG.cai.ten}, mỗi 5 tầng</h4>${sach('cai')}<h4>${HANG_NG.chua.ten}, tầng ${NGUC.tang}</h4>${sach('chua')}
    <h3>Thử thách tuần</h3><p><b>${luat[0]}.</b> ${luat[1]}</p><p class="phu">Mỗi ngày 1 lượt, không tốn chìa, đánh ở bậc ${cao}. Qua tầng ${THU_THACH.tang} được 1 Huy hiệu.</p><button class="nut" data-act="ngthu" ${chanT ? 'disabled' : ''}>${chanT || 'Vào thử thách'}</button>
    ${dong(`${hinhNL('huyhieu')} Huy hiệu`, `${so(N.huy)} / ${THU_THACH.doi}`)}<button class="nut" data-act="nghuy" ${N.huy >= THU_THACH.doi ? '' : 'disabled'}>Đổi ${THU_THACH.doi} Huy hiệu lấy 1 Đai từ Hiếm trở lên</button>
    <div class="chan ngchan"><p>${hinhNL('chia.0')}<b>${so(S.kho['chia.0'] || 0)} chìa</b><small>Thủ lĩnh rơi, tỉ lệ ${NGUC.chia * 100}%</small></p><button class="nut chinh" data-act="ngvao" ${chan ? 'disabled' : ''}>${chan || `Xuống tầng ${tangDau(S, b)}, tốn 1 chìa`}</button></div>` };
}
export function chuNguc(S) {
  const V = S.r?.ng, L = V?.luot; if (!L) return `Chưa có đội trong Ngục · ${so(S.kho['chia.0'] || 0)} chìa`;
  const n = trongNg(S).length; return !L.vao ? `Chờ đội tới cửa · ${n}/${L.ids.length} người` : L.st === 'danh' ? `Còn ${phut(L.t)} · ${V.quai.length} quái · ${n} người` : L.st === 'doi' ? `Đã qua tầng ${L.tang}, đang chờ bạn` : `Đã qua tầng ${L.tang}, nghỉ một chút`;
}
export function capNhatNg(S, goc) { const e = goc.querySelector('[data-ng="luot"]'), L = S.r?.ng?.luot; if (e && L) { const t = `Tầng ${L.tang} · ${chuNguc(S)}`; if (e.textContent !== t) e.textContent = t; } }

// Ô Ngục dưới thanh trên. dauONguc đổi thì dựng lại, còn lại chỉ ghi chữ và thanh máu.
const doiO = S => { const L = S.r.ng.luot; return L.ids.map(id => S.thoSan.find(h => h.id === id)).filter(Boolean); };
export const dauONguc = (S, lui) => { const L = S.r?.ng?.luot; return 'ng' + (L ? [L.b, L.tang, L.st === 'doi', S.ng.auto, !!lui, L.ids, Object.values(L.nhat), L.dai].join('/') : ''); };
export function oNguc(S, lui) {
  const L = S.r?.ng?.luot, chiTiet = '<button data-act="nguc">Chi tiết</button>'; if (!L) return `<div class="b-ng"><span class="chu"><b>Ngục Sâu</b><small></small></span>${chiTiet}</div>`;
  const nhat = Object.entries(L.nhat); return `<div class="b-ng co"><span class="chu"><b>${L.luat != null ? 'Thử thách' : 'Ngục'} bậc ${L.b} · ${CANH_NG[Math.min(4, Math.floor((L.tang - 1) / 10))][0]} · Tầng ${L.tang}/${L.luat != null ? THU_THACH.tang : NGUC.tang}</b><small></small></span>${chiTiet}
    <span class="ngmau">${doiO(S).map(h => `<span><small>${h.ten}</small><span class="mau"><i></i></span></span>`).join('')}</span>${nhat.length || L.dai || L.dai6 ? `<span class="ngnhat">${nhat.map(([id, n]) => `<span>${hinhNL(id)}${soGon(n)}</span>`).join('')}${L.dai || L.dai6 ? `<span>Đai ${L.dai + L.dai6}</span>` : ''}</span>` : ''}
    <span class="ngnut">${lui ? '<button data-act="nghoi">Ở lại</button><button data-act="nglui">Rút lui thật</button>' : `<button data-act="ngauto" aria-pressed="${S.ng.auto}">Tự động: ${S.ng.auto ? 'bật' : 'tắt'}</button>${L.st === 'doi' ? '<button data-act="ngtiep">Đánh tiếp</button>' : ''}<button data-act="nghoi:co">Rút lui</button>`}</span></div>`;
}
export function capNhatONguc(S, e) {
  const t = e.querySelector('small'), chu = chuNguc(S); if (t.textContent !== chu) t.textContent = chu; if (!S.r?.ng?.luot) return;
  const m = e.querySelectorAll('.ngmau i'); doiO(S).forEach((h, i) => { if (m[i]) m[i].style.width = (h.chet || h.r?.bc !== 'ng' ? 0 : Math.max(0, Math.min(1, h.hp / chiSo(h).hp)) * 100) + '%'; });
}
