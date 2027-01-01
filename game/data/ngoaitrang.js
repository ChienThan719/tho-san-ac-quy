// Ngoại trang (mota/dot-21.md mục 4 đến 6, duyệt 27/12/2026). Món thứ i: bộ i >> 2, ô i & 3 theo thứ tự O_NT; cũng là thứ tự trong art/icon-ngoaitrang1.webp (bốn bộ đầu) và icon-ngoaitrang2.webp.
// Mỗi ô cộng một chỉ số cho người mặc, mức theo bậc ở SO_NT. Là % cộng thêm: cộng hết với các % khác rồi mới nhân một lần.
export const O_NT = {
  vkdep: { ten: 'Ngoại hình vũ khí', cs: 'atk', chu: 'ATK' }, trangphuc: { ten: 'Trang phục', cs: 'hp', chu: 'HP' },
  phukien: { ten: 'Phụ kiện', cs: 'cdmg', chu: 'sát thương chí mạng' }, khiendep: { ten: 'Ngoại hình khiên', cs: 'def', chu: 'DEF' },
};
export const DS_ONT = Object.keys(O_NT), SO_NT = [.01, .02, .04, .06];
export const BAC_NT = [['Thường', '#cfc4b2'], ['Hiếm', '#6fb7f0'], ['Sử thi', '#c58cff'], ['Huyền thoại', '#ffc04a']];
// b: bậc; cong: cả thị trấn được khi gom đủ 4 món; mon: tên ngọc, áo, phụ kiện, khiên; mau: màu nhuộm vũ khí, hat: hạt bay quanh vũ khí (ui/nguoi.js)
export const BO_NT = [
  { ten: 'Lính Gác', b: 0, cong: { def: .01 }, chu: 'DEF +1%', mon: ['Ngọc Thép', 'Giáp Lính Gác', 'Mũ Lính Gác', 'Khiên Lính Gác'], mau: '#cfd8e2', hat: 'sao' },
  { ten: 'Thợ Rừng', b: 0, cong: { hp: .01 }, chu: 'HP +1%', mon: ['Ngọc Lá Non', 'Áo Thợ Rừng', 'Mũ Trùm Thợ Rừng', 'Khiên Gỗ Rêu'], mau: '#6cc04e', hat: 'la' },
  { ten: 'Du Mục', b: 0, cong: { atk: .01 }, chu: 'ATK +1%', mon: ['Ngọc Gió Cát', 'Áo Du Mục', 'Khăn Du Mục', 'Khiên Da Du Mục'], mau: '#e0b062', hat: 'cat' },
  { ten: 'Băng Giá', b: 1, cong: { def: .02 }, chu: 'DEF +2%', mon: ['Ngọc Bông Tuyết', 'Áo Choàng Băng Giá', 'Vương Miện Băng Giá', 'Khiên Băng'], mau: '#8fdcff', hat: 'tuyet' },
  { ten: 'Hoa Anh Đào', b: 1, cong: { hp: .02 }, chu: 'HP +2%', mon: ['Ngọc Cánh Hoa', 'Áo Hoa Anh Đào', 'Cành Hoa Anh Đào', 'Khiên Hoa Anh Đào'], mau: '#ff9fc4', hat: 'hoa' },
  { ten: 'Dạ Dơi', b: 2, cong: { cdmg: .04 }, chu: 'sát thương chí mạng +4%', mon: ['Ngọc Trăng Khuyết', 'Áo Choàng Dạ Dơi', 'Cánh Dạ Dơi', 'Khiên Dạ Dơi'], mau: '#7a68d8', hat: 'toi' },
  { ten: 'Thiên Sứ', b: 2, cong: { atk: .03 }, chu: 'ATK +3%', mon: ['Ngọc Ánh Sáng', 'Áo Thiên Sứ', 'Cánh Thiên Sứ', 'Khiên Thiên Sứ'], mau: '#ffe48a', hat: 'sang' },
  { ten: 'Rồng Lửa', b: 3, cong: { atk: .05, hp: .05, def: .05 }, chu: 'ATK, HP, DEF +5%', mon: ['Ngọc Hỏa Long', 'Giáp Rồng Lửa', 'Sừng Rồng Lửa', 'Khiên Đầu Rồng'], mau: '#ff5a2a', hat: 'lua' },
];
export const SO_MON = BO_NT.length * 4, boCuaMon = i => i >> 2, oCuaMon = i => DS_ONT[i & 3], bacMon = i => BO_NT[i >> 2].b, tenNT = i => BO_NT[i >> 2].mon[i & 3];
// Vải Lụa và đá quý theo bậc: ra phân rã được, doi đổi một món, mua mua thẳng ở quầy; quay: số món bày mỗi ngày và tỉ lệ bậc của từng chỗ
export const GIA_NT = { ra: [1, 3, 10, 40], doi: [5, 15, 50, 200], mua: [40, 120, 400, 1500] }, QUAY_NT = { so: 4, tiLe: [.4, .35, .2, .05] };
// Linh báo đủ bộ: nhóm 4 trong thietke/loi-ruong.txt
export const LOI_BO = ['Hội trưởng ơi! Chúng ta đã đủ một bộ rồi ạ!', 'Bộ trang phục đã hoàn chỉnh! Cả hội mạnh hơn rồi!', 'Tuyệt quá! Sức mạnh của thị trấn lại tăng thêm!', 'Em đã kiểm tra, không thiếu món nào nữa ạ!', 'Cả thị trấn sẽ được hưởng lợi từ bộ trang phục này!', 'Một cột mốc đáng mừng! Mọi người mạnh lên rồi!'];
