// Bảng tin làng (mota/dot-11.md mục 4, duyệt 24/12/2026). Lời của dân làng lấy từ game cũ.
export const BANG_TIN = { so: 3, cho: 600, doi: 3600, mat: 30, hunt: 100, str: 3, dv: 5, da: 5, phut: 3, vangIt: 500, heChuyen: 1.5, daChuyen: 150 };
export const LOAI_YC = ['mat', 'hunt', 'str'];   // gom vật liệu, diệt quái, hạ kẻ mạnh
// lời nhờ thường: [gom vật liệu, đánh quái]
export const DAN_LANG = [
  { ten: 'Bà Tư bán bánh', loi: ['Lò bánh của tôi sắp hết nguyên liệu rồi.', 'Lũ quái phá vườn rau sau nhà tôi mãi.'] },
  { ten: 'Ông Năm thợ mộc', loi: ['Tôi cần vật liệu để đóng chiếc xe kéo mới.', 'Đêm nào cũng nghe tiếng quái gần xưởng gỗ.'] },
  { ten: 'Cô Hạnh hái thuốc', loi: ['Tôi cần thêm vật liệu để chế thuốc cho cả làng.', 'Tôi không dám vào rừng hái thuốc nữa.'] },
  { ten: 'Bé Tí chăn dê', loi: ['Em muốn làm quà cho mẹ!', 'Đàn dê của em bị quái đuổi chạy tán loạn!'] },
  { ten: 'Lão Khang gác cổng', loi: ['Tường thành cần được gia cố.', 'Có kẻ mạnh đang rình rập ngoài cổng thành.'] },
  { ten: 'Chị Mai thợ may', loi: ['Tôi đang may áo choàng mùa đông cho trẻ nhỏ.', 'Hàng vải trên đường tới làng bị quái cướp.'] },
  { ten: 'Anh Lực đánh cá', loi: ['Lưới của tôi rách hết, cần vật liệu vá lại.', 'Quái làm tôi không dám ra bờ sông.'] },
];
// chuyện của từng người, cùng thứ tự: 3 bước rồi lời cảm ơn
export const CHUYEN = [
  { buoc: [
    ['mat', 'Mùa lễ hội sắp tới, tôi muốn nướng mẻ bánh lớn nhất từ trước tới giờ. Giúp tôi gom nguyên liệu nhé!'],
    ['hunt', 'Mùi bánh thơm quá nên lũ quái kéo tới quanh lò. Đuổi chúng đi giúp tôi!'],
    ['str', 'Một con quái to xác đã cướp nguyên mâm bánh lễ hội! Các anh hùng ơi, lấy lại công bằng cho tôi.'],
  ], camOn: 'Lễ hội năm nay ai cũng được ăn bánh. Đây là chút quà cảm ơn của tôi!' },
  { buoc: [
    ['mat', 'Tôi muốn đóng một chiếc xe kéo thật chắc để chở hàng cho cả làng.'],
    ['str', 'Xe vừa đóng xong thì bị một con quái mạnh đạp nát bánh. Dạy cho nó một bài học!'],
    ['hunt', 'Lần này tôi chở hàng sang chợ bên kia rừng. Dọn đường giúp tôi với.'],
  ], camOn: 'Chiếc xe chạy êm ru! Cả làng giờ có hàng đều đặn rồi.' },
  { buoc: [
    ['hunt', 'Tôi cần vào sâu trong rừng hái một loại lá hiếm. Dọn bớt quái trên đường nhé.'],
    ['mat', 'Lá hái được rồi, nhưng cần thêm vật liệu để sắc thành thuốc.'],
    ['str', 'Thuốc này để chữa cho Bé Tí, em bị quái cắn. Kẻ cầm đầu lũ quái đó vẫn lảng vảng ngoài kia!'],
  ], camOn: 'Bé Tí khỏe lại rồi! Cảm ơn các anh hùng nhiều lắm.' },
  { buoc: [
    ['hunt', 'Dê của em chạy mất vào rừng rồi! Anh chị dọn quái giúp để em đi tìm nhé.'],
    ['str', 'Em tìm thấy dê rồi, nhưng có một con quái to đang canh chỗ đó!'],
    ['mat', 'Em muốn làm cái chuồng mới thật chắc để dê không chạy mất nữa.'],
  ], camOn: 'Đàn dê của em đủ cả rồi! Em tặng anh chị cái này nè.' },
  { buoc: [
    ['str', 'Đêm qua có kẻ mạnh thử phá cổng thành. Hãy tìm và hạ nó.'],
    ['mat', 'Cổng bị sứt mẻ, ta cần vật liệu để gia cố lại.'],
    ['hunt', 'Ta muốn quanh tường thành sạch bóng quái trước mùa đông.'],
  ], camOn: 'Ba mươi năm gác cổng, chưa lúc nào ta thấy yên tâm như bây giờ.' },
  { buoc: [
    ['mat', 'Mùa đông năm nay lạnh lắm, tôi muốn may áo ấm cho lũ trẻ trong làng.'],
    ['hunt', 'Xe vải của tôi kẹt ngoài đường vì lũ quái. Mở đường giúp tôi!'],
    ['str', 'Hóa ra có một con quái đầu đàn chỉ huy lũ cướp vải. Phải hạ nó mới yên được.'],
  ], camOn: 'Lũ trẻ ai cũng có áo mới rồi. Đây là quà của tôi cho các anh hùng.' },
  { buoc: [
    ['mat', 'Lưới của tôi rách tơi tả, cần vật liệu để vá lại.'],
    ['hunt', 'Lũ quái cứ tụ ở bờ sông làm cá sợ hết. Đuổi chúng giúp tôi.'],
    ['str', 'Có một con quái lớn sống ở khúc sông sâu. Hạ được nó thì cả làng có cá ăn quanh năm!'],
  ], camOn: 'Mẻ cá hôm nay to nhất đời tôi! Cảm ơn các anh hùng.' },
];
