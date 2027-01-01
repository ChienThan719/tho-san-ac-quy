// Nội dung các bảng. Mỗi hàm nhận trạng thái, trả về { ten, html }. Chỉ gọi lại khi dữ liệu đổi.
import { CONG_TRINH, NHOM_CT, DICH_VU_TG, DICH_VU, GIA_DICH_VU } from '../data/congtrinh.js';
import { NGUON } from '../data/nguon.js';
import { capCT, daMo, gioiHanCap, hangDangBan, chiSo4CT, capTTC, xetNang } from '../logic/thitran.js';
import { so, soLe, phanTram } from '../logic/dinhdang.js';
import { BEP, NAU } from '../data/bep.js';
import { bacBep, xetNau } from '../logic/bep.js';
import { icon, hinhNL, hinhMA } from './icon.js';
import { NGUYEN_LIEU } from '../data/quai.js';
import { VAT_PHAM, tenVP } from '../data/trangbi.js';
import { bangLoRen, bangShop } from './bangtrangbi.js';
import { giaNL } from '../logic/kinhte.js';
import { xetTG } from '../logic/thegioi.js';
import { HU } from '../data/boss.js';
import { N3 } from '../data/kynang.js';
import { heHP, heCong, heVang, heRoi, bacTG, BAC_MAX, TG_KHO } from '../data/thegioi.js';
import { khoiTrieuHoi, khoiViec, khoiPhucVu } from './bangthosan.js';
import { bangHocVien } from './banghocvien.js';
import { bangThuoc, bangChiSo } from './bangthuoc.js';
import { nganSoTay } from './bangsotay.js';
import { coQuaSK } from '../logic/sotay.js';
import { bangBangTin, khoiDanhVong } from './bangbangtin.js';
import { nganThamHiem } from './bangthamhiem.js';
import { nganPhongThu } from './bangvaythanh.js';
import { choMo } from '../logic/thamhiem.js';
import { LOAI_TUAN } from '../data/tuan.js';

const dong = (a, b, lop = '') => `<div class="dong ${lop}"><span>${a}</span><b>${b}</b></div>`;
const vang = n => `${icon('vang')} ${typeof n === 'number' ? so(n) : n}`;

// Thực đơn của Quán ăn, Quán rượu, Nhà trọ, Điện thờ. Số phần hoặc nguyên liệu đổi thì vẽ lại.
function thucDon(S, id) {
  const B = BEP[id], q = S.bep[id], D = DICH_VU[id], cao = bacBep(S, id);
  const nut = (b, ten, me) => `<button class="nut" data-act="nau:${id}/${b}/${me}" aria-label="${B.lam} ${NAU.phan * me} phần ${ten}" ${xetNau(S, id, b, me).duoc ? '' : 'disabled'}>+${NAU.phan * me}</button>`;
  const mon = B.mon.slice(0, cao + 1).map(([ten, ta], b) => `<div class="monan">${hinhMA(id, b)}<div><b>${ten}</b> <small>bậc ${b}</small><small>${ta}</small><small class="so">+${so(D.luong[b])} ${D.hoi} · ${vang(GIA_DICH_VU[b])}</small></div>
      <div class="ben">${b ? `<b>${so(q.co[b])}<small> phần</small></b><div>${nut(b, ten, 1)}${nut(b, ten, 10)}</div><small>Có ${so(xetNau(S, id, b).co)} nguyên liệu</small>` : '<small>Bán vô hạn</small>'}</div></div>`).join('');
  return `<h3>Thực đơn</h3>${mon}${cao ? `<div class="dong"><span>${B.tu}<small>Món còn dưới ${NAU.tuDuoi} phần thì tự làm, luôn chừa lại ${NAU.chuaLai} nguyên liệu mỗi bậc</small></span><button class="gat" role="switch" data-act="tunau:${id}" aria-checked="${q.tu}" aria-label="${B.tu}"><i></i></button></div>
    <p class="phu">Cứ ${NAU.nl} nguyên liệu thường cùng bậc làm được ${NAU.phan} phần, xong ngay. Thợ săn mua món bậc cao nhất còn hàng và đủ tiền, dùng trong ${DICH_VU_TG} giây.</p>` : ''}${khoiPhucVu(id)}`;
}
function hang(S, id) {
  if (BEP[id]) return thucDon(S, id);
  const h = hangDangBan(S, id); if (!h) return '';
  return `<h3>Đang phục vụ: bậc ${h.bac}</h3>${dong('Sống lại với', phanTram(h.hp) + ' HP')}${dong('Thời gian hồi sinh', h.tg + ' giây')}${dong('Giá mỗi lần', vang(h.gia))}${khoiPhucVu(id)}`;
}

function khoiTG(S, hoi) {
  const x = xetTG(S), dau = `<h3>Thế giới</h3>${dong('Đang ở', 'Thế giới ' + S.tg)}${S.tg < TG_KHO.tu ? dong('Sức quái, vàng, EXP', '×' + soLe(heHP(S))) : dong('Máu quái', '×' + soLe(heHP(S))) + dong('Công và thủ của quái', '×' + soLe(heCong(S))) + dong('Vàng, EXP', '×' + soLe(heVang(S)))}${dong('Tỉ lệ rơi đồ', Math.round(heRoi(S) * 100) + '%')}${dong('Nguyên liệu quái rơi', 'bậc ' + bacTG(S))}`; if (!x) return dau + '<p class="phu">Đây là thế giới cao nhất hiện có.</p>';
  return dau + dong(x.loi ? `Lõi thế giới ${S.tg}` : `Người đã thức tỉnh ${x.n} lần`, `${x.co} / ${x.can}`, x.co < x.can ? 'thieu' : '') + (hoi && x.duoc ? `<p>Mở thế giới ${x.n}${x.loi ? ` sẽ dùng Lõi thế giới ${S.tg} và` : ' rồi thì'} không quay lại được. Quái mạnh hơn hẳn${x.n > BAC_MAX ? '' : ` và rơi nguyên liệu bậc ${x.n}`}.${x.ket ? ` ${x.ket} người trong thị trấn chưa thức tỉnh đủ sẽ không săn được, phải tới Khu tập luyện rồi thức tỉnh.` : ''}</p><div class="doi"><button class="nut" data-act="hoitg">Để sau</button><button class="nut chinh" data-act="motg">Mở luôn</button></div>`
    : `<button class="nut chinh" data-act="hoitg:co" ${x.duoc ? '' : 'disabled'}>Mở thế giới ${x.n}</button>${x.duoc ? '' : `<p class="phu">${x.boss ? S.r?.vt ? 'Đợi qua đêm trăng máu đã.' : 'Đợi xong trận boss đã.' : x.loi ? `Lõi thế giới ${S.tg} có ${phanTram(HU.thuong.loi)} cơ hội rơi khi hạ ${HU.ten}. Xem Núi Lửa để gọi boss này.` : 'Thợ săn cấp 100 đủ vàng sẽ tới Cây Thế Giới để thức tỉnh.'}</p>`}`);
}
function bangTTC(S, hoi) {
    const mo = Object.entries(CONG_TRINH).filter(([, v]) => v.moO)
    .map(([id, v]) => dong(v.ten, daMo(S, id) ? 'Đã mở' : `${icon('khoa')} cấp ${v.moO}`, daMo(S, id) ? '' : 'khoa')).join('');
  return `${khoiTG(S, hoi)}<h3>Thưởng săn quái</h3>${dong('Đang cộng dồn', vang('<span data-song="thue"></span>'))}${dong('Nhận sau', '<span data-song="thuet"></span>')}<h3>Mở khóa công trình</h3>${mo}`;
}

function khoiNang(S, id) {
  const x = xetNang(S, id); if (!x) return ''; const nl = x.nguyenLieu;
  const vi = nl.bac > S.tg && !x.duNL ? `Nguyên liệu bậc ${nl.bac} có từ thế giới ${nl.bac}.` : x.chanTTC ? 'Không được vượt cấp Tòa thị chính. Hãy nâng Tòa thị chính trước.' : '';
  return `<h3>Cần để lên cấp ${x.cap}</h3>${dong('Vàng', vang(`${so(S.vang)} / ${so(x.vang)}`), x.duVang ? '' : 'thieu')}${dong(nl.loai === 'boss' ? VAT_PHAM.tinh.ten : `Nguyên liệu ${nl.loai} bậc ${nl.bac}`, `${so(x.co)} / ${so(nl.sl)}`, x.duNL ? '' : 'thieu')}
    <button class="nut chinh" data-act="nang:${id}" ${x.duoc ? '' : 'disabled'}>Nâng lên cấp ${x.cap}</button>${vi ? `<p class="phu">${vi}</p>` : ''}`;
}
function bangCho(S) {
  return `<h3>Giá thu mua, bậc ${bacTG(S)}</h3>` + dong('Nguyên liệu thường', vang(giaNL('long.' + bacTG(S)))) + dong('Nguyên liệu hiếm', vang(giaNL('mat.' + bacTG(S)))) + (S.tg >= N3.tu ? dong('Cổ Thư', vang(giaNL('cothu.0'))) : '') + '<p class="phu">Thợ săn tự ghé bán khi về thị trấn. Vàng thị trấn trả, nguyên liệu vào Kho.</p>' + khoiPhucVu('market');
}
export function bangVangMat(S, kq) {
  const g = Math.floor(kq.giay / 3600), p = Math.floor(kq.giay % 3600 / 60), nl = Object.entries(kq.nl);
  return { ten: 'Chào mừng trở lại', html: `<p>Bạn vắng ${g ? g + ' giờ ' : ''}${p} phút. Thợ săn vẫn làm việc.${kq.giay > 8 * 3600 ? ' Chỉ tính tối đa 8 giờ.' : ''}</p>${kq.tuan ? `<p class="phu">Có ${kq.tuan[1] >= 3600 ? Math.floor(kq.tuan[1] / 3600) + ' giờ' : Math.max(1, Math.floor(kq.tuan[1] / 60)) + ' phút'} nằm trong ${LOAI_TUAN[kq.tuan[0]].ten}: ${LOAI_TUAN[kq.tuan[0]].ta}.</p>` : ''}${dong('Vàng thị trấn', '+' + vang(kq.vang))}${dong('Quái đã hạ', so(kq.ha))}${kq.ak >= 1 ? dong('Ấn Ký của cả thị trấn', '+' + so(Math.floor(kq.ak))) : ''}
    ${nl.length ? `<h3>Nguyên liệu</h3><div class="tui">${nl.map(([id, n]) => `<span>${hinhNL(id)} ${NGUYEN_LIEU[id.split('.')[0]]?.ten || tenVP(id)} <b>&nbsp;+${so(n)}</b></span>`).join('')}</div>` : ''}${kq.cap.length ? '<h3>Lên cấp</h3>' + kq.cap.map(([t, a, b]) => dong(t, `${a} → ${b}`)).join('') : ''}
    <button class="nut chinh" data-act="dong">Tiếp tục</button>` };
}
const daMoCS = (S, id) => { const ds = chiSo4CT(S, id); return `Đã mở ${ds.filter(c => c.mo).length}/${ds.length} chỉ số`; };

export function bangCongTrinh(S, id, { moi, U, ngay, hoiTG, n2, camOn, goiTH } = {}) {
  const nut = (k, ten) => `<button data-act="nganhall:${k}" aria-pressed="${U.hall === k}"${k === 'th' && choMo(S) ? ' class="cocham" aria-label="Thám hiểm, có rương chờ mở"' : k === 'pt' && S.vt.kq ? ' class="cocham" aria-label="Phòng thủ, có rương chờ mở"' : ''}>${ten}</button>`, ngan = id === 'hall' ? `<div class="chon rong" role="group" aria-label="Phần đang xem">${nut('ttc', 'Tòa thị chính')}${nut('th', 'Thám hiểm')}${nut('pt', 'Phòng thủ')}</div>` : id === 'library' && daMo(S, id) ? `<div class="chon rong" role="group" aria-label="Phần đang xem"><button data-act="nganlib:cs" aria-pressed="${U.lib !== 'sk'}">Thư viện</button><button data-act="nganlib:sk" aria-pressed="${U.lib === 'sk'}"${coQuaSK(S) ? ' class="cocham" aria-label="Sổ tay quái vật, có thưởng chờ nhận"' : ''}>Sổ tay quái vật</button></div>` : '';
  if (id === 'library' && ngan && U.lib === 'sk') return { ten: CONG_TRINH.library.ten, html: ngan + nganSoTay(S) };
  if (ngan && U.hall === 'th') return { ten: CONG_TRINH.hall.ten, html: ngan + nganThamHiem(S, goiTH) };
  if (ngan && U.hall === 'pt') return { ten: CONG_TRINH.hall.ten, html: ngan + nganPhongThu(S) };
  const c = CONG_TRINH[id], mo = daMo(S, id), gh = gioiHanCap(S, id);
  const cap = !mo ? `<p class="nhan khoa">${icon('khoa')} Mở khi Tòa thị chính đạt cấp ${c.moO}</p>`
    : c.moO ? `<p class="nhan">${daMoCS(S, id)}</p>` : c.coCap ? `<p class="nhan">Cấp ${capCT(S, id)}${id === 'hall' ? ' / 7' : capCT(S, id) >= gh ? ' · đang bằng cấp Tòa thị chính' : ''}</p>` : '';
  return { ten: c.ten, html: `${ngan}${cap}<p>${c.ta}</p>${id === 'hall' ? khoiTrieuHoi(S, moi) + bangTTC(S, hoiTG) : id === 'market' ? bangCho(S) : id === 'smith' ? bangLoRen(S, U) : id === 'eq' ? bangShop(S, U, ngay) : id === 'aca' ? bangHocVien(S, U, n2) + khoiPhucVu(id) : id === 'tree' || id === 'train' ? khoiViec(S, id) + (id === 'tree' ? khoiDanhVong(S) : '') : id === 'board' ? bangBangTin(S, camOn) : id === 'shop' ? bangThuoc(S, U) : hang(S, id) + bangChiSo(S, id)}${mo ? khoiNang(S, id) : ''}` };
}

export const bangXayDung = S => ({
  ten: 'Xây dựng',
  html: NHOM_CT.map(([n, ten]) => `<h3>${ten}</h3><div class="luoi">` + Object.entries(CONG_TRINH).filter(([, c]) => c.nhom === n).map(([id, c]) => {
    const mo = daMo(S, id);
    return `<button class="o ${mo ? '' : 'khoa'}" data-act="ct:${id}"><canvas data-hinh="${id}${mo || !c.moO ? '' : '_khoa'}" width="144" height="120"></canvas><b>${c.ten}</b><small>${mo ? c.moO ? daMoCS(S, id) : c.coCap ? 'Cấp ' + capCT(S, id) : 'Xem thông tin' : 'Cần Tòa thị chính cấp ' + c.moO}</small></button>`;
  }).join('') + '</div>').join(''),
});

const CHU = ['Vừa', 'Lớn', 'Rất lớn'];
import { MUC_AM } from '../data/am.js';
import { htmlOF } from './offline.js';
export function bangCaiDat(S, { ma, loi, hoiXoa, loiQua, qua } = {}) {
  const d = S.caiDat;
  return { ten: 'Cài đặt', html: `
  <h3>Hiển thị</h3>
  <div class="dong"><span>Cỡ chữ</span><div class="chon" role="group" aria-label="Cỡ chữ">${CHU.map((t, i) => `<button data-act="chu:${i}" aria-pressed="${d.chu === i}">${t}</button>`).join('')}</div></div>
  <div class="dong"><span>Giảm hiệu ứng<small>Tắt ánh sáng, bóng đổ, khói, lửa và chuyển động; máy mát hơn</small></span><button class="gat" role="switch" data-act="hieuung" aria-checked="${d.giamHieuUng}" aria-label="Giảm hiệu ứng"><i></i></button></div>
  <div class="dong"><span>Hiện số khung hình<small>Đo độ mượt của máy, ở góc dưới bên trái bản đồ</small></span><button class="gat" role="switch" data-act="sokhung" aria-checked="${d.soKhung}" aria-label="Hiện số khung hình"><i></i></button></div>
  <h3>Âm thanh</h3>
  ${[['nhac', 'Nhạc'], ['tieng', 'Tiếng động']].map(([k, ten]) => `<div class="dong"><span>${ten}</span><div class="chon" role="group" aria-label="${ten}">${MUC_AM.map((t, i) => `<button data-act="${k}:${i}" aria-pressed="${d[k] === i}">${t}</button>`).join('')}</div></div>`).join('')}
  ${htmlOF()}
  <h3>Mã quà</h3>
  <label for="maqua">Nhập mã quà</label>
  <textarea id="maqua" rows="2" placeholder="QUA-" autocomplete="off" autocapitalize="characters" spellcheck="false"></textarea>
  ${loiQua ? `<p class="loi" role="alert">${loiQua}</p>` : ''}${qua ? `<p role="status">Đã nhận: ${qua.map(([t, n]) => `${so(n)} ${t}`).join(', ')}.</p>` : ''}
  <button class="nut chinh" data-act="nhanqua">Nhận quà</button>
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
