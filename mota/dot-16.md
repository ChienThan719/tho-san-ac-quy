# Đợt 16: Thám hiểm (chờ duyệt)

Mục tiêu: người ngồi không ở Phòng chờ có việc làm, và có thứ để mong mỗi lần mở game: đoàn về, mở rương, đọc nhật ký.

Ký hiệu: **[cũ]** số của game cũ (`EXD`, `EXN`, `EXP`, `EXT`, `EXLN` trong `solieu-cu.js`), **[đề xuất]** Claude đề xuất, chờ người dùng duyệt.

Bảng cũ còn đủ: thời gian đi, số người, địa danh, câu nhật ký, số dòng nhật ký. **Không còn bảng phần thưởng**, nên mục 2 là số mới. Ba số cũ `EXM` 20, `EXR` 5%, `EXK0` 3 không có ghi chú nên không dùng, ai còn nhớ nghĩa thì bổ sung.

## 0. Các mục cần chọn

| | Chuyện | Đề xuất |
|---|---|---|
| A | Ai được đi | **Cả người ở Phòng chờ lẫn người trong thị trấn.** Phần thưởng đặt vừa với người Phòng chờ; rút người đang săn đi thì lỗ, trừ khi đang cần đồ trong rương. |
| B | Mấy đoàn đi cùng lúc | **1, 2, 3 đoàn** khi Tòa thị chính cấp 1, 3, 5. |
| C | Phần thưởng mỗi rương | Như **mục 2**. |
| D | Gọi boss lúc có đoàn đang đi | **Đoàn đi tiếp, không bị kéo về**, vì về giữa chừng là mất rương. Muốn đủ người thì tự bấm Gọi về. |
| E | Ra lệnh cho người đang đi | **Hỏi lại một câu** "Gọi cả đoàn về?", vì sẽ mất rương. Đồng ý thì cả đoàn về ngay. |
| F | Nối với hệ thống cũ | **Thêm 1 nhiệm vụ ngày và 1 thành tựu** (mục 5). |

## 1. Chuyến đi

- **Đoàn 2–4 người** [cũ]. Chọn tay, hoặc bấm **Chọn nhanh**: lấy người ở Phòng chờ trước, cấp cao trước.
- **Ba nơi:** Rừng Sương từ cấp 1, Đầm Lầy từ cấp 34, Núi Lửa từ cấp 67, như cấp săn của từng khu. Ai trong đoàn cũng phải đủ cấp. Không cần đủ số lần thức tỉnh, để người mới gọi về vẫn đi được ở thế giới cao. [đề xuất]
- **Ba quãng thời gian** [cũ]. Số thứ hai trong bảng cũ là 1, 2, 4, mình hiểu là số rương:

| Thời gian | Số rương | Số dòng nhật ký |
|---|---|---|
| 30 phút | 1 | 3 |
| 2 giờ | 2 | 5 |
| 8 giờ | 4 | 9 |

Đi ngắn thì lời hơn nhưng phải mở game thường xuyên; đi 8 giờ hợp lúc ngủ.

- **Không tốn gì, không thất bại, không ai bị thương.** [đề xuất]
- Người đang đi không đói, không mệt, không săn. Về thì như lúc đi.
- Người trong thị trấn vẫn giữ chỗ trong thị trấn, người Phòng chờ vẫn giữ chỗ ở Phòng chờ, về đúng chỗ cũ.
- **Tắt game thì đoàn vẫn đi.** Về rồi thì rương chờ tới khi bạn mở, không mất.
- **Vàng lúc vắng mặt** trừ đi phần của những người đang thám hiểm, để không được cả hai đầu.

## 2. Phần thưởng [đề xuất]

Rương mở ra vào thẳng thị trấn. Nguyên liệu không phải mua lại của thợ săn.

**Mỗi rương luôn có** (đoàn 4 người; 3 người được 3/4, 2 người được một nửa):

- **Vàng** bằng 3 phút thu nhập của thị trấn, ít nhất 500.
- **60 nguyên liệu thường và 8 nguyên liệu hiếm** của khu đó, đúng bậc của thế giới đang mở (tối đa bậc 5).

**Mỗi rương thêm đúng 1 món** (đoàn mấy người cũng vậy):

| Món | Tỉ lệ |
|---|---|
| 5 Đá cường hóa | 50% |
| 1 Đá Ánh Sáng | 25% |
| 1 Chìa khóa Ngục | 12% |
| 1 Tinh thể cộng điểm | 8% |
| 1 Thuốc tính cách | 3% |
| 1 Trứng thú cưng | 2% |

**Mỗi người trong đoàn** nhận EXP bằng 100 quái thường của khu đó cho mỗi rương, tính theo số lần thức tỉnh của chính người đó.

Không rơi: tinh chất quái, nguyên liệu boss, Lõi thế giới, Đá Thần. Những thứ đó vẫn phải đi đánh.

### Thử ra số thật

Đo thu nhập bằng luật thật của game, rồi tính một chuyến 8 giờ, 4 người (4 rương):

| Mức chơi | Thị trấn kiếm mỗi giờ | Vàng một chuyến 8 giờ |
|---|---|---|
| Mới chơi, 4 người, chưa có đồ | khoảng 20.000 | khoảng 4.000 |
| 8 người cấp 40, đồ Đầm Lầy | khoảng 406.000 | khoảng 81.000 |
| 10 người cấp 60, đồ Núi Lửa | khoảng 1,3 triệu | khoảng 266.000 |
| 10 người ở thế giới 6 | khoảng 6,5 triệu | khoảng 1,3 triệu |

| Người ở thế giới 0 | Đi 30 phút | Đi 2 giờ | Đi 8 giờ |
|---|---|---|---|
| Cấp 1, Rừng Sương | lên cấp 17 | cấp 22 | cấp 28 |
| Cấp 34, Đầm Lầy | lên cấp 38 | cấp 42 | cấp 49 |
| Cấp 67, Núi Lửa | lên cấp 70 | cấp 73 | cấp 79 |

- Chơi đều, đủ 3 đoàn, mỗi ngày được khoảng 30 rương: vàng bằng 90 phút thu nhập, cùng khoảng 75 Đá cường hóa, 7–8 Đá Ánh Sáng, 3–4 Chìa khóa Ngục, 2–3 Tinh thể cộng điểm, 1 Thuốc tính cách. Trứng thì khoảng 2 ngày một quả.
- So sánh: vắng mặt 8 giờ đang cho vàng bằng 4 giờ thu nhập, Rương ngày cho 2 Tinh thể.

## 3. Nhật ký

- Hiện dần theo thời gian đi, có giờ trong game, ví dụ: "07:20 · Quế dẫn đường băng qua con suối trong vắt."
- Dùng tên thật của người trong đoàn, địa danh và quái của khu đó. Từ thế giới 6 dùng tên ba loài quái mới.
- Đang có 12 câu mẫu và 4 địa danh mỗi khu [cũ]. Xin thêm ở mục 8.
- Giữ nhật ký chuyến gần nhất của mỗi đoàn để đọc lại.

## 4. Giao diện

- **Tòa thị chính có 2 ngăn:** Tòa thị chính (như bây giờ) và **Thám hiểm**.
- **Ngăn Thám hiểm:** mỗi đoàn một ô.
  - Ô trống: nút **Lập đoàn**. Ô chưa mở: ghi cấp Tòa thị chính cần có.
  - Đang đi: nơi đến, hình người trong đoàn, thanh thời gian, "Còn 1 giờ 20 phút", các dòng nhật ký đã có, nút **Gọi về**.
  - Đã về: rương rung nhẹ, nút **Mở rương**.
- **Lập đoàn** là thẻ con: chọn nơi, chọn thời gian, chọn người, xem trước phần thưởng, nút **Lên đường**. Ai chưa đủ cấp thì mờ đi và ghi rõ cần cấp mấy.
- **Mở rương:** thẻ ghi mọi thứ nhận được, ai lên cấp, cả cuốn nhật ký, và nút **Đi tiếp như cũ** để gửi lại đúng đoàn, đúng nơi, đúng thời gian.
- **Trên bản đồ:** người trong thị trấn đi ra cổng rồi khuất, về thì đi vào từ cổng. Biển tên Tòa thị chính có chấm vàng khi có rương chờ mở.
- **Thẻ thợ săn, danh sách, thanh lệnh của Linh** ghi "Đang thám hiểm Đầm Lầy, còn 1 giờ 20 phút".
- Linh báo một câu khi đoàn về.

## 5. Nhiệm vụ ngày và thành tựu [đề xuất]

- **Nhiệm vụ ngày**, nhóm thị trấn: "Mở rương thám hiểm 1 lần", ra khi Tòa thị chính từ cấp 1. Vẫn 10 đá quý như các việc khác.
- **Thành tựu "Nhà thám hiểm"**, tính theo số chuyến đã về: 10 · 50 · 200 chuyến, thưởng 20 · 60 · 150 đá quý, bằng thành tựu Bảng tin làng.

## 6. Để sang đợt sau

Nhiệm vụ người mới, Đấu Trường, sự kiện tuần, sự kiện theo mùa, bảng vinh danh, danh hiệu, Sổ tay quái vật, nhà riêng, quái công thành và Giữ thành, tái thiết tường, tị nạn. Mũ và Đai bậc 6 cũng chưa làm.

## 7. Kỹ thuật

- Một đợt là xong, không chia nhỏ. Số ở `data/thamhiem.js`, luật ở `logic/thamhiem.js`, giao diện ở `ui/bangthamhiem.js`.
- Bản lưu thêm `S.th`: các đoàn đang đi (nơi, thời gian, người, giây còn lại, hạt ngẫu nhiên của nhật ký), chuyến gần nhất, số chuyến đã về. Tăng `PHIEN_BAN` lên 29, có hàm chuyển đổi.
- Phần thưởng tính lúc mở rương, không ghi vào thu nhập gần đây, để không tự nhân lên.
- Người đang đi không vào boss, bí cảnh, Ngục Sâu, Học viện, Khu tập luyện, Cây Thế Giới.
- Test gộp vào file có sẵn: gửi đoàn, tắt game giữa chừng, mở rương, gọi về, gọi boss lúc đang đi, bản lưu cũ. Màn hình kiểm tra trên điện thoại và iPad.

## 8. Việc nhờ ChatGPT và Gemini

Chưa có thì mình dùng 12 câu cũ và hình tạm, vẫn làm được.

**Gemini**, lưu `thietke/icon-thamhiem.png`:

```text
Vẽ một tấm 4 icon pixel art cho game idle đề tài thị trấn thợ săn diệt quỷ, bối cảnh trung cổ tối, tự sáng tác, không giống game nào có sẵn. Lưới 2 cột × 2 hàng, các ô bằng nhau, không kẻ đường chia ô, không chữ, không số. Mỗi icon nằm giữa ô, chiếm khoảng 80% ô, không chạm mép.
Ô 1: tấm bản đồ da cũ mở nửa cuộn, trên có la bàn đồng và đường nét đứt màu đỏ.
Ô 2: rương hành trang bằng gỗ sẫm nẹp sắt, buộc dây thừng, có chiếc đèn bão treo bên hông, nắp đóng.
Ô 3: đúng chiếc rương ở ô 2 nhưng nắp đã mở, bên trong có đồng vàng, đá xanh phát sáng và một cuộn giấy.
Ô 4: cuốn nhật ký bìa da nâu có dây buộc, kẹp một chiếc lông chim làm bút.
Viền đậm, ánh sáng từ góc trên bên trái, cả 4 icon cùng một nét vẽ. Nền trơn một màu hồng #FF00FF, không bóng đổ. Ảnh vuông 1024 × 1024.
```

**ChatGPT**, lưu `thietke/loi-thamhiem.txt`:

```text
Viết chữ tiếng Việt cho một game idle pixel về thị trấn thợ săn diệt quỷ, tự sáng tác, không giống game nào có sẵn. Không dùng biểu tượng cảm xúc. Ghi tên nhóm rồi đánh số từng câu, chỉ trả về danh sách, không giải thích thêm.

Nhóm 1: 30 câu nhật ký của một đoàn thám hiểm, mỗi câu tối đa 80 ký tự, giọng kể nhẹ nhàng, có câu vui, có câu hồi hộp. Dùng đúng các ký hiệu: {A} và {B} là tên hai người trong đoàn, {P} là một địa danh, {M} là tên một loài quái. Mỗi câu phải có {A} hoặc {B}. Không ai chết, không ai bị thương nặng. Ví dụ: "{A} và {B} dựng trại nghỉ chân gần {P}."
Nhóm 2: 6 địa danh ở khu rừng đầy sương, mỗi tên 3–5 từ, viết thường, ví dụ "con suối trong vắt".
Nhóm 3: 6 địa danh ở vùng đầm lầy, cùng kiểu.
Nhóm 4: 6 địa danh ở vùng núi lửa, cùng kiểu.
Nhóm 5: 8 câu của Linh, cô thư ký vui vẻ của hội quán, tiễn đoàn lên đường. Linh gọi người chơi là "hội trưởng", tự xưng "em", không gọi "anh" hay "chị". Mỗi câu tối đa 60 ký tự.
Nhóm 6: 8 câu của Linh báo đoàn đã về và có rương chờ mở, cùng cách xưng hô.
Nhóm 7: 8 câu thợ săn nói lúc lên đường, mỗi câu tối đa 45 ký tự.
Nhóm 8: 8 câu thợ săn nói lúc vừa về tới cổng thành, mỗi câu tối đa 45 ký tự.
```
