// Số liệu thợ săn. Lấy từ solieu-cu.js; số mới ở khối TS trong solieu-moi.js (test/thosan.test.js kiểm tra).

export const NGHE = {
  war: { ten: 'Chiến binh', b: { hp: .1, def: .1 }, tam: 25, khung: 6 },
  arc: { ten: 'Cung thủ', b: { aspd: .2 }, tam: 120, khung: 13 },
  mag: { ten: 'Pháp sư', b: { atk: .1 }, tam: 95, khung: 7 },
  kni: { ten: 'Hiệp sĩ', b: { def: .2 }, tam: 25, khung: 6 },
  ass: { ten: 'Sát thủ', b: { crit: 5 }, tam: 25, khung: 8 },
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
// Ô trang bị (SLOTS trong solieu-cu.js) và 3 kỹ năng mỗi nghề (SK trong solieu-moi.js). Mới hiện ra để xem; dùng được từ các đợt sau.
export const O_DO = { wpn: 'Vũ khí', helm: 'Mũ', arm: 'Giáp', pant: 'Quần', glv: 'Găng tay', nek: 'Dây chuyền', ring: 'Nhẫn', belt: 'Đai' };
// Ô phụ hai bên thẻ, để trống tới khi có thú cưng và trang phục.
export const O_PHU = { pet1: 'Thú cưng', pet2: 'Thú cưng', vkdep: 'Ngoại hình vũ khí', trangphuc: 'Trang phục', phukien: 'Phụ kiện', khiendep: 'Ngoại hình khiên' };
// Mỗi kỹ năng: [tên, loại, cấp tối đa, mô tả]; {a|b} là số ở cấp 1 và cấp tối đa, logic/kynang.js tính ra số của cấp đang có
export const KY_NANG = {
  war: [['Cuồng nộ', 'chủ động', 10, 'Hồi {15|10,9} giây. Tốc đánh ×{2,38|4} trong {10|15} giây, sát thương đòn thường +{10|100}%.'], ['Thét xông trận', 'chủ động', 5, 'Hồi {16|11,7} giây. Trong 7 giây, mỗi đòn có {18|30}% tỉ lệ làm choáng 3 giây.'], ['Khát Máu', 'bị động', 10, 'Đòn thường hồi HP bằng {2|6}% sát thương. Khi HP dưới 50%, ATK +{10|30}%.']],
  arc: [['Bắn liên thanh', 'chủ động', 10, 'Hồi {6|4,5} giây. Bắn {4|13} phát, mỗi phát {143|134}% ATK.'], ['Tránh né', 'chủ động', 5, 'Hồi {16|12,1} giây. Né tránh +{20|32}% trong 7 giây.'], ['Thiện Xạ', 'bị động', 10, 'Đòn thường có {10|25}% bắn thêm 1 mũi tên 100% ATK. Tầm đánh +{10|30}.']],
  mag: [['Lôi tiễn', 'chủ động', 10, 'Hồi {6|5,4} giây. Đánh diện rộng {1|5} lần, mỗi lần {300|240}% ATK.'], ['Giáp băng', 'chủ động', 5, 'Hồi {16|14,4} giây. Trong 7 giây, kẻ đánh trúng bị giảm tốc đánh {30|50}% trong 5 giây.'], ['Ma Lực', 'bị động', 10, 'Sát thương kỹ năng +{10|40}%. Quái đang bị giảm tốc đánh nhận thêm {10|20}% sát thương.']],
  kni: [['Ánh sáng thần', 'chủ động', 10, 'Hồi {8|5,7} giây. Đánh diện rộng {430|1.600}% ATK.'], ['Lá chắn', 'chủ động', 5, 'Hồi {16|11,4} giây. DEF +{36|60}% trong 7 giây.'], ['Kiên Thủ', 'bị động', 10, 'HP +{10|30}%. {10|20}% cơ hội chặn một nửa sát thương của một đòn.']],
  ass: [['Chém vòng cung', 'chủ động', 10, 'Hồi 6 giây. Đánh diện rộng {300|1.200}% DPS.'], ['Tập trung', 'chủ động', 5, 'Hồi {16|10,8} giây. CRIT +{12|20}% trong 7 giây.'], ['Sát Ý', 'bị động', 10, 'Sát thương chí mạng +{20|60}%. Mỗi lần chí mạng, tốc đánh +{3|6}% trong 3 giây, cộng dồn 3 lần.']],
};
// 15 hướng nghề 2: [kỹ năng, loại, cấp tối đa, mô tả, tên hướng], cùng thứ tự với SK2 trong data/kynang.js
export const NGHE2 = {
  war: [['Song Thủ Kiếm', 'nội tại', 30, 'Mỗi đòn thường có thêm 1 đòn tay trái gây {30,7|80}% sát thương của đòn gốc.', 'Song Kiếm Khách'], ['Vòng Tử Khí', 'chủ động', 30, 'Hồi {15|11,7} giây. Gây {950|2.400}% DPS lên 1 mục tiêu, bỏ qua né tránh, hồi HP bằng {62|120}% sát thương gây ra.', 'Huyết Ma'], ['Búa Nghiền Đất', 'nội tại', 30, 'Đòn thường có {15,5|30}% tỉ lệ gây {42|100}% DPS cả vùng, bỏ qua DEF.', 'Cuồng Chiến Sĩ']],
  arc: [['Vạn Tiễn', 'chủ động', 30, 'Hồi {20|15} giây. Bắn 5 đợt, mỗi đợt {176|350}% DPS cả vùng.', 'Ưng Nhãn'], ['Xuyên Tâm Tiễn', 'chủ động', 30, 'Hồi {15|10,9} giây. Gây {1.055|2.650}% DPS lên 1 mục tiêu, bỏ qua né tránh, choáng 2,5 giây.', 'Thần Xạ'], ['Gọi Chu Tước', 'nội tại', 30, 'Đòn thường có 35% tỉ lệ gọi chim lửa gây {200|500}% DPS; quái trúng nhận thêm {3,4|15}% sát thương trong 3 giây. Hai lần gọi cách nhau 2 giây.', 'Linh Cung Sư']],
  mag: [['Băng Phong Bão', 'chủ động', 30, 'Hồi {20|15} giây. Đánh 3 đợt, mỗi đợt {247|450}% DPS cả vùng, quái trúng giảm 50% tốc đánh trong 3 giây.', 'Đạo Trưởng'], ['Thạch Nguyền', 'chủ động', 30, 'Hồi {15|10,9} giây. Gây {950|2.400}% DPS lên 1 mục tiêu, bỏ qua né tránh, hóa đá {2,08|4,4} giây.', 'Tà Thuật Sư'], ['Hỏa Vũ Thiên Thạch', 'chủ động', 30, 'Hồi {20|15} giây. Gây {1.017|1.800}% DPS cả vùng.', 'Viêm Đế']],
  kni: [['Thánh Ân', 'chủ động', 30, 'Hồi {20|15} giây. Miễn nhiễm sát thương {3,1|6} giây, mỗi giây hồi {6,2|12}% HP. Dùng khi HP dưới 50%.', 'Thánh Kỵ Sĩ'], ['Ngân Nhận', 'nội tại', 30, 'ATK +{9,7|30}%. Ánh sáng thần đánh thêm 1 đòn gây {25,2|60}% sát thương của đòn gốc.', 'Ngân Giáp Vệ'], ['Hắc Nhận', 'nội tại', 30, 'Đòn thường lan {9,7|30}% ATK ra quái quanh mục tiêu; quái trúng nhận thêm {3,3|12}% sát thương trong 4 giây.', 'Hắc Hiệp Sĩ']],
  ass: [['Chiến Mã Xung Phong', 'nội tại', 30, 'Giảm {8,4|20}% sát thương phải nhận. Chém vòng cung đánh thêm 1 đòn gây {25,2|60}% sát thương của đòn gốc.', 'Thiết Kỵ'], ['Ảnh Tập', 'chủ động', 30, 'Hồi {15|10,9} giây. Gây {1.050|2.500}% DPS lên 1 mục tiêu, bỏ qua né tránh, choáng 2,5 giây.', 'Ảnh Thương Khách'], ['Toàn Phong Thương', 'nội tại', 30, 'Đòn thường có 25% tỉ lệ xoay thương 2 giây, mỗi 0,4 giây gây {22|80}% DPS cả vùng, bỏ qua DEF. Hai lần xoay cách nhau 2 giây.', 'Thương Thánh']],
};
// 15 nhánh nghề 3, cùng cách ghi với NGHE2 và cùng thứ tự với SK3; tên nhánh khớp NHANH3 trong data/nguc.js
export const NGHE3 = {
  war: [['Hiệu Lệnh Xung Trận', 'chủ động', 30, 'Hồi {20|15} giây. Bản thân và đồng đội ở gần +{13,4|25}% ATK trong 10 giây, không cộng dồn.', 'Chiến Tướng'], ['Kiếm Khí Phi Không', 'nội tại', 30, 'Đòn thường thành đánh xa, có {15,2|50}% tỉ lệ bỏ qua DEF và né tránh.', 'Kiếm Khí Sư'], ['Lốc Xoáy Thép', 'chủ động', 30, 'Hồi {20|15} giây. Trong 3 giây, cứ 0,25 giây gây {134|250}% DPS lên quái xung quanh, bỏ qua DEF, và nhận ít hơn 40% sát thương.', 'Cuồng Phong']],
  arc: [['Khúc Ca An Bình', 'nội tại', 30, 'Mỗi 5 giây khi đi đánh, bản thân và đồng đội ở gần hồi {1,65|6}% HP, No đủ và Tâm trạng, không cộng dồn.', 'Du Ca'], ['Bình Độc Khói Mù', 'chủ động', 30, 'Hồi {20|15} giây. Trong 7 giây, cứ 0,5 giây gây {84|200}% DPS cả vùng, bỏ qua né tránh và DEF. Quái trúng giảm {10,5|25}% né tránh và ATK, không cộng dồn.', 'Độc Xạ'], ['Huyền Tiễn', 'nội tại', 30, 'ATK +{15,2|50}%. Đòn thường và Bắn liên thanh có {15,2|50}% tỉ lệ bỏ qua né tránh và DEF.', 'Huyền Xạ']],
  mag: [['Linh Thú Song Hành', 'nội tại', 30, 'Linh thú lặp lại Lôi tiễn và kỹ năng nghề 2 của chủ, gây {36,5|80}% sát thương gốc.', 'Triệu Linh Sư'], ['Hóa Thân Dạ Quỷ', 'nội tại', 30, 'Đánh gần. Giáp băng kéo dài gấp đôi. Quái xung quanh giảm {13,4|25}% ATK.', 'Ma Hóa Sư'], ['Mộng Yểm Kinh Hồn', 'chủ động', 30, 'Hồi {20|15} giây. Gây {315|750}% ATK lên quái quanh mục tiêu, quái trúng hoảng loạn bỏ chạy {1,1|4} giây.', 'Mộng Yểm Sư']],
  kni: [['Kết Giới Hộ Thân', 'chủ động', 30, 'Hồi {20|15} giây. Trong 10 giây, bản thân và đồng đội ở gần nhận ít hơn {13,4|25}% sát thương, không cộng dồn. Dùng khi có người dưới 80% HP.', 'Hộ Vệ'], ['Thiên Thủ Phán Xét', 'nội tại', 30, 'Mỗi 2 giây đánh quái xung quanh bằng 250% DPS, có {12,3|50}% tỉ lệ bỏ qua DEF và né tránh.', 'Thần Phạt'], ['Phán Quyết Bóng Tối', 'chủ động', 30, 'Hồi {30|22,5} giây. Trong 10 giây: ATK +{42|100}%, nhận ít hơn 25% sát thương, mỗi giây có {20,5|35}% tỉ lệ đánh thêm 400% ATK bỏ qua DEF và né tránh.', 'Hành Hình']],
  ass: [['Xuyên Tâm Thương', 'chủ động', 30, 'Hồi {15|10,9} giây. Gây {940|2.100}% DPS cả vùng; mỗi quái trúng giúp nhận ít hơn {4,2|10}% sát thương trong 10 giây, tính tối đa 3 con.', 'Phá Trận Thương'], ['Ám Hồn Thương', 'chủ động', 30, 'Hồi {15|10,9} giây. Gây {970|3.000}% DPS lên 1 mục tiêu, bỏ qua né tránh, quái hoảng loạn bỏ chạy {1,1|4} giây.', 'Vong Linh Thương'], ['Long Viêm', 'chủ động', 30, 'Hồi {20|15} giây. Phun lửa 2 giây, cứ 0,4 giây gây {207|700}% DPS cả vùng.', 'Long Kỵ']],
};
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
export const VANG_DAU = 100, CAP_MAX = 100;
// điểm chỉ số: [xác suất, ít nhất, nhiều nhất]; mỗi chỉ số tối đa 3 điểm
export const DIEM = [[.5, 0, 6], [.3, 7, 12], [.15, 13, 18], [.05, 19, 24]];
// 10 chỉ số theo thứ tự trong h.diem: [tên, mỗi điểm cộng bao nhiêu %]
export const O_DIEM = [['HP', 10], ['No đủ', 10], ['Tâm trạng', 10], ['Thể lực', 10], ['ATK', 10], ['DEF', 10], ['CRIT', 1], ['ST CRIT', 5], ['Tốc đánh', 10], ['Né tránh', 1]];
// Tinh thể cộng điểm, như game cũ: cộng tối đa tới 'max' mỗi chỉ số; người có từ 'tu' điểm rời đi thì nhận 1 viên.
export const TINH_THE = { max: 4, tu: 20 };

export const TRIEU_HOI = { 1: 10, 10: 90 };       // số người: giá đá quý
export const TU_DEN = 600, PHONG_CHO = 50;        // giây; số chỗ
export const SUC_CHUA = { dau: 4, moiCap: 2 };    // người trong thị trấn = dau + moiCap × cấp Tòa thị chính

// Lời bong bóng, soạn bằng ChatGPT (thietke/loi-bong-bong.txt). Bỏ câu Ít ra nó không đánh trả vì bù nhìn đang đánh trả.
export const LOI = {
  // Học viện, lúc tung chiêu và lúc nhận nghề 2: thietke/loi-hoc-vien.txt
  nghe3Moi: ['Ha! Ta đã nhận truyền thừa rồi!', 'Từ nay ta không còn như trước!', 'Cuối cùng cũng đến ngày này!', 'Nghề ba, nghe đã thấy oai!', 'Ta biết công sức sẽ được đền đáp!', 'Sức mạnh này thật đáng tự hào!', 'Giờ thì ngục sâu cũng phải dè chừng!', 'Đừng gọi ta là lính mới nữa nhé!', 'Ta đã bước sang một tầm mới!', 'Trở về phải khoe cả thị trấn mới được!'],
  ngheMoi: ['Cuối cùng ta cũng được công nhận!', 'Từ nay gọi ta là cao thủ!', 'Danh hiệu này ta xứng đáng nhận!', 'Cha mẹ mà thấy chắc tự hào!', 'Nghề mới, đời mới, ta mới!', 'Đừng nhìn ta như người thường nữa!', 'Ha! Ta đã lên một tầm mới!', 'Công sức bao năm không uổng!', 'Từ nay ta sẽ làm nên chuyện!', 'Đến lúc cho thiên hạ thấy tài rồi!'],
  hocDi: ['Đến lúc học thêm trò mới!', 'Ta không muốn mãi đứng yên đâu.', 'Học thêm chút, sống lâu thêm chút!', 'Mong thầy đừng giao bài tập.', 'Đầu óc cũng cần luyện tập chứ!', 'Hy vọng lần này học nhanh hiểu!', 'Ta đến học, không đến ngủ đâu!', 'Kỹ năng mới, vận may mới!', 'Học xong phải thử ngay mới được.', 'Đường đến tri thức sao xa thế!'],
  hocXong: ['Ha! Ta tiến bộ rồi!', 'Kỹ năng này dùng được đấy!', 'Công sức học hành không uổng!', 'Lần sau còn mạnh hơn nữa!', 'Cuối cùng cũng hiểu cách dùng!', 'Giờ thì quái khóc thét nhé!', 'Thầy dạy tốt, ta học giỏi!', 'Một bước gần đến cao thủ!', 'Tuyệt! Lại thêm một món nghề!', 'Ta thấy mình sáng suốt hẳn!'],
  chieu: ['Ăn trọn chiêu này đi!', 'Đỡ thử xem nào!', 'Đến lượt ta phản công!', 'Nếm thử sức mạnh của ta!', 'Đừng hòng chạy thoát!', 'Cút khỏi đường ta!', 'Ta ra tay đây!', 'Chịu đòn đi, đồ lì lợm!', 'Kết thúc ở đây thôi!', 'Xem ai mới là kẻ mạnh!'],
  chieuThu: ['Khoan đã, ta chưa chết!', 'Che chắn mau, nguy rồi!', 'Lần này đừng hòng hạ ta!', 'Giữ mạng trước đã!', 'Ta vẫn còn muốn sống!', 'Đỡ lấy! Đừng để ta gục!', 'Suýt nữa thì đi đời rồi!', 'Bình tĩnh, dựng phòng tuyến!', 'Chưa đến lượt ta nằm đâu!', 'May mà ta còn chiêu này!'],
  hp: ['Ái da, đau quá đi mất!', 'Phải đi băng bó thôi.', 'Vết thương này hơi sâu...', 'Máu chảy rồi, chữa thôi!', 'Cần thuốc trước khi gục mất.', 'Đánh nhau đến rách cả áo!', 'Cho tôi xin ít thuốc nào.', 'Thế này thì săn sao nổi.', 'Đi chữa cái thân tàn này thôi.', 'Đau thế này chịu hết nổi rồi!'],
  sat: ['Bụng réo còn to hơn quái!', 'Đói lả rồi, đi ăn thôi.', 'Kiếm gì bỏ bụng đã.', 'Có món gì nóng không?', 'Cho tôi miếng bánh nào!', 'Đánh quái chẳng no được đâu.', 'Ăn xong mới có sức!', 'Ngửi thấy mùi súp rồi!', 'Đói thế này sao vung kiếm?', 'Thịt nguội cũng được!'],
  mood: ['Chán quá, làm chén thôi.', 'Quán rượu còn mở chứ?', 'Uống chút cho đời vui.', 'Hôm nay buồn quá đi mất.', 'Cho tôi ly gì cay cay.', 'Ra quán nghe chuyện thiên hạ.', 'Nhấp chút rượu cho ấm lòng.', 'Không có chuyện vui à?', 'Chán đến mọc rêu mất!', 'Đi tìm bạn rượu thôi.'],
  sta: ['Chân tôi sắp đình công.', 'Về nằm một lát thôi.', 'Mắt díp cả rồi...', 'Ngủ chút lấy sức đã.', 'Mai săn tiếp cũng chưa muộn.', 'Cho tôi cái giường nào.', 'Đầu gối kêu như cửa cũ.', 'Hôm nay đủ cực rồi.', 'Tôi cần chợp mắt một chút.', 'Đừng gọi tôi dậy sớm nhé!'],
  // đi săn: thietke/loi-san-quai.txt. Câu nhắc tới kiếm thì Cung thủ và Pháp sư không nói.
  san: ['Đi thôi, sương chẳng đợi ai!', 'Hy vọng hôm nay không lạc.', 'Rừng này nhìn lạnh gáy thật.', 'Kiếm tiền mua áo mới nào!', 'Lại phải chui vào rừng rồi.', 'Mong hôm nay gặp ít quái.', 'Đường này quen mà vẫn rén.', 'Cầu trời đừng mưa giữa rừng.', 'Đi săn thôi, bụng đói rồi!', 'Có ai đi cùng không vậy?'],
  ha: ['Nằm xuống nhé, anh bạn!', 'Xong một con, khỏe re!', 'Cũng không khó lắm nhỉ?', 'Thịt đâu, chiến lợi phẩm đâu?', 'Lần sau nhớ chọn đối thủ nhé!', 'Kiếm ta vẫn còn bén!', 'Phù, cuối cùng cũng xong.', 'Một nhát gọn ghẽ!', 'Lại thêm một con hết thở.', 'Công sức này đáng từng đồng!'],
  cap: ['Ồ, ta mạnh hơn rồi!', 'Cảm giác khác hẳn luôn!', 'Lại cao thêm một bậc!', 'Công luyện tập không uổng!', 'Giờ thì ngon rồi!', 'Sức mạnh tăng, bụng vẫn đói.', 'Thêm cấp, thêm tự tin!', 'Cuối cùng cũng tiến bộ!', 'Quái lần này tới số rồi.', 'Phải ăn mừng mới được!'],
  to: ['Ủa, sao con này to thế?', 'Chắc nó ăn khỏe lắm.', 'Bình tĩnh, đừng hoảng!', 'Ta có nên chạy không nhỉ?', 'Cái bóng kia che hết trời!', 'Ai gọi con này tới vậy?', 'Kiếm ta bỗng thấy nhỏ ghê.', 'Thôi xong, gặp hàng khủng rồi!', 'Đánh được thì giàu to!', 'Mong nó chưa ăn sáng!'],
  song: ['Ơ, ta còn sống à?', 'Vừa rồi đau thật đấy...', 'Lần sau phải cẩn thận hơn.', 'Ai kéo ta về thế?', 'Chết hụt một phen hú vía!', 'May mà còn nguyên đầu.', 'Ta tưởng hết đời rồi chứ!', 'Cho ta nằm thêm chút nữa.', 'Lại phải làm lại từ đầu.', 'Thôi, lần này không chủ quan!'],
  no: ['Ghi sổ giúp ta nhé!', 'Cuối tháng ta trả!', 'Túi tiền nhẹ tênh rồi.', 'Cho khất thêm vài hôm nhé.', 'Ta nợ, chứ không quỵt đâu!', 'Hôm nay ăn chịu được không?', 'Ví ta vừa bị quái cướp à?', 'Có tiền ta trả ngay mà!', 'Chủ quán, đừng nhìn ta thế!', 'Lại thêm một dòng nợ rồi...'],
  den: ['Cuối cùng cũng tới nơi!', 'Chỗ này trông còn sống đấy.', 'Hy vọng có giường với súp.', 'Đường vào đúng là ác mộng.', 'Thị trấn này có vẻ ổn.', 'Người đâu, tôi mới tới!', 'May quá, còn có tường thành.', 'Cho hỏi quán trọ ở đâu?', 'Đến nơi rồi, nghỉ thôi!', 'Ở đây có việc săn không?'],
  cho: ['Về phòng chờ thôi.', 'Để tôi ngồi đây một lát.', 'Có việc thì gọi nhé.', 'Tôi đợi lệnh tiếp theo.', 'Cuối cùng cũng được ngồi.', 'Chỗ này yên tĩnh ghê.', 'Đừng để tôi chờ lâu nhé.', 'Tôi nghỉ chân ở đây.', 'Khi nào đi thì gọi tôi.', 'Ngồi đợi cũng là việc mà.'],
  // hai khu mới và Thủ lĩnh: thietke/loi-khu-moi.txt; hai nhóm cuối là vừa thức tỉnh và vừa mở thế giới mới
  sanDam: ['Chỗ này bốc mùi thật đấy!', 'Xác sống thì ta gặp nhiều rồi.', 'Mong ma đừng bám theo ta.', 'Đi đứng cẩn thận, toàn bùn!', 'Ai rảnh mà chọn chỗ này vậy?', 'Đêm ở đây chắc vui lắm...', 'Đừng có thò tay từ dưới bùn nhé!', 'Hy vọng chân ta không bị giữ lại.', 'Nghe tiếng rên mà lạnh sống lưng.', 'Đi nhanh rồi về, ta không thích ma!'],
  sanNui: ['Nóng thế này ai chịu nổi!', 'Quỷ ở đây chắc nóng tính lắm.', 'Mong đế giày không bị chảy.', 'Đi săn hay đi hấp bánh đây?', 'Mồ hôi chảy như suối rồi!', 'Đừng bảo ta phải xuống dưới nữa nhé.', 'Chỗ này đúng là địa ngục trần gian.', 'Quỷ mà cũng sợ nóng không nhỉ?', 'Kiếm tiền xong phải đi tắm thôi.', 'Hy vọng không có trận phun trào!'],
  bossDi: ['Đến lúc gặp ông trùm rồi!', 'Vua quỷ à? Nghe oai đấy!', 'Mong lần này không bị nướng chín.', 'Gọi ta đi đánh thật sao?', 'Phen này phải làm nên chuyện!', 'Hy vọng tiền thưởng xứng đáng.', 'Để xem vua quỷ ghê cỡ nào!', 'Ta chưa muốn thành tro đâu nhé!', 'Đi thôi, chờ gì nữa!', 'Hôm nay hoặc là vinh quang!'],
  bossDanh: ['Sao da nó cứng thế này?', 'Đứng yên cho ta đánh coi!', 'Nóng quá, đánh kiểu gì đây!', 'Cái tên này dai thật đấy!', 'Ta vẫn chưa thua đâu!', 'Né nhanh, nó lại ra đòn!', 'Đánh mãi chưa chịu ngã à?', 'Bình tĩnh, đừng để bị nướng!', 'Cho ta nghỉ lấy hơi chút!', 'Trận này đúng là khó nhằn!'],
  bossThang: ['Ha! Cuối cùng cũng ngã!', 'Vua quỷ cũng chỉ thế thôi!', 'Xong rồi! Ta còn sống!', 'Phen này thưởng lớn rồi!', 'Ai bảo ta không làm được!', 'Cuối cùng cũng được thở!', 'Cả núi lửa cũng phải im rồi!', 'Trận này đáng từng giọt mồ hôi!', 'Về khoe chiến tích thôi!', 'Hôm nay ta là người hùng!'],
  huDi: ['Lại có cửa ải mới à?', 'Nghe tên đã thấy chẳng lành!', 'Canh cổng thì cứ để ta lo!', 'Hy vọng lần này có thưởng lớn.', 'Hư không gì mà nghe ghê thế?', 'Đi thôi, đừng để nó chờ!', 'Chắc lần này không dễ ăn đâu.', 'Ta bắt đầu thấy hơi rén rồi.', 'Đến lúc thử sức lần nữa!', 'Mong là có đường về nguyên vẹn.'],
  huDanh: ['Cái cổng này khó mở ghê!', 'Đừng có đứng chắn đường ta!', 'Sao nó dai như đỉa vậy?', 'Đánh mãi vẫn chưa chịu ngã!', 'Cẩn thận! Nó lại ra đòn!', 'Ta chưa định nằm lại đâu!', 'Cứ đánh tiếp, sắp được rồi!', 'Đúng là giữ cổng có khác!', 'Bình tĩnh, đừng để bị nuốt!', 'Hôm nay đúng là hao sức!'],
  huLoi: ['Ơ! Đây là Lõi Thế Giới sao?', 'Cuối cùng cũng tìm thấy rồi!', 'Món này chắc đáng giá lắm!', 'Cất kỹ, đừng để rơi nhé!', 'Chuyến này không uổng công rồi!', 'Có thứ này là đủ vui rồi!', 'Ta nhặt được báu vật rồi!', 'Nhìn thôi đã thấy quý giá!', 'Phen này cả thị trấn mừng rồi!', 'Mau mang về trước khi mất!'],
  huTrong: ['Thắng rồi, nhưng Lõi đâu?', 'Đừng nói là chẳng có gì nhé!', 'Đánh vất vả thế mà tay trắng?', 'Hay nó giấu Lõi ở đâu rồi?', 'Ít ra cũng hạ được nó!', 'Công sức này hơi phí rồi...', 'Lần sau nhất định phải tìm ra!', 'Thôi, coi như dọn đường vậy.', 'Về thôi, hôm nay đủ mệt rồi!', 'Không có Lõi thì cũng đành chịu!'],
  huThua: ['Ơ, nó bỏ đi thật à?', 'Này! Đánh chưa xong mà!', 'Ta còn chưa kịp thắng mà!', 'Công sức nãy giờ công cốc sao?', 'Lần sau đừng có trốn nhé!', 'Chờ mãi mà chẳng thấy nó quay lại.', 'Thôi, coi như tập thể dục vậy.', 'Ít ra ta vẫn còn nguyên mạng!'],
  bossThua: ['Ơ, nó bỏ đi thật à?', 'Này! Đánh chưa xong mà!', 'Chạy đâu mất rồi, ông vua?', 'Ta còn chưa kịp thắng mà!', 'Công sức nãy giờ công cốc sao?', 'Lần sau đừng có trốn nhé!', 'Đúng là vua, thích thì đi!', 'Chờ mãi mà chẳng thấy nó quay lại.', 'Thôi, coi như tập thể dục vậy.', 'Ít ra ta vẫn còn nguyên mạng!'],
  thuLinh: ['Khoan, sao nó to thế kia?', 'Ta nhìn nhầm hay nó thật sự to?', 'Đánh con này chắc mỏi cả người!', 'Ai cho nó ăn nhiều thế?', 'Chắc chạy vẫn còn kịp nhỉ?', 'Thôi xong, hôm nay gặp đại ca!', 'Đứng gần thôi đã thấy ngợp rồi.', 'Hạ được nó chắc giàu to!', 'Mong nó chậm hơn vẻ ngoài.', 'Đừng đuổi theo ta nhé, ông bạn!'],
  thucTinh: ['Sức mạnh mới, việc cũ thôi!', 'Mạnh hơn rồi, nhưng sao lạ thế?', 'Lại phải học từ đầu à?', 'Cơ thể mới, thói quen cũ!', 'Thức tỉnh xong vẫn phải tập sao?', 'Sức mạnh tăng, kinh nghiệm về không!', 'Cảm giác như mới vào nghề.', 'Thôi thì luyện lại cho chắc.', 'Lần này ta sẽ tiến xa hơn!', 'Mạnh thật đấy, nhưng hơi cực!'],
  theGioi: ['Nơi này trông chẳng lành chút nào.', 'Quái ở đây dữ hơn hẳn!', 'Lại phải làm quen từ đầu rồi.', 'Mong chúng đừng quá hiếu khách.', 'Đi đâu cũng thấy mùi nguy hiểm.', 'Chắc phải luyện thêm nhiều đây.', 'Chỗ này đúng là không dễ sống.', 'Quái mạnh, tiền thưởng cũng cao chứ?', 'Không sao, ta vẫn còn sức!', 'Thế giới mới, rắc rối mới!'],
  // trang bị: thietke/loi-trang-bi.txt. Vừa mặc đồ mới, cường hóa được, cường hóa trượt, thèm đồ mà đang nợ
  doMoi: ['Bộ này mặc lên thấy khác hẳn!', 'Cuối cùng cũng có đồ mới!', 'Trông ta bảnh bao chưa?', 'Mặc vào thấy tự tin hẳn!', 'Tiền nào của nấy, đáng lắm!', 'Hy vọng lần này bền hơn đồ cũ.', 'Vừa vặn thật, không chê vào đâu!', 'Đến lúc thay bộ rách này rồi.', 'Đi săn mà vẫn phải đẹp chứ!', 'Bộ này chắc theo ta dài dài.'],
  // Ngục Sâu (thietke/loi-nguc.txt; nhóm 6 để dành cho nghề 3): đi tới cửa ngục, đủ bốn người, đang đánh, vừa qua tầng, qua tầng mà không ai gục, gặp trùm, riêng Cai Ngục, riêng Chúa Ngục, trúng độc, sắp gục
  ngDi: ['Cửa ngục trông chẳng lành chút nào.', 'Ta nghe mùi rắc rối rồi đấy.', 'Năm mươi tầng, nghe muốn xỉu!', 'Đừng ai bỏ ta lại phía sau nhé!', 'Xuống thì dễ, lên mới khó đây.', 'Ta đã chuẩn bị tinh thần rồi!', 'Hy vọng dưới đó có kho báu.', 'Đi thôi, đứng đây cũng lạnh gáy!', 'Ai sợ thì cứ nắm áo ta!'],
  ngDu: ['Bốn người xuống, mong đủ bốn về!'],
  ngDanh: ['Lại thêm một đám không biết điều!', 'Chỗ này quái đông hơn kiến!', 'Đừng chen nhau, từng con một thôi!', 'Ta đánh đến mỏi cả tay rồi!', 'Cẩn thận, chúng kéo đến nữa kìa!', 'Sao tầng nào cũng có khách vậy?', 'Đừng để chúng vây kín đội hình!', 'Ta muốn đánh xong rồi ăn cơm!', 'Cứ tiến lên, đừng đứng ngắm!', 'Quái ở đây chẳng biết nghỉ à?'],
  ngQua: ['Phù, lại sống thêm một tầng!', 'Ta cần ngồi thở chút đã.', 'Tầng sau đừng có quá đáng nhé!', 'Còn bao nhiêu tầng nữa vậy?', 'Chân ta sắp đình công rồi!', 'Nghỉ chút rồi đi tiếp thôi.', 'Ta bắt đầu nhớ cái giường rồi.', 'Qua được tầng này cũng giỏi đấy!', 'Ai còn bánh thì chia ta miếng!'],
  ngNguyen: ['May quá, cả đội vẫn đủ người!'],
  ngTo: ['Tên này nhìn chẳng dễ gần!', 'Ta bắt đầu thấy nhớ tầng trên rồi.', 'Đừng nói đây là chủ nhà nhé!', 'Cái mặt đó nhìn là biết khó đánh.', 'Cả đội tập trung, đừng lơ là!', 'Ta mong hắn không có họ hàng!', 'Đánh bại hắn rồi tính chuyện về!', 'Sao tên nào cũng to thế này?'],
  ngCai: ['Khoan, đây là Cai Ngục sao?'],
  ngChua: ['Chúa Ngục mà cũng biết đón khách à?'],
  ngDoc: ['Chết rồi, ta trúng độc!', 'Đầu ta quay như chong chóng!', 'Độc này đúng là khó chịu!', 'Ta thấy trời đất đang xoay!'],
  ngSap: ['Mau giúp ta, chân sắp khuỵu rồi!', 'Ta chưa muốn nằm lại đây đâu!', 'Có thuốc không, cứu ta với!', 'Đừng để ta chết trong xó này!', 'Cho ta chút thời gian hồi sức!', 'Cứu ta trước, kho báu tính sau!'],
  chDuoc: ['Ha! Thành công rồi!', 'Đúng là tiền nào của nấy!', 'Mạnh lên thấy rõ luôn!', 'Hôm nay vận may tốt ghê!', 'Cuối cùng cũng đáng công chờ!', 'Thợ rèn hôm nay có tâm đấy!', 'Lần này làm ăn được rồi!', 'Càng nhìn càng thấy ưng!', 'Thế này mới đáng đồng tiền!', 'Lần sau nâng tiếp mới được!'],
  chTruot: ['Ơ kìa, sao lại hỏng?', 'Tiền của ta bay đâu rồi?', 'Thợ rèn, ông giải thích xem!', 'Đau ví hơn đau người nữa!', 'Chắc hôm nay không hợp vía.', 'Thôi, coi như học phí vậy.', 'Lại phải kiếm tiền từ đầu...', 'Ta đã tin ông mà!', 'Cái vận đen này dai thật.', 'Lần sau nhất định phải được!'],
  themDo: ['Thích đấy, nhưng hết tiền rồi.', 'Chủ tiệm cho ghi nợ nhé?', 'Ví ta đang khóc thầm đây.', 'Món này để tháng sau vậy.', 'Nợ cũ còn chưa trả xong...', 'Nhìn thôi chứ chưa mua nổi.', 'Có giảm giá cho con nợ không?', 'Ta chỉ xem thôi, đừng lo!', 'Bao giờ mới trả hết nợ đây?', 'Kiếm thêm rồi quay lại nhé!'],
  // Bí cảnh Diệt Thế (thietke/loi-dietthe.txt), cùng thứ tự với bc* ở dưới. Bỏ câu "vẫn xanh" vì cây màu đỏ; câu "Mười người" chỉ nói khi đủ đội hoặc cả đội còn sống.
  dtCho: ['Mười người mà sao đợi lâu thế?', 'Mau lên, cái cây sắp mọc chân rồi!', 'Ta đứng đây sắp bén rễ luôn rồi.', 'Ai đến muộn nhớ chịu phần nguy hiểm nhé!', 'Đủ người chưa? Ta bắt đầu ngứa tay rồi!', 'Đừng để ta một mình nói chuyện với cây!', 'Cây còn chưa cháy hết mà ta sắp hết kiên nhẫn!', 'Ai mang nước không? Chỗ này nóng quá!', 'Tập trung nào, đừng để cây đợi lâu!'],
  dtVao: ['Mười người đánh một cây, nghe cũng công bằng!'],
  dtDanh: ['Đốt nó đi, đừng để nó mọc thêm!', 'Cái cây này lì hơn cả chủ nợ!', 'Cẩn thận, nhựa cây kia đang cháy đấy!', 'Đánh vào thân chính, đừng phí sức!', 'Nó cháy âm ỉ mà nóng muốn rụng tóc!', 'Ta chưa từng thấy cây nào đáng ghét thế!', 'Đừng để nó nuốt mất đường về!', 'Chặt một nhánh, mọc thêm ba nhánh!', 'Cứ đánh tiếp, ta không tin nó bất tử!'],
  dtNe: ['Rễ dưới chân! Né mau!', 'Ta không muốn bị cây trồng xuống đất!', 'Đất rung rồi, chạy đi!', 'Cái rễ kia định quấn chân ta à?', 'Né ra! Nó đang mọc dưới đất!', 'Ta đến đánh cây, không phải làm phân!', 'Rễ nhiều thế, định trói cả đội sao?', 'Chạy đi, đừng đứng chờ nó mọc hoa!', 'Suýt nữa ta thành đồ trang trí rồi!', 'Cái cây này chơi không đẹp chút nào!'],
  dtHet: ['Hết giờ rồi! Rút thôi!', 'Ta chưa chặt xong mà!', 'Lần sau ta mang thêm người đốt cây!', 'Chạy mau, đừng để rễ giữ chân!', 'Hôm nay coi như tỉa cành miễn phí!', 'Cây vẫn còn đó, tức thật!', 'Ta thề sẽ quay lại chặt nó!', 'Đừng ngoái lại, nó còn đang cháy kìa!', 'Về thôi, ta sắp thành thịt nướng rồi!'],
  dtNguyen: ['Mười người vào, mười người chạy ra!'],
  dtHa: ['Đổ rồi! Cây cũng biết nằm cơ đấy!', 'Cuối cùng cũng đốt sạch cái cây lì lợm!', 'Thế giới được cứu, tóc ta cũng còn!', 'Mười người chặt cây, đúng là mỏi tay!', 'Lần sau gặp cây, ta xin đi đường khác!', 'Cái cây này hết mọc nổi rồi nhé!', 'Chiến công này phải kể ở quán rượu!', 'Ta tưởng phải chặt đến sang năm!', 'Cây đổ rồi, nhớ nhặt chiến lợi phẩm!', 'Về thôi, hôm nay ta xứng đáng ăn tiệc!'],
  // Bí cảnh (thietke/loi-bicanh.txt): chờ, vừa đủ người, đang đánh, sắp trúng vòng đỏ, hết giờ, hết giờ mà không ai gục, hạ gục
  bcCho: ['Mọi người đâu rồi, boss sắp ngủ à?', 'Đủ bốn người mới dám vào nhé!', 'Ai đến muộn nhớ bao bữa ăn đấy!', 'Ta đứng đây ngắm trăng hơi lâu rồi.', 'Đừng bảo có người đi lạc nữa nhé!', 'Mau lên, con thú kia đang ngáp kìa!', 'Đội hình đủ chưa? Ta hơi rén rồi.'],
  bcVao: ['Đông đủ rồi thì vào làm thịt nó thôi!'],
  bcDanh: ['Nó to thế này đánh đến bao giờ?', 'Cứ nhắm vào chỗ yếu mà đánh!', 'Đừng đứng gần cái miệng của nó!', 'Ta đánh nó, nó đánh cả đội!', 'Có ai thấy nó bị trầy da chưa?', 'Giữ sức đi, trận này còn dài!', 'Nó gầm lớn thật, đau cả tai!', 'Đánh tiếp đi, đừng cho nó nghỉ!'],
  bcNe: ['Né ra! Nó sắp vung tay rồi!', 'Ái chà, cái bóng kia là gì thế?', 'Chạy đi! Đừng đứng ngắm nữa!', 'Cứu ta! Chân ta mắc kẹt rồi!', 'Cú này mà trúng thì khỏi ăn!', 'Tránh đường! Ta không muốn chết!', 'Nó nhắm vào ta! Sao lại là ta?', 'Ai đó kéo ta ra với!'],
  bcHet: ['Hết giờ rồi! Rút thôi mọi người!', 'Chưa hạ được nó, tiếc thật đấy!', 'Lần sau ta sẽ quay lại!', 'Chạy nhanh, cổng sắp đóng rồi!', 'Công sức hôm nay coi như tập luyện.', 'Đừng ngoái lại, cứ chạy đi!', 'Về thôi, ta đói lắm rồi!'],
  bcNguyen: ['Ít ra cả đội vẫn còn nguyên mạng!'],
  bcHa: ['Nó ngã rồi! Ta thắng rồi!', 'Cuối cùng cũng chịu nằm yên!', 'Bốn người hợp sức đúng là khác!', 'Trận này đáng để kể cả tháng!', 'Ai kiểm tra chiến lợi phẩm đi!', 'Ta còn tưởng phải đánh đến sáng!', 'Cự thú cũng có ngày hết ngông!', 'Về thôi, hôm nay ta bao một bữa!'],
};
