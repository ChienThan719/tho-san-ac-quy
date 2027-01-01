# Thợ Săn Ác Quỷ: bản thiết kế game (GDD)

Bản này mô tả lại game cũ **Thị trấn Thợ Săn** (repo `ChienThan719/thi-tran-tho-san`, commit `53700e0`) để làm lại từ đầu mà vẫn giữ ý tưởng.
- **Số liệu mới** đã chốt khi làm lại nằm trong `solieu-moi.js` và **được ưu tiên** hơn số cũ.
- **Số liệu chính xác** (giá, tỉ lệ, chỉ số, tên, lời thoại) nằm trong `solieu-cu.js`. File này trích tự động từ code cũ, có 311 bảng và giữ nguyên giá trị. Khi làm lại, **lấy số từ đó, không tự đổi**. Muốn đổi thì đề xuất rồi chờ người dùng duyệt.
- **Tên bảng** trong ngoặc (ví dụ `ZONES`) là tên trong `solieu-cu.js`, dùng để tra cứu.
- **Ký hiệu đánh dấu:** ⭐ = cốt lõi, làm trước. ◻ = làm sau, có thể bỏ hoặc gộp.

## 1. Tổng quan

- **Thể loại:** idle quản lý thị trấn. Người chơi không điều khiển trực tiếp. Thợ săn tự đi săn, tự ăn, nghỉ, mua đồ. Người chơi xây thị trấn, rèn đồ, dạy kỹ năng và ra lệnh khi cần.
- **Phong cách:** pixel, nhìn từ trên xuống nghiêng. Không khí trung cổ hậu tận thế, tông hơi u ám.
- **Thiết bị:** chơi trên iPad là chính. Phải đẹp trên cả điện thoại 390px và iPad, giao diện tối.
- **Nguyên bản:** phải hoàn toàn tự sáng tác. Không chép tên, hình, chữ hay cốt truyện của game khác.
- **Ngôn ngữ:** tiếng Việt. Số viết theo kiểu Việt Nam: "1,5" và "1.000".
- **Vòng chơi chính:**
  1. Thợ săn săn quái và nhận vàng, kinh nghiệm, nguyên liệu.
  2. Thợ săn tiêu vàng ở công trình (ăn, nghỉ, mua đồ). Thị trấn nhận thưởng săn quái.
  3. Người chơi nâng công trình, rèn đồ, mở khu mới.
  4. Thợ săn mạnh hơn, săn được quái khó hơn, rồi lên bậc thế giới.

## 2. Thợ săn ⭐

- **Nghề gốc** (`CLS`): Chiến binh, Cung thủ, Pháp sư, Hiệp sĩ, Sát thủ. Mỗi nghề có tầm đánh và chỉ số cộng riêng.
- **Chỉ số:** HP, ATK, DEF, tốc đánh, tốc chạy, chí mạng, né tránh. Sát thương = `atk × 1000 / (1000 + DEF quái)`.
- **Nhu cầu** (`SVC`, `NEEDB`): mỗi nhu cầu đi kèm một công trình.

  | Nhu cầu | Công trình |
  |---|---|
  | HP | Điện thờ |
  | No đủ | Quán ăn |
  | Tâm trạng | Quán rượu |
  | Thể lực | Nhà trọ |

  Thợ săn tự đi tới công trình khi nhu cầu thấp.
- **Tính cách** (`TRAITS`): mỗi người có 1 tính cách. Đổi được bằng thuốc tính cách.
- **Bậc phẩm chất** (`TIERS`): Bình thường, Hiếm, Siêu việt, Anh hùng, Huyền thoại, Tối thượng. Cấp tối đa và triệu hồi theo bậc. Có tự đến mỗi 10 phút và Phòng chờ (50 chỗ).
- **Điểm chỉ số (xong 22/12/2026, số như game cũ):** lúc mới đến, thợ săn được chia ngẫu nhiên 0–24 điểm vào 10 chỉ số, tối đa 3 điểm mỗi chỉ số.
  - Mỗi điểm: HP, No đủ, Tâm trạng, Thể lực, ATK, DEF, Tốc đánh +10%; CRIT, Né tránh +1%; Sát thương chí mạng +5%.
  - Tổng điểm quyết định bậc: 0 Bình thường, 5 Hiếm, 10 Siêu việt, 15 Anh hùng, 20 Huyền thoại, 25 Tối thượng.
  - **Tinh thể cộng điểm:** cho người từ 20 điểm trở lên rời đi thì nhận 1 viên. Có tinh thể thì mới hiện dấu + trước mỗi chỉ số, bấm + để nâng. Mỗi viên cộng 1 điểm vào chỉ số tự chọn, tối đa 4 điểm mỗi chỉ số (40 điểm mỗi người). Rương ngày cho 2 viên (đợt 12), điểm danh ngày 6 cho 3 viên (đợt 13). Nguồn khác của game cũ, làm khi tới hệ thống đó: khách ghé (1–2 viên), mã quà.
- **Sức chứa thị trấn (mới):** 4 + 2 × cấp Tòa thị chính, tức 4 người lúc đầu và 18 người ở cấp 7.
- **Nghề 2** (`J2`): 15 hướng, mỗi nghề gốc có 3 hướng. Mở bằng 100.000 Ấn Ký ở Học viện (cấp 100, thức tỉnh 5 lần). Lệnh Hoàn Nghề 300 đá quý: bỏ nghề, trả lại đủ Ấn Ký.
  Mỗi hướng có 1 kỹ năng riêng. Các số ghi dạng cấp thấp nhất → cấp cao nhất. Số liệu dạng bảng ở `solieu-moi.js`. Bảng dưới là **bản mới**; tên hướng giữ như game cũ, tác dụng đổi theo bộ kỹ năng mới (có nhắc tới Ánh sáng thần, Chém vòng cung).

  | Nghề gốc | Hướng – Kỹ năng | Loại | Tác dụng |
  |---|---|---|---|
  | Chiến binh | Song Kiếm Khách – **Song Thủ Kiếm** | nội tại | Mỗi đòn thường có thêm 1 đòn tay trái gây 30,7% → 80% sát thương của đòn gốc. |
  | Chiến binh | Huyết Ma – **Vòng Tử Khí** | hồi 15 → 11,7 giây | 950% → 2400% DPS lên 1 mục tiêu, bỏ qua né tránh, hồi HP bằng 62% → 120% sát thương gây ra. |
  | Chiến binh | Cuồng Chiến Sĩ – **Búa Nghiền Đất** | nội tại | 15,5% → 30% tỉ lệ gây 42% → 100% DPS cả vùng, bỏ qua DEF. |
  | Cung thủ | Ưng Nhãn – **Vạn Tiễn** | hồi 20 → 15 giây | 5 đợt, mỗi đợt 176% → 350% DPS cả vùng. |
  | Cung thủ | Thần Xạ – **Xuyên Tâm Tiễn** | hồi 15 → 10,9 giây | 1055% → 2650% DPS, bỏ qua né tránh, choáng 2,5 giây. |
  | Cung thủ | Linh Cung Sư – **Gọi Chu Tước** | nội tại | 35% tỉ lệ gây 200% → 500% DPS; quái trúng nhận thêm 3,4% → 15% sát thương trong 3 giây. Chờ 2 giây giữa 2 lần. |
  | Pháp sư | Đạo Trưởng – **Băng Phong Bão** | hồi 20 → 15 giây | 3 đợt, mỗi đợt 247% → 450% DPS cả vùng, quái trúng −50% tốc đánh trong 3 giây. |
  | Pháp sư | Tà Thuật Sư – **Thạch Nguyền** | hồi 15 → 10,9 giây | 950% → 2400% DPS, bỏ qua né tránh, hóa đá 2,08 → 4,4 giây. |
  | Pháp sư | Viêm Đế – **Hỏa Vũ Thiên Thạch** | hồi 20 → 15 giây | 1017% → 1800% DPS cả vùng. |
  | Hiệp sĩ | Thánh Kỵ Sĩ – **Thánh Ân** | hồi 20 → 15 giây | Miễn nhiễm sát thương 3,1 → 6 giây, mỗi giây hồi 6,2% → 12% HP. |
  | Hiệp sĩ | Ngân Giáp Vệ – **Ngân Nhận** | nội tại | ATK +9,7% → 30%. Ánh sáng thần đánh 2 đòn, đòn thêm gây 25,2% → 60% sát thương của đòn gốc. |
  | Hiệp sĩ | Hắc Hiệp Sĩ – **Hắc Nhận** | nội tại | Đòn thường lan 9,7% → 30% ATK ra quái quanh mục tiêu; quái trúng nhận thêm 3,3% → 12% sát thương trong 4 giây. |
  | Sát thủ | Thiết Kỵ – **Chiến Mã Xung Phong** | nội tại | Cưỡi ngựa, sát thương nhận −8,4% → −20%. Chém vòng cung đánh thêm 1 đòn gây 25,2% → 60% sát thương của đòn gốc. |
  | Sát thủ | Ảnh Thương Khách – **Ảnh Tập** | hồi 15 → 10,9 giây | 1050% → 2500% DPS, bỏ qua né tránh, choáng 2,5 giây. |
  | Sát thủ | Thương Thánh – **Toàn Phong Thương** | nội tại | 25% tỉ lệ xoay 2 giây, mỗi 0,4 giây gây 22% → 80% DPS cả vùng, bỏ qua DEF. Chờ 2 giây giữa 2 lần. |
- **Nghề 3** (`J3`): 15 nhánh. **Mở bằng Đá Thức Tỉnh, nâng cấp bằng Cổ Thư** (xem "Vật phẩm nâng cấp mới" ở mục 5).
  Mỗi nhánh có 1 kỹ năng riêng. Số ghi dạng cấp thấp nhất → cấp cao nhất. Bảng dưới là **bản mới** (đổi theo bộ kỹ năng mới); số liệu dạng bảng ở `solieu-moi.js`.

  | Nghề gốc | Nhánh – Kỹ năng | Loại | Tác dụng |
  |---|---|---|---|
  | Chiến binh | Chiến Tướng – **Hiệu Lệnh Xung Trận** | hồi 20 → 15 giây | Đồng đội ở gần +13,4% → 25% ATK trong 10 giây, không cộng dồn. |
  | Chiến binh | Kiếm Khí Sư – **Kiếm Khí Phi Không** | nội tại | Đòn thường thành đánh xa, 15,2% → 50% tỉ lệ bỏ qua DEF và né tránh. |
  | Chiến binh | Cuồng Phong – **Lốc Xoáy Thép** | hồi 20 → 15 giây | Trong 3 giây, cứ 0,25 giây gây 134% → 250% DPS lên quái xung quanh, bỏ qua DEF. Sát thương nhận khi thi triển giảm 40%. |
  | Cung thủ | Du Ca – **Khúc Ca An Bình** | nội tại | Mỗi 5 giây, đồng đội ở gần hồi 1,65% → 6% HP, No đủ và Tâm trạng, không cộng dồn. |
  | Cung thủ | Độc Xạ – **Bình Độc Khói Mù** | hồi 20 → 15 giây | Trong 7 giây, cứ 0,5 giây gây 84% → 200% DPS diện rộng, bỏ qua né tránh và DEF. Quái trúng −10,5% → 25% né tránh và ATK, không cộng dồn. |
  | Cung thủ | Huyền Xạ – **Huyền Tiễn** | nội tại | ATK +15,2% → 50%. Đòn thường và liên đòn có 15,2% → 50% tỉ lệ bỏ qua né tránh và DEF. |
  | Pháp sư | Triệu Linh Sư – **Linh Thú Song Hành** | nội tại | Linh thú lặp lại Lôi tiễn và kỹ năng nghề 2 của chủ với 100% xác suất, gây 36,5% → 80% sát thương gốc. |
  | Pháp sư | Ma Hóa Sư – **Hóa Thân Dạ Quỷ** | nội tại | Đòn thường thành cận chiến, thời gian duy trì của Giáp băng ×2, quái xung quanh −13,4% → 25% ATK. |
  | Pháp sư | Mộng Yểm Sư – **Mộng Yểm Kinh Hồn** | hồi 20 → 15 giây | 315% → 750% ATK lên quái quanh mục tiêu; quái trúng hoảng loạn (bỏ chạy, không đánh) 1,1 → 4 giây. |
  | Hiệp sĩ | Hộ Vệ – **Kết Giới Hộ Thân** | hồi 20 → 15 giây | Trong 10 giây, đồng đội ở gần nhận ít hơn 13,4% → 25% sát thương, không cộng dồn. |
  | Hiệp sĩ | Thần Phạt – **Thiên Thủ Phán Xét** | nội tại | Mỗi 2 giây đánh quái xung quanh bằng 2,5 lần DPS, 12,3% → 50% tỉ lệ bỏ qua DEF và né tránh. |
  | Hiệp sĩ | Hành Hình – **Phán Quyết Bóng Tối** | hồi 30 → 22,5 giây | Trong 10 giây: nhận ít hơn 25% sát thương, ATK +42% → 100%, mỗi giây có 20,5% → 35% tỉ lệ đánh 400% ATK bỏ qua DEF và né tránh. |
  | Sát thủ | Phá Trận Thương – **Xuyên Tâm Thương** | hồi 15 → 10,9 giây | 940% → 2100% DPS diện rộng; mỗi quái trúng làm giảm 4,2% → 10% sát thương phải nhận (tối đa 3 lần, kéo dài 10 giây). |
  | Sát thủ | Vong Linh Thương – **Ám Hồn Thương** | hồi 15 → 10,9 giây | 970% → 3000% DPS, bỏ qua né tránh, quái hoảng loạn 1,1 → 4 giây. |
  | Sát thủ | Long Kỵ – **Long Viêm** | hồi 20 → 15 giây | Trong 2 giây, cứ 0,4 giây gây 207% → 700% DPS diện rộng; lúc phun lửa không bị ngắt. |
- **Cấp tối đa:** kỹ năng 1–3 là 2 + 2 × cấp Học viện (không quá 10, 5, 10); **nghề 2 và nghề 3 đều 30 cấp** (người dùng chốt 23/12/2026). Thời gian hồi tính từ lúc hiệu ứng hết. Boss không bị choáng, hóa đá, nhưng vẫn bị giảm tốc đánh. **Ấn Ký:** người cấp 100, thức tỉnh 5 lần thì cứ 100 EXP đổi 1 Ấn Ký của riêng người đó.
- **Kỹ năng:** học ở Học viện, có tự học. Mỗi nghề có 3 kỹ năng:
  - **Kỹ năng 1:** chủ động, 10 cấp.
  - **Kỹ năng 2:** chủ động, 5 cấp.
  - **Kỹ năng 3:** bị động (luôn có tác dụng, không có thời gian hồi), 10 cấp.

  Cả 3 kỹ năng đều là **thay đổi so với game cũ**. Game cũ có kỹ năng 1 là đòn chủ động, kỹ năng 2 là nội tại, kỹ năng 3 là chiêu lớn có thời gian hồi dài. Các số dưới đây ghi dạng **cấp 1 → cấp tối đa**. Giá trị ở các cấp giữa tăng đều. Số liệu dạng bảng ở `solieu-moi.js`.

  | Nghề | Kỹ năng 1 (10 cấp) | Kỹ năng 2 (5 cấp) | Kỹ năng 3 bị động (10 cấp) |
  |---|---|---|---|
  | Chiến binh | **Cuồng nộ**: hồi 15 → 10,9 giây. Tốc đánh ×2,38 → ×4 trong 10 → 15 giây, sát thương đòn thường +10% → +100%. | **Thét xông trận**: hồi 16 → 11,7 giây. Trong 7 giây, mỗi đòn đánh tiếp theo có 18% → 30% tỉ lệ làm choáng địch 3 giây. | **Khát Máu**: đòn thường hồi HP bằng 2% → 6% sát thương gây ra. Khi HP dưới 50%, ATK +10% → 30%. |
  | Cung thủ | **Bắn liên thanh**: hồi 6 → 4,5 giây. Bắn 4 → 13 phát, mỗi phát 143% → 134% ATK. | **Tránh né**: hồi 16 → 12,1 giây. Né tránh +20% → +32% trong 7 giây. | **Thiện Xạ**: đòn thường có 10% → 25% bắn thêm 1 mũi tên 100% ATK. Tầm đánh +10 → +30. |
  | Pháp sư | **Lôi tiễn**: hồi 6 → 5,4 giây. Đánh diện rộng 1 → 5 lần, mỗi lần 300% → 240% ATK. | **Giáp băng**: hồi 16 → 14,4 giây. Trong 7 giây, kẻ nào đánh trúng thì bị giảm tốc đánh 30% → 50% trong 5 giây. | **Ma Lực**: sát thương kỹ năng +10% → 40%. Quái đang bị giảm tốc đánh nhận thêm 10% → 20% sát thương. |
  | Hiệp sĩ | **Ánh sáng thần**: hồi 8 → 5,7 giây. Đánh diện rộng 430% → 1600% ATK. | **Lá chắn**: hồi 16 → 11,4 giây. DEF +36% → +60% trong 7 giây. | **Kiên Thủ**: HP +10% → 30%. 10% → 20% cơ hội chặn một nửa sát thương của một đòn. |
  | Sát thủ | **Chém vòng cung**: hồi 6 giây ở mọi cấp. Đánh diện rộng 300% → 1200% DPS. | **Tập trung**: hồi 16 → 10,8 giây. CRIT +12% → +20% trong 7 giây. | **Sát Ý**: sát thương chí mạng +20% → 60%. Mỗi lần chí mạng, tốc đánh +3% → 6% trong 3 giây, cộng dồn tối đa 3 lần. |

  - **Vượt giới hạn:** né tránh và CRIT cộng thêm từ kỹ năng **không bị tính vào giới hạn**. Game cũ giới hạn né tránh 50% và CRIT 100%. Phần cộng từ kỹ năng được cộng sau khi đã áp giới hạn.
- **Nghề 4** (cây kỹ năng; nhận nghề tốn 500.000 Ấn Ký và 10 Ngọc Truyền Kỳ, lên cấp n của một nút tốn 10.000 × n Ấn Ký, luật ở `NGHE4_LUAT` trong `solieu-moi.js`). Nguồn: `thietke/nghe4.xlsx` (người dùng điền). Số liệu dạng bảng: `SK4` trong `solieu-moi.js`.
 - Mỗi nghề gốc có **2 hướng** nghề 4; mỗi thợ săn chỉ chọn **1 hướng**.
 - Điều kiện học: nghề 2 và nghề 3 đều ít nhất cấp 1. Nghề 4 là cây riêng, không đi tiếp từ nhánh nghề 3.
 - Cây có 7 dòng, số nút mỗi dòng: 1 – 3 – 2 – 3 – 2 – 3 – 2. **Mỗi dòng chỉ chọn 1 nút.** Mọi nút 10 cấp. Số ghi dạng cấp 1 → cấp 10.
 - Dòng 1: kỹ năng nghề 4 (riêng từng hướng). Dòng 7: 2 lựa chọn biến đổi kỹ năng nghề 4 (riêng từng hướng).
 - Dòng 2, 4, 6: chung cho cả 2 hướng của một nghề. Dòng 4 **tự theo hướng nghề 2**, dòng 6 **tự theo nhánh nghề 3** của thợ săn (không chọn).
 - Dòng 3 và 5: giống nhau ở mọi nghề:
  - Dòng 3: **ATK tăng 23 → 50%** hoặc **HP tăng 23 → 50%**.
  - Dòng 5: **Sát thương chí mạng + 13 → 40%** hoặc **Sát thương phải nhận giảm 6 → 15%**.

 **Chiến binh**

 | | Hướng 1: **Kiếm Thánh** | Hướng 2: **Thống Soái** |
 |---|---|---|
 | Dòng 1 – kỹ năng nghề 4 | **Thiên Kiếm Giáng** (10 cấp, hồi 20 → 15 giây): triệu hồi kiếm tấn công đơn với sát thương 3500 → 8000 DPS | **Hiệu Triệu Ba Quân** (hồi 30 → 22,5 giây 10 cấp): sát thương chí mạng của đồng đội xung quanh tăng 13 → 40% trong vòng 30 giây |
 | Dòng 7 – lựa chọn A | **Vạn Kiếm Quy Tông**: ATK kỹ năng Thiên Kiếm Giáng giảm 70 → 25%. Thay đổi thành kỹ năng tấn công diện rộng, tấn công nhiều mục tiêu trong phạm vi. | **Tư Lệnh Dũng Cảm**: Hiệu Triệu Ba Quân áp dụng dũng cảm cho đồng minh xung quanh trong vòng 30 giây. Dũng cảm làm tăng 13 → 40% sát thương chí mạng đồng đội. |
 | Dòng 7 – lựa chọn B | **Kiếm Ảnh Tùy Thân**: ATK kỹ năng Thiên Kiếm Giáng giảm 90%. Khi tấn công thường, với 16 → 25% xác suất thay đổi thành kỹ năng được phát động | **Tư Lệnh Kiên Cường**: Khi nhận hiệu ứng Hiệu Triệu Ba Quân, thêm hiệu ứng miễn nhiễm CC và hiệu ứng giảm 11 → 20% sát thương phải nhận |

 Dòng 2, 4, 6 (chung cho cả 2 hướng):

 | Dòng | Nút | Điều kiện | Tác dụng |
 |---|---|---|---|
 | 2 | **Kiếm thuật thành thạo** | chọn 1 trong 3 | Khi thi triển Cuồng nộ, lượng tăng sát thương tấn công thường tăng thêm 10 → 100% |
 | 2 | **Cấm Kiếm** | chọn 1 trong 3 | Khi thi triển Cuồng nộ, không tăng sát thương tấn công thường nhưng ATK mỗi giây tăng 5 → 50%, cộng dồn tới hết Cuồng nộ |
 | 2 | **Thiết Giáp Thân** | chọn 1 trong 3 | Trong thời gian duy trì Thét Xông Trận, sát thương phải nhận của người thi triển giảm 11 → 20% |
 | 4 | **Vũ Điệu Kiếm** | nghề 2: Song Kiếm Khách | Khi học Vũ Khí Đôi, có 6 → 15% xác suất kích hoạt Vũ Điệu Kiếm khi tấn công thường. Khi thi triển Vũ Điệu Kiếm thêm 5 lần sát thương tấn công thường. |
 | 4 | **Giáp Tử Thần** | nghề 2: Huyết Ma | Khi Vòng tử khí đánh trúng đích, tạo ra một lá chắn bằng 11,5 → 25% HP tối đa của người thi triển trong vòng 5 giây. |
 | 4 | **Cú Đánh Tập Trung** | nghề 2: Cuồng Chiến Sĩ | Phạm vi tấn công của Búa Nghiền Đất giảm 50%, sát thương kỹ năng +5 → 50% |
 | 6 | **Tiếng Thét Vô Tận** | nghề 3: Chiến Tướng | thời gian duy trì Hiệu Lệnh Xung Trận tăng 6 → 15 giây |
 | 6 | **Vết Thương Hở** | nghề 3: Kiếm Khí Sư | Khi đòn tấn công bỏ qua phòng thủ và né tránh của Kiếm Khí Sư trúng đích, áp dụng debuff Vết thương hở trong 1 giây. Debuff Vết thương hở làm tăng sát thương phải chịu thêm 5 → 15% |
 | 6 | **Cơn Lốc Nặng Nề** | nghề 3: Cuồng Phong | ATK kĩ năng Lốc Xoáy Thép tăng 14 → 50% |

 **Cung thủ**

 | | Hướng 1: **Phục Thù Giả** | Hướng 2: **Tinh Xạ Thủ** |
 |---|---|---|
 | Dòng 1 – kỹ năng nghề 4 | **Tiễn Phục Thù** (hồi 30 → 22,5 giây 10 cấp): Trong vòng 10 giây khi tấn công thường, có 100% cơ hội để thi triển Tiễn Phục Thù. Tiễn Phục Thù gây một cú đánh đơn với sát thương bằng 290 → 650% DPS của bản thân | **Mưa Sao Băng** (hồi 20 → 15 giây, 10 cấp): Trong vòng 7 giây, tấn công diện rộng mỗi 1 giây với sát thương bằng 240 → 600% DPS của bản thân. |
 | Dòng 7 – lựa chọn A | **Báo Thù Kiên Trì**: Thời gian duy trì Tiễn Phục Thù tăng 1 → 10 giây | **Sao Băng Tấn Công**: sát thương kỹ năng Mưa Sao Băng +6 → 15%. Chu kỳ tấn công giảm xuống 0,7 giây. |
 | Dòng 7 – lựa chọn B | **Tĩnh Tâm Tiễn**: Không thể sử dụng kỹ năng Tiễn Phục Thù nhưng khi thi triển Liên thanh, tạo Tiễn Phục Thù với sát thương kỹ năng tăng 120 → 300% | **Sao Suy Nhược**: ATK kỹ năng Mưa Sao Băng +7 → 25%. ATK của kẻ địch trong phạm vi giảm 6 → 15%. |

 Dòng 2, 4, 6 (chung cho cả 2 hướng):

 | Dòng | Nút | Điều kiện | Tác dụng |
 |---|---|---|---|
 | 2 | **Ba Mũi Tên** | chọn 1 trong 3 | sát thương kỹ năng Liên thanh +7 → 25%. Tổng lượng sát thương kỹ năng Liên thanh được chia đều cho 3 phát. |
 | 2 | **Nạp Đạn Nhanh** | chọn 1 trong 3 | Khi thi triển Liên thanh, có 15 → 33% tỉ lệ tái thi triển. |
 | 2 | **Thân Ảnh Hư Không** | chọn 1 trong 3 | Trong thời gian duy trì Tránh né, sát thương phải nhận giảm 1 → 10% |
 | 4 | **Mưa Chết Chóc** | nghề 2: Ưng Nhãn | sát thương chí mạng của kỹ năng Vạn Tiễn tăng 26 → 80% |
 | 4 | **Cú Bắn Chính Xác** | nghề 2: Thần Xạ | sát thương kỹ năng Xuyên Tâm Tiễn +13 → 40% |
 | 4 | **Chu Tước Trưởng Thành** | nghề 2: Linh Cung Sư | sát thương kỹ năng Gọi Chu Tước +55 → 100% |
 | 6 | **Thánh Ca Bảo Vệ** | nghề 3: Du Ca | Lượng hồi HP của Khúc Ca An Bình tăng 0,5 → 5% |
 | 6 | **Độc Thần Kinh** | nghề 3: Độc Xạ | sát thương kỹ năng Bình Độc Khói Mù +7,5 → 30%. Lượng giảm né tránh tăng 5% |
 | 6 | **Hư Không Tiễn** | nghề 3: Huyền Xạ | Khi kích hoạt đòn tấn công bỏ qua phòng thủ và né tránh của Huyền Tiễn, ATK của phát bắn đó tăng 14 → 50% |

 **Pháp sư**

 | | Hướng 1: **Ma Lực Tông Sư** | Hướng 2: **Nguyên Tố Sư** |
 |---|---|---|
 | Dòng 1 – kỹ năng nghề 4 | **Tụ Linh Cầu** (10 cấp): Khi một thợ săn thi triển skill, nhận được 1 quả cầu mana. Quả cầu mana duy trì trong 30 giây, và có thể sở hữu tối đa 5 Quả cầu. Khi thi triển kỹ năng, sử dụng 1 quả cầu mana để tăng ATK kỹ năng lên 14 → 50% | **Băng Hỏa Song Hành** (10 cấp): Khi tấn công thường, có 25% cơ hội để thi triển Băng Hỏa Song Hành để hoặc gây một cú đánh lửa đơn với sát thương bằng 180 → 450% DPS, hoặc đòn tấn công diện rộng băng với sát thương bằng 83 → 200% của DPS |
 | Dòng 7 – lựa chọn A | **Quá Tải Ma Lực**: Khi thi triển Lôi Tiễn, có 55 → 100% tỉ lệ nhận thêm 1 → 4 Quả cầu Mana. Khi thi triển Kỹ năng tiêu thụ Quả cầu mana, tiêu thụ tối đa 2 Quả cầu mana, và có thể tăng sát thương kỹ năng | **Ma Phép Lực**: ATK kỹ năng của Băng Hỏa Song Hành +46 → 100% |
 | Dòng 7 – lựa chọn B | **Lôi Cầu Hấp Thu**: Hiệu ứng tiêu thụ Quả cầu Mana biến mất, nhưng tăng 3 → 30% ATK kỹ năng Lôi tiễn với mỗi 1 Quả cầu Mana đang có. | **Hợp Nhất Lực**: Khi thi triển Băng Hỏa Song Hành, áp dụng buff Ngọn lửa băng cho bản thân trong vòng 7 giây. Ngọn lửa băng sẽ gây sát thương diện rộng cho kẻ thù xung quanh với sát thương bằng 115 → 250% DPS mỗi 2 giây. |

 Dòng 2, 4, 6 (chung cho cả 2 hướng):

 | Dòng | Nút | Điều kiện | Tác dụng |
 |---|---|---|---|
 | 2 | **Sét Đánh Chí Mạng** | chọn 1 trong 3 | Khi thi triển Lôi tiễn, thêm cho bản thân buff xác suất CRIT tăng 5,5 → 10% trong vòng 12 giây |
 | 2 | **Cột Thu Lôi** | chọn 1 trong 3 | Thi triển Lôi tiễn tập trung vào mục tiêu đang bị tấn công. sát thương kỹ năng +3,7 → 10% |
 | 2 | **Khiên Băng** | chọn 1 trong 3 | Khi thi triển Giáp Băng, tạo lớp bảo vệ bằng 11,5 → 25% HP tối đa của kẻ thi triển. Lớp bảo vệ này duy trì trong thời gian duy trì Giáp Băng |
 | 4 | **Bão Tuyết Dữ Dội** | nghề 2: Đạo Trưởng | Khi thi triển Băng Phong Bão, với tỉ lệ 24 → 60% tấn công diện rộng thêm 3 lần |
 | 4 | **Lời Nguyền Cao Cấp** | nghề 2: Tà Thuật Sư | sát thương kỹ năng Thạch Nguyền +12 → 30%. Thời gian duy trì hóa đá tăng 2 giây |
 | 4 | **Cụm Sao Chổi** | nghề 2: Viêm Đế | Khi thi triển Hỏa Vũ Thiên Thạch, thêm 3 lần tấn công diện rộng với sát thương 110 → 200% của DPS. |
 | 6 | **Linh Thú Thức Tỉnh** | nghề 3: Triệu Linh Sư | ATK kỹ năng tái thi triển của Linh Thú Song Hành tăng 5,5 → 10% |
 | 6 | **Bảo Vệ Bóng Tối** | nghề 3: Ma Hóa Sư | Khi học Hóa Thân Dạ Quỷ, sát thương phải nhận bình thường giảm 7 → 25% |
 | 6 | **Bậc Thầy Khủng Bố** | nghề 3: Mộng Yểm Sư | Khi thi triển Mộng Yểm Kinh Hồn, ATK của người thi triển tăng 7 → 25% trong vòng 15 giây |

 **Hiệp sĩ**

 | | Hướng 1: **Thẩm Phán** | Hướng 2: **Thánh Tế Sư** |
 |---|---|---|
 | Dòng 1 – kỹ năng nghề 4 | **Ấn Trừng Phạt** (10 cấp): Khi tấn công thường, có 16 → 25% xác suất nhận Ấn Trừng Phạt. Ấn duy trì trong vòng 30 giây, và với mỗi Ấn Trừng Phạt ATK của bản thân tăng 2%. Có thể sở hữu tối đa 5 Ấn Trừng Phạt | **Thánh Quang Hộ Thể** (hồi 30-22,5s, 10 cấp): Thêm cho đồng đội xung quanh lớp màn bảo vệ tương đương 6 → 15% HP tối đa của đồng đội. Lớp màn bảo vệ này kéo dài trong 5 → 7,5 giây |
 | Dòng 7 – lựa chọn A | **Thánh Quang Bộc Phá**: Khi đạt được 5 Ấn Trừng Phạt, kích hoạt Thánh Quang Bộc Phá, tấn công diện rộng kẻ thù xung quanh với sát thương bằng 920 → 2000% DPS. Tiêu hao 5 Ấn Trừng Phạt khi kích hoạt Thánh Quang Bộc Phá | **Ánh Sáng Lửa Thánh**: Khi thi triển Thánh Quang Hộ Thể, thêm Ánh sáng Thanh tẩy cho đồng đội xung quanh. Ánh sáng Thanh tẩy làm ATK của đồng đội tăng 5,5 → 10% trong vòng 10 giây. |
 | Dòng 7 – lựa chọn B | **Trừng Phạt Dâng Trào**: Mỗi Ấn Trừng Phạt tăng thêm 2% ATK. Trong khi duy trì 5 Ấn Trừng Phạt, sát thương chí mạng tăng 13 → 40% | **Ánh Sáng của Sự Sống**: Khi thi triển Thánh Quang Hộ Thể, đồng đội xung quanh có thêm một lớp bảo vệ bằng 6 → 15% HP tối đa (HP cuối cùng sau khi tính toán) và mỗi giây hồi 2% HP tối đa của mình, trong vòng 10 giây. (đổi 24/12/2026) |

 Dòng 2, 4, 6 (chung cho cả 2 hướng):

 | Dòng | Nút | Điều kiện | Tác dụng |
 |---|---|---|---|
 | 2 | **Ánh Sáng Trừng Phạt** | chọn 1 trong 3 | sát thương kỹ năng Ánh Sáng Thần +12 → 30%. Trường hợp học kỹ năng Ấn Trừng Phạt, khi thi triển Ánh Sáng Thần sẽ tạo ra Ấn Trừng Phạt x2 |
 | 2 | **Ánh Sáng Chói Lóa** | chọn 1 trong 3 | Khi thi triển Ánh Sáng Thần, áp dụng hiệu ứng làm lóa mắt kẻ địch, trong vòng 3 giây tỉ lệ trúng đòn tấn công thường giảm 23 → 50% |
 | 2 | **Rào Cản Thánh** | chọn 1 trong 3 | Trong khi duy trì Lá Chắn, tấn công kẻ thù xung quanh với sát thương bằng 66 → 120% của DPS mỗi 1 giây. |
 | 4 | **Thoát khỏi nguy cơ** | nghề 2: Thánh Kỵ Sĩ | Trong khi duy trì Thánh Ân, sát thương phải nhận của người thi triển giảm 16 → 25% |
 | 4 | **Diệt Ma** | nghề 2: Ngân Giáp Vệ | Khi học Ngân Nhận, sát thương gây cho quái tăng 11 → 20%, sát thương lên Ác quỷ và Xác sống tăng 14 → 50% |
 | 4 | **Ngọn Lửa Đen** | nghề 2: Hắc Hiệp Sĩ | Khi học Hắc Nhận, sát thương kỹ năng Ánh Sáng Thần +14 → 50%. Thời gian duy trì hiệu ứng tăng sát thương phải nhận tăng 4 giây. |
 | 6 | **Tư thế sắt đá** | nghề 3: Hộ Vệ | Khi thi triển Kết Giới Hộ Thân, thêm Tư thế sắt đá cho người thi triển. Tư thế sắt đá làm giảm 12 → 30% sát thương phải nhận, và khiêu khích kẻ thù xung quanh mỗi 3 giây. Tư thế sắt đá duy trì trong thời gian duy trì Kết Giới Hộ Thân của người thi triển. |
 | 6 | **Nắm Đấm Cuồng Nộ** | nghề 3: Thần Phạt | Trong số hiệu ứng kỹ năng của Thiên Thủ Phán Xét, sát thương kỹ năng tấn công bỏ qua Phòng thủ và né tránh +55 → 100% |
 | 6 | **Kẻ Đoạt Hồn** | nghề 3: Hành Hình | Trong số hiệu ứng Phán Quyết Bóng Tối, sát thương kỹ năng tấn công bỏ qua né tránh và phòng thủ +23 → 50% |

 **Sát thủ**

 | | Hướng 1: **Chúa tể** | Hướng 2: **Tử Thần Sứ** |
 |---|---|---|
 | Dòng 1 – kỹ năng nghề 4 | **Ảnh Tốc Liên Trảm** (10 cấp): Khi tấn công thường, có 25% tỉ lệ thi triển 5 đòn tấn công diện rộng với sát thương bằng 35 → 80% DPS. Ảnh Tốc Liên Trảm bỏ qua DEF của kẻ địch | **Huyết Chú Thương** (hồi 20 → 15 giây, 10 cấp): Thi triển đòn tấn công diện rộng với sát thương bằng 700 → 2500% DPS. Tạo ra một vùng đất nguyền rủa trong 7 giây, gây hiệu ứng trạng thái làm tăng 6 → 15% sát thương CRIT phải nhận cho kẻ địch trong phạm vi |
 | Dòng 7 – lựa chọn A | **Cuồng Kích**: sát thương kỹ năng Ảnh Tốc Liên Trảm +16 → 70% | **Hấp Chú**: Khi thi triển Huyết Chú Thương, ATK của người thi triển tăng 6,5 → 20% trong vòng 7 giây, sát thương phải nhận giảm 5,5 → 10% |
 | Dòng 7 – lựa chọn B | **Hắc Kích**: Ảnh Tốc Liên Trảm từ nội tại thành kỹ năng Hắc Kích. Bỏ qua DEF của kẻ địch, tấn công diện rộng 5 lần với sát thương bằng 240 → 600% DPS. [không thể thi triển trong 10 giây sau khi thi triển | **Tử Địa**: Trong thời gian duy trì của Huyết Chú Thương, cứ mỗi 1 giây sẽ tấn công diện rộng với sát thương bằng 125 → 350% DPS |

 Dòng 2, 4, 6 (chung cho cả 2 hướng):

 | Dòng | Nút | Điều kiện | Tác dụng |
 |---|---|---|---|
 | 2 | **Trảm Lực** | chọn 1 trong 3 | sát thương kỹ năng Chém Vòng Cung +6,5 → 20% |
 | 2 | **Lực Xoáy** | chọn 1 trong 3 | Khi thi triển Chém Vòng Cung, sát thương nhận vào của người thi triển giảm 1 → 10% trong 3 giây |
 | 2 | **Duy Trì Tập Trung** | chọn 1 trong 3 | Thời gian duy trì Tập Trung tăng 1 → 10 giây |
 | 4 | **Thiết Kỵ Xung Phong** | nghề 2: Thiết Kỵ | Khi áp dụng Chiến Mã Xung Phong, ATK tăng 6,5 → 20% |
 | 4 | **Giáp Bóng Đêm** | nghề 2: Ảnh Thương Khách | sát thương kỹ năng Ảnh Tập +6,5 → 20%, và khi thi triển Ảnh Tập sát thương phải nhận của người thi triển giảm 11 → 20% trong 8 giây |
 | 4 | **Toàn Phong Tốc Xoáy** | nghề 2: Thương Thánh | Chu kỳ tấn công Toàn Phong Thương giảm 0,02 → 0,2 giây, nhưng đổi lại thời gian không thể thi triển được đổi thành 3 giây |
 | 6 | **Khiên Hắc Ám** | nghề 3: Phá Trận Thương | Tạo màn chắn bằng 3,7 → 10% HP tối đa của người thi triển cho mỗi kẻ địch nằm trong phạm vi kỹ năng Xuyên Tâm Thương. (Cộng dồn tối đa 3) Màn chắn duy trì trong 5 giây. |
 | 6 | **Kết Liễu** | nghề 3: Vong Linh Thương | Ám Hồn Thương áp dụng lượng sát thương gấp 2 lần cho kẻ địch có HP bằng hoặc dưới 14 → 50% |
 | 6 | **Ngọn Lửa Tối Đa** | nghề 3: Long Kỵ | sát thương kỹ năng Long Viêm +14 → 50% |
- **Luật cộng %** (người dùng chốt 23/12/2026): mọi % ATK, HP, DEF cộng hết với nhau rồi nhân một lần lên chỉ số gốc. ATK = ATK gốc × (1 + dòng phụ + Bí Pháp + Ngục + kỹ năng + nghề 2 + nghề 3 + nghề 4). Chỉ số gốc **chỉ gồm**: điểm nâng, cấp, thức tỉnh, chỉ số theo nghề, tính cách, dòng chính của trang bị (người dùng chốt); còn lại đều là % cộng thêm. Gồm cả hiệu ứng vài giây như Cấm Kiếm, Hiệu Lệnh, Phán Quyết. Không áp dụng cho "+% sát thương" của chiêu.
- **Bí Pháp** (`BP`, `BPG`): ✅ cây điểm riêng, 15 dòng, mỗi dòng 100 cấp (số ở mục 6 của `mota/dot-8.md`). Điểm chỉ có khi triệu hồi hoặc có người tự đến; % cộng chung với dòng phụ trang bị và thưởng Ngục Sâu (người dùng chốt 23/12/2026). Reset hoàn 100%.
- **Quan hệ:** đạt 500 điểm thì thành bạn. Mỗi người bạn cùng bãi cho +5% công, tối đa 3 người.
- **Danh hiệu** (`TTL`, `TTLQ`): đến từ kỷ lục, bảng vinh danh và sự kiện.
- **Ngoại hình:** lớp trang bị LPC, nhuộm tóc bằng Tinh chất biến dị, mũ theo mùa.

## 3. Bản đồ và khu săn ⭐

- **Bản đồ:** 4 mảnh hình thoi cùng cỡ ghép thành một bản đồ hình thoi liền, kéo và thu phóng tự do (người dùng chốt 22/12/2026). Chỉ trang trí ở viền ngoài. Đất mỗi bản đồ một loại trải đều, không loang lổ (người dùng chốt 24/12/2026): Thị trấn cỏ xanh, Rừng Sương cỏ rừng thẫm, Đầm Lầy rêu ẩm lác đác vũng nước, Núi Lửa đá nứt. Góc trên Núi Lửa là chỗ đánh boss. Thị trấn có hào nước bao quanh, cầu gỗ ở các lối ra; giữa các khu săn là vách đá, chừa lối ở giữa mỗi mép và ở ngã ba.
  - Thị trấn ở trên.
  - Rừng Sương ở trái, cấp 1–33.
  - Đầm Lầy ở dưới, cấp 34–66.
  - Núi Lửa ở phải, cấp 67–100.

  Chỉ số quái từng khu nằm ở `ZONES`.
- **Nhóm quái:** mỗi khu săn là một nhóm. Đây là thay đổi so với game cũ (game cũ có Slime, Hoa ăn thịt, Sâu đầm lầy, Hồn ma, Bọ lửa, Golem dung nham).

  | Khu | Nhóm | Quái thường |
  |---|---|---|
  | Rừng Sương | 🐺 Thú nhân | Sói Nhân, Trư Nhân |
  | Đầm Lầy | 💀 Xác sống | Thây Ma Đầm Lầy, Bóng Ma |
  | Núi Lửa | 😈 Ác quỷ | Quỷ Lửa, Quỷ Dung Nham |

  - Tinh anh, Thủ lĩnh, Biến dị Xanh/Đỏ thuộc cùng nhóm với quái gốc. Ngục Sâu có lẫn cả 3 nhóm.
  - **Ngoài nhóm:** boss (Núi Lửa, Hư Không và đệ của nó, boss tuần, Chúa Ngục) và quái sự kiện theo mùa. Các hiệu ứng "+% sát thương lên nhóm" không áp dụng lên chúng.
  - Nhóm dùng cho: kỹ năng Diệt Ma (Hiệp sĩ nghề 4), dòng phụ trang bị theo nhóm, Sổ tay quái vật chia theo nhóm.
- **Sức quái khi chưa có trang bị (chốt ở Đợt 3):** dùng chỉ số gốc trong `ZONES`, chưa nhân `MBUF` và `FB`. Bàn lại khi có trang bị.
- **Loại quái** (`MT`): Thường, Tinh anh và Thủ lĩnh. So với quái thường, Tinh anh có máu ×10, Thủ lĩnh máu ×100.
- **Bậc thế giới:** đến bậc 50. Từ thế giới 5, mở thế giới kế cần Lõi của thế giới đang ở, rơi từ boss Hư Không; mỗi thế giới chỉ 1 Lõi, chỉ dùng để mở thế giới ngay sau. Hệ số chung của quái ở thế giới 0 → 9: 1 / 3 / 7,2 / 14,3 / 24 / 35,6 / 47,5 / 58,7 / 68,4 / 76,3. **Từ thế giới 10 (chốt 22/12/2026):** lấy thế giới 9 làm gốc, mỗi thế giới cộng thêm máu 100%, công và thủ 25%, vàng (kèm thuế, EXP) 10%, không nhân dồn; áp dụng cho cả boss, đệ, boss bí cảnh. **Tỉ lệ rơi đồ của quái (chốt 22/12/2026)** nhân vào tỉ lệ gốc: thế giới 0 là 50%, mỗi thế giới +5% (thế giới 9: 95%), từ thế giới 10 mỗi thế giới +1% (thế giới 50: 136%); thứ chắc chắn rơi thì nhân vào số lượng. Quà boss, rương bí cảnh, đá quý không đổi. Từ thế giới 6 trở lên có thêm nội dung (`hi()`).
- **Ngày đêm** (`DAYL`): ban đêm quái ×1,2 và rơi đồ ×1,3.
  - **Đồng hồ (mới):** thanh trên hiện giờ trong game dạng 24 giờ. 6:00–18:00 là ngày (14 phút thật), 18:00–6:00 là đêm (6 phút thật).
- ✅ **Thời tiết** (cũ là `WXD`; đợt 17b, số ở `game/data/troi.js`): mỗi ngày trong game quay một lần, 40% trời quang, chỉ ban ngày, chỉ ảnh hưởng người đang săn ở ba khu:

  | Thời tiết | Tỉ lệ | Kéo dài | Hại | Lợi |
  |---|---|---|---|---|
  | Mưa | 30% | 3 phút | đánh chậm 10%, trượt 5% | nguyên liệu +20% |
  | Sương mù | 20% | 4 phút | Cung thủ, Pháp sư giảm 25% tầm, trượt 5% | Biến dị ra gấp 3 |
  | Giông | 10% | 3 phút | đánh chậm 15%, trượt 8%, thể lực hao thêm 30%, 8 giây một tia sét mất 5% HP | EXP +30% |
- **Quái Biến dị:** chia làm 2 loại, mỗi loại xuất hiện với tỉ lệ 1/200. Đây là thay đổi so với game cũ: game cũ chỉ có 1 loại (`VRP`, `VRHP`, `VRD`) với máu ×5, nguyên liệu ×3, rơi Tinh chất.

  | | 🟢 Biến dị Xanh | 🔴 Biến dị Đỏ |
  |---|---|---|
  | Màu | ánh xanh lá | ánh đỏ |
  | Máu | ×5 | ×15 |
  | Kinh nghiệm | ×1 | ×5 |
  | Nguyên liệu | ×5 | ×1 (như quái thường) |
  | Tinh chất (nhuộm tóc) | có | không |
- **Đội hình bãi săn** (`FMB`): +10% công.

## 4. Thị trấn và công trình ⭐

- **Công trình** (`BLD`):
  - Cây Thế Giới, Hội quán, Khu tập luyện;
  - Quán ăn, Quán rượu, Nhà trọ, Điện thờ;
  - Shop trang bị, Tiệm thuốc, Chợ, Lò rèn;
  - Thánh đàn, Học viện, Bảng tin làng.
- **Công trình dịch vụ bán theo bậc.** Đây là thay đổi so với game cũ. Có 6 bậc hàng, từ bậc 0 đến bậc 5, ứng với thế giới W0 đến W5. Muốn bán hàng bậc n thì công trình phải đạt **cấp n**. Ban đầu mọi công trình ở cấp 0. Giá chung cho mọi bậc: **90 / 270 / 810 / 2.430 / 7.290 / 21.870 vàng** (bậc 0 → 5, mỗi bậc ×3).
  - **Quán ăn / Quán rượu / Nhà trọ** bán đồ hồi No đủ / Tâm trạng / Thể lực. Hiệu quả hồi trong 10 giây.
    - ✅ Nguyên liệu để làm đồ lấy từ đồ rơi của quái cùng bậc: 20 nguyên liệu thường → 10 phần, nấu xong ngay, không giới hạn số phần, có tự nấu. Bậc 0 bán vô hạn. Điện thờ theo cùng luật (chốt 22/12/2026, `mota/nau-mon.md`).
  - **Điện thờ** bán đồ hồi HP trong 10 giây.
  - **Thánh đàn** hồi sinh thợ săn đã chết.
  - ✅ **Tiệm thuốc** bán 5 loại thuốc. Mỗi loại, mỗi thợ săn mang tối đa **5 chai** trong túi. Pha bằng nguyên liệu như nấu món (20 nguyên liệu thường cùng bậc ra 10 chai, bậc 0 bán vô hạn). **Nâng cấp thuốc:** tối đa cấp 100, mỗi cấp thêm 20% lượng hồi gốc của Thuốc hồi máu, giá lên cấp n là 10.000 × 1,08^(n − 1) vàng (chốt 24/12/2026, `mota/dot-11.md`).

  | Bậc | 0 | 1 | 2 | 3 | 4 | 5 |
  |---|---|---|---|---|---|---|
  | Giá (vàng) | 90 | 270 | 810 | 2.430 | 7.290 | 21.870 |
  | Quán ăn / Quán rượu / Nhà trọ: hồi No đủ / Tâm trạng / Thể lực trong 10 giây | 140 | 448 | 1.433 | 4.587 | 14.680 | 46.976 |
  | Điện thờ: hồi HP trong 10 giây | 9.216 | 23.040 | 57.600 | 144.000 | 360.000 | 9.000.000 (cố ý, đã xác nhận) |
  | Thánh đàn: hồi sinh với % HP | 20% | 22% | 24% | 26% | 28% | 30% |
  | Thánh đàn: thời gian hồi sinh | 30 giây | 27 giây | 24 giây | 21 giây | 18 giây | 15 giây |
  | Thuốc hồi máu: hồi HP (dùng lại sau 20 giây) | 4.000 | 12.000 | 32.000 | 77.800 | 163.300 | 294.000 |
  | Thuốc tốc độ: tốc đánh và tốc chạy ×, trong 15 giây (dùng lại sau 60 giây) | ×1,1 | ×1,15 | ×1,2 | ×1,25 | ×1,3 | ×1,35 |
  | Thuốc sức mạnh: ATK +, trong 15 giây (dùng lại sau 60 giây) | 10% | 15% | 20% | 25% | 30% | 35% |
  | Thuốc phòng ngự: DEF +, trong 15 giây (dùng lại sau 60 giây) | 10% | 15% | 20% | 25% | 30% | 35% |
  | Thuốc may mắn: +100% nguyên liệu nhặt được, trong (dùng lại sau 300 giây) | 60 giây | 90 giây | 120 giây | 150 giây | 180 giây | 210 giây |
- **Tòa thị chính** (công trình mới, ban đầu cấp 0, tối đa **cấp 7**). Đây là thay đổi so với game cũ.
  - **Gộp Hội quán vào Tòa thị chính.** Các chức năng của Hội quán cũ (thám hiểm, đấu trường, kỷ lục…) chuyển sang Tòa thị chính.
  - **Giới hạn cấp:** mọi công trình khác **không được vượt cấp Tòa thị chính**.
  - **Giá nâng:**
    - Cấp 1–5: vàng + nguyên liệu cùng bậc.
    - Cấp 6: vàng + nguyên liệu **hiếm**.
    - Cấp 7: vàng + **Tinh chất boss** (chốt 22/12/2026).
    - Số lượng (Claude đề xuất, người dùng giao quyền chọn):

      | Cấp | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
      |---|---|---|---|---|---|---|---|
      | Vàng | 2.000 | 10.000 | 50.000 | 250.000 | 1.250.000 | 6.250.000 | 31.250.000 |
      | Nguyên liệu | 100 thường bậc 1 | 100 thường bậc 2 | 100 thường bậc 3 | 100 thường bậc 4 | 100 thường bậc 5 | 50 hiếm bậc 5 | 10 Tinh chất boss |
    - **Chốt khi làm Đợt 3:** ở thế giới đầu chưa nâng Tòa thị chính, vì nguyên liệu bậc 1 chỉ có từ thế giới sau.
  - **Giá nâng các công trình khác (cấp 1–5):** nửa giá vàng của Tòa thị chính cùng cấp (1.000 / 5.000 / 25.000 / 125.000 / 625.000) + 50 nguyên liệu thường cùng bậc.
  - **Mở công trình mới:**

    | Cấp Tòa thị chính | Mở |
    |---|---|
    | 1 | 🏦 Ngân hàng |
    | 2 | 📚 Thư viện tri thức |
    | 3 | ⛲ Suối nước sinh mệnh |
    | 4 | 🪨 Bia đá dũng cảm |
- **Bốn công trình mở bằng Tòa thị chính.** Mỗi công trình có 3 cấp (c1, c2, c3); mỗi cấp mở thêm 1 chỉ số. c1 mở cùng công trình; **c2 mở khi Tòa thị chính cấp 6, c3 mở khi Tòa thị chính cấp 7.** Mỗi chỉ số nâng riêng từ lv1. Hiệu quả cộng cho mọi thợ săn.
  - Giá trị ở lv n = giá trị lv1 + mức tăng mỗi lv × (n − 1).

  | Công trình | Cấp | Chỉ số | lv1 | Mỗi lv | lv tối đa | Giá trị ở lv tối đa |
  |---|---|---|---|---|---|---|
  | 🏦 Ngân hàng | c1 | Vàng thợ săn nhận +% | 5,15% | +0,15% | 200 | 35% |
  | 🏦 Ngân hàng | c2 | Khi nhặt Đá cường hóa: tỉ lệ nhận thêm 1 viên | 5,15% | +0,15% | 200 | 35% |
  | 🏦 Ngân hàng | c3 | Khi nhặt Tinh thể cường hóa: tỉ lệ nhận thêm 1 viên | 5,15% | +0,15% | 200 | 35% |
  | ⛲ Suối nước sinh mệnh | c1 | No đủ, Thể lực, Tâm trạng tối đa +% | 5,15% | +0,15% | 200 | 35% |
  | ⛲ Suối nước sinh mệnh | c2 | HP +% | 5,15% | +0,15% | 200 | 35% |
  | ⛲ Suối nước sinh mệnh | c3 | DEF +% | 5,15% | +0,15% | 200 | 35% |
  | 📚 Thư viện tri thức | c1 | EXP thợ săn nhận +% | 10% | +0,5% | 200 | 109,5% |
  | 📚 Thư viện tri thức | c2 | Ấn Ký nhận +% | 5,15% | +0,15% | 200 | 35% |
  | 📚 Thư viện tri thức | c3 | Cổ Thư nhận +% | 5,15% | +0,15% | 200 | 35% |
  | 🪨 Bia đá dũng cảm | c1 | Tốc chạy +% | 5,15% | +0,15% | 300 | 50% |
  | 🪨 Bia đá dũng cảm | c2 | ATK +% | 5,15% | +0,15% | 300 | 50% |
  | 🪨 Bia đá dũng cảm | c3 | Sát thương chí mạng +% | 5,15% | +0,15% | 300 | 50% |

  - **Giá nâng mỗi lv:** trả bằng vàng, giá lv n = 1.000 × 1,03^(n − 1) (chốt 24/12/2026). Ví dụ: lv1 1.000; lv50 ≈ 4.256; lv100 ≈ 18.659; lv150 ≈ 81.799; lv200 ≈ 358.598; lv300 ≈ 6,9 triệu. Tổng để nâng 1 chỉ số lên lv200 ≈ 12,3 triệu; lên lv300 ≈ 237 triệu.
- **Kinh tế:** vàng thị trấn và vàng riêng của từng thợ săn. **Mọi khoản vàng thợ săn tiêu** (dịch vụ ở công trình, mua đồ, mua thuốc, cường hóa, rèn đồ…) **đều chảy về vàng thị trấn, đủ 100%.** Ngoài ra thị trấn nhận **thưởng săn quái** khi quái bị hạ (tên cũ: thuế; không trừ vàng thợ săn). Có quyên góp theo mức `DONV` (1.000 / 10.000 / 100.000 / 1.000.000).
- **Cây thị trấn** (`TGB`, `TGC`, `TGU`): 9 nút chia 3 nhánh, nâng bằng 🏅 Danh vọng, giá cấp n là 5 × n, tối đa cấp 10 (ô Phòng chờ cấp 3). Đã làm ở đợt 11b, số ở `DANH_VONG` trong `solieu-moi.js`.
- **Nhà riêng** (`HML`, `HMS`): mở ở cấp 30, nghỉ hồi thể lực ×1,5.
- ✅ **Nâng cổng** (thay cho Tái thiết tường `WRN`, `WRZ`; đợt 17a): bốn cổng, mỗi cổng 10 cấp. Mỗi cấp máu cổng +10%, tháp canh bắn mạnh thêm 5% ATK trung bình của người giữ, 2 giây một phát. Giá cấp n: 2.000 × 2^(n − 1) vàng, 30n nguyên liệu thường, 3n nguyên liệu hiếm của khu săn bên cổng, bậc nào cũng nhận, lấy bậc thấp trước.
- ◻ **Tị nạn** (`RF*`): một đoàn mỗi 3 giờ, +2% vàng công trình được chọn.
- **Xong ngay bằng đá quý:** 1 💎 mỗi phút.

## 5. Trang bị và Lò rèn ⭐

- **Ô trang bị** (`SLOTS`): Vũ khí, Mũ, Giáp, Quần, Găng tay, Dây chuyền, Nhẫn, Đai. Nhóm theo `CAT`. Mũ và Đai không rèn được: Đai rơi ở Ngục Sâu, Mũ rơi từ boss Hư Không 15% (đồ Núi Lửa bậc 5). Từ thế giới 6 Mũ ra bậc 6, Chúa Ngục từ bậc 6 ra Đai bậc 6: khu đồ Cự Thú, số chính như áo giáp và dây chuyền bậc 6 (75.925 DEF, 768.711 HP), **3 dòng** quay từ kho 18 dòng (chốt 27/12/2026).
- **Chế tạo:** theo bậc, công thức tăng theo bậc (`RC`, `RCT`). Mỗi bậc chế được 2 loại thường và 1 loại hiếm.
- **Chất lượng và dòng phụ** (`QL`, `SUBW/SUBR/SUBK`, `NSUB`): dòng phụ theo từng ô. Có khóa dòng và roll giá trị bằng đá quý. Có "Đổi 1 dòng".
  - **Trang bị chia theo loại (chốt 22/12/2026):** bảng đủ ở `mota/dot-5.md` mục 2, số ở `solieu-moi.js` (`TBLOAI`). Mỗi bậc ×3, bậc 0 → 5. Đồ Rừng Sương màu xanh lá, 1 dòng phụ cố định +1–5% ở mọi bậc. Vẫn quay chất lượng.
    - **Giáp** có 6 loại, Rừng Sương có 2: loại công (DEF 87, dòng ATK), loại thủ (DEF 105, dòng DEF). Mũ bằng áo giáp; quần và găng tay bằng 75%.
    - **Trang sức** chia công/thủ như giáp, HP 800.
    - **Vũ khí** mỗi nghề 2 loại ở mỗi khu. Rừng Sương: ATK 276 dòng tốc đánh, ATK 192 dòng ATK, rẻ hơn (600 vàng, nguyên liệu 8/8/2). Hệ số nghề: Chiến binh 1, Hiệp sĩ 1,1, Pháp sư 1, Cung thủ 1,1, Sát thủ 0,8.
    - **Đầm Lầy** (chốt 22/12/2026, bảng ở `mota/dot-6.md` mục 4): màu tím, mỗi món 2 dòng cố định. Giáp công DEF 174 (ATK, tốc đánh +3–8%), giáp thủ DEF 192 (DEF, HP +3–8%), trang sức HP 1.600, vũ khí ATK 552 (ATK +3–8%, mỗi đòn thêm 5–15% sát thương) và 480 (tốc đánh +3–8%, sát thương lên 1 trong 3 nhóm quái +10–30%, quay lúc rèn).
    - **Núi Lửa** (chốt 22/12/2026, cùng bảng): màu vàng, giáp và trang sức 3 dòng cố định. Giáp DEF 288 cả hai loại: công (ATK +5–12%, CRIT +3–7%, hút máu 8–20%), thủ (DEF, HP +5–12%, 8–20% tỉ lệ giảm 25% sát thương phải chịu). Trang sức HP 2.400, hút máu và tỉ lệ giảm sát thương còn một nửa. Vũ khí ATK 612 (CRIT +3–7%, tốc đánh +5–12%) và 468 (tốc đánh, ATK +5–12%), thêm dòng thứ 3 riêng từng nghề. Đòn kép của Cung thủ: đòn thứ hai 100% sát thương, chỉ tính đòn đánh thường. Mỗi vũ khí Núi Lửa cần thêm 1 Tinh chất, rơi từ boss riêng của Núi Lửa (Quỷ Vương Nham Thạch, đã làm: `mota/boss-nui-lua.md`).
    - Khi rèn: dòng cố định hiện đầy đủ, dòng ngẫu nhiên hiện "????????????" đủ số dòng.
  - **Dòng phụ mới theo nhóm quái:** +% sát thương lên Thú nhân, Xác sống hoặc Ác quỷ (mỗi dòng 1 nhóm). Có trên **mọi ô trang bị, từ bậc 1** (trừ đồ Rừng Sương). Giá trị roll theo bậc (hệ số 0,5 + 0,1 × bậc, tối đa ×1, giống cách tính dòng phụ của game cũ):

    | Bậc | Hệ số | Khoảng roll |
    |---|---|---|
    | 1 | ×0,6 | 18% → 27% |
    | 2 | ×0,7 | 21% → 31,5% |
    | 3 | ×0,8 | 24% → 36% |
    | 4 | ×0,9 | 27% → 40,5% |
    | 5 | ×1 | 30% → 45% |
    | 6 (vũ khí) | ×1 | 30% → 45% |
- **Cường hóa:** đến +20. Chỉ số chính +10% số gốc mỗi cấp (+20 là ×3); dòng phụ tăng đều ở +5, +10, +15, +20, tối đa ×1,5; riêng dòng (Duy nhất) không tăng theo cường hóa và không cộng dồn (chốt 22/12/2026). Tốn đá cường hóa **và vàng** (vàng chảy về thị trấn). Đây là thay đổi so với game cũ (game cũ chỉ tốn đá, tỉ lệ 100% → 5%).
  - **Tỉ lệ thành công:** giảm đều từ 100% (lên +1) xuống 50% (lên +20).
  - **Thất bại:** mất đá và vàng đã dùng. Đồ dưới +10 giữ nguyên cấp. Đồ đang **từ +10 trở lên** thì **tụt 1 cấp**.
  - **Đá Ánh Sáng** (vật phẩm mới): dùng 1 viên khi cường hóa để tỉ lệ thành công +10% (cộng thẳng, ví dụ 50% thành 60%), tối đa 100%. Nguồn:

    | Nguồn | Tỉ lệ / giá |
    |---|---|
    | Quái thường | 0,2% mỗi con |
    | Tinh anh | 3% |
    | Thủ lĩnh | 20% |
    | Biến dị Xanh | 10% |
    | Boss | 1–3 viên mỗi lần hạ |
    | Cửa hàng | 5.000 vàng mỗi viên, tối đa 10 viên mỗi ngày (vàng chảy về thị trấn) |
  - **Vàng** (Claude đề xuất): 100 × 1,25^(n − 1) × 3^bậc trang bị. Bảng dưới là trang bị bậc 0; bậc 1 ×3, bậc 2 ×9, bậc 3 ×27, bậc 4 ×81, bậc 5 ×243.
  - Số đá cường hóa mỗi cấp giữ như game cũ (`ENS`).

    | Lên cấp | Tỉ lệ thành công | Vàng (bậc 0) |
    |---|---|---|
    | +1 | 100% | 100 |
    | +2 | 97,4% | 125 |
    | +3 | 94,7% | 156 |
    | +4 | 92,1% | 195 |
    | +5 | 89,5% | 244 |
    | +6 | 86,8% | 305 |
    | +7 | 84,2% | 381 |
    | +8 | 81,6% | 477 |
    | +9 | 78,9% | 596 |
    | +10 | 76,3% | 745 |
    | +11 | 73,7% | 931 |
    | +12 | 71,1% | 1.164 |
    | +13 | 68,4% | 1.455 |
    | +14 | 65,8% | 1.819 |
    | +15 | 63,2% | 2.274 |
    | +16 | 60,5% | 2.842 |
    | +17 | 57,9% | 3.553 |
    | +18 | 55,3% | 4.441 |
    | +19 | 52,6% | 5.551 |
    | +20 | 50% | 6.939 |
- **Tăng bậc, cường hóa Thần, phát triển trang bị, tiềm ẩn** (đã làm, chốt 22/12/2026): số ở `mota/nang-trang-bi.md` và `NANG_DO` trong `solieu-moi.js`. "Nâng sao" của game cũ chính là tăng bậc.
- **Vật phẩm nâng cấp mới:**
  - **Tinh thể cường hóa:** mỗi lần cường hóa Thần tốn 5; thêm 5 Đá Thần đúng bậc thì tỉ lệ +5%.
  - **Ấn Ký:** dùng để mở và tăng cấp nghề 2.
  - **Đá Thức Tỉnh:** dùng để mở nghề 3.
  - **Cổ Thư:** dùng để nâng cấp nghề 3.
  - Cổ Thư quái rơi (từ thế giới 6) vào túi thợ săn rồi bán cho thị trấn: luôn ngẫu nhiên 1 trong 15 nhánh (người dùng chốt 23/12/2026). Giá 100 vàng một quyển (người dùng chốt).
  - Đá Thức Tỉnh và Cổ Thư **chia theo 15 nhánh nghề 3** (15 loại mỗi thứ, ví dụ Đá Thức Tỉnh Chiến Tướng, Cổ Thư Long Kỵ); loại của nhánh nào chỉ dùng cho nhánh đó.
  - **Cổ Thư Toàn Năng:** dùng thay Cổ Thư của bất kỳ nghề nào.
- **Tiềm ẩn:** đã làm (xem trên). Thuộc tính bộ (`SETS`): chưa làm.
- **Kho:** lọc, sắp xếp, khóa đồ, chọn nhiều để phân rã, đánh dấu đồ mới.
- **Thanh toán:** Lò rèn trả bằng vàng của thợ săn đang mặc đồ.

## 6. Nội dung chiến đấu

- ✅ **Boss Hư Không** (thay Kẻ Giữ Cửa của game cũ, chốt 22/12/2026, `mota/boss-hu-khong.md`): từ thế giới 5 thay boss Núi Lửa. Thế giới 5: máu 4.200.000, công 16.630.000 (nhân hệ số thế giới). Thế giới 6 → 10 (chốt 24/12/2026): máu 7 / 26 / 38 / 220 / 650 tỉ, công 13 / 53 / 62 / 240 / 258 tỉ, sau đó tăng theo hệ số; đệ tăng cùng tỉ lệ, 6 giây một đòn, cứ mất 20% máu gọi 8 đệ. 10% rơi Lõi thế giới.
- ✅ **Ngục Sâu** (duyệt và làm 23/12/2026, `mota/dot-8.md`, số ở `NGUC` trong `solieu-moi.js`): đội 4 người, mỗi lượt 1 Chìa khóa Ngục (Thủ lĩnh rơi 30%). Bậc 0–50 theo thế giới, mỗi bậc 50 tầng, mỗi 5 tầng một Cai Ngục, tầng 50 là Chúa Ngục, có nút tự động đột kích tầng tiếp.
  - Bậc 0–5 dùng số thường. Từ bậc 6 máu Chúa Ngục bằng **1%** sát thương đội mạnh nhất **có nghề 2** ở bậc đó gây ra trong 5 phút (người dùng chốt 23/12/2026, có nghề 3, 4 hay đồ mới cũng không đo lại), và mỗi tầng qua lần đầu cộng cả thị trấn **+0,5% ATK và DEF** vĩnh viễn.
  - Rơi Đá Nâng Cấp, Đá Bóng Tối, Đai; từ bậc 5 thêm Cổ Thư, Đá Thức Tỉnh của nhánh nghề 3 đã chọn. Quái Ngục né 10% → 30%.
- ✅ **Thử thách tuần:** 4 luật xoay vòng, mỗi ngày 1 lượt không tốn chìa, qua tầng 5 được 1 Huy hiệu, 5 Huy hiệu đổi 1 Đai từ Hiếm trở lên.
- ✅ **Quỷ Vây Thành** (thay cho Quái công thành `SG*`; đợt 17a, mô tả `mota/dot-17.md`): cứ 3 giờ thật thì đêm kế tiếp là đêm trăng máu, cần Tòa thị chính cấp 2 và 4 thợ săn. Ba đợt quái đánh bốn cổng, mỗi người giữ cổng có 3 con; đợt 2 thêm 2 Tinh anh, đợt 3 thêm 1 Tinh anh và 1 Thủ lĩnh. Thợ săn tự chia cổng và giữ nguyên cổng của mình. Mức vây thành riêng: +3, +1, 0, −1 theo kết quả, mỗi mức quái thêm 15% máu. Thua không mất gì. Thưởng: 6 phút vàng và EXP; mỗi cổng giữ được 3 đá quý, 30 nguyên liệu thường, 4 hiếm; đủ 4 cổng thêm 8 đá quý và 1 đồ quý; lập mức cao nhất thêm 5 đá quý. Máu và công của quái đo bằng `tools/do-vay.mjs`, người dùng duyệt 26/12/2026.
- ✅ **Bí cảnh, boss tuần Cự Thú Nuốt Trăng** (trước gọi là boss thế giới, đổi tên 22/12/2026): từ thế giới 6, bản đồ riêng, máu đặt riêng từng thế giới (120 / 600 / 3.000 / 15.000 / 75.000 tỉ ở thế giới 6 → 10, sau đó tăng theo hệ số máu; chốt 24/12/2026), công 13 / 53 / 62 / 240 / 258 tỉ (chốt 24/12/2026), giữ máu cả tuần, 10 rương mỗi tuần, 4 trạng thái đổi theo tuần. Xem `mota/bi-canh.md`.
- ✅ **Quái từ thế giới 6:** cả 3 khu chỉ còn 3 loài, tỉ lệ bằng nhau: Hổ Nhân (thú), Kỵ Sĩ Xương (xác sống), Quỷ Cánh Đen (ác quỷ). Chỉ số theo khu như cũ. Mỗi con rơi cả 6 nguyên liệu bậc 5 của khu với nửa tỉ lệ, và 2 loại tinh chất quái của loài (chưa nhân tỉ lệ rơi theo thế giới): quái thường và Biến dị 50%, Tinh anh 2, Thủ lĩnh 10 mỗi loại. Thợ săn bán tinh chất cho thị trấn 160 vàng một cái.
- ✅ **Bí cảnh Diệt Thế, boss thế giới Cổ Thụ Diệt Thế** (duyệt 22/12/2026): từ thế giới 10, bí cảnh và bản đồ riêng, máu 2.500 tỉ × hệ số thế giới (chốt 24/12/2026) và không hồi theo tuần, hạ xong 24 giờ sau mọc lại, đội 10 người, 5 phút mỗi lượt, rơi Nhựa Diệt Thế. Sức công 2,7 tỉ × hệ số thế giới (chốt 24/12/2026). Xem `mota/boss-the-gioi.md`.
- **Bậc đồ:** bậc 7 là vũ khí đặc biệt và bộ giáp, trang sức đặc biệt; bậc 8 là vũ khí Diệt Thế.
- ✅ **Vũ khí bậc 6 thường** (chốt 22/12/2026, `mota/do-bac-6.md`): mỗi nghề một cây, 4 dòng chung và 1 dòng (Duy nhất) theo nghề. Rèn bằng 5 Huyết Tinh Cự Thú, 300 tinh chất Cuồng Thú, 300 Oán Hồn, 300 Ma Hỏa; giá 19.683.000 vàng.
- ✅ **Vũ khí bậc 7, vũ khí đặc biệt** (Nguyệt Tinh Cự Thú): khi đánh có 15–25% vào trạng thái của nghề trong 10 giây, số riêng cho từng hướng nghề 2 và nhánh nghề 3 (`TT7` trong `solieu-moi.js`). **Giáp, trang sức bậc 7:** số chính gấp 1,5 lần bậc 6, % dòng phụ cộng thêm 5–10 điểm, dòng giảm hồi chiêu (tối đa 20%), hiệu ứng bộ Trăng che 3 và 5 món (`TB7`). Viên Cự Thú đổi qua lại trong Kho (`DOI_CUTHU`). ✅ **Vũ khí bậc 8, Diệt Thế** (chốt 24/12/2026, từ thế giới 10): ATK gấp 1,5 lần bậc 7, 5 dòng như bậc 7 thêm 5 điểm % (sát thương chí mạng 60–90%), thêm 1 dòng độc nhất: 10–20% tung chiêu Diệt Thế gây 3.000% DPS cả vùng, mỗi nghề một chiêu (`VK8`). Rèn bằng 10 Nhựa Diệt Thế, 1.500 tinh chất Cuồng Thú, 1.500 Oán Hồn, 1.500 Ma Hỏa; giá 177.147.000 vàng. **Giáp, trang sức bậc 6:** ✅ đã làm (áo 75.925 DEF, găng và quần 75%, nhẫn và dây chuyền 768.711 HP) mỗi món 5 dòng ngẫu nhiên từ kho 18 dòng (`TB6` trong `solieu-moi.js`), cùng dòng thì cộng dồn. Đổi 1 dòng, đổi chất lượng, quay lại % bằng đá quý (`DOI`) cho đồ bậc 6.
- ◻ **Hư Không:** một bản đồ riêng.
- ◻ **Đấu Trường** (`AT*`): 3 đấu 3 với đội AI, 5 lượt mỗi ngày.

## 7. Hệ thống phụ ◻

- ✅ **Thú cưng** (`PETS`, `PRR`…): trứng rơi trong Ngục 2% mỗi tầng, ấp 30 phút. 5 loài, mỗi loài 3 bậc. Ghép 3 con lên 1 bậc. Đã làm ở đợt 11c; thú theo mùa để đợt sự kiện. Đợt 21a: 3 loài chỉ có trong rương (Rồng Con, Cáo Lửa, Dơi Đêm), ô thú thứ hai mở khi thức tỉnh 3 lần, khác loài, cộng đủ.
- ✅ **Thám hiểm** (thay cho `EXD`, `EXN`, `EXM`…; đợt 16, mô tả `mota/dot-16.md`): 3 con thú của thị trấn (Cáo La Bàn, Gấu Ba Lô, Quạ Đèn Bão) đi chung một chuyến, lên cấp riêng tới 50, EXP lên cấp 20 + cấp³ / 25. Mỗi cấp 1 điểm cho 4 mục, tối đa 20 điểm một mục: EXP +3%, vàng +5%, thêm rương nguyên liệu +5%, đồ quý +5%; cả nhóm hưởng trung bình cộng của 3 con. 5 nơi mở khi cấp trung bình đạt 1, 10, 20, 30, 40, thời gian gốc 15 phút, 30 phút, 1, 2, 4 giờ, đá quý 3, 6, 9, 15, 24. Đi xa hơn: thời gian ×2, phần thưởng ×2,2, trừ đá quý. Nâng EXP bằng 10, 20, 30 đá quý, 3 lần mỗi ngày; đặt lại điểm 50 đá quý.
- ✅ **Bảng tin làng và chuyện dân làng** (`VQ*`): 3 yêu cầu cùng lúc, mỗi yêu cầu 5 Danh vọng, 5 đá quý và vàng bằng 3 phút thu nhập. Đã làm ở đợt 11b.
- ✅ **Nhiệm vụ ngày** (`DQP`; đợt 12, mô tả `mota/dot-12.md`): mỗi ngày 5 việc (2 săn, 3 thị trấn), mỗi việc 10 đá quý; đủ 5 việc mở Rương ngày: 50 đá quý, 2 Tinh thể cộng điểm, vàng bằng 10 phút thu nhập.
- ✅ **Điểm danh** (đợt 13, mô tả `mota/dot-13.md`): vòng 7 ngày, không cần liền ngày: 20 đá quý; 100 Đá cường hóa; 3 Chìa khóa Ngục; 40 đá quý; 10 Đá Ánh Sáng; 3 Tinh thể cộng điểm; 100 đá quý và 1 Trứng thú cưng. Tổng 7, 30, 100 ngày được 30, 100, 300 đá quý.
- ✅ **Thành tựu** (`ACH`; đợt 14, mô tả `mota/dot-14.md`): 24 thành tựu, 98 mốc, tổng 16.260 đá quý (Nhà thám hiểm thêm ở đợt 16, Giữ thành ở đợt 17a). Mốc cũ giữ nguyên, thêm mốc cao và 4 thành tựu mới (nghề 4, Rương ngày, Bảng tin làng, thú cưng).
- ✅ **Cửa hàng đá quý** (`SHOP`, `ITM`; đợt 15, mô tả `mota/dot-15.md`): quầy thứ hai trong Shop trang bị. Giá cũ, tính bằng đá quý: Đá Nâng Cấp 10, Thuốc tính cách 30, Thuốc tính cách cao cấp 100, Sách triệu hồi Anh hùng 150 (15–19 điểm), Sách triệu hồi Huyền thoại 400 (20–24 điểm). Đợt 21a bán thêm: 100 Đá cường hóa 20, Chìa khóa Ngục 30 (3 cái mỗi ngày), Trứng thú cưng 100 và Tinh thể cộng điểm 150 (mỗi ngày 1).
- ✅ **Rương** (đợt 21, mô tả `mota/dot-21.md`): ✅ Tiếp tế 40 đá quý, mỗi ngày 1 rương miễn phí; ✅ Thú cưng 150, 70 / 25 / 5%, 20 rương chắc chắn có Huyền thoại; ✅ Ngoại trang 60, 10 rương 540, 60 / 28 / 10 / 2%, 10 rương chắc chắn có Sử thi trở lên, 60 rương chắc chắn có Huyền thoại.
- ✅ **Ngoại trang** (đợt 21b): 4 ô vũ khí, trang phục, phụ kiện, khiên cộng ATK, HP, sát thương chí mạng, DEF cho người mặc, 1 / 2 / 4 / 6% theo bậc. 8 bộ, 32 món; đủ 4 món một bộ thì cả thị trấn được cộng mãi, đủ 8 bộ là ATK +9%, HP +8%, DEF +8%, sát thương chí mạng +4%. Phân rã được 1 / 3 / 10 / 40 Vải Lụa, đổi một món 5 / 15 / 50 / 200; quầy mỗi ngày bày 4 món giá 40 / 120 / 400 / 1.500 đá quý.
- **Nhiệm vụ người mới** (`NQ`, 10 bước).
- **Sự kiện tuần** (`ES`): vàng ×2, rơi ×2…
- **Sự kiện theo mùa** (`EVT`, `EVSH`, `TET`, `TTH`; đợt 18, mô tả `mota/dot-18.md`): ✅ Giáng sinh 18/12 tới 5/1; ✅ Tết từ 7 ngày trước mùng 1 tới mùng 11 (mùng 1 tới mùng 3 hộp quà có thêm 20 đá quý, đêm có pháo hoa); ◻ Trung thu trước và sau rằm 7 ngày. Quái mùa 1% số quái mới, máu gấp 3, không đánh, trúng đòn thì chạy, rơi 1 vật phẩm mùa, tối đa 40 mỗi ngày. Hộp quà mỗi ngày 10 vật phẩm, hộp đầu mùa có thêm 1 mũ. Quầy quà: Đá Nâng Cấp 5; 3 Đá Ánh Sáng 10 (10 lần); Chìa khóa Ngục 15 (5 lần); mũ 20; Sách triệu hồi Anh hùng 60 (1 lần); thú cưng mùa bậc Hiếm 80 (3 lần). Hạ 50 quái mùa thì được danh hiệu. Hết mùa 5 vật phẩm thừa đổi 1 Đá Nâng Cấp.
- **Bảng vinh danh** (`HOF*`), **kỷ lục** (`REC`), **thống kê**.
- ✅ **Sổ tay quái vật** (đợt 17b, ngăn trong Thư viện tri thức): 14 trang, mỗi trang 3 mốc mở 3 đoạn chuyện. Quái 200 / 2.000 / 10.000 con: 5 / 10 / 20 đá quý và +1% sát thương lên nhóm đó; đủ mốc cả 9 loài thì mỗi nhóm +10%. Boss 1 / 10 / 30 lần: 10 / 20 / 40 đá quý. Một con hạ ở cổng tính bằng 5 con.
- **Vắng mặt:** khi quay lại nhận 50% thu nhập, tối đa 8 giờ.
- ✅ **Mã quà** (`RWD` cũ; bản tạm 24/12/2026): tạo ở trang `game/giftcode.html`, nhập trong Cài đặt; mỗi mã nhận một lần trong một bản lưu, có thể đặt hạn. Danh sách quà ở `data/maqua.js`, chỉ được thêm vào cuối.

## 8. Giao diện

- **Màn hình chính:** bản đồ canvas, HUD ở trên, thanh tab ở dưới. Các tab xem trong `TT`.
- **Mọi bảng là thẻ giữa màn** (người dùng chốt 24/12/2026, thay kiểu trượt từ dưới lên): vàng, đá quý vẫn sáng ở trên; bấm ra ngoài thẻ là đóng.
- **Bảng và thẻ:** dạng lưới, ô vừa với 3 cột trên điện thoại. Nút cao ít nhất 34px, chữ ít nhất 10,5px.
- **Thẻ thợ săn:** 5 tab gồm Thông tin, Kỹ năng, Trang bị, Bí Pháp, Quản lý.
- **Luật nghe lệnh** (người dùng chốt 24/12/2026, chi tiết ở `mota/dot-4.md`): gọi boss thì mọi thợ săn đủ sức bỏ việc đi chuẩn bị; ra lệnh cho ai đi đâu thì người đó đi ngay, lệnh sau thắng lệnh trước.
- ⭐ **Thanh lệnh của Linh:** thư ký Linh, giọng vui.
  - Game mới (Đợt 4): chạm thợ săn trên bản đồ để mở. Có 5 nhóm: Đồ đạc, Đi đến, Học, Sinh hoạt, Quản lý. Quản lý có thêm nút **Xóa nợ**.
  - Thợ săn trả lời theo tâm trạng (`LNL`, `RHV`, `RHT`, `RHO`, `RHN`).
  - Mục chưa mở bị gạch chéo đỏ.
- **Kế hoạch giao diện mới:**
  - Đợt 2: danh sách thợ săn dạng lưới.
  - Đợt 3: trang chi tiết thợ săn.
- ✅ **Vỏ pixel** (đợt 15): khung đồng, ván gỗ, nền da, giấy da; hình do `tools/art/ve-khung.mjs` tự vẽ.
- **Dễ nhìn:** 3 cỡ chữ, tương phản cao, giảm hiệu ứng.
- ✅ **PWA** (người dùng duyệt 27/12/2026): chơi không mạng ở https://chienthan719.github.io/tho-san-ac-quy/. Thêm vào Màn hình chính rồi mở từ icon thì game tự tải hết vào máy (khoảng 23 MB), có bản mới thì hiện nút cập nhật và chỉ tải file đã đổi. Mở trong trình duyệt thì không tự tải, có nút ở Cài đặt. Sao lưu và khôi phục bằng mã.

## 9. Tài nguyên dùng lại được

- **Hình có giấy phép:** danh sách nguồn và giấy phép từng bộ ở `CREDITS-cu.md`. Gồm LPC, OpenGameArt, Jungle Ruins, pixelfx (MIT), font Baloo 2 và Nunito (OFL).
- **Ảnh Linh và 5 icon nhóm:** người chơi tạo bằng Gemini. File gốc ở `thietke/linh.png` và `thietke/linh-5icon.png` (game cũ: `thuki.png`, `5icon.png`); cắt bằng `node tools/art/cat-linh.mjs`.
- **Lời thoại:** người chơi soạn bằng ChatGPT, nằm trong `solieu-cu.js` (`LNL`, `RHV`…).
- **File hình của game cũ:** `sprites.js`, `bgart.js`, `gear.js`, `fxart.js`, `skills.js`, `pets.js`. Chép sang được nếu vẫn dùng.

## 10. Thứ tự làm lại đề xuất

Mỗi đợt làm trong 1 buổi. Người dùng duyệt trang mô tả của đợt trước khi làm.

1. ✅ **Khung (xong 21/12/2026):** chia thư mục `data/`, `logic/`, `ui/`, `art/`. Bản lưu có số phiên bản. Vòng lặp game, bản đồ thị trấn, test logic bằng node.
2. ✅ **Thợ săn đi lại (xong 22/12/2026):** triệu hồi, nhu cầu và 4 công trình dịch vụ, thẻ thợ săn. Chi tiết ở `mota/dot-2.md`. Tạm thời dịch vụ miễn phí và thợ săn đấu bù nhìn ở Khu tập luyện; Đợt 3 đã bỏ cả hai.
3. **Săn quái (xong 22/12/2026, chi tiết ở `mota/dot-3.md`):** Rừng Sương, vàng, kinh nghiệm, nguyên liệu, thưởng săn quái, nâng công trình.
4. ✅ **Thanh lệnh của Linh (xong 22/12/2026, chi tiết ở `mota/dot-4.md`):** chạm thợ săn để ra lệnh qua thư ký Linh; nút chưa có thì gạch chéo.
5. ✅ **Trang bị (xong 22/12/2026, chi tiết ở `mota/dot-5.md`):** Shop, Lò rèn (chế tạo, cường hóa tới +20), Kho, phân rã. Người chơi ra lệnh mua, không mua chịu; thợ săn thiếu tiền thì thị trấn góp.
6. ✅ **Đầm Lầy, Núi Lửa, bậc thế giới (xong 22/12/2026, chi tiết ở `mota/dot-6.md`):** hai khu, Thủ lĩnh, đồ mới, thức tỉnh, thế giới 0 đến 50, đồ theo bậc, boss Hư Không và Lõi thế giới.
7. **Học viện:** mô tả ở `mota/dot-7.md`. **7a** (xong 23/12/2026) học 3 kỹ năng, tự tung chiêu; **7b** (xong 23/12/2026) nghề 2 và Ấn Ký.
8. **Ngục Sâu** (`mota/dot-8.md`): **8a** (xong 23/12/2026) Ngục Sâu, Mũ và Đai, thử thách tuần; **8b** (xong 23/12/2026) nghề 3; **8c** (xong 23/12/2026) Bí Pháp. Xong thì đo lại boss Hư Không ở các thế giới cao.
9. **Nghề 4 và chốt sức boss:** mô tả ở `mota/dot-9.md`. Đã xong 9a (nhận nghề, cây kỹ năng, dòng 1, 3, 5, 7) và 9b (dòng 2, 4, 6); 9c (đo, chốt boss tuần, boss thế giới, boss Hư Không) xong 24/12/2026, làm sau Đợt 10.
10. ✅ **Trang bị bậc 7, vũ khí bậc 8:** `mota/dot-10.md`. Sức boss tuần và boss thế giới đã đo, chốt 24/12/2026.
11. ✅ **Bốn công trình mới, Tiệm thuốc, Bảng tin làng, Danh vọng, thú cưng:** mô tả ở `mota/dot-11.md`, duyệt 24/12/2026. **11a** (xong 24/12/2026) bốn công trình mới và Tiệm thuốc; **11b** (xong 24/12/2026) Bảng tin làng, Danh vọng; **11c** (xong 24/12/2026) thú cưng.
12. ✅ **Nhiệm vụ ngày:** mô tả ở `mota/dot-12.md`, duyệt và xong 24/12/2026.
13. ✅ **Điểm danh:** mô tả ở `mota/dot-13.md`, duyệt và xong 24/12/2026.
14. ✅ **Thành tựu:** mô tả ở `mota/dot-14.md`, duyệt và xong 24/12/2026.
15. ✅ **Cửa hàng đá quý và vỏ giao diện mới:** mô tả ở `mota/dot-15.md`, xong 24/12/2026.
16. ✅ **Thám hiểm:** 3 con thú đi chung một chuyến, thay cho thợ săn (người dùng đổi hướng 24/12/2026), mô tả ở `mota/dot-16.md`, duyệt và xong 24/12/2026.
17. **Quỷ Vây Thành, thời tiết, Sổ tay quái vật:** mô tả ở `mota/dot-17.md`, duyệt 24/12/2026. **17a** ✅ Quỷ Vây Thành (gồm cả Tái thiết tường cũ), **17b** ✅ thời tiết và Sổ tay quái vật (26/12/2026).
18. **Ánh sáng mới** ✅ (người dùng duyệt 26/12/2026 sau bản thử Rừng Sương): cả game có ánh sáng theo giờ, đèn và đuốc ban đêm, bóng đổ, sương ở rìa bản đồ, hạt bay riêng từng khu, tia lửa và chớp sáng khi đánh. Chỉ là phần nhìn, không đổi luật chơi. Bật Giảm hiệu ứng thì vẽ như cũ. Thời tiết ở 17b dùng lớp này.
19. **Sự kiện theo mùa** (duyệt 27/12/2026): **18a** ✅ khung chung và Giáng sinh; **18b** ✅ Tết; **18c** Trung thu.
20. **Âm thanh và nhạc, sự kiện cuối tuần, Mũ và Đai bậc 6** (duyệt 27/12/2026, mô tả `mota/dot-19.md`): **19a** ✅ âm thanh và nhạc; **19b** ✅ sự kiện cuối tuần (số ở `game/data/tuan.js`); **19c** ✅ Mũ và Đai bậc 6.
21. **Đi tới nơi rồi mới tương tác** (người dùng yêu cầu 27/12/2026): ✅ mô tả ở `mota/dot-20.md`, duyệt và xong 27/12/2026. Mua đồ, học kỹ năng, nghề, Bí Pháp: gọi tới Shop hoặc Học viện, tới nơi hiện biểu tượng, chờ 60 giây, bấm mới chọn và trả.
22. **Shop mới, rương và 6 ô tím** (người dùng yêu cầu 27/12/2026): mô tả ở `mota/dot-21.md`; ✅ 21a (rương Tiếp tế, rương Thú cưng, món bán thêm, ô thú thứ hai); ✅ 21b, xong 2/1/2027 (ngoại trang, 8 bộ, rương và quầy Ngoại trang).
22. **Các hệ thống ◻ còn lại:** làm dần, cái nào người chơi thật sự thích thì làm trước.
