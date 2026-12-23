# Đợt 9: Nghề 4 và chốt sức boss

**Trạng thái:** **9a và 9b đã làm** (23/12/2026): nhận nghề, đủ 7 dòng của cây kỹ năng. Dòng nào cũng cần dòng ngay trên cấp 5; nút đã học thì không xét lại. Còn **9c** (đo, chốt sức boss).

**Đo thật ở 9a** (`node tools/do-nguc.mjs nghe4`): dòng 1 và 7 cấp 10, đồ bậc 6 +20 dòng ở giữa, nghề 2 và 3 cấp 30, trung bình 3 cặp nhánh. Số là sát thương so với cùng người chưa có nghề 4, đánh 1 con / 4 con.

| Hướng | Chưa có dòng 7 | Lựa chọn A | Lựa chọn B |
|---|---|---|---|
| Kiếm Thánh | ×1,55 / 1,44 | ×1,41 / 2,31 | ×1,29 / 1,24 |
| Thống Soái (chỉ tính bản thân) | ×1,05 / 1,05 | ×1,10 / 1,10 | ×1,05 / 1,05 |
| Phục Thù Giả | ×1,11 / 1,08 | ×1,16 / 1,11 | ×1,47 / 1,31 |
| Tinh Xạ Thủ | ×1,15 / 1,40 | ×1,25 / 1,66 | ×1,19 / 1,50 |
| Ma Lực Tông Sư | ×1,36 / 1,39 | ×1,76 / 1,78 | ×1,75 / 1,89 |
| Nguyên Tố Sư | ×1,08 / 1,03 | ×1,13 / 1,07 | ×1,16 / 1,15 |
| Thẩm Phán | ×1,05 / 1,05 | ×1,07 / 1,09 | ×1,16 / 1,17 |
| Thánh Tế Sư | ×1,00 | ×1,02 / 0,98 | ×1,00 |
| Chúa Tể | ×1,22 / 1,33 | ×1,37 / 1,58 | ×2,08 / 2,73 |
| Tử Thần Sứ | ×1,13 / 1,23 | ×1,18 / 1,28 | ×1,29 / 1,48 |

Kiếm Ảnh Tùy Thân yếu hơn lúc chưa học khi đánh chậm, nhưng mạnh hơn khi có nhiều tốc đánh. Người dùng chốt 23/12/2026: giữ Kiếm Ảnh giảm 90%, Lôi Cầu Hấp Thu 30% mỗi quả, Hắc Kích thay hẳn nội tại Ảnh Tốc Liên Trảm.

**Đo đủ cây ở 9b** (`node tools/do-nguc.mjs cay`): cả 7 dòng cấp 10, dòng 3 chọn ATK, dòng 5 chọn sát thương chí mạng, đánh 1 con, so với cùng người chưa có nghề 4. Đo lại sau khi mọi % ATK cộng chung.

| Hướng | Thấp nhất | Cao nhất |
|---|---|---|
| Kiếm Thánh, Kiếm Thuật Thành Thạo | ×3,02 | ×3,13 |
| Kiếm Thánh, **Cấm Kiếm** | ×4,19 | ×4,34 |
| Thống Soái, Kiếm Thuật Thành Thạo | ×2,90 | ×3,04 |
| Thống Soái, **Cấm Kiếm** | ×3,47 | ×3,62 |
| Phục Thù Giả | ×1,98 | ×2,70 |
| Tinh Xạ Thủ | ×2,04 | ×2,20 |
| Ma Lực Tông Sư | ×2,87 | ×3,17 |
| Nguyên Tố Sư | ×1,84 | ×2,01 |
| Thẩm Phán | ×1,75 | ×2,27 |
| Thánh Tế Sư | ×1,51 | ×1,92 |
| Chúa Tể | ×2,12 | ×3,30 |
| Tử Thần Sứ | ×1,95 | ×2,16 |

Mục tiêu: thợ săn đã có nghề 2 và nghề 3 học tiếp cây kỹ năng nghề 4, có 10 hướng. Xong thì đo và chốt sức các boss như đã dặn.

Ký hiệu: **[đã chốt]** số và luật người dùng đã điền trong `thietke/nghe4.xlsx` (`SK4` trong `solieu-moi.js`, bảng đầy đủ ở mục Nghề 4 của `GDD.md`), **[đề xuất]** Claude đề xuất, chờ duyệt.

## 0. Các lựa chọn (F người dùng chốt; các mục còn lại làm theo đề xuất)

| | Chuyện | Đề xuất |
|---|---|---|
| A | Nâng nghề 4 bằng gì (trong file còn ghi "chưa chốt") | **Ấn Ký**, vì nghề 2 đủ cấp 30 rồi thì Ấn Ký không còn chỗ dùng. Lên cấp n của một nút tốn **10.000 × n**. |
| B | Mở nghề 4 bằng gì | **500.000 Ấn Ký và 10 Ngọc Truyền Kỳ**. Ngọc là vật phẩm mới, rơi từ Chúa Ngục và hai boss bí cảnh (mục 2). |
| C | ATK +50%, HP +50% của dòng 3 tính thế nào | **Cộng chung** với % dòng phụ, Bí Pháp, thưởng Ngục. **Người dùng chốt 23/12/2026: mọi % ATK, HP, DEF đều vậy**, kể cả hiệu ứng vài giây và của nghề 2, 3. |
| D | Khi nào mở dòng kế | Nút của dòng trên đạt **cấp 5**. |
| E | Tĩnh Tâm Tiễn: "khi thi triển Liên thanh, tạo Tiễn Phục Thù" | **1 mũi mỗi lần dùng** Bắn liên thanh. Nếu mỗi phát 1 mũi thì mạnh gấp 13 lần con số này. |
| F | Cấm Kiếm: "ATK mỗi giây tăng 5 → 50%" | **Đã chốt 23/12/2026: cộng dồn mỗi giây.** Cấp 10, giây cuối của Cuồng nộ (15 giây) được +750%; hết Cuồng nộ thì về 0. |
| G | Vài lựa chọn dòng 7 lệch nhau nhiều (mục 4) | Làm **đúng số đã điền**, đo thật rồi báo như nghề 3. |
| H | Boss đo theo mức nào | Xem mục 5. |

Chia làm 3 lần: **9a** mở nghề 4, cây kỹ năng, dòng 1, 3, 5, 7; **9b** dòng 2, 4, 6; **9c** đo và chốt sức boss.

## 1. Luật chung

- **Điều kiện** [đã chốt]: có nghề 2 và nghề 3, mỗi nghề ít nhất cấp 1. Hai nghề đó đã đòi cấp 100 và thức tỉnh 5 lần.
- Mỗi nghề gốc có **2 hướng**, mỗi người chọn **1 hướng** [đã chốt].
- Cây có **7 dòng**, mỗi dòng **1 nút**, mỗi nút **10 cấp** [đã chốt]. Đủ cây là 70 cấp.

| Dòng | Có gì | Chọn |
|---|---|---|
| 1 | Kỹ năng nghề 4 của hướng | có sẵn khi nhận nghề |
| 2 | Mạnh thêm kỹ năng 1 hoặc 2 | 1 trong 3 |
| 3 | ATK +50% hoặc HP +50% (cấp 10) | 1 trong 2 |
| 4 | Mạnh thêm kỹ năng nghề 2 | tự theo hướng nghề 2 |
| 5 | Sát thương chí mạng +40% hoặc nhận ít hơn 15% sát thương (cấp 10) | 1 trong 2 |
| 6 | Mạnh thêm kỹ năng nghề 3 | tự theo nhánh nghề 3 |
| 7 | Biến đổi kỹ năng nghề 4 | 1 trong 2 |

- Chọn nút và lên cấp đều phải tới Học viện đứng 2 giây, Ấn Ký trả ngay lúc bấm, như nghề 2 [đề xuất].
- **Tự học** nâng các nút đã chọn, từ dòng trên xuống, không tự chọn hướng hay nút [đề xuất].
- Đổi nghề 2 hoặc nghề 3 thì dòng 4, dòng 6 tự đổi sang nút mới và **giữ nguyên cấp** [đề xuất]. Trong lúc chưa nhận nghề 2 hoặc 3 mới thì dòng đó tạm không có tác dụng.
- **Đổi 1 nút trong dòng** 2, 3, 5, 7: 100 đá quý, giữ nguyên cấp [đề xuất].
- **Lệnh Hoàn Nghề 4:** 300 đá quý như nghề 2 và 3, trả đủ Ấn Ký, không trả Ngọc Truyền Kỳ [đề xuất].
- DPS trên thẻ không tính kỹ năng như luật cũ. ATK, HP, sát thương chí mạng của dòng 3 và 5 là chỉ số nên có tính.

## 2. Giá và nguồn [đề xuất]

| | Ấn Ký |
|---|---|
| Nhận nghề 4, có luôn kỹ năng dòng 1 cấp 1 | 500.000 và 10 Ngọc Truyền Kỳ |
| Dòng 1 từ cấp 1 lên 10 | 540.000 |
| Mỗi dòng sau, từ cấp 0 lên 10 | 550.000 |
| **Đủ cả cây** | **4.340.000** |

Để so sánh: nghề 2 từ lúc mở tới cấp 30 tốn 1.115.000 Ấn Ký. Ở thế giới 8 mỗi người kiếm khoảng 115.000 Ấn Ký một giờ (số đo ở Đợt 7), nên:

- Mở nghề 4: khoảng 4 giờ rưỡi.
- Đủ cả cây: khoảng 38 giờ, tính cả lúc mở. Vắng mặt vẫn được Ấn Ký theo tỉ lệ EXP vắng mặt.

**Ngọc Truyền Kỳ:**

| Nguồn | Số viên |
|---|---|
| Chúa Ngục từ bậc 6 | 1 mỗi lần hạ |
| Hạ gục boss tuần Cự Thú Nuốt Trăng | 3 |
| Hạ gục boss thế giới Cổ Thụ Diệt Thế | 5 |

Thị trấn kiếm được 2 đến 3 chìa Ngục mỗi giờ, nên đội hạ được Chúa Ngục thì khoảng 4 giờ đủ 10 viên cho một người. Ngọc nằm ở ngăn Truyền thừa trong Kho, dùng chung cả thị trấn.

## 3. Mười hướng [đã chốt]

Số ghi ở đây là của cấp 10. Trong game chỉ hiện số của cấp đang có. Bảng đủ cả các dòng 2, 4, 6 ở `GDD.md`.

| Nghề | Hướng – kỹ năng | Tác dụng | Dòng 7, lựa chọn A | Dòng 7, lựa chọn B |
|---|---|---|---|---|
| Chiến binh | **Kiếm Thánh** – Thiên Kiếm Giáng | hồi 15 giây, 8.000% DPS lên 1 mục tiêu | Vạn Kiếm Quy Tông: đánh cả vùng, sát thương −25% | Kiếm Ảnh Tùy Thân: thành nội tại, đòn thường 25% tung kiếm, sát thương −90% |
| | **Thống Soái** – Hiệu Triệu Ba Quân | hồi 22,5 giây, đồng đội gần +40% sát thương chí mạng trong 30 giây | Tư Lệnh Dũng Cảm: thêm 40% nữa | Tư Lệnh Kiên Cường: nhận ít hơn 20% sát thương, miễn hiệu ứng xấu |
| Cung thủ | **Phục Thù Giả** – Tiễn Phục Thù | hồi 22,5 giây, trong 10 giây mỗi đòn thường thêm 650% DPS | Báo Thù Kiên Trì: kéo dài thêm 10 giây | Tĩnh Tâm Tiễn: bỏ chiêu, mỗi lần Bắn liên thanh ra 1 mũi mạnh hơn 300% |
| | **Tinh Xạ Thủ** – Mưa Sao Băng | hồi 15 giây, 7 giây, mỗi giây 600% DPS cả vùng | Sao Băng Tấn Công: +15% sát thương, 0,7 giây một nhịp | Sao Suy Nhược: +25% sát thương, quái −15% ATK |
| Pháp sư | **Ma Lực Tông Sư** – Tụ Linh Cầu | mỗi chiêu được tung cho 1 cầu, giữ 5; chiêu của mình tiêu 1 cầu để mạnh hơn 50% | Quá Tải Ma Lực: Lôi tiễn cho thêm 4 cầu, mỗi chiêu tiêu 2 cầu | Lôi Cầu Hấp Thu: không tiêu cầu, mỗi cầu +30% Lôi tiễn |
| | **Nguyên Tố Sư** – Băng Hỏa Song Hành | đòn thường 25% ra lửa 450% DPS một mục tiêu hoặc băng 200% DPS cả vùng | Ma Phép Lực: sát thương +100% | Hợp Nhất Lực: 7 giây, cứ 2 giây 250% DPS quanh mình |
| Hiệp sĩ | **Thẩm Phán** – Ấn Trừng Phạt | đòn thường 25% nhận Ấn, giữ 5 trong 30 giây, mỗi Ấn +2% ATK | Thánh Quang Bộc Phá: đủ 5 Ấn thì nổ 2.000% DPS cả vùng | Trừng Phạt Dâng Trào: mỗi Ấn +4% ATK, đủ 5 Ấn +40% sát thương chí mạng |
| | **Thánh Tế Sư** – Thánh Quang Hộ Thể | hồi 22,5 giây, đồng đội gần có khiên 15% HP trong 7,5 giây | Ánh Sáng Lửa Thánh: đồng đội +10% ATK trong 10 giây | Ánh Sáng của Sự Sống: thêm lớp bảo vệ 15% HP và mỗi giây hồi 2% HP, trong 10 giây |
| Sát thủ | **Chúa Tể** – Ảnh Tốc Liên Trảm | đòn thường 25% chém 5 lần, mỗi lần 80% DPS cả vùng, bỏ qua DEF | Cuồng Kích: sát thương +70% | Hắc Kích: nội tại thành chiêu 5 lần 600% DPS cả vùng, bỏ qua DEF, hồi 10 giây |
| | **Tử Thần Sứ** – Huyết Chú Thương | hồi 15 giây, 2.500% DPS cả vùng, 7 giây quái nhận thêm 15% sát thương chí mạng | Hấp Chú: 7 giây ATK +20%, nhận ít hơn 10% | Tử Địa: 7 giây, mỗi giây 350% DPS cả vùng |

**Cách hiểu những chỗ chữ chưa rõ** [đề xuất]:

- Thiên Kiếm Giáng ghi "3500 → 8000 DPS": hiểu là **3.500% → 8.000% DPS**.
- "ATK kỹ năng" và "sát thương kỹ năng" là một: sát thương của chiêu đó.
- Hồi chiêu tính từ lúc hiệu ứng hết, như nghề 2 và 3. Vì vậy Hiệu Triệu Ba Quân có tác dụng 30 giây trong mỗi 52,5 giây.
- "Đồng đội ở gần" là bán kính 250, tính cả bản thân, không cộng dồn hai người cùng hướng.
- Quả cầu của Tụ Linh Cầu tính chiêu của mọi thợ săn ở gần, kể cả bản thân. Linh thú không cho cầu, không tiêu cầu.
- Nhận Ấn Trừng Phạt mới thì tính lại 30 giây cho tất cả Ấn.
- "Miễn hiệu ứng xấu" của Tư Lệnh Kiên Cường: quái hiện chưa làm choáng thợ săn, nên tạm có nghĩa là không trúng độc ở Ngục và bí cảnh.
- Diệt Ma: +20% lên Thú nhân, +50% lên Ác quỷ và Xác sống (không cộng hai số), không áp dụng lên boss.
- Khiên của các nút không cộng dồn, giữ khiên lớn hơn.
- Thoát Khỏi Nguy Cơ: Thánh Ân đang chạy thì đã miễn nhiễm, nên phần nhận ít hơn sát thương tính **sau khi hết miễn nhiễm**, lâu bằng lúc miễn nhiễm.
- Ánh Sáng Chói Lóa chỉ làm trượt đòn thường, không làm trượt đòn lớn của boss và vòng đỏ ở Ngục.
- Toàn Phong Tốc Xoáy: quay nhanh hơn trong cùng thời gian xoay, nên thêm nhịp chứ không xoay ngắn lại.
- Mọi nút tăng ATK (Cấm Kiếm, Bậc Thầy Khủng Bố, Thiết Kỵ Xung Phong…) cộng chung với % của trang bị [đã chốt]. Hư Không Tiễn cũng vậy, chỉ tính cho phát bắn bỏ qua DEF.
- Tư Thế Sắt Đá khiêu khích mọi quái trừ boss.

## 4. Sức mạnh ước tính (trước khi làm; số đo thật ở đầu trang)

Tính trên giấy, cấp 10, đánh một mục tiêu, đồ bậc 6 +20 dòng ngẫu nhiên (1,5 đến 1,7 giây một đòn thường). Đơn vị là **số lần DPS đòn thường cộng thêm**. Để so sánh: nghề 2 cấp 30 đang ở mức 4 đến 10 lần, nghề 3 thêm khoảng 1 đến 3 lần.

| Hướng | Chưa có dòng 7 | Lựa chọn A | Lựa chọn B |
|---|---|---|---|
| Kiếm Thánh | 5,3 | 4,0 cả vùng | 3,2, đánh càng nhanh càng cao |
| Thống Soái | cả đội khoảng +5% | cả đội khoảng +11% | cả đội khoảng +5%, đỡ đòn |
| Phục Thù Giả | 1,4 | 2,1 | **5,8** |
| Tinh Xạ Thủ | 1,9 cả vùng | 3,1 cả vùng | 2,4 cả vùng |
| Ma Lực Tông Sư | mọi chiêu +50% | mọi chiêu **+100%** | chỉ Lôi tiễn +50% |
| Nguyên Tố Sư | 0,5 | 1,0 | 1,3 |
| Thẩm Phán | ATK +10% | 0,6, có Ánh Sáng Trừng Phạt thì 2,0 | ATK +20%, sát thương chí mạng +40% |
| Thánh Tế Sư | khiên | cả đội ATK +10% khoảng 1/3 thời gian | hồi 20% HP mỗi lần |
| Chúa Tể | 0,6 cả vùng | 1,0 cả vùng | **3,6** cả vùng |
| Tử Thần Sứ | 1,1 cả vùng | 1,1 và ATK +20% khoảng 1/3 thời gian | 2,3 cả vùng |

Những chỗ lệch nhiều:

- **Phục Thù Giả:** B gần gấp 3 lần A.
- **Chúa Tể:** B gấp 3,6 lần A.
- **Ma Lực Tông Sư:** A mạnh hơn B hẳn, và mạnh hơn nhiều so với Nguyên Tố Sư.

**Cấm Kiếm** [đã chốt, cộng dồn]: trong 15 giây Cuồng nộ, ATK tăng dần từ gấp 1 tới gấp 8,5 lần, trung bình gấp 4,75 lần, áp dụng cho cả đòn thường lẫn mọi chiêu. Tính cả lúc chờ hồi, riêng đòn thường kèm Cuồng nộ:

| Dòng 2 của Chiến binh | Đòn thường cả chu kỳ | Các chiêu khác |
|---|---|---|
| Chưa có | 5,1 | như cũ |
| Kiếm thuật thành thạo | 7,4 | như cũ |
| Cấm Kiếm | 11,4 | trung bình gấp 3,2 lần |

Bảng này tính lúc còn nhân riêng. Giờ cộng chung với % của đồ, xem số đo thật ở đầu trang.

**Dòng 3, ATK +50%:** cộng chung với đồ dòng ngẫu nhiên (đang có khoảng +61%) thì ATK thật tăng khoảng 31%; nhân riêng thì đúng 50%.

## 5. Chốt sức boss (9c)

**Đo thử hôm nay**, boss thế giới ở thế giới 10, công tạm 9 triệu, đội 10 người đồ bậc 6 +20, Thần V, phát triển 4, mỗi lượt 5 phút, 2 lần đo mỗi dòng:

| Đội | Máu boss mất mỗi lượt | Số người gục |
|---|---|---|
| Dòng ngẫu nhiên, chưa có nghề 2 | 1–2% | 0 |
| Dòng ngẫu nhiên, nghề 2 cấp 30 | 5–8% | 0 |
| Dòng ngẫu nhiên, nghề 2 và 3 cấp 30 | 14–18% | 0 |
| như trên, đã qua hết Ngục bậc 6–9 | 23–28% | 0 |
| Đủ dòng công, nghề 2 và 3 cấp 30 | 62–68% | 0 |
| như trên, đã qua hết Ngục bậc 6–9 | 81–90% | 0 |

Vậy công tạm quá thấp, và khi có nghề 4 thì máu cũng thấp. Đề xuất cách chốt:

- **Đội chuẩn:** 10 người đồ bậc 6 +20, Thần V, phát triển 4, dòng ngẫu nhiên, nghề 2 và 3 cấp 30, nghề 4 đủ cây, đã qua hết Ngục bậc 6–9.
- **Boss thế giới, ở thế giới 10:** một rễ trúng làm mất khoảng **50% HP** (là số cố định có trừ phòng thủ, không phải % HP, như đã dặn ở boss Hư Không). Máu đặt để đội chuẩn hạ trong khoảng **10 lượt**, tức gần 6 giờ tính cả nghỉ.
- **Máu [đã chốt 24/12/2026]:** boss tuần đặt riêng từng thế giới (`mota/bi-canh.md`), boss thế giới 2.500 tỉ × hệ số (`mota/boss-the-gioi.md`).
- **Công [đã chốt 24/12/2026]:** boss tuần 13 / 53 / 62 / 240 / 258 tỉ ở thế giới 6 → 10, boss thế giới 2,7 tỉ × hệ số.
- **Boss tuần:** đo lại sức công, cũng theo mức 50% HP, với 4 người đội chuẩn ở thế giới 6 (chưa có thưởng Ngục).
- **Boss Hư Không [đã chốt 24/12/2026]:** thế giới 5 giữ nguyên, từ thế giới 6 máu và công riêng từng thế giới (`mota/boss-hu-khong.md`). Kế hoạch lúc đó: giữ số đã chốt ở thế giới 5. Đo xem đội chuẩn đi được tới thế giới mấy rồi báo, không tự đổi.
- **Ngục Sâu:** không đo lại, số đã chốt.

Con số cuối cùng sẽ gửi người dùng xem trước khi ghi vào game.

## 6. Màn hình

- **Học viện:** dưới ô nghề 3 là ô nghề 4. Chưa có thì hiện 2 thẻ hướng để chọn, có xác nhận như nghề 2, 3.
- **Cây kỹ năng:** 7 dòng xếp dọc, dòng chọn 1 trong 3 thì 3 nút nằm ngang, vừa màn 390px. Nút đã chọn sáng lên và ghi cấp; dòng chưa mở thì mờ kèm chữ cần gì. Dòng 4 và 6 chỉ có 1 nút của người đó.
- **Bấm một nút:** hiện tên, tác dụng ở cấp đang có, giá Ấn Ký, nút **Chọn** hoặc **Nâng**, và **Đổi nút**.
- **Thẻ thợ săn, tab Kỹ năng:** thêm ô nghề 4, liệt kê các nút đã chọn và cấp. Tên nghề trên thẻ đổi thành tên hướng nghề 4.
- **Bản đồ:** mỗi hướng một hiệu ứng riêng vẽ bằng code: kiếm khổng lồ rơi, cờ hiệu, mũi tên đỏ, sao băng, cầu mana quay quanh người, lửa và băng, ấn vàng, khiên sáng, vệt chém, đất nguyền rủa. Bật "Giảm hiệu ứng" thì chỉ hiện chữ.
- **Kho:** Ngọc Truyền Kỳ ở ngăn Truyền thừa.

Icon riêng chỉ vẽ cho 10 kỹ năng dòng 1. Các nút còn lại dùng icon của kỹ năng mà nút đó tác động.

## 7. Chưa làm ở đợt này

- Đồ bậc 7, vũ khí bậc 8 (đã làm ở đợt 10).
- Thú cưng, Danh vọng, Tiệm thuốc, Bảng tin làng.

## 8. Hình và chữ (làm song song)

**Gemini, `thietke/icon-nghe4.png`:**

> Vẽ 12 icon pixel art cho một game idle trung cổ hậu tận thế, tự sáng tác, không giống game nào. Một ảnh dọc 1024 × 1366 chia lưới đều 3 cột × 4 hàng, mỗi ô một icon nằm giữa, chừa lề, cùng cỡ. Hàng 1: thanh kiếm ánh sáng khổng lồ cắm từ trời xuống; lá cờ hiệu đỏ viền vàng tung bay trên ngọn giáo; mũi tên đỏ rực bọc lửa máu. Hàng 2: ba ngôi sao băng rơi chéo có đuôi sáng; năm quả cầu mana xanh lam xếp vòng tròn; ngọn lửa đỏ và tinh thể băng xanh lam xoắn vào nhau. Hàng 3: con dấu vàng hình cán cân phát sáng; tấm khiên ánh sáng trắng vàng có đôi cánh; năm vệt chém tím chồng lên nhau. Hàng 4: ngọn thương đỏ sẫm cắm xuống mặt đất nứt; viên ngọc nhiều mặt màu cam hồng tỏa hào quang; hình cây kỹ năng gồm các ô tròn vàng nối nhau. Viền đậm, ánh sáng từ trên trái, không dùng màu xanh lá trên icon. Nền trơn một màu xanh lá #00FF00, không chữ, không khung, không bóng đổ, không kẻ vạch chia ô.

**ChatGPT, `thietke/loi-nghe4.txt`:**

> Viết lời thoại bong bóng cho thợ săn trong một game idle pixel trung cổ hậu tận thế, tự sáng tác, không giống game nào. Bối cảnh: thợ săn kỳ cựu vừa bước lên bậc nghề cao nhất, có chiêu thức truyền kỳ. Giọng đời thường, hơi hài, tiếng Việt, xưng "ta", mỗi câu tối đa 28 ký tự, không emoji. Viết 3 nhóm, mỗi nhóm 10 câu, đánh số 1–10: (1) vừa nhận nghề mới, tự hào; (2) đang tung chiêu mạnh nhất; (3) được đồng đội tăng sức hoặc che chở, biết ơn. Chỉ trả về tên nhóm và danh sách đánh số.

## 9. Phần kỹ thuật và kiểm tra

- Số ở `data/kynang.js` (`SK4`, `N4`), chữ ở `data/thosan.js`, luật học ở `logic/hocvien.js`, chiêu ở `logic/chieu.js`, cây kỹ năng ở file mới `ui/bangnghe4.js`.
- Bản lưu tăng một phiên bản: `h.n4` (hướng, nút đã chọn và cấp của 7 dòng). Ngọc Truyền Kỳ nằm trong `S.kho`.
- Test logic: số khớp `solieu-moi.js`, điều kiện và giá, mở dòng, đổi nút, hoàn nghề trả đủ, đổi nghề 2 và 3 giữ cấp, 10 kỹ năng và 45 nút dòng 2, 4, 6 đều có tác dụng, chuyển bản lưu cũ. Test màn hình: chọn hướng, cây kỹ năng, thẻ thợ săn trên điện thoại, iPad ngang, iPad dọc.
- Thêm phần đo nghề 4 vào `tools/do-nguc.mjs` và đội chuẩn mới vào `tools/do-boss.mjs`.
