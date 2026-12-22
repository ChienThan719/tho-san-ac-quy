# Nấu món (đã làm 22/12/2026)

Số ở `game/data/bep.js` (`NAU`, `BEP`), luật ở `game/logic/bep.js`. Người dùng chốt 22/12/2026.

- Áp dụng cho **Quán ăn, Quán rượu, Nhà trọ, Điện thờ**. Thánh đàn không cần nguyên liệu.
- Bậc 0 bán vô hạn. Bậc 1–5 phải nấu trước; quán cấp n nấu được tới bậc n.
- Một mẻ: 20 nguyên liệu thường cùng bậc → 10 phần, **xong ngay, không giới hạn số phần** (người dùng chốt lại 22/12/2026; bản đầu có 30 giây một mẻ và tối đa 100 phần). Nút nấu 10 hoặc 100 phần. Tự lấy loại đang có nhiều nhất.
- Tự nấu (mặc định bật): món còn dưới 20 phần thì nấu, bậc cao trước, luôn chừa lại 50 nguyên liệu mỗi bậc.
- Thợ săn mua bậc cao nhất còn hàng và đủ tiền. Giá và lượng hồi không đổi.
- Khi vắng mặt: không nấu thêm và không bán bớt.

## Ảnh hưởng tới boss Hư Không

Đo 10 trận mỗi dòng, đội chuẩn (10 người, đồ Đầm Lầy +20 dòng tối đa), thế giới 5:

| Món bậc 5 ở Điện thờ | Thắng | Thời gian |
|---|---|---|
| Trữ sẵn 100 phần, không nấu thêm | 10/10 | 8,3 phút |
| Trữ 20 phần, tự nấu và đủ nguyên liệu | 10/10 | 8,3 phút |
| Trữ 50 phần, không nấu thêm | 6/10 | 8,8 phút |
| Trữ 20 phần, không nấu thêm | 0/10 | – |

Mỗi trận thắng dùng 50–70 phần, tức khoảng 100–140 nguyên liệu thường bậc 5.

Hình: `thietke/icon-monan.jpeg` (6 × 4, nền hồng). Tên và lời tả: `thietke/mon-an.txt`.
