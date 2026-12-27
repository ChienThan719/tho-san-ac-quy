import { DS_NHANH3 } from './nguc.js';
import { TEN_TT, TT7 } from './nguyetthuc.js';
import { CHIEU8 } from './vukhi8.js';
// Số liệu trang bị. Lấy từ solieu-moi.js (TBLOAI, CH) và solieu-cu.js (QL, RC, ENS, giá trong MAIN); test/trangbi.test.js kiểm tra.
export const VU_KHI = { war: 'Kiếm', arc: 'Cung', mag: 'Trượng', kni: 'Khiên', ass: 'Thương' };
export const O_TB = { wpn: 'Vũ khí', helm: 'Mũ', arm: 'Áo giáp', pant: 'Quần', glv: 'Găng tay', nek: 'Dây chuyền', ring: 'Nhẫn', belt: 'Đai' };
export const KHONG_REN = { helm: 'Mũ rơi khi hạ boss Hư Không.', belt: 'Đai rơi ở Ngục Sâu.' };   // không rèn được, chỉ nhặt. Số Mũ như Áo giáp, Đai như Dây chuyền
export const MU_HU = { tiLe: .15, k: 'nui', b: 5, tu6: 6 }, DAI_CHUA = 6;   // boss Hư Không rơi Mũ, từ thế giới tu6 là Mũ Cự Thú bậc 6; Chúa Ngục từ bậc DAI_CHUA rơi Đai Cự Thú bậc 6
export const NHOM_TB = { wpn: ['Vũ khí', ['wpn']], giap: ['Giáp', ['helm', 'arm', 'pant', 'glv']], suc: ['Trang sức', ['nek', 'ring', 'belt']] };
export const nhomCua = o => Object.keys(NHOM_TB).find(k => NHOM_TB[k][1].includes(o));
export const TEN_CS = { atk: 'ATK', def: 'DEF', hp: 'HP' };
// Ba khu đồ, đồ Cự Thú bậc 6, đồ Nguyệt Thực bậc 7 và vũ khí Diệt Thế bậc 8 (giá cả ba loại người dùng chốt 24/12/2026). tu: hiện ở Lò rèn từ thế giới này, không ghi là từ TG_QUAI_MOI. mau: màu khung, gia: hệ số giá so với Rừng Sương, them: nguyên liệu thêm cho vũ khí, bac: đồ chỉ có đúng một bậc.
export const KHU_TB = { rung: { ten: 'Rừng Sương', mau: '#4fae5a', gia: 1 }, dam: { ten: 'Đầm Lầy', mau: '#a56ae0', gia: 1.5 }, nui: { ten: 'Núi Lửa', mau: '#e6b93c', gia: 3, themVK: ['tinh', 1] }, thu: { ten: 'Cự Thú', mau: '#e2553f', gia: 30, bac: 6 }, nguyet: { ten: 'Nguyệt Thực', mau: '#8a86ff', gia: 30, bac: 7 }, diet: { ten: 'Diệt Thế', mau: '#ff8a3c', gia: 30, bac: 8, tu: 10 } };
// Kho dòng của giáp và trang sức bậc 6 (người dùng chốt 22/12/2026): mỗi món SO_DONG6 dòng khác nhau (Mũ, Đai SO_DONG_NHAT dòng, chốt 27/12/2026), nhiều món cùng dòng thì cộng dồn. nhom0 → nhom2: thứ tự NHOM_QUAI.
export const SO_DONG6 = 5, SO_DONG_NHAT = 3, soDong = o => KHONG_REN[o] ? SO_DONG_NHAT : SO_DONG6, KHO_DONG = { atk: [17, 30], def: [17, 30], hp: [17, 30], aspd: [10, 20], crit: [10, 15], cdmg: [30, 35], hutMau: [10, 20], eva: [10, 15], giamST: [15, 20], spd: [10, 20], moodD: [10, 20], satD: [10, 20], staD: [10, 20], stBoss: [30, 45], nhom0: [30, 45], nhom1: [30, 45], nhom2: [30, 45], gold: [10, 20] };
// Bậc 7 (chốt 23/12/2026): đầu dưới +5, đầu trên +10 điểm %; nhẫn và dây chuyền có thêm dòng giảm hồi chiêu
export const KHO_DONG7 = Object.fromEntries(Object.entries(KHO_DONG).map(([d, [a, b]]) => [d, [a + 5, b + 10]])), KHO_SUC7 = { ...KHO_DONG7, cdr: [5, 10] };
// Loại đồ theo khu và nhóm. cs: chỉ số chính; so: giá trị bậc 0 món Thường (mỗi bậc ×3) hoặc bac: giá trị bậc 0 → 4 (bậc 5 = bậc 4 × 3);
// phu: các dòng phụ cố định [dòng, thấp nhất, cao nhất]; nl: loài thứ mấy của khu cho nguyên liệu; gia và ct: giá và công thức riêng nếu khác GIA_TB, CONG_THUC
const CONG = { ten: 'Công', nl: 0 }, THU = { ten: 'Thủ', nl: 1 };
export const LOAI = {
  rung: {
    wpn: { nhanh: { ten: 'Tốc đánh', cs: 'atk', so: 276, phu: [['aspd', 1, 5]], nl: 0 }, cong: { ten: 'Công', cs: 'atk', so: 192, phu: [['atk', 1, 5]], nl: 1, gia: 600, ct: [8, 8, 2] } },
    giap: { cong: { ...CONG, cs: 'def', so: 87, phu: [['atk', 1, 5]] }, thu: { ...THU, cs: 'def', so: 105, phu: [['def', 1, 5]] } },
    suc: { cong: { ...CONG, cs: 'hp', so: 800, phu: [['atk', 1, 5]] }, thu: { ...THU, cs: 'hp', so: 800, phu: [['def', 1, 5]] } },
  },
  dam: {
    wpn: { cong: { ...CONG, cs: 'atk', bac: [552, 1656, 4968, 14904, 44712], phu: [['atk', 3, 8], ['stThem', 5, 15]] }, thu: { ...THU, cs: 'atk', bac: [480, 1440, 4320, 12960, 38880], phu: [['aspd', 3, 8], ['stNhom', 10, 30]] } },
    giap: { cong: { ...CONG, cs: 'def', bac: [174, 519, 1557, 4671, 14013], phu: [['atk', 3, 8], ['aspd', 3, 8]] }, thu: { ...THU, cs: 'def', bac: [192, 576, 1728, 5184, 15552], phu: [['def', 3, 8], ['hp', 3, 8]] } },
    suc: { cong: { ...CONG, cs: 'hp', bac: [1600, 4800, 14400, 43200, 129600], phu: [['atk', 3, 8], ['aspd', 3, 8]] }, thu: { ...THU, cs: 'hp', bac: [1600, 4800, 14400, 43200, 129600], phu: [['def', 3, 8], ['hp', 3, 8]] } },
  },
  nui: {
    wpn: { cong: { ...CONG, cs: 'atk', bac: [612, 1836, 5508, 16524, 49572], phu: [['crit', 3, 7], ['aspd', 5, 12]] }, thu: { ...THU, cs: 'atk', bac: [468, 1404, 4212, 12636, 37908], phu: [['aspd', 5, 12], ['atk', 5, 12]] } },
    giap: { cong: { ...CONG, cs: 'def', bac: [288, 864, 2592, 7776, 23328], phu: [['atk', 5, 12], ['crit', 3, 7], ['hutMau', 8, 20]] }, thu: { ...THU, cs: 'def', bac: [288, 864, 2592, 7776, 23328], phu: [['def', 5, 12], ['hp', 5, 12], ['giamST', 8, 20]] } },
    suc: { cong: { ...CONG, cs: 'hp', bac: [2400, 7200, 21600, 64800, 194400], phu: [['atk', 5, 12], ['crit', 3, 7], ['hutMau', 4, 10]] }, thu: { ...THU, cs: 'hp', bac: [2400, 7200, 21600, 64800, 194400], phu: [['def', 5, 12], ['hp', 5, 12], ['giamST', 4, 10]] } },
  },
  // Bậc 6 (người dùng chốt 22/12/2026, mota/do-bac-6.md). nghe: ATK món Thường ghi riêng từng nghề; can: nguyên liệu; pt: tinh chất quái khi phát triển
  thu: { wpn: { cong: { ...CONG, cs: 'atk', nghe: { war: 163760, kni: 186098, arc: 148878, mag: 171210, ass: 171210 }, phu: [['cdmg', 25, 40], ['atk', 11, 23], ['xuyen', 30, 50], ['stQuai', 20, 35]], can: [['huyettinh.0', 5], ['cuongthu.0', 300], ['oanhon.0', 300], ['mahoa.0', 300]], pt: 'mahoa' } },
    // mot: số chính của áo, nhẫn, dây chuyền (khu này chỉ có một bậc); kho: bảng để quay dòng phụ, tên các dòng nằm ở it.d
    giap: { tuy: { ten: 'Ngẫu nhiên', cs: 'def', mot: 75925, kho: KHO_DONG, phu: [], can: [['thachtinh.0', 5], ['thietbi.0', 300], ['tukhi.0', 300], ['magiap.0', 300]], pt: 'magiap' } },
    suc: { tuy: { ten: 'Ngẫu nhiên', cs: 'hp', mot: 768711, kho: KHO_DONG, phu: [], can: [['doctinh.0', 5], ['cuongthu.0', 150], ['thietbi.0', 150], ['oanhon.0', 150], ['tukhi.0', 150], ['mahoa.0', 150], ['magiap.0', 150]], pt: 'magiap' } } },
  // Bậc 7 (người dùng chốt 23/12/2026, mota/dot-10.md). trangThai: tỉ lệ vào trạng thái của nghề, số ở data/nguyetthuc.js
  nguyet: { wpn: { cong: { ...CONG, cs: 'atk', nghe: { war: 239760, kni: 287712, arc: 215784, mag: 263736, ass: 263736 }, phu: [['cdmg', 50, 80], ['atk', 15, 28], ['xuyen', 35, 55], ['stQuai', 25, 40], ['trangThai', 15, 25]], can: [['nguyettinh.0', 5], ['cuongthu.0', 300], ['oanhon.0', 300], ['mahoa.0', 300]], pt: 'mahoa' } },
    giap: { tuy: { ten: 'Ngẫu nhiên', cs: 'def', mot: 113888, kho: KHO_DONG7, phu: [], can: [['nguyettinh.0', 5], ['thietbi.0', 300], ['tukhi.0', 300], ['magiap.0', 300]], pt: 'magiap' } },
    suc: { tuy: { ten: 'Ngẫu nhiên', cs: 'hp', mot: 1153067, kho: KHO_SUC7, phu: [], can: [['nguyettinh.0', 5], ['cuongthu.0', 150], ['thietbi.0', 150], ['oanhon.0', 150], ['tukhi.0', 150], ['mahoa.0', 150], ['magiap.0', 150]], pt: 'magiap' } } },
  // Vũ khí bậc 8 (người dùng chốt 24/12/2026, mota/dot-10.md mục 3), chưa có giáp và trang sức. trangThai dùng chung số với bậc 7, dietThe: chiêu ở data/vukhi8.js
  diet: { wpn: { cong: { ...CONG, cs: 'atk', nghe: { war: 359640, kni: 431568, arc: 323676, mag: 395604, ass: 395604 }, phu: [['cdmg', 60, 90], ['atk', 20, 33], ['xuyen', 40, 60], ['stQuai', 30, 45], ['trangThai', 20, 30], ['dietThe', 10, 20]], can: [['nhua.0', 10], ['cuongthu.0', 1500], ['oanhon.0', 1500], ['mahoa.0', 1500]], pt: 'mahoa' } } },
};
// Dòng thứ 3 của vũ khí Núi Lửa theo nghề. Dòng không có số (0, 0) chỉ là có hay không.
export const DONG3 = {
  war: { cong: [['x3', 3, 8]], thu: [['luonCrit', 0, 0]] }, kni: { cong: [['laChan', 10, 20]], thu: [['anhSang', 0, 0]] }, arc: { cong: [['atk', 15, 30]], thu: [['kep', 0, 0]] },
  mag: { cong: [['nguyen', 10, 20]], thu: [['loiLuot', 1, 2], ['loiST', 5, 15]] }, ass: { cong: [['x3', 3, 8]], thu: [['cuongNo', 7, 14]] },
};
// Dòng riêng theo nghề của vũ khí bậc 6
export const DONG6 = { war: [['x3', 15, 30]], kni: [['auraDoc', 15, 25]], arc: [['muaDoc', 25, 35]], mag: [['lanNguyen', 5, 15]], ass: [['nanhDoc', 15, 25]] };
export const NHOM_QUAI = ['Thú nhân', 'Xác sống', 'Ác quỷ'];          // dòng stNhom, quay lúc rèn; cùng thứ tự với KHU trong data/quai.js
export const HIEU_LUC = { anhSang: .5, giamST: .25, tranSTCrit: 180, laChan: { hp: .05, tg: 7 }, nguyen: { them: .05, tg: 5 }, cuongNo: { aspd: .1, tg: 10 },
  auraDoc: { def: 1, tg: 7, nhip: 2, he: 4 }, muaDoc: { he: 4 }, lanNguyen: { he: 8 }, nanhDoc: { he: 10 }, tam: 130 };   // he: số lần DPS đòn thường; tam: bán kính đánh lan;   // tg: giây; kích hoạt lại thì tính lại từ đầu
const DUY = '(Duy nhất) ';
// Chữ của từng dòng; v là số đã viết sẵn ("5" hoặc "3–8"), nh: tên nhóm quái, n: nghề của vũ khí
export const DONG = {
  atk: v => `+${v}% tổng ATK`, def: v => `+${v}% tổng DEF`, hp: v => `+${v}% tổng HP`, aspd: v => `+${v}% tốc đánh`, crit: v => `+${v}% chí mạng`,
  stThem: v => `Mỗi đòn gây thêm ${v}% sát thương`, stNhom: (v, nh) => `+${v}% sát thương lên ${nh || '1 trong 3 nhóm quái, quay lúc rèn'}`, hutMau: v => `Hút máu ${v}% sát thương gây ra`, giamST: v => `${v}% tỉ lệ giảm 25% sát thương phải chịu`,
  x3: v => `${DUY}${v}% tỉ lệ gây sát thương ×3`, luonCrit: () => DUY + 'Mọi sát thương đều chí mạng, sát thương chí mạng tối đa 180%', laChan: v => `${DUY}Khi tấn công có ${v}% tạo lá chắn bằng 5% HP trong 7 giây`,
  anhSang: () => DUY + 'Ánh sáng thần đánh thêm 1 đòn gây 50% sát thương', kep: () => DUY + 'Mọi đòn đánh thường đều là đòn kép', nguyen: v => `${DUY}Khi tấn công có ${v}% nguyền rủa: quái nhận thêm 5% sát thương trong 5 giây`,
  loiLuot: v => `${DUY}Lôi tiễn thêm ${v} lượt phóng`, loiST: v => `${DUY}Sát thương Lôi tiễn +${v}%`, cuongNo: v => `${DUY}Khi tấn công có ${v}% vào cuồng nộ: tốc đánh +10% trong 10 giây`,
  eva: v => `+${v}% né tránh`, spd: v => `+${v}% tốc chạy`, moodD: v => `Giảm ${v}% hao tâm trạng`, satD: v => `Giảm ${v}% hao no đủ`, staD: v => `Giảm ${v}% hao thể lực`, gold: v => `+${v}% vàng nhận được`, stBoss: v => `+${v}% sát thương lên boss`,
  ...Object.fromEntries(NHOM_QUAI.map((t, i) => ['nhom' + i, v => `+${v}% sát thương lên ${t}`])),
  cdmg: v => `+${v}% sát thương chí mạng`, xuyen: v => `${DUY}Khi tấn công bỏ qua ${v}% DEF của quái`, stQuai: v => `${DUY}+${v}% sát thương lên quái, trừ boss`,
  cdr: v => `Giảm ${v}% hồi chiêu của mọi kỹ năng`, trangThai: (v, nh, n) => `${DUY}Khi tấn công có ${v}% vào ${TEN_TT[n] || 'trạng thái của nghề'} trong ${TT7.tg} giây`,
  dietThe: (v, nh, n) => `${DUY}Khi tấn công có ${v}% tung ${CHIEU8[n]?.ten || 'chiêu Diệt Thế'}: ${CHIEU8.chu}${n ? ', ' + CHIEU8[n].ta : ''}`,
  auraDoc: v => `${DUY}Khi tấn công có ${v}% tỏa Aura độc 7 giây: DEF +100%, mỗi 2 giây gây 400% DPS xung quanh`, muaDoc: v => `${DUY}Khi tấn công có ${v}% gọi Mưa độc: đánh lan 400% DPS`,
  lanNguyen: v => `${DUY}Khi tấn công có ${v}% nguyền rủa: đánh lan 800% DPS`, nanhDoc: v => `${DUY}Khi tấn công có ${v}% thi triển Nanh độc: 1.000% DPS lên một mục tiêu`,
};
export const KHONG_TANG = [...Object.keys(DONG).filter(k => DONG[k]('').startsWith(DUY)), 'cdr'];   // không tăng theo cường hóa: dòng (Duy nhất), vốn cũng không cộng dồn, và dòng giảm hồi chiêu
export const HE_SO_O = { pant: .75, glv: .75 }, HE_SO_NGHE = { war: 1, kni: 1.1, mag: 1, arc: 1.1, ass: .8 }, MOI_BAC = 3;
export const GIA_TB = { wpn: 900, arm: 750, pant: 750, glv: 750, nek: 600, ring: 600, helm: 750, belt: 600 };   // vàng, bậc 0 món Thường
// Nguyên liệu: [thường 1, thường 2, hiếm] của loài trong LOAI
// Mũ, Đai: chỉ để tính nguyên liệu trả lại khi phân rã
export const CONG_THUC = { wpn: [12, 12, 4], arm: [12, 10, 3], pant: [10, 10, 3], glv: [10, 8, 2], nek: [10, 10, 3], ring: [10, 8, 2], helm: [12, 10, 3], belt: [10, 10, 3] };
export const NHAN_CT = [1, 1.5, 2, 3, 4, 6];                          // số nguyên liệu theo bậc 0 → 5, dùng nguyên liệu cùng bậc, làm tròn lên
export const NL_LOAI = { rung: [['long', 'nanh', 'mat'], ['da', 'nga', 'khuyen']], dam: [['vai', 'xuong', 'tim'], ['tro', 'xich', 'den']], nui: [['sung', 'than', 'matlua'], ['vay', 'danong', 'loi']] };
// Chất lượng: [tên, hệ số chỉ số và giá, màu, % ra]
export const CHAT = [['Rất kém', .75, '#8a9199', 10], ['Kém', .9, '#b9c0c7', 20], ['Thường', 1, '#3fae4f', 45], ['Hiếm', 1.1, '#5a9cf0', 20], ['Tuyệt phẩm', 1.25, '#c07aec', 5]];
// Tên món (tự đặt): đuôi theo ô và loại, rồi một câu mô tả (vũ khí Nguyệt Thực, Diệt Thế: mỗi nghề một câu)
export const TEN_MON = { rung: {
  wpn: { nhanh: ['Nanh Sói', 'Gọn tay, vung nhanh hơn cả sói vồ mồi.'], cong: ['Ngà Heo', 'Gắn ngà trư nhân. Hơi thô nhưng đánh đau.'] },
  arm: { cong: ['Áo Lông Sói', 'Nhẹ và ấm, hợp với người thích ra tay trước.'], thu: ['Áo Da Heo', 'Da trư nhân ép nhiều lớp, húc không thủng.'] },
  pant: { cong: ['Quần Lông Sói', 'Chạy xuyên bụi gai cũng không vướng.'], thu: ['Quần Da Heo', 'Dày cộm. Ngồi đâu cũng êm.'] },
  glv: { cong: ['Găng Vuốt Sói', 'Đầu ngón gắn vuốt, đừng gãi đầu khi đeo.'], thu: ['Găng Da Heo', 'Đỡ một nhát búa mà tay chỉ hơi tê.'] },
  nek: { cong: ['Chuỗi Nanh Sói', 'Mỗi chiếc nanh là một đêm mất ngủ.'], thu: ['Chuỗi Ngà Heo', 'Nặng cổ, nhưng đeo vào thấy vững dạ.'] },
  ring: { cong: ['Nhẫn Mắt Sói', 'Trong tối, viên đá như đang nhìn lại bạn.'], thu: ['Nhẫn Khuyên Đồng', 'Từng nằm trên mũi trư nhân. Đã rửa kỹ.'] },
  helm: { cong: ['Mũ Tai Sói', 'Đội vào là muốn hú một tiếng.'], thu: ['Mũ Sọ Heo', 'Cứng đầu theo đúng nghĩa đen.'] },
  belt: { cong: ['Đai Đuôi Sói', 'Cái đuôi sau lưng thỉnh thoảng tự vẫy.'], thu: ['Đai Da Heo', 'Thắt chặt mấy cũng không sợ đứt.'] },
}, dam: {
  wpn: { cong: ['Xương Mục', 'Mài từ xương dưới đầm. Đánh trúng là lạnh buốt.'], thu: ['Xích Hồn', 'Quấn xích của hồn ma, tự biết tìm kẻ nó ghét.'] },
  arm: { cong: ['Áo Vải Liệm', 'Khâu lại từ vải liệm. Đừng hỏi của ai.'], thu: ['Áo Xích Gỉ', 'Gỉ thật, nhưng chưa ai đâm thủng.'] },
  pant: { cong: ['Quần Vải Liệm', 'Nhẹ như không mặc gì. Hơi lạnh.'], thu: ['Quần Xích Gỉ', 'Đi tới đâu kêu loảng xoảng tới đó.'] },
  glv: { cong: ['Găng Xương Khô', 'Năm ngón xương ốp ngoài năm ngón tay.'], thu: ['Găng Tro Hồn', 'Nắm tay lại là thấy khói xám bay ra.'] },
  nek: { cong: ['Chuỗi Tim Khô', 'Thỉnh thoảng nó vẫn đập một nhịp.'], thu: ['Chuỗi Đèn Hồn', 'Đốm sáng xanh bên trong không bao giờ tắt.'] },
  ring: { cong: ['Nhẫn Đốt Xương', 'Vừa khít ngón tay. Hơi đáng ngờ.'], thu: ['Nhẫn Mắt Xích', 'Một mắt xích gỉ, bẻ cong lại thành nhẫn.'] },
  helm: { cong: ['Mũ Sọ Đầm', 'Hai hốc mắt vẫn còn rỉ nước.'], thu: ['Mũ Tro Hồn', 'Đội lâu sẽ nghe thấy tiếng thì thầm.'] },
  belt: { cong: ['Đai Xương Sống', 'Từng đốt một, đếm đủ mười hai.'], thu: ['Đai Xích Gỉ', 'Từng khóa một tù nhân. Giờ khóa cái quần.'] },
}, nui: {
  wpn: { cong: ['Sừng Lửa', 'Cán bọc da, vì phần còn lại nóng bỏng tay.'], thu: ['Lõi Dung Nham', 'Cắm xuống tuyết là tuyết sôi lên.'] },
  arm: { cong: ['Áo Than Quỷ', 'Càng đánh hăng, áo càng đỏ rực.'], thu: ['Áo Vảy Dung Nham', 'Từng lớp đá đen, khe nứt còn âm ỉ cháy.'] },
  pant: { cong: ['Quần Than Quỷ', 'Mùa đông mặc thì không gì bằng.'], thu: ['Quần Vảy Dung Nham', 'Nặng như đá, vì đúng là đá.'] },
  glv: { cong: ['Găng Vuốt Quỷ', 'Cào một cái, để lại năm vệt cháy.'], thu: ['Găng Đá Nóng', 'Bắt tay ai cũng làm người ta giật mình.'] },
  nek: { cong: ['Chuỗi Sừng Cháy', 'Mùi khét nhẹ, lâu rồi cũng quen.'], thu: ['Chuỗi Lõi Đá', 'Ấm áp trước ngực, như có thêm một trái tim.'] },
  ring: { cong: ['Nhẫn Mắt Lửa', 'Con mắt trên nhẫn vẫn đảo quanh tìm mồi.'], thu: ['Nhẫn Vảy Đen', 'Một chiếc vảy nhỏ, cứng hơn cả búa thợ rèn.'] },
  helm: { cong: ['Mũ Sừng Quỷ', 'Qua cửa nhớ cúi đầu.'], thu: ['Mũ Dung Nham', 'Ấm đầu, theo nghĩa tốt.'] },
  belt: { cong: ['Đai Lửa Quỷ', 'Khóa đai cháy âm ỉ, đừng ngồi gần rơm.'], thu: ['Đai Vảy Rồng Đá', 'Nặng tới mức phải tập đi lại từ đầu.'] },
}, thu: { wpn: { cong: ['Cự Thú', 'Tôi trong máu Cự Thú. Đêm trăng đỏ, nó khẽ rung lên.'] },
  arm: { tuy: ['Áo Cự Thú', 'Mỗi chiếc vảy to bằng bàn tay, còn hằn vết trăng.'] }, pant: { tuy: ['Quần Cự Thú', 'Da dày đến mức kim khâu gãy ba lần.'] }, glv: { tuy: ['Găng Cự Thú', 'Nắm tay lại nghe như đá nghiến vào nhau.'] },
  nek: { tuy: ['Chuỗi Răng Cự Thú', 'Chỉ một chiếc răng thôi, mà đã nặng trĩu cổ.'] }, ring: { tuy: ['Nhẫn Mắt Cự Thú', 'Trăng tròn thì con ngươi trong nhẫn mở ra.'] },
  // nhiều câu thì mỗi món một câu, theo số thứ tự món
  helm: { tuy: ['Mũ Cự Thú', ['Sọ thú bị trăng đỏ nguyền rủa, đội vào thấy mình hơi đáng sợ.', 'Chiếc mũ mang lời nguyền cổ xưa, tóc tai vẫn được bảo vệ.', 'Sức mạnh trăng đỏ nằm trong sọ thú, đội lâu dễ nổi nóng.']] },
  belt: { tuy: ['Đai Cự Thú', ['Da thú bị trăng đỏ nguyền rủa, thắt vào thấy bụng cứng cáp.', 'Chiếc đai dai chắc đến mức lời nguyền cũng khó làm đứt.', 'Da thú khổng lồ giữ sức mạnh trăng đỏ, hơi khó giặt sạch.']] } },
  nguyet: { wpn: { cong: ['Nguyệt Thực', { war: 'Tinh thể nuốt ánh trăng, chém một nhát trời tối thêm chút.', arc: 'Dây cung làm từ gân thú, bắn xa đến tận ngày mai.', mag: 'Lõi tinh thể vẫn phát sáng, dù chủ nhân đã hết phép.', kni: 'Hứng trọn ánh trăng lẫn đòn đánh, đều không kêu ca.', ass: 'Mũi thương lạnh như đêm cuối, đâm đâu tối đó.' }] },
    arm: { tuy: ['Giáp Nguyệt Thực', 'Áo giáp phủ tinh thể, mặc vào trông như đêm có gai.'] }, pant: { tuy: ['Quần Nguyệt Thực', 'Vải dệt từ bóng tối, chạy nhanh mà chẳng thấy đường.'] }, glv: { tuy: ['Găng Nguyệt Thực', 'Đầu ngón phủ tinh thể, bắt tay cũng cần cẩn thận.'] },
    nek: { tuy: ['Dây Chuyền Nguyệt Thực', 'Mảnh trăng hóa đá, đeo lâu vẫn chẳng thấy trăng về.'] }, ring: { tuy: ['Nhẫn Nguyệt Thực', 'Viên tinh thể nhỏ xíu, giá trị thì không nhỏ chút nào.'] } },
  diet: { wpn: { cong: ['Diệt Thế', { war: 'Nhựa cây cháy ngàn năm, chém xong còn thơm mùi khét.', arc: 'Cánh cung kết từ nhựa đen, kéo mạnh là nghe tiếng rừng than.', mag: 'Tàn lửa trong lõi chưa tắt, phép thuật cũng chưa chịu nghỉ.', kni: 'Nhựa cổ thụ hóa cứng, đỡ đòn tốt hơn đỡ lời chê.', ass: 'Đầu thương còn âm ỉ, kẻ địch chạm vào thường hối hận.' }] } } };
export const THU_TRUOC = ['war', 'kni'];                               // nghề hợp giáp và trang sức loại Thủ; ba nghề kia hợp loại Công
export const VK_HOP = { rung: { '': 'nhanh' }, dam: { '': 'cong' }, nui: { '': 'cong', war: 'thu', arc: 'thu' }, thu: { '': 'cong' }, nguyet: { '': 'cong' }, diet: { '': 'cong' } };   // loại vũ khí nên dùng, '' là mặc định

// --- cường hóa ---
export const CH = { max: 20, tut: 10, sang: .1 };                      // từ +tut trở lên mà trượt thì tụt 1 cấp; sang: Đá Ánh Sáng cộng thẳng tỉ lệ
export const DA_CH = [1, 1, 1, 2, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20, 23, 26, 30, 35];
export const tiLeCH = n => 1 - (n - 1) * .5 / 19, vangCH = (n, bac) => Math.round(100 * 1.25 ** (n - 1) * 3 ** bac);
export const nhanChinh = en => 1 + .1 * en;   // số chính: +10% số gốc mỗi cấp
export const nhanPhu = en => 1 + .125 * Math.floor(en / 5);   // dòng phụ: tăng đều ở +5, +10, +15, +20, tối đa ×1,5
export const GIA_CH = .15;                                             // giá bán lại +15% mỗi cấp
// Vật phẩm nằm chung kho với nguyên liệu, ghi là 'cuong.0', 'sang.0'
export const VAT_PHAM = { cuong: { ten: 'Đá cường hóa', gia: 50, ta: 'Dùng để cường hóa trang bị ở Lò rèn.' }, sang: { ten: 'Đá Ánh Sáng', gia: 0, ta: 'Dùng 1 viên khi cường hóa: tỉ lệ thành công +10%.' }, tinh: { ten: 'Tinh chất boss', gia: 0, ta: 'Cần 1 viên để rèn mỗi vũ khí Núi Lửa. Cũng dùng để nâng Tòa thị chính. Rơi khi hạ boss.' },
  nangcap: { ten: 'Đá Nâng Cấp', gia: 0, ta: 'Tăng bậc trang bị. Rơi từ Tinh anh, Thủ lĩnh và boss, hoặc mua ở Cửa hàng.' }, bong: { ten: 'Đá Bóng Tối', gia: 0, ta: 'Dùng 1 viên khi tăng bậc: tỉ lệ +5%. Rơi từ Thủ lĩnh và boss.' },
  tthe: { ten: 'Tinh thể cường hóa', gia: 0, ta: 'Dùng để cường hóa Thần. Rơi từ Tinh anh, Thủ lĩnh và boss.' }, dathan: { ten: 'Đá Thần', so: 5, gia: 0, ta: 'Dùng 5 viên khi cường hóa Thần cùng bậc: tỉ lệ +5%. Rơi từ quái thường.' },
  hyvong: { ten: 'Đá Hy Vọng', gia: 0, ta: 'Tẩy tiềm ẩn cho đồ từ bậc 5. Rơi từ boss Hư Không.' }, hukhong: { ten: 'Tinh chất hư không', gia: 0, ta: 'Dùng 1 viên khi tẩy tiềm ẩn: chắc chắn thành công. Rơi từ boss Hư Không.' },
  ...Object.fromEntries([['cuongthu', 'Tinh chất Cuồng Thú'], ['thietbi', 'Tinh chất Thiết Bì'], ['oanhon', 'Tinh chất Oán Hồn'], ['tukhi', 'Tinh chất Tử Khí'], ['mahoa', 'Tinh chất Ma Hỏa'], ['magiap', 'Tinh chất Ma Giáp']].map(([k, ten]) => [k, { ten, gia: 160, tc: true, ta: 'Dùng để phát triển trang bị từ bậc 5.' }])),
  huyettinh: { ten: 'Huyết Tinh Cự Thú', gia: 0, ta: 'Phát triển vũ khí, rèn vũ khí bậc 6. Rơi ở Bí cảnh tuần Trăng Máu.' }, thachtinh: { ten: 'Thạch Tinh Cự Thú', gia: 0, ta: 'Phát triển và rèn áo, quần, găng bậc 6. Rơi ở Bí cảnh tuần Trăng Đá.' },
  doctinh: { ten: 'Độc Tinh Cự Thú', gia: 0, ta: 'Phát triển và rèn nhẫn, dây chuyền bậc 6. Rơi ở Bí cảnh tuần Trăng Độc.' }, nguyettinh: { ten: 'Nguyệt Tinh Cự Thú', gia: 0, ta: 'Rèn trang bị bậc 7. Rơi ở Bí cảnh tuần Nguyệt Thực, cũng đổi được từ ba loại Cự Thú kia.' },
  nhua: { ten: 'Nhựa Diệt Thế', gia: 0, ta: 'Rèn vũ khí bậc 8. Rơi từ boss thế giới Cổ Thụ Diệt Thế.' },
  // sự kiện theo mùa (data/mua.js)
  tuyetbac: { ten: 'Bông Tuyết Bạc', gia: 0, ta: 'Đổi quà ở Quầy quà mùa Giáng sinh. Rơi từ Người Tuyết Lạc.' }, lixi: { ten: 'Bao Lì Xì', gia: 0, ta: 'Đổi quà ở Quầy quà mùa Tết. Rơi từ Lân Con Nghịch Ngợm.' }, banhtt: { ten: 'Bánh Trung Thu', gia: 0, ta: 'Đổi quà ở Quầy quà mùa Trung thu. Rơi từ Thỏ Đèn Lồng.' },
  trung: { ten: 'Trứng thú cưng', gia: 0, thu: true, ta: 'Tự ấp ở Kho, ngăn Thú cưng. Rơi ở Ngục Sâu, có bán ở Cửa hàng.' },
  chia: { ten: 'Chìa khóa Ngục', gia: 0, ta: 'Mỗi lượt xuống Ngục Sâu tốn 1 chìa. Rơi từ Thủ lĩnh.' },
  // chỉ mua ở Cửa hàng (data/cuahang.js); dung: có nút Dùng ở Cửa hàng và Kho
  thuoctc: { ten: 'Thuốc tính cách', gia: 0, dung: true, ta: 'Đổi tính cách của một thợ săn sang tính cách khác, ngẫu nhiên.' }, thuoctot: { ten: 'Thuốc tính cách cao cấp', gia: 0, dung: true, ta: 'Đổi tính cách của một thợ săn sang một tính cách tốt.' },
  sachah: { ten: 'Sách triệu hồi Anh hùng', gia: 0, dung: true, ta: 'Gọi 1 thợ săn bậc Anh hùng, 15–19 điểm.' }, sachht: { ten: 'Sách triệu hồi Huyền thoại', gia: 0, dung: true, ta: 'Gọi 1 thợ săn bậc Huyền thoại, 20–24 điểm.' },
  // truyền thừa (tt): nhanh là mỗi nhánh nghề 3 một loại, 'cothu.7' là của nhánh số 7
  thuctinh: { ten: 'Đá Thức Tỉnh', gia: 0, tt: true, nhanh: true, ta: 'Để nhận nghề 3 ở Học viện. Rơi ở Ngục Sâu từ bậc 5, và từ boss Hư Không từ thế giới 6.' }, cothu: { ten: 'Cổ Thư', gia: 100, tt: true, nhanh: true, ta: 'Để nâng nghề 3 ở Học viện. Rơi ở Ngục Sâu từ bậc 5, và từ quái từ thế giới 6.' },
  ngoctk: { ten: 'Ngọc Truyền Kỳ', gia: 0, tt: true, ta: 'Để nhận nghề 4 ở Học viện. Rơi từ Chúa Ngục từ bậc 6, boss tuần và boss thế giới.' },
  toanthu: { ten: 'Cổ Thư Toàn Năng', gia: 0, tt: true, ta: 'Bù khi thiếu Cổ Thư của nhánh bất kỳ. Rơi từ Chúa Ngục từ bậc 5.' }, biphap: { ten: 'Bí Pháp', gia: 0, tt: true, ta: 'Điểm để học Bí Pháp ở thẻ thợ săn. Nhận khi triệu hồi hoặc khi có thợ săn tự tìm đến, bậc càng cao càng nhiều.' } };   // tc: tinh chất quái, thợ săn nhặt rồi bán ở Chợ
// Tên của 'dathan.2' là "Đá Thần III"
export const tenVP = id => { const [k, b] = id.split('.'), v = VAT_PHAM[k]; return v.ten + (v.nhanh ? ' ' + DS_NHANH3[b] : v.so ? ' ' + ['I', 'II', 'III', 'IV', 'V'][b] : ''); };
export const soLoai = k => VAT_PHAM[k]?.nhanh ? DS_NHANH3.length : VAT_PHAM[k]?.so || 1;
export const ROI_DA = { thuong: [.01, .002, 1, 1], do: [.01, .002, 1, 1], xanh: [.01, .1, 1, 1], tinhanh: [.25, .03, 1, 2], thulinh: [1, .2, 3, 5] };   // [tỉ lệ đá cường hóa, tỉ lệ đá ánh sáng, số đá cường hóa ít nhất, nhiều nhất]
export const SHOP_SANG = { gia: 5000, moiNgay: 10 }, MUA_TG = 1.5;     // giây đứng mua ở Shop
