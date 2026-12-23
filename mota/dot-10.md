# Đợt 10: Trang bị bậc 7 và bậc 8

**Trạng thái:** bản đề xuất, chờ duyệt, chưa làm. Làm xong đợt này mới đo và chốt sức boss (9c của `mota/dot-9.md`), để boss tính theo đồ mạnh nhất.

**[đã chốt]** là số người dùng đã đưa. **[đề xuất]** là Claude đề xuất, chờ duyệt.

## 0. Cần duyệt

| | Chuyện | Đề xuất |
|---|---|---|
| A | Trạng thái của vũ khí bậc 7 | Tên và tác dụng ở mục 1: sát thương nghề 2, nghề 3 mạnh thêm 40% trong 7 giây, cộng một phần riêng của nghề |
| B | Giáp, trang sức bậc 7 | Số chính gấp 1,5 lần bậc 6, 5 dòng ngẫu nhiên từ kho cũ, % cao hơn 1,25 lần (mục 2) |
| C | Hiệu ứng bộ | Mặc 3 món: nhận ít hơn 10% sát thương. Đủ 5 món: chiêu nghề 2, 3, 4 +20% sát thương |
| D | Dòng phụ vũ khí bậc 8 | 4 dòng chung cao hơn bậc 7, và 1 chiêu Diệt Thế theo nghề (mục 3) |
| E | Nguyên liệu, giá | Bậc 7: 5 Nguyệt Tinh mỗi món. Bậc 8: 10 Nhựa. Giá vàng mỗi bậc gấp 3 (mục 4) |
| F | Đổi nguyên liệu Cự Thú | 2 viên đổi 1 viên loại khác; 3 viên đổi 1 Nguyệt Tinh (mục 4) |
| G | Dòng giảm hồi chiêu 5–10% | Thêm vào kho dòng của nhẫn và dây chuyền bậc 7, như game cũ chỉ có ở hai ô đó. Tổng tối đa 20% |

## 1. Vũ khí bậc 7: Nguyệt Thực

| | Chiến binh | Hiệp sĩ | Cung thủ | Pháp sư | Sát thủ |
|---|---|---|---|---|---|
| ATK [đã chốt] | 239.760 | 287.712 | 215.784 | 263.736 | 263.736 |

**5 dòng [đã chốt]:** sát thương chí mạng +50–80%; tổng ATK +15–28%; (Duy nhất) bỏ qua 35–55% DEF của quái; (Duy nhất) +25–40% sát thương lên quái, trừ boss; (Duy nhất) khi tấn công có 15–25% vào trạng thái riêng của nghề.

**Trạng thái [đề xuất]**, kéo dài 7 giây, kích hoạt lại thì tính lại từ đầu, không cộng dồn:

| Nghề | Tên | Chung cho 5 nghề | Riêng |
|---|---|---|---|
| Chiến binh | **Nguyệt Cuồng** | mọi số sát thương và % ATK của kỹ năng nghề 2, nghề 3 mạnh thêm 40% | tốc đánh +30% |
| Hiệp sĩ | **Nguyệt Thuẫn** | như trên | nhận ít hơn 20% sát thương |
| Cung thủ | **Nguyệt Nhãn** | như trên | CRIT +20% |
| Pháp sư | **Nguyệt Triều** | như trên | chiêu hồi nhanh hơn 30% |
| Sát thủ | **Nguyệt Ảnh** | như trên | né tránh +20%, được vượt giới hạn 50% |

- Ví dụ: Phán Quyết Bóng Tối cho ATK +100% thì trong trạng thái là +140%, vẫn cộng chung với các % ATK khác.
- Nhánh chỉ hỗ trợ (Khúc Ca An Bình, Kết Giới Hộ Thân) không có số sát thương nên chỉ được phần riêng.
- Chưa có nghề 2, 3 thì vẫn được phần riêng.

## 2. Giáp và trang sức bậc 7: bộ Nguyệt Thực [đề xuất]

| Món | Bậc 6 | Bậc 7 |
|---|---|---|
| Áo giáp | 75.925 DEF | 113.888 DEF |
| Quần, găng tay | 56.944 DEF | 85.416 DEF |
| Nhẫn, dây chuyền | 768.711 HP | 1.153.067 HP |

**Dòng phụ:** 5 dòng khác nhau, quay ngẫu nhiên, cùng dòng thì cộng dồn, tăng theo cường hóa như đồ bậc 6.

| Dòng | Bậc 6 | Bậc 7 |
|---|---|---|
| ATK, DEF, HP | 17–30% | 21–38% |
| Tốc đánh, hút máu, tốc chạy, vàng, giảm hao (3 dòng) | 10–20% | 13–25% |
| CRIT, né tránh | 10–15% | 13–19% |
| Sát thương chí mạng | 30–35% | 38–44% |
| Tỉ lệ giảm 25% sát thương phải chịu | 15–20% | 19–25% |
| Sát thương lên boss, lên từng nhóm quái | 30–45% | 38–56% |
| Giảm hồi chiêu (chỉ nhẫn, dây chuyền) | chưa có | 5–10%, không tăng theo cường hóa |

**Hiệu ứng bộ**, tính trên 5 ô áo, quần, găng, nhẫn, dây chuyền (không tính Mũ, Đai, vũ khí):

- **3 món:** nhận ít hơn 10% sát thương.
- **5 món:** chiêu nghề 2, 3, 4 +20% sát thương.

Vì không tính vũ khí nên người dùng vũ khí bậc 8 vẫn hưởng đủ bộ.

## 3. Vũ khí bậc 8: Diệt Thế

| | Chiến binh | Hiệp sĩ | Cung thủ | Pháp sư | Sát thủ |
|---|---|---|---|---|---|
| ATK [đã chốt] | 359.640 | 431.568 | 323.676 | 395.604 | 395.604 |

**4 dòng chung [đề xuất]:** sát thương chí mạng +70–100%; tổng ATK +20–33%; (Duy nhất) bỏ qua 40–60% DEF của quái; (Duy nhất) +30–45% sát thương lên quái, trừ boss.

**Chiêu Diệt Thế [đề xuất]**, (Duy nhất), khi tấn công có 10–20% tung ra, gây 2.000% DPS cả vùng, kèm một phần riêng:

| Nghề | Tên | Hình | Phần riêng |
|---|---|---|---|
| Chiến binh | **Nhát Chém Tận Thế** | mặt đất nứt toác, lửa phụt lên | quái trúng nhận thêm 10% sát thương trong 5 giây |
| Hiệp sĩ | **Tường Tro Tàn** | vòng tro than dựng lên quanh mình | khiên bằng 15% HP trong 5 giây |
| Cung thủ | **Mưa Sao Tàn** | mưa than đỏ từ trời | quái trúng giảm 15% ATK trong 5 giây |
| Pháp sư | **Mặt Trời Đen** | quả cầu đen hút rồi nổ | quái trúng bị choáng 2 giây, boss miễn |
| Sát thủ | **Gai Diệt Thế** | rễ gai cháy đâm từ dưới lên | gấp đôi sát thương lên quái còn dưới 20% HP, trừ boss |

Bậc 8 không có trạng thái của bậc 7.

## 4. Nguyên liệu và giá [đề xuất]

| Món | Nguyên liệu | Giá món Thường |
|---|---|---|
| Vũ khí bậc 7 | 5 Nguyệt Tinh Cự Thú, 300 tinh chất Cuồng Thú, 300 Oán Hồn, 300 Ma Hỏa | 5.904.900 |
| Giáp bậc 7 | 5 Nguyệt Tinh, 300 Thiết Bì, 300 Tử Khí, 300 Ma Giáp | 4.920.750 |
| Trang sức bậc 7 | 5 Nguyệt Tinh, 150 mỗi loại trong 6 tinh chất quái | 3.936.600 |
| Vũ khí bậc 8 | 10 Nhựa Diệt Thế [đã chốt], 300 Cuồng Thú, 300 Oán Hồn, 300 Ma Hỏa | 17.714.700 |

- **Mở:** bậc 7 hiện ở Lò rèn từ thế giới 6, bậc 8 từ thế giới 10.
- **Đổi nguyên liệu Cự Thú** (trong Kho): 2 viên Huyết Tinh, Thạch Tinh hoặc Độc Tinh đổi 1 viên loại khác trong ba loại đó; 3 viên bất kỳ trong ba loại đổi 1 Nguyệt Tinh. Không đổi ngược.
- **Lý do cần chỗ đổi:** Nguyệt Thực 4 tuần mới tới một lần (tuần đầu 11/01/2027). Hạ gục boss tuần được khoảng 60 viên, đủ 12 món, trong khi 10 người cần 50 món giáp, trang sức và 10 vũ khí. Có chỗ đổi thì mỗi 4 tuần được tối đa khoảng 120 viên, đủ 24 món, tức gần 10 tuần cho cả thị trấn. Khi đó không còn viên nào để rèn đồ bậc 6 hay phát triển.
- **Nhựa:** mỗi lần hạ Cổ Thụ được trung bình 5 viên, tức 2 lần hạ được 1 vũ khí bậc 8.
- **Nâng cấp:** cường hóa, Thần, phát triển, tiềm ẩn, đổi dòng, đổi chất lượng, phân rã theo luật đồ bậc 6, kể cả nguyên liệu phát triển.

## 5. Đo thử

Chạy trên bản sao bằng luật thật. Một người, thế giới 10, thức tỉnh 5 lần, mọi món +20, Thần V, phát triển 4, dòng ở giữa khoảng, nghề 2 và 3 cấp 30, nghề 4 đủ cây, trung bình 3 cặp nhánh. Số là sát thương so với cùng người mặc toàn đồ bậc 6, đánh 1 boss / 4 quái.

| | Chiến binh | Hiệp sĩ | Cung thủ | Pháp sư | Sát thủ |
|---|---|---|---|---|---|
| Vũ khí bậc 7, còn lại bậc 6 | ×1,6 / 1,7 | ×1,8 / 1,9 | ×1,9 / 2,1 | ×2,0 / 2,0 | ×1,7 / 1,8 |
| Cả bộ bậc 7 | ×2,0 / 2,3 | ×2,4 / 2,5 | ×2,4 / 2,9 | ×2,4 / 2,6 | ×2,1 / 2,3 |
| Vũ khí bậc 8, còn lại bậc 6 | ×2,4 / 3,0 | ×3,2 / 3,4 | ×2,9 / 3,2 | ×3,5 / 3,8 | ×3,1 / 3,5 |
| Vũ khí bậc 8, còn lại bậc 7 | ×3,0 / 3,7 | ×4,1 / 4,1 | ×3,0 / 3,9 | ×4,2 / 4,7 | ×3,7 / 4,5 |

Chưa tính trong bảng: hiệu ứng bộ, hồi chiêu nhanh hơn của Nguyệt Triều, giảm hồi chiêu, và phần riêng của chiêu Diệt Thế. Số thật sẽ cao hơn một chút.

## 6. Màn hình

- **Lò rèn, Shop trang bị, Kho:** thêm hai khu đồ **Nguyệt Thực** (khung tím trăng) và **Diệt Thế** (khung đỏ than).
- **Bảng món đồ:** dưới các dòng phụ là hiệu ứng bộ, ghi đang mặc mấy món; phần chưa đủ thì mờ.
- **Kho, ngăn nguyên liệu:** bấm viên Cự Thú thì có nút **Đổi**, chọn loại muốn lấy và số lượng.
- **Bản đồ:** đang trong trạng thái thì quanh người có quầng trăng tím; 5 chiêu Diệt Thế có hiệu ứng riêng vẽ bằng code. Bật "Giảm hiệu ứng" thì chỉ hiện chữ.

## 7. Chia đợt

- **10a:** vũ khí, giáp, trang sức bậc 7, hiệu ứng bộ, đổi nguyên liệu.
- **10b:** vũ khí bậc 8.
- Sau đó làm **9c**: đo và chốt sức boss.

Mũ và Đai vẫn dừng ở bậc 5.

## 8. Hình và chữ (làm song song)

**Gemini, lưu `thietke/icon-trangbi78.png`:**

> Vẽ 15 icon pixel art cho một game idle trung cổ hậu tận thế, tự sáng tác, không giống game nào. Một ảnh ngang 1600 × 960 chia lưới đều 5 cột × 3 hàng, mỗi ô một món đồ nằm giữa, chừa lề rộng, cùng cỡ, không chữ, không khung. Nền trơn một màu xanh lá #00FF00 để dễ tách, món đồ không dùng màu xanh lá. Hàng 1, phong cách nguyệt thực, kim loại đen ánh tím, viền bạc, có vầng trăng khuyết phát sáng: kiếm lớn; cung; trượng phép; khiên; thương dài. Hàng 2, phong cách diệt thế, gỗ cháy đen nứt vỡ, than đỏ rực trong khe nứt, rễ gai quấn quanh: kiếm lớn; cung; trượng phép; khiên; thương dài. Hàng 3, cùng phong cách nguyệt thực như hàng 1: áo giáp; quần giáp; găng tay; dây chuyền; nhẫn. Nét đậm, đổ bóng từ góc trên bên trái.

**ChatGPT, lưu `thietke/ten-trangbi78.txt`:**

> Đặt tên và viết mô tả cho 15 món trang bị trong một game idle pixel trung cổ hậu tận thế, tự sáng tác, không giống game nào. Mỗi món một dòng, đánh số 1–15, dạng "Tên | Mô tả". Tên tối đa 18 ký tự, mô tả tối đa 60 ký tự, tiếng Việt, giọng tỉnh bơ hơi hài. Món 1–5 theo phong cách nguyệt thực, rèn từ tinh thể của con thú nuốt trăng: kiếm, cung, trượng, khiên, thương. Món 6–10 theo phong cách diệt thế, rèn từ nhựa của cây cổ thụ cháy âm ỉ: kiếm, cung, trượng, khiên, thương. Món 11–15 là bộ nguyệt thực: áo giáp, quần, găng tay, dây chuyền, nhẫn. Ví dụ giọng văn: "Áo Cự Thú | Mỗi chiếc vảy to bằng bàn tay, còn hằn vết trăng." Chỉ trả về 15 dòng, không giải thích.

## 9. Phần kỹ thuật và kiểm tra

- Khu đồ mới `nguyet` (bậc 7) và `diet` (bậc 8) trong `KHU_TB`, `LOAI`; kho dòng bậc 7 riêng. Trạng thái ở `h.r` (không lưu), số của nghề 2, 3 khi đang trong trạng thái nhân ở `kn2`, `kn3`. Hiệu ứng bộ cộng trong `tongTB`.
- Bản lưu không đổi cấu trúc: món đồ mới dùng đúng các trường của đồ bậc 6.
- Test: số khớp `solieu-moi.js`, rèn và phân rã, 5 trạng thái, 5 chiêu Diệt Thế, hiệu ứng bộ 2, 3, 5 món, đổi nguyên liệu, giới hạn giảm hồi chiêu. Test màn hình: Lò rèn và bảng món đồ trên điện thoại, iPad ngang, iPad dọc.
