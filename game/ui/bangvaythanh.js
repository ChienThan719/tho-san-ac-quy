// Quỷ Vây Thành: ngăn Phòng thủ trong Tòa thị chính (nganPhongThu), hai thẻ con: một cổng (theCong), kết quả sáng hôm sau (theKQVT), và ô trong đêm ở chỗ ô boss (oVT).
import { VT, CONG_VT, NANG_CONG, THUONG_VT } from '../data/vaythanh.js';
import { moVT, homNayTM, denTM, nguoiCong, soCong, xetCong, sucCong } from '../logic/vaythanh.js';
import { trongTran } from '../logic/thosan.js';
import { tenNghe } from '../logic/kynang.js';
import { tenVP, NHOM_QUAI } from '../data/trangbi.js';
import { KHU, DS_KHU, NGUYEN_LIEU } from '../data/quai.js';
import { so, soGon, phanTram } from '../logic/dinhdang.js';
import { icon, hinhNL, hinhDD } from './icon.js';
import { chuGio } from './bangthamhiem.js';

export const hinhVT = i => `<span class="hvt" aria-hidden="true" style="background-position:${i % 4 / 3 * 100}% ${Math.floor(i / 4) * 50}%"></span>`;   // 0 trăng máu, 1 khiên giáo, 2 cổng đóng, 3 cổng vỡ, 4 tháp canh, 5 rương đóng, 6 rương mở, 7 sổ tay, 8 nắng, 9 mưa, 10 sương, 11 giông
const dong = (a, b) => `<div class="dong"><span>${a}</span><b>${b}</b></div>`, tenDo = k => k === 'tinhThe' ? 'Tinh thể cộng điểm' : tenVP(k), hinhDo = k => k === 'tinhThe' ? hinhDD(0) : hinhNL(k);
const nhomCua = G => G.nhom == null ? 'Cả ba nhóm quái' : NHOM_QUAI[G.nhom], khuCong = G => G.nhom == null ? 'Khu săn nào cũng được' : KHU[DS_KHU[G.nhom]].ten;
const phut = t => `${Math.floor(Math.ceil(t) / 60)}:${String(Math.ceil(t) % 60).padStart(2, '0')}`;

export function nganPhongThu(S) {
  if (!moVT(S)) return `<div class="chuyendi">${hinhVT(1)}<div><b>Chưa mở</b><small>Cần Tòa thị chính cấp ${VT.mo} và ${VT.nguoi} thợ săn trong thị trấn (đang có ${trongTran(S).length}).</small></div></div><p>Vào đêm trăng máu, quỷ kéo tới bốn cổng. Thợ săn tự chia nhau giữ cổng tới sáng.</p>`;
  const V = S.r?.vt, W = S.vt, nay = homNayTM(S), T = sucCong(S), max = Math.max(...T, 1);
  const dau = V ? `<div class="chuyendi san">${hinhVT(0)}<div><b>Quỷ đang vây thành</b><small data-vtc></small></div><button class="nut chinh" data-act="xemcong">Tới xem</button></div>`
    : W.kq ? `<div class="chuyendi san">${hinhVT(5)}<div><b>Trời đã sáng</b><small>Giữ được ${W.kq.giu.filter(x => x).length} cổng. Phần thưởng đang chờ nhận.</small></div><button class="nut chinh" data-act="kqvt">Mở rương</button></div>`
    : `<div class="chuyendi">${hinhVT(0)}<div><b>${nay ? 'Đêm nay trăng máu' : 'Đêm trăng máu kế tiếp'}</b><small>${nay ? 'Quỷ tới lúc 20:00, trời tối là mọi người ra cổng.' : ''} Còn <span data-vtc></span></small></div></div>`;
  return `${dau}${dong('Mức vây thành', W.muc || 'Tự chọn vừa sức')}${W.cao ? dong('Mức cao nhất', W.cao) : ''}<h3>Bốn cổng</h3><p class="phu">Thợ săn tự chia, ai giữ cổng nào thì giữ luôn cổng đó.</p>
    <div class="luoi cong4">${CONG_VT.map((G, i) => { const n = nguoiCong(S, i).length, x = xetCong(S, i), C = V?.cong[i]; return `<button class="o ${x?.duoc ? 'cocham' : ''}" data-act="cong:${i}" aria-label="${G.ten}, cấp ${W.cap[i]}, ${n} người giữ${x?.duoc ? ', nâng được' : ''}">${hinhVT(C?.vo ? 3 : 2)}<b>${G.ten}</b><small>Cấp ${W.cap[i]} · ${n} người</small><span class="ap suc"><i style="width:${T[i] / max * 100}%"></i></span></button>`; }).join('')}</div><p class="phu">Thanh dưới mỗi cổng là sức của những người đang giữ.</p>`;
}

export function theCong(S, i) {
  const G = CONG_VT[i], ds = nguoiCong(S, i), cap = S.vt.cap[i], c = soCong(S, i, ds), x = xetCong(S, i), C = S.r?.vt?.cong[i], dongCo = (ten, co, can, chu) => `<div class="dong${co < can ? ' thieu' : ''}"><span>${ten}</span><b>${chu}</b></div>`;
  const nl = (ten, co, can) => dongCo(`${ten}<small>${khuCong(G)}</small>`, co, can, `${so(co)} / ${so(can)}`);
  return { ten: G.ten, html: `<div class="daucon">${hinhVT(C?.vo ? 3 : 2)}<div><b>Cấp ${cap} / ${NANG_CONG.max}</b><small>${nhomCua(G)} kéo tới</small>${C ? `<div class="ap"><i data-vth="${i}"></i></div>` : ''}</div></div>
    ${dong('Máu cổng', soGon(c.hp))}${dong('DEF', soGon(Math.round(c.def)))}<div class="dong"><span>Tháp canh<small>${NANG_CONG.nhipThap} giây bắn một phát</small></span><b>${cap ? soGon(c.thap) + ' ATK' : 'Chưa có'}</b></div>
    <h3>${ds.length} người giữ cổng</h3>${ds.length ? `<div class="giucong">${ds.map(h => `<button class="nut" data-act="ts:${h.id}">${h.ten}<small>${tenNghe(h)}</small></button>`).join('')}</div>` : '<p class="phu">Chưa có ai. Người mới tới sẽ tự nhận cổng yếu nhất.</p>'}
    ${x ? `<h3>Nâng lên cấp ${cap + 1}</h3><p class="phu">Mỗi cấp thêm ${phanTram(NANG_CONG.mau)} máu cổng và ${phanTram(NANG_CONG.thap)} sức bắn của tháp canh. Nguyên liệu bậc nào cũng nhận, lấy bậc thấp trước.</p>${dongCo('Vàng', S.vang, x.vang, `${icon('vang')} ${soGon(x.vang)}`)}${nl('Nguyên liệu thường', x.coThuong, x.thuong)}${nl('Nguyên liệu hiếm', x.coHiem, x.hiem)}` : '<p class="phu">Cổng đã đạt cấp cao nhất.</p>'}
    <div class="chan"><div class="doi"><button class="nut" data-act="ve">Đóng</button>${x ? `<button class="nut chinh" data-act="nangcong:${i}" ${x.duoc ? '' : 'disabled'}>Nâng cổng</button>` : ''}</div></div>` };
}

export function theKQVT(S) {
  const k = S.vt.kq, giu = k.giu.filter(x => x).length, coQuai = k.giu.filter(x => x !== null).length, mon = (h, ten, n) => `<span>${h} ${ten} <b>&nbsp;+${n}</b></span>`, doi = k.moi - k.muc;
  return { ten: 'Sau đêm trăng máu', html: `<div class="daucon">${hinhVT(giu ? 6 : 3)}<div><b>${giu === CONG_VT.length ? 'Giữ đủ bốn cổng' : giu ? `Giữ được ${giu} trên ${coQuai} cổng` : 'Không giữ được cổng nào'}</b><small>Hạ ${so(k.tong)} con${k.nhat ? `, nhiều nhất là ${k.nhat[0]} với ${so(k.nhat[1])} con` : ''}</small></div></div>
    <div class="cong4 kqcong">${CONG_VT.map((G, i) => `<div>${hinhVT(k.giu[i] === false ? 3 : 2)}<b>${G.ten.slice(5)}</b><small>${k.giu[i] === null ? 'Không bị đánh' : k.giu[i] ? `Còn ${phanTram(k.mau[i])}` : 'Đã vỡ'}</small></div>`).join('')}</div>
    <div class="dong"><span>Mức vây thành</span><b>${k.muc}${doi ? ` → ${k.moi}` : ', giữ nguyên'}</b></div>${k.kyLuc ? `<p class="phu">Mức cao nhất từ trước tới nay, thêm ${THUONG_VT.mucDa} đá quý.</p>` : ''}
    <h3>Phần thưởng</h3><div class="tui thoang">${k.da ? mon(icon('da'), 'Đá quý', k.da) : ''}${k.vang ? mon(icon('vang'), 'Vàng', soGon(k.vang)) : ''}${Object.entries(k.quy).map(([id, n]) => mon(hinhDo(id), tenDo(id), so(n))).join('')}</div>${Object.keys(k.nl).length ? `<div class="nlvt">${Object.entries(k.nl).map(([id, n]) => `<span title="${NGUYEN_LIEU[id.split('.')[0]].ten}">${hinhNL(id)}<b>+${so(n)}</b></span>`).join('')}</div>` : ''}
    <p class="phu">EXP của cả đêm đã cộng cho mọi người.${k.giu.includes(false) ? ' Cổng vỡ thì dân làng đã sửa xong, không tốn gì.' : ''}</p>
    <div class="chan"><button class="nut chinh" data-act="nhanvt">Nhận</button></div>` };
}

// --- ô ở chỗ ô boss: đang vây thành, hoặc hôm nay là đêm trăng máu ---
const chuDot = V => { const d = V.d, ke = VT.dot[d]; return d ? ke ? `Đợt ${d} / ${VT.dot.length}, đợt sau tới sau ${phut(ke - V.t)}` : `Đợt cuối, trời sáng sau ${phut(VT.het - V.t)}` : `Quỷ tới sau ${phut(ke - V.t)}`; };
export const dauOVT = S => { const V = S.r?.vt; return V ? 'vt' + V.cong.map(C => +C.vo) : homNayTM(S) ? 'vtnay' : ''; };
export const oVT = S => { const V = S.r?.vt; return V ? `<div class="b-vt">${hinhVT(0)}<span class="chu"><b>Quỷ Vây Thành</b><small></small><span class="cham4">${V.cong.map((C, i) => `<button data-act="xemcong:${i}" class="${C.vo ? 'vo' : ''}" aria-label="Xem ${CONG_VT[i].ten}${C.vo ? ', đã vỡ' : ''}"><i></i></button>`).join('')}</span></span></div>` : `<div class="b-vt">${hinhVT(0)}<span class="chu"><b>Đêm nay trăng máu</b><small></small></span><button data-act="phongthu">Phòng thủ</button></div>`; };
export function capNhatOVT(S, e) {
  const V = S.r?.vt, t = e.querySelector('.b-vt small'), chu = V ? chuDot(V) : `Quỷ tới sau ${phut(denTM(S) + VT.dot[0])}`; if (t && t.textContent !== chu) t.textContent = chu;
  if (V) e.querySelectorAll('.cham4 i').forEach((i, j) => { const C = V.cong[j], k = C.mhp ? C.hp / C.mhp : 0; i.style.width = k * 100 + '%'; i.className = k > .5 ? '' : k > .25 ? 'vua' : 'yeu'; });
}
export function capNhatVT(S, n) {
  const V = S.r?.vt, c = n.querySelector('[data-vtc]'), h = n.querySelector('[data-vth]'); if (c) { const t = V ? chuDot(V) : homNayTM(S) ? phut(denTM(S) + VT.dot[0]) : chuGio(denTM(S)); if (c.textContent !== t) c.textContent = t; }
  if (h && V) { const C = V.cong[+h.dataset.vth]; h.style.width = (C.mhp ? C.hp / C.mhp * 100 : 0) + '%'; }
}
