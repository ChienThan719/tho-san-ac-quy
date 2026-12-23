// Bí cảnh và boss tuần Cự Thú Nuốt Trăng. Số người dùng chốt 22/12/2026 (BI_CANH trong solieu-moi.js, mô tả ở mota/bi-canh.md).
// Máu giữ nguyên cả tuần, thứ Hai đổi trạng thái và hồi đầy. Đội tối đa 4 người, mỗi lượt 3 phút, xong thì từng người nghỉ 30 phút.
export const TG_BC = 6, TG_DT = 10, CANH_BC = ['dt', 'bi'], CANH_RIENG = [...CANH_BC, 'ng'];   // hai bí cảnh, mỗi cái một bản đồ riêng: boss thế giới (dt, được lập đội trước) và boss tuần (bi). CANH_RIENG thêm Ngục Sâu (ng, logic/nguc.js)
export const BI_CANH = {
  ten: 'Cự Thú Nuốt Trăng', def: 120,               // thủ × hệ số thế giới lúc vào đánh
  hp: [120e9, 600e9, 3e12, 15e12, 75e12],           // máu thật ở thế giới 6 → 10 lúc bắt đầu tuần; từ 11 lấy số cuối rồi tăng theo hệ số máu (mauTuan). Người dùng chốt 24/12/2026
  atk: [13e9, 53e9, 62e9, 240e9, 258e9],            // công thật, cũng theo thế giới 6 → 10 rồi tăng theo hệ số công (congBoss). Người dùng chốt 24/12/2026
  doi: 4, danh: 180, gom: 240, nghi: 1800,          // người mỗi đội; giây: mỗi lượt, chờ cả đội tới, nghỉ sau lượt
  nhip: 6, bao: 1.5, tam: 130,                      // giây giữa hai cú đập, giây hiện vòng đỏ trước khi đập, bán kính vòng
  ruong: 10, haRuong: 5, haDa: 100,                 // số mốc rương (mỗi 10% máu), rương thêm và đá quý khi hạ gục
  qua: { nl: [3, 5], da: [5, 10], tthe: 1, nangcap: 1 },   // trong mỗi rương
  bai: { x: 1400, y: 300, rx: 300, ry: 125 },
};
// Boss thế giới (người dùng duyệt 22/12/2026, mota/boss-the-gioi.md; DIET_THE trong solieu-moi.js). Máu không hồi theo tuần; hạ xong chờ 'hoi' giây thì sống lại.
export const DIET_THE = {
  ten: 'Cổ Thụ Diệt Thế', hp: 2.5e12, atk: 2.7e9, def: 120,   // × hệ số thế giới (công 258 tỉ ở thế giới 10); người dùng chốt máu và công 24/12/2026
  doi: 10, danh: 300, gom: 120, nghi: 1800, hoi: 86400,
  nhip: 6, bao: 1.5, tam: 130, vong: 3,             // vong: số vòng đỏ mỗi lần rễ trồi lên, dưới chân từng ấy người
  ruong: 10, haRuong: 0, haDa: 100, haNL: 2,        // haNL: Nhựa Diệt Thế chắc chắn có khi hạ gục
  qua: { nl: [1, 1], tiLe: .3, da: [5, 10], tthe: 1, nangcap: 1 },   // tiLe: tỉ lệ mỗi rương có Nhựa
  bai: { x: 1400, y: 800, rx: 420, ry: 200 },
};
export const TT_DT = { ten: 'Rễ Trồi', mauSac: '#e0603a', nl: 'nhua', ta: 'Cứ 6 giây, rễ trồi lên dưới chân 3 người cùng lúc.' };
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
