// Nội dung các bảng. Mỗi hàm nhận trạng thái, trả về { ten, html }. Chỉ gọi lại khi dữ liệu đổi.
import { CONG_TRINH, NHOM_CT, DICH_VU_TG } from '../data/congtrinh.js';
import { NGUON } from '../data/nguon.js';
import { capCT, daMo, gioiHanCap, hangDangBan, chiSo4CT, giaTriChiSo, capTTC, xetNang } from '../logic/thitran.js';
import { so, phanTram } from '../logic/dinhdang.js';
import { icon, hinhNL } from './icon.js';
import { NGUYEN_LIEU, QUAI, RUNG } from '../data/quai.js';
import { giaNL } from '../logic/kinhte.js';
import { khoiTrieuHoi, khoiPhucVu } from './bangthosan.js';

const dong = (a, b, lop = '') => `<div class="dong ${lop}"><span>${a}</span><b>${b}</b></div>`;
const vang = n => `${icon('vang')} ${typeof n === 'number' ? so(n) : n}`;

function hang(S, id) {
  const h = hangDangBan(S, id); if (!h) return '';
  let t = '';
  if (h.hoi) t = dong('Hồi ' + h.hoi, `${so(h.luong)} trong ${DICH_VU_TG} giây`);
  else if (id === 'altar') t = dong('Sống lại với', phanTram(h.hp) + ' HP') + dong('Thời gian hồi sinh', h.tg + ' giây');
  else t = dong('Thuốc đang bán', '5 loại, bậc ' + h.bac);
  return `<h3>Đang phục vụ: bậc ${h.bac}</h3>${t}${dong('Giá mỗi lần', vang(h.gia))}${h.hoi || id === 'altar' ? khoiPhucVu(id) : ''}`;
}

function bangTTC(S) {
    const mo = Object.entries(CONG_TRINH).filter(([, v]) => v.moO)
    .map(([id, v]) => dong(v.ten, daMo(S, id) ? 'Đã mở' : `${icon('khoa')} cấp ${v.moO}`, daMo(S, id) ? '' : 'khoa')).join('');
  return `<h3>Thuế săn quái</h3>${dong('Đang cộng dồn', vang('<span data-song="thue"></span>'))}${dong('Thu sau', '<span data-song="thuet"></span>')}<h3>Mở khóa công trình</h3>${mo}`;
}

function khoiNang(S, id) {
  const x = xetNang(S, id); if (!x) return ''; const nl = x.nguyenLieu;
  const vi = id === 'hall' && nl.bac > 0 && !x.co ? `Nguyên liệu bậc ${nl.bac} chỉ có ở thế giới sau.` : x.chanTTC ? 'Không được vượt cấp Tòa thị chính. Hãy nâng Tòa thị chính trước.' : '';
  return `<h3>Cần để lên cấp ${x.cap}</h3>${dong('Vàng', vang(`${so(S.vang)} / ${so(x.vang)}`), x.duVang ? '' : 'thieu')}${dong(`Nguyên liệu ${nl.loai} bậc ${nl.bac}`, `${so(x.co)} / ${so(nl.sl)}`, x.duNL ? '' : 'thieu')}
    <button class="nut chinh" data-act="nang:${id}" ${x.duoc ? '' : 'disabled'}>Nâng lên cấp ${x.cap}</button>${vi ? `<p class="phu">${vi}</p>` : ''}`;
}
function bangCho() {
  return '<h3>Giá thu mua</h3>' + dong('Nguyên liệu thường', vang(giaNL('long.0'))) + dong('Nguyên liệu hiếm', vang(giaNL('mat.0'))) + '<p class="phu">Thợ săn tự ghé bán khi về thị trấn. Vàng thị trấn trả, nguyên liệu vào Kho.</p>' + khoiPhucVu('market');
}
export function bangKho(S, { nl } = {}) {
  const ds = Object.keys(NGUYEN_LIEU).map(k => k + '.0'), v = nl && NGUYEN_LIEU[nl.split('.')[0]];
  return { ten: 'Kho', html: `${dong('<span class="tinhthe">✦</span> Tinh thể cộng điểm', so(S.tinhThe))}<div class="luoi">${ds.map(id => { const x = NGUYEN_LIEU[id.split('.')[0]]; return `<button class="o ${x.hiem ? 'hiem' : ''}" data-act="nl:${id}" aria-pressed="${id === nl}">${hinhNL(id)}<b>${x.ten}</b><small>${so(S.kho[id] || 0)}</small></button>`; }).join('')}</div>
    ${v ? `<h3>${v.ten}</h3>${dong('Loại', (v.hiem ? 'Hiếm' : 'Thường') + ', bậc ' + nl.split('.')[1])}${dong('Rơi từ', QUAI[v.quai] + ' ở ' + RUNG.ten)}${dong('Giá mua của thợ săn', vang(giaNL(nl)))}` : '<p class="phu">Chạm vào một món để xem rơi từ quái nào. Nguyên liệu sẽ dùng để chế trang bị ở Đợt 4.</p>'}` };
}
export function bangVangMat(S, kq) {
  const g = Math.floor(kq.giay / 3600), p = Math.floor(kq.giay % 3600 / 60), nl = Object.entries(kq.nl);
  return { ten: 'Chào mừng trở lại', html: `<p>Bạn vắng ${g ? g + ' giờ ' : ''}${p} phút. Thợ săn vẫn làm việc.${kq.giay > 8 * 3600 ? ' Chỉ tính tối đa 8 giờ.' : ''}</p>${dong('Vàng thị trấn', '+' + vang(kq.vang))}${dong('Quái đã hạ', so(kq.ha))}
    ${nl.length ? `<h3>Nguyên liệu</h3><div class="tui">${nl.map(([id, n]) => `<span>${hinhNL(id)} ${NGUYEN_LIEU[id.split('.')[0]].ten} <b>&nbsp;+${so(n)}</b></span>`).join('')}</div>` : ''}${kq.cap.length ? '<h3>Lên cấp</h3>' + kq.cap.map(([t, a, b]) => dong(t, `${a} → ${b}`)).join('') : ''}
    <button class="nut chinh" data-act="dong">Tiếp tục</button>` };
}
function bangChiSo(S, id) {
  const ds = chiSo4CT(S, id); if (!ds.length) return '';
  return '<h3>Hiệu quả cho mọi thợ săn</h3>' + ds.map(c => dong(`${c.ten}<small>${phanTram(giaTriChiSo(c, 1))} lúc đầu, tối đa ${phanTram(giaTriChiSo(c, c.maxLv))}</small>`,
    c.mo ? 'Đã mở' : `${icon('khoa')} cấp ${c.moO}`, c.mo ? '' : 'khoa')).join('') + '<p class="phu">Cấp mở khóa tính theo Tòa thị chính.</p>';
}

export function bangCongTrinh(S, id, { moi } = {}) {
  const c = CONG_TRINH[id], mo = daMo(S, id), gh = gioiHanCap(S, id);
  const cap = !mo ? `<p class="nhan khoa">${icon('khoa')} Mở khi Tòa thị chính đạt cấp ${c.moO}</p>`
    : c.coCap ? `<p class="nhan">Cấp ${capCT(S, id)}${id === 'hall' ? ' / 7' : capCT(S, id) >= gh ? ' · đang bằng cấp Tòa thị chính' : ''}</p>` : '';
  return { ten: c.ten, html: `${cap}<p>${c.ta}</p>${id === 'hall' ? khoiTrieuHoi(S, moi) + bangTTC(S) : id === 'market' ? bangCho() : hang(S, id) + bangChiSo(S, id)}${mo ? khoiNang(S, id) : ''}` };
}

export const bangXayDung = S => ({
  ten: 'Xây dựng',
  html: NHOM_CT.map(([n, ten]) => `<h3>${ten}</h3><div class="luoi">` + Object.entries(CONG_TRINH).filter(([, c]) => c.nhom === n).map(([id, c]) => {
    const mo = daMo(S, id);
    return `<button class="o ${mo ? '' : 'khoa'}" data-act="ct:${id}"><canvas data-hinh="${id}${mo || !c.moO ? '' : '_khoa'}" width="144" height="120"></canvas><b>${c.ten}</b><small>${mo ? c.coCap ? 'Cấp ' + capCT(S, id) : 'Xem thông tin' : 'Cần Tòa thị chính cấp ' + c.moO}</small></button>`;
  }).join('') + '</div>').join(''),
});

const CHU = ['Vừa', 'Lớn', 'Rất lớn'];
export function bangCaiDat(S, { ma, loi, hoiXoa } = {}) {
  const d = S.caiDat;
  return { ten: 'Cài đặt', html: `
  <h3>Hiển thị</h3>
  <div class="dong"><span>Cỡ chữ</span><div class="chon" role="group" aria-label="Cỡ chữ">${CHU.map((t, i) => `<button data-act="chu:${i}" aria-pressed="${d.chu === i}">${t}</button>`).join('')}</div></div>
  <div class="dong"><span>Giảm hiệu ứng<small>Tắt khói, lửa cháy và chuyển động</small></span><button class="gat" role="switch" data-act="hieuung" aria-checked="${d.giamHieuUng}" aria-label="Giảm hiệu ứng"><i></i></button></div>
  <h3>Sao lưu</h3>
  <p class="phu">Game tự lưu trên máy này. Chép mã sao lưu và cất ở ứng dụng Ghi chú để giữ an toàn hoặc chuyển sang máy khác.</p>
  <button class="nut" data-act="saoluu">Tạo mã sao lưu</button>
  ${ma ? `<textarea id="ma" readonly rows="3" aria-label="Mã sao lưu">${ma}</textarea><button class="nut chinh" data-act="chepma">Chép mã</button>` : ''}
  <label for="nhapma">Khôi phục từ mã</label>
  <textarea id="nhapma" rows="3" placeholder="Dán mã bắt đầu bằng TSAQ1." autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
  ${loi ? `<p class="loi" role="alert">${loi}</p>` : ''}
  <button class="nut" data-act="khoiphuc">Khôi phục</button>
  <h3>Chơi lại từ đầu</h3>
  ${hoiXoa ? '<p>Toàn bộ tiến trình trên máy này sẽ mất. Bạn chắc chứ?</p><div class="doi"><button class="nut" data-act="xoa:khong">Giữ lại</button><button class="nut nguy" data-act="xoa:co">Xóa và chơi lại</button></div>'
    : '<button class="nut nguy" data-act="xoa">Xóa tiến trình</button>'}
  <h3>Ghi nguồn</h3>
  <details><summary>Hình và chữ dùng trong game</summary><ul class="nguon">${NGUON.map(n => `<li><b>${n.ten}</b><br>${n.tg}<br><small>${n.gp} · ${n.link}</small></li>`).join('')}</ul></details>` };
}
