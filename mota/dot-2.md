# Đợt 2: Thợ săn đi lại (đã duyệt)

Mục tiêu: triệu hồi được thợ săn, thấy họ đi lại trong thị trấn và tự chăm 4 nhu cầu. Chưa có săn quái, vàng thu nhập và nâng công trình (Đợt 3).

Ký hiệu: **[cũ]** số của game cũ, **[mới]** số đã chốt khi làm lại, **[đề xuất]** Claude đề xuất, người dùng đã duyệt.

## 1. Có thợ săn bằng cách nào

- Mở Tòa thị chính → **Triệu hồi**: 10 đá quý một người, 90 đá quý mười người [cũ]. Bắt đầu có 250 đá quý [cũ].
- Cứ 10 phút có 1 thợ săn tự tìm đến [cũ].
- Trong thị trấn tối đa **4 + 2 × cấp Tòa thị chính** người [người dùng chốt]. Game cũ là 1 + 2 × cấp, nhưng Tòa thị chính cũ bắt đầu ở cấp 1, còn giờ bắt đầu ở cấp 0.
- Người dư vào Phòng chờ. Người chơi đổi người giữa thị trấn và Phòng chờ, hoặc cho đi.
- Mỗi người có ngẫu nhiên: tên, giới tính, màu da, màu tóc, 1 trong 5 nghề gốc, 1 tính cách, điểm chỉ số, 100 vàng riêng [cũ].
- Tỉ lệ bậc suy ra từ cách chia điểm của game cũ: Bình thường 35,7%, Hiếm 29,3%, Siêu việt 20%, Anh hùng 10,8%, Huyền thoại 4,2%. Tối thượng không ra từ triệu hồi.

## 2. Nhu cầu

| Nhu cầu | Mức gốc | Giảm khi | Tới đâu | Hồi mỗi lượt (bậc 0) |
|---|---|---|---|---|
| HP | 5.000 [cũ] | bị đánh | Điện thờ | 9.216 trong 10 giây [mới] |
| No đủ | 100 [cũ] | mỗi đòn đánh −1 [cũ] | Quán ăn | 140 trong 10 giây [mới] |
| Tâm trạng | 100 [cũ] | mỗi lần bị đánh −1 [cũ] | Quán rượu | 140 trong 10 giây [mới] |
| Thể lực | 100 [cũ] | đi bộ −0,5 mỗi giây [cũ] | Nhà trọ | 140 trong 10 giây [mới] |

- Dưới **35%** thì tự đi tới công trình [cũ]. Thiếu nhiều thứ thì theo thứ tự HP → No đủ → Tâm trạng → Thể lực [cũ].
- Hết thể lực thì đi chậm còn 75% [cũ].
- Tính cách như Gầy còm, Thừa cân, Năng động, Lạc quan làm hao nhanh hoặc chậm 20% [cũ].

## 3. Thợ săn làm gì khi chưa có quái

Chỉ trong Đợt 2, thợ săn ra **Khu tập luyện** đấu với bù nhìn phép:

- Mỗi đòn đánh −1 No đủ. Mỗi 2,5 giây bù nhìn đánh trả: −1 Tâm trạng, −1% HP [đề xuất, tạm]. Khoảng 2 phút 40 giây thì cần đi ăn nghỉ một vòng.
- Không ai chết, chưa cần Thánh đàn.
- Đợt 3 có Rừng Sương thì bỏ phần này.

## 4. Tiền

- Mỗi lượt phục vụ giá 90 vàng [mới], nhưng thợ săn chỉ có 100 vàng và chưa kiếm được tiền.
- Đề xuất: **Đợt 2 miễn phí**, thẻ công trình ghi "Khai trương: miễn phí tới khi mở Rừng Sương". Đợt 3 thu đúng giá.

## 5. Màn hình

- **Bản đồ:** thợ săn đi theo đường đá, tránh nhà. Tên và thanh nhỏ trên đầu, bong bóng cho biết đang đi đâu. Vào nhà thì ẩn, nhà hiện vòng thời gian. Chạm vào thợ săn để mở thẻ.
- **Tab Thợ săn:** lưới thẻ (điện thoại 2 cột, iPad 3 cột). Mỗi thẻ có hình, tên, nghề, màu bậc, 4 thanh nhu cầu, đang làm gì. Hai mục: Thị trấn và Phòng chờ.
- **Thẻ thợ săn:** hình lớn, bậc, tính cách, chỉ số, 4 nhu cầu, nút Xem trên bản đồ, Gọi đi ăn / uống / nghỉ / chữa thương, Vào Phòng chờ, Cho đi (hỏi lại). Kỹ năng, Trang bị, Bí Pháp làm ở đợt sau.
- **Tòa thị chính:** thêm nút triệu hồi và đồng hồ người tự đến.
- **4 công trình dịch vụ:** thêm danh sách ai đang ở trong.

## 6. Hình và chữ

- Thợ săn trên bản đồ dùng lại bộ nhân vật LPC của game cũ (có sẵn đi và đánh theo hướng ngang, lật trái phải, đổi màu da và tóc).
- Chân dung trong thẻ: 10 hình Gemini (5 nghề × nam, nữ), chưa có thì dùng tạm hình LPC.
- Lời trong bong bóng: ChatGPT. Lời lúc vui và mệt đã có sẵn từ game cũ.

## 7. Phần kỹ thuật và kiểm tra

- `logic/thosan.js` (tạo người, nhu cầu, quyết định), `logic/duong.js` (tìm đường), `data/thosan.js`. Bản lưu lên phiên bản 2, bản cũ tự chuyển.
- Đóng game thì nhu cầu đứng yên. Thu nhập khi vắng mặt làm cùng Đợt 3.
- Test logic: tỉ lệ bậc, ngưỡng 35%, thứ tự ưu tiên, sức chứa, chuyển bản lưu. Test màn hình: điện thoại, iPad ngang, iPad dọc.
