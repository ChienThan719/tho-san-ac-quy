// Số liệu Bí Pháp (BP, BPG trong solieu-cu.js; bản gọn ở BI_PHAP trong solieu-moi.js).
// Mỗi dòng: [tên, chỉ số được đổi, mỗi cấp, đơn vị]. Đơn vị '%' là phần trăm, 'điểm %' cộng thẳng vào chỉ số.
export const BI_PHAP = {
  hp: ['Sinh lực', 'HP tối đa', .15, '%'], atk: ['Sức mạnh', 'ATK', .15, '%'], def: ['Kiên cố', 'DEF', .15, '%'],
  sat: ['No đủ', 'No đủ tối đa', .3, '%'], mood: ['Tâm trạng', 'Tâm trạng tối đa', .3, '%'], sta: ['Thể lực', 'Thể lực tối đa', .3, '%'],
  crit: ['May mắn', 'CRIT', .1, ' điểm %'], eva: ['Tránh né', 'Né tránh', .1, ' điểm %'], aspd: ['Nhanh nhẹn', 'Tốc đánh', .1, '%'], spd: ['Đi bộ', 'Tốc chạy', .25, '%'],
  cd1: ['Kỹ năng 1', 'Hồi chiêu kỹ năng 1', -.1, '%'], cd2: ['Kỹ năng 2', 'Hồi chiêu kỹ năng 2', -.1, '%'],
  satD: ['Kiểm soát No đủ', 'Hao No đủ', -.3, '%'], moodD: ['Kiểm soát Tâm trạng', 'Hao Tâm trạng', -.3, '%'], staD: ['Kiểm soát Thể lực', 'Hao Thể lực', -.3, '%'],
};
// gia: điểm mỗi cấp, đổi sau mỗi nac cấp; trieuHoi: điểm nhận khi triệu hồi hoặc có một người tự tìm đến, theo bậc người đó
export const BP = { cap: 100, nac: 25, gia: [1, 2, 4, 8], trieuHoi: [2, 4, 8, 16, 36, 80], mua: [1, 10, 100] };
