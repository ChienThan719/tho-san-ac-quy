// Số liệu trang bị. Lấy từ solieu-moi.js (TBLOAI, CH) và solieu-cu.js (QL, RC, ENS, giá trong MAIN); test/trangbi.test.js kiểm tra.
export const VU_KHI = { war: 'Kiếm', arc: 'Cung', mag: 'Trượng', kni: 'Khiên', ass: 'Thương' };
export const O_TB = { wpn: 'Vũ khí', arm: 'Áo giáp', pant: 'Quần', glv: 'Găng tay', nek: 'Dây chuyền', ring: 'Nhẫn' };   // Mũ và Đai chờ boss, Ngục Sâu
export const NHOM_TB = { wpn: ['Vũ khí', ['wpn']], giap: ['Giáp', ['arm', 'pant', 'glv']], suc: ['Trang sức', ['nek', 'ring']] };
export const nhomCua = o => Object.keys(NHOM_TB).find(k => NHOM_TB[k][1].includes(o));
export const TEN_CS = { atk: 'ATK', def: 'DEF', hp: 'HP', aspd: 'tốc đánh' };
// Loại đồ Rừng Sương theo nhóm. cs: chỉ số chính, so: giá trị bậc 0 món Thường (mỗi bậc ×3), phu: dòng phụ cố định, nl: loài cho nguyên liệu (0 sói, 1 heo), gia và ct: giá và công thức riêng nếu khác GIA_TB, CONG_THUC
export const LOAI = {
  wpn: { nhanh: { ten: 'Tốc đánh', cs: 'atk', so: 276, phu: 'aspd', nl: 0 }, cong: { ten: 'Công', cs: 'atk', so: 192, phu: 'atk', nl: 1, gia: 600, ct: [8, 8, 2] } },
  giap: { cong: { ten: 'Công', cs: 'def', so: 87, phu: 'atk', nl: 0 }, thu: { ten: 'Thủ', cs: 'def', so: 105, phu: 'def', nl: 1 } },
  suc: { cong: { ten: 'Công', cs: 'hp', so: 800, phu: 'atk', nl: 0 }, thu: { ten: 'Thủ', cs: 'hp', so: 800, phu: 'def', nl: 1 } },
};
export const PHU = [1, 5];                                             // % của dòng phụ, mọi bậc
export const HE_SO_O = { pant: .75, glv: .75 }, HE_SO_NGHE = { war: 1, kni: 1.1, mag: 1, arc: 1.1, ass: .8 }, MOI_BAC = 3;
export const GIA_TB = { wpn: 900, arm: 750, pant: 750, glv: 750, nek: 600, ring: 600 };   // vàng, bậc 0 món Thường
// Nguyên liệu: [thường 1, thường 2, hiếm] của loài trong LOAI
export const CONG_THUC = { wpn: [12, 12, 4], arm: [12, 10, 3], pant: [10, 10, 3], glv: [10, 8, 2], nek: [10, 10, 3], ring: [10, 8, 2] };
export const NL_LOAI = [['long', 'nanh', 'mat'], ['da', 'nga', 'khuyen']];
// Chất lượng: [tên, hệ số chỉ số và giá, màu, % ra]
export const CHAT = [['Rất kém', .75, '#8a9199', 10], ['Kém', .9, '#b9c0c7', 20], ['Thường', 1, '#3fae4f', 45], ['Hiếm', 1.1, '#5a9cf0', 20], ['Tuyệt phẩm', 1.25, '#c07aec', 5]];
export const MAU_KHU = '#4fae5a';                                      // đồ Rừng Sương màu xanh lá
// Tên món (tự đặt): đuôi theo ô và loại, rồi một câu mô tả
export const TEN_MON = {
  wpn: { nhanh: ['Nanh Sói', 'Gọn tay, vung nhanh hơn cả sói vồ mồi.'], cong: ['Ngà Heo', 'Gắn ngà trư nhân. Hơi thô nhưng đánh đau.'] },
  arm: { cong: ['Áo Lông Sói', 'Nhẹ và ấm, hợp với người thích ra tay trước.'], thu: ['Áo Da Heo', 'Da trư nhân ép nhiều lớp, húc không thủng.'] },
  pant: { cong: ['Quần Lông Sói', 'Chạy xuyên bụi gai cũng không vướng.'], thu: ['Quần Da Heo', 'Dày cộm. Ngồi đâu cũng êm.'] },
  glv: { cong: ['Găng Vuốt Sói', 'Đầu ngón gắn vuốt, đừng gãi đầu khi đeo.'], thu: ['Găng Da Heo', 'Đỡ một nhát búa mà tay chỉ hơi tê.'] },
  nek: { cong: ['Chuỗi Nanh Sói', 'Mỗi chiếc nanh là một đêm mất ngủ.'], thu: ['Chuỗi Ngà Heo', 'Nặng cổ, nhưng đeo vào thấy vững dạ.'] },
  ring: { cong: ['Nhẫn Mắt Sói', 'Trong tối, viên đá như đang nhìn lại bạn.'], thu: ['Nhẫn Khuyên Đồng', 'Từng nằm trên mũi trư nhân. Đã rửa kỹ.'] },
};
export const THU_TRUOC = ['war', 'kni'];                               // nghề hợp giáp và trang sức loại Thủ; ba nghề kia hợp loại Công

// --- cường hóa ---
export const CH = { max: 20, tut: 10, sang: .1 };                      // từ +tut trở lên mà trượt thì tụt 1 cấp; sang: Đá Ánh Sáng cộng thẳng tỉ lệ
export const DA_CH = [1, 1, 1, 2, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20, 23, 26, 30, 35];
export const tiLeCH = n => 1 - (n - 1) * .5 / 19, vangCH = (n, bac) => Math.round(100 * 1.25 ** (n - 1) * 3 ** bac);
export const nhanChinh = en => 1 + .08 * Math.min(10, en) + .2 * Math.max(0, en - 10);
export const nhanPhu = en => en >= 20 ? 1.8 : en >= 15 ? 1.65 : en >= 10 ? 1.5 : en >= 5 ? 1.2 : 1;
export const GIA_CH = .15;                                             // giá bán lại +15% mỗi cấp
// Vật phẩm nằm chung kho với nguyên liệu, ghi là 'cuong.0', 'sang.0'
export const VAT_PHAM = { cuong: { ten: 'Đá cường hóa', gia: 50, ta: 'Dùng để cường hóa trang bị ở Lò rèn.' }, sang: { ten: 'Đá Ánh Sáng', gia: 0, ta: 'Dùng 1 viên khi cường hóa: tỉ lệ thành công +10%.' } };
export const ROI_DA = { thuong: [.01, .002], do: [.01, .002], xanh: [.01, .1], tinhanh: [.25, .03] };   // [đá cường hóa, đá ánh sáng]; Tinh anh có nửa số lần ra 2 viên
export const SHOP_SANG = { gia: 5000, moiNgay: 10 }, MUA_TG = 1.5;     // giây đứng mua ở Shop
