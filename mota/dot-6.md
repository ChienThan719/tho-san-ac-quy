# Đợt 6: Đầm Lầy, Núi Lửa, bậc thế giới (đã làm xong 22/12/2026)

Mục tiêu: thợ săn lớn cấp thì sang khu mới, đánh quái mạnh hơn, rèn đồ mới. Đủ mạnh thì thức tỉnh và mở thế giới tiếp theo, từ đó có nguyên liệu bậc 1 để nâng Tòa thị chính và các công trình.

Ký hiệu: **[cũ]** số của game cũ, **[mới]** số đã chốt khi làm lại, **[đề xuất]** Claude đề xuất, chờ người dùng duyệt.

## 0. Cần người dùng quyết

| | Chuyện | Đề xuất |
|---|---|---|
| A | Cách mở thế giới mới | Giữ như game cũ: thợ săn cấp 100 **thức tỉnh** ở Cây Thế Giới, đủ số người thì mở (mục 5). `GDD.md` chưa ghi phần thức tỉnh nên cần chốt. |
| B | Boss Kẻ Giữ Cửa | **Dời sang sau Đợt 8.** Theo luật cũ boss chỉ gọi được từ W5, tức là cần 10 người thức tỉnh 5 lần. Làm bây giờ thì rất lâu nữa mới gặp (mục 6). |
| C | Đồ của hai khu mới | Đầm Lầy: **đã chốt** 22/12/2026, mục 4. Núi Lửa: **đã chốt**. |

Chia làm 2 lần: **6a** hai khu, Thủ lĩnh, đồ mới; **6b** thức tỉnh, thế giới W1–W5, nâng công trình.

## 1. Bản đồ

- **Đầm Lầy** ở dưới thị trấn, **Núi Lửa** ở bên phải, mỗi nơi một cảnh rộng bằng Rừng Sương. Thợ săn đi bộ ra cổng của khu đó.
- Nút chuyển cảnh ở góc trên có 4 mục: Thị trấn, Rừng Sương, Đầm Lầy, Núi Lửa. Cảnh nào cũng chạy dù không xem.
- Cây khô, đá, xương, vũng dung nham chỉ đặt quanh viền, giữa bãi săn để trống [mới].
- Thợ săn tự chọn khu theo cấp: 1–33 Rừng Sương, 34–66 Đầm Lầy, 67–100 Núi Lửa [mới].
- Nút **Đi săn** của Linh mở thêm Đầm Lầy và Núi Lửa. Khu cao hơn cấp thì Linh nhắc là nguy hiểm, vẫn cho đi [cũ].

## 2. Quái

| Quái thường | Máu | Công | Thủ | EXP | Vàng | Thưởng săn quái |
|---|---|---|---|---|---|---|
| Rừng Sương: Sói Nhân, Trư Nhân (đã có) | 1.400 | 48 | 50 | 75 | 30 | 6 |
| Đầm Lầy: Thây Ma Đầm Lầy, Bóng Ma [cũ] | 1.850 | 130 | 65 | 210 | 60 | 12 |
| Núi Lửa: Quỷ Lửa, Quỷ Dung Nham [cũ] | 2.300 | 250 | 80 | 450 | 90 | 18 |

- Vẫn dùng chỉ số gốc như đã chốt ở Đợt 3. Tinh anh, Biến dị, số quái, ban đêm giống Rừng Sương.
- EXP [cũ]: đúng khu ×1,25; săn ở khu thấp hơn cấp ×0,75; săn ở khu cao hơn cấp ×1.
- **Thủ lĩnh**, có ở cả 3 khu [cũ]: máu ×100, công ×6, EXP ×50, vàng ×50, thưởng săn quái ×10, to gấp đôi. Hạ 100 con cùng loại thì có 30% ra một con, mỗi khu một con cùng lúc. Có 20% rơi Đá Ánh Sáng [mới].

Ước tính bằng công thức trong code, một người đánh một con, trung bình 5 nghề:

| Thợ săn (đồ Rừng Sương bậc 0) | Đầm Lầy: hạ một con / chịu được | Núi Lửa: hạ một con / chịu được |
|---|---|---|
| Cấp 34, không đồ | 17 giây / 150 giây | 21 giây / 78 giây |
| Cấp 34, đồ +5 | 6 giây / 255 giây | 7 giây / 133 giây |
| Cấp 67, đồ +10 | 4 giây / 357 giây | 6 giây / 185 giây |

Có đồ thì đúng cấp là săn được, nên không cần tăng sức quái ở W0.

## 3. Nguyên liệu

Tỉ lệ rơi và giá bán ở Chợ như Rừng Sương [cũ]. Tên là [đề xuất].

| Quái | Thường | Hiếm |
|---|---|---|
| Thây Ma Đầm Lầy | Vải liệm rách, Xương mục | Tim khô |
| Bóng Ma | Tro hồn, Mảnh xích gỉ | Đèn hồn |
| Quỷ Lửa | Sừng cháy, Than quỷ | Mắt lửa |
| Quỷ Dung Nham | Vảy dung nham, Đá nóng chảy | Lõi dung nham |

## 4. Trang bị hai khu mới

### Đầm Lầy, màu tím

Số chính và dòng phụ do người dùng chốt 22/12/2026 **[mới]**. Mỗi món có 2 dòng phụ cố định. Bậc 5 lấy bậc 4 × 3. Hệ số ô (quần, găng 75%), hệ số nghề và chất lượng như Rừng Sương.

| Món | Bậc 0 | 1 | 2 | 3 | 4 | 5 | Dòng phụ |
|---|---|---|---|---|---|---|---|
| Áo giáp loại công, DEF | 174 | 519 | 1.557 | 4.671 | 14.013 | 42.039 | ATK +3–8%, tốc đánh +3–8% |
| Áo giáp loại thủ, DEF | 192 | 576 | 1.728 | 5.184 | 15.552 | 46.656 | DEF +3–8%, HP +3–8% |
| Quần, Găng loại công, DEF | 131 | 389 | 1.168 | 3.503 | 10.510 | 31.529 | như áo giáp |
| Quần, Găng loại thủ, DEF | 144 | 432 | 1.296 | 3.888 | 11.664 | 34.992 | như áo giáp |
| Dây chuyền, Nhẫn, HP | 1.600 | 4.800 | 14.400 | 43.200 | 129.600 | 388.800 | như giáp cùng loại [đề xuất] |
| Vũ khí loại công, ATK | 552 | 1.656 | 4.968 | 14.904 | 44.712 | 134.136 | ATK +3–8%; mỗi đòn gây thêm 5–15% sát thương của đòn đó |
| Vũ khí loại thủ, ATK | 480 | 1.440 | 4.320 | 12.960 | 38.880 | 116.640 | Tốc đánh +3–8%; sát thương lên 1 trong 3 nhóm quái +10–30%, nhóm quay ngẫu nhiên lúc rèn |

- Giá bậc 0: vũ khí 1.350, giáp 1.125, trang sức 900 [cũ, bằng 1,5 lần Rừng Sương]. Hai loại vũ khí cùng giá [đề xuất]: gặp đúng nhóm quái thì hai loại đánh ngang nhau, gặp nhóm khác thì loại thủ yếu hơn khoảng 18%.

### Núi Lửa, màu vàng

Số chính và dòng phụ do người dùng chốt 22/12/2026 **[mới]**. Giáp và trang sức có 3 dòng cố định. Bậc 5 lấy bậc 4 × 3.

| Món | Bậc 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Áo giáp, cả hai loại, DEF | 288 | 864 | 2.592 | 7.776 | 23.328 | 69.984 |
| Quần, Găng, cả hai loại, DEF | 216 | 648 | 1.944 | 5.832 | 17.496 | 52.488 |
| Dây chuyền, Nhẫn, HP | 2.400 | 7.200 | 21.600 | 64.800 | 194.400 | 583.200 |
| Vũ khí loại công, ATK | 612 | 1.836 | 5.508 | 16.524 | 49.572 | 148.716 |
| Vũ khí loại thủ, ATK | 468 | 1.404 | 4.212 | 12.636 | 37.908 | 113.724 |

| Dòng phụ | Loại công | Loại thủ |
|---|---|---|
| Giáp | ATK +5–12%, CRIT +3–7%, hút máu 8–20% | DEF +5–12%, HP +5–12%, 8–20% tỉ lệ giảm 25% sát thương phải chịu |
| Trang sức | ATK +5–12%, CRIT +3–7%, hút máu 4–10% | DEF +5–12%, HP +5–12%, 4–10% tỉ lệ giảm 25% sát thương phải chịu |
| Vũ khí | CRIT +3–7%, tốc đánh +5–12%, thêm dòng theo nghề | Tốc đánh +5–12%, ATK +5–12%, thêm dòng theo nghề |

Dòng thứ 3 của vũ khí **[mới]**:

| Nghề | Loại công | Loại thủ |
|---|---|---|
| Chiến binh | (Duy nhất) 3–8% gây sát thương ×3 | (Duy nhất) Mọi sát thương đều chí mạng, sát thương chí mạng tối đa 180% |
| Hiệp sĩ | (Duy nhất) Khi tấn công có 10–20% tạo lá chắn bằng 5% HP | (Duy nhất) Ánh sáng thần đánh thêm 1 đòn gây 50% sát thương |
| Cung thủ | ATK +15–30% | (Duy nhất) Mọi đòn tấn công đều là đòn kép |
| Pháp sư | (Duy nhất) Khi tấn công có 10–20% nguyền rủa, quái nhận thêm 5% sát thương | (Duy nhất) Lôi tiễn thêm 1–2 lượt phóng, sát thương +5–15% |
| Sát thủ | (Duy nhất) 3–8% gây sát thương ×3 | (Duy nhất) 7–14% vào cuồng nộ, tốc đánh +10% |

- Dòng của Ánh sáng thần và Lôi tiễn chỉ có tác dụng từ Đợt 7, khi thợ săn học được kỹ năng.
- Người dùng không ghi thời gian [đề xuất]: lá chắn 7 giây, nguyền rủa 5 giây, cuồng nộ 10 giây; kích hoạt lại thì tính lại từ đầu, không cộng dồn.
- Đòn kép: đòn thứ hai gây 100% sát thương, chỉ tính đòn đánh thường, kỹ năng không tính **[mới]**.
- Mỗi vũ khí Núi Lửa cần thêm **1 Tinh chất boss** mới rèn được **[mới]**. Tinh chất rơi từ một boss riêng, người dùng chốt 22/12/2026; đã làm, mô tả ở `mota/boss-nui-lua.md`. Phân rã không trả lại Tinh chất [đề xuất].
- Sát thương chí mạng tối đa 180% tính trên chỉ số "Sát thương chí mạng" ở thẻ thợ săn (gốc 50%).

- Giá bậc 0: vũ khí 2.700, giáp 2.250, trang sức 1.800 [cũ, bằng 3 lần Rừng Sương].

### Chung

- Số nguyên liệu mỗi món như Rừng Sương, dùng nguyên liệu của khu đó [đề xuất].
- **Bậc 1 trở lên** (6b): giá ×3 mỗi bậc [đề xuất]; nguyên liệu cùng bậc, số lượng ×1,5 / ×2 / ×3 / ×4 / ×6 cho bậc 1 → 5 [cũ].
- **Dòng ngẫu nhiên theo nhóm quái** (từ bậc 1, đã ghi trong `GDD.md`): đồ Đầm Lầy và Núi Lửa đã có đủ dòng theo bảng nên đề xuất không thêm dòng này.

## 5. Thức tỉnh và bậc thế giới (6b)

Người dùng duyệt 22/12/2026, đã làm. Boss Kẻ Giữ Cửa dời sang sau Đợt 8.

**Thức tỉnh** [cũ]:

- Thợ săn cấp 100, đủ vàng thì tự tới **Cây Thế Giới**. Thiếu vàng thì chờ, người chơi góp như góp mua đồ.
- Xong thì về cấp 1, chỉ số gốc tăng thêm một lần gốc (thức tỉnh 1 lần ×2, 5 lần ×6), CRIT +1, sát thương chí mạng +5, né tránh +1. Đồ đang mặc giữ nguyên.
- Người đã thức tỉnh đủ cho thế giới hiện tại chỉ còn nhận 1% EXP, nên phải mở thế giới mới thì mới lên cấp tiếp.

| Lần thức tỉnh | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Vàng [cũ] | 5.000 | 10.000 | 15.000 | 20.000 | 25.000 |
| Thời gian [cũ] | 10 phút | 20 phút | 30 phút | 40 phút | 50 phút |

**Mở thế giới**, nút ở Tòa thị chính, người chơi tự bấm [cũ]:

| | W0 | W1 | W2 | W3 | W4 | W5 |
|---|---|---|---|---|---|---|
| Cần (tính cả người ở Phòng chờ) | – | 1 người, 1 lần | 2 người, 2 lần | 3 người, 3 lần | 4 người, 4 lần | 10 người, 5 lần |
| Máu, công, thủ, EXP, vàng, thưởng của quái | ×1 | ×3 | ×7,2 | ×14,3 | ×24 | ×35,6 |
| Bậc nguyên liệu rơi ra | 0 | 1 | 2 | 3 | 4 | 5 |

- Mở rồi thì **không quay lại** thế giới trước [cũ]. Trước khi mở, bảng xác nhận ghi rõ điều này và số người sẽ không săn được.
- Ở thế giới Wn, ai chưa thức tỉnh n lần thì **không đi săn được** [cũ]. Họ tới **Khu tập luyện** để lên thẳng cấp 100 rồi đi thức tỉnh. Giá tập: 2.500 vàng cho lần đầu, mỗi lần sau thêm 2.500, giảm theo cấp đang có; mất 5 phút × (số lần đã thức tỉnh + 1).
- Từ W1 có nguyên liệu bậc 1, nên **nâng được Tòa thị chính** và công trình dịch vụ theo giá đã chốt. Công trình cấp n bán hàng bậc n; thợ săn mua bậc cao nhất đang bán mà đủ tiền, không đủ thì mua bậc thấp hơn [đề xuất].
- **Thời gian tới W1:** một người cần khoảng 2.600 con quái để lên cấp 100, tức khoảng 20 giờ mở game nếu giữ nhịp săn đo ở Đợt 5. Đây là ước tính, làm xong 6a sẽ đo lại.

**Luật bổ sung khi làm:**

- Thiếu vàng luyện cấp thì đứng chờ trong thị trấn, không ghi nợ; người chơi góp ở Khu tập luyện. Người cấp 100 vẫn đi săn cho tới khi đủ vàng thức tỉnh.
- Đồ bậc n cần số nguyên liệu × 1,5 / 2 / 3 / 4 / 6 (bậc 1 đến 5) [cũ], làm tròn lên. Tinh chất chỉ có một loại, mỗi vũ khí Núi Lửa vẫn cần 1.
- Boss Núi Lửa cũng nhân hệ số thế giới; ai chưa thức tỉnh đủ thì không tham gia.
- Không mở thế giới được khi đang gọi hoặc đánh boss. Vắng mặt thì thời gian thức tỉnh và luyện cấp vẫn trôi.

**Mô phỏng (6 người, 2 giờ, vừa vào thế giới mới ở cấp 1):** mặc đồ bậc trước +5 thì không ai chết, không ai nợ ở W1, W2, W3, W5 (chưa thử W4). Không mặc đồ thì W1 đến W3 có 0 đến 3 người nợ, W5 có 5 đến 6 người nợ. Mặc đồ đúng bậc +5 thì W1 đến W5 không ai nợ, dù nhà cấp 0 hay cấp bằng thế giới.

## 6. Boss Kẻ Giữ Cửa

Theo game cũ [cũ], nếu làm:

- Gọi được từ **W5**. Gọi xong thợ săn về chuẩn bị 60 giây, cứ 5 giây gom thêm người. Đánh tối đa 10 phút, nghỉ 5 phút mới gọi lại được.
- Máu 2.760.000 × hệ số thế giới, công 15.000 × hệ số. Dưới nửa máu thì gọi đệ tử, phút cuối nổi giận.
- Có 10% rơi Lõi thế giới để mở W6 trở lên. Ngoài ra rơi Đá Nâng Cấp, Bùa bảo hộ, Nước Mắt Hư Không, Đá Ánh Sáng; ba thứ đầu chưa dùng được vì hệ thống của chúng chưa làm.

Vì vậy mình đề xuất dời boss sang sau Đợt 8. Nếu bạn muốn gặp boss sớm, cách khác là mỗi lần mở thế giới phải hạ một Kẻ Giữ Cửa bản yếu hơn; khi đó mình sẽ đề xuất bảng máu và công riêng.

## 7. Màn hình

- **Bản đồ:** thanh chọn cảnh 4 mục, vừa màn 390px.
- **Lò rèn và Kho:** thêm lọc theo khu; khung món theo màu khu.
- **Thẻ thợ săn:** số sao thức tỉnh cạnh tên.
- **Tòa thị chính:** ô "Thế giới" hiện bậc đang ở, điều kiện mở và nút Mở.
- Mô tả chỉ hiện số của cấp hiện tại, theo quy tắc chung.

## 8. Chưa làm ở đợt này

- Boss và W6 trở lên, Hư Không; Thuộc tính bộ (để cùng Ngục Sâu, lúc đó đủ cả Mũ và Đai).
- Mũ và Đai, Tiệm thuốc, thời tiết.

## 9. Hình và chữ (làm song song)

**Gemini, `thietke/damlay.png`:**

> Vẽ pixel art cho một game idle quản lý thị trấn trung cổ hậu tận thế, tự sáng tác, không giống nhân vật của game hay phim nào. Một ảnh 1024 × 1024 chia lưới 2 cột × 2 hàng, mỗi ô một con quái đứng trọn người, cả đầu và chân, nhìn nghiêng, mặt quay sang phải. Hàng 1: Thây Ma Đầm Lầy, xác sống da xanh rêu, quấn vải liệm rách, bám bùn và rong; ô trái đang đứng lảo đảo, ô phải đang vồ tới. Hàng 2: Bóng Ma, hồn ma xám xanh mặc áo choàng rách, tay quấn xích gỉ, vạt áo chạm đất; ô trái đang đứng, ô phải đang quất xích. Hai ô cùng hàng phải là cùng một con, cùng kích thước, chân ngang nhau. Màu tối, hơi u ám, viền đậm, ánh sáng từ trên trái, không dùng màu hồng hay tím trên quái. Nền trơn một màu hồng cánh sen #FF00FF, không bóng đổ, không quầng sáng, không chữ, không khung.

**Gemini, `thietke/nuilua.png`:**

> Vẽ pixel art cho một game idle quản lý thị trấn trung cổ hậu tận thế, tự sáng tác, không giống nhân vật của game hay phim nào. Một ảnh 1024 × 1024 chia lưới 2 cột × 2 hàng, mỗi ô một con quái đứng trọn người, cả đầu và chân, nhìn nghiêng, mặt quay sang phải. Hàng 1: Quỷ Lửa, quỷ gầy da đỏ sẫm, sừng cong, móng dài, vai và đầu có lửa nhỏ; ô trái đang đứng, ô phải đang cào. Hàng 2: Quỷ Dung Nham, quỷ to lớn thân bằng đá đen nứt, khe nứt chảy dung nham cam, nắm đấm lớn; ô trái đang đứng, ô phải đang đấm xuống. Hai ô cùng hàng phải là cùng một con, cùng kích thước, bàn chân ngang nhau. Màu tối, viền đậm, ánh sáng từ trên trái, không dùng màu hồng hay tím trên quái. Nền trơn một màu hồng cánh sen #FF00FF, không bóng đổ, không quầng sáng lan ra nền, không chữ, không khung.

**Gemini, `thietke/icon-nguyenlieu2.png`:**

> Vẽ 12 icon vật phẩm pixel art cho một game idle trung cổ hậu tận thế, tự sáng tác, không giống game nào. Một ảnh 1536 × 1024 chia lưới đều 6 cột × 2 hàng, mỗi ô một món nằm giữa, chừa lề, cùng cỡ. Hàng 1: mảnh vải liệm rách; khúc xương mục; trái tim khô quắt; nắm tro xám xanh; mảnh xích gỉ; chiếc đèn lồng nhỏ có đốm sáng xanh. Hàng 2: chiếc sừng quỷ cháy sém; cục than đỏ hồng; con mắt rực lửa; chiếc vảy đá đen viền cam; hòn đá nóng chảy; lõi dung nham tròn phát sáng cam. Viền đậm, ánh sáng từ trên trái, không dùng màu hồng hay tím trên món đồ. Nền trơn một màu hồng cánh sen #FF00FF, không chữ, không khung, không bóng đổ, không kẻ vạch chia ô.

**ChatGPT, `thietke/loi-khu-moi.txt`:**

> Viết lời thoại bong bóng cho thợ săn trong một game idle pixel trung cổ hậu tận thế, tự sáng tác, không giống game nào. Giọng đời thường, hơi hài, tiếng Việt, mỗi câu tối đa 28 ký tự, không emoji, không nhắc tên loại vũ khí cụ thể. Viết 5 nhóm, mỗi nhóm 10 câu, đánh số 1–10: (1) lên đường vào Đầm Lầy có xác sống và hồn ma; (2) lên đường vào Núi Lửa có quỷ; (3) gặp quái Thủ lĩnh khổng lồ; (4) vừa thức tỉnh, mạnh lên nhưng phải luyện lại từ đầu; (5) thế giới mới vừa mở, quái mạnh hơn. Chỉ trả về tên nhóm và danh sách đánh số.

Đã có đủ ảnh và thoại (22/12/2026). Nhóm thoại 4 và 5 để dành cho 6b.

Mô phỏng sau khi làm 6a, 4 người chơi liên tục: người đầu tiên tới cấp 100 sau 6–11 giờ nếu có đồ +5, còn không mặc đồ thì 24 giờ mới tới cấp 80 và 2–3 người nợ nhiều.

## 10. Phần kỹ thuật và kiểm tra

- `data/quai.js` đổi từ một khu thành danh sách khu; `logic/san.js` nhận khu làm tham số. Nền: `ve-rung.mjs` vẽ cả 3 khu.
- Đồ thêm mã khu. Bản lưu tăng một phiên bản, đồ cũ tự nhận là đồ Rừng Sương.
- Test logic: số liệu 3 khu khớp game cũ, chọn khu theo cấp, EXP theo khu, Thủ lĩnh, đồ theo khu và bậc, thức tỉnh, điều kiện mở thế giới, chuyển bản lưu. Test màn hình: điện thoại, iPad ngang, iPad dọc.
- Cuối mỗi phần chạy mô phỏng để đo nhịp lên cấp, nợ và tiền thị trấn.
