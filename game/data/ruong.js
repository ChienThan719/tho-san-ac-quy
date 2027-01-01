// Rương trong Shop trang bị (mota/dot-21.md, duyệt 27/12/2026). gia: đá quý mỗi rương; n: các nút mở; o: hình rương đóng trong art/icon-ruong.webp (rương mở ở hàng dưới)
// free: số rương miễn phí mỗi ngày; ra: [mã vật phẩm hoặc 'tinhThe', số lượng, tỉ lệ]; tiLe: tỉ lệ ra từng bậc; chac: từng này rương thì chắc chắn có bậc cao nhất; giaN: giá khi mở nhiều một lúc; chacTim, chacVang: từng này rương thì chắc chắn có Sử thi trở lên, Huyền thoại
export const RUONG = {
  tiepte: { ten: 'Rương Tiếp tế', o: 0, gia: 40, n: [1, 10], free: 1, ra: [['cuong.0', 100, .4], ['nangcap.0', 4, .25], ['sang.0', 5, .15], ['chia.0', 2, .12], ['tinhThe', 1, .05], ['sachah.0', 1, .03]] },
  thu: { ten: 'Rương Thú cưng', o: 2, gia: 150, n: [1, 10], tiLe: [.7, .25, .05], chac: 20 },
  ngoai: { ten: 'Rương Ngoại trang', o: 1, gia: 60, giaN: { 10: 540 }, n: [1, 10], tiLe: [.6, .28, .1, .02], chacTim: 10, chacVang: 60 },
};
export const giaRuong = (k, n) => RUONG[k].giaN?.[n] ?? RUONG[k].gia * n;
export const HIEM_RA = .05;   // món có tỉ lệ từ mức này trở xuống thì Linh reo lên
// Lời của Linh, người chơi soạn bằng ChatGPT: thietke/loi-ruong.txt. free: còn rương miễn phí; thuong, hiem: vừa mở ra
export const LOI_RUONG = {
  free: ['Hội trưởng ơi, rương miễn phí hôm nay đã sẵn sàng!', 'Hôm nay hội trưởng chưa mở rương phải không ạ?', 'Một chiếc rương miễn phí đang chờ hội trưởng đó!', 'Em đã chuẩn bị rương rồi, hội trưởng mở nhé!', 'Quà hôm nay đã đến, hội trưởng đừng bỏ lỡ ạ!', 'Mời hội trưởng mở rương, biết đâu có bất ngờ!'],
  thuong: ['Chúc mừng hội trưởng! Một món đồ mới ạ!', 'Cũng khá hữu ích đấy ạ, hội trưởng!', 'Thêm một món vào kho rồi, em ghi nhận nhé!', 'Không quá nổi bật, nhưng có còn hơn không ạ!', 'Món này chắc chắn sẽ có lúc dùng đến!', 'Hôm nay vận may hơi khiêm tốn nhỉ?', 'Đồ tốt hay không, để em kiểm tra giúp nhé!', 'Một món quà nhỏ cũng đáng để vui mà ạ!'],
  hiem: ['Hội trưởng ơi! Món này cực kỳ hiếm ạ!', 'Tuyệt quá! Rương hôm nay thật sự có giá trị!', 'Em không nhìn nhầm chứ? Đồ hiếm kìa!', 'Hội trưởng may mắn thật đấy ạ!', 'Đây là món đồ mà nhiều người ao ước đó!', 'Trời ơi, lần này chúng ta trúng lớn rồi!', 'Món này phải cất giữ thật cẩn thận mới được!', 'Hội trưởng ơi, vận may hôm nay bùng nổ rồi!'],
};
