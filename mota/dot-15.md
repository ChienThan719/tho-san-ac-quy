# Đợt 15: Cửa hàng đá quý và vỏ giao diện mới (làm 24/12/2026)

Người dùng yêu cầu: "làm nốt phần shop rồi tối ưu lại đồ họa giao diện".

Ký hiệu: **[cũ]** số của game cũ (`SHOP`, `ITM` trong `solieu-cu.js`), **[tự quyết]** Claude tự chọn, người dùng đổi được.

## 1. Cửa hàng đá quý

Shop trang bị có 2 quầy: **Trang bị** (bày bán cho thợ săn như trước) và **Cửa hàng** (bạn mua bằng đá quý). Chạm ô đá quý ở thanh trên cũng mở Cửa hàng.

| Món | Giá (đá quý) | Tác dụng |
|---|---|---|
| Đá Nâng Cấp | 10 [cũ], có nút mua 10 viên giá 100 | tăng bậc trang bị |
| Thuốc tính cách | 30 [cũ] | đổi tính cách một thợ săn sang tính cách khác, ngẫu nhiên |
| Thuốc tính cách cao cấp | 100 [cũ] | đổi sang một tính cách tốt khác |
| Sách triệu hồi Anh hùng | 150 [cũ] | gọi 1 thợ săn bậc Anh hùng, 15–19 điểm |
| Sách triệu hồi Huyền thoại | 400 [cũ] | gọi 1 thợ săn bậc Huyền thoại, 20–24 điểm |
| Đá Ánh Sáng | 5.000 vàng, 10 viên mỗi ngày (như trước) | chuyển từ quầy Trang bị sang |

- **Không bán:** Nước Mắt Hư Không (60) và Bùa bảo hộ (20) của game cũ, vì game mới không còn hai món này.
- **Uống thuốc:** bấm Dùng ở Cửa hàng hoặc Kho rồi chọn người; mục Tính cách trên thẻ thợ săn cũng có nút uống. Không bao giờ ra lại tính cách đang có. [tự quyết]
- **Đọc sách:** ở Tòa thị chính, chỗ Triệu hồi. Người mới vào thị trấn, hết chỗ thì ra Phòng chờ. Tính là một lần triệu hồi: có điểm Bí Pháp, tính nhiệm vụ. [tự quyết]
- **Mã quà:** thêm 4 loại quà là 2 thuốc và 2 sách.
- Shop trang bị, Lò rèn, Chợ không có gì để nâng nên bỏ chữ "Cấp 0" trên bản đồ.
- Bốn icon riêng do người dùng tạo bằng Gemini (`thietke/icon-cuahang.jpeg`).

### Câu lệnh đã dùng cho Gemini

> Vẽ một tấm 4 icon cho game idle pixel đề tài săn quỷ, bối cảnh trung cổ tối, tự sáng tác, không giống game nào. Lưới 2 cột × 2 hàng, các ô bằng nhau, không kẻ đường chia ô, không chữ, không số. Phong cách pixel art chi tiết, viền tối, ánh sáng từ góc trên bên trái, mỗi icon nằm giữa ô và chiếm khoảng 80% ô. Nền một màu hồng #FF00FF phẳng, không đổ bóng ra nền. Ảnh vuông 1024 × 1024.
> 1. Bình thuốc tròn màu tím hồng, trong bình có hai chiếc mặt nạ nhỏ, một vui một buồn.
> 2. Bình thuốc cao cổ màu vàng kim, nắp vương miện, trong bình có một chiếc mặt nạ đang cười và ánh sao.
> 3. Cuốn sách phép bìa da tím, khóa bạc, giữa bìa là hình chiếc khiên phát sáng tím.
> 4. Cuốn sách phép bìa da đỏ cam, góc bọc vàng, giữa bìa là hình vương miện lửa, có tia sáng tỏa ra.

## 2. Vỏ giao diện

Bố cục và chỗ bấm giữ nguyên, chỉ thay lớp vỏ. Hình khung do code tự vẽ, không lấy của ai.

- **Khung bảng** viền đồng, góc bọc có đinh; nền da thuộc tối, tên bảng trên ván gỗ. Thanh tab dưới cùng loại gỗ, tab đang mở có ánh đèn.
- **Nút** ba loại: vàng (việc chính), gỗ (việc thường), đỏ (đóng, phân rã). Bấm thì nút lún xuống; chưa bấm được thì xám đi.
- **Ô** công trình, món đồ, quà điểm danh… là ô chìm viền đồng; ô đang chọn viền sáng, đồ hiếm viền tím.
- **Giấy da** cho câu báo, lời Linh, tờ yêu cầu ở Bảng tin.
- **Biển tên công trình** trên bản đồ là tấm gỗ viền đồng.
- **iPad:** ô công trình và ô nguyên liệu to hơn.

## 3. Mọi bảng thành thẻ giữa màn

Người dùng yêu cầu: "trước giờ các mục ấn vô toàn hiện từ dưới lên, giờ t muốn biến thành thẻ ở giữa màn".

- **Ba cỡ thẻ:** nhỏ (thợ săn, món đồ, chế tạo), vừa (công trình, Hằng ngày, Ngục, Cài đặt), lớn (Xây dựng, Thợ săn, Kho, Shop, Lò rèn). Trên điện thoại cả ba đều rộng hết màn.
- **Bảng nhiều ngăn có chiều cao cố định** để đổi ngăn thì nút không nhảy chỗ. Bảng khác cao theo nội dung.
- **Vàng, đá quý, giờ, nhiệm vụ vẫn sáng** phía trên thẻ. Dãy nút chuyển khu và ô boss tạm ẩn khi có thẻ. Thẻ thợ săn cao hết màn nên che cả thanh trên.
- **Đóng thẻ:** nút ✕, nút Đóng, hoặc chạm ra ngoài thẻ.
- **Câu báo** hiện ở trên cùng; trên iPad nằm bên phải ô vàng, đá quý.
- Khi thẻ mở, bản đồ phía sau vẽ cách một khung hình cho nhẹ máy.
