// Số liệu thợ săn. Lấy từ solieu-cu.js; số mới ở khối TS trong solieu-moi.js (test/thosan.test.js kiểm tra).

export const NGHE = {
  war: { ten: 'Chiến binh', b: { hp: .1, def: .1 }, khung: 6 },
  arc: { ten: 'Cung thủ', b: { aspd: .2 }, khung: 13 },
  mag: { ten: 'Pháp sư', b: { atk: .1 }, khung: 7 },
  kni: { ten: 'Hiệp sĩ', b: { def: .2 }, khung: 6 },
  ass: { ten: 'Sát thủ', b: { crit: 5 }, khung: 8 },
};
// Bậc theo tổng điểm: [điểm từ, tên, màu]
export const BAC = [[0, 'Bình thường', '#a3aab1'], [5, 'Hiếm', '#5cc96a'], [10, 'Siêu việt', '#5da2f5'], [15, 'Anh hùng', '#c08af0'], [20, 'Huyền thoại', '#f0a04b'], [25, 'Tối thượng', '#f0696c']];
// Tính cách: [tên, tốt, tác dụng, mô tả]
export const TINH_CACH = [
  ['Mạnh mẽ', 1, { atk: .1 }, 'ATK +10%'], ['Chạy nhanh', 1, { spd: .1 }, 'Tốc chạy +10%'], ['Nhanh nhẹn', 1, { aspd: .1 }, 'Tốc đánh +10%'],
  ['Thông thái', 1, { eva: 3 }, 'Né tránh +3%'], ['Nhạy bén', 1, { crit: 3 }, 'CRIT +3%'], ['Nhà lãnh đạo', 1, {}, 'Cả đội +5% sát thương và chịu đòn ở Ngục'],
  ['Năng động', 1, { staD: -.2 }, 'Thể lực tiêu hao −20%'], ['Gầy còm', 1, { satD: -.2 }, 'No đủ tiêu hao −20%'], ['Lạc quan', 1, { moodD: -.2 }, 'Tâm trạng tiêu hao −20%'],
  ['Anh dũng', 1, { atk: .07, aspd: .07, spd: .07 }, 'ATK, tốc đánh, tốc chạy +7%'], ['Giàu có', 1, { gold: .2 }, 'Vàng từ quái +20%'], ['Anh hùng thép', 1, { taken: -.1 }, 'Sát thương nhận −10%'],
  ['Yếu ớt', 0, { atk: -.1 }, 'ATK −10%'], ['Chậm chạp', 0, { spd: -.1 }, 'Tốc chạy −10%'], ['Kém nhạy bén', 0, { aspd: -.1 }, 'Tốc đánh −10%'],
  ['Lề mề', 0, { eva: -3 }, 'Né tránh −3%'], ['Ngốc nghếch', 0, { crit: -3 }, 'CRIT −3%'], ['Gánh nặng', 0, {}, 'Cả đội −5% sát thương và chịu đòn ở Ngục'],
  ['Mắt thâm', 0, { staD: .2 }, 'Thể lực tiêu hao +20%'], ['Thừa cân', 0, { satD: .2 }, 'No đủ tiêu hao +20%'], ['Bi quan', 0, { moodD: .2 }, 'Tâm trạng tiêu hao +20%'],
];
export const TEN = ['An', 'Bình', 'Châu', 'Dũng', 'Giang', 'Hà', 'Khoa', 'Lam', 'Minh', 'Ngân', 'Phong', 'Quân', 'Sơn', 'Tâm', 'Uyên', 'Vy', 'Yến', 'Khải', 'Linh', 'Tú', 'Hải', 'Nhi', 'Đạt', 'Thảo', 'Kiên', 'Mai', 'Trung', 'Hưng', 'Ly', 'Nam', 'Oanh', 'Phúc', 'Quế', 'Thắng', 'Vũ', 'Xuân'];
export const DA = ['light', 'light', 'amber', 'olive', 'taupe', 'bronze', 'brown'];
export const TOC = ['black', 'dark_brown', 'chestnut', 'light_brown', 'blonde', 'platinum', 'red', 'ginger', 'gray', 'navy'];

export const GOC = { hp: 5000, sat: 100, mood: 100, sta: 100, atk: 150, def: 150 };
// Nhu cầu theo thứ tự ưu tiên. viec: chữ hiện khi đang được phục vụ.
export const NHU_CAU = {
  hp: { ten: 'HP', o: 'temple', mau: '#5fd06b', goi: 'Chữa thương', viec: 'Đang chữa thương', du: 'đang khỏe mạnh' },
  sat: { ten: 'No đủ', o: 'food', mau: '#f0a04b', goi: 'Đi ăn', viec: 'Đang ăn', du: 'đang no' },
  mood: { ten: 'Tâm trạng', o: 'tavern', mau: '#e58ac0', goi: 'Đi uống', viec: 'Đang uống', du: 'đang vui' },
  sta: { ten: 'Thể lực', o: 'inn', mau: '#6ea8f5', goi: 'Đi nghỉ', viec: 'Đang nghỉ', du: 'còn khỏe lắm' },
};
export const NC = Object.keys(NHU_CAU);
export const NGUONG = .35;                        // dưới mức này thì tự đi
export const TOC_DI = 60, DI_THI_TRAN = 1.55;     // đơn vị bản đồ mỗi giây; trong thị trấn đi nhanh hơn
export const HAO_THE_LUC = .5, HET_THE_LUC = .75; // mỗi giây đi bộ; tốc độ còn lại khi hết thể lực
export const VANG_DAU = 100;
// điểm chỉ số: [xác suất, ít nhất, nhiều nhất]; mỗi chỉ số tối đa 3 điểm
export const DIEM = [[.5, 0, 6], [.3, 7, 12], [.15, 13, 18], [.05, 19, 24]];

export const TRIEU_HOI = { 1: 10, 10: 90 };       // số người: giá đá quý
export const TU_DEN = 600, PHONG_CHO = 50;        // giây; số chỗ
export const SUC_CHUA = { dau: 4, moiCap: 2 };    // người trong thị trấn = dau + moiCap × cấp Tòa thị chính

// Chỉ trong Đợt 2: đấu với bù nhìn phép và dịch vụ miễn phí. Bỏ khi có Rừng Sương.
export const BU_NHIN = { nhip: 2.5, mood: 1, hp: .01, sat: 1 };
export const MIEN_PHI = true;

// Lời tạm, sẽ thay bằng lời của ChatGPT.
export const LOI = {
  hp: ['Đau quá, phải băng lại đã.', 'Vết thương này cần chữa.'], sat: ['Đói meo rồi!', 'Phải kiếm gì ăn thôi.'],
  mood: ['Chán quá, đi uống một ly.', 'Cần chút tiếng cười.'], sta: ['Buồn ngủ díu cả mắt.', 'Chân mỏi nhừ rồi.'],
  train: ['Tập thêm một lúc nữa.', 'Bù nhìn, đỡ này!'], den: ['Chào cả nhà!', 'Thị trấn đây rồi.'], cho: ['Tôi về phòng chờ nhé.'],
};
