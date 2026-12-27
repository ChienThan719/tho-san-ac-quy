// Bảng về thợ săn: danh sách, trang một người, khối triệu hồi. Thanh và chữ thay đổi liên tục do capNhatSong ghi, không vẽ lại bảng.
import { oNghe4 } from './bangnghe4.js';
import { NGHE, BAC, NHU_CAU, NC, O_DO, O_PHU, CAP_MAX, O_DIEM, TINH_THE, TRIEU_HOI } from '../data/thosan.js';
import { chiSo, dpsThe, canEXP, bacCua, tongDiem, nhanTinhThe, sucChua, trongTran, phongCho, phongMax, choTrong, trangThai, dangTrong } from '../logic/thosan.js';
import { CONG_VT } from '../data/vaythanh.js';
import { so, soLe, phutGiay, phanTram } from '../logic/dinhdang.js';
import { icon, hinhNL, hinhMon, hinhDD } from './icon.js';
import { oKyNang, oNghe2, oNghe3, anKy } from './banghocvien.js';
import { tenNghe } from '../logic/kynang.js';
import { mucBiPhap } from './bangbiphap.js';
import { daDungBP } from '../logic/biphap.js';
import { duAnKy } from '../logic/hocvien.js';
import { NGUYEN_LIEU } from '../data/quai.js';
import { tenVP, O_TB, nhomCua, CHAT, KHU_TB, DONG, NHOM_QUAI } from '../data/trangbi.js';
import { CHU_BO } from '../logic/nguyetthuc.js';
import { tenMon } from '../logic/trangbi.js';
import { hinhO } from './odo.js';
import { viecTG, tamDung } from '../logic/thegioi.js';
import { nutTra, tuiTien } from './bangtrangbi.js';
import { hinhThuoc } from './bangthuoc.js';
import { mucThu, hinhThu, chuThu } from './bangthu.js';
import { mucMu, hinhMua } from './bangsukien.js';
import { danhHieu } from '../logic/mua.js';
import { MUA } from '../data/mua.js';
import { tenThu, BAC_THU, O_THU } from '../data/thucung.js';
import { moO2 } from '../logic/thucung.js';
import { THUOC } from '../data/thuoc.js';
import { mucDoiTC, nutSach, chuTC } from './bangcuahang.js';

const dong = (a, b) => `<div class="dong"><span>${a}</span><b>${b}</b></div>`;
const xep = ds => [...ds].sort((a, b) => tongDiem(b) - tongDiem(a) || a.id - b.id);
const sao = h => h.sao ? `<span class="sao" role="img" aria-label="Thức tỉnh ${h.sao} lần">${'★'.repeat(h.sao)}</span>` : '';
const chanDung = h => `art/chandung/${h.nghe}_${h.gt}.webp`;
const the = h => {
  const [, bac, mau] = BAC[bacCua(h)];
  return `<div class="tso" style="--bac:${mau}"><button class="tsthe" data-act="ts:${h.id}" data-h="${h.id}"><small class="cap">Cấp ${h.cap} ${sao(h)}</small>${h.khoa ? `<span class="o-khoa">${hinhO('khoa')}</span>` : ''}<span class="banthan" style="background-image:url(${chanDung(h)})"></span>
    <b>${h.ten}</b><small class="bac">${bac}</small><small>${tenNghe(h)}</small><span class="bon">${NC.map(k => `<i data-k="${k}" style="--mau:${NHU_CAU[k].mau}"></i>`).join('')}</span><small class="tt" data-tt></small></button>
    <div class="haio"><button data-act="ts:${h.id}" aria-label="Thông tin của ${h.ten}">${hinhO('tin')}</button><button data-act="xem:${h.id}" aria-label="Tìm ${h.ten} trên bản đồ" ${h.o === 'tran' ? '' : 'disabled'}>${hinhO('dinhvi')}</button></div></div>`;
};
const luoi = ds => `<div class="tsluoi">${xep(ds).map(the).join('')}</div>`;
export const tim = (S, id) => S.thoSan.find(h => h.id === +id);

export function bangThoSan(S, { muc = 'tran' } = {}) {
  const T = trongTran(S), P = phongCho(S), ds = muc === 'tran' ? T : P;
  const nut = (k, t) => `<button data-act="muc:${k}" aria-pressed="${muc === k}">${t}</button>`;
  return { ten: 'Thợ săn', html: `<div class="chon rong" role="group" aria-label="Nơi ở">${nut('tran', `Thị trấn ${T.length}/${sucChua(S)}`)}${nut('cho', `Phòng chờ ${P.length}/${phongMax(S)}`)}</div>`
    + (ds.length ? luoi(ds) : `<div class="sapco">${icon('thosan')}<h3>${muc === 'tran' ? 'Chưa có thợ săn' : 'Phòng chờ trống'}</h3><p>${muc === 'tran' ? 'Triệu hồi người đầu tiên ở Tòa thị chính.' : 'Khi thị trấn hết chỗ, thợ săn mới sẽ đợi ở đây.'}</p></div>`)
    + `<button class="nut chinh" data-act="ct:hall">Triệu hồi ở Tòa thị chính</button>` };
}

// Thức tỉnh hoặc luyện cấp của một người: giá, thời gian, nút góp khi thiếu vàng.
export function dongViec(S, h) {
  if (tamDung(h)) return `<p class="phu">${h.ten} đang tạm dừng ${h.viec.o === 'tree' ? 'thức tỉnh' : 'luyện cấp'}, còn ${phutGiay(h.viec.t)}. Xong lệnh sẽ quay lại làm tiếp.</p>`;
  const v = viecTG(S, h); if (!v || h.viec || h.o !== 'tran') return ''; const tt = v.o === 'tree';
  return `<div class="nguoimua" data-h="${h.id}"><p><b>${tt ? `${h.ten}: thức tỉnh lần ${h.sao + 1}` : `${h.ten}: luyện lên cấp ${CAP_MAX}`}</b> <small>cấp ${h.cap}</small><br>${icon('vang')} ${so(v.gia)} · ${v.tg / 60} phút<br>${tuiTien(h)}</p>${h.vang >= v.gia ? `<button class="nut" disabled>Đủ vàng, sẽ tự đi</button>` : nutTra(S, h, v.gia, 'viec:' + h.id, 'Đi')}</div>`;
}
export function khoiViec(S, o) {   // bảng Cây Thế Giới (tree) và Khu tập luyện (train)
  const ds = trongTran(S).filter(h => tamDung(h) ? h.viec.o === o : !h.viec && viecTG(S, h)?.o === o), tt = o === 'tree';
  return `<h3>${tt ? 'Thức tỉnh' : 'Luyện cấp nhanh'}</h3><p class="phu">${tt ? `Thợ săn cấp ${CAP_MAX} đủ vàng sẽ tự tới đây. Xong thì về cấp 1, nhưng HP, ATK, DEF và các chỉ số gốc tăng hẳn. Đồ đang mặc giữ nguyên.` : `Người chưa thức tỉnh đủ thì chưa săn được ở thế giới đang mở. Họ tới đây để lên thẳng cấp ${CAP_MAX} rồi đi thức tỉnh.`}</p>${ds.map(h => dongViec(S, h)).join('') || `<p class="phu">${tt ? `Chưa có ai cấp ${CAP_MAX} đang chờ.` : 'Chưa có ai cần luyện.'}</p>`}` + khoiPhucVu(o);
}

export function khoiTrieuHoi(S, moi) {
  const nut = n => `<button class="nut chinh" data-act="trieuhoi:${n}" ${S.da < TRIEU_HOI[n] || choTrong(S) < n ? 'disabled' : ''}>${n} người · ${icon('da')} ${TRIEU_HOI[n]}</button>`;
  const ds = (moi || []).filter(h => S.thoSan.includes(h));
  return `<h3>Triệu hồi thợ săn</h3><div class="doi">${nut(1)}${nut(10)}</div>${nutSach(S)}${ds.length ? `<p class="phu">Vừa đến:</p>${luoi(ds)}` : ''}
    ${dong('Trong thị trấn', `${trongTran(S).length} / ${sucChua(S)}`)}${dong('Người mới tự tìm đến sau', '<span data-song="den"></span>')}`;
}

// Dấu + trước chỉ số i: chỉ hiện khi có Tinh thể; chỉ số đã đủ điểm thì để trống chỗ cho thẳng hàng.
const cong = (S, h, i) => !(S.tinhThe > 0) ? '' : h.diem[i] < TINH_THE.max ? `<button class="cong" data-act="diem:${h.id}/${i}" aria-label="Cộng 1 điểm ${O_DIEM[i][0]}">+</button>` : '<span class="cong"></span>';
// Điểm chỉ số: 4 chấm mỗi chỉ số.
function khoiDiem(S, h) {
  const n = tongDiem(h), sau = BAC[bacCua(h) + 1];
  return `<h3 class="dtde">Điểm chỉ số <span>${n} / ${O_DIEM.length * TINH_THE.max}</span></h3>${sau ? `<p class="phu">Thêm ${sau[0] - n} điểm nữa lên bậc ${sau[1]}.</p>` : ''}
    <div class="diem">${O_DIEM.map(([ten, moi], i) => { const d = h.diem[i]; return `<div><p>${ten} <small>+${d * moi}%</small><span class="cham" role="img" aria-label="${d} trên ${TINH_THE.max} điểm">${Array.from({ length: TINH_THE.max }, (_, j) => `<i${j < d ? ' class="co"' : ''}></i>`).join('')}</span></p></div>`; }).join('')}</div>
    ${dong(hinhDD(0) + ' Tinh thể cộng điểm', so(S.tinhThe))}<p class="phu">${S.tinhThe > 0 ? 'Bấm + trước chỉ số ở trên để dùng 1 tinh thể cộng 1 điểm. Đã cộng thì không lấy lại được.' : `Cho một thợ săn có từ ${TINH_THE.tu} điểm rời thị trấn thì nhận 1 tinh thể.`}</p>`;
}

// Hiệu ứng từ dòng phụ trang bị, ngoài các chỉ số đã có ở trên; không có thì không hiện.
const HIEN = ['anhSang', 'loiLuot', 'loiST', 'stThem', 'hutMau', 'giamST', 'x3', 'luonCrit', 'laChan', 'kep', 'nguyen', 'cuongNo', 'xuyen', 'stQuai', 'stBoss', 'gold', 'spd', 'satD', 'moodD', 'staD', 'auraDoc', 'muaDoc', 'lanNguyen', 'nanhDoc', 'trangThai', 'dietThe', 'cdr'];
const hieuUng = (c, nghe) => { const ds = [...HIEN.filter(d => c.db[d]).map(d => DONG[d](soLe((d === 'cdr' ? c.cdr : c.db[d]) * (d === 'loiLuot' ? 1 : 100)), '', nghe)), ...[3, 5].filter(n => c.bo >= n).map(n => `Bộ ${KHU_TB.nguyet.ten} ${n} món: ${CHU_BO[n]}`), ...c.nhom.flatMap((v, i) => v ? [DONG.stNhom(soLe(v * 100), NHOM_QUAI[i])] : [])]; return ds.length ? `<div class="dongphu">${ds.map(t => `<p>◆ ${t}</p>`).join('')}</div>` : ''; };
// Thẻ một người. Mỗi mục: [tên, icon trong odo.js]
const THE = { chiso: ['Chỉ số', 'giay'], tinhcach: ['Tính cách', 'cuon'], kynang: ['Kỹ năng', 'sach'], biphap: ['Bí Pháp', 'biphap'], thucung: ['Thú cưng và mũ', 'pet'], quanly: ['Quản lý', 'tui'] };
const HINH_PHU = { pet1: 'pet', pet2: 'pet', vkdep: 'wpn', trangphuc: 'ao', phukien: 'sao', khiendep: 'khien' };
export function bangMotNguoi(S, h, { hoi, the = 'chiso', oThu: oT = 0 } = {}) {
  const c = chiSo(h), [, bac, mau] = BAC[bacCua(h)], tran = h.o === 'tran', day = trongTran(S).length >= sucChua(S);
  const giay = v => (Math.round(v * 100) / 100).toString().replace('.', ',') + 's';
  const o = (k, ten, hinh, loai) => h.tb[k] ? `<button class="odo coco o-${k}" data-act="mon:${h.tb[k].id}" style="--q:${CHAT[h.tb[k].q][2]};--khu:${KHU_TB[h.tb[k].k].mau}" aria-label="${ten}: ${tenMon(h.tb[k])}">${hinhMon(h.tb[k])}${h.tb[k].b ? `<u>B${h.tb[k].b}</u>` : ''}${h.tb[k].en ? `<em>+${h.tb[k].en}</em>` : ''}</button>` : O_TB[k] ? `<button class="odo o-${k}" data-act="sam:${h.id}/${nhomCua(k)}" aria-label="${ten}: trống, chọn đồ">${hinhO(hinh)}</button>` : `<button class="odo ${loai} o-${k}" data-act="odo:${k}" aria-label="${ten}: trống">${hinhO(hinh)}</button>`;
  const oThu = i => { const t = h[O_THU[i]], k = `o-pet${i + 1}`, ten = i ? 'Thú cưng thứ hai' : 'Thú cưng'; return t ? `<button class="odo ophu cothu ${k}" data-act="othu:${i}" style="--q:${BAC_THU[t.b][1]}" aria-label="${ten}: ${tenThu(t)}, ${chuThu(t)}">${hinhThu(t)}</button>` : `<button class="odo ophu ${k}" data-act="othu:${i}" aria-label="${ten}: ${i && !moO2(h) ? 'chưa mở' : 'trống'}">${hinhO(i && !moO2(h) ? 'khoa' : 'pet')}</button>`; };
  const oMu = h.mu ? `<button class="odo ophu cothu o-phukien" data-act="thets:thucung" style="--q:${MUA[h.mu].mau}" aria-label="Mũ: ${MUA[h.mu].mu}">${hinhMua(h.mu, 2)}</button>` : '';
  const ND = {
    chiso: () => `<div class="tsten"><p><b class="bacto">${bac}</b>${sao(h)}<br>Cấp ${h.cap} <span class="nghe">${tenNghe(h)}</span></p><p class="dps">DPS<b>${so(dpsThe(h))}</b></p></div>
      <div class="haicot ${S.tinhThe > 0 ? 'chat' : ''}"><div>${NC.map((k, i) => `<div class="nc">${cong(S, h, i)}<button class="thanh" data-act="goi:${h.id}/${k}" title="${NHU_CAU[k].goi}" ${tran && !h.veCho ? '' : 'disabled'}><i data-k="${k}" style="--mau:${NHU_CAU[k].mau}"></i><span>${NHU_CAU[k].ten} <b data-so="${k}"></b></span></button></div>`).join('')}</div>
      <div>${[so(c.atk), so(c.def), phanTram(c.crit / 100), phanTram(c.cdmg / 100), giay(c.aspd), phanTram(c.eva / 100)].map((v, j) => `<div class="nc">${cong(S, h, j + 4)}${dong(O_DIEM[j + 4][0], v)}</div>`).join('')}</div></div>
      ${h.sao > S.tg ? '<p class="phu">Đã thức tỉnh vượt thế giới đang ở nên chỉ nhận 1% EXP. Mở thế giới mới ở Tòa thị chính để lên cấp tiếp.</p>' : ''}${dongViec(S, h)}${hieuUng(c, h.nghe)}<p class="phu">Chạm vào thanh HP, No đủ, Tâm trạng hoặc Thể lực để gọi ${h.ten} đi hồi.</p>${khoiDiem(S, h)}`,
    tinhcach: () => `${mucDoiTC(S, h)}${dong('Tốc chạy', so(c.spd))}${dong('Quái đã hạ', '<span data-ts="ha"></span>')}${h.cong >= 0 ? dong('Giữ cổng', CONG_VT[h.cong].ten) : ''}${Object.keys(h.tui).length ? `<p class="phu">Trong túi:</p><div class="tui">${Object.entries(h.tui).map(([id, n]) => `<span title="${NGUYEN_LIEU[id.split('.')[0]]?.ten || tenVP(id)}">${hinhNL(id)}<b>${n}</b></span>`).join('')}</div>` : ''}${Object.values(h.chai || {}).some(d => d.length) ? `<p class="phu">Thuốc mang theo:</p><div class="tui">${Object.entries(h.chai).filter(([, d]) => d.length).map(([k, d]) => `<span title="${THUOC[k].ten}">${hinhThuoc(k)}<b>${d.length}</b></span>`).join('')}</div>` : ''}`,
    kynang: () => [0, 1, 2].map(i => oKyNang(h, i)).join('') + (h.n2 ? oNghe2(h) : '') + (h.n3 ? oNghe3(h) : '') + (h.n4 ? oNghe4(h) : '') + (duAnKy(h) ? anKy(h) : '') + (tran ? `<button class="nut chinh" data-act="hocvien:${h.id}">Nâng ở Học viện</button>` : '<p class="phu">Đưa vào thị trấn để học tiếp ở Học viện.</p>'),
    biphap: () => mucBiPhap(S, h, hoi),
    thucung: () => mucThu(S, h, oT) + mucMu(S, h),
    quanly: () => `${tran ? `<button class="nut chinh" data-act="xem:${h.id}">Xem trên bản đồ</button>` + (h.veCho ? '<p class="phu">Đang trên đường về Phòng chờ.</p>' : `<button class="nut" data-act="vephong:${h.id}">Cho về Phòng chờ</button>`)
      : `<button class="nut chinh" data-act="vaotran:${h.id}" ${day ? 'disabled' : ''}>Đưa vào thị trấn</button>${day ? '<p class="phu">Thị trấn đã đủ người. Nâng Tòa thị chính để có thêm chỗ.</p>' : ''}`}
      ${h.khoa ? '<p class="phu">Đang khóa. Bấm ổ khóa ở góc trên để mở khóa trước khi cho rời thị trấn.</p>' : hoi ? `<p>${h.ten} sẽ rời đi và không quay lại.${nhanTinhThe(h) ? ' Bạn sẽ nhận 1 Tinh thể cộng điểm.' : ''}${daDungBP(h) ? ` Thị trấn lấy lại ${so(daDungBP(h))} điểm Bí Pháp.` : ''} Bạn chắc chứ?</p><div class="doi"><button class="nut" data-act="chodi:${h.id}/khong">Giữ lại</button><button class="nut nguy" data-act="chodi:${h.id}/co">Cho đi</button></div>` : `<button class="nut nguy" data-act="chodi:${h.id}/hoi">Cho rời thị trấn</button>`}`,
  };
  return { ten: bac + ' ' + h.ten, duoi: chuTC(h) + (h.dh ? `<br><span style="color:${MUA[h.dh].mau}">${danhHieu(h)}</span>` : ''), html: `<div class="tsk" data-h="${h.id}" style="--bac:${mau}">
    <div class="tshang"><span class="phu" data-tt></span><span class="vi">${icon('vang')} <b data-ts="vang"></b></span></div>
    <p class="no" data-ts="no" hidden></p>
    <div class="dai"><canvas data-nguoi="${h.id}" data-kieu="than" width="260" height="270" role="img" aria-label="${NGHE[h.nghe].ten}"></canvas>${Object.entries(O_DO).map(([k, ten]) => o(k, ten, k, '')).join('')}${Object.entries(O_PHU).map(([k, ten]) => k === 'pet1' ? oThu(0) : k === 'pet2' ? oThu(1) : k === 'phukien' && oMu ? oMu : o(k, ten, HINH_PHU[k], 'ophu')).join('')}</div>
    <div class="exp"><i data-ts="thanhxp"></i><b data-ts="xp"></b></div>
    <div class="nam" role="group" aria-label="Mục">${Object.entries(THE).map(([k, [ten, hinh]]) => `<button data-act="thets:${k}" aria-pressed="${the === k}" aria-label="${ten}">${hinhO(hinh)}</button>`).join('')}</div>
    <div class="tsnd">${the === 'chiso' ? '' : `<h3>${THE[the][0]}</h3>`}${ND[the]()}</div>
    <div class="chan"><button class="nut dongdo" data-act="dong:the">Đóng</button></div></div>` };
}
export const khoiPhucVu = id => `<h3>Đang ở trong</h3><p data-song="trong:${id}"></p>`;

// Ghi số liệu đang chạy vào bảng đang mở; chỉ đụng DOM khi giá trị đổi.
const chu = (e, t) => { if (e.textContent !== t) e.textContent = t; };
export function capNhatSong(S, goc) {
  for (const o of goc.querySelectorAll('[data-h]')) {
    const h = tim(S, o.dataset.h); if (!h) continue; const c = chiSo(h);
    for (const i of o.querySelectorAll('[data-k]')) { const w = Math.round(h[i.dataset.k] / c[i.dataset.k] * 100) + '%'; if (i.dataset.w !== w) { i.dataset.w = w; i.style.setProperty('--w', w); } }
    for (const i of o.querySelectorAll('[data-so]')) chu(i, `${so(Math.ceil(h[i.dataset.so]))} / ${so(c[i.dataset.so])}`);
    const G = { vang: () => so(h.vang), ha: () => so(h.ha), no: () => h.no ? `Đang nợ thị trấn ${so(h.no)} vàng` : '', no2: () => h.no ? `, đang nợ ${so(h.no)}` : '', ak: () => so(Math.floor(h.ak || 0)), xp: () => duAnKy(h) ? `${so(Math.floor(h.ak || 0))} Ấn Ký` : h.cap >= CAP_MAX ? 'Cấp tối đa' : `EXP ${so(Math.floor(h.xp))}/${so(canEXP(h.cap))}` };
    for (const i of o.querySelectorAll('[data-ts]')) { const k = i.dataset.ts; if (k === 'thanhxp') i.style.width = Math.floor(Math.min(1, h.xp / canEXP(h.cap)) * 100) + '%'; else { chu(i, G[k]()); if (k === 'no') i.hidden = !h.no; } }
    for (const i of o.querySelectorAll('[data-tt]')) chu(i, trangThai(h));
  }
  for (const o of goc.querySelectorAll('[data-song]')) { const [l, id] = o.dataset.song.split(':'); chu(o, l === 'den' ? phutGiay(Math.ceil(S.den)) : l === 'thue' ? so(Math.round(S.thue)) : l === 'thuet' ? Math.ceil(S.thueT) + ' giây' : dangTrong(S, id).map(h => h.ten).join(', ') || 'Chưa có ai'); }
}
