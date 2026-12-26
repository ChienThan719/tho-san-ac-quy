// Sự kiện theo mùa (mota/dot-18.md, duyệt 27/12/2026). Cả ba mùa chung một luật, chỉ khác hình, tên và lời.
// quai: tiLe con quái mới ra là quái mùa, hp gấp mấy quái thường, chay giây chạy trốn sau khi trúng đòn, nghi giây đứng thở trước khi chạy tiếp, toc tốc chạy; ngay: số vật phẩm tối đa mỗi ngày từ quái;
// hop: số vật phẩm trong hộp quà mỗi ngày; doi: hết mùa mấy vật phẩm đổi 1 Đá Nâng Cấp; danhHieu: tự tay hạ mấy con thì có danh hiệu; nhac: còn mấy ngày thì Linh nhắc;
// lixi: từ mùng 1 tới mùng den, hộp quà Tết có thêm da đá quý, cả thị trấn đứng chúc Tết tg giây
export const LE = { quai: { tiLe: .01, hp: 3, chay: 1.2, nghi: 2.2, toc: 50 }, ngay: 40, hop: 10, doi: 5, danhHieu: 50, nhac: 2, lixi: { den: 3, da: 20, tg: 7 } };
// Mùng 1 Tết và rằm tháng 8, lấy từ TET, TTH trong solieu-cu.js
export const MUNG_1 = { 2026: '2026-02-17', 2027: '2027-02-06', 2028: '2028-01-26', 2029: '2029-02-13', 2030: '2030-02-03', 2031: '2031-01-23', 2032: '2032-02-11' };
export const RAM_8 = { 2026: '2026-09-25', 2027: '2027-09-15', 2028: '2028-10-03', 2029: '2029-09-22', 2030: '2030-09-12', 2031: '2031-10-01', 2032: '2032-09-19' };
// mo: mùa đã làm xong hình và phần riêng (Trung thu ở đợt 18c). Ngày: tu, den là [tháng, ngày], den có thể sang năm sau; hoặc quanh một ngày trong bảng (moc), từ truoc ngày trước tới sau ngày sau.
// vp: mã vật phẩm trong S.kho (thêm '.0'), thu: mã thú cưng, mau: màu tên quái mùa. Thứ tự khóa cũng là hàng trong art/quai-mua.webp và cột trong art/icon-mua.webp
export const MUA = {
  xmas: { mo: true, ten: 'Giáng sinh', tu: [12, 18], den: [1, 5], quai: 'Người Tuyết Lạc', vp: 'tuyetbac', mu: 'Mũ Noel', thu: 'pen', danhHieu: 'Bạn Của Người Tuyết', mau: '#9fdcff' },
  tet: { mo: true, ten: 'Tết', moc: MUNG_1, truoc: 7, sau: 10, quai: 'Lân Con Nghịch Ngợm', vp: 'lixi', mu: 'Khăn đỏ ngày Tết', thu: 'lxc', danhHieu: 'Người Gặt Lộc Xuân', mau: '#ff8a7a' },
  moon: { mo: false, ten: 'Trung thu', moc: RAM_8, truoc: 7, sau: 7, quai: 'Thỏ Đèn Lồng', vp: 'banhtt', mu: 'Mặt nạ Trung thu', thu: 'dth', danhHieu: 'Kẻ Rước Đèn', mau: '#ffc46b' },
};
export const DS_MUA = Object.keys(MUA);
// Quầy quà. id: mã vật phẩm trong kho, hoặc 'mu' (mũ của mùa), 'thu' (thú cưng của mùa, bậc Hiếm); sl: số món mỗi lần mua; max: số lần mua mỗi mùa, không ghi là không giới hạn
export const QUAY = [{ id: 'nangcap.0', sl: 1, gia: 5 }, { id: 'sang.0', sl: 3, gia: 10, max: 10 }, { id: 'chia.0', sl: 1, gia: 15, max: 5 }, { id: 'mu', sl: 1, gia: 20 }, { id: 'sachah.0', sl: 1, gia: 60, max: 1 }, { id: 'thu', sl: 1, gia: 80, max: 3 }];
export const BAC_THU_MUA = 1;   // bậc Hiếm

// Lời của Linh, người chơi soạn bằng ChatGPT: thietke/loi-mua.txt. dau: mùa bắt đầu, het: sắp hết mùa, hop: mời mở hộp quà
export const LOI_MUA = {
  xmas: {
    dau: ['Hội trưởng ơi, lễ Giáng sinh bắt đầu rồi ạ!', 'Cả thị trấn đã treo đèn và trang trí cây thông!', 'Em chuẩn bị quà lễ cho mọi người rồi ạ!', 'Không khí năm nay ấm áp quá, hội trưởng nhỉ!'],
    het: ['Hội trưởng ơi, lễ Giáng sinh sắp kết thúc rồi ạ!', 'Đèn trang trí sắp được cất đi rồi, tiếc quá!', 'Hội trưởng tranh thủ tận hưởng những ngày cuối nhé!'],
    hop: ['Hội trưởng ơi, hộp quà hôm nay đã sẵn sàng!', 'Em để dành một phần quà nhỏ cho hội trưởng đây!', 'Không biết hôm nay ông già tuyết gửi gì nhỉ?', 'Mỗi ngày một hộp, mở ra mới biết điều hay!', 'Hội trưởng mau nhận quà trước khi tuyết tan nhé!'],
  },
  tet: {
    dau: ['Hội trưởng ơi, Tết đã đến thị trấn rồi ạ!', 'Phố phường đỏ rực, hoa xuân nở khắp nơi!', 'Em đã chuẩn bị bánh trái và quà năm mới!', 'Chúc hội trưởng một năm mới thật nhiều may mắn!'],
    het: ['Hội trưởng ơi, những ngày Tết sắp qua rồi ạ!', 'Hoa xuân vẫn còn đẹp, nhưng lễ sắp kết thúc!', 'Mình tranh thủ vui chơi thêm chút nữa nhé ạ!'],
    hop: ['Hội trưởng ơi, hộp quà Tết hôm nay đến rồi!', 'Em chúc hội trưởng mở hộp là gặp may ạ!', 'Quà năm mới đã được gói thật cẩn thận!', 'Không biết hôm nay có lì xì lớn không nhỉ?', 'Hội trưởng mở quà lấy lộc đầu năm nhé!'],
  },
  moon: {
    dau: ['Hội trưởng ơi, hội trăng rằm bắt đầu rồi ạ!', 'Đèn lồng đã được treo khắp các con phố!', 'Em chuẩn bị bánh và trà cho mọi người rồi!', 'Tối nay trăng sáng, thị trấn sẽ vui lắm ạ!'],
    het: ['Hội trưởng ơi, mùa Trung thu sắp kết thúc rồi!', 'Đèn lồng sẽ sớm được thu lại, tiếc thật ạ!', 'Mình tận hưởng đêm trăng cuối cùng nhé!'],
    hop: ['Hội trưởng ơi, hộp quà Trung thu đã sẵn sàng!', 'Em gửi hội trưởng một chút quà dưới ánh trăng!', 'Hôm nay có bánh ngon hay vật phẩm quý đây?', 'Hộp quà đang đợi, hội trưởng mở thử nhé!', 'Nhận quà rồi cùng em ngắm trăng nào ạ!'],
  },
};
// Lời thợ săn, nhập chung vào LOI (data/thosan.js): dao_ đi dạo trong thị trấn, gap_ gặp quái mùa, mu_ được tặng mũ, chucTet chúc Tết từ mùng 1 tới mùng 3
export const LOI_THO_SAN = {
  dao_xmas: ['Tuyết phủ mái nhà, nhìn đâu cũng thấy đẹp!', 'Hôm nay đi săn hay đi ngắm đèn đây?', 'Mùi bánh nướng thơm quá, ta đói rồi!', 'Cây thông năm nay cao hơn cả tháp canh!', 'Có ai biết quầy rượu nóng ở đâu không?', 'Ta vừa mua bánh, giờ chỉ thiếu người ăn cùng!', 'Đêm nay chắc phải thức ngắm tuyết thôi!', 'Đường phố sáng thế này, quỷ cũng khó trốn!', 'Ta thích mùa này, chẳng cần mặc giáp vẫn ấm!', 'Ai treo tất lên cửa nhà ta thế?', 'Tuyết đẹp thật, nhưng dọn đường thì chẳng vui!', 'Ước gì ngày nào thị trấn cũng có lễ!'],
  gap_xmas: ['Này người tuyết, ngươi đang tìm nhà à?', 'Đứng lại nào! Ta chỉ muốn hỏi đường thôi!', 'Nó chạy mất rồi, nhanh hơn cả ta nữa!', 'Người tuyết gì mà nghịch như trẻ con thế!', 'Khoan đã, ngươi vừa lấy mất củ cà rốt à?', 'Ta không đánh đâu, đừng chạy nữa!', 'Nó lăn nhanh thật, suýt cán trúng chân ta!', 'Thôi được, chúc ngươi tìm được đường về!'],
  mu_xmas: ['Mũ này đẹp đấy, đội đi săn cũng hợp!', 'Ta trông giống ông già phát quà chưa?', 'Mũ hơi chật, chắc tại đầu ta to!', 'Đội mũ này rồi, ai cũng nhận ra ta!', 'Cảm ơn nhé, mùa đông này ta có đồ mới!'],
  dao_tet: ['Đầu năm mà được nghỉ thế này, thích thật!', 'Mùi bánh chưng thơm khắp cả con phố!', 'Ta vừa nhận lì xì, hôm nay không nhận việc!', 'Hoa đào năm nay nở đẹp hơn năm ngoái!', 'Ai treo câu đối ngược cửa nhà ta vậy?', 'Đỏ thế này, đi đâu cũng thấy có lộc!', 'Ta định mua ít bánh, sao túi tiền nhẹ thế?', 'Hôm nay không uống rượu, mai tính tiếp!', 'Chúc cả phố năm nay không gặp quỷ nhé!', 'Đánh quỷ cả năm, Tết phải nghỉ một hôm!', 'Pháo nổ vang quá, ta tưởng có quỷ tập kích!', 'Có ai muốn đi xin chữ cùng ta không?'],
  gap_tet: ['Này nhóc, đừng gặm dải lụa của ta!', 'Lân con gì mà chạy nhanh thế kia?', 'Ta chỉ định vuốt đầu, nó đã chạy mất!', 'Khoan đã! Đừng nhảy lên bàn ăn!', 'Nó vừa tha mất chiếc bánh của ta!', 'Đừng sợ, ta không định bắt ngươi đâu!', 'Lân con nghịch quá, chắc đang trốn người nuôi!', 'Thôi, chạy đi nhé! Đừng phá thêm nhà ai!'],
  mu_tet: ['Mũ mới đẹp thật, năm nay ta có lộc rồi!', 'Đội mũ này đi đâu cũng thấy không khí Tết!', 'Màu đỏ nổi bật quá, quỷ nhìn cũng phải né!', 'Ta sẽ giữ chiếc mũ này làm kỷ niệm!', 'Có mũ mới, năm nay nhất định gặp may!'],
  dao_moon: ['Trăng sáng thế này, đi tuần cũng thấy vui!', 'Bánh nướng ngon thật, ta ăn thêm một cái nhé!', 'Đèn lồng treo cao quá, ai leo lên vậy?', 'Đêm nay không săn quỷ, chỉ săn bánh thôi!', 'Ta thích ánh trăng hơn ánh đèn canh gác!', 'Trẻ con chạy khắp phố, vui như hội!', 'Có ai đổi bánh lấy một bình rượu không?', 'Ta vừa mua đèn lồng, hy vọng không cháy!', 'Trăng đẹp quá, kiếm cũng phải tạm nghỉ!', 'Đi dạo thế này mới thấy phố mình đẹp!', 'Bánh đầy túi rồi, giờ ta cần một tách trà!', 'Mong đêm nay trăng cứ sáng mãi thế này!'],
  gap_moon: ['Một con thỏ cầm đèn? Ta nhìn nhầm à?', 'Này thỏ nhỏ, đừng chạy nhanh thế!', 'Nó vừa nhảy qua đầu ta rồi!', 'Ta chỉ muốn xem chiếc đèn thôi mà!', 'Thỏ gì mà biết chọn đường trốn tài thế!', 'Đừng sợ, ta không lấy đèn của ngươi đâu!', 'Nó chạy vào ngõ rồi, đèn vẫn sáng kìa!', 'Thôi, chúc ngươi có một đêm trăng vui nhé!'],
  mu_moon: ['Mũ này hợp với đêm trăng thật đấy!', 'Đội lên trông ta có vẻ hiền hơn nhỉ?', 'Món quà này đẹp hơn ta tưởng nhiều!', 'Có mũ mới, tối nay phải đi ngắm trăng!', 'Cảm ơn nhé, ta sẽ đội nó thật lâu!'],
  chucTet: ['Chúc hội trưởng năm mới phát tài, phát lộc!', 'Năm mới chúc hội trưởng luôn khỏe mạnh!', 'Chúc hội trưởng năm nay đánh đâu thắng đó!', 'Tiền đầy túi, quỷ đầy kho, thế mới vui!', 'Chúc thị trấn mình ngày càng đông vui!', 'Mong năm nay hội trưởng ít phải đau đầu!', 'Chúc hội trưởng vạn sự như ý, cả năm may mắn!', 'Năm mới ta vẫn ở đây, cứ giao việc nhé!', 'Chúc hội trưởng ăn ngon, ngủ kỹ, săn quỷ khỏe!', 'Chúc hội trưởng và mọi người một năm bình an!'],
};
