// Món bán ở bốn nơi phục vụ. Tên và lời tả từ thietke/mon-an.txt; số người dùng chốt 22/12/2026 (BEP trong solieu-moi.js, mô tả ở mota/nau-mon.md).
// Bậc 0 bán vô hạn; bậc 1–5 phải nấu bằng nguyên liệu thường cùng bậc.
export const NAU = { nl: 20, phan: 10, tg: 30, chua: 100, tuDuoi: 20, chuaLai: 50 };   // chuaLai: tự nấu luôn để lại chừng này nguyên liệu mỗi bậc
// lam: chữ trên nút, tu: tên công tắc, dang: chữ khi đang làm. mon: theo bậc 0 → 5, cũng là thứ tự cột trong art/icon-monan.webp (mỗi nơi một hàng).
export const BEP = {
  food: { lam: 'Nấu', tu: 'Tự nấu', dang: 'Đang nấu', mon: [
    ['Cháo loãng', 'Cháo nóng cứu đói, ăn xong vẫn muốn ăn thêm.'], ['Bánh mì cứng', 'Dai như đế giày, nhưng no bụng cả buổi.'], ['Súp thịt hầm', 'Thịt mềm, nước đậm, đủ sức đi săn tiếp.'],
    ['Đùi thú nướng', 'Thơm lừng, ăn xong quên cả đường về.'], ['Lẩu hầm quỷ', 'Nồi thịt nghi ngút, ăn vào ấm tận xương.'], ['Yến tiệc thợ săn', 'Sơn hào đầy bàn, ăn xong chẳng muốn đứng dậy.']] },
  tavern: { lam: 'Ủ', tu: 'Tự ủ', dang: 'Đang ủ', mon: [
    ['Nước quả men', 'Chua ngọt dễ uống, uống xong thấy đời vui.'], ['Bia đen', 'Đắng nhẹ, bọt ít, say thì vẫn say.'], ['Rượu mật ong', 'Ngọt dịu dễ uống, tỉnh dậy hơi nhức đầu.'],
    ['Rượu thảo mộc', 'Thơm nồng, uống một ngụm ấm cả người.'], ['Rượu lửa đỏ', 'Cay xé cổ, đủ làm quên chuyện buồn.'], ['Huyết tửu', 'Rượu quý sóng sánh, uống xong thấy mình giàu.']] },
  inn: { lam: 'Dọn', tu: 'Tự dọn phòng', dang: 'Đang dọn', mon: [
    ['Chiếu rơm cũ', 'Nằm hơi ngứa, nhưng còn hơn ngủ ngoài đường.'], ['Giường ván thô', 'Cứng lưng một chút, được cái không dính bùn.'], ['Nệm bông cũ', 'Êm vừa đủ, lâu lâu có tiếng lò xo than thở.'],
    ['Giường lông thú', 'Ấm áp dễ chịu, ngủ quên cả giờ săn.'], ['Chăn nhung dày', 'Mềm mại, kín gió, quái gầm cũng mặc kệ.'], ['Giường hoàng gia', 'Chăn nệm thượng hạng, nằm xuống là quên thế giới.']] },
  temple: { lam: 'Pha', tu: 'Tự pha', dang: 'Đang pha', mon: [
    ['Nước lá cầm máu', 'Vị đắng khó uống, nhưng vết thương đỡ rỉ máu.'], ['Thuốc mỡ thánh', 'Bôi lên hơi xót, được cái da thịt mau lành.'], ['Nước phép thanh tẩy', 'Uống vào mát lạnh, xua tan đau nhức.'],
    ['Cao dược linh thiêng', 'Thuốc quý giúp vết thương chóng hồi phục.'], ['Bình sương thánh', 'Tinh chất thánh khiết, chữa lành cả vết thương sâu.'], ['Thánh dược tinh túy', 'Dược phẩm cực quý, cứu cả kẻ vừa về từ cõi chết.']] },
};
export const DS_BEP = Object.keys(BEP);
