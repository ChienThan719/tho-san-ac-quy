# Đợt 12: Nhiệm vụ ngày (duyệt 24/12/2026; đã làm xong)

Mục tiêu: mỗi ngày vào game đều có vài việc nhỏ để làm, làm đủ thì được một phần quà đáng kể.

Ký hiệu: **[cũ]** số của game cũ, **[đề xuất]** Claude đề xuất, người dùng duyệt 24/12/2026.

Game cũ có 9 nhiệm vụ (bảng `DQP` trong `solieu-cu.js`) và rương thưởng 2 Tinh thể cộng điểm. Số nhiệm vụ mỗi ngày và các phần thưởng khác không còn ghi lại, nên bên dưới là đề xuất mới.

## 0. Các mục cần chọn

| | Chuyện | Đề xuất |
|---|---|---|
| A | Mỗi ngày mấy nhiệm vụ | **5 cái**: 2 việc săn, 3 việc ở thị trấn. Làm đủ 5 thì mở Rương ngày. |
| B | Nhiệm vụ cũ "Trục xuất 5 thợ săn" | **Bỏ.** Nó ép người chơi đuổi người đang nuôi. Thay bằng 3 nhiệm vụ mới: Bảng tin làng, nâng công trình, hạ boss. |
| C | Thưởng | Mỗi nhiệm vụ **10 đá quý**. Rương ngày: **50 đá quý, 2 Tinh thể cộng điểm** [cũ] và vàng bằng 10 phút thu nhập. Cả ngày được 100 đá quý. |
| D | Gặp nhiệm vụ không thích | Mỗi ngày **đổi được 1 cái**, miễn phí. |
| E | Điểm danh và nhiệm vụ người mới (10 bước) của game cũ | **Để đợt sau**, làm chung với thành tựu. |

## 1. Danh sách nhiệm vụ

Việc nào hôm đó chưa làm được thì không ra.

| Nhóm | Nhiệm vụ | Số lượng | Chỉ ra khi |
|---|---|---|---|
| Săn | Hạ quái | 500 [cũ] | luôn có |
| | Hạ Tinh anh | 10 [cũ] | luôn có |
| | Hạ Thủ lĩnh | 1 [cũ] | luôn có |
| | Vào Ngục Sâu | 1 lượt [cũ] | có Chìa khóa Ngục, hoặc còn lượt thử thách tuần hôm nay |
| | Hạ boss Núi Lửa hoặc Hư Không | 1 [đề xuất] | đã từng hạ một trong hai boss (tính từ bản này, riêng Hư Không tính cả lần hạ trước đây) |
| Thị trấn | Triệu hồi thợ săn | 1 [cũ] | luôn có |
| | Thợ săn học kỹ năng | 3 lần [cũ] | còn đủ 3 cấp để học |
| | Cường hóa thành công | 2 lần [cũ] | có món chưa tới +20 |
| | Rèn trang bị | 1 món [cũ] | luôn có |
| | Xong yêu cầu ở Bảng tin làng | 2 [đề xuất] | luôn có |
| | Nâng công trình, hoặc nâng chỉ số của bốn công trình mới | 1 lần [đề xuất] | còn thứ để nâng |

Đo thử bằng luật thật của game, để xem các số cũ có hợp không:

| Đội | Hạ 500 quái | Hạ 10 Tinh anh | Hạ 1 Thủ lĩnh |
|---|---|---|---|
| Mới chơi, 4 người, chưa có đồ | khoảng 50 phút | khoảng 30 phút | khoảng 1 giờ |
| 8 người cấp 40, đồ Đầm Lầy | khoảng 10 phút | khoảng 5 phút | khoảng 5 phút |
| 10 người ở thế giới 6, đồ Núi Lửa | khoảng 10 phút | khoảng 5 phút | khoảng 10 phút |

Vì vậy giữ nguyên số cũ. Người mới làm trong khoảng 1 giờ là xong phần săn, người chơi lâu xong rất nhanh.

## 2. Thưởng [đề xuất]

| | Đá quý | Khác |
|---|---|---|
| Mỗi nhiệm vụ | 10 | |
| Rương ngày, khi đã nhận đủ 5 nhiệm vụ | 50 | 2 Tinh thể cộng điểm [cũ]; vàng bằng 10 phút thu nhập gần đây của thị trấn, ít nhất 2.000 |
| **Cả ngày** | **100** | |

- 100 đá quý vừa đủ một lượt triệu hồi 10 người (90 đá quý) mỗi ngày.
- So sánh: đi săn rơi khoảng 5–10 đá quý mỗi giờ lúc mới chơi, khoảng 50 mỗi giờ khi đội đã mạnh.
- 2 Tinh thể cộng điểm mỗi ngày thì một thợ săn 20 điểm cần 10 ngày để lên đủ 40 điểm.

## 3. Luật

- **Sang ngày mới lúc 0 giờ** theo giờ trên máy, như lượt mua Đá Ánh Sáng ở Cửa hàng. Chỉnh đồng hồ lùi lại thì không được nhận thêm.
- **Quên nhận quà:** nhiệm vụ đã xong mà chưa bấm nhận thì sang ngày mới tự cộng, kể cả Rương ngày. Nhiệm vụ làm dở thì bỏ, ra 5 cái mới.
- **Chỉ đếm khi đang mở game**, giống Bảng tin làng. Phần thu nhập lúc vắng mặt không tính vào nhiệm vụ.
- **Tự đếm:** không phải nhận nhiệm vụ trước; làm việc nào thì việc đó tự cộng.
  - "Học kỹ năng" tính cả lên cấp nghề 2, 3, 4 và học nút của nghề 4, tính lúc thợ săn học xong.
  - "Rèn" 1 lần nhiều món thì tính đủ số món.
  - "Vào Ngục Sâu" tính lúc đội qua được tầng đầu tiên, để vào rồi rút ngay không được tính.
- **Đổi nhiệm vụ:** mỗi ngày 1 lần, chỉ đổi cái chưa xong, đổi ra việc khác cùng nhóm.
- **Hai ngày liền không trùng hết:** ưu tiên việc hôm qua chưa ra.

## 4. Giao diện

- **Nút trên bản đồ:** ô nhỏ hình cuộn giấy, cùng hàng với vàng, đá quý và đồng hồ, ghi "3/5". Có quà chưa nhận thì có chấm vàng.
- **Bảng Nhiệm vụ ngày**, bật lên từ dưới như các bảng khác:
  - Trên cùng là Rương ngày: hình rương, quà bên trong, thanh 5 nấc, nút **Mở rương**.
  - Bên dưới là 5 dòng: tên việc, thanh tiến độ "320 / 500", quà 10 đá quý, và một nút. Chưa xong thì nút là **Tới** (mở đúng chỗ làm việc đó, ví dụ Lò rèn); xong rồi thì là **Nhận**; đã nhận thì ghi "Đã nhận".
  - Có từ 2 cái chờ nhận thì hiện thêm nút **Nhận hết**.
  - Dưới cùng: "Nhiệm vụ mới sau 5 giờ 20 phút", và nút **Đổi** ở từng dòng khi còn lượt.
- **Linh** nói một câu khi có nhiệm vụ mới và khi mở rương.

## 5. Để sang đợt sau

Điểm danh, nhiệm vụ người mới, thành tựu, Đấu Trường, Thám hiểm, sự kiện tuần, sự kiện theo mùa, bảng vinh danh, Sổ tay quái vật, nhà riêng, quái công thành, tái thiết tường, tị nạn. Mũ và Đai bậc 6 cũng chưa làm.

## 6. Kỹ thuật

- Một đợt là xong, không chia nhỏ. Số ở `data/nhiemvu.js`, luật ở `logic/nhiemvu.js`, bảng ở `ui/bangnhiemvu.js`.
- Bản lưu thêm `S.nv`: ngày, 5 nhiệm vụ kèm số đã làm, đã đổi chưa, đã mở rương chưa, việc của hôm qua. Tăng `PHIEN_BAN` lên 26, có hàm chuyển đổi.
- Test gộp vào file có sẵn: ra đủ 5 việc làm được, đếm đúng, sang ngày mới, tự cộng quà quên nhận, lùi đồng hồ. Màn hình kiểm tra trên điện thoại và iPad.

## 7. Việc nhờ ChatGPT và Gemini

Chưa có thì mình dùng hình tạm và lời tạm, vẫn làm được.

**Gemini**, lưu `thietke/icon-nhiemvu.png`:

```text
Vẽ 3 icon pixel art cho một game idle về thị trấn thợ săn, phong cách tự sáng tác, không giống game nào có sẵn. Xếp thành 1 hàng 3 cột, các ô bằng nhau, mỗi icon nằm giữa ô và không chạm mép ô.
Ô 1: cuộn giấy da có 3 dòng việc, dòng đầu đã đánh dấu tích xanh, có con dấu sáp đỏ.
Ô 2: rương gỗ nẹp vàng đang đóng, có ổ khóa hình mặt trời.
Ô 3: đúng chiếc rương ở ô 2 nhưng đã mở nắp, bên trong có đá quý xanh, đồng vàng và một viên tinh thể tím phát sáng.
Viền đậm, màu tươi, ánh sáng từ góc trên bên trái, cả 3 icon cùng một nét vẽ. Nền trơn một màu hồng #FF00FF, không bóng đổ, không chữ, không kẻ đường lưới. Ảnh ngang 1536 × 512.
```

**ChatGPT**, lưu `thietke/loi-nhiemvu.txt`:

```text
Viết lời thoại tiếng Việt cho một game idle pixel về thị trấn thợ săn diệt quỷ, tự sáng tác, không giống game nào có sẵn. Người nói là Linh, cô thư ký vui vẻ của hội quán, gọi người chơi là "hội trưởng", tự xưng "em". Mỗi câu tối đa 60 ký tự, không dùng biểu tượng cảm xúc.
Viết 3 nhóm, mỗi nhóm 8 câu, ghi tên nhóm rồi đánh số từ 1 đến 8:
Nhóm 1: báo có nhiệm vụ ngày mới.
Nhóm 2: khen khi vừa xong một nhiệm vụ.
Nhóm 3: chúc mừng khi mở Rương ngày sau khi làm đủ 5 nhiệm vụ.
Chỉ trả về danh sách, không giải thích thêm.
```
