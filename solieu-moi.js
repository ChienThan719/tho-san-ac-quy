// Số liệu MỚI đã chốt khi làm lại (ưu tiên hơn solieu-cu.js). Mô tả bằng lời ở GDD.md.
// Quy ước: [a,b] = giá trị ở cấp 1 → cấp tối đa, các cấp giữa tăng đều.
// Tỉ lệ ghi dạng số thập phân: 0.18 = 18%. Thời gian tính bằng giây.
// "DPS" = sát thương mỗi giây của thợ săn; "ATK" = công.

// Quái Biến dị (thay VRP, VRHP, VRD cũ)
const VR2={
 xanh:{p:1/200,hp:5, xp:1,nl:5,tinhChat:true },
 do:  {p:1/200,hp:15,xp:5,nl:1,tinhChat:false}};

// Kỹ năng 1–3 của 5 nghề gốc (thay SKD cũ).
// Né tránh và CRIT cộng từ kỹ năng được cộng SAU giới hạn (né 50%, CRIT 100%).
const SK={
 war:[
  {n:'Cuồng nộ',loai:'chủ động',lv:10,cd:[15,10.9],tg:[10,15],tocDanhX:[2.38,4],stDonThuong:[0.1,1]},
  {n:'Thét xông trận',loai:'chủ động',lv:5,cd:[16,11.7],tg:7,tiLeChoang:[0.18,0.30],choang:3}, // mỗi đòn tiếp theo trong 7 giây
  {n:'Khát Máu',loai:'bị động',lv:10,hutMau:[0.02,0.06],nguongHP:0.5,atkKhiThapMau:[0.1,0.3]}],
 arc:[
  {n:'Bắn liên thanh',loai:'chủ động',lv:10,cd:[6,4.5],soPhat:[4,13],atkMoiPhat:[1.43,1.34]},
  {n:'Tránh né',loai:'chủ động',lv:5,cd:[16,12.1],tg:7,ne:[0.20,0.32]},
  {n:'Thiện Xạ',loai:'bị động',lv:10,tiLeMuiThem:[0.10,0.25],atkMuiThem:1,tamDanh:[10,30]}],
 mag:[
  {n:'Lôi tiễn',loai:'chủ động',lv:10,cd:[6,5.4],vung:true,soLan:[1,5],atkMoiLan:[3,2.4]},
  {n:'Giáp băng',loai:'chủ động',lv:5,cd:[16,14.4],tg:7,giamTocDanhKeDanh:[0.30,0.50],tgGiam:5},
  {n:'Ma Lực',loai:'bị động',lv:10,stKyNang:[0.10,0.40],stThemQuaiBiCham:[0.10,0.20]}],
 kni:[
  {n:'Ánh sáng thần',loai:'chủ động',lv:10,cd:[8,5.7],vung:true,atk:[4.3,16]},
  {n:'Lá chắn',loai:'chủ động',lv:5,cd:[16,11.4],tg:7,def:[0.36,0.60]},
  {n:'Kiên Thủ',loai:'bị động',lv:10,hp:[0.10,0.30],tiLeChan:[0.10,0.20],chanPhan:0.5}],
 ass:[
  {n:'Chém vòng cung',loai:'chủ động',lv:10,cd:6,vung:true,dps:[3,12]},
  {n:'Tập trung',loai:'chủ động',lv:5,cd:[16,10.8],tg:7,crit:[0.12,0.20]},
  {n:'Sát Ý',loai:'bị động',lv:10,stChiMang:[0.20,0.60],tocDanhMoiLan:[0.03,0.06],tgTocDanh:3,congDon:3}]};

// Kỹ năng nghề 2: 15 hướng (thay mô tả J2 cũ). Phần trăm "đòn gốc" = sát thương của đòn kích hoạt nó.
const SK2={
 war:[
  {huong:'Song Kiếm Khách',n:'Song Thủ Kiếm',loai:'nội tại',donTayTrai:[0.307,0.80]},
  {huong:'Huyết Ma',n:'Vòng Tử Khí',loai:'chủ động',cd:[15,11.7],motMucTieu:true,dps:[9.5,24],boQuaNe:true,hoiHPTheoST:[0.62,1.20]},
  {huong:'Cuồng Chiến Sĩ',n:'Búa Nghiền Đất',loai:'nội tại',tiLe:[0.155,0.30],vung:true,dps:[0.42,1],boQuaDEF:true}],
 arc:[
  {huong:'Ưng Nhãn',n:'Vạn Tiễn',loai:'chủ động',cd:[20,15],dot:5,vung:true,dpsMoiDot:[1.76,3.5]},
  {huong:'Thần Xạ',n:'Xuyên Tâm Tiễn',loai:'chủ động',cd:[15,10.9],dps:[10.55,26.5],boQuaNe:true,choang:2.5},
  {huong:'Linh Cung Sư',n:'Gọi Chu Tước',loai:'nội tại',tiLe:0.35,dps:[2,5],stThemNhan:[0.034,0.15],tgNhanThem:3,cho:2}],
 mag:[
  {huong:'Đạo Trưởng',n:'Băng Phong Bão',loai:'chủ động',cd:[20,15],dot:3,vung:true,dpsMoiDot:[2.47,4.5],giamTocDanh:0.5,tgGiam:3},
  {huong:'Tà Thuật Sư',n:'Thạch Nguyền',loai:'chủ động',cd:[15,10.9],dps:[9.5,24],boQuaNe:true,hoaDa:[2.08,4.4]},
  {huong:'Viêm Đế',n:'Hỏa Vũ Thiên Thạch',loai:'chủ động',cd:[20,15],vung:true,dps:[10.17,18]}],
 kni:[
  {huong:'Thánh Kỵ Sĩ',n:'Thánh Ân',loai:'chủ động',cd:[20,15],mienNhiem:[3.1,6],hoiHPMoiGiay:[0.062,0.12]},
  {huong:'Ngân Giáp Vệ',n:'Ngân Nhận',loai:'nội tại',atk:[0.097,0.30],anhSangThanDonThem:[0.252,0.60]},
  {huong:'Hắc Hiệp Sĩ',n:'Hắc Nhận',loai:'nội tại',lanAtk:[0.097,0.30],stThemNhan:[0.033,0.12],tgNhanThem:4}],
 ass:[
  {huong:'Thiết Kỵ',n:'Chiến Mã Xung Phong',loai:'nội tại',giamSTNhan:[0.084,0.20],chemVongCungDonThem:[0.252,0.60]},
  {huong:'Ảnh Thương Khách',n:'Ảnh Tập',loai:'chủ động',cd:[15,10.9],dps:[10.5,25],boQuaNe:true,choang:2.5},
  {huong:'Thương Thánh',n:'Toàn Phong Thương',loai:'nội tại',tiLe:0.25,tgXoay:2,nhip:0.4,vung:true,dpsMoiNhip:[0.22,0.80],boQuaDEF:true,cho:2}]};

// Kỹ năng nghề 3: 15 nhánh (thay mô tả J3 cũ). "gần" = đồng đội ở gần; khongCongDon = nhiều người cùng dùng không cộng dồn.
const SK3={
 war:[
  {nhanh:'Chiến Tướng',n:'Hiệu Lệnh Xung Trận',loai:'chủ động',cd:[20,15],tg:10,atkDongDoi:[0.134,0.25],khongCongDon:true},
  {nhanh:'Kiếm Khí Sư',n:'Kiếm Khí Phi Không',loai:'nội tại',danhXa:true,tiLeBoQuaDEFvaNe:[0.152,0.50]},
  {nhanh:'Cuồng Phong',n:'Lốc Xoáy Thép',loai:'chủ động',cd:[20,15],tg:3,nhip:0.25,vung:true,dpsMoiNhip:[1.34,2.5],boQuaDEF:true,giamSTNhan:0.4}],
 arc:[
  {nhanh:'Du Ca',n:'Khúc Ca An Bình',loai:'nội tại',nhip:5,hoiHPNoDuTamTrang:[0.0165,0.06],khongCongDon:true},
  {nhanh:'Độc Xạ',n:'Bình Độc Khói Mù',loai:'chủ động',cd:[20,15],tg:7,nhip:0.5,vung:true,dpsMoiNhip:[0.84,2],boQuaNe:true,boQuaDEF:true,giamNeVaAtkQuai:[0.105,0.25],khongCongDon:true},
  {nhanh:'Huyền Xạ',n:'Huyền Tiễn',loai:'nội tại',atk:[0.152,0.50],tiLeBoQuaNeVaDEF:[0.152,0.50]}],
 mag:[
  {nhanh:'Triệu Linh Sư',n:'Linh Thú Song Hành',loai:'nội tại',lapLai:['Lôi tiễn','kỹ năng nghề 2'],tiLe:1,stGoc:[0.365,0.80]},
  {nhanh:'Ma Hóa Sư',n:'Hóa Thân Dạ Quỷ',loai:'nội tại',canChien:true,giapBangTgX:2,giamAtkQuaiQuanh:[0.134,0.25]},
  {nhanh:'Mộng Yểm Sư',n:'Mộng Yểm Kinh Hồn',loai:'chủ động',cd:[20,15],vung:true,atk:[3.15,7.5],hoangLoan:[1.1,4]}],
 kni:[
  {nhanh:'Hộ Vệ',n:'Kết Giới Hộ Thân',loai:'chủ động',cd:[20,15],tg:10,giamSTNhanDongDoi:[0.134,0.25],khongCongDon:true},
  {nhanh:'Thần Phạt',n:'Thiên Thủ Phán Xét',loai:'nội tại',nhip:2,vung:true,dpsX:2.5,tiLeBoQuaDEFvaNe:[0.123,0.50]},
  {nhanh:'Hành Hình',n:'Phán Quyết Bóng Tối',loai:'chủ động',cd:[30,22.5],tg:10,giamSTNhan:0.25,atk:[0.42,1],tiLeMoiGiay:[0.205,0.35],atkDonThem:4,boQuaDEFvaNe:true}],
 ass:[
  {nhanh:'Phá Trận Thương',n:'Xuyên Tâm Thương',loai:'chủ động',cd:[15,10.9],vung:true,dps:[9.4,21],giamSTNhanMoiQuai:[0.042,0.10],toiDa:3,tg:10},
  {nhanh:'Vong Linh Thương',n:'Ám Hồn Thương',loai:'chủ động',cd:[15,10.9],dps:[9.7,30],boQuaNe:true,hoangLoan:[1.1,4]},
  {nhanh:'Long Kỵ',n:'Long Viêm',loai:'chủ động',cd:[20,15],tg:2,nhip:0.4,vung:true,dpsMoiNhip:[2.07,7],khongBiNgat:true}]};
