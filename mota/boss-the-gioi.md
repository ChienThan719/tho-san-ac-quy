# Boss thế giới: Cổ Thụ Diệt Thế

Người dùng duyệt 22/12/2026. Số ở `DIET_THE` trong `game/data/bicanh.js` và `solieu-moi.js`.

Cây cổ thụ mục rỗng, bên trong cháy âm ỉ, đối nghịch với Cây Thế Giới. Nó có **bí cảnh riêng, bản đồ riêng**, không chung chỗ với boss tuần Cự Thú Nuốt Trăng.

## Luật

- Mở từ **thế giới 10**, nút **Diệt Thế** hiện cạnh nút Bí cảnh trên bản đồ.
- Máu 2,5 tỉ × hệ số máu của thế giới, DEF 120 × hệ số công thủ. Máu **không hồi theo tuần**; đánh dần tới khi hạ. Hạ xong **24 giờ** sau nó mọc lại, vắng mặt vẫn tính giờ.
- Đội **10 người**, mỗi lượt **5 phút**, xong nghỉ **30 phút** (chỉ nghỉ với boss này). Thị trấn ít hơn 10 người đủ sức thì đi hết.
- Đội tự lập khi có từ 60% số người cần đang rảnh; ai rảnh sau thì vào thêm trong 2 phút chờ. Hai bí cảnh không đánh cùng lúc, boss thế giới được lập đội trước. Đang gọi boss Hư Không thì để đánh xong đã.
- Cứ 6 giây, rễ trồi lên dưới chân **3 người** cùng lúc, báo trước bằng vòng đỏ 1,5 giây.

## Phần thưởng

- Mỗi 10% máu mất được 1 rương, 10 rương mỗi lần cây mọc. Mỗi rương: 30% ra 1 **Nhựa Diệt Thế**, 5–10 đá quý, 1 Tinh thể cường hóa, 1 Đá Nâng Cấp.
- Hạ gục: chắc chắn 2 Nhựa Diệt Thế và 100 đá quý. Trung bình mỗi lần hạ được 5 Nhựa.
- Nhựa Diệt Thế để rèn vũ khí bậc 8 (`mota/do-bac-6.md`, mục 5).

## Còn chờ

- **Sức công đang để tạm 9 triệu** (× hệ số), bằng boss tuần. Người dùng dặn: đo và chốt chỉ số sau khi có nghề 2, 3, 4. Khi đó chạy `node tools/do-boss.mjs ngau cong` (đội 10 người đồ bậc 6, in ra số người còn sống theo từng phút và % máu gây được). Số đo thử 22/12/2026 ở thế giới 10, đội 10 người: đồ bậc 6 dòng ngẫu nhiên gây khoảng 1% máu mỗi lượt, đủ dòng công khoảng 6%, chưa ai gục.
- Hình boss và icon Nhựa Diệt Thế đang là hình tạm (`tools/art/ve-dietthe.mjs`), chờ ảnh Gemini.
