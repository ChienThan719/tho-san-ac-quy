# Đợt 3: Rừng Sương (xong 22/12/2026)

Mục tiêu: thợ săn tự ra Rừng Sương đánh quái, mang vàng, EXP và nguyên liệu về. Thị trấn nhận thưởng săn quái, bán dịch vụ có giá và nâng cấp được công trình.

Ký hiệu: **[cũ]** số của game cũ, **[mới]** số đã chốt khi làm lại, **[đề xuất]** Claude đề xuất, người dùng đã duyệt.

## 0. Người dùng đã chốt

| | Chuyện | Chốt |
|---|---|---|
| A | Tòa thị chính cấp 1 cần nguyên liệu bậc 1, thế giới đầu chỉ rơi bậc 0 | Giữ nguyên bảng giá. Lúc đầu **chưa cần nâng Tòa thị chính**, đợi thế giới sau. |
| B | Giá dịch vụ | **Trả đủ 90 vàng mỗi lượt.** |
| C | Sức quái | **Chỉ số gốc**, chưa nhân hệ số tăng của game cũ. |
| D | Giá nâng công trình khác | **Nửa giá vàng Tòa thị chính + 50 nguyên liệu** thường cùng bậc. |

Vì công trình khác không được vượt cấp Tòa thị chính, trong Đợt 3 chưa công trình nào lên cấp được.

Mô phỏng 2 giờ chơi, trung bình 6 lần chạy, chưa có nguyên liệu:

| | 1 người | 2 người | 4 người |
|---|---|---|---|
| Quái hạ mỗi giờ | 70 | 118 | 252 |
| Cấp sau 2 giờ | 22 | 21 | 22 |
| Nợ mỗi người, trả đủ 90 (đang dùng) | 1.893 | 3.123 | 2.560 |
| Nợ mỗi người, nếu trả theo phần hồi | 56 | 146 | 53 |
| Thị trấn thu mỗi giờ, trả đủ 90 (đang dùng) | 2.939 | 5.185 | 11.255 |
| Thị trấn thu mỗi giờ, nếu trả theo phần hồi | 2.376 | 4.572 | 9.219 |

Đo lại sau phần 3b (4 người, đã bán nguyên liệu ở Chợ): sau 2 giờ mỗi người vẫn nợ khoảng 2.570 vàng, thị trấn thu khoảng 9.500 vàng mỗi giờ.

## 1. Bản đồ

- Rừng Sương là cảnh riêng, nối với cổng trái của thị trấn. Thợ săn đi bộ ra cổng rồi hiện ra trong rừng.
- Nút chuyển cảnh **Thị trấn / Rừng Sương** ở góc trên. Vuốt và phóng to như thị trấn.
- Hai cảnh cùng chạy dù đang xem cảnh nào.
- Thợ săn cấp nào cũng săn ở đây trong Đợt 3. Đầm Lầy và Núi Lửa ở Đợt 6.

## 2. Quái

| | Máu | Công | Thủ | EXP | Vàng | Thưởng săn quái (về thị trấn) |
|---|---|---|---|---|---|---|
| Sói Nhân, Trư Nhân (thường) | 1.400 [cũ] | 48 [cũ] | 50 [cũ] | 75 [cũ] | 30 [cũ] | 6 [cũ] |
| Tinh anh [cũ] | ×10 | ×2,5 | ×1 | ×10 | ×10 | ×3 |
| 🟢 Biến dị Xanh [mới] | ×5 | ×1 | ×1 | ×1 | ×1 | ×1 |
| 🔴 Biến dị Đỏ [mới] | ×15 | ×1 | ×1 | ×5 | ×1 | ×1 |

- Mỗi 2 giây đánh một đòn [cũ]. Sát thương = công × 1.000 / (1.000 + thủ) [cũ].
- Số quái thường trong rừng: 6 + 2 × số người đang săn, tối đa 18 con; mỗi giây thêm tối đa 1 con [cũ].
- Cứ hạ 10 con cùng loại thì có 50% ra một Tinh anh, tối đa 2 con cùng lúc [cũ].
- Mỗi loại Biến dị có tỉ lệ 1/200 [mới]. Biến dị Xanh rơi nguyên liệu ×5.
- Ban đêm quái mạnh hơn ×1,2 và rơi đồ ×1,3 [cũ].
- **Thủ lĩnh để sang đợt sau** [đề xuất]: máu ×100, công ×6, thợ săn chưa có đồ thì khó hạ nổi.

## 3. Thợ săn đi săn

- Bỏ bù nhìn. Không thiếu gì thì đi săn, dưới 35% nhu cầu nào thì về thị trấn như Đợt 2.
- Đánh con gần nhất, ưu tiên con đang đánh mình [cũ]. Cung thủ và Pháp sư đứng xa: tầm 120 và 95, còn lại 25 [cũ].
- Mỗi đòn −1 No đủ, mỗi lần bị đánh −1 Tâm trạng, đi bộ −0,5 Thể lực mỗi giây [cũ].
- Vàng và EXP chia theo sát thương từng người gây ra. Đúng khu với cấp thì EXP ×1,25 [cũ].
- Lên cấp cần `10 × cấp^1,7` EXP [cũ]. Mỗi cấp +1% chỉ số gốc [cũ], tối đa cấp 100.
- Kỹ năng chưa dùng được (Đợt 7).
- **Chết:** linh hồn về Thánh đàn. Bậc 0: chờ 30 giây, sống lại với 20% HP, giá 90 vàng [mới], rồi đi chữa thương.

## 4. Nguyên liệu và Chợ

| Quái | Thường (30% mỗi loại [cũ]) | Hiếm (5% [cũ]) |
|---|---|---|
| Sói Nhân | Lông sói, Nanh sói | Mắt sói đêm |
| Trư Nhân | Da trư nhân, Ngà trư nhân | Khuyên mũi cổ |

- Tên nguyên liệu là đề xuất. Mỗi loại có bậc theo thế giới; Đợt 3 chỉ có bậc 0.
- Tinh anh rơi 3–5 cái mỗi loại thường và 1–2 cái hiếm [cũ].
- Đá quý: quái thường 0,5% rơi 1 viên, Tinh anh 5% rơi 3 viên [cũ].
- Thợ săn bán nguyên liệu ở **Chợ**: 5 vàng cái thường, 20 vàng cái hiếm [cũ]. Vàng thị trấn trả, hết vàng thì họ giữ lại trong túi.
- Tab Kho hiện nguyên liệu của thị trấn.
- Đá cường hóa, Đá Ánh Sáng, chìa khóa… để tới đợt dùng đến.

## 5. Tiền

- Bỏ "Khai trương: miễn phí". Thợ săn trả bằng vàng riêng, đủ 100% về thị trấn [mới].
- Thiếu tiền thì vẫn được phục vụ và ghi nợ thêm 10%, trừ dần vào vàng săn được [cũ]. Nhờ vậy không ai bị kẹt.
- Thưởng săn quái (tên cũ: thuế) cộng dồn khi hạ quái, không trừ vàng thợ săn, về thị trấn mỗi 60 giây [cũ].
- Quyên góp cho thợ săn để sang đợt sau.

## 6. Nâng công trình

| Cấp | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Tòa thị chính, vàng [mới] | 2.000 | 10.000 | 50.000 | 250.000 | 1.250.000 |
| Tòa thị chính, nguyên liệu thường | 100 bậc 1 | 100 bậc 2 | 100 bậc 3 | 100 bậc 4 | 100 bậc 5 |
| Công trình khác, vàng [chốt] | 1.000 | 5.000 | 25.000 | 125.000 | 625.000 |
| Công trình khác, nguyên liệu thường | 50 bậc 1 | 50 bậc 2 | 50 bậc 3 | 50 bậc 4 | 50 bậc 5 |

- Đợt 3 làm sẵn luật và nút nâng, nhưng nút còn khóa vì chưa có nguyên liệu bậc 1.
- 4 công trình dịch vụ và Thánh đàn dùng bảng bậc hàng [mới]. Thợ săn chọn bậc rẻ nhất đủ hồi đầy.
- Shop trang bị, Lò rèn, Tiệm thuốc, Học viện: chưa nâng được, chờ đợt của chúng. Chợ cũng chưa cần nâng.
- Nâng xong ngay, không phải chờ [đề xuất].

## 7. Khi vắng mặt

- Quay lại nhận 50% vàng và nguyên liệu, 25% EXP, tính theo tốc độ trung bình lần chơi trước, tối đa 8 giờ [cũ].
- Có bảng tóm tắt: vắng bao lâu, được gì, ai lên cấp.

## 8. Màn hình

- **Trên bản đồ:** thanh máu quái, số sát thương bay lên, chữ "Lên cấp". Quái Tinh anh to hơn và viền vàng, Biến dị có ánh xanh hoặc đỏ.
- **Tab Kho:** lưới nguyên liệu, chạm vào xem rơi từ quái nào.
- **Thẻ công trình:** giá và nút Nâng cấp. Thiếu gì thì tô đỏ thứ đó.
- **Thẻ thợ săn:** thêm vàng riêng thay đổi theo thời gian, số nợ, số quái đã hạ, túi nguyên liệu.
- **Thanh trên cùng:** thêm vàng mỗi phút.

## 9. Hình và chữ (làm song song)

Đã có đủ hình và lời thoại trong `thietke/`.

**Gemini, `thietke/rungsuong.png`:**

> Vẽ pixel art cho một game idle quản lý thị trấn trung cổ hậu tận thế, tự sáng tác, không giống nhân vật của game hay phim nào. Một ảnh 1024 × 1024 chia lưới 2 cột × 2 hàng, mỗi ô một con quái đứng trọn người, cả đầu và chân, nhìn nghiêng, mặt quay sang phải. Hàng 1: Sói Nhân, người sói lông xám gầy, lưng gù, quấn vải rách; ô trái đang đứng thủ thế, ô phải đang vung vuốt. Hàng 2: Trư Nhân, người heo rừng to béo, da nâu, ngà dài, đeo giáp vai gỗ, cầm chùy gỗ; ô trái đang đứng, ô phải đang bổ chùy. Hai ô cùng hàng phải là cùng một con, cùng kích thước, bàn chân ngang nhau. Màu tối, hơi u ám, viền đậm, ánh sáng từ trên trái. Nền trơn một màu hồng cánh sen #FF00FF, không bóng đổ, không chữ, không khung.

**Gemini, `thietke/icon-nguyenlieu.png`:**

> Vẽ 6 icon vật phẩm pixel art cho một game idle trung cổ hậu tận thế, tự sáng tác, không giống game nào. Một ảnh 1536 × 1024 chia lưới 3 cột × 2 hàng, mỗi ô một món nằm giữa, chừa lề, cùng cỡ. Hàng 1: nắm lông sói xám; chiếc nanh sói dài hơi ố; con mắt sói vàng phát sáng. Hàng 2: tấm da heo rừng nâu cuộn lại; chiếc ngà heo cong; chiếc khuyên mũi bằng đồng cổ có khắc hoa văn. Viền đậm, ánh sáng từ trên trái. Nền trơn một màu hồng cánh sen #FF00FF, không chữ, không khung, không bóng đổ.

**ChatGPT, `thietke/loi-san-quai.txt`:**

> Viết lời thoại bong bóng cho thợ săn trong một game idle pixel trung cổ hậu tận thế, tự sáng tác, không giống game nào. Giọng đời thường, hơi hài, tiếng Việt, mỗi câu tối đa 28 ký tự, không emoji. Viết 6 nhóm, mỗi nhóm 10 câu, đánh số 1–10: (1) lên đường vào Rừng Sương; (2) vừa hạ được quái; (3) lên cấp; (4) gặp quái to hơn bình thường; (5) vừa được hồi sinh; (6) hết tiền phải ghi nợ. Chỉ trả về tên nhóm và danh sách đánh số.

## 10. Phần kỹ thuật và kiểm tra

- `data/quai.js` (số liệu), `logic/san.js` (quái, đánh, rơi đồ), `logic/kinhte.js` (giá, thuế, nợ, bán hàng), `logic/thitran.js` (nâng cấp), `logic/vangmat.js` (vắng mặt), `ui/bando.js` (vẽ cả hai cảnh).
- Bản lưu tăng một phiên bản, bản cũ tự chuyển. Quái không lưu, mở game thì sinh lại.
- Test logic: sát thương, chia thưởng, rơi đồ, lên cấp, thuế, ghi nợ, điều kiện nâng cấp, vắng mặt, chuyển bản lưu.
- Mô phỏng 1 giờ chơi với 1, 2 và 4 người để chắc thợ săn không nợ mãi.
- Test màn hình: điện thoại, iPad ngang, iPad dọc, dùng thao tác chạm.
- Chia làm 2 lần đăng: **3a** (xong 22/12/2026) rừng, quái, vàng, EXP, thuế, nợ, Thánh đàn; **3b** (xong 22/12/2026) nguyên liệu, Chợ, Kho, nút nâng công trình, vắng mặt.
