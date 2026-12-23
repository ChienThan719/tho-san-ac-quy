# Đợt 11: bốn công trình mới, Tiệm thuốc, Bảng tin làng, Danh vọng, thú cưng (duyệt 24/12/2026; 11a, 11b đã làm)

Mục tiêu: mọi công trình trên bản đồ đều có tác dụng thật, và có việc để làm giữa các lần đánh boss.

Ký hiệu: **[cũ]** số của game cũ, **[chốt]** số người dùng đã chốt trong `GDD.md`, **[đề xuất]** Claude đề xuất, người dùng duyệt 24/12/2026.

Chia làm 3 lần, mỗi lần chơi được ngay:

- **11a:** Ngân hàng, Thư viện, Suối nước, Bia đá và Tiệm thuốc.
- **11b:** Bảng tin làng, Danh vọng, các nhánh của Cây Thế Giới.
- **11c:** thú cưng.

## 0. Các mục cần chọn

| | Chuyện | Đề xuất |
|---|---|---|
| A | Bia đá, Suối nước, thuốc làm đội mạnh hơn mốc đã dùng để chốt sức boss | **Giữ nguyên sức boss.** Muốn nâng tối đa phải chơi rất lâu, nên coi như phần thưởng (mục 2). |
| B | Thuốc hồi máu bậc 5 chỉ hồi 294.000 HP, còn thợ săn từ thế giới 6 có 13–45 triệu HP | **[chốt]** Tiệm thuốc có thêm mục **Nâng cấp thuốc** để tăng lượng hồi HP. Mức tăng và giá là đề xuất, xem mục 3. |
| C | Làm thuốc có cần nguyên liệu không | **[chốt] Có.** Số lượng là đề xuất, xem mục 3. |
| D | Danh vọng lấy từ đâu | Chỉ từ **Bảng tin làng**, mỗi yêu cầu 5 điểm. |
| E | Trứng thú cưng rơi thế nào | Trong Ngục Sâu, **2% mỗi tầng vượt qua**, khoảng 1 trứng mỗi lượt đủ 50 tầng. |

## 1. Bốn công trình mới (11a)

- Mở khi Tòa thị chính đạt cấp 1, 2, 3, 4. Chỉ số thứ hai mở ở cấp 6, thứ ba ở cấp 7 [chốt].
- Mỗi chỉ số nâng riêng bằng vàng của thị trấn, cộng cho **mọi thợ săn** [chốt].

| Công trình | Chỉ số | Cấp 1 | Mỗi cấp thêm | Cấp tối đa | Ở cấp tối đa |
|---|---|---|---|---|---|
| Ngân hàng | Vàng thợ săn nhận | 5,15% | 0,15% | 200 | 35% |
| | Nhặt Đá cường hóa: cơ hội thêm 1 viên | 5,15% | 0,15% | 200 | 35% |
| | Nhận Tinh thể cường hóa: cơ hội thêm 1 viên | 5,15% | 0,15% | 200 | 35% |
| Thư viện tri thức | EXP nhận | 10% | 0,5% | 200 | 109,5% |
| | Ấn Ký nhận | 5,15% | 0,15% | 200 | 35% |
| | Cổ Thư nhận | 5,15% | 0,15% | 200 | 35% |
| Suối nước sinh mệnh | No đủ, Tâm trạng, Thể lực tối đa | 5,15% | 0,15% | 200 | 35% |
| | HP | 5,15% | 0,15% | 200 | 35% |
| | DEF | 5,15% | 0,15% | 200 | 35% |
| Bia đá dũng cảm | Tốc chạy | 5,15% | 0,15% | 300 | 50% |
| | ATK | 5,15% | 0,15% | 300 | 50% |
| | Sát thương chí mạng (cộng thẳng điểm %) | 5,15% | 0,15% | 300 | 50% |

- ATK (Bia đá), HP, DEF ở đây là **% cộng thêm** [chốt]: cộng chung với % của trang bị, Bí Pháp, Ngục, kỹ năng rồi mới nhân một lần.
- **Giá nâng** cấp n: 1.000 × 1,03^(n − 1) vàng, [chốt]. Đo thử đội thường 10 người:

| Thế giới | Thị trấn thu mỗi phút | Nâng 1 chỉ số lên 200 (12,3 triệu) | Nâng 1 chỉ số lên 300 (237 triệu) |
|---|---|---|---|
| 6 | 49.000 vàng | khoảng 4 giờ | khoảng 80 giờ |
| 7 | 60.000 vàng | khoảng 3,5 giờ | khoảng 65 giờ |
| 10 | 88.000 vàng | khoảng 2,5 giờ | khoảng 45 giờ |

  Đủ cả 12 chỉ số tốn khoảng 820 triệu vàng, tức hơn 150 giờ ở thế giới 10. Giữ giá này [chốt].
- **Giao diện:** bấm công trình ra bảng 3 chỉ số. Mỗi dòng có tên, cấp, số đang có, giá và nút **+1**, **+10**. Chỉ số chưa mở thì mờ, ghi "Cần Tòa thị chính cấp 6".

## 2. Ảnh hưởng tới sức boss (mục A)

Bia đá đủ 50% ATK không phải là mạnh thêm 50%, vì nó cộng chung với % đang có:

| Đội mốc | % ATK đang có (ngoài đòn chiêu) | Thêm 50% của Bia đá thì ATK tăng thật |
|---|---|---|
| Thế giới 6, nghề 2 đồ Núi Lửa | khoảng 70% | khoảng 30% |
| Thế giới 9, nghề 3 đồ bậc 7 | khoảng 155% | khoảng 20% |
| Thế giới 10, nghề 4 đồ bậc 7 | khoảng 230% | khoảng 15% |

Đây là mức tối đa. Dòng sát thương chí mạng làm mạnh thêm nữa, chưa đo. Làm xong 11a mình đo lại ba boss và báo số, không tự đổi.

## 3. Tiệm thuốc (11a)

Năm loại, mỗi người mang tối đa 5 chai mỗi loại [chốt]. Bậc thuốc theo cấp Tiệm thuốc.

| Bậc | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Giá mỗi chai (vàng) | 90 | 270 | 810 | 2.430 | 7.290 | 21.870 |
| Hồi máu, chờ 20 giây | 4.000 | 12.000 | 32.000 | 77.800 | 163.300 | 294.000 |
| Tốc độ: tốc đánh, tốc chạy, 15 giây, chờ 60 giây | ×1,1 | ×1,15 | ×1,2 | ×1,25 | ×1,3 | ×1,35 |
| Sức mạnh: ATK, 15 giây, chờ 60 giây | +10% | +15% | +20% | +25% | +30% | +35% |
| Phòng ngự: DEF, 15 giây, chờ 60 giây | +10% | +15% | +20% | +25% | +30% | +35% |
| May mắn: +100% nguyên liệu nhặt, chờ 300 giây | 60 giây | 90 giây | 120 giây | 150 giây | 180 giây | 210 giây |

- **Nguyên liệu** [đề xuất], cùng luật với nấu món: 20 nguyên liệu thường cùng bậc ra 10 chai của một loại, xong ngay, không giới hạn. Bậc 0 không cần nguyên liệu. Có công tắc **Tự pha**, luôn chừa lại 50 nguyên liệu mỗi bậc.
- **Nâng cấp thuốc** [đề xuất số]: chỉ tăng lượng hồi của Thuốc hồi máu, áp dụng cho mọi bậc. Tối đa cấp 100, mỗi cấp thêm 20% **của số gốc** (cộng dồn, không nhân chồng). Giá lên cấp n là 10.000 × 1,08^(n − 1) vàng.

| Cấp nâng | Lượng hồi | Một chai bậc 5 hồi | Tổng vàng đã tốn |
|---|---|---|---|
| 0 | ×1 | 294.000 | 0 |
| 25 | ×6 | 1.764.000 | 731.000 |
| 50 | ×11 | 3.234.000 | 5,7 triệu (khoảng 2 giờ thu nhập ở thế giới 6) |
| 100 | ×21 | 6.174.000 | 275 triệu (khoảng 52 giờ thu nhập ở thế giới 10) |

  Cấp 50 hồi khoảng 24% HP cho người 13 triệu HP ở thế giới 6. Cấp 100 hồi khoảng 14–24% HP cho đội ở thế giới 10. Trong game chỉ hiện số của cấp hiện tại.
- **Ai trả tiền:** thợ săn tự mua bằng vàng riêng, tiền về thị trấn [chốt].
- **Lúc mua** [đề xuất]: đang ở thị trấn, một loại còn từ 2 chai trở xuống, không nợ, và mua rồi vẫn còn đủ tiền cho 5 lượt dịch vụ. Không mua chịu. Tiệm từ cấp 1 trở lên thì không bán thuốc bậc 0 nữa, để túi 5 chai không bị chiếm chỗ.
- **Lúc uống** [đề xuất], tự động:
  - Hồi máu: HP dưới 40%. Riêng boss Hư Không uống khi dưới 60%, vì ở trận đó thợ săn rút về chữa từ 55%.
  - Sức mạnh, Tốc độ, Phòng ngự: chỉ khi đánh Thủ lĩnh, boss, bí cảnh, Ngục Sâu, để khỏi phí tiền vào quái thường.
  - May mắn: khi bắt đầu săn ở khu săn.
- **Công tắc** ở Tiệm thuốc: bật tắt từng loại cho cả thị trấn. Bật sẵn Hồi máu, bốn loại kia tắt sẵn [đề xuất].
- Thanh lệnh của Linh: nút **Thuốc** gọi người đó đi mua ngay, không chừa tiền.

## 4. Bảng tin làng (11b)

- Luôn có **3 yêu cầu** [cũ]. Xong một cái, 10 phút sau có cái mới. Yêu cầu để quá 1 giờ thì được bấm đổi cái khác [đề xuất, dựa theo hai mốc giờ của game cũ].

| Loại [cũ] | Nội dung [đề xuất] |
|---|---|
| Gom vật liệu | Nộp 30 nguyên liệu thường cùng loại, bậc của thế giới đang mở, lấy từ Kho. Bấm **Nộp**. |
| Diệt quái | Hạ 100 quái ở một khu. Tự đếm. |
| Hạ kẻ mạnh | Hạ 3 Tinh anh ở một khu. Tự đếm. |

- **Thưởng mỗi yêu cầu** [đề xuất]: 5 Danh vọng, 5 đá quý, và vàng bằng 3 phút thu nhập gần đây của thị trấn (ít nhất 500).
- **Chuyện dân làng** [cũ]: 7 người dân, từ Bà Tư bán bánh tới Anh Lực đánh cá. Mỗi người có một chuyện 3 bước. Yêu cầu trong chuyện thưởng ×1,5; xong cả chuyện nhận thêm 150 đá quý, mỗi chuyện một lần. Lời kể lấy lại từ `solieu-cu.js`, không cần viết mới.
- **Giao diện:** bảng 3 tờ giấy: tên người dân, lời nhờ, thanh tiến độ, quà, nút **Nộp** hoặc **Nhận quà**. Có yêu cầu xong thì Bảng tin làng trên bản đồ hiện dấu chấm than.

## 5. Danh vọng và Cây Thế Giới (11b)

Ba nhánh, 9 nút [cũ]. Mức mỗi cấp là [cũ]; cấp tối đa 10 và giá là [đề xuất].

| Nhánh | Nút | Mỗi cấp [cũ] | Cấp tối đa | Ở cấp tối đa |
|---|---|---|---|---|
| Kinh tế | Vàng thợ săn nhận | +2% | 10 | +20% |
| | Giá nâng công trình | −4% | 10 | −40% |
| | Thưởng săn quái | +3% | 10 | +30% |
| Chiến đấu | ATK cả thị trấn | +1% | 10 | +10% |
| | DEF cả thị trấn | +1% | 10 | +10% |
| | EXP | +3% | 10 | +30% |
| Sinh hoạt | Hồi thể lực | +5% | 10 | +50% |
| | Hao no đủ, tâm trạng | −3% | 10 | −30% |
| | Ô Phòng chờ | +1 ô | 3 [cũ] | +3 ô |

- Giá cấp n: **5 × n Danh vọng**. Đủ cả cây là 2.230 Danh vọng, tức 446 yêu cầu. Nếu mỗi giờ xong khoảng 12 yêu cầu thì mất gần 40 giờ chơi.
- "Giá nâng công trình" chỉ giảm **vàng** khi nâng cấp công trình, không giảm nguyên liệu, không giảm 12 chỉ số ở mục 1.
- Cây Thế Giới vẫn là chỗ thức tỉnh; bảng của nó thêm mục **Danh vọng**.

## 6. Thú cưng (11c)

Mỗi thợ săn dắt theo 1 con, chạy sau lưng trên bản đồ, có ô riêng trên thẻ thợ săn.

| Loài [cũ] | Cộng cho người dắt | Thường | Hiếm | Huyền thoại |
|---|---|---|---|---|
| Sói | ATK | 5% | 10% | 15% |
| Rùa | DEF | 5% | 10% | 15% |
| Cú | Tỉ lệ chí mạng | 3% | 6% | 9% |
| Mèo | Tốc đánh | 5% | 10% | 15% |
| Thỏ | Tốc chạy | 10% | 20% | 30% |

- **Ấp trứng:** 30 phút [cũ], ấp một lúc 1 trứng, tắt game vẫn tính giờ [đề xuất]. Nở ra Thường 70%, Hiếm 25%, Huyền thoại 5% [cũ]; loài ngẫu nhiên.
- **Ghép:** 3 con cùng loài, cùng bậc thành 1 con bậc trên [cũ].
- ATK, DEF của thú là % cộng thêm, cộng chung như mọi % khác. Tỉ lệ chí mạng cộng thẳng điểm %.
- Con đang thừa cất ở Kho, ngăn **Thú cưng**; đổi chủ lúc nào cũng được, không tốn gì [đề xuất].
- Thú theo mùa (Chim Cánh Cụt, Mèo Lì Xì, Thỏ Đèn) để dành cho đợt sự kiện theo mùa.

## 7. Để sang đợt sau

Thám hiểm, Đấu Trường, nhiệm vụ ngày, thành tựu, sự kiện tuần, sự kiện theo mùa, bảng vinh danh, Sổ tay quái vật, nhà riêng, quái công thành, tái thiết tường, tị nạn. Mũ và Đai bậc 6 cũng chưa làm.

## 8. Kỹ thuật

- Thêm vào bản lưu: cấp 12 chỉ số, thuốc trong túi và công tắc thuốc, yêu cầu và chuyện dân làng, Danh vọng và 9 nút, trứng và thú. Mỗi lần 11a, 11b, 11c tăng `PHIEN_BAN` một bậc, có hàm chuyển đổi.
- Phần cộng cả thị trấn đi chung đường với thưởng Ngục (`CONG_TRAN`), vào `chiSo` cùng chỗ với các % khác.
- Test gộp vào file kinh tế, thợ săn, chiến đấu có sẵn, không thêm file riêng cho từng công trình.

## 9. Việc nhờ ChatGPT và Gemini

11a chỉ cần 5 icon thuốc; chưa có hình thì mình dùng icon tạm và vẫn làm được.

**Gemini, ảnh 1**, lưu `thietke/icon-thuoc.png`:

```text
Vẽ 9 icon pixel art cho một game idle về thị trấn thợ săn, phong cách tự sáng tác, không giống game nào có sẵn. Xếp thành lưới 3 cột × 3 hàng, các ô bằng nhau, mỗi icon nằm giữa ô và không chạm mép ô.
Hàng 1: bình thuốc hồi máu màu đỏ; bình thuốc tốc độ màu vàng có hình tia gió; bình thuốc sức mạnh màu cam có hình nắm đấm.
Hàng 2: bình thuốc phòng ngự màu xanh dương có hình khiên; bình thuốc may mắn màu xanh lá có hình cỏ bốn lá; huy chương Danh vọng bằng vàng có hình chiếc lá.
Hàng 3: quả trứng thường màu trắng xám; quả trứng hiếm màu xanh dương có đốm sáng; quả trứng huyền thoại màu vàng cam có vân lửa.
Viền đậm, màu tươi, ánh sáng từ góc trên bên trái, cả 9 icon cùng một nét vẽ. Nền trơn một màu hồng #FF00FF, không bóng đổ, không chữ, không kẻ đường lưới. Ảnh vuông 1536 × 1536.
```

**Gemini, ảnh 2** (cho 11c), lưu `thietke/thu-cung.png`:

```text
Vẽ 5 con thú cưng pixel art cho một game idle về thị trấn thợ săn, phong cách tự sáng tác, không giống game nào có sẵn. Xếp thành lưới 3 cột × 5 hàng, các ô bằng nhau, mỗi con nằm giữa ô và không chạm mép ô.
Mỗi hàng là một con, theo thứ tự: sói con lông xám; rùa mai xanh lá; cú nâu mắt to; mèo cam; thỏ trắng.
Cột 1: đứng yên. Cột 2: đang chạy, chân trước vươn ra. Cột 3: đang chạy, chân thu lại. Riêng cú thì cột 2 cánh giơ lên, cột 3 cánh hạ xuống.
Nhìn hơi từ trên xuống, tất cả quay mặt sang phải, thấy đủ từ đầu tới chân, cùng cỡ và cùng nét vẽ, viền đậm. Nền trơn một màu hồng #FF00FF, không bóng đổ, không chữ, không kẻ đường lưới. Ảnh 1200 × 2000.
```

**ChatGPT** (cho 11a và 11c), lưu `thietke/loi-dot11.txt`:

```text
Viết lời thoại tiếng Việt cho một game idle pixel về thị trấn thợ săn diệt quỷ, tự sáng tác, không giống game nào có sẵn. Đây là lời thợ săn nói trong bong bóng trên đầu, giọng vui, gần gũi, mỗi câu tối đa 40 ký tự, không dùng biểu tượng cảm xúc.
Viết 5 nhóm, mỗi nhóm 8 câu, ghi tên nhóm rồi đánh số từ 1 đến 8:
Nhóm 1: vừa mua thuốc ở Tiệm thuốc.
Nhóm 2: vừa uống thuốc giữa trận đánh.
Nhóm 3: muốn mua thuốc nhưng không đủ tiền.
Nhóm 4: vừa được giao một thú cưng mới.
Nhóm 5: đang đi dạo cùng thú cưng.
Chỉ trả về danh sách, không giải thích thêm.
```
