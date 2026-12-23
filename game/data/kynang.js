// Học viện và số của kỹ năng 1–3 (SK trong solieu-moi.js; tên và mô tả ở KY_NANG trong data/thosan.js).
// [a, b] là số ở cấp 1 và cấp tối đa, các cấp giữa tăng đều. cd: giây hồi, tính từ lúc hiệu ứng (tg) hết. Tỉ lệ viết dạng 0,18 = 18%.
export const SK = {
  war: [{ lv: 10, cd: [15, 10.9], tg: [10, 15], tocDanhX: [2.38, 4], stDonThuong: [.1, 1] }, { lv: 5, cd: [16, 11.7], tg: 7, tiLeChoang: [.18, .3], choang: 3 }, { lv: 10, hutMau: [.02, .06], nguongHP: .5, atkKhiThapMau: [.1, .3] }],
  arc: [{ lv: 10, cd: [6, 4.5], soPhat: [4, 13], atkMoiPhat: [1.43, 1.34] }, { lv: 5, cd: [16, 12.1], tg: 7, ne: [.2, .32] }, { lv: 10, tiLeMuiThem: [.1, .25], atkMuiThem: 1, tamDanh: [10, 30] }],
  mag: [{ lv: 10, cd: [6, 5.4], vung: true, soLan: [1, 5], atkMoiLan: [3, 2.4] }, { lv: 5, cd: [16, 14.4], tg: 7, giamTocDanhKeDanh: [.3, .5], tgGiam: 5 }, { lv: 10, stKyNang: [.1, .4], stThemQuaiBiCham: [.1, .2] }],
  kni: [{ lv: 10, cd: [8, 5.7], vung: true, atk: [4.3, 16] }, { lv: 5, cd: [16, 11.4], tg: 7, def: [.36, .6] }, { lv: 10, hp: [.1, .3], tiLeChan: [.1, .2], chanPhan: .5 }],
  ass: [{ lv: 10, cd: 6, vung: true, dps: [3, 12] }, { lv: 5, cd: [16, 10.8], tg: 7, crit: [.12, .2] }, { lv: 10, stChiMang: [.2, .6], tocDanhMoiLan: [.03, .06], tgTocDanh: 3, congDon: 3 }],
};
export const PHONG_THU = ['arc', 'mag', 'kni'];   // nghề có kỹ năng 2 là chiêu phòng thủ
export const MAU_CHIEU = { war: '#ff8a5c', arc: '#ffd45a', mag: '#9fd4ff', kni: '#ffe9a8', ass: '#f08ac8' };
// tg: giây đứng học; cấp tối đa = capGoc + moiCap × cấp Học viện; thuTu: thứ tự ưu tiên khi tự học, như game cũ;
// thu: dưới mức HP này mới dùng chiêu phòng thủ; giua: giây giữa hai chiêu của một người
export const HOC = { tg: 2, capGoc: 2, moiCap: 2, thuTu: [1, 0, 2], thu: .8, giua: .4 };
// Kỹ năng của 15 hướng nghề 2 (SK2 trong solieu-moi.js), đều 30 cấp; tên và mô tả ở NGHE2 trong data/thosan.js. Có cd là chiêu chủ động, không có là nội tại.
export const SK2 = {
  war: [{ donTayTrai: [.307, .8] }, { cd: [15, 11.7], motMucTieu: true, dps: [9.5, 24], boQuaNe: true, hoiHPTheoST: [.62, 1.2] }, { tiLe: [.155, .3], vung: true, dps: [.42, 1], boQuaDEF: true }],
  arc: [{ cd: [20, 15], dot: 5, vung: true, dpsMoiDot: [1.76, 3.5] }, { cd: [15, 10.9], dps: [10.55, 26.5], boQuaNe: true, choang: 2.5 }, { tiLe: .35, dps: [2, 5], stThemNhan: [.034, .15], tgNhanThem: 3, cho: 2 }],
  mag: [{ cd: [20, 15], dot: 3, vung: true, dpsMoiDot: [2.47, 4.5], giamTocDanh: .5, tgGiam: 3 }, { cd: [15, 10.9], dps: [9.5, 24], boQuaNe: true, hoaDa: [2.08, 4.4] }, { cd: [20, 15], vung: true, dps: [10.17, 18] }],
  kni: [{ cd: [20, 15], mienNhiem: [3.1, 6], hoiHPMoiGiay: [.062, .12] }, { atk: [.097, .3], anhSangThanDonThem: [.252, .6] }, { lanAtk: [.097, .3], stThemNhan: [.033, .12], tgNhanThem: 4 }],
  ass: [{ giamSTNhan: [.084, .2], chemVongCungDonThem: [.252, .6] }, { cd: [15, 10.9], dps: [10.5, 25], boQuaNe: true, choang: 2.5 }, { tiLe: .25, tgXoay: 2, nhip: .4, vung: true, dpsMoiNhip: [.22, .8], boQuaDEF: true, cho: 2 }],
};
// cap: cấp tối đa; doi: đá quý cho một Lệnh Hoàn Nghề; thu: dưới mức HP này mới dùng Thánh Ân; nhipDot: giây giữa hai đợt của chiêu nhiều đợt
export const N2 = { cap: 30, doi: 300, thu: .5, nhipDot: .4 };
// Kỹ năng của 15 nhánh nghề 3 (SK3 trong solieu-moi.js), đều 30 cấp; tên và mô tả ở NGHE3 trong data/thosan.js.
export const SK3 = {
  war: [{ cd: [20, 15], tg: 10, atkDongDoi: [.134, .25], khongCongDon: true }, { danhXa: true, tiLeBoQuaDEFvaNe: [.152, .5] }, { cd: [20, 15], tg: 3, nhip: .25, vung: true, dpsMoiNhip: [1.34, 2.5], boQuaDEF: true, giamSTNhan: .4 }],
  arc: [{ nhip: 5, hoiHPNoDuTamTrang: [.0165, .06], khongCongDon: true }, { cd: [20, 15], tg: 7, nhip: .5, vung: true, dpsMoiNhip: [.84, 2], boQuaNe: true, boQuaDEF: true, giamNeVaAtkQuai: [.105, .25], khongCongDon: true }, { atk: [.152, .5], tiLeBoQuaNeVaDEF: [.152, .5] }],
  mag: [{ tiLe: 1, stGoc: [.365, .8] }, { canChien: true, giapBangTgX: 2, giamAtkQuaiQuanh: [.134, .25] }, { cd: [20, 15], vung: true, atk: [3.15, 7.5], hoangLoan: [1.1, 4] }],
  kni: [{ cd: [20, 15], tg: 10, giamSTNhanDongDoi: [.134, .25], khongCongDon: true }, { nhip: 2, vung: true, dpsX: 2.5, tiLeBoQuaDEFvaNe: [.123, .5] }, { cd: [30, 22.5], tg: 10, giamSTNhan: .25, atk: [.42, 1], tiLeMoiGiay: [.205, .35], atkDonThem: 4, boQuaDEFvaNe: true }],
  ass: [{ cd: [15, 10.9], vung: true, dps: [9.4, 21], giamSTNhanMoiQuai: [.042, .1], toiDa: 3, tg: 10 }, { cd: [15, 10.9], dps: [9.7, 30], boQuaNe: true, hoangLoan: [1.1, 4] }, { cd: [20, 15], tg: 2, nhip: .4, vung: true, dpsMoiNhip: [2.07, 7], khongBiNgat: true }],
};
// cap: cấp tối đa; doi: đá quý cho một Lệnh Hoàn Nghề 3; da: Đá Thức Tỉnh để nhận nghề; lên cấp n tốn gia × (n − 1)² Cổ Thư; tam: bán kính "đồng đội ở gần"; xa: tầm đánh của Kiếm Khí Phi Không
// Từ thế giới tu: roi là số Cổ Thư mỗi con quái theo hạng, daHu là số Đá Thức Tỉnh mỗi lần hạ boss Hư Không
export const N3 = { cap: 30, doi: 300, da: 5, gia: 175, tam: 250, xa: 95, tu: 6, roi: { thuong: 3, xanh: 3, do: 3, tinhanh: 30, thulinh: 300 }, daHu: 1 };
// Ấn Ký: người cấp cap, thức tỉnh sao lần thì cứ exp EXP đổi 1. mo: để nhận nghề 2; lên cấp n tốn goc + moi × (n − 1)
export const AN_KY = { exp: 100, cap: 100, sao: 5, mo: 100000, goc: 5000, moi: 2000 };
export const giaKN = cap => 500 * (cap - 1) ** 2;   // vàng để lên cấp này, như game cũ
// Nghề 4 (SK4 trong solieu-moi.js), mỗi nghề gốc 2 hướng; chữ ở NGHE4, DONG4 trong data/thosan.js. k: kỹ năng dòng 1, b: 2 lựa chọn của dòng 7.
// tang: chiêu tăng sức, không cần ngắm; tat: lựa chọn này bỏ chiêu chủ động của dòng 1. atkMoiAn, cdmg…: 0,02 = 2%.
export const SK4 = {
  war: [{ k: { cd: [20, 15], dps: [35, 80] }, b: [{ vung: true, giam: [.7, .25] }, { tat: true, tiLe: [.16, .25], giam: .9 }] },
    { k: { cd: [30, 22.5], tg: 30, tang: true, cdmgDongDoi: [.13, .4] }, b: [{ cdmgThem: [.13, .4] }, { giamSTNhan: [.11, .2] }] }],
  arc: [{ k: { cd: [30, 22.5], tg: 10, tang: true, dps: [2.9, 6.5] }, b: [{ tgThem: [1, 10] }, { tat: true, stThem: [1.2, 3] }] },
    { k: { cd: [20, 15], tg: 7, nhip: 1, dps: [2.4, 6] }, b: [{ stThem: [.06, .15], nhip: .7 }, { stThem: [.07, .25], giamAtkQuai: [.06, .15] }] }],
  mag: [{ k: { tg: 30, toiDa: 5, stThem: [.14, .5] }, b: [{ tiLe: [.55, 1], cauThem: [1, 4], tieu: 2 }, { khongTieu: true, stMoiCau: [.03, .3] }] },
    { k: { tiLe: .25, dpsLua: [1.8, 4.5], dpsBang: [.83, 2] }, b: [{ stThem: [.46, 1] }, { tg: 7, nhip: 2, dps: [1.15, 2.5] }] }],
  kni: [{ k: { tiLe: [.16, .25], tg: 30, toiDa: 5, atkMoiAn: .02 }, b: [{ dps: [9.2, 20] }, { atkThem: .02, cdmg: [.13, .4] }] },
    { k: { cd: [30, 22.5], tg: [5, 7.5], tang: true, khien: [.06, .15] }, b: [{ atk: [.055, .1], tg: 10 }, { lop: [.06, .15], hoi: .02, tg: 10 }] }],
  ass: [{ k: { tiLe: .25, soNhat: 5, dps: [.35, .8] }, b: [{ stThem: [.16, .7] }, { cd: 10, soNhat: 5, dps: [2.4, 6] }] },
    { k: { cd: [20, 15], tg: 7, dps: [7, 25], cdmgNhan: [.06, .15] }, b: [{ atk: [.065, .2], giamSTNhan: [.055, .1], tg: 7 }, { nhip: 1, dps: [1.25, 3.5] }] }],
};
// Dòng 3 và 5 giống nhau ở mọi nghề. Trong code dòng đánh số từ 0: 2 là dòng 3, 4 là dòng 5.
export const CHUNG4 = { 2: [{ atk: [.23, .5] }, { hp: [.23, .5] }], 4: [{ cdmg: [.13, .4] }, { giamSTNhan: [.06, .15] }] };
// Dòng 2, 4, 6 theo nghề gốc, chung cho cả 2 hướng; chữ ở DONG4N trong data/thosan.js. Khóa là dòng đánh số từ 0: 1 chọn 1 trong 3, 3 theo hướng nghề 2, 5 theo nhánh nghề 3.
// st1, st2, st3: thêm sát thương của kỹ năng 1, kỹ năng nghề 2, kỹ năng nghề 3. giamKN2: nhận ít hơn sát thương khi kỹ năng 2 đang chạy. Các số còn lại ghi chú ở logic/chieu.js, nơi dùng.
export const NUT4 = {
  war: { 1: [{ stThuong: [.1, 1] }, { camKiem: [.05, .5] }, { giamKN2: [.11, .2] }],
    3: [{ vuDieu: [.06, .15], soDon: 5 }, { khienTu: [.115, .25], tgKhien: 5 }, { hepVung: .5, st2: [.05, .5] }],
    5: [{ tgLenh: [6, 15] }, { vetThuong: [.05, .15], tgVet: 1 }, { st3: [.14, .5] }] },
  arc: { 1: [{ st1: [.07, .25], gomPhat: 3 }, { taiPhat: [.15, .33] }, { giamKN2: [.01, .1] }],
    3: [{ cdmgVanTien: [.26, .8] }, { st2: [.13, .4] }, { st2: [.55, 1] }],
    5: [{ hoiCa: [.005, .05] }, { st3: [.075, .3], giamNeThem: .05 }, { atkXuyen: [.14, .5] }] },
  mag: { 1: [{ critLoi: [.055, .1], tgCrit: 12 }, { st1: [.037, .1], motMuc: true }, { khienBang: [.115, .25] }],
    3: [{ baoTuyet: [.24, .6], dotThem: 3 }, { st2: [.12, .3], hoaDaThem: 2 }, { cumSao: [1.1, 2], dotThem: 3 }],
    5: [{ stLinh: [.055, .1] }, { giamQuy: [.07, .25] }, { atkMong: [.07, .25], tgMong: 15 }] },
  kni: { 1: [{ st1: [.12, .3], anThem: 2 }, { loa: [.23, .5], tgLoa: 3 }, { rao: [.66, 1.2], nhipRao: 1 }],
    3: [{ giamAn: [.16, .25] }, { dietMa: [.11, .2], dietMa2: [.14, .5] }, { stAnhSang: [.14, .5], tgThem: 4 }],
    5: [{ giamSatDa: [.12, .3], khieu: 3 }, { stTayXuyen: [.55, 1] }, { stDoatHon: [.23, .5] }] },
  ass: { 1: [{ st1: [.065, .2] }, { giamXoay: [.01, .1], tgXoay: 3 }, { tgTapTrung: [1, 10] }],
    3: [{ atkMa: [.065, .2] }, { st2: [.065, .2], giamBong: [.11, .2], tgBong: 8 }, { nhipGiam: [.02, .2], choXoay: 3 }],
    5: [{ khienTam: [.037, .1], tgKhien: 5 }, { ketLieu: [.14, .5] }, { st3: [.14, .5] }] },
};
// cap: cấp tối đa mỗi nút; mo Ấn Ký và ngoc Ngọc Truyền Kỳ để nhận nghề; lên cấp n của một nút tốn gia × n Ấn Ký; doi: đá quý cho Lệnh Hoàn Nghề 4; doiNut: đá quý đổi nút trong dòng
// moDong: dòng trên phải đạt cấp này mới mở dòng kế; roi: số Ngọc từ Chúa Ngục (từ bậc tuBac), boss tuần, boss thế giới
export const N4 = { cap: 10, mo: 500000, ngoc: 10, gia: 10000, doi: 300, doiNut: 100, moDong: 5, roi: { chua: 1, tuBac: 6, bi: 3, dt: 5 } };
