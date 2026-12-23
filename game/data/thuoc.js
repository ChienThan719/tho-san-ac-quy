// Tiệm thuốc. Bảng số người dùng chốt (THUOC trong solieu-moi.js), mô tả ở mota/dot-11.md. Số theo bậc 0 → 5.
// hp: HP hồi; x: nhân tốc đánh, tốc chạy; he: phần ATK, DEF cộng thêm (cộng chung với mọi % khác); tg: giây hiệu lực; cd: giây chờ uống lại.
export const THUOC = {
  mau: { ten: 'Thuốc hồi máu', hp: [4000, 12000, 32000, 77800, 163300, 294000], cd: 20 },
  tocDo: { ten: 'Thuốc tốc độ', x: [1.1, 1.15, 1.2, 1.25, 1.3, 1.35], tg: 15, cd: 60 },
  sucManh: { ten: 'Thuốc sức mạnh', he: [.1, .15, .2, .25, .3, .35], tg: 15, cd: 60 },
  phongNgu: { ten: 'Thuốc phòng ngự', he: [.1, .15, .2, .25, .3, .35], tg: 15, cd: 60 },
  mayMan: { ten: 'Thuốc may mắn', x: 2, tg: [60, 90, 120, 150, 180, 210], cd: 300 },
};
export const DS_THUOC = Object.keys(THUOC);   // cũng là thứ tự trong art/icon-thuoc.webp (3 × 3)
// mang: số chai tối đa mỗi loại; muaKhi: còn chừng này chai trở xuống thì ghé mua; giuLuot: mua xong vẫn còn đủ tiền cho chừng này lượt dịch vụ; uongKhi: HP dưới mức này thì uống
export const MANG_THUOC = { mang: 5, muaKhi: 2, giuLuot: 5, uongKhi: .4 };
// Nâng cấp thuốc: mỗi cấp thêm moi lượng hồi gốc của Thuốc hồi máu; giá lên cấp n là gia × tang^(n − 1)
export const NANG_THUOC = { max: 100, moi: .2, gia: 10000, tang: 1.08 };
