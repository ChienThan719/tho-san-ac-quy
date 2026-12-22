# Boss Núi Lửa: Quỷ Vương Nham Thạch (chờ duyệt)

Người dùng chốt 22/12/2026: Tinh chất để rèn vũ khí Núi Lửa rơi từ một **boss riêng**. Mọi số dưới đây là đề xuất, chưa code.

## Cách gọi

- Nút **Gọi boss** hiện khi đang xem cảnh Núi Lửa. Cần ít nhất 2 thợ săn từ cấp 67 trong thị trấn. Gọi miễn phí.
- Mọi người từ cấp 67 bỏ việc săn, về hồi đầy 4 thanh rồi kéo tới. Boss ra sau 60 giây. Quái thường ở Núi Lửa ngừng ra trong lúc đánh.
- Đánh tối đa 10 phút; hết giờ thì boss bỏ đi, không có thưởng. Thắng hay thua đều chờ 30 phút mới gọi lại được.
- Chỉ gọi được lúc đang mở game. Tắt game giữa trận thì trận bị hủy và không phải chờ.

## Sức mạnh

| Máu | Công | Thủ | Nhịp đánh |
|---|---|---|---|
| 800.000 | 1.800 | 120 | 2 giây |

- **Giậm đất:** cứ 15 giây một lần, mọi người đang đứng gần chịu 60% công. Có vòng đỏ báo trước 2 giây.
- **Nổi giận:** dưới 30% máu thì công +25%.
- Thợ săn dưới 35% HP vẫn về chữa rồi quay lại như khi đi săn. Chết thì về Thánh đàn, sống lại rồi quay lại.
- Dòng "sát thương lên nhóm quái" không tác dụng lên boss (luật đã có trong `GDD.md`).

Ước tính bằng công thức, đồ Đầm Lầy +5: mỗi người gây khoảng 800 sát thương mỗi giây. 4 người đánh liên tục hết khoảng 4 phút, 2 người khoảng 8 phút, chưa tính lúc về chữa. Code xong sẽ chạy mô phỏng và báo lại nếu lệch.

## Phần thưởng khi thắng

- **1 Tinh chất boss**, chắc chắn rơi, vào thẳng Kho.
- 9.000 vàng và 45.000 EXP, chia theo sát thương (bằng 100 con quái thường ở Núi Lửa; EXP nhân hệ số khu như thường).
- 10 đá cường hóa và 20 đá quý; 30% rơi 1 Đá Ánh Sáng.

## Hình và thoại

**Gemini, `thietke/boss-nuilua.png`:**

> Vẽ pixel art cho một game idle quản lý thị trấn trung cổ hậu tận thế, tự sáng tác, không giống nhân vật của game hay phim nào. Một ảnh 1536 × 768 chia 2 ô bằng nhau, mỗi ô là cùng một con boss đứng trọn người, cả đầu và chân, nhìn nghiêng, mặt quay sang phải. Boss là vua quỷ núi lửa khổng lồ: thân đá đen nứt có dung nham cam chảy trong khe, vương miện bằng gai đá, hai sừng lớn gãy một bên, áo choàng rách cháy xém ở mép, tay cầm búa đá khổng lồ. Ô trái: đứng thủ thế, búa chống đất. Ô phải: đang nện búa xuống. Hai ô cùng kích thước, bàn chân ngang nhau, không chạm mép ô. Màu tối, viền đậm, ánh sáng từ trên trái, không dùng màu hồng hay tím trên boss. Nền trơn một màu hồng cánh sen #FF00FF, không bóng đổ, không quầng sáng lan ra nền, không chữ, không khung.

**Gemini, `thietke/icon-tinhchat.png`:**

> Vẽ 1 icon vật phẩm pixel art cho một game idle trung cổ hậu tận thế, tự sáng tác, không giống game nào. Ảnh 512 × 512: một giọt tinh chất dung nham đỏ cam phát sáng, nằm trong lọ thủy tinh nhỏ bọc khung sắt đen, nằm giữa ảnh, chừa lề. Viền đậm, ánh sáng từ trên trái, không dùng màu hồng hay tím trên món đồ. Nền trơn một màu hồng cánh sen #FF00FF, không chữ, không khung, không bóng đổ, không quầng sáng lan ra nền.

**ChatGPT, `thietke/loi-boss.txt`:**

> Viết lời thoại bong bóng cho thợ săn trong một game idle pixel trung cổ hậu tận thế, tự sáng tác, không giống game nào. Giọng đời thường, hơi hài, tiếng Việt, mỗi câu tối đa 28 ký tự, không emoji, không nhắc tên loại vũ khí cụ thể. Viết 4 nhóm, mỗi nhóm 10 câu, đánh số 1–10: (1) được gọi đi đánh boss vua quỷ núi lửa; (2) đang đánh boss; (3) thắng boss; (4) hết giờ, boss bỏ đi. Chỉ trả về tên nhóm và danh sách đánh số.
