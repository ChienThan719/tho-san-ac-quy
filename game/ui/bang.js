// Nội dung các bảng. Mỗi hàm nhận trạng thái, trả về { ten, html }. Chỉ gọi lại khi dữ liệu đổi.
import { CONG_TRINH, NHOM_CT, DICH_VU_TG } from '../data/congtrinh.js';
import { NGUON } from '../data/nguon.js';
import { capCT, daMo, gioiHanCap, giaNangTTC, hangDangBan, chiSo4CT, giaTriChiSo, capTTC } from '../logic/thitran.js';
import { so, phanTram } from '../logic/dinhdang.js';
import { icon } from './icon.js';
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
  const c = capTTC(S), g = giaNangTTC(S);
  const mo = Object.entries(CONG_TRINH).filter(([, v]) => v.moO)
    .map(([id, v]) => dong(v.ten, daMo(S, id) ? 'Đã mở' : `${icon('khoa')} cấp ${v.moO}`, daMo(S, id) ? '' : 'khoa')).join('');
  return `<h3>Thuế săn quái</h3>${dong('Đang cộng dồn', vang('<span data-song="thue"></span>'))}${dong('Thu sau', '<span data-song="thuet"></span>')}<h3>Mở khóa công trình</h3>${mo}` + (g ? `<h3>Cần để lên cấp ${c + 1}</h3>${dong('Vàng', vang(g.vang))}${dong(`Nguyên liệu ${g.nguyenLieu.loai} bậc ${g.nguyenLieu.bac}`, so(g.nguyenLieu.sl))}
    <p class="phu">Nguyên liệu bậc 1 chỉ có ở thế giới sau, nên bây giờ chưa nâng được.</p>` : '');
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
  return { ten: c.ten, html: `${cap}<p>${c.ta}</p>${id === 'hall' ? khoiTrieuHoi(S, moi) + bangTTC(S) : hang(S, id) + bangChiSo(S, id)}` };
}

export const bangXayDung = S => ({
  ten: 'Xây dựng',
  html: NHOM_CT.map(([n, ten]) => `<h3>${ten}</h3><div class="luoi">` + Object.entries(CONG_TRINH).filter(([, c]) => c.nhom === n).map(([id, c]) => {
    const mo = daMo(S, id);
    return `<button class="o ${mo ? '' : 'khoa'}" data-act="ct:${id}"><canvas data-hinh="${id}${mo || !c.moO ? '' : '_khoa'}" width="144" height="120"></canvas><b>${c.ten}</b><small>${mo ? c.coCap ? 'Cấp ' + capCT(S, id) : 'Xem thông tin' : 'Cần Tòa thị chính cấp ' + c.moO}</small></button>`;
  }).join('') + '</div>').join(''),
});

export const bangSapCo = (ten, loi) => ({ ten, html: `<div class="sapco">${icon(ten === 'Kho' ? 'kho' : 'thosan')}<h3>Sắp có</h3><p>${loi}</p></div>` });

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
