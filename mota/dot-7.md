# Đợt 7: Học viện, kỹ năng và nghề 2 (7a và 7b xong 23/12/2026)

Mục tiêu: thợ săn tới Học viện học 3 kỹ năng của nghề, tự tung chiêu khi đánh. Ai đủ mạnh thì chọn 1 trong 3 hướng nghề 2.

Ký hiệu: **[cũ]** số của game cũ, **[mới]** số người dùng đã chốt khi làm lại (`SK`, `SK2` trong `solieu-moi.js`), **[đề xuất]** Claude đề xuất, chờ duyệt.

## 0. Các mục đã hỏi

Người dùng trả lời 23/12/2026: **A, B, E theo đề xuất**. **C: nghề 2 và nghề 3 có 30 cấp**; kỹ năng 1–3 làm theo đề xuất ở bảng. **D đồng ý** (300 đá quý). Kỹ năng 2 chỉ có 5 cấp. DPS trên thẻ **không tính kỹ năng**. Dòng **sát thương kỹ năng** tạm bỏ. **F còn chờ**: người dùng hỏi có dòng này thật không. Có: game cũ có dòng giảm hồi chiêu 5–10%, nhưng chỉ ở nhẫn và dây chuyền. Chưa đưa vào game.

| | Chuyện | Đề xuất |
|---|---|---|
| A | Ấn Ký lấy từ đâu | Như Hắc Linh của game cũ: người cấp 100, thức tỉnh 5 lần không lên cấp nữa thì **100 EXP đổi thành 1 Ấn Ký**, của riêng người đó. |
| B | Thời gian hồi tính từ lúc nào | Từ lúc **hiệu ứng hết**. Nếu tính từ lúc tung chiêu thì Cuồng nộ cấp 10 (kéo dài 15 giây, hồi 10,9 giây) không bao giờ tắt, Chiến binh mạnh gấp 8 lần, còn nghề khác gấp 4 đến 5,5 (mục 5). |
| C | Cấp kỹ năng tối đa | **2 + 2 × cấp Học viện**: Học viện cấp 0 học tới cấp 2, cấp 4 học tới cấp 10. Đúng nhịp game cũ. |
| D | Đổi nghề 2 | **Lệnh Hoàn Nghề 300 đá quý**, bỏ nghề 2 và trả lại đủ Ấn Ký đã dùng. Game cũ trả đủ, nhưng không bán Lệnh. |
| E | Boss có bị choáng không | Boss **không bị choáng, hóa đá**. Giảm tốc đánh vẫn có tác dụng. |
| F | Dòng "giảm hồi chiêu" của đồ bậc 6 | Cộng dồn **tối đa 40%**. Không giới hạn thì 5 món cùng dòng ở +20 được tới 75%. |

Chia làm 2 lần: **7a** Học viện và 3 kỹ năng; **7b** nghề 2 và Ấn Ký.

## 1. Học kỹ năng (7a)

- Mỗi nghề 3 kỹ năng: kỹ năng 1 (chủ động, 10 cấp), kỹ năng 2 (chủ động, 5 cấp), kỹ năng 3 (bị động, 10 cấp) [mới].
- Thợ săn trả bằng **vàng riêng**, tự đi tới Học viện, đứng học 2 giây [cũ].

| Lên cấp | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Vàng [cũ] | miễn phí | 500 | 2.000 | 4.500 | 8.000 | 12.500 | 18.000 | 24.500 | 32.000 | 40.500 |

- Học đủ một kỹ năng 10 cấp tốn 142.500 vàng, kỹ năng 5 cấp tốn 15.000.
- **Tự học** [cũ]: bật sẵn, tắt được ở Học viện. Đủ vàng thì tự đi học kỹ năng thấp cấp nhất. Nhu cầu, trả nợ, món đã đặt mua và phí thức tỉnh được ưu tiên trước [đề xuất].
- Thiếu vàng thì người chơi góp, như góp mua đồ [cũ].
- Nâng Học viện: cùng giá với các công trình khác (nửa giá vàng Tòa thị chính + 50 nguyên liệu cùng bậc) [đề xuất].

## 2. Kỹ năng khi đánh (7a)

Số liệu như bảng đang hiện ở thẻ thợ săn, tab Kỹ năng [mới]. Luật dùng chiêu [đề xuất]:

- Thợ săn **tự tung chiêu**, dùng cả khi săn quái và đánh boss.
- **Chiêu đánh** (Bắn liên thanh, Lôi tiễn, Ánh sáng thần, Chém vòng cung) và chiêu tăng sức đánh (Cuồng nộ, Thét xông trận, Tập trung): hồi xong là dùng khi đang đánh.
- **Chiêu phòng thủ** (Tránh né, Giáp băng, Lá chắn): dùng khi HP dưới 80%.
- Diện rộng là bán kính 130, bằng chiêu của vũ khí bậc 6. Mỗi lần trúng tính chí mạng riêng và trừ DEF.
- "DPS" trong mô tả là sát thương mỗi giây của đòn thường, đã gồm chí mạng, giống vũ khí bậc 6. Chiêu không kích hoạt dòng "khi tấn công" và đòn kép.
- Né tránh và CRIT cộng từ kỹ năng được vượt giới hạn 50% và 100% [mới].
- Quái hiện chưa biết né, nên chữ "bỏ qua né tránh" chưa có tác dụng. Vẫn giữ để dùng cho Ngục Sâu.

**Mở khóa theo Học viện:**

- 3 dòng vũ khí Núi Lửa đang chờ: Ánh sáng thần đánh thêm 1 đòn, Lôi tiễn thêm lượt phóng, sát thương Lôi tiễn.
- Dòng sát thương kỹ năng 20–35% của đồ bậc 6: người dùng **tạm bỏ** 23/12/2026, kho vẫn 18 dòng; món lỡ rèn ra dòng này được đổi sang dòng khác cùng mức. Dòng giảm hồi chiêu chờ người dùng quyết (mục F).

## 3. Nghề 2 (7b)

- **Điều kiện** [cũ]: cấp 100, thức tỉnh 5 lần, 100.000 Ấn Ký. Người chơi chọn hướng, thợ săn tới Học viện nhận nghề.
- Kỹ năng nghề 2 có **30 cấp** [cũ]. Lên cấp n tốn 5.000 + 2.000 × (n − 1) Ấn Ký [cũ]: cấp 2 tốn 7.000, cấp 30 tốn 63.000, đủ 30 cấp tốn 1.015.000.
- Không cần Học viện lên cấp mới mở nghề 2 [cũ].

| Nghề | Hướng 1 | Hướng 2 | Hướng 3 |
|---|---|---|---|
| Chiến binh | Song Kiếm Khách, đánh thêm tay trái | Huyết Ma, chiêu mạnh một mục tiêu và hồi máu | Cuồng Chiến Sĩ, nện đất cả vùng |
| Cung thủ | Ưng Nhãn, mưa tên cả vùng | Thần Xạ, một mũi rất mạnh và choáng | Linh Cung Sư, chim lửa và quái nhận thêm sát thương |
| Pháp sư | Đạo Trưởng, bão băng làm chậm | Tà Thuật Sư, hóa đá một mục tiêu | Viêm Đế, thiên thạch cả vùng |
| Hiệp sĩ | Thánh Kỵ Sĩ, miễn sát thương và hồi máu | Ngân Giáp Vệ, tăng ATK và Ánh sáng thần 2 đòn | Hắc Hiệp Sĩ, đòn lan và quái nhận thêm sát thương |
| Sát thủ | Thiết Kỵ, giảm sát thương nhận và Chém vòng cung 2 đòn | Ảnh Thương Khách, chiêu mạnh một mục tiêu và choáng | Thương Thánh, xoay thương cả vùng |

Số đầy đủ ở bảng Nghề 2 trong `GDD.md` [mới]. Thánh Ân dùng khi HP dưới 50% [cũ].

Luật Claude tự chọn khi làm 7b (đổi được):

- Nhận nghề và lên cấp đều phải tới Học viện đứng 2 giây; Ấn Ký trả ngay lúc bấm. Tự học tự nâng cấp nghề 2 khi đủ Ấn Ký, nhưng không tự chọn hướng.
- Vạn Tiễn, Băng Phong Bão: các đợt cách nhau 0,4 giây, rơi đúng chỗ con quái lúc tung chiêu.
- Quái "nhận thêm sát thương": cả đội cùng hưởng, không cộng dồn, giữ mức cao nhất. Boss cũng chịu.
- "% DPS" của mọi chiêu không ăn theo Cuồng nộ. Nếu ăn theo thì Huyết Ma mạnh gấp 15 lần, trong khi các hướng khác gấp 4 đến 10.
- Hắc Nhận: con bị đánh chính cũng nhận thêm sát thương.

**Nhịp kiếm Ấn Ký**, đo bằng code hiện tại, 10 người cấp 100 săn Núi Lửa liên tục (khoảng 300 con mỗi người mỗi giờ):

| | Ấn Ký mỗi giờ | Mở nghề 2 | Từ cấp 1 lên 30 |
|---|---|---|---|
| Thế giới 5 | khoảng 60.000 | 1,7 giờ | thêm 17 giờ |
| Thế giới 8 | khoảng 115.000 | 0,9 giờ | thêm 8,8 giờ |

Vắng mặt vẫn được Ấn Ký theo tỉ lệ EXP vắng mặt.

## 4. Màn hình

- **Học viện:** chọn thợ săn, hiện 3 kỹ năng của người đó, mỗi kỹ năng có cấp, mô tả của cấp hiện tại, giá và nút **Nâng**; thiếu vàng thì có nút **Góp**. Bên dưới là ô Nghề 2. Có công tắc Tự học.
- **Thẻ thợ săn, tab Kỹ năng:** thay chữ "chưa học" bằng cấp thật, thêm ô nghề 2 và số Ấn Ký. Tên nghề trên thẻ đổi thành tên hướng.
- **Chọn hướng nghề 2:** 3 thẻ cạnh nhau (điện thoại xếp dọc), có bước xác nhận.
- **Linh:** nút Kỹ năng trong nhóm Học hết gạch chéo, bấm là mở Học viện đúng người đó.
- **Bản đồ:** tên chiêu bay lên khi tung; vẽ hiệu ứng bằng code (tia sét, vòng chém, mưa tên, bão băng, thiên thạch). Có "Giảm hiệu ứng" thì chỉ hiện chữ.

## 5. Sức mạnh sau khi học

Tính trên giấy, chưa mô phỏng: đánh một mục tiêu, kỹ năng cấp tối đa, đồ bậc 6 +20, theo cách hồi ở mục B. Số là gấp mấy lần so với chỉ đánh thường.

| Nghề | Kỹ năng cấp 1 | Kỹ năng cấp tối đa | Thêm nghề 2 cấp 30 (hướng 1 / 2 / 3) |
|---|---|---|---|
| Chiến binh | 1,6 | 5 | 9,1 / 7,1 / 5,6 |
| Cung thủ | 2,1 | 5,5 | 6,7 / 7,9 / 6,9 |
| Pháp sư | 1,6 | 4,3 | 5,6 / 7,4 / 6 |
| Hiệp sĩ | 1,7 | 4,5 | 4,5 / 8,6 / 5 |
| Sát thủ | 1,6 | 4 | 5,5 / 7 / 4,5 |

- Các hướng thấp số hơn là hướng đánh cả vùng, phòng thủ hoặc tăng sức cho cả đội.
- Thợ săn sẽ mạnh lên nhiều, nên **boss Núi Lửa, boss Hư Không và boss tuần sẽ dễ hơn hẳn**. Đợt này không đổi số của boss. Làm xong sẽ đo lại và đưa số để người dùng quyết; boss thế giới vẫn chờ đủ nghề 2, 3, 4 như đã dặn.

**Đo sau khi làm 7a** (chưa có nghề 2, chưa đổi số boss nào). Boss Hư Không ở thế giới 5, đội 10 người đồ Đầm Lầy +20 đủ dòng tối đa, đúng đội đã chốt mốc 8 phút:

| Kỹ năng | Thời gian hạ |
|---|---|
| Không dùng chiêu | 7,3–8,2 phút |
| Cấp 1 | 2,6–3,5 phút |
| Cấp tối đa | khoảng 25 giây |

Thêm nghề 2 (kỹ năng 1–3 tối đa, 3 hướng chia đều): cấp 1 khoảng 20 giây, cấp 30 khoảng 15 giây.

Sức từng nghề, mô phỏng 10 phút đánh một mục tiêu đứng yên, đồ Đầm Lầy +20, gấp mấy lần chỉ đánh thường:

| Nghề | Kỹ năng cấp 1 | Kỹ năng tối đa | Thêm nghề 2 cấp 30 (hướng 1 / 2 / 3) |
|---|---|---|---|
| Chiến binh | 1,6 | 4,8 | 8,7 / 7 / 5,4 |
| Cung thủ | 2,4 | 6,6 | 7,6 / 9 / 8,7 |
| Pháp sư | 1,7 | 5,4 | 7,8 / 8,5 / 7 |
| Hiệp sĩ | 1,8 | 5,2 | 5,2 / 10,4 / 5,8 |
| Sát thủ | 1,5 | 3,5 | 4,9 / 6,2 / 4,1 |

Boss tuần ở thế giới 6, đội 4 người đồ Núi Lửa +20: mỗi lượt gây 0,3% máu khi chưa có chiêu, 0,7% ở cấp 1, 2% ở cấp tối đa.

## 6. Chưa làm ở đợt này

- Nghề 3, nghề 4, Bí Pháp.
- Vũ khí bậc 7: trạng thái riêng cần cả nghề 3.
- Hình thợ săn trên bản đồ không đổi theo nghề 2; Thiết Kỵ chưa có ngựa.
- Phần cộng thêm Ấn Ký của Thư viện tri thức.

## 7. Hình và chữ (làm song song)

15 icon kỹ năng gốc đã có. Cần thêm:

**Gemini, `thietke/icon-nghe2.png`:**

> Vẽ 15 icon kỹ năng pixel art cho một game idle trung cổ hậu tận thế, tự sáng tác, không giống game nào. Một ảnh dọc 1024 × 1706 chia lưới đều 3 cột × 5 hàng, mỗi ô một icon nằm giữa, chừa lề, cùng cỡ. Hàng 1, chiến binh: hai thanh kiếm bắt chéo; vòng khí đỏ đen xoáy hút máu; búa lớn nện nứt mặt đất. Hàng 2, cung thủ: chùm mũi tên rơi như mưa; một mũi tên sáng xuyên qua tấm khiên; chim lửa đỏ dang cánh. Hàng 3, pháp sư: cơn bão tuyết xoáy; con mắt đá nứt nẻ tỏa lời nguyền; thiên thạch bốc cháy đang rơi. Hàng 4, hiệp sĩ: khiên vàng tỏa hào quang; thanh kiếm bạc sáng loáng; thanh kiếm đen quấn lửa tím. Hàng 5, sát thủ: đầu chiến mã mặc giáp sắt; bóng đen cầm thương lao tới; ngọn thương xoay thành vòng tròn gió. Viền đậm, ánh sáng từ trên trái, không dùng màu xanh lá trên icon. Nền trơn một màu xanh lá #00FF00, không chữ, không khung, không bóng đổ, không kẻ vạch chia ô.

**ChatGPT, `thietke/loi-hoc-vien.txt`:**

> Viết lời thoại bong bóng cho thợ săn trong một game idle pixel trung cổ hậu tận thế, tự sáng tác, không giống game nào. Giọng đời thường, hơi hài, tiếng Việt, xưng "ta", mỗi câu tối đa 28 ký tự, không emoji. Viết 5 nhóm, mỗi nhóm 10 câu, đánh số 1–10: (1) đang đi tới Học viện để học kỹ năng; (2) vừa học xong, lên cấp kỹ năng; (3) hô khi tung chiêu tấn công, dùng được cho mọi nghề; (4) dùng chiêu phòng thủ khi sắp gục; (5) vừa được phong nghề mới, tự hào. Chỉ trả về tên nhóm và danh sách đánh số.

## 8. Phần kỹ thuật và kiểm tra

- Số ở `data/kynang.js`, luật ở `logic/kynang.js` (số của từng cấp), `logic/hocvien.js` (học) và `logic/chieu.js` (tung chiêu, hồi chiêu). Bản lưu tăng một phiên bản: `h.kn` cấp 3 kỹ năng, `h.n2` hướng và cấp nghề 2, `h.ak` Ấn Ký.
- DPS trên thẻ thợ săn không tính kỹ năng (người dùng chốt 23/12/2026), cũng không tính chiêu của vũ khí (chốt 24/12/2026): chỉ đòn thường.
- Test logic: số khớp `solieu-moi.js`, giá và giới hạn cấp, tự học, hồi chiêu, từng chiêu của 5 nghề, 15 hướng nghề 2, đổi nghề trả đủ Ấn Ký, chuyển bản lưu cũ. Test màn hình: Học viện, thẻ kỹ năng, chọn nghề 2 trên điện thoại, iPad ngang, iPad dọc.
- Cuối đợt mô phỏng: sức từng nghề so với bảng mục 5, thời gian hạ boss Núi Lửa, Hư Không và boss tuần.
