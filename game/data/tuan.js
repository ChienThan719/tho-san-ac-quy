// Sự kiện cuối tuần (đợt 19b, mota/dot-19.md, duyệt 27/12/2026): thứ Bảy và Chủ nhật theo giờ của máy, mỗi tuần một loại, xoay vòng theo thứ tự khóa.
// tu: thứ Bảy đầu tiên có sự kiện. vang: phần cộng thêm vào % vàng của thợ săn khi hạ quái; bau: gấp mấy lần đồ rơi từ quái ở ba khu săn; hoc: giảm mấy phần vàng học 3 kỹ năng đầu; ren: cộng thẳng vào tỉ lệ cường hóa +1 tới +20
export const TUAN = { tu: '2027-01-02', vang: 1, bau: 2, hoc: .5, ren: .1 };
// o: ô trong art/icon-dot19.webp (3 × 2); so: số trên nút Sự kiện; ta: tác dụng, phu: nói rõ thêm
export const LOAI_TUAN = {
  vang: { ten: 'Tuần Vàng', o: 2, so: '+100%', ta: '+100% vàng khi hạ quái', phu: 'Vàng của thợ săn, cộng chung với các % vàng khác. Lúc bạn vắng mặt cũng được tính.' },
  bau: { ten: 'Tuần Săn Báu', o: 3, so: '×2', ta: 'Quái rơi đồ ×2', phu: 'Nguyên liệu, tinh chất, Cổ Thư và các loại đá từ quái ở ba khu săn. Không tính đá quý, Chìa khóa Ngục, vật phẩm mùa lễ, đồ của boss và Ngục Sâu. Lúc bạn vắng mặt cũng được tính.' },
  hoc: { ten: 'Tuần Học Giả', o: 4, so: '−50%', ta: 'Học kỹ năng chỉ tốn nửa vàng', phu: 'Ba kỹ năng đầu ở Học viện. Nghề 2, 3, 4 trả bằng Ấn Ký và Cổ Thư nên không giảm.' },
  ren: { ten: 'Tuần Rèn', o: 5, so: '+10%', ta: '+10% tỉ lệ cường hóa thành công', phu: 'Từ +1 tới +20, dùng thêm Đá Ánh Sáng vẫn được. Không tính cường hóa Thần.' },
};
export const DS_TUAN = Object.keys(LOAI_TUAN);

// Lời người chơi soạn bằng ChatGPT: thietke/loi-dot19.txt, nhóm 1–4 của Linh, 5–8 của thợ săn (nhập chung vào LOI trong data/thosan.js)
export const LOI_TUAN = {
  vang: ['Hội trưởng ơi, cuối tuần này săn quái nhận gấp đôi vàng nhé!', 'Cuối tuần vàng thưởng tăng gấp đôi, hội trưởng nhớ tận dụng ạ!', 'Em vừa nhận tin vui! Săn quái cuối tuần này lời gấp đôi vàng!'],
  bau: ['Hội trưởng ơi, cuối tuần này quái rơi đồ gấp đôi ạ!', 'Cuối tuần này nhớ đi săn nhé, chiến lợi phẩm tăng gấp đôi!', 'Em báo tin vui! Quái cuối tuần này hào phóng hơn hẳn ạ!'],
  hoc: ['Hội trưởng ơi, cuối tuần học kỹ năng chỉ tốn nửa tiền ạ!', 'Đây là dịp tốt để nâng kỹ năng, chi phí giảm một nửa!', 'Em vừa kiểm tra rồi, cuối tuần này học kỹ năng rẻ hơn ạ!'],
  ren: ['Hội trưởng ơi, cuối tuần này cường hóa dễ thành công hơn!', 'Cơ hội cường hóa thành công tăng rồi, hội trưởng thử nhé!', 'Cuối tuần này thợ rèn gặp may, đồ nâng cấp dễ thành công hơn ạ!'],
};
export const LOI_TUAN_THO_SAN = {
  tuan_vang: ['Vàng rơi nhiều thế này, ta săn đến sáng!', 'Túi tiền sắp nặng hơn cả thanh kiếm rồi!', 'Hôm nay quái nào cũng đáng yêu!', 'Ta ngửi thấy mùi vàng từ xa rồi!', 'Phen này tiền trọ khỏi lo!'],
  tuan_bau: ['Quái hôm nay hào phóng thật đấy!', 'Ba lô đầy nhanh hơn cả lúc chạy trốn!', 'Nhặt mãi không hết, sướng tay ghê!', 'Đồ rơi nhiều thế này, ta cần thêm túi!', 'Hôm nay quái biết điều hơn hẳn!'],
  tuan_hoc: ['Học rẻ thế này, ta học cả ngày!', 'Cuối cùng cũng đủ tiền học chiêu mới!', 'Ví tiền được nghỉ ngơi rồi!', 'Ta sắp thành cao thủ với giá bình dân!', 'Học thêm vài chiêu, khỏi sợ tốn kém!'],
  tuan_ren: ['Hôm nay búa đập đâu trúng đó!', 'Cuối cùng món đồ cũng chịu mạnh lên!', 'May mắn thế này, ta muốn nâng hết!', 'Đừng hỏi bí quyết, chắc tại ta đẹp trai!', 'Thợ rèn hôm nay uống đúng thuốc rồi!'],
};
