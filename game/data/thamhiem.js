// Thám hiểm (mota/dot-16.md, duyệt 24/12/2026). Ba con thú của thị trấn luôn đi chung một chuyến, lên cấp riêng.
// lenCap: EXP để lên cấp kế = goc + cấp³ / chia; nang: dùng đá quý nâng EXP, giá từng lần trong ngày; datLai: đá quý để đặt lại điểm một con; xa: ô tích Đi xa hơn
export const TH = { mo: 1, capMax: 50, lenCap: { goc: 20, chia: 25 }, nang: [10, 20, 30], datLai: 50, xa: { gio: 2, thuong: 2.2 } };
export const CON_TH = [{ ten: 'Cáo La Bàn', ngan: 'Cáo' }, { ten: 'Gấu Ba Lô', ngan: 'Gấu' }, { ten: 'Quạ Đèn Bão', ngan: 'Quạ' }];   // thứ tự hàng trong art/thu-thamhiem.webp
// Điểm kỹ năng: diem là phần cộng của mỗi điểm, max số điểm nhiều nhất của một con. Cả nhóm hưởng trung bình cộng của ba con.
export const KN_TH = {
  xp: { ten: 'Ham học', diem: .03, max: 20, chu: 'EXP' }, vang: { ten: 'Mũi thính vàng', diem: .05, max: 20, chu: 'vàng' },
  nl: { ten: 'Khuân vác', diem: .05, max: 20, chu: 'khả năng thêm 1 rương nguyên liệu' }, quy: { ten: 'Mắt tinh', diem: .05, max: 20, chu: 'tỉ lệ đồ quý' },
};
export const DS_KN_TH = Object.keys(KN_TH);
// Năm nơi: cap là trung bình cộng cấp của ba con; giay thời gian gốc; xp EXP mỗi con; vang [giây thu nhập, ít nhất]; nl [thường, hiếm]; khu null là ngẫu nhiên một khu; quy tỉ lệ đồ quý, trên 1 thì chắc chắn 1 món rồi tính tiếp phần dư
export const NOI_TH = [
  { ten: 'Bìa Rừng Sương', cap: 1, giay: 900, xp: 10, da: 3, vang: [45, 300], nl: [24, 3], khu: 'rung', quy: .09 },
  { ten: 'Hang Nấm Sáng', cap: 10, giay: 1800, xp: 23, da: 6, vang: [105, 700], nl: [54, 6], khu: 'rung', quy: .21 },
  { ten: 'Đầm Đom Đóm', cap: 20, giay: 3600, xp: 52, da: 9, vang: [240, 1600], nl: [120, 15], khu: 'dam', quy: .45 },
  { ten: 'Thung Lũng Tro', cap: 30, giay: 7200, xp: 118, da: 15, vang: [540, 3600], nl: [270, 33], khu: 'nui', quy: 1 },
  { ten: 'Thành Cổ Dưới Trăng', cap: 40, giay: 14400, xp: 265, da: 24, vang: [1200, 8000], nl: [600, 72], khu: null, quy: 2.25 },
];
// Đồ quý: [mã vật phẩm trong S.kho, hoặc 'tinhThe' (S.tinhThe), số lượng, tỉ lệ]
export const DO_QUY = [['cuong.0', 10, .35], ['sang.0', 2, .2], ['chia.0', 1, .18], ['tinhThe', 1, .14], ['thuoctc.0', 1, .08], ['trung.0', 1, .05]];
// Lời của người chơi soạn bằng ChatGPT: thietke/loi-thamhiem.txt. {P}: tên nơi thám hiểm, {T}: tên con thú. ke: chuyện dọc đường của từng con
export const LOI_TH = {
  ke: [
    ['Cáo La Bàn ngửi thấy mùi hoa lạ bên đường rồi tò mò chạy theo.', 'Nó tìm được một con đường nhỏ bị cỏ dại che kín ở {P}.', 'Cáo đứng trước ngã ba khá lâu, cuối cùng chọn đường có mùi bánh.', 'Một đàn bướm đêm bay ngang, Cáo đuổi theo rồi quên mất mình đang đi đâu.', 'Tại {P}, nó phát hiện dấu chân kỳ lạ dẫn đến một chiếc rương cũ.', 'Cáo trèo lên tảng đá cao để quan sát, rồi phát hiện mình đứng nhầm hướng.', 'Một cánh cửa bí mật hé mở sau bụi cây ở {P}.', 'Cáo tìm thấy chiếc chìa khóa nhỏ, còn chưa biết nó mở thứ gì.', 'Nó nghe tiếng động trong bụi rậm, lập tức nấp sau một chiếc nấm lớn.', 'Ở {P}, Cáo phát hiện một lối đi mà bản đồ cũ chưa từng ghi lại.', 'Cáo nhặt được vài đồng xu, sau đó mất cả buổi tìm xem chúng rơi từ đâu.', 'Sau chuyến đi dài, Cáo vui vẻ trở về cùng một chiếc rương đầy ắp.'],
    ['Gấu Ba Lô vừa đi vừa ngắm cảnh, tiện thể tìm thứ gì ăn được.', 'Nó phát hiện một bụi quả chín ngay bên đường ở {P}.', 'Gấu ngồi nghỉ dưới gốc cây, rồi ngủ quên lúc nào chẳng hay.', 'Chiếc ba lô nặng trĩu, nhưng Gấu vẫn nhất quyết không bỏ món nào.', 'Tại {P}, Gấu tìm thấy một kho lương thực cũ còn nguyên vẹn.', 'Một tảng đá chắn đường, Gấu nhẹ nhàng nhấc sang bên.', 'Gấu nghe tiếng nước chảy và tìm được một con suối trong ở {P}.', 'Nó nhặt được một chiếc nồi cũ, trông có vẻ rất hợp để nấu ăn.', 'Có tiếng gầm vang trong rừng, hóa ra chỉ là bụng Gấu đang réo.', 'Gấu phát hiện một chiếc rương bị vùi dưới đống lá ở {P}.', 'Ba lô đã đầy, Gấu đành cầm thêm đồ bằng hai tay.', 'Gấu trở về bình an, chiếc rương đầy đồ và bụng cũng no căng.'],
    ['Quạ Đèn Bão bay cao quan sát, không bỏ sót thứ gì bên dưới.', 'Nó phát hiện ánh sáng kỳ lạ nhấp nháy giữa màn sương ở {P}.', 'Quạ đậu trên cành khô, chăm chú nghe tiếng động từ xa.', 'Một chiếc lông rơi xuống bản đồ, Quạ nhìn nó như thể đó là lỗi của ai.', 'Tại {P}, Quạ tìm thấy dấu hiệu của một căn hầm bị bỏ quên.', 'Nó soi đèn qua khe cửa và phát hiện một hành lang dài hun hút.', 'Quạ phát hiện một chiếc rương nằm khuất sau bức tường đổ ở {P}.', 'Có thứ gì đó chuyển động trong bóng tối, Quạ lập tức tắt đèn quan sát.', 'Nó tìm được một tấm bản đồ cũ, nét vẽ còn rõ đến bất ngờ.', 'Ở {P}, Quạ phát hiện những ký hiệu lạ khắc trên nền đá.', 'Quạ kiểm tra chiếc rương ba lần trước khi quyết định mang về.', 'Nó trở về với chiến lợi phẩm quý giá và vẻ mặt vẫn rất nghiêm túc.'],
  ],
  di: ['Hội trưởng ơi, cả nhóm sẵn sàng lên đường rồi ạ!', 'Em đã chuẩn bị hành trang cho cả nhóm đầy đủ rồi!', 'Hội trưởng cứ yên tâm, cả nhóm đi đường rất giỏi ạ!', 'Chúc cả nhóm tìm được nhiều kho báu nhé!', 'Em gửi thêm ít đồ ăn, phòng khi cả nhóm đói bụng!', 'Cả nhóm xuất phát thôi nào, chuyến này sẽ vui lắm!', 'Hội trưởng, em đã giao bản đồ cho cả nhóm rồi ạ!', 'Đường xa cẩn thận nhé, em chờ tin vui đấy!'],
  ve: ['Hội trưởng ơi, cả nhóm đã trở về an toàn rồi ạ!', 'Cả nhóm mang về một chiếc rương đầy chiến lợi phẩm!', 'Chuyến đi thành công rồi ạ, rương đang chờ mở đây!', 'Hội trưởng mau xem cả nhóm tìm được gì nhé!', 'Em đã nhận rương từ cả nhóm và đặt ở hội quán rồi!', 'Trông chiếc rương này có vẻ chứa nhiều đồ hay đấy ạ!', 'Cả nhóm hoàn thành chuyến đi xuất sắc lắm, hội trưởng!', 'Rương đã sẵn sàng, hội trưởng mở quà thôi ạ!'],
  len: ['Chúc mừng hội trưởng! {T} vừa lên cấp rồi ạ!', '{T} ngày càng giỏi, chuyến sau chắc còn tốt hơn!', 'Hội trưởng nhìn xem, {T} đã trưởng thành hơn rồi!', 'Em vui quá, {T} lại học được thêm nhiều điều!', 'Cấp mới, hành trình mới! Cố lên nhé {T}!', '{T} tiến bộ nhanh thật đấy, hội trưởng nhỉ!'],
};
