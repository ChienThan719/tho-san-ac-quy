# Đợt 5: Trang bị (chờ duyệt)

Mục tiêu: nguyên liệu trong Kho rèn thành đồ, thợ săn mua về mặc, đánh nhanh hơn và bền hơn. Đồ cường hóa được tới +20.

Ký hiệu: **[cũ]** số của game cũ, **[mới]** số đã chốt khi làm lại, **[đề xuất]** Claude đề xuất, chờ người dùng duyệt.

## 0. Cần người dùng chốt

| | Chuyện | Đề xuất |
|---|---|---|
| A | Thợ săn đang nợ thì mua đồ bằng gì | **Mua chịu**, ngừng mua khi nợ từ 3.000 vàng |
| B | Ai quyết định mua | **Thợ săn tự mua** món tốt hơn khi về thị trấn; muốn giữ món nào thì khóa món đó |
| C | Lò rèn cấp 0 cường hóa tới đâu | **Tới +20**, không giới hạn theo cấp Lò rèn |
| D | Vũ khí loại công (192) yếu hơn hẳn loại nhanh (276) | Cho loại công **rẻ hơn**: 600 vàng và ít nguyên liệu, làm đồ dùng tạm |

**Vì sao cần chốt A.** Mô phỏng 3 giờ với số mới, 4 thợ săn, trung bình 10 lần chạy. Có đủ nguyên liệu là rèn ngay, ai cũng dùng vũ khí loại nhanh, chưa tính thời gian đi tới Shop. "Mỗi giờ" lấy ở giờ cuối.

| Cách mua | Món mặc được (đủ là 24) | Nợ mỗi người | Quái hạ mỗi giờ | Thị trấn thu mỗi giờ |
|---|---|---|---|---|
| Không có trang bị (hiện nay) | 0 | 3.114 | 230 | 10.094 |
| Chỉ mua bằng tiền mặt [cũ] | 2 | 3.132 | 240 | 10.873 |
| Mua chịu, ngừng ở 1.500 | 11 | 2.981 | 362 | 12.396 |
| **Mua chịu, ngừng ở 3.000** | 17 | 2.782 | 412 | 15.663 |
| Phát không, thị trấn không lấy tiền | 23 | 684 | 473 | 12.457 |

Mua bằng tiền mặt thì gần như không ai có đồ. Mua chịu tới 3.000 thì nợ không tăng so với hiện nay, mà thị trấn thu nhiều hơn khoảng một nửa.

## 1. Vòng trang bị

1. Thợ săn bán nguyên liệu ở Chợ, nguyên liệu vào Kho (đã có).
2. Người chơi rèn đồ ở **Lò rèn**, tốn nguyên liệu, xong ngay [cũ]. Đồ mới vào Kho.
3. **Shop trang bị** bày các món trong Kho chưa khóa. Thợ săn tới mua và mặc luôn. Tiền về thị trấn đủ 100% [mới].
4. Món cũ đang mặc trở về Kho, để bán cho người khác hoặc phân rã [đề xuất].
5. Người chơi cường hóa món thợ săn đang mặc.

## 2. Trang bị Rừng Sương

Số chính và dòng phụ dưới đây do người dùng chốt 22/12/2026 **[mới]**. Mỗi món có 1 dòng phụ cố định, ghi "%" là tính trên tổng chỉ số. Bậc sau gấp 3 bậc trước. Đợt 5 chỉ rèn được bậc 0. Đồ Rừng Sương có màu **xanh lá**.

### Giáp (cộng DEF)

Tất cả có 6 loại, Rừng Sương có 2, bốn loại kia chờ khu sau. Dòng phụ: loại công +1–5% ATK, loại thủ +1–5% DEF. Quần và găng tay bằng 75% áo giáp.

| Bậc | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Áo giáp, Mũ, loại công | 87 | 261 | 783 | 2.349 | 7.047 | 21.141 |
| Áo giáp, Mũ, loại thủ | 105 | 315 | 945 | 2.835 | 8.505 | 25.515 |
| Quần, Găng tay, loại công | 65 | 196 | 587 | 1.762 | 5.285 | 15.856 |
| Quần, Găng tay, loại thủ | 79 | 236 | 709 | 2.126 | 6.379 | 19.136 |

### Trang sức (cộng HP)

Chia loại công và loại thủ như giáp, dòng phụ giống giáp, hai loại cùng số HP.

| Bậc | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Dây chuyền, Nhẫn, Đai | 800 | 2.400 | 7.200 | 21.600 | 64.800 | 194.400 |

### Vũ khí (cộng ATK)

Mỗi nghề có 2 loại ở mỗi khu. Rừng Sương: **loại nhanh** có dòng +1–5% tốc đánh, **loại công** có dòng +1–5% ATK. Hệ số nghề: Chiến binh ×1, Hiệp sĩ ×1,1, Pháp sư ×1, Cung thủ ×1,1, Sát thủ ×0,8.

| Bậc | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Chiến binh, loại nhanh | 276 | 828 | 2.484 | 7.452 | 22.356 | 67.068 |
| Chiến binh, loại công | 192 | 576 | 1.728 | 5.184 | 15.552 | 46.656 |
| Hiệp sĩ, loại nhanh | 304 | 911 | 2.732 | 8.197 | 24.592 | 73.775 |
| Hiệp sĩ, loại công | 211 | 634 | 1.901 | 5.702 | 17.107 | 51.322 |
| Pháp sư, loại nhanh | 276 | 828 | 2.484 | 7.452 | 22.356 | 67.068 |
| Pháp sư, loại công | 192 | 576 | 1.728 | 5.184 | 15.552 | 46.656 |
| Cung thủ, loại nhanh | 304 | 911 | 2.732 | 8.197 | 24.592 | 73.775 |
| Cung thủ, loại công | 211 | 634 | 1.901 | 5.702 | 17.107 | 51.322 |
| Sát thủ, loại nhanh | 221 | 662 | 1.987 | 5.962 | 17.885 | 53.654 |
| Sát thủ, loại công | 154 | 461 | 1.382 | 4.147 | 12.442 | 37.325 |

- Vũ khí theo nghề [cũ]: Chiến binh Kiếm, Cung thủ Cung, Pháp sư Trượng, Hiệp sĩ Khiên, Sát thủ Thương.
- Loại nhanh hơn loại công 84 ATK ở bậc 0, trong khi hai dòng phụ gần ngang nhau, nên loại nhanh luôn tốt hơn. Đề xuất cho loại công rẻ hơn để làm đồ dùng tạm (câu D ở mục 0).
- **Mũ và Đai chưa rèn được** [cũ]: chờ boss và Ngục Sâu, hai ô này để trống.

### Nguyên liệu và giá

Tổng số cái và giá giữ như game cũ [cũ]. Loại nào rèn từ quái nào là [đề xuất]: vũ khí nhanh, giáp công, trang sức công dùng đồ **Sói Nhân**; vũ khí công, giáp thủ, trang sức thủ dùng đồ **Trư Nhân**.

| Món | Giá mua | Lông sói / Da trư nhân | Nanh sói / Ngà trư nhân | Mắt sói đêm / Khuyên mũi cổ |
|---|---|---|---|---|
| Vũ khí loại nhanh | 900 | 12 | 12 | 4 |
| Vũ khí loại công [đề xuất] | 600 | 8 | 8 | 2 |
| Áo giáp | 750 | 12 | 10 | 3 |
| Quần | 750 | 10 | 10 | 3 |
| Găng tay | 750 | 10 | 8 | 2 |
| Dây chuyền | 600 | 10 | 10 | 3 |
| Nhẫn | 600 | 10 | 8 | 2 |

**Chất lượng**, quay ngẫu nhiên lúc rèn, nhân cả chỉ số lẫn giá [cũ]:

| | Rất kém | Kém | Thường | Hiếm | Tuyệt phẩm |
|---|---|---|---|---|---|
| Tỉ lệ | 10% | 20% | 45% | 20% | 5% |
| Hệ số | ×0,75 | ×0,9 | ×1 | ×1,1 | ×1,25 |

- Chất lượng không ảnh hưởng dòng phụ. Dòng phụ quay trong khoảng 1–5%, số nguyên.
- Khu sau có thể có món ra dòng ngẫu nhiên; bảng do người dùng ghi.

## 3. Thợ săn mua đồ

- Khi về thị trấn và đã hồi đủ nhu cầu, thợ săn xem Shop. Có món tốt hơn món đang mặc và còn dưới hạn nợ thì đi mua.
- Chọn loại [đề xuất]: Chiến binh, Hiệp sĩ ưu tiên giáp và trang sức loại thủ; Cung thủ, Pháp sư, Sát thủ ưu tiên loại công. Chưa có loại hợp thì mặc tạm loại kia.
- "Tốt hơn" là đúng loại ưu tiên, rồi tới chỉ số chính cao hơn, tính cả cường hóa. Có nhiều món thì chọn món tăng nhiều nhất.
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
  - Chế tạo: chọn Vũ khí / Giáp / Trang sức, hiện lưới các món rèn được. Chạm một món thì mở **bảng chế tạo**:
    - icon, tên, ô, loại, chỉ số chính;
    - dòng phụ: **dòng cố định thì hiện đầy đủ** ("+1–5% tổng DEF"), **dòng ngẫu nhiên thì hiện "????????????"**, mỗi dòng sẽ ra là một hàng, đủ số dòng đã quy định;
    - một câu mô tả ngắn, tự viết;
    - danh sách nguyên liệu, mỗi hàng có icon, tên, số cần và số đang có, thiếu thì tô đỏ;
    - thanh kéo chọn số lượng, tối đa bằng số món đủ nguyên liệu; nút **Rèn** và **Đóng**.
  - Bảng này dựa theo cách bố trí trong ảnh người dùng gửi. Hình, khung, tên món và câu chữ là của game mình, không chép.
  - Rèn xong hiện từng món vừa ra, kèm chất lượng và dòng phụ đã quay.
  - Cường hóa: chọn thợ săn, chọn món đang mặc. Hiện chỉ số trước và sau, tỉ lệ, vàng, đá, ô bật Đá Ánh Sáng, nút Cường hóa.
- **Shop trang bị:** các món đang bày, giá, ai đang đi mua. Mua Đá Ánh Sáng cũng ở đây.
- **Tab Kho:** ba mục **Trang bị / Nguyên liệu / Vật phẩm**. Trang bị có lọc theo ô, sắp xếp, khóa, chọn nhiều để phân rã, chấm báo đồ mới.
- **Thẻ thợ săn:** các ô quanh người hiện icon món đang mặc, viền xanh lá theo khu, chấm màu chất lượng và số +cường hóa ở góc. Chạm vào ô để xem chỉ số, dòng phụ, nút Cường hóa và Tháo về Kho. DPS và chỉ số tính cả đồ.
- **Trên bản đồ:** mặc giáp, quần, găng hay vũ khí thì hình thợ săn đổi theo, dùng lớp hình đã có sẵn.
- **Thanh lệnh của Linh:** mở nút **Mua đồ** (Vũ khí / Giáp / Trang sức, đi mua ngay) và **Rèn đồ** (mở Lò rèn đúng người đó). Đang quá hạn nợ thì Linh báo.

## 7. Chưa làm ở đợt này

- Cường hóa Thần, Nâng sao, Tiềm ẩn và Nghi thức, vũ khí bậc 6: cần vật phẩm từ boss và Ngục Sâu.
- Khóa dòng, Đổi 1 dòng, roll lại giá trị: đồ Rừng Sương chỉ có 1 dòng cố định, để khi có đồ ra dòng ngẫu nhiên.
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
- Chạy lại mô phỏng 3 giờ sau khi làm xong, so với bảng ở mục 0.
- Test màn hình: điện thoại, iPad ngang, iPad dọc.
- Chia làm 2 lần đăng: **5a** rèn, Kho, mua, mặc, hiện trên bản đồ; **5b** cường hóa, đá, phân rã, lệnh của Linh.
