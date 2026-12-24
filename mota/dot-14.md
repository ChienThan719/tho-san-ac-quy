# Đợt 14: Thành tựu (duyệt 24/12/2026; đã làm xong)

Mục tiêu: có mục tiêu dài hạn để theo đuổi, chơi tới đâu được ghi nhận và thưởng tới đó.

Ký hiệu: **[cũ]** số của game cũ (bảng `ACH` trong `solieu-cu.js`), **[đề xuất]** Claude đề xuất, người dùng duyệt 24/12/2026.

Game cũ có 19 thành tựu, mỗi thành tựu 3–5 mốc, thưởng đá quý. Bảng này còn đủ số nên giữ gần như nguyên.

## 0. Các mục cần chọn

| | Chuyện | Đề xuất |
|---|---|---|
| A | Mốc và thưởng cũ | **Giữ nguyên**, chỉ sửa 4 chỗ không hợp game mới (mục 2). |
| B | Thêm mốc cao cho phần game mới đi xa hơn | **Thêm 14 mốc** ở cuối 6 thành tựu cũ, ví dụ cường hóa +15, +20. |
| C | Thành tựu cho hệ thống mới | **Thêm 4 cái:** nghề 4, Rương ngày, Bảng tin làng, thú cưng. |
| D | "Giữ thành" (chống quái công thành) | **Chưa đưa vào**, vì game mới chưa có quái công thành. |
| E | Chỗ đặt | **Ngăn thứ ba** trong bảng Hằng ngày: Nhiệm vụ, Điểm danh, **Thành tựu**. |
| F | Bản lưu đang chơi | **Tính luôn những gì đang có**, vào là nhận được ngay. |

## 1. Danh sách

Chữ đậm là mốc hoặc thành tựu thêm mới [đề xuất], còn lại là [cũ]. Thưởng tính bằng đá quý.

### Săn quái

| Thành tựu | Tính theo | Mốc | Thưởng |
|---|---|---|---|
| Diệt quái | số quái đã hạ | 100 · 1.000 · 5.000 · 20.000 · 100.000 | 10 · 30 · 60 · 120 · 300 |
| Săn Tinh anh | số Tinh anh đã hạ | 10 · 50 · 200 · 1.000 | 20 · 50 · 100 · 250 |
| Diệt Thủ lĩnh | số Thủ lĩnh đã hạ | 1 · 10 · 50 · 200 | 30 · 80 · 200 · 500 |
| Khắc tinh của boss | số lần hạ boss Núi Lửa, Hư Không | 1 · 5 · 20 · 50 | 50 · 100 · 250 · 500 |
| Chinh phục Ngục | tổng số tầng Ngục Sâu đã qua, cộng mọi bậc | 5 · 15 · 30 · 60 · **150 · 300 · 600** | 30 · 60 · 120 · 250 · **300 · 400 · 500** |
| Vạn giới | thế giới cao nhất đã mở | 5 · 10 · 20 · **30 · 40 · 50** | 30 · 80 · 200 · **300 · 400 · 500** |

### Thợ săn

| Thành tựu | Tính theo | Mốc | Thưởng |
|---|---|---|---|
| Hội đông người | số thợ săn trong thị trấn | 5 · 10 · 15 · **18** | 20 · 40 · 80 · 150 |
| Cao thủ | cấp cao nhất của một thợ săn | 20 · 40 · 60 · 80 · 100 | 20 · 40 · 80 · 150 · 300 |
| Thức tỉnh | tổng số lần thức tỉnh | 1 · 5 · 15 · 30 | 30 · 60 · 120 · 250 |
| Tài năng hiếm | bậc cao nhất của một thợ săn | Anh hùng · Huyền thoại · Tối thượng | 30 · 100 · 300 |
| Bậc thầy | số thợ săn có nghề 3 | 1 · 5 · 10 | 50 · 120 · 300 |
| **Truyền kỳ** | số thợ săn có nghề 4 | **1 · 5 · 10** | **100 · 250 · 500** |
| Bài học xương máu | số lần thợ săn gục | 1 · 10 · 50 | 10 · 20 · 40 |

### Thị trấn và trang bị

| Thành tựu | Tính theo | Mốc | Thưởng |
|---|---|---|---|
| Thị trấn giàu có | tổng vàng thị trấn kiếm được | 10.000 · 100.000 · 1 triệu · 10 triệu · **100 triệu · 1 tỉ** | 10 · 40 · 120 · 400 · **500 · 600** |
| Kiến thiết | tổng cấp các công trình (tối đa 42) | 10 · 25 · 40 | 20 · 60 · 150 |
| Đồ quý | bậc cao nhất của một món đồ | bậc 3 · 4 · 5 · **6 · 7 · 8** | 20 · 60 · 150 · **200 · 300 · 400** |
| Đủ bộ | một thợ săn mặc đủ 6 món, không tính Mũ và Đai | đủ 6 món · đều từ bậc 4 · đều từ bậc 5 · **đều từ bậc 6** | 50 · 150 · 400 · **500** |
| Thợ rèn | cấp cường hóa cao nhất của một món đồ | +5 · +8 · +10 · **+15 · +20** | 30 · 80 · 200 · **300 · 500** |

### Hằng ngày

| Thành tựu | Tính theo | Mốc | Thưởng |
|---|---|---|---|
| Chăm chỉ | số ngày điểm danh | 7 · 30 · 100 | 30 · 100 · 300 |
| **Làm đủ mỗi ngày** | số Rương ngày đã mở | **7 · 30 · 100** | **30 · 100 · 300** |
| **Bạn của dân làng** | số yêu cầu đã xong ở Bảng tin làng | **10 · 50 · 200** | **20 · 60 · 150** |
| **Bạn của muôn thú** | số loài thú cưng đã từng có | **1 · 3 · 5** | **20 · 60 · 150** |

**Chăm chỉ** chính là 3 mốc đang có ở ngăn Điểm danh. Nó hiện ở cả hai ngăn, nhận bên nào cũng được, chỉ một lần.

### Tổng thưởng

| | Số mốc | Đá quý |
|---|---|---|
| Mốc cũ (không tính Giữ thành) | 65 | 8.100 |
| Mốc cao thêm vào (mục B) | 14 | 5.700 |
| Bốn thành tựu mới (mục C) | 12 | 1.740 |
| **Cả thảy** | **91** | **15.540** |

8.100 đá quý bằng 81 ngày làm đủ nhiệm vụ. Phần thêm vào nằm gần hết ở cuối game, phải chơi rất lâu mới tới.

Đo thử 1 giờ đi săn bằng luật thật của game, để xem mốc cũ có hợp không:

| Đội | Quái | Tinh anh | Thủ lĩnh | Vàng |
|---|---|---|---|---|
| Mới chơi, 4 người, chưa có đồ | khoảng 570 | khoảng 20 | 0–1 | khoảng 20.000 |
| 8 người cấp 40, đồ Đầm Lầy | khoảng 3.200 | khoảng 150 | khoảng 5 | khoảng 420.000 |
| 10 người ở thế giới 6, đồ Núi Lửa | khoảng 3.100 | khoảng 150 | khoảng 6 | khoảng 3,3 triệu |

- Giờ đầu tiên người mới đã xong được vài mốc.
- Mốc cao nhất của Diệt quái và Diệt Thủ lĩnh mất khoảng 30 giờ săn, Săn Tinh anh khoảng 7 giờ.
- Vàng ở thế giới 6 tới mốc 10 triệu chỉ sau 3 giờ, nên mới đề xuất thêm mốc 100 triệu và 1 tỉ.

## 2. Bốn chỗ sửa so với game cũ

| Thành tựu | Game cũ | Game mới | Vì sao |
|---|---|---|---|
| Hội đông người | mốc cuối 20 người | **18 người** | Thị trấn chứa tối đa 18 người. |
| Phá Cửa Vạn Giới | hạ Kẻ Giữ Cửa Vạn Giới | **Khắc tinh của boss:** hạ boss Núi Lửa hoặc Hư Không | Game mới không có Kẻ Giữ Cửa. |
| Đồ quý | có đồ 3★, 4★, 5★ | có đồ **bậc 3, 4, 5** | Game mới dùng bậc, không dùng sao. |
| Đủ bộ | đủ bộ, bộ 4★, bộ 5★ | đủ 6 món, đều từ **bậc 4**, đều từ **bậc 5** | Như trên. Món thuộc khu nào cũng được. |

## 3. Luật

- **Tự đếm**, không phải nhận trước. Đủ mốc thì bấm **Nhận**, để bao lâu cũng không mất.
- Mỗi thành tựu **chỉ hiện mốc đang làm**. Nhận xong mới hiện mốc kế tiếp; đã vượt nhiều mốc thì nhận liền từng mốc.
- **Đã đạt thì không mất:** thợ săn rời đi, thức tỉnh về cấp 1 hay phân rã món đồ thì mốc vẫn tính.
- **Lúc vắng mặt:** quái và vàng vẫn tính như thu nhập vắng mặt. Tinh anh, Thủ lĩnh, boss chỉ đếm khi đang mở game.
- **Tổng vàng** gồm tiền thợ săn trả cho thị trấn, Thưởng săn quái, Bảng tin làng và thu nhập lúc vắng mặt. Không tính mã quà và quà hằng ngày.

**Bản lưu đang chơi:**

- Tính luôn: quái đã hạ, tầng Ngục, thế giới, số người, cấp, bậc, nghề, công trình, trang bị, thú cưng, số lần hạ boss Hư Không, và số lần thức tỉnh của những người đang có.
- Bắt đầu đếm từ bản này vì trước đó game không ghi lại: Tinh anh, Thủ lĩnh, boss Núi Lửa, số lần gục, tổng vàng, Rương ngày. Yêu cầu ở Bảng tin làng chỉ có số bước chuyện dân làng đã xong.

## 4. Giao diện

- **Ngăn Thành tựu:**
  - Trên cùng: "Đã xong 23 / 91 mốc" và nút **Nhận hết** khi có từ 2 mốc chờ.
  - Mốc chờ nhận xếp lên đầu, phần còn lại chia 4 nhóm như mục 1.
  - Mỗi dòng: huy chương, tên, việc cần làm ("Hạ 1.000 quái"), thanh "420 / 1.000", số đá quý và nút **Nhận**.
  - Huy chương đổi màu theo phần đã xong: chưa có gì thì xám, rồi đồng, bạc, vàng, xong hết thì kim cương.
- **Chấm vàng** ở nút cuộn giấy và ở ngăn khi có mốc chờ nhận. Bấm nút vẫn mở Điểm danh hoặc Nhiệm vụ trước như bây giờ.
- **Linh** báo một câu khi đạt mốc. Đạt nhiều mốc cùng lúc, như lần đầu mở bản mới, thì chỉ báo gộp một câu.

## 5. Để sang đợt sau

Nhiệm vụ người mới, Giữ thành và quái công thành, Đấu Trường, Thám hiểm, sự kiện tuần, sự kiện theo mùa, bảng vinh danh, danh hiệu, Sổ tay quái vật, nhà riêng, tái thiết tường, tị nạn. Mũ và Đai bậc 6 cũng chưa làm.

## 6. Kỹ thuật

- Một đợt là xong, không chia nhỏ. Số ở `data/thanhtuu.js`, luật ở `logic/thanhtuu.js`, giao diện ở `ui/bangthanhtuu.js`.
- Bản lưu thêm `S.tt`: các số đếm, mức cao nhất từng đạt, số mốc đã nhận của từng thành tựu. Tăng `PHIEN_BAN` lên 28, có hàm chuyển đổi tính luôn những gì bản lưu đang có.
- Test gộp vào file có sẵn: mốc và thưởng khớp bảng cũ, đếm đúng chỗ, đã đạt thì không mất, nhận một lần, Chăm chỉ không thưởng hai lần, chuyển bản lưu cũ. Màn hình kiểm tra trên điện thoại và iPad.

## 7. Việc nhờ ChatGPT và Gemini

Chưa có thì mình dùng hình tạm và lời tạm, vẫn làm được.

**Gemini**, lưu `thietke/icon-thanhtuu.png`:

```text
Vẽ 8 icon pixel art cho một game idle về thị trấn thợ săn, phong cách tự sáng tác, không giống game nào có sẵn. Xếp thành lưới 4 cột × 2 hàng, các ô bằng nhau, mỗi icon nằm giữa ô và không chạm mép ô.
Hàng 1, bốn huy chương cùng một kiểu dáng (khiên tròn có vòng lá, ngôi sao nhỏ ở giữa, ruy băng ngắn phía dưới), chỉ khác chất liệu: ô 1 bằng đồng, ô 2 bằng bạc, ô 3 bằng vàng, ô 4 bằng kim cương xanh lam phát sáng.
Hàng 2: ô 5 hai thanh kiếm bắt chéo sau một chiếc nanh quái; ô 6 mũ trụ thợ săn có lông vũ xanh; ô 7 ngôi nhà gỗ nhỏ có đồng tiền vàng ở mái; ô 8 quyển lịch để bàn có dấu tích xanh.
Viền đậm, màu tươi, ánh sáng từ góc trên bên trái, cả 8 icon cùng một nét vẽ. Nền trơn một màu hồng #FF00FF, không bóng đổ, không chữ, không số, không kẻ đường lưới. Ảnh ngang 1536 × 768.
```

**ChatGPT**, lưu `thietke/loi-thanhtuu.txt`:

```text
Viết lời thoại tiếng Việt cho một game idle pixel về thị trấn thợ săn diệt quỷ, tự sáng tác, không giống game nào có sẵn. Người nói là Linh, cô thư ký vui vẻ của hội quán, gọi người chơi là "hội trưởng", tự xưng "em". Mỗi câu tối đa 60 ký tự, không dùng biểu tượng cảm xúc.
Viết 3 nhóm, mỗi nhóm 8 câu, ghi tên nhóm rồi đánh số từ 1 đến 8:
Nhóm 1: báo tin vui khi thị trấn vừa đạt một mốc thành tựu.
Nhóm 2: chúc mừng khi hội trưởng nhận thưởng thành tựu.
Nhóm 3: thán phục khi một thành tựu đã xong hết mọi mốc.
Chỉ trả về danh sách, không giải thích thêm.
```
