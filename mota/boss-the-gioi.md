# Boss thế giới: Cổ Thụ Diệt Thế

Người dùng duyệt 22/12/2026. Số ở `DIET_THE` trong `game/data/bicanh.js` và `solieu-moi.js`.

Cây cổ thụ mục rỗng, bên trong cháy âm ỉ, đối nghịch với Cây Thế Giới. Nó có **bí cảnh riêng, bản đồ riêng**, không chung chỗ với boss tuần Cự Thú Nuốt Trăng.

## Luật

- Mở từ **thế giới 10**, nút **Diệt Thế** hiện cạnh nút Bí cảnh trên bản đồ.
- Máu 2.500 tỉ × hệ số máu của thế giới (người dùng chốt 24/12/2026; 381.500 tỉ ở thế giới 10), DEF 120 × hệ số công thủ. Máu **không hồi theo tuần**; đánh dần tới khi hạ. Hạ xong **24 giờ** sau nó mọc lại, vắng mặt vẫn tính giờ.
- Đội **10 người**, mỗi lượt **5 phút**, xong nghỉ **30 phút** (chỉ nghỉ với boss này). Thị trấn ít hơn 10 người đủ sức thì đi hết.
- Đội tự lập khi có từ 60% số người cần đang rảnh; ai rảnh sau thì vào thêm trong 2 phút chờ. Hai bí cảnh không đánh cùng lúc, boss thế giới được lập đội trước. Đang gọi boss Hư Không thì để đánh xong đã.
- Cứ 6 giây, rễ trồi lên dưới chân **3 người** cùng lúc, báo trước bằng vòng đỏ 1,5 giây.

## Phần thưởng

- Mỗi 10% máu mất được 1 rương, 10 rương mỗi lần cây mọc. Mỗi rương: 30% ra 1 **Nhựa Diệt Thế**, 5–10 đá quý, 1 Tinh thể cường hóa, 1 Đá Nâng Cấp.
- Hạ gục: chắc chắn 2 Nhựa Diệt Thế và 100 đá quý. Trung bình mỗi lần hạ được 5 Nhựa.
- Nhựa Diệt Thế để rèn vũ khí bậc 8, 10 Nhựa một cây (`mota/dot-10.md`, mục 3).

## Sức boss

- **Công 2,7 tỉ** × hệ số công của thế giới (258 tỉ ở thế giới 10; người dùng chốt 24/12/2026). Một rễ trúng làm đội nghề 4 đồ bậc 7 mất khoảng nửa HP, là sát thương cố định có trừ phòng thủ. Đo lại: chạy `node tools/do-boss.mjs n4b7 dt 0 1 <công ×>`. Với máu mới, số lượt để hạ ở thế giới 10 (đội tối đa / dòng ngẫu nhiên): nghề 3 đồ bậc 7 22 / 831, nghề 4 đồ bậc 7 10 / 335, nghề 4 vũ khí bậc 8 5 / 176. Số đo thử 22/12/2026 ở thế giới 10, với máu cũ 2,5 tỉ và công cũ 9 triệu, đội 10 người: đồ bậc 6 dòng ngẫu nhiên gây khoảng 1% máu mỗi lượt, đủ dòng công khoảng 6%, chưa ai gục.
