// Thám hiểm: ngăn trong Tòa thị chính (nganThamHiem) và ba thẻ con: chọn nơi đi (theNoi), một con thú (theThuTH), rương vừa mở (theRuongTH).
// Giờ còn lại và thanh chạy ghi tại chỗ bằng capNhatTH; còn lại đổi thì vẽ lại.
import { TH, CON_TH, KN_TH, DS_KN_TH, NOI_TH, DO_QUY } from '../data/thamhiem.js';
import { canXP, conDiem, capTB, daMoNoi, noiCao, congTH, choMo, dangDi, gioDi, thuongTH, moTH, datLaiDuoc, conNang, giaNang, xpNang, chanNang } from '../logic/thamhiem.js';
import { KHU, NGUYEN_LIEU } from '../data/quai.js';
import { bacTG } from '../data/thegioi.js';
import { tenVP } from '../data/trangbi.js';
import { so, soLe, soGon, phanTram } from '../logic/dinhdang.js';
import { icon, hinhNL, hinhDD } from './icon.js';

const hinhCon = (i, cot = 0) => `<span class="hcon" aria-hidden="true" style="background-position:${cot * 50}% ${i * 50}%"></span>`;
const hinhTH = i => `<span class="hic" aria-hidden="true" style="background-position:${i % 4 / 3 * 100}% ${Math.floor(i / 4) * 50}%"></span>`;   // 0–4 nơi đi, 5–8 bốn kỹ năng, 9 rương đóng, 10 rương mở, 11 bản đồ
const HINH_KN = Object.fromEntries(DS_KN_TH.map((k, i) => [k, 5 + i])), NGAN = { xp: 'EXP', vang: 'Vàng', nl: 'Thêm rương', quy: 'Đồ quý' };
export const chuGio = s => { const p = Math.ceil(s / 60), g = Math.floor(p / 60); return s < 60 ? Math.ceil(s) + ' giây' : [g && g + ' giờ', p % 60 && p % 60 + ' phút'].filter(Boolean).join(' '); };
const tenDo = k => k === 'tinhThe' ? 'Tinh thể cộng điểm' : tenVP(k), hinhDo = k => k === 'tinhThe' ? hinhDD(0) : hinhNL(k), dong = (a, b) => `<div class="dong"><span>${a}</span><b>${b}</b></div>`;
const thanhXP = c => { const x = c.cap >= TH.capMax, n = canXP(c.cap); return `<div class="tiennv"><i style="width:${x ? 100 : c.xp / n * 100}%"></i><b>${x ? 'Cấp cao nhất' : `${so(c.xp)} / ${so(n)} EXP`}</b></div>`; };
const nhomCong = S => { const C = congTH(S); return `<div class="nhomth">${DS_KN_TH.map(k => `<span>${hinhTH(HINH_KN[k])}<b>+${phanTram(C[k])}</b><small>${NGAN[k]}</small></span>`).join('')}</div>`; };
const chuNang = S => `Nâng EXP hôm nay: còn ${conNang(S)} / ${TH.nang.length} lần`;
export const noiChon = S => daMoNoi(S, S.th.noi) ? S.th.noi : noiCao(S);

function chuyen(S, goi) {
  const d = S.th.di, ten = d && NOI_TH[d.noi].ten;
  if (!d) return `<div class="chuyendi">${hinhTH(11)}<div><b>Cả nhóm đang nghỉ</b><small>Ba con luôn đi chung một chuyến. Tắt game vẫn đi tiếp.</small></div><button class="nut chinh" data-act="noith">Đi thám hiểm</button></div>`;
  if (choMo(S)) return `<div class="chuyendi san">${hinhTH(9)}<div><b>Cả nhóm đã về</b><small>Rương từ ${ten} đang chờ mở.</small></div><button class="nut chinh" data-act="moth">Mở rương</button></div>`;
  return `<div class="chuyendi">${hinhTH(d.noi)}<div><b>${ten}</b>${d.xa ? '<small>Đi xa hơn</small>' : ''}<div class="ap"><i data-tht></i></div><small>Còn <span data-thc></span></small></div>${goi ? '<p class="phu">Gọi về bây giờ thì không có thưởng.</p><div class="doi"><button class="nut" data-act="goith">Để đi tiếp</button><button class="nut nguy" data-act="goith:co">Gọi về</button></div>' : '<button class="nut" data-act="goith:hoi">Gọi về</button>'}</div>`;
}
export function nganThamHiem(S, goi) {
  if (!moTH(S)) return `<p class="nhan khoa">${icon('khoa')} Mở khi Tòa thị chính đạt cấp ${TH.mo}</p><p>Ba con thú sẽ đi thám hiểm và mang rương về cho thị trấn.</p><div class="bathu">${CON_TH.map((c, i) => `<div class="mocon">${hinhCon(i)}<b>${c.ten}</b></div>`).join('')}</div>`;
  return `${chuyen(S, goi)}<h3>Cả nhóm đang cộng</h3>${nhomCong(S)}<h3>Ba con thú</h3><p class="phu">${chuNang(S)}</p>
    <div class="bathu">${CON_TH.map((c, i) => { const t = S.th.con[i], n = conDiem(t); return `<button data-act="thuth:${i}" class="${n ? 'cocham' : ''}" aria-label="${c.ten}, cấp ${t.cap}${n ? `, còn ${n} điểm chưa chia` : ''}">${hinhCon(i)}<b>${c.ten}</b><small>Cấp ${t.cap}</small>${thanhXP(t)}</button>`; }).join('')}</div>`;
}

// --- chọn nơi đi ---
const chuQuy = q => { const n = Math.floor(q + 1e-9), d = q - n; return n ? `${n} món${d > .0001 ? `, ${phanTram(d)} có thêm 1 món` : ''}` : phanTram(q); };
export function theNoi(S, xem) {
  const chon = xem ?? noiChon(S), xa = S.th.xa, T = thuongTH(S, chon, xa), N = NOI_TH[chon], mo = daMoNoi(S, chon);
  const noi = (N, i) => { const mo = daMoNoi(S, i), gio = chuGio(gioDi(i, xa)); return `<button class="noidi ${mo ? '' : 'chuamo'}" data-act="chonnoi:${i}" aria-pressed="${i === chon}" aria-label="${N.ten}, ${mo ? gio : `cần cấp trung bình ${N.cap}`}">${hinhTH(i)}<small>${mo ? gio : `Cấp ${N.cap}`}</small></button>`; };
  return { ten: 'Đi thám hiểm', html: `<div class="dsnoi">${NOI_TH.map(noi).join('')}</div><h3>${N.ten}</h3>${mo ? '' : `<p class="thieunoi">Cần cấp trung bình ${N.cap}. Ba con đang có ${soLe(capTB(S))}.</p>`}
    <div class="dong"><span>Đi xa hơn<small>Thời gian ×${TH.xa.gio}, phần thưởng ×${soLe(TH.xa.thuong)}. Đá quý không tăng.</small></span><button class="gat" role="switch" data-act="xath" aria-checked="${xa}" aria-label="Đi xa hơn"><i></i></button></div>
    ${dong('Thời gian', chuGio(T.giay))}${dong('EXP mỗi con', '+' + so(T.xp))}${dong('Đá quý', `${icon('da')} ${T.da}`)}${dong('Vàng', `${icon('vang')} ${soGon(T.vang)}`)}
    <div class="dong"><span>Rương nguyên liệu<small>${T.khu ? KHU[T.khu].ten : 'Một trong ba khu săn'}, bậc ${bacTG(S)}${T.them > 0 ? `<br>${phanTram(T.them)} có thêm 1 rương nữa` : ''}</small></span><b>${so(T.nl[0])} thường<br>${so(T.nl[1])} hiếm</b></div>${dong('Đồ quý', chuQuy(T.quy))}
    <p class="phu">Mỗi món đồ quý là một trong: ${DO_QUY.map(([k, n, t]) => `${n} ${tenDo(k)} (${phanTram(t)})`).join(', ')}.</p>
    <div class="chan"><div class="doi"><button class="nut" data-act="ve">Đóng</button><button class="nut chinh" data-act="dith:${chon}" ${mo ? '' : 'disabled'}>Lên đường</button></div></div>` };
}

// --- một con thú ---
export function theThuTH(S, i, hoi) {
  const c = S.th.con[i], n = conDiem(c), chan = chanNang(S, i), coDiem = c.diem.some(x => x), gia = giaNang(S);
  const kn = (k, j) => { const K = KN_TH[k], d = c.diem[j]; return `<div class="knth">${hinhTH(HINH_KN[k])}<div><b>${K.ten}</b><small>Cấp ${d} / ${K.max} · +${phanTram(d * K.diem)} ${K.chu}</small></div><button class="nut chinh" data-act="diemth:${i}/${k}" aria-label="Thêm 1 điểm ${K.ten}" ${n && d < K.max ? '' : 'disabled'}>+1</button></div>`; };
  return { ten: CON_TH[i].ten, html: `<div class="daucon">${hinhCon(i)}<div><b>Cấp ${c.cap}</b>${thanhXP(c)}<small>${dangDi(S) ? 'Đang đi ' + NOI_TH[S.th.di.noi].ten : 'Đang ở nhà'}</small></div></div>
    <button class="nut chinh" data-act="xpth:${i}" ${chan ? 'disabled' : ''}>Nâng +${so(xpNang(S))} EXP${gia ? ` · ${icon('da')} ${gia}` : ''}</button><p class="phu">${chan === 'Đã đạt cấp tối đa' ? chan : chuNang(S) + ', chung cho cả ba con'}</p>
    <h3>Điểm kỹ năng: còn ${n}</h3>${DS_KN_TH.map(kn).join('')}
    <p class="phu">Cả nhóm hưởng trung bình cộng của ba con: ${Object.entries(congTH(S)).map(([k, v]) => `${NGAN[k].toLowerCase().replace('exp', 'EXP')} +${phanTram(v)}`).join(', ')}.</p>
    ${!coDiem ? '' : hoi ? `<p>Lấy lại ${c.cap - 1 - n} điểm đã chia, tốn ${TH.datLai} đá quý?</p><div class="doi"><button class="nut" data-act="datlaith:${i}">Để sau</button><button class="nut chinh" data-act="datlaith:${i}/co" ${datLaiDuoc(S, i) ? '' : 'disabled'}>${icon('da')} ${TH.datLai} · Đặt lại</button></div>` : `<button class="nut" data-act="datlaith:${i}/hoi">Đặt lại điểm · ${icon('da')} ${TH.datLai}</button>`}
    <div class="chan"><button class="nut" data-act="ve">Đóng</button></div>` };
}

// --- rương vừa mở ---
export function theRuongTH(S, k) {
  const mon = (h, ten, n) => `<span>${h} ${ten} <b>&nbsp;+${n}</b></span>`, [ai, chu] = k.ke;
  return { ten: 'Rương thám hiểm', html: `<div class="daucon">${hinhTH(10)}<div><b>${NOI_TH[k.noi].ten}</b><small>${k.xa ? 'Đi xa hơn · ' : ''}${chuGio(gioDi(k.noi, k.xa))}</small></div></div>
    ${k.linh ? `<div class="linhnv"><span class="anhlinh" aria-hidden="true"></span><p><b>Linh</b>${k.linh}</p></div>` : ''}
    <div class="tui thoang">${mon(icon('da'), 'Đá quý', k.da)}${mon(icon('vang'), 'Vàng', soGon(k.vang))}</div>
    <h3>Đồ quý</h3>${Object.keys(k.quy).length ? `<div class="tui thoang">${Object.entries(k.quy).map(([id, n]) => mon(hinhDo(id), tenDo(id), so(n))).join('')}</div>` : '<p class="phu">Lần này chưa tìm thấy món nào.</p>'}
    <h3>${k.ruong > 1 ? k.ruong + ' rương nguyên liệu' : 'Nguyên liệu'}</h3><div class="tui thoang">${Object.entries(k.nl).map(([id, n]) => mon(hinhNL(id), NGUYEN_LIEU[id.split('.')[0]].ten, so(n))).join('')}</div>
    <h3>EXP mỗi con +${so(k.xp)}</h3>${k.len.length ? k.len.map(([i, a, b]) => dong(CON_TH[i].ten, `Cấp ${a} → ${b}`)).join('') : '<p class="phu">Chuyến này chưa con nào lên cấp.</p>'}
    <h3>Chuyện dọc đường</h3><div class="daucon kechuyen">${hinhCon(ai, 1)}<p>${chu}</p></div>
    <div class="chan"><div class="doi"><button class="nut" data-act="ve">Đóng</button><button class="nut chinh" data-act="ditiepth" ${S.th.di ? 'disabled' : ''}>Đi tiếp như cũ</button></div></div>` };
}

export function capNhatTH(S, n) {
  const c = n.querySelector('[data-thc]'), d = S.th.di; if (!c || !d) return; const t = chuGio(d.con); if (c.textContent !== t) c.textContent = t; n.querySelector('[data-tht]').style.width = (1 - d.con / gioDi(d.noi, d.xa)) * 100 + '%';
}
