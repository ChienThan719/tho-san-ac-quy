# Đợt 8: Ngục Sâu, nghề 3 và Bí Pháp (duyệt 23/12/2026; 8a, 8b, 8c đã làm)

Mục tiêu: người chơi chọn đội 4 người xuống Ngục Sâu, đánh từng tầng tới tầng 50, lấy Đá Thức Tỉnh và Cổ Thư để mở nghề 3. Bí Pháp có từ thợ săn mới, dùng để cộng chỉ số lâu dài.

Ký hiệu: **[cũ]** số của game cũ, **[mới]** số người dùng đã chốt khi làm lại (`SK3` trong `solieu-moi.js`), **[đề xuất]** Claude đề xuất, người dùng duyệt 23/12/2026.

## 0. Các mục đã chốt

| | Chuyện | Chốt |
|---|---|---|
| A | Chỉ số quái Ngục | Người dùng chốt 23/12/2026: **bậc 0–5 dùng số thường, từ bậc 6 tính theo đội mạnh nhất, tỉ lệ 1% ở mọi bậc** (mục 2). |
| B | Cổ Thư, Đá Thức Tỉnh có 15 loại, dễ ra loại không dùng | Trước khi vào Ngục, người chơi **chọn 1 nhánh nghề 3**, cả lượt đó chỉ rơi đồ của nhánh này. |
| C | Mở và đổi nghề 3 | Cần có nghề 2 trước. Đổi bằng **Lệnh Hoàn Nghề 3, 300 đá quý**: trả lại đủ Cổ Thư, đổi thành Cổ Thư Toàn Năng để dùng được cho nhánh mới; 5 Đá Thức Tỉnh không trả. |
| D | Bí Pháp lấy từ đâu | Triệu hồi như game cũ và người tự tìm đến, **không rơi ở Ngục Sâu** [người dùng đổi 23/12/2026]. |
| E | Cách vào Ngục | Người chơi tự chọn đội và bấm vào như game cũ, có thêm công tắc **Tự vào khi có chìa** (tắt sẵn). Riêng nút **Tự động đột kích tầng tiếp** đã chốt, xem mục 1. |
| F | Quái Ngục có né tránh không | Có: 10% ở tầng 1, tăng dần tới 30% ở tầng 50. Nhờ vậy chữ "bỏ qua né tránh" của các kỹ năng mới có tác dụng. Quái ở khu săn và các boss khác vẫn không né. |

Chia làm 3 lần: **8a** Ngục Sâu, Mũ và Đai; **8b** nghề 3; **8c** Bí Pháp.

## 1. Ngục Sâu (8a)

- **Đội 4 người** [cũ], đã thức tỉnh đủ cho thế giới đang mở [cũ]. Có **3 đội hình lưu sẵn** [cũ] và nút **Gợi ý đội** [cũ]: một người chịu đòn (Hiệp sĩ, không có thì Chiến binh) và 3 người DPS cao nhất.
- **Mỗi lượt tốn 1 Chìa khóa Ngục.** Hạ Thủ lĩnh có 30% rơi 1 chìa [cũ]. Đo thử 10 người săn liên tục: mỗi giờ 7 đến 11 Thủ lĩnh, tức khoảng 2 đến 3 chìa. Tỉ lệ này không nhân tỉ lệ rơi theo thế giới [đề xuất].
- **50 tầng** [cũ], cứ 10 tầng đổi cảnh [cũ]: Hầm Đá, Hang Rêu, Lò Dung Nham, Động Băng, Vực Hư Không.
- **Tự động đột kích tầng tiếp** [mới]: bật thì hạ hết quái là đội tự xuống tầng kế. Tắt thì đội đứng lại sau mỗi tầng, chờ bấm **Đánh tiếp** hoặc **Rút lui**. Bật sẵn [đề xuất].
- Qua mỗi tầng, mỗi người **hồi 30% HP** [cũ]. No đủ, tâm trạng, thể lực không hao trong Ngục [cũ].
- Ai gục thì về Thánh đàn, thể lực còn 10% [cũ]. Cả đội gục, xong tầng 50 hoặc người chơi bấm **Rút lui** thì hết lượt; đồ đã nhặt giữ nguyên.
- Mỗi tầng tối đa 3 phút, tầng 50 tối đa 5 phút [đề xuất].
- **Bắt đầu từ** tầng 1, từ mốc 11, 21, 31, 41 đã từng tới, hoặc từ tầng kế tiếp chưa qua [đề xuất]. Vào từ mốc cao thì nhanh, nhưng gặp ít Cai Ngục hơn nên ít đồ hơn.
- Một lượt đủ 50 tầng ước tính 12–15 phút. Đội đi Ngục thì không săn, không đánh boss khác. Tắt game thì Ngục dừng, không tính khi vắng mặt.

**Bậc Ngục** đi theo thế giới: Ngục bậc n mở ở thế giới n, từ bậc 0 tới bậc 50, **mỗi bậc 50 tầng** [mới]. Phải qua tầng 50 của bậc trước mới vào được bậc sau [đề xuất].

**Cộng cho cả thị trấn** [mới]: từ bậc 6, mỗi tầng vượt qua lần đầu cho mọi thợ săn **+0,5% ATK và DEF**, giữ vĩnh viễn. Đủ 50 tầng một bậc được +25%; các bậc cộng lại với nhau, rồi cộng chung với % của dòng phụ trang bị và Bí Pháp [người dùng chốt]. Bậc 0–5 không có phần cộng này.

**Quái trong tầng:**

| Tầng | Có gì |
|---|---|
| Thường | 6 quái ở tầng 1, tăng dần tới 10 quái ở tầng 49, trộn cả 3 nhóm Hổ Nhân, Kỵ Sĩ Xương, Quỷ Cánh Đen [đề xuất] |
| Từ tầng 10 | Quái thường đánh trúng thì **trúng độc**: 4 giây, mỗi giây mất 3% HP [cũ] |
| Từ tầng 15 | Thêm 1 Tinh anh mỗi tầng [đề xuất] |
| 5, 10, 15… 45 | **Cai Ngục** [cũ] và 4 quái thường |
| 50 | **Chúa Ngục** [cũ] |

- **Vòng đỏ** [cũ]: quái mạnh dậm vùng, báo trước bằng vòng đỏ 1,5 giây rồi đánh mạnh hơn đòn thường. Tinh anh 6 giây một lần, Cai Ngục 5 giây, Chúa Ngục 4 giây. Trong Ngục thợ săn tự chạy né [cũ], mỗi lần có 60% né kịp [đề xuất]; ở bí cảnh vẫn không né.
- **Người chịu đòn** [cũ]: trong Ngục, Hiệp sĩ kéo quái về phía mình và nhận ít hơn 75% sát thương; Chiến binh kéo yếu hơn. Không có ai chịu đòn thì quái đánh Cung thủ và Pháp sư trước.
- Tính cách **Nhà lãnh đạo** và **Gánh nặng** bắt đầu có tác dụng: cả đội ±5% sát thương và chịu đòn [cũ].

## 2. Chỉ số quái Ngục (mục A)

Cách chia do người dùng chốt [mới], số cụ thể là [đề xuất].

**Bậc 0–5, số thường:** đội trung bình của bậc hạ Chúa Ngục trong khoảng 2,5 phút.

| Bậc | Đội trung bình (4 người, cấp 100) | Sát thương mỗi giây (đo) | Máu quái thường tầng 1 | Công quái thường tầng 1 | Máu Chúa Ngục |
|---|---|---|---|---|---|
| 0 | Rừng Sương bậc 0 +10, kỹ năng 2/2/2 | 4.100 | 900 | 80 | 610.000 |
| 1 | Đầm Lầy bậc 1 +10, kỹ năng 4/3/4 | 42.000 | 9.000 | 560 | 6,1 triệu |
| 2 | Đầm Lầy bậc 2 +10, kỹ năng 6/5/6 | 121.000 | 27.000 | 2.900 | 18 triệu |
| 3 | Đầm Lầy bậc 3 +15, kỹ năng 8/5/8 | 440.000 | 97.000 | 27.000 | 66 triệu |
| 4 | Núi Lửa bậc 4 +15, kỹ năng tối đa | 1,65 triệu | 365.000 | 510.000 | 248 triệu |
| 5 | Núi Lửa bậc 5 +15, kỹ năng tối đa, nghề 2 cấp 1 | 4,3 triệu | 950.000 | 4,4 triệu | 650 triệu |

Cai Ngục có máu gấp 19 lần quái thường cùng tầng, Chúa Ngục gấp 115 lần [cũ].

**Từ bậc 6, theo đội mạnh nhất có thể có ở bậc đó:** 4 người khác nghề, đủ 4 điểm mọi chỉ số, đồ bậc 6 Tuyệt phẩm +20, Thần V, phát triển 4, dòng phụ tối đa, có Mũ và Đai, nghề 2 cấp 30, đã có phần cộng ATK, DEF của mọi tầng trước.

- **Máu Chúa Ngục** = 1% sát thương đội đó gây ra trong 5 phút [mới], bậc nào cũng 1%. Máu là số cố định, không đổi theo đội đang vào.
- **Cai Ngục** thứ n (tầng 5 × n) có n% máu Chúa Ngục: tầng 5 là 1%, tầng 45 là 9%.
- **Quái thường tầng 1** bằng 1/1.000 máu Chúa Ngục.
- **Công** quái thường tầng 1 là 62 triệu ở bậc 6, tăng cùng phần cộng DEF của các bậc trước (bậc 7 ×1,25, bậc 8 ×1,5…).

| Bậc | Máu Chúa Ngục | Máu quái thường tầng 1 | Thị trấn đã được cộng khi vào bậc |
|---|---|---|---|
| 6 | 16,3 tỉ | 16,3 triệu | 0% |
| 7 | 17,2 tỉ | 17,2 triệu | +25% |
| 8 | 18,1 tỉ | 18,1 triệu | +50% |
| 9 | 19,2 tỉ | 19,2 triệu | +75% |
| 10 | 18,5 tỉ | 18,5 triệu | +100% |
| 15 | 18,8 tỉ | 18,8 triệu | +225% |
| 20 | 20,2 tỉ | 20,2 triệu | +350% |
| 30 | 23,8 tỉ | 23,8 triệu | +600% |
| 50 | 31,7 tỉ | 31,7 triệu | +1.100% |

Các bậc ở giữa lấy theo đường thẳng nối hai mốc gần nhất.

- **Chốt theo DPS nghề 2** [mới, 23/12/2026]: số quái Ngục ở mọi bậc giữ như các bảng trong mục này. Có nghề 3, nghề 4 hay đồ bậc 7, 8 cũng không đo lại, nên Ngục sẽ dễ dần khi thợ săn mạnh lên.
- **Phần cộng +0,5% rất lớn:** xong bậc 6–10 là +125% ATK, DEF ở mọi nơi, đủ tới bậc 50 là +1.125%. Khi chốt sức boss Hư Không, boss tuần, boss thế giới phải tính cả phần này.

**Chạy thử sau khi làm xong 8a** (`node tools/do-nguc.mjs doi`, đội trung bình không Mũ và Đai, bắt đầu từ tầng 1):

| Bậc | Có Hiệp sĩ | Có Chiến binh | Không ai đỡ |
|---|---|---|---|
| 0 | gục sau tầng 31–39 | 19–22 | 25–28 |
| 1–3 | 34–44 | 19–24 | 23–29 |
| 4–5 | hạ được Chúa Ngục | qua tầng 49 | qua tầng 49 |
| 6 | qua tầng 49, hết giờ ở Chúa Ngục | qua tầng 49 | qua tầng 49 |

Mỗi tầng mất 10–26 giây.

**Chung cho mọi bậc:**

- Mỗi tầng máu quái thường, Tinh anh và công của mọi quái **+10% so với tầng 1**, tầng 50 gấp 5,9 lần. DEF 65 × hệ số của thế giới cùng số.
- So với quái thường [cũ]: Tinh anh máu gấp 6, công gấp 3; Cai Ngục công gấp 14; Chúa Ngục công gấp 16. Vòng đỏ của Chúa Ngục đánh gấp đôi đòn thường, khoảng 60% HP của đội trung bình.

## 3. Phần thưởng Ngục (8a)

| | Quái thường, Tinh anh | Cai Ngục | Chúa Ngục |
|---|---|---|---|
| Vàng, EXP | 60 vàng, 245 EXP × hệ số thế giới của bậc, chia đều cả đội; Tinh anh ×6 vàng | ×30 vàng | ×120 vàng |
| Đá Nâng Cấp [cũ] | | 1 | 3 |
| Đá Bóng Tối (thay Bùa bảo hộ đã bỏ) | | 1 | 5 |
| Tinh chất hư không [cũ] | | | 1 |
| Đai | | 15% | chắc chắn |
| Cổ Thư của nhánh đã chọn, từ bậc 5 | | 1.200 × bậc | 12.000 × bậc |
| Cổ Thư Toàn Năng, từ bậc 5 | | | 1.200 × bậc |
| Đá Thức Tỉnh của nhánh đã chọn, từ bậc 5 | | 10% ra 1 | 1 |

Ở hai loại sách, "× bậc" tính tối đa bậc 10. Trừ những ô ghi [cũ], các số trong bảng là [đề xuất]; hệ số vàng của từng loại quái lấy từ game cũ.

- **Lần đầu** qua mỗi Cai Ngục được 10 đá quý, qua Chúa Ngục 100 đá quý, tính riêng từng bậc [đề xuất].
- Trứng thú cưng và Danh vọng của Chúa Ngục cũ: chờ làm hai hệ thống đó.

**Thử thách tuần:** mỗi tuần một luật, xoay vòng 4 luật [cũ]: quái +50% máu; qua tầng không hồi HP; quái +50% công; đội tối đa 3 người.

- Không tốn chìa, mỗi ngày 1 lần [đề xuất], đánh ở bậc cao nhất đã mở.
- Qua tầng 5 được **1 Huy hiệu**, 5 Huy hiệu đổi 1 Đai từ Hiếm trở lên [cũ].

## 4. Mũ và Đai (8a)

Hai ô còn trống trên thẻ. Số chính người dùng đã chốt từ Đợt 5: **Mũ bằng Áo giáp, Đai bằng Dây chuyền** cùng khu, cùng bậc; dòng phụ cũng giống [mới].

- **Đai** rơi ở Ngục Sâu [cũ]. Bậc món bằng bậc Ngục, tối đa bậc 5 [cũ]: Ngục bậc 0–1 ra đồ Rừng Sương, 2–3 đồ Đầm Lầy, từ 4 đồ Núi Lửa; loại Công hay Thủ ngẫu nhiên [đề xuất].
- **Mũ** rơi từ boss Hư Không, 15% mỗi lần [cũ], đồ Núi Lửa bậc 5 [đề xuất].
- Cường hóa, tăng bậc, Thần, phát triển, tiềm ẩn như các món khác. Icon đã có sẵn.
- Mũ và Đai bậc 6 chưa làm.

## 5. Nghề 3 (8b)

- **Điều kiện:** cấp 100, thức tỉnh 5 lần, đã có nghề 2 (bất kỳ hướng nào), **5 Đá Thức Tỉnh** [cũ] của nhánh muốn chọn. Nghề 3 không phụ thuộc hướng nghề 2.
- **30 cấp** [mới]. Lên cấp n tốn **175 × (n − 1)²** Cổ Thư [cũ]: cấp 2 tốn 175, cấp 30 tốn 147.175, đủ 30 cấp tốn 1.497.125. Thiếu thì bù bằng Cổ Thư Toàn Năng.
- Đi đủ 50 tầng bậc 5 được 114.000 Cổ Thư và trung bình 1,9 Đá Thức Tỉnh; từ bậc 10 được 228.000. Vậy khoảng 3 lượt là mở được một nhánh, 7–13 lượt nữa là đủ 30 cấp cho một người.
- **Nguồn khác:**
  - Từ thế giới 6, quái rơi Cổ Thư: thường 3, Tinh anh 30, Thủ lĩnh 300 [cũ], ngẫu nhiên 1 trong 15 nhánh, kể cả khi người hạ đã có nghề 3. Cổ Thư vào túi thợ săn, thợ săn bán cho thị trấn ở Chợ như nguyên liệu [người dùng chốt 23/12/2026], giá 100 vàng một quyển [người dùng chốt]. Cả thị trấn khoảng 18.000 mỗi giờ.
  - Từ thế giới 6, boss Hư Không rơi 1 Đá Thức Tỉnh ngẫu nhiên [cũ, số lượng đề xuất].

Số của 15 nhánh do người dùng chốt [mới]. Cột cuối tính trên giấy ở cấp 30, đánh một mục tiêu, đơn vị là số lần DPS đòn thường. Để so sánh: người có nghề 2 cấp 30 đang ở mức 4 đến 10 lần.

| Nghề | Nhánh – kỹ năng | Tác dụng chính | Thêm khoảng |
|---|---|---|---|
| Chiến binh | Chiến Tướng – Hiệu Lệnh Xung Trận | đồng đội gần +25% ATK trong 10 giây | cả đội +10% |
| | Kiếm Khí Sư – Kiếm Khí Phi Không | đánh xa, 50% bỏ qua DEF và né tránh | quái DEF càng cao càng lợi |
| | Cuồng Phong – Lốc Xoáy Thép | xoáy 3 giây, bỏ qua DEF, nhận ít hơn 40% | +1,7 |
| Cung thủ | Du Ca – Khúc Ca An Bình | mỗi 5 giây đồng đội gần hồi 6% HP, No đủ, Tâm trạng | hồi phục |
| | Độc Xạ – Bình Độc Khói Mù | độc cả vùng 7 giây, quái giảm 25% ATK và né tránh | +1,3 |
| | Huyền Xạ – Huyền Tiễn | ATK +50%, 50% bỏ qua DEF và né tránh | mọi sát thương +50% |
| Pháp sư | Triệu Linh Sư – Linh Thú Song Hành | linh thú lặp lại Lôi tiễn và kỹ năng nghề 2, 80% sát thương | **+5,6** |
| | Ma Hóa Sư – Hóa Thân Dạ Quỷ | đánh gần, Giáp băng dài gấp đôi, quái quanh giảm 25% ATK | phòng thủ |
| | Mộng Yểm Sư – Mộng Yểm Kinh Hồn | đánh cả vùng, quái hoảng loạn 4 giây | +0,7 |
| Hiệp sĩ | Hộ Vệ – Kết Giới Hộ Thân | đồng đội gần nhận ít hơn 25% sát thương trong 10 giây | phòng thủ |
| | Thần Phạt – Thiên Thủ Phán Xét | mỗi 2 giây đánh quanh mình 2,5 lần DPS | +1,3 |
| | Hành Hình – Phán Quyết Bóng Tối | 10 giây ATK +100%, nhận ít hơn 25% | mọi sát thương +30%, thêm +0,6 |
| Sát thủ | Phá Trận Thương – Xuyên Tâm Thương | đánh cả vùng, càng trúng nhiều càng ít bị thương | +1,9 |
| | Vong Linh Thương – Ám Hồn Thương | một đòn 30 lần DPS, quái hoảng loạn 4 giây | +2,8 |
| | Long Kỵ – Long Viêm | phun lửa cả vùng 2 giây | +2,1 |

**Triệu Linh Sư mạnh hơn hẳn** vì mọi chiêu được nhân gần gấp đôi. Mình làm đúng số đã chốt, đo thật rồi báo; muốn giảm thì người dùng quyết.

Luật [đề xuất]:

- Hồi chiêu tính từ lúc hiệu ứng hết, như nghề 2. Riêng Xuyên Tâm Thương tính từ lúc đánh, vì phần giảm sát thương kéo dài 10 giây.
- "Đồng đội ở gần" là trong bán kính 250.
- Boss, Cai Ngục và Chúa Ngục không bị hoảng loạn, như không bị choáng.
- Chi tiết chọn khi làm 8b: chiêu tăng sức tính cả bản thân; đổi nghề 2 thì vẫn giữ nghề 3; Kiếm Khí Sư đánh xa bằng tầm Pháp sư; Kết Giới Hộ Thân dùng khi bản thân hoặc đồng đội ở gần còn dưới 80% HP.
- Đo sức 15 nhánh: `node tools/do-nguc.mjs nghe3` (cấp 30, so với cùng người chỉ có nghề 2).
- Tự học nâng luôn nghề 3 khi đủ Cổ Thư đúng nhánh, không tự chọn nhánh, không tự dùng Cổ Thư Toàn Năng.

## 6. Bí Pháp (8c)

Cây 15 dòng, mỗi dòng 100 cấp [cũ]. Điểm Bí Pháp dùng chung của thị trấn; học cho ai thì người đó tới Học viện nhận [cũ].

| Dòng | Mỗi cấp | Đủ 100 cấp |
|---|---|---|
| HP, ATK, DEF | +0,15% | +15% |
| No đủ, Tâm trạng, Thể lực tối đa | +0,3% | +30% |
| Hao No đủ, Tâm trạng, Thể lực | −0,3% | −30% |
| CRIT, Né tránh | +0,1 điểm % | +10 điểm % |
| Tốc đánh | +0,1% | +10% |
| Tốc chạy | +0,25% | +25% |
| Hồi chiêu kỹ năng 1, kỹ năng 2 | −0,1% | −10% |

- **Giá mỗi cấp** [cũ]: cấp 1–25 tốn 1 điểm, 26–50 tốn 2, 51–75 tốn 4, 76–100 tốn 8. Đủ một dòng 375 điểm, đủ 15 dòng 5.625 điểm mỗi người.
- **Triệu hồi** được Bí Pháp theo bậc người ra [cũ]: Bình thường 2, Hiếm 4, Siêu việt 8, Anh hùng 16, Huyền thoại 36, Tối thượng 80. Thợ săn đang có cũng được tính bù một lần [cũ].
- **Đặt lại** lúc nào cũng được, miễn phí, trả đủ 100% [cũ].
- Chi tiết chọn khi làm 8c: HP, No đủ, Tâm trạng, Thể lực, ATK, DEF cộng chung với % của dòng phụ trang bị rồi mới nhân [người dùng chốt]; CRIT, né tránh cộng trước giới hạn (né vẫn tối đa 50%). +10 và Tối đa mua được bao nhiêu cấp thì mua bấy nhiêu. Người tự tìm đến cũng cho điểm theo bậc [người dùng chốt]. Cho thợ săn rời thị trấn thì điểm đã dùng trả lại đủ.
- ATK, DEF, HP, CRIT và tốc đánh của Bí Pháp có tính vào DPS trên thẻ, vì là chỉ số chứ không phải kỹ năng.

## 7. Màn hình

- **Nút Ngục Sâu** cạnh các nút khu săn, hiện ngay từ thế giới 0. Bấm vào là tới cảnh Ngục, có nền riêng, đổi màu theo 5 cảnh.
- **Bảng Ngục Sâu:** số chìa, chọn bậc, chọn mốc bắt đầu, chọn nhánh Cổ Thư, 4 ô đội, 3 đội hình lưu sẵn, Gợi ý đội, công tắc Tự vào, phần cộng ATK và DEF đang có, nút **Xuống Ngục**. Bên dưới là Thử thách tuần, số Huy hiệu và nút đổi.
- **Đang đánh:** ô trên màn hình hiện bậc, tầng, HP 4 người, đồ đã nhặt, công tắc **Tự động đột kích tầng tiếp**, nút **Đánh tiếp** và **Rút lui**. Xong lượt có bảng tổng kết.
- **Học viện:** dưới ô nghề 2 là ô nghề 3, chọn 1 trong 3 nhánh như nghề 2, có xác nhận.
- **Bí Pháp:** tab Bí Pháp trên thẻ thợ săn, mỗi dòng có cấp, số của cấp hiện tại và nút **+1, +10, Tối đa**. Nút Bí Pháp và Ngục Sâu của Linh hết gạch chéo.
- **Kho:** thêm ngăn Truyền thừa cho Đá Thức Tỉnh và Cổ Thư, chỉ hiện loại đang có.
- Tên nghề trên thẻ đổi thành tên nhánh nghề 3.

## 8. Chưa làm ở đợt này

- Nghề 4; chốt sức boss (chờ đủ nghề 4 như đã dặn).
- Thuộc tính bộ: nên bàn cùng bộ giáp, trang sức bậc 7.
- Vũ khí bậc 7: có nghề 3 rồi thì bàn được trạng thái riêng.
- Thú cưng, Danh vọng, Tiệm thuốc.

## 9. Hình và chữ (làm song song)

**Gemini 1, `thietke/boss-nguc.png`:**

> Vẽ 2 quái trùm pixel art cho một game idle trung cổ hậu tận thế, tự sáng tác, không giống game nào. Một ảnh vuông 1024 × 1024 chia lưới đều 2 cột × 2 hàng. Hàng 1, Cai Ngục: gã cai tù khổng lồ đeo mặt nạ sắt gỉ, tạp dề da, chùm chìa khóa bên hông, tay cầm chùy xích. Hàng 2, Chúa Ngục: vua xương khổng lồ mặc giáp đen vỡ, vương miện sắt, xích quấn quanh người, tay cầm rìu lớn, mắt cháy tím. Mỗi hàng cột trái là tư thế đứng, cột phải là tư thế đang đánh; cùng cỡ, thấy đủ từ đầu tới chân, quay mặt sang trái, nằm gọn trong ô, chừa lề. Viền đậm, ánh sáng từ trên trái, không dùng màu xanh lá trên nhân vật. Nền trơn một màu xanh lá #00FF00, không chữ, không bóng đổ, không kẻ vạch chia ô.

**Gemini 2, `thietke/icon-nghe3.png`:**

> Vẽ 15 icon kỹ năng pixel art cho một game idle trung cổ hậu tận thế, tự sáng tác, không giống game nào. Một ảnh dọc 1024 × 1706 chia lưới đều 3 cột × 5 hàng, mỗi ô một icon nằm giữa, chừa lề, cùng cỡ. Hàng 1, chiến binh: tù và chiến trận với cờ đỏ; luồng kiếm khí trắng hình lưỡi liềm đang bay; cơn lốc xoáy cuốn theo lưỡi thép. Hàng 2, cung thủ: cây đàn lia vàng với nốt nhạc phát sáng; bình độc vỡ tỏa khói tím; mũi tên đen bọc ánh sáng tím. Hàng 3, pháp sư: linh thú nhỏ hình hồ ly phát sáng xanh lam; quỷ đêm có sừng và cánh dơi; đầu lâu khói tím há miệng gào. Hàng 4, hiệp sĩ: vòm kết giới vàng hình tổ ong; nhiều bàn tay ánh sáng vàng xòe ra; rìu hành hình đen rực lửa tím. Hàng 5, sát thủ: ngọn thương đâm xuyên tấm khiên vỡ; ngọn thương bọc hồn ma trắng; đầu rồng đỏ phun lửa. Viền đậm, ánh sáng từ trên trái, không dùng màu xanh lá trên icon. Nền trơn một màu xanh lá #00FF00, không chữ, không khung, không bóng đổ, không kẻ vạch chia ô.

**Gemini 3, `thietke/icon-nguc.png`:**

> Vẽ 6 icon vật phẩm pixel art cho một game idle trung cổ hậu tận thế, tự sáng tác, không giống game nào. Một ảnh 1536 × 1024 chia lưới đều 3 cột × 2 hàng, mỗi ô một icon nằm giữa, chừa lề, cùng cỡ. Hàng 1: chìa khóa sắt lớn có đầu lâu; viên đá thức tỉnh hình thoi màu cam phát sáng, khắc cổ tự; cuốn cổ thư bìa da cũ có khóa đồng. Hàng 2: cuốn cổ thư viền vàng tỏa sáng bảy màu; cuộn giấy bí pháp buộc dây đỏ, chữ phát sáng tím; huy hiệu đồng hình khiên có hai thanh kiếm bắt chéo. Viền đậm, ánh sáng từ trên trái, không dùng màu xanh lá trên icon. Nền trơn một màu xanh lá #00FF00, không chữ, không khung, không bóng đổ, không kẻ vạch chia ô.

**ChatGPT, `thietke/loi-nguc.txt`:**

> Viết lời thoại bong bóng cho thợ săn trong một game idle pixel trung cổ hậu tận thế, tự sáng tác, không giống game nào. Bối cảnh: đội 4 người xuống một ngục sâu 50 tầng, có Cai Ngục và Chúa Ngục. Giọng đời thường, hơi hài, tiếng Việt, xưng "ta", mỗi câu tối đa 28 ký tự, không emoji. Viết 6 nhóm, mỗi nhóm 10 câu, đánh số 1–10: (1) đang đi tới cửa ngục; (2) đang đánh quái trong ngục; (3) vừa qua một tầng, thở phào; (4) gặp Cai Ngục hoặc Chúa Ngục; (5) trúng độc hoặc sắp gục; (6) vừa được truyền thừa nghề 3, tự hào. Chỉ trả về tên nhóm và danh sách đánh số.

## 10. Phần kỹ thuật và kiểm tra

- Số ở `data/nguc.js`, luật ở `logic/nguc.js`, bảng ở `ui/bangnguc.js`; cảnh `ng` là bản đồ riêng trong `VI_TRI` như hai bí cảnh, quái trong tầng dùng lại luật đánh ở `logic/san.js`. Nghề 3 nối vào `logic/hocvien.js` và `logic/chieu.js`; Bí Pháp ở `logic/biphap.js`.
- Bản lưu tăng một phiên bản: `S.ng` (tầng cao nhất từng bậc, đội hình, huy hiệu), `h.n3` (nhánh, cấp), `h.bp` (cấp từng dòng); chìa, Đá Thức Tỉnh, Cổ Thư, Bí Pháp nằm trong `S.kho`. Lượt đang đánh không lưu; tắt game giữa lượt thì trả lại chìa.
- Test logic: số khớp `solieu-moi.js`, chìa, mốc, hồi giữa tầng, rơi đồ đúng nhánh, thử thách tuần, 15 nhánh nghề 3, đổi nghề trả đủ, giá và đặt lại Bí Pháp, chuyển bản lưu cũ. Test màn hình: bảng Ngục, đang đánh, nghề 3, Bí Pháp trên điện thoại, iPad ngang, iPad dọc.
- Cuối đợt đo: đội trung bình ở bậc 0–6, đội mạnh nhất từ bậc 6, sức 15 nhánh nghề 3, thời gian hạ boss Hư Không, boss tuần, boss thế giới.
