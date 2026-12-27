// Công trình trong thị trấn. Số liệu khớp solieu-moi.js (test/logic.test.js kiểm tra việc này).
// x, y = chân công trình trên bản đồ. nhom: nơi hiện trong tab Xây dựng.
// coCap: có nâng cấp hay không. moO: cấp Tòa thị chính cần để mở.

export const BAN_DO = { w: 2800, h: 1680 };
export const GIENG = { x: 1400, y: 840 };

export const NHOM_CT = [
  ['chinh', 'Trung tâm'],
  ['dichvu', 'Dịch vụ cho thợ săn'],
  ['trangbi', 'Trang bị và học tập'],
  ['moi', 'Mở bằng Tòa thị chính'],
];

export const CONG_TRINH = {
  hall: { ten: 'Tòa thị chính', x: 1400, y: 665, nhom: 'chinh', coCap: true, capMax: 7,
    ta: 'Trái tim của thị trấn. Mọi công trình khác không được vượt cấp Tòa thị chính. Lên cấp sẽ mở thêm công trình mới.' },
  tree: { ten: 'Cây Thế Giới', x: 1400, y: 375, nhom: 'chinh', coCap: false,
    ta: 'Cây cổ thụ che chở thị trấn. Dùng Danh vọng để nuôi các nhánh Kinh tế, Chiến đấu và Sinh hoạt.' },
  board: { ten: 'Bảng tin làng', x: 1545, y: 1290, nhom: 'chinh', coCap: false,
    ta: 'Dân làng dán yêu cầu ở đây. Giúp họ để nhận quà.' },

  food: { ten: 'Quán ăn', x: 735, y: 715, nhom: 'dichvu', coCap: true, capMax: 5,
    ta: 'Bán đồ ăn. Thợ săn đói sẽ tự tới đây để hồi No đủ.' },
  tavern: { ten: 'Quán rượu', x: 2060, y: 715, nhom: 'dichvu', coCap: true, capMax: 5,
    ta: 'Bán đồ uống. Thợ săn buồn chán sẽ tự tới đây để hồi Tâm trạng.' },
  inn: { ten: 'Nhà trọ', x: 885, y: 975, nhom: 'dichvu', coCap: true, capMax: 5,
    ta: 'Chỗ ngủ ấm áp. Thợ săn mệt sẽ tự tới đây để hồi Thể lực.' },
  temple: { ten: 'Điện thờ', x: 1055, y: 560, nhom: 'dichvu', coCap: true, capMax: 5,
    ta: 'Nơi chữa thương. Thợ săn yếu máu sẽ tự tới đây để hồi HP.' },
  altar: { ten: 'Thánh đàn', x: 1255, y: 1290, nhom: 'dichvu', coCap: true, capMax: 5,
    ta: 'Gọi thợ săn đã gục trở lại. Cấp càng cao, hồi sinh càng nhanh và còn nhiều HP hơn.' },
  shop: { ten: 'Tiệm thuốc', x: 1715, y: 815, nhom: 'dichvu', coCap: true, capMax: 5,
    ta: 'Bán thuốc hồi máu, tốc độ, sức mạnh, phòng ngự và may mắn. Mỗi thợ săn mang tối đa 5 chai mỗi loại.' },

  eq: { ten: 'Shop trang bị', x: 1085, y: 815, nhom: 'trangbi', coCap: false,
    ta: 'Thợ săn dùng vàng riêng để mua trang bị bạn bày bán. Quầy Cửa hàng và Rương đổi đá quý lấy đồ hiếm.' },
  smith: { ten: 'Lò rèn', x: 1915, y: 975, nhom: 'trangbi', coCap: false,
    ta: 'Chế tạo và cường hóa trang bị.' },
  market: { ten: 'Chợ', x: 2320, y: 850, nhom: 'trangbi', coCap: false,
    ta: 'Mua bán nguyên liệu thợ săn mang về.' },
  aca: { ten: 'Học viện', x: 1750, y: 560, nhom: 'trangbi', coCap: true,
    ta: 'Dạy kỹ năng, mở và nâng nghề cho thợ săn.' },
  train: { ten: 'Khu tập luyện', x: 468, y: 832, nhom: 'trangbi', coCap: false,
    ta: 'Bãi tập với bia bắn và bù nhìn phép biết đánh trả.' },

  bank: { ten: 'Ngân hàng', x: 1130, y: 1125, nhom: 'moi', coCap: true, capMax: 3, moO: 1,
    ta: 'Giữ của cho cả thị trấn. Giúp thợ săn kiếm được nhiều vàng và đá cường hóa hơn.' },
  library: { ten: 'Thư viện tri thức', x: 1670, y: 1125, nhom: 'moi', coCap: true, capMax: 3, moO: 2,
    ta: 'Kho sách cũ cứu được từ thời trước. Giúp thợ săn học nhanh hơn.' },
  spring: { ten: 'Suối nước sinh mệnh', x: 640, y: 985, nhom: 'moi', coCap: true, capMax: 3, moO: 3,
    ta: 'Dòng nước phát sáng dưới lòng đất. Giúp thợ săn khỏe và dẻo dai hơn.' },
  stele: { ten: 'Bia đá dũng cảm', x: 2160, y: 985, nhom: 'moi', coCap: true, capMax: 3, moO: 4,
    ta: 'Khắc tên những người đã ngã xuống. Giúp thợ săn nhanh và mạnh hơn.' },
};

// Bốn công trình mới: mỗi cấp mở 1 chỉ số. Giá trị ở lv n = lv1 + moiLv × (n − 1).
export const CHI_SO_4CT = {
  bank: [
    { ten: 'Vàng thợ săn nhận', lv1: 0.0515, moiLv: 0.0015, maxLv: 200 },
    { ten: 'Tỉ lệ nhận thêm Đá cường hóa', lv1: 0.0515, moiLv: 0.0015, maxLv: 200 },
    { ten: 'Tỉ lệ nhận thêm Tinh thể cường hóa', lv1: 0.0515, moiLv: 0.0015, maxLv: 200 }],
  spring: [
    { ten: 'No đủ, Thể lực, Tâm trạng tối đa', lv1: 0.0515, moiLv: 0.0015, maxLv: 200 },
    { ten: 'HP', lv1: 0.0515, moiLv: 0.0015, maxLv: 200 },
    { ten: 'DEF', lv1: 0.0515, moiLv: 0.0015, maxLv: 200 }],
  library: [
    { ten: 'EXP thợ săn nhận', lv1: 0.10, moiLv: 0.005, maxLv: 200 },
    { ten: 'Ấn Ký nhận', lv1: 0.0515, moiLv: 0.0015, maxLv: 200 },
    { ten: 'Cổ Thư nhận', lv1: 0.0515, moiLv: 0.0015, maxLv: 200 }],
  stele: [
    { ten: 'Tốc chạy', lv1: 0.0515, moiLv: 0.0015, maxLv: 300 },
    { ten: 'ATK', lv1: 0.0515, moiLv: 0.0015, maxLv: 300 },
    { ten: 'Sát thương chí mạng', lv1: 0.0515, moiLv: 0.0015, maxLv: 300 }],
};
// Khóa của từng chỉ số trong CONG_TRAN.p (logic/nangct.js); nc là cả No đủ, Tâm trạng, Thể lực
export const KHOA_CS = { bank: ['gold', 'cuong', 'tthe'], spring: ['nc', 'hp', 'def'], library: ['exp', 'ak', 'sach'], stele: ['spd', 'atk', 'cdmg'] };
export const GIA_CS = { goc: 1000, tang: 1.03 };   // giá lên cấp n: goc × tang^(n − 1) vàng
// Chỉ số thứ 2 và thứ 3 mở khi Tòa thị chính đạt cấp này.
export const MO_CHI_SO = [null, 6, 7];

// Giá nâng Tòa thị chính, cấp 1 → 7. loai 'boss' là Tinh chất boss, không có bậc.
export const GIA_TTC = {
  vang: [2000, 10000, 50000, 250000, 1250000, 6250000, 31250000],
  nguyenLieu: [
    { loai: 'thường', bac: 1, sl: 100 }, { loai: 'thường', bac: 2, sl: 100 }, { loai: 'thường', bac: 3, sl: 100 },
    { loai: 'thường', bac: 4, sl: 100 }, { loai: 'thường', bac: 5, sl: 100 }, { loai: 'hiếm', bac: 5, sl: 50 },
    { loai: 'boss', bac: 0, sl: 10 }],
};

// Giá nâng công trình khác, cấp 1 → 5: nửa giá vàng Tòa thị chính và 50 nguyên liệu cùng bậc.
export const GIA_CT = { vang: [1000, 5000, 25000, 125000, 625000], nguyenLieu: [1, 2, 3, 4, 5].map(bac => ({ loai: 'thường', bac, sl: 50 })) };

// Hàng bán theo bậc 0 → 5 (bậc n cần công trình cấp n).
export const GIA_DICH_VU = [90, 270, 810, 2430, 7290, 21870];
export const DICH_VU = {
  food: { hoi: 'No đủ', luong: [140, 448, 1433, 4587, 14680, 46976] },
  tavern: { hoi: 'Tâm trạng', luong: [140, 448, 1433, 4587, 14680, 46976] },
  inn: { hoi: 'Thể lực', luong: [140, 448, 1433, 4587, 14680, 46976] },
  temple: { hoi: 'HP', luong: [9216, 23040, 57600, 144000, 360000, 9000000] },
};
export const DICH_VU_TG = 10; // giây
export const THANH_DAN = { hp: [0.20, 0.22, 0.24, 0.26, 0.28, 0.30], tg: [30, 27, 24, 21, 18, 15] };
