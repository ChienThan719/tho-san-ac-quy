# Đợt 16: Thám hiểm (bản 2, chờ duyệt)

Người dùng đổi hướng ngày 24/12/2026: "thay vì cử thợ săn, hãy tạo 3 con vật (có thể lên cấp, exp dựa vào thám hiểm, 3 lần dùng ngọc nâng exp mỗi ngày) (lên cấp có 1 điểm để phân vào 4 mục: thám hiểm thêm % exp, % nhận thêm vàng, % nhận thêm rương nguyên liệu, % tìm thêm đồ quý). Thám hiểm cũng chia map theo cấp độ, có ô tích vô tăng thời gian nhưng lợi ích cũng nhiều hơn. Thám hiểm xong có ngọc theo mức thám hiểm 15', 30', 1h, 2h, 4h (mức gốc)".

Mục tiêu: có 3 con thú để nuôi lên cấp, mỗi lần mở game có rương chờ mở. Thợ săn vẫn đi săn như thường, không đụng tới luật gọi boss và thanh lệnh.

Ký hiệu: **[bạn nói]** người dùng yêu cầu, **[đề xuất]** Claude đề xuất, chờ duyệt. "Ngọc" trong mô tả này là **đá quý**.

## 0. Các mục cần chọn

| | Chuyện | Đề xuất |
|---|---|---|
| A | 5 nơi thám hiểm | Mỗi nơi **một thời gian gốc**: 15 phút, 30 phút, 1 giờ, 2 giờ, 4 giờ. Mở ở cấp thú 1, 10, 20, 30, 40. |
| B | Ô tích "Đi xa hơn" | **Thời gian ×2, phần thưởng ×2,2.** Đá quý giữ theo mức gốc, không tăng. |
| C | Đá quý mỗi chuyến | **1 · 2 · 3 · 5 · 8** theo 5 nơi. |
| D | Dùng đá quý nâng EXP | **3 lần mỗi ngày, chung cho cả 3 con**, giá 10, 20, 30 đá quý. |
| E | Mỗi điểm được bao nhiêu % | EXP **+3%**, vàng **+5%**, rương nguyên liệu **+5%**, đồ quý **+5%**. Mỗi mục tối đa 20 điểm. |
| F | Lúc nào có đủ 3 con | Con thứ 1, 2, 3 khi Tòa thị chính **cấp 1, 2, 3**. |

## 1. Ba con thú

Khác với Thú cưng đi theo thợ săn: 3 con này là của thị trấn, không cộng chỉ số cho ai.

| Con | Hình | Mở khi |
|---|---|---|
| **Cáo La Bàn** | cáo nhỏ quàng khăn đỏ, đeo la bàn đồng | Tòa thị chính cấp 1 |
| **Gấu Ba Lô** | gấu con đeo ba lô to hơn người | Tòa thị chính cấp 2 |
| **Quạ Đèn Bão** | quạ xanh đen, chân quắp đèn bão | Tòa thị chính cấp 3 |

- Ba con **mạnh như nhau**, chỉ khác hình. Khác nhau là do bạn chia điểm. [đề xuất]
- Mỗi con đi một chuyến riêng, nên cùng lúc có tối đa 3 chuyến. Hai con đi cùng một nơi cũng được.
- **Cấp tối đa 50.** EXP cần để lên cấp kế tiếp = 20 + cấp³ / 25: cấp 1 cần 20, cấp 10 cần 60, cấp 30 cần 1.100, cấp 49 cần 4.726. [đề xuất]

### Điểm kỹ năng

Mỗi lần lên cấp được 1 điểm [bạn nói], tới cấp 50 có 49 điểm, đủ để đầy 2 mục và gần nửa mục thứ ba.

| Mục | Mỗi điểm | Đủ 20 điểm |
|---|---|---|
| Ham học | +3% EXP nhận được từ thám hiểm | +60% |
| Mũi thính vàng | +5% vàng mang về | +100% |
| Khuân vác | +5% khả năng mang về thêm 1 rương nguyên liệu | chắc chắn 2 rương |
| Mắt tinh | +5% tỉ lệ tìm được đồ quý, tính trên tỉ lệ đang có | tỉ lệ gấp đôi |

**Đặt lại điểm:** 50 đá quý, trả lại hết điểm của con đó. [đề xuất]

### Dùng đá quý nâng EXP

- **3 lần mỗi ngày** [bạn nói], tính chung cả 3 con, dồn hết cho một con cũng được. Sang ngày mới thì tính lại, cùng lúc với nhiệm vụ ngày.
- Giá **10, 20, 30 đá quý** cho lần 1, 2, 3.
- Mỗi lần con đó nhận ngay EXP bằng **một chuyến "Đi xa hơn" ở nơi cao nhất nó đã mở**, không cần đang đi thám hiểm. Không tính mục Ham học.

## 2. Năm nơi thám hiểm

Số dưới đây là một chuyến gốc, chưa cộng điểm. [đề xuất]

| Nơi | Cấp thú | Thời gian | EXP | Đá quý | Vàng | Rương nguyên liệu | Đồ quý |
|---|---|---|---|---|---|---|---|
| Bìa Rừng Sương | 1 | 15 phút | 10 | 1 | 15 giây thu nhập | 8 thường, 1 hiếm · Rừng Sương | 3% |
| Hang Nấm Sáng | 10 | 30 phút | 23 | 2 | 35 giây | 18 thường, 2 hiếm · Rừng Sương | 7% |
| Đầm Đom Đóm | 20 | 1 giờ | 52 | 3 | 80 giây | 40 thường, 5 hiếm · Đầm Lầy | 15% |
| Thung Lũng Tro | 30 | 2 giờ | 118 | 5 | 3 phút | 90 thường, 11 hiếm · Núi Lửa | 33% |
| Thành Cổ Dưới Trăng | 40 | 4 giờ | 265 | 8 | 6 phút 40 giây | 200 thường, 24 hiếm · 1 trong 3 khu | 75% |

- **Vàng** tính theo thu nhập gần đây của thị trấn, ít nhất 100, 230, 530, 1.200, 2.650.
- **Nguyên liệu** đúng bậc của thế giới đang mở, tối đa bậc 5. Vào thẳng Kho, không phải mua lại.
- **Tích "Đi xa hơn":** thời gian ×2; EXP, vàng, rương nguyên liệu và tỉ lệ đồ quý ×2,2; đá quý giữ nguyên. Vậy đi ngắn thì được nhiều đá quý hơn, đi xa thì được nhiều thứ còn lại hơn và hợp lúc ngủ (dài nhất 8 giờ).
- **Tỉ lệ đồ quý trên 100%** thì chắc chắn 1 món, phần dư là tỉ lệ được món thứ hai.
- Không tốn gì, không thất bại, không con nào bị thương.
- Tắt game thì thú vẫn đi. Về rồi thì rương chờ tới khi bạn mở.
- **Gọi về sớm** được, nhưng không có thưởng.

### Đồ quý

Tìm được thì quay ra 1 trong 6 món:

| Món | Tỉ lệ |
|---|---|
| 10 Đá cường hóa | 35% |
| 2 Đá Ánh Sáng | 20% |
| 1 Chìa khóa Ngục | 18% |
| 1 Tinh thể cộng điểm | 14% |
| 1 Thuốc tính cách | 8% |
| 1 Trứng thú cưng | 5% |

Không rơi: tinh chất quái, nguyên liệu boss, Lõi thế giới, Đá Thần. Những thứ đó vẫn phải đi đánh.

### Thử ra số thật

Vàng một chuyến gốc, tính từ thu nhập đo bằng luật thật của game:

| Mức chơi | 15 phút | 30 phút | 1 giờ | 2 giờ | 4 giờ |
|---|---|---|---|---|---|
| 8 người cấp 40, đồ Đầm Lầy | 1.700 | 3.900 | 9.000 | 20.000 | 45.000 |
| 10 người cấp 60, đồ Núi Lửa | 5.600 | 13.000 | 30.000 | 67.000 | 148.000 |
| 10 người ở thế giới 6 | 27.000 | 63.000 | 145.000 | 326.000 | 725.000 |

Mấy ngày thì một con lên tới cấp mở nơi mới, khi cả 3 con cùng đi và chia đều 3 lần dùng đá quý:

| Cách chơi | Cấp 10 | Cấp 20 | Cấp 30 | Cấp 40 | Cấp 50 |
|---|---|---|---|---|---|
| Chơi đều, 4–6 chuyến mỗi ngày | 2 ngày | 7 | 15 | 28 | 47 |
| Chơi đều, đầy mục Ham học | 2 ngày | 5 | 11 | 20 | 33 |
| Ít chơi, 2–3 chuyến mỗi ngày | 3 ngày | 11 | 25 | 42 | 63 |

Dòng "đầy mục Ham học" tính như có đủ 20 điểm từ đầu, nên thực tế sẽ chậm hơn một chút.

Cả 3 con cộng lại, chơi đều, chưa cộng điểm, được mỗi ngày:

| Đang đi ở | Đá quý | Vàng | Nguyên liệu thường | Đồ quý |
|---|---|---|---|---|
| Bìa Rừng Sương | 18 | 10 phút thu nhập | khoảng 320 | khoảng 1 món |
| Đầm Đom Đóm | 54 | 53 phút | khoảng 1.600 | khoảng 6 món |
| Thành Cổ Dưới Trăng | 96 | 104 phút | khoảng 3.100 | khoảng 12 món |

So sánh: làm đủ nhiệm vụ ngày được 100 đá quý; dùng hết 3 lần nâng EXP tốn 60 đá quý; vắng mặt 8 giờ cho vàng bằng 4 giờ thu nhập.

## 3. Giao diện

- **Tòa thị chính có 2 ngăn:** Tòa thị chính (như bây giờ) và **Thám hiểm**.
- **Ngăn Thám hiểm:** 3 ô, mỗi con một ô: hình, tên, cấp, thanh EXP, chấm vàng khi còn điểm chưa chia.
  - Đang nghỉ: nút **Đi thám hiểm**.
  - Đang đi: nơi đến, thanh thời gian, "Còn 1 giờ 20 phút", nút **Gọi về**.
  - Đã về: nút **Mở rương**.
  - Trên cùng: "Nâng EXP hôm nay: còn 2 / 3 lần", và nút **Mở hết** khi có từ 2 con đã về.
- **Thẻ một con thú:** chia điểm ở 4 mục, nút **Nâng EXP** ghi giá, nút **Đặt lại điểm**.
- **Chọn nơi đi:** 5 nơi, nơi chưa đủ cấp thì mờ và ghi cấp cần có; ô tích **Đi xa hơn**; phần thưởng hiện đúng số đã cộng điểm của con đó; nút **Lên đường**. Lần sau nhớ lựa chọn cũ.
- **Mở rương:** thẻ ghi mọi thứ nhận được, có lên cấp không, một câu kể chuyện dọc đường, và nút **Đi tiếp như cũ**.
- **Trên bản đồ:** con đang nghỉ thì quanh quẩn trước Tòa thị chính, con đi thì chạy ra cổng. Biển tên Tòa thị chính có chấm vàng khi có rương chờ mở. Chạm vào con thú là mở thẻ của nó.
- Linh báo một câu khi có con về.

## 4. Nhiệm vụ ngày và thành tựu [đề xuất]

- **Nhiệm vụ ngày**, nhóm thị trấn: "Mở 2 rương thám hiểm", ra khi Tòa thị chính từ cấp 1. Vẫn 10 đá quý như các việc khác.
- **Thành tựu "Nhà thám hiểm"**, tính theo số chuyến đã xong: 10 · 100 · 500 chuyến, thưởng 20 · 60 · 150 đá quý.

## 5. Để sang đợt sau

Nhiệm vụ người mới, Đấu Trường, sự kiện tuần, sự kiện theo mùa, bảng vinh danh, danh hiệu, Sổ tay quái vật, nhà riêng, quái công thành và Giữ thành, tái thiết tường, tị nạn. Mũ và Đai bậc 6 cũng chưa làm.

## 6. Kỹ thuật

- Một đợt là xong, không chia nhỏ. Số ở `data/thamhiem.js`, luật ở `logic/thamhiem.js`, giao diện ở `ui/bangthamhiem.js`.
- Bản lưu thêm `S.th`: cấp, EXP, điểm từng con, chuyến đang đi (nơi, đi xa, giây còn lại), số lần nâng EXP trong ngày, số chuyến đã xong. Tăng `PHIEN_BAN` lên 29, có hàm chuyển đổi.
- Phần thưởng tính lúc mở rương, không ghi vào thu nhập gần đây, để không tự nhân lên.
- Test gộp vào file có sẵn: gửi đi, tắt game giữa chừng, mở rương, lên cấp và chia điểm, nâng EXP 3 lần mỗi ngày, gọi về, bản lưu cũ. Màn hình kiểm tra trên điện thoại và iPad.

## 7. Việc nhờ ChatGPT và Gemini

Chưa có thì mình dùng hình tạm và lời tạm, vẫn làm được.

**Gemini, ảnh 1**, lưu `thietke/thu-thamhiem.png`:

```text
Vẽ 3 con thú pixel art cho một game idle về thị trấn thợ săn diệt quỷ, bối cảnh trung cổ, tự sáng tác, không giống game nào có sẵn. Lưới 3 cột × 3 hàng, các ô bằng nhau, không kẻ đường chia ô, không chữ. Mỗi hàng là một con, nhìn ngang, quay mặt sang phải, thấy đủ từ đầu tới chân, chân chạm cùng một mức ở đáy ô, không chạm mép ô.
Cột 1: đứng yên. Cột 2 và cột 3: hai dáng chạy khác nhau (con quạ thì là hai dáng vỗ cánh bay thấp).
Hàng 1: cáo nhỏ lông cam, quàng khăn đỏ, đeo la bàn đồng trước ngực.
Hàng 2: gấu con lông nâu, đeo ba lô da to hơn thân mình, có cuộn chăn buộc trên ba lô.
Hàng 3: quạ lông xanh đen, mắt vàng, chân quắp một chiếc đèn bão đang sáng.
Cùng một con thì hình dáng, màu và đồ đeo phải giống hệt nhau ở cả 3 cột. Viền đậm, màu tươi, ánh sáng từ góc trên bên trái, dễ thương nhưng hợp không khí tối. Nền trơn một màu hồng #FF00FF, không bóng đổ. Ảnh vuông 1024 × 1024.
```

**Gemini, ảnh 2**, lưu `thietke/icon-thamhiem.png`:

```text
Vẽ một tấm 12 icon pixel art cho game idle đề tài thị trấn thợ săn diệt quỷ, bối cảnh trung cổ tối, tự sáng tác, không giống game nào có sẵn. Lưới 4 cột × 3 hàng, các ô bằng nhau, không kẻ đường chia ô, không chữ, không số. Mỗi icon nằm giữa ô, chiếm khoảng 80% ô, không chạm mép.
Hàng 1: bìa rừng phủ sương có lối mòn; hang đá mọc nấm phát sáng xanh; đầm lầy ban đêm đầy đom đóm; thung lũng tro có dòng dung nham đỏ.
Hàng 2: thành cổ đổ nát dưới trăng tròn; cuốn sách mở có tia sáng (tượng trưng cho kinh nghiệm); túi vải đầy đồng vàng; kiện hàng gỗ và da thú buộc dây.
Hàng 3: con mắt vàng nhìn một viên đá quý lấp lánh; rương gỗ sẫm nẹp sắt buộc dây thừng đang đóng; đúng chiếc rương đó đã mở, bên trong có vàng và đá xanh phát sáng; tấm bản đồ da nửa cuộn có la bàn đồng.
Năm cảnh đầu tiên vẽ trong khung tròn viền đồng giống nhau. Viền đậm, ánh sáng từ góc trên bên trái, cả 12 icon cùng một nét vẽ. Nền trơn một màu hồng #FF00FF, không bóng đổ. Ảnh ngang 1536 × 1152.
```

**ChatGPT**, lưu `thietke/loi-thamhiem.txt`:

```text
Viết chữ tiếng Việt cho một game idle pixel về thị trấn thợ săn diệt quỷ, tự sáng tác, không giống game nào có sẵn. Thị trấn nuôi 3 con thú đi thám hiểm mang rương về: Cáo La Bàn (lanh lợi, tò mò), Gấu Ba Lô (hiền, ham ăn, khỏe), Quạ Đèn Bão (tinh mắt, hơi khó tính). Không dùng biểu tượng cảm xúc. Ghi tên nhóm rồi đánh số từng câu, chỉ trả về danh sách, không giải thích thêm.

Nhóm 1 đến 3: mỗi con 12 câu kể chuyện dọc đường, mỗi câu tối đa 80 ký tự, giọng kể nhẹ nhàng, có câu vui, có câu hồi hộp. Dùng ký hiệu {P} thay cho tên nơi thám hiểm ở khoảng một nửa số câu. Không con nào bị thương. Ví dụ: "Cáo La Bàn đuổi theo đom đóm suốt một vòng quanh {P}."
Nhóm 4: 8 câu của Linh, cô thư ký vui vẻ của hội quán, tiễn thú lên đường. Linh gọi người chơi là "hội trưởng", tự xưng "em", không gọi "anh" hay "chị". Mỗi câu tối đa 60 ký tự. Dùng {T} thay cho tên con thú.
Nhóm 5: 8 câu của Linh báo thú đã về và có rương chờ mở, cùng cách xưng hô, có {T}.
Nhóm 6: 6 câu của Linh chúc mừng khi thú lên cấp, cùng cách xưng hô, có {T}.
```
