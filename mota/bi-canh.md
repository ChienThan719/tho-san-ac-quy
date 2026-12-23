# Bí cảnh: Cự Thú Nuốt Trăng (boss tuần)

Người dùng chốt 22/12/2026. Bí cảnh là bản đồ riêng, mở từ thế giới 6, có nút cạnh các nút khu. Số: `data/bicanh.js`, luật: `logic/bicanh.js`, bảng: `ui/bangbicanh.js`.

- **Máu** đặt riêng từng thế giới, theo thế giới lúc bắt đầu tuần (người dùng chốt 24/12/2026): 6 là 120 tỉ, 7 là 600 tỉ, 8 là 3.000 tỉ, 9 là 15.000 tỉ, 10 là 75.000 tỉ; từ 11 tăng theo hệ số máu của thế giới. Giữ nguyên cả tuần, sang thứ Hai (giờ trên máy) thì đổi trạng thái và đầy lại.
- **Đội** tự lập, 4 người mạnh nhất đang rảnh (thị trấn có ít hơn 4 người đủ sức thì đi hết). Hồi đầy 90% rồi vào qua Cây Thế Giới, chờ nhau tối đa 4 phút. Mỗi lượt 3 phút, xong thì từng người nghỉ 30 phút. Có nút tắt. Đang có boss Núi Lửa hoặc Hư Không thì không lập đội mới.
- **Cú đập** 6 giây một lần, vòng đỏ hiện trước 1,5 giây, trúng mọi người trong vòng. Thợ săn không tự né.
- **Rương:** mỗi 10% máu 1 rương, 10 rương một tuần. Mỗi rương: 3–5 nguyên liệu của tuần đó, 5–10 đá quý, 1 Tinh thể cường hóa, 1 Đá Nâng Cấp. Hạ gục: thêm 5 rương và 100 đá quý. Rương tự mở.
- **Xếp hạng** 5 người gây sát thương nhiều nhất tuần.

| Tuần | Khác biệt | Nguyên liệu | Dùng cho |
|---|---|---|---|
| Trăng Máu | đập 4,5 giây một cú | Huyết Tinh Cự Thú | phát triển vũ khí |
| Trăng Đá | đòn không chí mạng chỉ gây 50% | Thạch Tinh Cự Thú | phát triển áo, quần, găng |
| Trăng Độc | để lại vũng độc 3 giây | Độc Tinh Cự Thú | phát triển nhẫn, dây chuyền |
| Nguyệt Thực | cả ba điều trên, máu gấp rưỡi | Nguyệt Tinh Cự Thú | rèn đồ bậc 7 |

Tuần 21/12/2026 là Trăng Máu, rồi lần lượt theo bảng.

**Mình tự quyết:** máu Nguyệt Thực gấp rưỡi; vũng độc 15% sát thương cú đập mỗi giây; thủ 120 × hệ số thế giới.

**Công [đã chốt 24/12/2026]**, sát thương cố định có trừ phòng thủ: 13 / 53 / 62 / 240 / 258 tỉ ở thế giới 6 → 10, sau đó tăng theo hệ số công. Một cú đập làm đội tối đa mất khoảng 16% HP ở thế giới 6 và 42–59% ở các thế giới sau; đội dòng ngẫu nhiên mất khoảng một nửa, ở thế giới 7 và 8 gục 2–3 người mỗi lượt. Thế giới 6 để thấp để đội đồ Núi Lửa còn lấy được rương.

**Đo 24/12/2026** (đội 4 người đủ mọi chỉ số tối đa, `tools/do-boss.mjs`), số lượt để hạ, đội tối đa / đội dòng ngẫu nhiên: thế giới 6 nghề 2 đồ Núi Lửa 15 / 36; thế giới 7 nghề 2 đồ bậc 6 1,2 / 44; thế giới 8 nghề 3 đồ bậc 6 4 / 128; thế giới 9 nghề 3 đồ bậc 7 4,7 / 116; thế giới 10 nghề 4 đồ bậc 7 12 / 293.

**Đo cũ, với máu 500 triệu** (10 người cấp 100, 5 lần thức tỉnh, đồ Núi Lửa bậc 5 +20, thế giới 6, mỗi mốc 4 lượt trong 1 giờ): đồ chưa nâng thêm trụ 173 / 180 / 168 / 133 giây theo thứ tự bốn tuần, boss mất 0,93 / 0,94 / 0,94 / 0,40% mỗi giờ. Nâng hết (Thần V, phát triển 4 lần, 6 món Công Lý) thì trụ đủ 3 phút, mất 4,67% (Trăng Máu), 3,94% (Trăng Đá), 2,63% (Nguyệt Thực) mỗi giờ.
