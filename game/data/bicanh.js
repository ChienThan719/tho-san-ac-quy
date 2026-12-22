// Bí cảnh và boss thế giới Cự Thú Nuốt Trăng. Số người dùng chốt 22/12/2026 (BI_CANH trong solieu-moi.js, mô tả ở mota/bi-canh.md).
// Máu giữ nguyên cả tuần, thứ Hai đổi trạng thái và hồi đầy. Đội tối đa 4 người, mỗi lượt 3 phút, xong thì từng người nghỉ 30 phút.
export const TG_BC = 6, CANH_BC = 'bi';
export const BI_CANH = {
  ten: 'Cự Thú Nuốt Trăng', hp: 5e8, atk: 9e6, def: 120,   // nhân hệ số thế giới lúc bắt đầu tuần (máu) và lúc vào đánh (công, thủ)
  doi: 4, danh: 180, gom: 240, nghi: 1800,          // người mỗi đội; giây: mỗi lượt, chờ cả đội tới, nghỉ sau lượt
  nhip: 6, bao: 1.5, tam: 130,                      // giây giữa hai cú đập, giây hiện vòng đỏ trước khi đập, bán kính vòng
  ruong: 10, haRuong: 5, haDa: 100,                 // số mốc rương (mỗi 10% máu), rương thêm và đá quý khi hạ gục
  qua: { nl: [3, 5], da: [5, 10], tthe: 1, nangcap: 1 },   // trong mỗi rương
  bai: { x: 1400, y: 300, rx: 300, ry: 125 },
};
// Bốn trạng thái, mỗi tuần một cái theo thứ tự. mau: máu ×; nhip: giây giữa hai cú đập; giam: đòn không chí mạng còn chừng này; doc: vũng độc { tg giây, he: phần sát thương cú đập mỗi giây }
const DOC = { tg: 3, he: .15 };
export const TRANG_THAI = [
  { ten: 'Trăng Máu', mauSac: '#d8453a', nl: 'huyettinh', nhip: 4.5, ta: 'Đập liên hồi, 4,5 giây một cú.' },
  { ten: 'Trăng Đá', mauSac: '#a9b4c2', nl: 'thachtinh', giam: .5, ta: 'Da hóa đá, đòn không chí mạng chỉ gây 50% sát thương.' },
  { ten: 'Trăng Độc', mauSac: '#6fc24a', nl: 'doctinh', doc: DOC, ta: 'Cú đập để lại vũng độc trong 3 giây, ai đứng trong đó mất máu dần.' },
  { ten: 'Nguyệt Thực', mauSac: '#7d5be0', nl: 'nguyettinh', mau: 1.5, nhip: 4.5, giam: .5, doc: DOC, ta: 'Mạnh nhất: máu gấp rưỡi, có đủ sức mạnh của Trăng Máu, Trăng Đá và Trăng Độc.' },
];
// Tuần đánh số từ thứ Hai, theo giờ trên máy người chơi. TUAN_DAU: tuần đầu tiên là Trăng Máu (21/12/2026).
export const TUAN_DAU = 2973;
