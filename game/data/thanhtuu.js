// Thành tựu (mota/dot-14.md, duyệt 24/12/2026). Mốc và thưởng theo bảng ACH của game cũ, thêm mốc cao và bốn thành tựu mới.
// nhom: số thứ tự trong NHOM_TT; viec: việc cần làm, {n} là số của mốc; moc: [số cần đạt, đá quý]; chu: chữ thay cho số của mốc
import { BAC } from './thosan.js';
export const NHOM_TT = ['Săn quái', 'Thợ săn', 'Thị trấn và trang bị', 'Hằng ngày'];
export const THANH_TUU = {
  kill: { nhom: 0, ten: 'Diệt quái', viec: 'Hạ {n} quái', moc: [[100, 10], [1000, 30], [5000, 60], [20000, 120], [100000, 300]] },
  el: { nhom: 0, ten: 'Săn Tinh anh', viec: 'Hạ {n} Tinh anh', moc: [[10, 20], [50, 50], [200, 100], [1000, 250]] },
  ld: { nhom: 0, ten: 'Diệt Thủ lĩnh', viec: 'Hạ {n} Thủ lĩnh', moc: [[1, 30], [10, 80], [50, 200], [200, 500]] },
  boss: { nhom: 0, ten: 'Khắc tinh của boss', viec: 'Hạ boss Núi Lửa, Hư Không {n} lần', moc: [[1, 50], [5, 100], [20, 250], [50, 500]] },
  dg: { nhom: 0, ten: 'Chinh phục Ngục', viec: 'Qua {n} tầng Ngục Sâu, cộng mọi bậc', moc: [[5, 30], [15, 60], [30, 120], [60, 250], [150, 300], [300, 400], [600, 500]] },
  sg: { nhom: 0, ten: 'Giữ thành', viec: 'Giữ đủ 4 cổng trong {n} đêm trăng máu', moc: [[1, 20], [10, 50], [50, 120], [200, 300]] },
  wd: { nhom: 0, ten: 'Vạn giới', viec: 'Mở tới thế giới {n}', moc: [[5, 30], [10, 80], [20, 200], [30, 300], [40, 400], [50, 500]] },
  hn: { nhom: 1, ten: 'Hội đông người', viec: 'Có {n} thợ săn trong thị trấn', moc: [[5, 20], [10, 40], [15, 80], [18, 150]] },
  lv: { nhom: 1, ten: 'Cao thủ', viec: 'Có thợ săn đạt cấp {n}', moc: [[20, 20], [40, 40], [60, 80], [80, 150], [100, 300]] },
  aw: { nhom: 1, ten: 'Thức tỉnh', viec: 'Thức tỉnh {n} lần, cộng cả thị trấn', moc: [[1, 30], [5, 60], [15, 120], [30, 250]] },
  tr: { nhom: 1, ten: 'Tài năng hiếm', viec: 'Có thợ săn bậc {n}', chu: BAC.map(b => b[1]), moc: [[3, 30], [4, 100], [5, 300]] },
  j3: { nhom: 1, ten: 'Bậc thầy', viec: 'Có {n} thợ săn đạt nghề 3', moc: [[1, 50], [5, 120], [10, 300]] },
  j4: { nhom: 1, ten: 'Truyền kỳ', viec: 'Có {n} thợ săn đạt nghề 4', moc: [[1, 100], [5, 250], [10, 500]] },
  die: { nhom: 1, ten: 'Bài học xương máu', viec: 'Thợ săn gục {n} lần', moc: [[1, 10], [10, 20], [50, 40]] },
  gold: { nhom: 2, ten: 'Thị trấn giàu có', viec: 'Thị trấn kiếm được {n} vàng', moc: [[1e4, 10], [1e5, 40], [1e6, 120], [1e7, 400], [1e8, 500], [1e9, 600]] },
  bl: { nhom: 2, ten: 'Kiến thiết', viec: 'Tổng cấp các công trình đạt {n}', moc: [[10, 20], [25, 60], [40, 150]] },
  st: { nhom: 2, ten: 'Đồ quý', viec: 'Có món đồ bậc {n}', moc: [[3, 20], [4, 60], [5, 150], [6, 200], [7, 300], [8, 400]] },
  set: { nhom: 2, ten: 'Đủ bộ', viec: 'Một thợ săn mặc {n}', chu: ['', 'đủ 6 món, không tính Mũ và Đai', '6 món đều từ bậc 4', '6 món đều từ bậc 5', '6 món đều từ bậc 6'], bac: [0, 0, 4, 5, 6], moc: [[1, 50], [2, 150], [3, 400], [4, 500]] },
  en: { nhom: 2, ten: 'Thợ rèn', viec: 'Có món đồ cường hóa +{n}', moc: [[5, 30], [8, 80], [10, 200], [15, 300], [20, 500]] },
  dd: { nhom: 3, ten: 'Chăm chỉ', viec: 'Điểm danh {n} ngày', moc: [[7, 30], [30, 100], [100, 300]] },   // chung mốc với ngăn Điểm danh, đã nhận ở S.dd.moc
  rd: { nhom: 3, ten: 'Làm đủ mỗi ngày', viec: 'Mở Rương ngày {n} lần', moc: [[7, 30], [30, 100], [100, 300]] },
  bt: { nhom: 3, ten: 'Bạn của dân làng', viec: 'Xong {n} yêu cầu ở Bảng tin làng', moc: [[10, 20], [50, 60], [200, 150]] },
  pet: { nhom: 3, ten: 'Bạn của muôn thú', viec: 'Từng có {n} loài thú cưng', moc: [[1, 20], [3, 60], [5, 150]] },
  th: { nhom: 3, ten: 'Nhà thám hiểm', viec: 'Mở {n} rương thám hiểm', moc: [[10, 20], [50, 60], [200, 150]] },
};
// Lời của Linh, người chơi soạn bằng ChatGPT: thietke/loi-thanhtuu.txt. dat: vừa đạt mốc; nhan: nhận thưởng; het: một thành tựu xong hết mốc
export const LOI_TT = {
  dat: ['Hội trưởng ơi! Thị trấn vừa lập thành tích mới!', 'Tin vui đây ạ, chúng ta vừa đạt một cột mốc!', 'Công sức mọi người cuối cùng cũng có kết quả rồi!', 'Hội trưởng xem này, thành tựu mới vừa được ghi nhận!', 'Thị trấn ngày càng phát triển, đáng tự hào quá ạ!', 'Em vừa cập nhật thêm một thành tích vào sổ rồi!', 'Lại có thêm chuyện hay để kể ở quán rượu rồi ạ!', 'Hội trưởng giỏi thật, thị trấn tiến bộ từng ngày!'],
  nhan: ['Chúc mừng hội trưởng nhận được phần thưởng ạ!', 'Thành quả xứng đáng với công sức của anh rồi!', 'Quà thành tựu đã về tay chủ nhân rồi ạ!', 'Hội trưởng cứ tiếp tục, phần thưởng còn nhiều lắm!', 'Em đã ghi nhận phần thưởng vào sổ rồi nhé!', 'Nhận quà thôi ạ, hôm nay lại có thêm thu hoạch!', 'Thành tựu có thưởng, làm việc cũng có động lực hơn!', 'Hội trưởng xứng đáng nhận món quà này lắm ạ!'],
  het: ['Hội trưởng! Tất cả các mốc đều hoàn thành rồi!', 'Không thể tin được, anh đã chinh phục toàn bộ!', 'Em hết chỗ ghi thành tích cho hội trưởng rồi ạ!', 'Trọn bộ thành tựu, không thiếu một mốc nào!', 'Hội trưởng đúng là không để sót việc gì cả!', 'Thành tích này chắc phải đóng khung treo hội quán!', 'Em xin phép ngả mũ trước sự kiên trì của anh!', 'Tuyệt vời! Giờ thì chẳng còn mốc nào để đuổi theo!'],
};
