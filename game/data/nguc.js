// Ngục Sâu (cảnh 'ng'). Số người dùng duyệt 23/12/2026 (NGUC trong solieu-moi.js, mô tả ở mota/dot-8.md); test/nguc.test.js kiểm tra.
export const NGUC = {
  tang: 50, moc: [1, 11, 21, 31, 41],         // số tầng mỗi bậc; tầng được bắt đầu khi đã qua tầng ngay trước
  doi: 4, soDoi: 3, gom: 240, nghi: 1.5,      // người mỗi đội, số đội hình lưu sẵn; giây chờ cả đội tới, giây nghỉ giữa hai tầng
  giay: 180, giayChua: 300,                   // thời gian mỗi tầng, tầng 50
  hoi: .3, sta: .1, chia: .3,                 // qua tầng hồi 30% HP; gục thì thể lực còn 10%; Thủ lĩnh rơi Chìa khóa Ngục 30%
  tuCong: 6, cong: .005,                      // từ bậc 6, mỗi tầng qua lần đầu cộng cho cả thị trấn 0,5% ATK và DEF
  tuSach: 5,                                  // Cổ Thư, Đá Thức Tỉnh rơi từ bậc 5
  bai: { x: 1400, y: 840, rx: 400, ry: 210 },
};
// Năm cảnh, mỗi cảnh 10 tầng. mau: màu phủ lên nền, dam: độ đậm
export const CANH_NG = [['Hầm Đá', '#b9b2a6', .25], ['Hang Rêu', '#7fae72', .75], ['Lò Dung Nham', '#e0744a', .75], ['Động Băng', '#86bdf0', .8], ['Vực Hư Không', '#9a72e0', .8]];
export const canhTang = t => CANH_NG[Math.min(4, Math.floor((t - 1) / 10))];
// Bậc 0 → 5: [máu, công] của quái thường tầng 1
export const QUAI_NG = [[900, 80], [9000, 560], [27000, 2900], [97000, 27000], [365000, 510000], [950000, 4.4e6]];
// Từ bậc 6: máu Chúa Ngục = 1% sát thương đội mạnh nhất có nghề 2 gây ra trong 5 phút, đo ở các bậc này; bậc ở giữa lấy theo đường thẳng. Đã chốt, không đo lại khi có đồ, nghề mới.
export const MAU_CHUA = [[6, 16.3e9], [7, 17.2e9], [8, 18.1e9], [9, 19.2e9], [10, 18.5e9], [15, 18.8e9], [20, 20.2e9], [30, 23.8e9], [50, 31.7e9]];
export const TANG_NG = { moi: .1, def: 65, thuong: .001, cong: 62e6, congBac: .25 };   // moi: mỗi tầng thêm chừng này so với tầng 1; thuong: máu quái thường tầng 1 so với Chúa Ngục (từ bậc 6); cong: công ở bậc 6, mỗi bậc sau thêm congBac
// hp, atk: so với quái thường cùng tầng (từ bậc 6 máu Cai Ngục là 1% → 9% Chúa Ngục). vang: hệ số vàng. nhip: giây giữa hai vòng đỏ, tam: bán kính vòng, he: sát thương vòng so với đòn thường
export const HANG_NG = {
  thuong: { hp: 1, atk: 1, vang: 1 }, tinhanh: { hp: 6, atk: 3, vang: 6, nhip: 6, tam: 80, he: 1.5 },
  cai: { ten: 'Cai Ngục', hp: 19, atk: 14, vang: 30, nhip: 5, tam: 95, he: 1.5 }, chua: { ten: 'Chúa Ngục', hp: 115, atk: 16, vang: 120, nhip: 4, tam: 110, he: 2 },
};
export const SO_NG = { dau: 6, cuoi: 10, cai: 4, tuTinhAnh: 15 };      // số quái thường ở tầng 1 và 49, số đi cùng Cai Ngục, tầng bắt đầu có Tinh anh
export const DOC_NG = { tu: 10, tg: 4, he: .03 };                      // từ tầng này quái thường gây độc: giây, phần HP mất mỗi giây
export const NE_NG = { quai: [.1, .3], nguoi: .6, bao: 1.5 };          // quái né ở tầng 1 → 50; thợ săn né kịp vòng đỏ; giây báo trước
export const DO_NG = { kni: 5, war: 2, xa: 3, nhan: .25, doi: .05 };   // sức kéo quái; xa: Cung thủ, Pháp sư khi không ai đỡ; Hiệp sĩ nhận ít hơn 75%; Nhà lãnh đạo, Gánh nặng ±5% cả đội
// Thưởng. vang, xp: của một quái thường trước khi nhân hệ số thế giới, chia đều cả đội. sach: nhân với bậc (tính tối đa bậc 10)
export const THUONG_NG = {
  vang: 60, xp: 245, bacSach: 10,
  cai: { do: { 'nangcap.0': 1, 'bong.0': 1 }, dai: .15, sach: 1200, thucTinh: .1, bp: 3, da: 10 },
  chua: { do: { 'nangcap.0': 3, 'bong.0': 5, 'hukhong.0': 1 }, dai: 1, sach: 12000, toanNang: 1200, thucTinh: 1, bp: 30, da: 100 },   // da: đá quý lần đầu qua
};
// Thử thách tuần: mỗi tuần một luật, mỗi ngày một lượt, dừng ở tầng 5
export const THU_THACH = { tang: 5, doi: 5, luat: [['Quái trâu', 'Quái có thêm 50% máu.'], ['Không hồi phục', 'Qua tầng không hồi HP.'], ['Quái cuồng nộ', 'Quái có thêm 50% công.'], ['Đội nhỏ', 'Đội tối đa 3 người.']] };
// 15 nhánh nghề 3, đánh số 0 → 14 theo thứ tự này: 'cothu.7' là Cổ Thư của nhánh số 7
export const NHANH3 = { war: ['Chiến Tướng', 'Kiếm Khí Sư', 'Cuồng Phong'], arc: ['Du Ca', 'Độc Xạ', 'Huyền Xạ'], mag: ['Triệu Linh Sư', 'Ma Hóa Sư', 'Mộng Yểm Sư'], kni: ['Hộ Vệ', 'Thần Phạt', 'Hành Hình'], ass: ['Phá Trận Thương', 'Vong Linh Thương', 'Long Kỵ'] };
export const DS_NHANH3 = Object.values(NHANH3).flat();
