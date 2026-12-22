# Đợt 5: Trang bị (chờ duyệt)

Mục tiêu: nguyên liệu trong Kho rèn thành đồ, thợ săn mua về mặc, đánh nhanh hơn và bền hơn. Đồ cường hóa được tới +20.

Ký hiệu: **[cũ]** số của game cũ, **[mới]** số đã chốt khi làm lại, **[đề xuất]** Claude đề xuất, chờ người dùng duyệt.

## 0. Cần người dùng chốt

| | Chuyện | Đề xuất |
|---|---|---|
| A | Thợ săn đang nợ thì mua đồ bằng gì | **Mua chịu**, ngừng mua khi nợ từ 3.000 vàng |
| B | Ai quyết định mua | **Thợ săn tự mua** món tốt hơn khi về thị trấn; muốn giữ món nào thì khóa món đó |
| C | Lò rèn cấp 0 cường hóa tới đâu | **Tới +20**, không giới hạn theo cấp Lò rèn |
| D | Dòng phụ chưa có tác dụng (boss, kỹ năng, biến hình) | **Chưa cho ra** ở đợt này, thêm lại khi có boss và Học viện |

**Vì sao cần chốt A.** Mô phỏng 3 giờ, 4 thợ săn, trung bình 6 lần chạy. Có đủ nguyên liệu là rèn ngay, chưa tính thời gian đi tới Shop. "Mỗi giờ" lấy ở giờ cuối.

| Cách mua | Món mặc được (đủ là 24) | Nợ mỗi người | Quái hạ mỗi giờ | Thị trấn thu mỗi giờ |
|---|---|---|---|---|
| Không có trang bị (hiện nay) | 0 | 3.380 | 222 | 9.799 |
| Chỉ mua bằng tiền mặt [cũ] | 1 | 3.424 | 230 | 10.413 |
| Mua chịu, ngừng ở 1.500 | 9 | 3.364 | 294 | 12.648 |
| **Mua chịu, ngừng ở 3.000** | 14 | 3.577 | 314 | 14.734 |
| Phát không, thị trấn không lấy tiền | 23 | 1.245 | 346 | 13.621 |

Mua bằng tiền mặt thì gần như không ai có đồ. Mua chịu tới 3.000 thì nợ gần như không đổi so với hiện nay, mà thị trấn thu nhiều hơn khoảng một nửa.

## 1. Vòng trang bị

1. Thợ săn bán nguyên liệu ở Chợ, nguyên liệu vào Kho (đã có).
2. Người chơi rèn đồ ở **Lò rèn**, tốn nguyên liệu, xong ngay [cũ]. Đồ mới vào Kho.
3. **Shop trang bị** bày các món trong Kho chưa khóa. Thợ săn tới mua và mặc luôn. Tiền về thị trấn đủ 100% [mới].
4. Món cũ đang mặc trở về Kho, để bán cho người khác hoặc phân rã [đề xuất].
5. Người chơi cường hóa món thợ săn đang mặc.

## 2. Trang bị bậc 0 (đồ Rừng Sương)

| Ô | Chỉ số [cũ] | Giá mua [cũ] | Lông sói | Da trư nhân | Nanh sói | Ngà trư nhân | Mắt sói đêm | Khuyên mũi cổ |
|---|---|---|---|---|---|---|---|---|
| Vũ khí | ATK +100 | 900 | 6 | 6 | 6 | 6 | 2 | 2 |
| Dây chuyền | HP +800 | 600 | 5 | 5 | 5 | 5 | 2 | 1 |
| Nhẫn | HP +800 | 600 | 5 | 5 | 4 | 4 | 1 | 1 |

- Công thức là số của game cũ, ghép vào nguyên liệu mới.
- Vũ khí theo nghề [cũ]: Chiến binh Kiếm, Cung thủ Cung, Pháp sư Trượng, Hiệp sĩ Khiên, Sát thủ Thương.
- **Mũ và Đai chưa có.** Game cũ chỉ cho rơi từ boss và Ngục Sâu, nên hai ô này để trống tới đợt đó.
- Vũ khí và trang sức: mỗi bậc sau gấp đôi chỉ số và giá [cũ]. Đợt 5 chỉ có bậc 0, bậc 1 trở lên đi cùng Đợt 6.

**Giáp chia theo loại [mới].** Nhóm giáp gồm áo giáp, quần, găng tay (và mũ khi có). Tất cả có 6 loại, Rừng Sương có 2: **loại công** và **loại thủ**. Bốn loại kia chờ khu sau. Giáp Rừng Sương có màu xanh lá.

Chỉ số chính (DEF) của mỗi món, bậc sau gấp 3 bậc trước:

| Bậc | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Loại công | 87 | 261 | 783 | 2.349 | 7.047 |
| Loại thủ | 105 | 315 | 945 | 2.835 | 8.505 |

- Dòng phụ cố định theo loại, mọi bậc đều chỉ ra dòng này: loại công **+1–5% tổng ATK**, loại thủ **+1–5% tổng DEF**.
- Hiểu "chỉ số chính" của cả hai loại là DEF: chờ người dùng xác nhận.
- Nguyên liệu [đề xuất]: loại công rèn từ đồ Sói Nhân, loại thủ từ đồ Trư Nhân. Tổng số cái giữ như công thức cũ:

| Món | Giá mua [cũ] | Lông sói / Da trư nhân | Nanh sói / Ngà trư nhân | Mắt sói đêm / Khuyên mũi cổ |
|---|---|---|---|---|
| Áo giáp | 750 | 12 | 10 | 3 |
| Quần | 750 | 10 | 10 | 3 |
| Găng tay | 750 | 10 | 8 | 2 |

- Chọn loại khi tự mua [đề xuất]: Chiến binh, Hiệp sĩ ưu tiên loại thủ; Cung thủ, Pháp sư, Sát thủ ưu tiên loại công.

**Chất lượng**, quay ngẫu nhiên lúc rèn, nhân cả chỉ số lẫn giá [cũ]:

| | Rất kém | Kém | Thường | Hiếm | Tuyệt phẩm |
|---|---|---|---|---|---|
| Tỉ lệ | 10% | 20% | 45% | 20% | 5% |
| Hệ số | ×0,75 | ×0,9 | ×1 | ×1,1 | ×1,25 |

**Dòng phụ của vũ khí và trang sức** (chờ người dùng chốt có chia loại không): món bậc 0 có 1 dòng, giá trị bằng một nửa khoảng gốc [cũ]:

| Có ở | Dòng (khoảng ở bậc 0) |
|---|---|
| Cả hai | ATK 7,5–15%, Tốc đánh 5–10%, CRIT 5–7,5%, ST CRIT 15–17,5%, Né tránh 5–7,5%, Hút máu 5–10% |
| Vũ khí | Đòn kế tiếp ×3 7,5–12,5%, Sát thương lên quái thường 10–15%, Bỏ qua DEF quái 17,5–25% |
| Trang sức | HP 7,5–12,5%, DEF 7,5–12,5%, Tỉ lệ giảm 25% sát thương 7,5–10%, Tốc chạy 5–10%, Giảm hao No đủ / Tâm trạng / Thể lực 5–10% |
| | Vàng nhận thêm 5–10%, Kinh nghiệm nhận thêm 5–10% |

- Số thực tế làm tròn thành số nguyên như game cũ.
- Tạm chưa cho ra (câu D): Sát thương lên boss, Giảm sát thương từ boss, Tỉ lệ biến hình, Giảm hồi chiêu, Sát thương kỹ năng.
- Dòng sát thương theo nhóm quái [mới] chỉ có từ bậc 1, và không ra trên giáp Rừng Sương.

## 3. Thợ săn mua đồ

- Khi về thị trấn và đã hồi đủ nhu cầu, thợ săn xem Shop. Có món tốt hơn món đang mặc và còn dưới hạn nợ thì đi mua.
- "Tốt hơn" là chỉ số chính cao hơn, tính cả cường hóa [cũ]. Có nhiều món thì chọn món tăng nhiều nhất.
- Thiếu tiền thì ghi nợ thêm 10%, trừ dần vào vàng săn được, giống các dịch vụ khác [cũ].
- Hai người không tranh một món: ai chọn trước thì món đó được giữ chỗ.
- Khóa một món thì không ai mua và không phân rã nhầm được.

## 4. Cường hóa

- Lên +1 đến +20 **[mới]**. Tỉ lệ giảm đều từ 100% xuống 50%.
- Vàng bậc 0: +1 là 100, +5 là 244, +10 là 745, +20 là 6.939. Bảng đủ ở `GDD.md` mục 5.
- Thất bại thì mất đá và vàng. Đồ từ +10 trở lên tụt 1 cấp, dưới +10 giữ nguyên [mới].
- **Vàng do người đang mặc trả** [mới], về thị trấn. Thiếu thì ghi nợ như khi mua đồ, cùng hạn 3.000 [đề xuất]. Bấm nút Góp ngay tại chỗ nếu muốn thị trấn trả giúp.
- **Đá cường hóa** lấy trong Kho. Số viên từ +1 đến +20 [cũ]: 1, 1, 1, 2, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20, 23, 26, 30, 35.

| Hiệu quả [cũ] | |
|---|---|
| Chỉ số chính | +8% mỗi cấp tới +10, sau đó +20% mỗi cấp; +10 là ×1,8, +20 là ×3,8 |
| Dòng phụ | ×1,2 từ +5, ×1,5 từ +10, ×1,65 từ +15, ×1,8 ở +20 |
| Giá bán lại món đó | +15% mỗi cấp |

**Nguồn đá:**

| | Quái thường | Tinh anh | Biến dị Xanh | Khác |
|---|---|---|---|---|
| Đá cường hóa [cũ] | 1%, 1 viên | 25%, 1–2 viên | như quái thường | Thợ săn bán cho thị trấn 50 vàng mỗi viên |
| Đá Ánh Sáng [mới] | 0,2% | 3% | 10% | Mua 5.000 vàng, tối đa 10 viên mỗi ngày |

- Đá Ánh Sáng: dùng 1 viên cho lần cường hóa đó, tỉ lệ thành công +10%.
- Với 4 thợ săn, ước chừng 8–9 viên đá cường hóa mỗi giờ. Đưa một món lên +5 tốn 7 viên nếu không trượt, tức khoảng 50 phút.

## 5. Phân rã

- Trả lại một nửa nguyên liệu của công thức và một nửa số đá đã dùng để cường hóa [cũ].
- Chọn nhiều món rồi phân rã một lần. Có nút **Phân rã đồ kém** cho các món Rất kém và Kém chưa khóa. Bấm hai lần mới làm.

## 6. Màn hình

- **Lò rèn** (chạm công trình): hai mục **Chế tạo** và **Cường hóa**.
  - Chế tạo: chọn Vũ khí / Giáp / Trang sức, mỗi món hiện chỉ số và nguyên liệu, thiếu gì tô đỏ. Nút Rèn. Rèn xong hiện món vừa ra với màu chất lượng.
  - Cường hóa: chọn thợ săn, chọn món đang mặc. Hiện chỉ số trước và sau, tỉ lệ, vàng, đá, ô bật Đá Ánh Sáng, nút Cường hóa.
- **Shop trang bị:** các món đang bày, giá, ai đang đi mua. Mua Đá Ánh Sáng cũng ở đây.
- **Tab Kho:** ba mục **Trang bị / Nguyên liệu / Vật phẩm**. Trang bị có lọc theo ô, sắp xếp, khóa, chọn nhiều để phân rã, chấm báo đồ mới.
- **Thẻ thợ săn:** các ô quanh người hiện icon món đang mặc, viền theo chất lượng, số +cường hóa ở góc. Chạm vào ô để xem chỉ số, dòng phụ, nút Cường hóa và Tháo về Kho. DPS và chỉ số tính cả đồ.
- **Trên bản đồ:** mặc giáp, quần, găng hay vũ khí thì hình thợ săn đổi theo, dùng lớp hình đã có sẵn.
- **Thanh lệnh của Linh:** mở nút **Mua đồ** (Vũ khí / Giáp / Trang sức, đi mua ngay) và **Rèn đồ** (mở Lò rèn đúng người đó). Đang quá hạn nợ thì Linh báo.

## 7. Chưa làm ở đợt này

- Cường hóa Thần, Nâng sao, Tiềm ẩn và Nghi thức, vũ khí bậc 6: cần vật phẩm từ boss và Ngục Sâu.
- Khóa dòng, Đổi 1 dòng, roll lại giá trị: món bậc 0 chỉ có 1 dòng, để khi có bậc cao hơn.
- Thuộc tính bộ: lúc này chỉ có đồ Rừng nên chưa có gì để chọn, để Đợt 6.
- Tiệm thuốc và nâng cấp Lò rèn, Shop: chờ nguyên liệu bậc 1.

## 8. Hình và chữ (làm song song)

Chưa có hình thì tạm dùng icon CC0 của game cũ, nên không phải chờ.

**Gemini, `thietke/icon-trangbi.png`:**

> Vẽ 12 icon trang bị pixel art cho một game idle quản lý thị trấn trung cổ hậu tận thế, tự sáng tác, không giống game nào. Một ảnh 1536 × 1152 chia lưới đều 4 cột × 3 hàng, mỗi ô một món nằm giữa, chừa lề, cùng cỡ. Hàng 1: thanh kiếm sắt lưỡi rộng; cây cung gỗ quấn da; cây trượng gỗ gắn đá xanh nhạt; tấm khiên gỗ viền sắt. Hàng 2: cây thương ngắn mũi thép; mũ da đinh tán; áo giáp da lót lông sói; quần da vá. Hàng 3: đôi găng tay da; dây chuyền nanh sói; chiếc nhẫn đồng khắc hoa văn; chiếc đai da khóa đồng. Màu trầm, viền đậm, ánh sáng từ trên trái. Nền trơn một màu hồng cánh sen #FF00FF, không chữ, không khung, không bóng đổ, không kẻ vạch chia ô.

**Gemini, `thietke/icon-da.png`:**

> Vẽ 2 icon vật phẩm pixel art cho một game idle trung cổ hậu tận thế, tự sáng tác, không giống game nào. Một ảnh 1024 × 512 chia 2 cột, mỗi ô một món nằm giữa, chừa lề, cùng cỡ. Ô trái: viên đá cường hóa, khoáng thô màu xanh lam, cạnh sắc. Ô phải: viên đá ánh sáng, tròn hơn, màu vàng trắng, tỏa sáng dịu. Viền đậm, ánh sáng từ trên trái. Nền trơn một màu hồng cánh sen #FF00FF, không chữ, không khung, không bóng đổ, không kẻ vạch chia ô.

**ChatGPT, `thietke/loi-trang-bi.txt`:**

> Viết lời thoại bong bóng cho thợ săn trong một game idle pixel trung cổ hậu tận thế, tự sáng tác, không giống game nào. Giọng đời thường, hơi hài, tiếng Việt, mỗi câu tối đa 28 ký tự, không emoji, không nhắc tên loại vũ khí cụ thể. Viết 4 nhóm, mỗi nhóm 10 câu, đánh số 1–10: (1) vừa mua và mặc đồ mới; (2) cường hóa đồ thành công; (3) cường hóa đồ thất bại; (4) muốn mua đồ nhưng nợ nhiều quá. Chỉ trả về tên nhóm và danh sách đánh số.

## 9. Phần kỹ thuật và kiểm tra

- `data/trangbi.js` (số liệu), `logic/trangbi.js` (rèn, cộng chỉ số, mua, cường hóa, phân rã), `ui/bangtrangbi.js` (Lò rèn, Shop, Kho). `chiSo` cộng thêm đồ đang mặc.
- Bản lưu tăng một phiên bản, bản cũ tự chuyển: chưa ai có đồ, Kho giữ nguyên.
- Test logic: số liệu khớp game cũ, công thức, chất lượng, cộng chỉ số, mua chịu và hạn nợ, giữ chỗ, cường hóa đủ các mốc, tụt cấp, phân rã, chuyển bản lưu.
- Bảng ở mục 0 tính với giáp số cũ. Chạy lại mô phỏng 3 giờ sau khi làm xong, so với bảng ở mục 0.
- Test màn hình: điện thoại, iPad ngang, iPad dọc.
- Chia làm 2 lần đăng: **5a** rèn, Kho, mua, mặc, hiện trên bản đồ; **5b** cường hóa, đá, phân rã, lệnh của Linh.
