# Boss Hư Không và Lõi thế giới (Đợt 6c, đã làm 22/12/2026)

Số trong game ở `game/data/boss.js` (`HU`), luật ở `game/logic/boss.js` và `game/logic/thegioi.js`. Người dùng chốt 22/12/2026.

## Lõi thế giới

- Mở thế giới 1 đến 5: như cũ, cần người đã thức tỉnh.
- Từ thế giới 5 trở đi, mở thế giới kế cần **Lõi của thế giới đang ở**, rơi từ boss Hư Không với tỉ lệ 10% [cũ]. Mỗi thế giới chỉ có 1 Lõi và nó chỉ mở được thế giới ngay sau: Lõi thế giới 5 mở thế giới 6. Có Lõi rồi thì boss ở thế giới đó không rơi thêm (người dùng chốt 22/12/2026). Tối đa thế giới 50 [cũ].
- Hệ số quái từ thế giới 6 theo công thức cũ: thế giới 6 ×47,5; 8 ×68,4; 10 ×83,9. Nguyên liệu giữ bậc 5, thức tỉnh tối đa 5 lần.
- Mở thế giới thì quái ở mọi khu làm mới hết.

## Boss: Kẻ Canh Cổng Hư Không

Thay boss Núi Lửa từ thế giới 5, đánh cùng chỗ (miệng núi lửa), gọi cùng cách. Ở thế giới 5, boss Núi Lửa vẫn gọi được tới khi hạ boss Hư Không lần đầu, để không bị kẹt Tinh chất.

| Máu | Công | Thủ | Nhịp đánh | Chờ, đánh, nghỉ |
|---|---|---|---|---|
| 4.200.000 | 16.630.000 | 120 | 6 giây | 1 phút, 10 phút, 5 phút |

- Mọi số nhân hệ số thế giới. Công là số cố định và có trừ phòng thủ, **không phải % HP**.
- **Cách tính:** đội chuẩn là 10 người cấp 100, thức tỉnh 5 lần, đồ Đầm Lầy loại Công bậc 5 +20 Tuyệt phẩm, dòng tối đa. Đội này hạ boss trong khoảng 8 phút, mỗi đòn mất khoảng 50% HP.
- **Đệ:** cứ mất 20% máu thì gọi 8 đệ (ở 80%, 60%, 40%, 20%). Mỗi đệ mạnh bằng 1,2 lần Tinh anh Núi Lửa: máu 27.600, công 750, thủ 96. Đệ không rơi đồ, không cho vàng và EXP.
- **Đòn sóng và nổi giận:** như boss Núi Lửa (mỗi 15 giây, 60% công; dưới 30% máu công +25%).
- Khi đánh boss này, thợ săn dưới 55% HP thì về chữa, trên 60% thì quay lại.
- **Thưởng:** như boss Núi Lửa (có 1 Tinh chất), thêm 10% Lõi thế giới.

## Đo bằng code thật (16 trận mỗi đội, 10 người)

| Đội | Thế giới | Thắng | Thời gian | Lượt gục mỗi trận |
|---|---|---|---|---|
| **Đầm Lầy +20 Tuyệt phẩm, dòng tối đa (đội chuẩn)** | 5 | 16/16 | 8,2 phút (7,2–9,5) | 3,4 |
| Đầm Lầy +15 Tuyệt phẩm, dòng tối đa | 5 | 0/16 | – | 19,7 |
| Núi Lửa +15 chất lượng Thường, dòng trung bình | 5 | 16/16 | 8 phút | 0 |
| Núi Lửa +20 Tuyệt phẩm, dòng tối đa | 5 | 16/16 | 1,6 phút | 0 |
| Đầm Lầy +20 Tuyệt phẩm, dòng tối đa | 6 | 0/16 | – | 21,9 |
| Núi Lửa +20 Tuyệt phẩm, dòng tối đa | 6 | 16/16 | 2,7 phút | 0 |
| Núi Lửa +20 Tuyệt phẩm, dòng tối đa | 8 | 13/16 | 9,2 phút | 0 |
| Núi Lửa +20 Tuyệt phẩm, dòng tối đa | 9 | 0/16 | – | 0 |

Vì vậy hiện giờ đồ mạnh nhất đi được tới khoảng thế giới 9. Xong Đợt 7 (nghề 2) và Đợt 8 (nghề 3) thì đo lại.

Hình: `thietke/boss-hukhong.jpeg`, `thietke/icon-loithegioi.jpeg` (nền xanh lá). Thoại: `thietke/loi-hukhong.txt`.
