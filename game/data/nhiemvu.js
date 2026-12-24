// Nhiệm vụ ngày (mota/dot-12.md, duyệt 24/12/2026).
// san, tran: số việc mỗi nhóm mỗi ngày; da: đá quý mỗi việc; doi: lượt đổi mỗi ngày; ruong: Rương ngày, vàng bằng phut phút thu nhập, ít nhất vangIt
export const NV = { san: 2, tran: 3, da: 10, doi: 1, ruong: { da: 50, tinhThe: 2, phut: 10, vangIt: 2000 } };
export const VIEC = {
  kill: { nhom: 'san', can: 500, ten: 'Hạ {n} quái' }, el: { nhom: 'san', can: 10, ten: 'Hạ {n} Tinh anh' }, ld: { nhom: 'san', can: 1, ten: 'Hạ {n} Thủ lĩnh' },
  dg: { nhom: 'san', can: 1, ten: 'Đánh Ngục Sâu {n} lượt', phu: 'Qua được 1 tầng là tính, kể cả thử thách tuần' }, boss: { nhom: 'san', can: 1, ten: 'Hạ {n} boss', phu: 'Boss ở Núi Lửa' },
  sum: { nhom: 'tran', can: 1, ten: 'Triệu hồi {n} thợ săn' }, sk: { nhom: 'tran', can: 3, ten: 'Thợ săn học kỹ năng {n} lần', phu: 'Tính lúc học xong, kể cả nghề 2, 3, 4' },
  en: { nhom: 'tran', can: 2, ten: 'Cường hóa thành công {n} lần' }, cr: { nhom: 'tran', can: 1, ten: 'Rèn {n} món trang bị' }, bt: { nhom: 'tran', can: 2, ten: 'Xong {n} yêu cầu ở Bảng tin làng' },
  ct: { nhom: 'tran', can: 1, ten: 'Nâng công trình {n} lần', phu: 'Kể cả chỉ số của Ngân hàng, Thư viện, Suối nước, Bia đá' },
  th: { nhom: 'tran', can: 2, ten: 'Mở {n} rương thám hiểm', phu: 'Ở Tòa thị chính, ngăn Thám hiểm' },
};
// Lời của Linh, người chơi soạn bằng ChatGPT: thietke/loi-nhiemvu.txt
export const LOI_NV = {
  moi: ['Hội trưởng ơi, nhiệm vụ ngày mới đã có rồi!', 'Một ngày mới, một mẻ quỷ mới đang chờ ạ!', 'Hội trưởng xem bảng nhiệm vụ hôm nay nhé!', 'Hôm nay hội quán có vài việc cần nhờ mọi người!', 'Em đã chuẩn bị danh sách nhiệm vụ mới rồi ạ!', 'Nhiệm vụ hôm nay trông cũng thú vị đấy ạ!', 'Hội trưởng đừng quên nhận nhiệm vụ nhé!', 'Ngày mới rồi, mình kiếm thêm chút chiến công thôi!'],
  xong: ['Hội trưởng làm tốt lắm, nhiệm vụ hoàn thành rồi!', 'Nhanh thật đấy ạ, em còn chưa kịp pha trà!', 'Lại thêm một chiến công cho hội quán rồi!', 'Mọi người đã vất vả rồi, nghỉ ngơi thôi ạ!', 'Hội trưởng đúng là giao việc rất có mắt nhìn!', 'Nhiệm vụ khó thế mà cũng giải quyết gọn ghẽ!', 'Em sẽ ghi thành tích này vào sổ ngay ạ!', 'Cứ đà này, danh tiếng hội quán tăng vùn vụt!'],
  ruong: ['Chúc mừng hội trưởng! Đủ 5 nhiệm vụ rồi ạ!', 'Rương ngày đã mở! Phần thưởng thuộc về mình!', 'Hội trưởng chăm chỉ thật đấy, nhận quà thôi ạ!', 'Năm nhiệm vụ, năm lần lập công! Tuyệt quá!', 'Em đã giữ phần thưởng này cho hội trưởng rồi!', 'Rương mở rồi ạ! Hy vọng có món thật ngon!', 'Công sức hôm nay đã được đền đáp rồi!', 'Hội trưởng nhận quà đi ạ, hôm nay xứng đáng lắm!'],
};
