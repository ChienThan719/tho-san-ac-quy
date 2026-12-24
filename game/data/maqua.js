// Phần thưởng trong mã quà: [mã, tên]. Mã quà ghi theo số thứ tự nên CHỈ ĐƯỢC THÊM VÀO CUỐI, không xóa, không đổi chỗ.
// Không import file khác, vì trang tạo mã (giftcode.html) chạy riêng ngoài game.
const NHANH = ['Chiến Tướng', 'Kiếm Khí Sư', 'Cuồng Phong', 'Du Ca', 'Độc Xạ', 'Huyền Xạ', 'Triệu Linh Sư', 'Ma Hóa Sư', 'Mộng Yểm Sư', 'Hộ Vệ', 'Thần Phạt', 'Hành Hình', 'Phá Trận Thương', 'Vong Linh Thương', 'Long Kỵ'];
export const QUA = [
  ['vang', 'Vàng'], ['da', 'Đá quý'], ['tinhThe', 'Tinh thể cộng điểm'],
  ['cuong.0', 'Đá cường hóa'], ['sang.0', 'Đá Ánh Sáng'], ['tinh.0', 'Tinh chất boss'], ['nangcap.0', 'Đá Nâng Cấp'], ['bong.0', 'Đá Bóng Tối'], ['tthe.0', 'Tinh thể cường hóa'],
  ['dathan.0', 'Đá Thần I'], ['dathan.1', 'Đá Thần II'], ['dathan.2', 'Đá Thần III'], ['dathan.3', 'Đá Thần IV'], ['dathan.4', 'Đá Thần V'], ['hyvong.0', 'Đá Hy Vọng'], ['hukhong.0', 'Tinh chất hư không'],
  ['cuongthu.0', 'Tinh chất Cuồng Thú'], ['thietbi.0', 'Tinh chất Thiết Bì'], ['oanhon.0', 'Tinh chất Oán Hồn'], ['tukhi.0', 'Tinh chất Tử Khí'], ['mahoa.0', 'Tinh chất Ma Hỏa'], ['magiap.0', 'Tinh chất Ma Giáp'],
  ['huyettinh.0', 'Huyết Tinh Cự Thú'], ['thachtinh.0', 'Thạch Tinh Cự Thú'], ['doctinh.0', 'Độc Tinh Cự Thú'], ['nguyettinh.0', 'Nguyệt Tinh Cự Thú'], ['nhua.0', 'Nhựa Diệt Thế'],
  ['chia.0', 'Chìa khóa Ngục'], ['ngoctk.0', 'Ngọc Truyền Kỳ'], ['toanthu.0', 'Cổ Thư Toàn Năng'], ['biphap.0', 'Bí Pháp'],
  ...NHANH.map((t, i) => ['thuctinh.' + i, 'Đá Thức Tỉnh ' + t]), ...NHANH.map((t, i) => ['cothu.' + i, 'Cổ Thư ' + t]),
  ['trung.0', 'Trứng thú cưng'],
  ['thuoctc.0', 'Thuốc tính cách'], ['thuoctot.0', 'Thuốc tính cách cao cấp'], ['sachah.0', 'Sách triệu hồi Anh hùng'], ['sachht.0', 'Sách triệu hồi Huyền thoại'],
];
export const MA_QUA = { dau: 'QUA', chu: '0123456789ABCDEFGHJKMNPQRSTVWXYZ', ky: 'TSAQ·qua·v1·k7Wm3', goc: Date.UTC(2026, 0, 1), toiDa: 1e12, soMon: 12 };   // ky: để ký mã; goc: mốc tính hạn dùng
