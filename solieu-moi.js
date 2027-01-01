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

// Học viện (người dùng duyệt 23/12/2026, mô tả ở mota/dot-7.md). gia: vàng riêng để lên cấp n là 500 × (n − 1)², cấp 1 có sẵn; cấp tối đa của kỹ năng 1–3 = 2 + 2 × cấp Học viện.
// Thời gian hồi tính từ lúc hiệu ứng hết. Boss không bị choáng, hóa đá; giảm tốc đánh vẫn có tác dụng. thu: chiêu phòng thủ dùng khi HP dưới 80%.
const HOC_VIEN={gia:500,tg:2,capGoc:2,moiCap:2,thu:0.8,capNghe2:30,capNghe3:30,hoanNghe:300,thuThanhAn:0.5,
 anKy:{exp:100,cap:100,sao:5,mo:100000,goc:5000,moi:2000}}; // Ấn Ký: người cấp 100, thức tỉnh 5 lần thì cứ 100 EXP đổi 1; lên cấp n của nghề 2 tốn 5.000 + 2.000 × (n − 1). hoanNghe: đá quý cho Lệnh Hoàn Nghề, trả lại đủ Ấn Ký (chốt 23/12/2026)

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

// Nghề 4 (cây kỹ năng, cách nâng chưa chốt). Nguồn thietke/nghe4.xlsx. Mỗi dòng chọn 1 nút; dòng 4 theo nghề 2, dòng 6 theo nghề 3.
// "so" = các khoảng [cấp 1, cấp 10] trích từ câu tác dụng, theo thứ tự xuất hiện.
// Luật nghề 4 (đề xuất trong mota/dot-9.md, làm ở Đợt 9a). mo: Ấn Ký và Ngọc Truyền Kỳ để nhận nghề; lên cấp n của một nút tốn gia × n Ấn Ký; hoan, doiNut: đá quý; moDong: dòng trên phải đạt cấp này
const NGHE4_LUAT={cap:10,mo:500000,ngoc:10,gia:10000,doi:300,doiNut:100,moDong:5,roi:{chua:1,tuBac:6,bi:3,dt:5}};
const SK4={
 "chung": {
  "dong3": [
   {
    "ten": "ATK tăng 23~50%",
    "tacDung": "ATK tăng 23 → 50%",
    "so": [
     [
      23,
      50
     ]
    ],
    "lv": 10
   },
   {
    "ten": "HP tăng 23~50%",
    "tacDung": "HP tăng 23 → 50%",
    "so": [
     [
      23,
      50
     ]
    ],
    "lv": 10
   }
  ],
  "dong5": [
   {
    "ten": "Sát thương chí mạng + 13-40%",
    "tacDung": "Sát thương chí mạng + 13 → 40%",
    "so": [
     [
      13,
      40
     ]
    ],
    "lv": 10
   },
   {
    "ten": "Giảm sát thương",
    "tacDung": "Sát thương phải nhận giảm 6 → 15%",
    "so": [
     [
      6,
      15
     ]
    ],
    "lv": 10
   }
  ]
 },
 "war": {
  "huong": [
   {
    "huong": "Kiếm Thánh",
    "kyNang": {
     "ten": "Thiên Kiếm Giáng",
     "meta": "10 cấp, hồi 20 → 15 giây",
     "lv": 10,
     "tacDung": "triệu hồi kiếm tấn công đơn với sát thương 3500 → 8000 DPS",
     "so": [
      [
       3500,
       8000
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Vạn Kiếm Quy Tông",
      "lv": 10,
      "tacDung": "ATK kỹ năng Thiên Kiếm Giáng giảm 70 → 25%. Thay đổi thành kỹ năng tấn công diện rộng, tấn công nhiều mục tiêu trong phạm vi.",
      "so": [
       [
        70,
        25
       ]
      ]
     },
     {
      "ten": "Kiếm Ảnh Tùy Thân",
      "lv": 10,
      "tacDung": "ATK kỹ năng Thiên Kiếm Giáng giảm 90%. Khi tấn công thường, với 16 → 25% xác suất thay đổi thành kỹ năng được phát động",
      "so": [
       [
        16,
        25
       ]
      ]
     }
    ]
   },
   {
    "huong": "Thống Soái",
    "kyNang": {
     "ten": "Hiệu Triệu Ba Quân",
     "meta": "hồi 30 → 22,5 giây 10 cấp",
     "lv": 10,
     "tacDung": "sát thương chí mạng của đồng đội xung quanh tăng 13 → 40% trong vòng 30 giây",
     "so": [
      [
       13,
       40
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Tư Lệnh Dũng Cảm",
      "lv": 10,
      "tacDung": "Hiệu Triệu Ba Quân áp dụng dũng cảm cho đồng minh xung quanh trong vòng 30 giây. Dũng cảm làm tăng 13 → 40% sát thương chí mạng đồng đội.",
      "so": [
       [
        13,
        40
       ]
      ]
     },
     {
      "ten": "Tư Lệnh Kiên Cường",
      "lv": 10,
      "tacDung": "Khi nhận hiệu ứng Hiệu Triệu Ba Quân, thêm hiệu ứng miễn nhiễm CC và hiệu ứng giảm 11 → 20% sát thương phải nhận",
      "so": [
       [
        11,
        20
       ]
      ]
     }
    ]
   }
  ],
  "dong2": [
   {
    "ten": "Kiếm thuật thành thạo",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Khi thi triển Cuồng nộ, lượng tăng sát thương tấn công thường tăng thêm 10 → 100%",
    "so": [
     [
      10,
      100
     ]
    ]
   },
   {
    "ten": "Cấm Kiếm",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Khi thi triển Cuồng nộ, không tăng sát thương tấn công thường nhưng ATK mỗi giây tăng 5 → 50%, cộng dồn tới hết Cuồng nộ",
    "so": [
     [
      5,
      50
     ]
    ]
   },
   {
    "ten": "Thiết Giáp Thân",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Trong thời gian duy trì Thét Xông Trận, sát thương phải nhận của người thi triển giảm 11 → 20%",
    "so": [
     [
      11,
      20
     ]
    ]
   }
  ],
  "dong4": [
   {
    "ten": "Vũ Điệu Kiếm",
    "dieuKien": "Song Kiếm Khách",
    "lv": 10,
    "tacDung": "Khi học Vũ Khí Đôi, có 6 → 15% xác suất kích hoạt Vũ Điệu Kiếm khi tấn công thường. Khi thi triển Vũ Điệu Kiếm thêm 5 lần sát thương tấn công thường.",
    "so": [
     [
      6,
      15
     ]
    ]
   },
   {
    "ten": "Giáp Tử Thần",
    "dieuKien": "Huyết Ma",
    "lv": 10,
    "tacDung": "Khi Vòng tử khí đánh trúng đích, tạo ra một lá chắn bằng 11,5 → 25% HP tối đa của người thi triển trong vòng 5 giây.",
    "so": [
     [
      11.5,
      25
     ]
    ]
   },
   {
    "ten": "Cú Đánh Tập Trung",
    "dieuKien": "Cuồng Chiến Sĩ",
    "lv": 10,
    "tacDung": "Phạm vi tấn công của Búa Nghiền Đất giảm 50%, sát thương kỹ năng +5 → 50%",
    "so": [
     [
      5,
      50
     ]
    ]
   }
  ],
  "dong6": [
   {
    "ten": "Tiếng Thét Vô Tận",
    "dieuKien": "Chiến Tướng",
    "lv": 10,
    "tacDung": "thời gian duy trì Hiệu Lệnh Xung Trận tăng 6 → 15 giây",
    "so": [
     [
      6,
      15
     ]
    ]
   },
   {
    "ten": "Vết Thương Hở",
    "dieuKien": "Kiếm Khí Sư",
    "lv": 10,
    "tacDung": "Khi đòn tấn công bỏ qua phòng thủ và né tránh của Kiếm Khí Sư trúng đích, áp dụng debuff Vết thương hở trong 1 giây. Debuff Vết thương hở làm tăng sát thương phải chịu thêm 5 → 15%",
    "so": [
     [
      5,
      15
     ]
    ]
   },
   {
    "ten": "Cơn Lốc Nặng Nề",
    "dieuKien": "Cuồng Phong",
    "lv": 10,
    "tacDung": "ATK kĩ năng Lốc Xoáy Thép tăng 14 → 50%",
    "so": [
     [
      14,
      50
     ]
    ]
   }
  ]
 },
 "arc": {
  "huong": [
   {
    "huong": "Phục Thù Giả",
    "kyNang": {
     "ten": "Tiễn Phục Thù",
     "meta": "hồi 30 → 22,5 giây 10 cấp",
     "lv": 10,
     "tacDung": "Trong vòng 10 giây khi tấn công thường, có 100% cơ hội để thi triển Tiễn Phục Thù. Tiễn Phục Thù gây một cú đánh đơn với sát thương bằng 290 → 650% DPS của bản thân",
     "so": [
      [
       290,
       650
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Báo Thù Kiên Trì",
      "lv": 10,
      "tacDung": "Thời gian duy trì Tiễn Phục Thù tăng 1 → 10 giây",
      "so": [
       [
        1,
        10
       ]
      ]
     },
     {
      "ten": "Tĩnh Tâm Tiễn",
      "lv": 10,
      "tacDung": "Không thể sử dụng kỹ năng Tiễn Phục Thù nhưng khi thi triển Liên thanh, tạo Tiễn Phục Thù với sát thương kỹ năng +120 → 300%",
      "so": [
       [
        120,
        300
       ]
      ]
     }
    ]
   },
   {
    "huong": "Tinh Xạ Thủ",
    "kyNang": {
     "ten": "Mưa Sao Băng",
     "meta": "hồi 20 → 15 giây, 10 cấp",
     "lv": 10,
     "tacDung": "Trong vòng 7 giây, tấn công diện rộng mỗi 1 giây với sát thương bằng 240 → 600% DPS của bản thân.",
     "so": [
      [
       240,
       600
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Sao Băng Tấn Công",
      "lv": 10,
      "tacDung": "sát thương kỹ năng Mưa Sao Băng +6 → 15%. Chu kỳ tấn công giảm xuống 0,7 giây.",
      "so": [
       [
        6,
        15
       ]
      ]
     },
     {
      "ten": "Sao Suy Nhược",
      "lv": 10,
      "tacDung": "sát thương kỹ năng Mưa Sao Băng +7 → 25%. ATK của kẻ địch trong phạm vi giảm 6 → 15%.",
      "so": [
       [
        7,
        25
       ],
       [
        6,
        15
       ]
      ]
     }
    ]
   }
  ],
  "dong2": [
   {
    "ten": "Ba Mũi Tên",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "sát thương kỹ năng Liên thanh +7 → 25%. Tổng lượng sát thương kỹ năng Liên thanh được chia đều cho 3 phát.",
    "so": [
     [
      7,
      25
     ]
    ]
   },
   {
    "ten": "Nạp Đạn Nhanh",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Khi thi triển Liên thanh, có 15 → 33% tỉ lệ tái thi triển.",
    "so": [
     [
      15,
      33
     ]
    ]
   },
   {
    "ten": "Thân Ảnh Hư Không",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Trong thời gian duy trì Tránh né, sát thương phải nhận giảm 1 → 10%",
    "so": [
     [
      1,
      10
     ]
    ]
   }
  ],
  "dong4": [
   {
    "ten": "Mưa Chết Chóc",
    "dieuKien": "Ưng Nhãn",
    "lv": 10,
    "tacDung": "sát thương chí mạng của kỹ năng Vạn Tiễn tăng 26 → 80%",
    "so": [
     [
      26,
      80
     ]
    ]
   },
   {
    "ten": "Cú Bắn Chính Xác",
    "dieuKien": "Thần Xạ",
    "lv": 10,
    "tacDung": "sát thương kỹ năng Xuyên Tâm Tiễn +13 → 40%",
    "so": [
     [
      13,
      40
     ]
    ]
   },
   {
    "ten": "Chu Tước Trưởng Thành",
    "dieuKien": "Linh Cung Sư",
    "lv": 10,
    "tacDung": "sát thương kỹ năng Gọi Chu Tước +55 → 100%",
    "so": [
     [
      55,
      100
     ]
    ]
   }
  ],
  "dong6": [
   {
    "ten": "Thánh Ca Bảo Vệ",
    "dieuKien": "Du Ca",
    "lv": 10,
    "tacDung": "Lượng hồi HP của Khúc Ca An Bình tăng 0,5 → 5%",
    "so": [
     [
      0.5,
      5
     ]
    ]
   },
   {
    "ten": "Độc Thần Kinh",
    "dieuKien": "Độc Xạ",
    "lv": 10,
    "tacDung": "sát thương kỹ năng Bình Độc Khói Mù +7,5 → 30%. Lượng giảm né tránh tăng 5%",
    "so": [
     [
      7.5,
      30
     ]
    ]
   },
   {
    "ten": "Hư Không Tiễn",
    "dieuKien": "Huyền Xạ",
    "lv": 10,
    "tacDung": "Khi kích hoạt đòn tấn công bỏ qua phòng thủ và né tránh của Huyền Tiễn, ATK của phát bắn đó tăng 14 → 50%",
    "so": [
     [
      14,
      50
     ]
    ]
   }
  ]
 },
 "mag": {
  "huong": [
   {
    "huong": "Ma Lực Tông Sư",
    "kyNang": {
     "ten": "Tụ Linh Cầu",
     "meta": "10 cấp",
     "lv": 10,
     "tacDung": "Khi một thợ săn thi triển skill, nhận được 1 quả cầu mana. Quả cầu mana duy trì trong 30 giây, và có thể sở hữu tối đa 5 Quả cầu. Khi thi triển kỹ năng, sử dụng 1 quả cầu mana để tăng ATK kỹ năng lên 14 → 50%",
     "so": [
      [
       14,
       50
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Quá Tải Ma Lực",
      "lv": 10,
      "tacDung": "Khi thi triển Lôi Tiễn, có 55 → 100% tỉ lệ nhận thêm 1 → 4 Quả cầu Mana. Khi thi triển Kỹ năng tiêu thụ Quả cầu mana, tiêu thụ tối đa 2 Quả cầu mana, và có thể tăng ATK kỹ năng",
      "so": [
       [
        55,
        100
       ],
       [
        1,
        4
       ]
      ]
     },
     {
      "ten": "Lôi Cầu Hấp Thu",
      "lv": 10,
      "tacDung": "Hiệu ứng tiêu thụ Quả cầu Mana biến mất, nhưng tăng 3 → 30% ATK kỹ năng Lôi tiễn với mỗi 1 Quả cầu Mana đang có.",
      "so": [
       [3, 30]
      ]
     }
    ]
   },
   {
    "huong": "Nguyên Tố Sư",
    "kyNang": {
     "ten": "Băng Hỏa Song Hành",
     "meta": "10 cấp",
     "lv": 10,
     "tacDung": "Khi tấn công thường, có 25% cơ hội để thi triển Băng Hỏa Song Hành để hoặc gây một cú đánh lửa đơn với sát thương bằng 180 → 450% DPS, hoặc đòn tấn công diện rộng băng với sát thương bằng 83 → 200% của DPS",
     "so": [
      [
       180,
       450
      ],
      [
       83,
       200
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Ma Phép Lực",
      "lv": 10,
      "tacDung": "sát thương kỹ năng Băng Hỏa Song Hành +46 → 100%",
      "so": [
       [
        46,
        100
       ]
      ]
     },
     {
      "ten": "Hợp Nhất Lực",
      "lv": 10,
      "tacDung": "Khi thi triển Băng Hỏa Song Hành, áp dụng buff Ngọn lửa băng cho bản thân trong vòng 7 giây. Ngọn lửa băng sẽ gây sát thương diện rộng cho kẻ thù xung quanh với sát thương bằng 115 → 250% DPS mỗi 2 giây.",
      "so": [
       [
        115,
        250
       ]
      ]
     }
    ]
   }
  ],
  "dong2": [
   {
    "ten": "Sét Đánh Chí Mạng",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Khi thi triển Lôi tiễn, thêm cho bản thân buff xác suất CRIT tăng 5,5 → 10% trong vòng 12 giây",
    "so": [
     [
      5.5,
      10
     ]
    ]
   },
   {
    "ten": "Cột Thu Lôi",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Thi triển Lôi tiễn tập trung vào mục tiêu đang bị tấn công. sát thương kỹ năng +3,7 → 10%",
    "so": [
     [
      3.7,
      10
     ]
    ]
   },
   {
    "ten": "Khiên Băng",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Khi thi triển Giáp Băng, tạo lớp bảo vệ bằng 11,5 → 25% HP tối đa của kẻ thi triển. Lớp bảo vệ này duy trì trong thời gian duy trì Giáp Băng",
    "so": [
     [
      11.5,
      25
     ]
    ]
   }
  ],
  "dong4": [
   {
    "ten": "Bão Tuyết Dữ Dội",
    "dieuKien": "Đạo Trưởng",
    "lv": 10,
    "tacDung": "Khi thi triển Băng Phong Bão, với tỉ lệ 24 → 60% tấn công diện rộng thêm 3 lần",
    "so": [
     [
      24,
      60
     ]
    ]
   },
   {
    "ten": "Lời Nguyền Cao Cấp",
    "dieuKien": "Tà Thuật Sư",
    "lv": 10,
    "tacDung": "sát thương kỹ năng Thạch Nguyền +12 → 30%. Thời gian duy trì hóa đá tăng 2 giây",
    "so": [
     [
      12,
      30
     ]
    ]
   },
   {
    "ten": "Cụm Sao Chổi",
    "dieuKien": "Viêm Đế",
    "lv": 10,
    "tacDung": "Khi thi triển Hỏa Vũ Thiên Thạch, thêm 3 lần tấn công diện rộng với sát thương 110 → 200% của DPS.",
    "so": [
     [
      110,
      200
     ]
    ]
   }
  ],
  "dong6": [
   {
    "ten": "Linh Thú Thức Tỉnh",
    "dieuKien": "Triệu Linh Sư",
    "lv": 10,
    "tacDung": "ATK kỹ năng tái thi triển của Linh Thú Song Hành tăng 5,5 → 10%",
    "so": [
     [
      5.5,
      10
     ]
    ]
   },
   {
    "ten": "Bảo Vệ Bóng Tối",
    "dieuKien": "Ma Hóa Sư",
    "lv": 10,
    "tacDung": "Khi học Hóa Thân Dạ Quỷ, sát thương phải nhận bình thường giảm 7 → 25%",
    "so": [
     [
      7,
      25
     ]
    ]
   },
   {
    "ten": "Bậc Thầy Khủng Bố",
    "dieuKien": "Mộng Yểm Sư",
    "lv": 10,
    "tacDung": "Khi thi triển Mộng Yểm Kinh Hồn, ATK của người thi triển tăng 7 → 25% trong vòng 15 giây",
    "so": [
     [
      7,
      25
     ]
    ]
   }
  ]
 },
 "kni": {
  "huong": [
   {
    "huong": "Thẩm Phán",
    "kyNang": {
     "ten": "Ấn Trừng Phạt",
     "meta": "10 cấp",
     "lv": 10,
     "tacDung": "Khi tấn công thường, có 16 → 25% xác suất nhận Ấn Trừng Phạt. Ấn duy trì trong vòng 30 giây, và với mỗi Ấn Trừng Phạt ATK của bản thân tăng 2%. Có thể sở hữu tối đa 5 Ấn Trừng Phạt",
     "so": [
      [
       16,
       25
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Thánh Quang Bộc Phá",
      "lv": 10,
      "tacDung": "Khi đạt được 5 Ấn Trừng Phạt, kích hoạt Thánh Quang Bộc Phá, tấn công diện rộng kẻ thù xung quanh với sát thương bằng 920 → 2000% DPS. Tiêu hao 5 Ấn Trừng Phạt khi kích hoạt Thánh Quang Bộc Phá",
      "so": [
       [
        920,
        2000
       ]
      ]
     },
     {
      "ten": "Trừng Phạt Dâng Trào",
      "lv": 10,
      "tacDung": "Mỗi Ấn Trừng Phạt tăng thêm 2% ATK. Trong khi duy trì 5 Ấn Trừng Phạt, sát thương chí mạng tăng 13 → 40%",
      "so": [
       [
        13,
        40
       ]
      ]
     }
    ]
   },
   {
    "huong": "Thánh Tế Sư",
    "kyNang": {
     "ten": "Thánh Quang Hộ Thể",
     "meta": "hồi 30-22,5s, 10 cấp",
     "lv": 10,
     "tacDung": "Thêm cho đồng đội xung quanh lớp màn bảo vệ tương đương 6 → 15% HP tối đa của đồng đội. Lớp màn bảo vệ này kéo dài trong 5 → 7,5 giây",
     "so": [
      [
       6,
       15
      ],
      [
       5,
       7.5
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Ánh Sáng Lửa Thánh",
      "lv": 10,
      "tacDung": "Khi thi triển Thánh Quang Hộ Thể, thêm Ánh sáng Thanh tẩy cho đồng đội xung quanh. Ánh sáng Thanh tẩy làm ATK của đồng đội tăng 5,5 → 10% trong vòng 10 giây.",
      "so": [
       [
        5.5,
        10
       ]
      ]
     },
     {
      "ten": "Ánh Sáng của Sự Sống",
      "lv": 10,
      "tacDung": "Khi thi triển Thánh Quang Hộ Thể, đồng đội xung quanh có thêm một lớp bảo vệ bằng 6 → 15% HP tối đa (HP cuối cùng sau khi tính toán) và mỗi giây hồi 2% HP tối đa của mình, trong vòng 10 giây.",
      "so": [
       [
        6,
        15
       ]
      ]
     }
    ]
   }
  ],
  "dong2": [
   {
    "ten": "Ánh Sáng Trừng Phạt",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "sát thương kỹ năng Ánh Sáng Thần +12 → 30%. Trường hợp học kỹ năng Ấn Trừng Phạt, khi thi triển Ánh Sáng Thần sẽ tạo ra Ấn Trừng Phạt x2",
    "so": [
     [
      12,
      30
     ]
    ]
   },
   {
    "ten": "Ánh Sáng Chói Lóa",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Khi thi triển Ánh Sáng Thần, áp dụng hiệu ứng làm lóa mắt kẻ địch, trong vòng 3 giây tỉ lệ trúng đòn tấn công thường giảm 23 → 50%",
    "so": [
     [
      23,
      50
     ]
    ]
   },
   {
    "ten": "Rào Cản Thánh",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Trong khi duy trì Lá Chắn, tấn công kẻ thù xung quanh với sát thương bằng 66 → 120% của DPS mỗi 1 giây.",
    "so": [
     [
      66,
      120
     ]
    ]
   }
  ],
  "dong4": [
   {
    "ten": "Thoát khỏi nguy cơ",
    "dieuKien": "Thánh Kỵ Sĩ",
    "lv": 10,
    "tacDung": "Trong khi duy trì Thánh Ân, sát thương phải nhận của người thi triển giảm 16 → 25%",
    "so": [
     [
      16,
      25
     ]
    ]
   },
   {
    "ten": "Diệt Ma",
    "dieuKien": "Ngân Giáp Vệ",
    "lv": 10,
    "tacDung": "Khi học Ngân Nhận, sát thương gây cho quái tăng 11 → 20%, sát thương lên Ác quỷ và Xác sống tăng 14 → 50%",
    "so": [
     [
      11,
      20
     ],
     [
      14,
      50
     ]
    ]
   },
   {
    "ten": "Ngọn Lửa Đen",
    "dieuKien": "Hắc Hiệp Sĩ",
    "lv": 10,
    "tacDung": "Khi học Hắc Nhận, sát thương kỹ năng Ánh Sáng Thần +14 → 50%. Thời gian duy trì hiệu ứng tăng sát thương phải nhận tăng 4 giây.",
    "so": [
     [
      14,
      50
     ]
    ]
   }
  ],
  "dong6": [
   {
    "ten": "Tư thế sắt đá",
    "dieuKien": "Hộ Vệ",
    "lv": 10,
    "tacDung": "Khi thi triển Kết Giới Hộ Thân, thêm Tư thế sắt đá cho người thi triển. Tư thế sắt đá làm giảm 12 → 30% sát thương phải nhận, và khiêu khích kẻ thù xung quanh mỗi 3 giây. Tư thế sắt đá duy trì trong thời gian duy trì Kết Giới Hộ Thân của người thi triển.",
    "so": [
     [
      12,
      30
     ]
    ]
   },
   {
    "ten": "Nắm Đấm Cuồng Nộ",
    "dieuKien": "Thần Phạt",
    "lv": 10,
    "tacDung": "Trong số hiệu ứng kỹ năng của Thiên Thủ Phán Xét, sát thương kỹ năng tấn công bỏ qua Phòng thủ và né tránh +55 → 100%",
    "so": [
     [
      55,
      100
     ]
    ]
   },
   {
    "ten": "Kẻ Đoạt Hồn",
    "dieuKien": "Hành Hình",
    "lv": 10,
    "tacDung": "Trong số hiệu ứng Phán Quyết Bóng Tối, sát thương kỹ năng tấn công bỏ qua né tránh và phòng thủ +23 → 50%",
    "so": [
     [
      23,
      50
     ]
    ]
   }
  ]
 },
 "ass": {
  "huong": [
   {
    "huong": "Chúa tể",
    "kyNang": {
     "ten": "Ảnh Tốc Liên Trảm",
     "meta": "10 cấp",
     "lv": 10,
     "tacDung": "Khi tấn công thường, có 25% tỉ lệ thi triển 5 đòn tấn công diện rộng với sát thương bằng 35 → 80% DPS. Ảnh Tốc Liên Trảm bỏ qua DEF của kẻ địch",
     "so": [
      [
       35,
       80
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Cuồng Kích",
      "lv": 10,
      "tacDung": "sát thương kỹ năng Ảnh Tốc Liên Trảm +16 → 70%",
      "so": [
       [
        16,
        70
       ]
      ]
     },
     {
      "ten": "Hắc Kích",
      "lv": 10,
      "tacDung": "Ảnh Tốc Liên Trảm từ nội tại thành kỹ năng Hắc Kích. Bỏ qua DEF của kẻ địch, tấn công diện rộng 5 lần với sát thương bằng 240 → 600% DPS. [không thể thi triển trong 10 giây sau khi thi triển",
      "so": [
       [
        240,
        600
       ]
      ]
     }
    ]
   },
   {
    "huong": "Tử Thần Sứ",
    "kyNang": {
     "ten": "Huyết Chú Thương",
     "meta": "hồi 20 → 15 giây, 10 cấp",
     "lv": 10,
     "tacDung": "Thi triển đòn tấn công diện rộng với sát thương bằng 700 → 2500% DPS. Tạo ra một vùng đất nguyền rủa trong 7 giây, gây hiệu ứng trạng thái làm tăng 6 → 15% sát thương CRIT phải nhận cho kẻ địch trong phạm vi",
     "so": [
      [
       700,
       2500
      ],
      [
       6,
       15
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Hấp Chú",
      "lv": 10,
      "tacDung": "Khi thi triển Huyết Chú Thương, ATK của người thi triển tăng 6,5 → 20% trong vòng 7 giây, sát thương phải nhận giảm 5,5 → 10%",
      "so": [
       [
        6.5,
        20
       ],
       [
        5.5,
        10
       ]
      ]
     },
     {
      "ten": "Tử Địa",
      "lv": 10,
      "tacDung": "Trong thời gian duy trì của Huyết Chú Thương, cứ mỗi 1 giây sẽ tấn công diện rộng với sát thương bằng 125 → 350% DPS",
      "so": [
       [
        125,
        350
       ]
      ]
     }
    ]
   }
  ],
  "dong2": [
   {
    "ten": "Trảm Lực",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "sát thương kỹ năng Chém Vòng Cung +6,5 → 20%",
    "so": [
     [
      6.5,
      20
     ]
    ]
   },
   {
    "ten": "Lực Xoáy",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Khi thi triển Chém Vòng Cung, sát thương nhận vào của người thi triển giảm 1 → 10% trong 3 giây",
    "so": [
     [
      1,
      10
     ]
    ]
   },
   {
    "ten": "Duy Trì Tập Trung",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Thời gian duy trì Tập Trung tăng 1 → 10 giây",
    "so": [
     [
      1,
      10
     ]
    ]
   }
  ],
  "dong4": [
   {
    "ten": "Thiết Kỵ Xung Phong",
    "dieuKien": "Thiết Kỵ",
    "lv": 10,
    "tacDung": "Khi áp dụng Chiến Mã Xung Phong, ATK tăng 6,5 → 20%",
    "so": [
     [
      6.5,
      20
     ]
    ]
   },
   {
    "ten": "Giáp Bóng Đêm",
    "dieuKien": "Ảnh Thương Khách",
    "lv": 10,
    "tacDung": "sát thương kỹ năng Ảnh Tập +6,5 → 20%, và khi thi triển Ảnh Tập sát thương phải nhận của người thi triển giảm 11 → 20% trong 8 giây",
    "so": [
     [
      6.5,
      20
     ],
     [
      11,
      20
     ]
    ]
   },
   {
    "ten": "Toàn Phong Tốc Xoáy",
    "dieuKien": "Thương Thánh",
    "lv": 10,
    "tacDung": "Chu kỳ tấn công Toàn Phong Thương giảm 0,02 → 0,2 giây, nhưng đổi lại thời gian không thể thi triển được đổi thành 3 giây",
    "so": [
     [
      0.02,
      0.2
     ]
    ]
   }
  ],
  "dong6": [
   {
    "ten": "Khiên Hắc Ám",
    "dieuKien": "Phá Trận Thương",
    "lv": 10,
    "tacDung": "Tạo màn chắn bằng 3,7 → 10% HP tối đa của người thi triển cho mỗi kẻ địch nằm trong phạm vi kỹ năng Xuyên Tâm Thương. (Cộng dồn tối đa 3) Màn chắn duy trì trong 5 giây.",
    "so": [
     [
      3.7,
      10
     ]
    ]
   },
   {
    "ten": "Kết Liễu",
    "dieuKien": "Vong Linh Thương",
    "lv": 10,
    "tacDung": "Ám Hồn Thương áp dụng lượng sát thương gấp 2 lần cho kẻ địch có HP bằng hoặc dưới 14 → 50%",
    "so": [
     [
      14,
      50
     ]
    ]
   },
   {
    "ten": "Ngọn Lửa Tối Đa",
    "dieuKien": "Long Kỵ",
    "lv": 10,
    "tacDung": "sát thương kỹ năng Long Viêm +14 → 50%",
    "so": [
     [
      14,
      50
     ]
    ]
   }
  ]
 }
};

// Nhóm quái (thay tên quái cũ trong ZONES). Boss và quái sự kiện: ngoài nhóm (nhom:null).
const NHOM={thu:'Thú nhân',xac:'Xác sống',quy:'Ác quỷ'};
const ZNHOM=[ // theo thứ tự khu: Rừng Sương, Đầm Lầy, Núi Lửa
 {nhom:'thu',quai:['Sói Nhân','Trư Nhân']},
 {nhom:'xac',quai:['Thây Ma Đầm Lầy','Bóng Ma']},
 {nhom:'quy',quai:['Quỷ Lửa','Quỷ Dung Nham']}];

// Dòng phụ mới: +% sát thương lên 1 nhóm quái. Mọi ô trang bị, từ bậc 1.
// Khoảng roll = bac5 × hệ số theo bậc (0,5 + 0,1 × bậc, tối đa 1).
const SUBNHOM={nhom:['thu','xac','quy'],tuBac:1,oTrangBi:'mọi ô',bac5:[0.30,0.45],heSo:{1:0.6,2:0.7,3:0.8,4:0.9,5:1,6:1}};

// Trang bị chia theo loại (thay MAIN cũ). chinh: chỉ số chính bậc 0, mỗi bậc sau ×3 (bậc 0 → 5), rồi nhân hệ số ô hoặc hệ số nghề và hệ số chất lượng (QL cũ).
// gia, congThuc: giá và nguyên liệu bậc 0 riêng của loại đó (thường 1, thường 2, hiếm); không ghi thì theo giá cũ.
// phu: dòng phụ cố định, giống nhau ở mọi bậc, % trên tổng chỉ số. Giáp có tất cả 6 loại, vũ khí 2 loại mỗi khu; khu sau người dùng ghi bảng.
const TBLOAI={moiBac:3,
 rung:{mau:'xanh lá',
  giap:{chiSo:'def',heSoO:{arm:1,helm:1,pant:0.75,glv:0.75},cong:{chinh:87,phu:{atk:[0.01,0.05]}},thu:{chinh:105,phu:{def:[0.01,0.05]}}},
  trangSuc:{chiSo:'hp',heSoO:{nek:1,ring:1,belt:1},cong:{chinh:800,phu:{atk:[0.01,0.05]}},thu:{chinh:800,phu:{def:[0.01,0.05]}}},
  vuKhi:{chiSo:'atk',heSoNghe:{war:1,kni:1.1,mag:1,arc:1.1,ass:0.8},nhanh:{chinh:276,phu:{aspd:[0.01,0.05]}},cong:{chinh:192,phu:{atk:[0.01,0.05]},gia:600,congThuc:[8,8,2]}}},
 // Đầm Lầy (người dùng chốt 22/12/2026): mỗi món 2 dòng cố định; bac = số chính bậc 0 → 4 đúng như người dùng ghi, bậc 5 = bậc 4 × 3. Hệ số ô, hệ số nghề, chất lượng như Rừng Sương.
 // stThem: mỗi đòn đánh gây thêm % sát thương của đòn đó. stNhom: sát thương lên 1 trong 3 nhóm quái (NHOM), quay ngẫu nhiên lúc rèn.
 dam:{mau:'tím',
  giap:{chiSo:'def',heSoO:{arm:1,helm:1,pant:0.75,glv:0.75},cong:{bac:[174,519,1557,4671,14013],phu:{atk:[0.03,0.08],aspd:[0.03,0.08]}},thu:{bac:[192,576,1728,5184,15552],phu:{def:[0.03,0.08],hp:[0.03,0.08]}}},
  trangSuc:{chiSo:'hp',bac:[1600,4800,14400,43200,129600]}, // dòng phụ: người dùng chưa ghi, đề xuất như giáp
  vuKhi:{chiSo:'atk',cong:{bac:[552,1656,4968,14904,44712],phu:{atk:[0.03,0.08],stThem:[0.05,0.15]}},thu:{bac:[480,1440,4320,12960,38880],phu:{aspd:[0.03,0.08],stNhom:[0.10,0.30]}}}},
 // Núi Lửa (người dùng chốt 22/12/2026): giáp 3 dòng cố định, hai loại cùng DEF. hutMau: hồi HP theo % sát thương gây ra. giamST: tỉ lệ để một đòn trúng mình bị giảm 25% sát thương.
 // Trang sức: dòng như giáp, riêng hutMau và giamST còn một nửa. Vũ khí có dòng thứ 3 riêng từng nghề (dong3).
 // x3: tỉ lệ đòn gây sát thương ×3. luonCrit: mọi sát thương đều chí mạng, ST CRIT tối đa 180%. laChan: tỉ lệ tạo lá chắn bằng 5% HP. anhSangThem: Ánh sáng thần đánh thêm 1 đòn 50% sát thương. kep: mọi đòn đánh thường là đòn kép, đòn thứ hai 100% sát thương, kỹ năng không tính.
 // nguyen: tỉ lệ nguyền rủa, quái nhận thêm 5% sát thương. loiTien: thêm lượt phóng và sát thương Lôi tiễn. cuongNo: tỉ lệ vào cuồng nộ, tốc đánh +10%. duyNhat: dòng (Duy nhất).
 nui:{mau:'vàng',giamSTPhan:0.25,
  giap:{chiSo:'def',heSoO:{arm:1,helm:1,pant:0.75,glv:0.75},bac:[288,864,2592,7776,23328],cong:{phu:{atk:[0.05,0.12],crit:[0.03,0.07],hutMau:[0.08,0.20]}},thu:{phu:{def:[0.05,0.12],hp:[0.05,0.12],giamST:[0.08,0.20]}}},
  trangSuc:{chiSo:'hp',bac:[2400,7200,21600,64800,194400],cong:{phu:{atk:[0.05,0.12],crit:[0.03,0.07],hutMau:[0.04,0.10]}},thu:{phu:{def:[0.05,0.12],hp:[0.05,0.12],giamST:[0.04,0.10]}}},
  vuKhi:{chiSo:'atk',cong:{bac:[612,1836,5508,16524,49572],phu:{crit:[0.03,0.07],aspd:[0.05,0.12]}},thu:{bac:[468,1404,4212,12636,37908],phu:{aspd:[0.05,0.12],atk:[0.05,0.12]}},tinhChatBoss:1, // mỗi vũ khí cần thêm 1 Tinh chất, rơi từ boss riêng của Núi Lửa, số liệu ở BOSS_NUI
   dong3:{
    war:{cong:{duyNhat:true,x3:[0.03,0.08]},thu:{duyNhat:true,luonCrit:true,tranSTCrit:1.8}},
    kni:{cong:{duyNhat:true,laChan:{tiLe:[0.10,0.20],hp:0.05}},thu:{duyNhat:true,anhSangThem:0.5}},
    arc:{cong:{atk:[0.15,0.30]},thu:{duyNhat:true,kep:true}},
    mag:{cong:{duyNhat:true,nguyen:{tiLe:[0.10,0.20],nhanThem:0.05}},thu:{duyNhat:true,loiTien:{luot:[1,2],st:[0.05,0.15]}}},
    ass:{cong:{duyNhat:true,x3:[0.03,0.08]},thu:{duyNhat:true,cuongNo:{tiLe:[0.07,0.14],aspd:0.10}}}}}}};

// Công trình dịch vụ bán theo bậc 0–5 (ứng với thế giới W0–W5). Công trình phải đạt cấp n mới bán bậc n (ban đầu cấp 0).
// Mảng 6 phần tử = bậc 0 → 5.
const DVGIA=[90,270,810,2430,7290,21870]; // vàng, chung cho mọi món
const DV={
 food:  {cong:'Quán ăn',  hoi:'sat', luong:[140,448,1433,4587,14680,46976], tg:10, nguyenLieu:'đồ rơi của quái cùng bậc'},
 tavern:{cong:'Quán rượu',hoi:'mood',luong:[140,448,1433,4587,14680,46976], tg:10, nguyenLieu:'đồ rơi của quái cùng bậc'},
 inn:   {cong:'Nhà trọ',  hoi:'sta', luong:[140,448,1433,4587,14680,46976], tg:10, nguyenLieu:'đồ rơi của quái cùng bậc'},
 temple:{cong:'Điện thờ', hoi:'hp',  luong:[9216,23040,57600,144000,360000,9000000], tg:10}, // bậc 5 = 9.000.000 là cố ý (người dùng xác nhận)
 altar: {cong:'Thánh đàn',hoiSinhHP:[0.20,0.22,0.24,0.26,0.28,0.30], tgHoiSinh:[30,27,24,21,18,15]}};
// Tiệm thuốc: mỗi loại tối đa 5 chai trong túi mỗi thợ săn. cd = thời gian chờ dùng lại (giây).
const THUOC={
 mau:    {n:'Thuốc hồi máu', hp:[4000,12000,32000,77800,163300,294000], cd:20},
 tocDo:  {n:'Thuốc tốc độ',  tocDanhVaChayX:[1.1,1.15,1.2,1.25,1.3,1.35], tg:15, cd:60},
 sucManh:{n:'Thuốc sức mạnh',atk:[0.10,0.15,0.20,0.25,0.30,0.35], tg:15, cd:60},
 phongNgu:{n:'Thuốc phòng ngự',def:[0.10,0.15,0.20,0.25,0.30,0.35], tg:15, cd:60},
 mayMan: {n:'Thuốc may mắn', nguyenLieuX:2, tg:[60,90,120,150,180,210], cd:300},
 toiDaMoiLoai:5};

// Tiệm thuốc (người dùng duyệt 24/12/2026): pha như nấu món (20 nguyên liệu thường cùng bậc ra 10 chai, bậc 0 bán vô hạn).
// Nâng cấp thuốc: mỗi cấp thêm 20% lượng hồi gốc của Thuốc hồi máu, giá lên cấp n là gia × tang^(n − 1) vàng.
const NANG_THUOC={max:100,moi:0.2,gia:10000,tang:1.08};

// Tòa thị chính + 4 công trình mở bằng nó. Mỗi công trình 3 cấp (c1–c3), mỗi cấp mở 1 chỉ số.
// Giá trị ở lv n = lv1 + moiLv × (n − 1). Tỉ lệ dạng thập phân (0.0515 = 5,15%).
// Tòa thị chính: cấp 0 → 7, gộp Hội quán. Công trình khác không vượt cấp Tòa thị chính.
// Giá nâng Tòa thị chính: cấp 1–5 vàng + nguyên liệu cùng bậc; cấp 6 + nguyên liệu hiếm; cấp 7 + 10 Tinh chất boss (người dùng chốt 22/12/2026).
const TTC={maxCap:7,gopHoiQuan:true,gioiHanCongTrinhKhac:true,moCongTrinh:{1:'bank',2:'library',3:'spring',4:'stele'},
 giaNang:{ // Claude đề xuất (người dùng giao quyền chọn)
  vang:[2000,10000,50000,250000,1250000,6250000,31250000], // cấp 1 → 7
  nguyenLieu:[{loai:'thường',bac:1,sl:100},{loai:'thường',bac:2,sl:100},{loai:'thường',bac:3,sl:100},{loai:'thường',bac:4,sl:100},{loai:'thường',bac:5,sl:100},{loai:'hiếm',bac:5,sl:50},{loai:'boss',bac:0,sl:10}]},
 moChiSo:{c1:'khi mở công trình',c2:6,c3:7}}; // c2/c3 của 4 công trình mở khi Tòa thị chính cấp 6/7
// Giá nâng 1 lv chỉ số của 4 công trình (vàng): 1.000 × 1,03^(lv − 1). Người dùng duyệt 24/12/2026.
const TTC4GIA=lv=>Math.round(1000*Math.pow(1.03,lv-1));
// Vật phẩm nâng cấp mới
// Quái từ thế giới 6 rơi Cổ Thư vào túi thợ săn, bán cho thị trấn; ai hạ cũng ngẫu nhiên 1 trong 15 nhánh. gia: vàng một quyển (người dùng chốt)
const CO_THU={roi:{thuong:3,tinhAnh:30,thuLinh:300},ngauNhien:15,gia:100};
// Bí Pháp (BP, BPG cũ), duyệt 23/12/2026: mỗi cấp của từng dòng; crit, eva là điểm %, còn lại là %. gia: điểm mỗi cấp, đổi sau mỗi 25 cấp; trieuHoi: điểm khi triệu hồi hoặc có người tự đến, theo bậc người; không rơi ở Ngục Sâu. HP, no đủ, tâm trạng, thể lực, ATK, DEF cộng chung với % dòng phụ trang bị (và với % thưởng Ngục Sâu)
const BI_PHAP={cap:100,nac:25,gia:[1,2,4,8],trieuHoi:[2,4,8,16,36,80],moi:{hp:.15,atk:.15,def:.15,sat:.3,mood:.3,sta:.3,crit:.1,eva:.1,aspd:.1,spd:.25,cd1:-.1,cd2:-.1,satD:-.3,moodD:-.3,staD:-.3}};
const VPMOI={tinhTheCuongHoa:'dùng cùng Đá Thần để Cường hóa Thần',anKy:'mở và tăng cấp nghề 2',
 daThucTinh:'mở nghề 3',coThu:'nâng cấp nghề 3',coThuToanNang:'thay Cổ Thư của bất kỳ nghề nào',
 chiaTheoNhanhNghe3:['daThucTinh','coThu']}; // mỗi thứ có 15 loại theo 15 nhánh nghề 3 (xem SK3)
// Cường hóa +1 → +20: tốn đá cường hóa (số đá như ENS cũ) + vàng. Thưởng săn quái (tên cũ: thuế) của thị trấn vẫn giữ.
// tiLe: giảm đều 100% → 50%. vang (Claude đề xuất): 100 × 1,25^(n−1) × 3^bậc trang bị.
// Thất bại: mất đá + vàng; đồ đang từ +10 trở lên tụt 1 cấp, dưới +10 giữ cấp. Đá Ánh Sáng: 1 viên/lần, +10% tỉ lệ (cộng thẳng, tối đa 100%).
// chinhMoiCap: số chính +10% số gốc mỗi cấp; dòng phụ tăng đều ở +5, +10, +15, +20, tối đa ×1,5; dòng (Duy nhất) không tăng, không cộng dồn (người dùng chốt 22/12/2026).
const CH={max:20,chinhMoiCap:0.10,phuToiDa:1.5,phuMoc:[5,10,15,20],thatBai:{matDaVaVang:true,tutCapTu:10,tutCap:1},daAnhSang:{congTiLe:0.10,moiLan:1,roi:{thuong:0.002,tinhAnh:0.03,thuLinh:0.20,bienDiXanh:0.10,boss:[1,3]},shop:{gia:5000,toiDaMoiNgay:10}},tiLe:n=>1-(n-1)*0.5/19,vang:(n,bac)=>Math.round(100*Math.pow(1.25,n-1)*Math.pow(3,bac))};
const TTC4={
 bank:   {n:'Ngân hàng',          c:[{k:'vang',        n:'Vàng thợ săn nhận',                lv1:0.0515,moiLv:0.0015,maxLv:200},
                                     {k:'daCuongHoa',  n:'Tỉ lệ nhận thêm Đá cường hóa',     lv1:0.0515,moiLv:0.0015,maxLv:200},
                                     {k:'tinhThe',     n:'Tỉ lệ nhận thêm Tinh thể cường hóa',lv1:0.0515,moiLv:0.0015,maxLv:200}]},
 spring: {n:'Suối nước sinh mệnh', c:[{k:'nhuCauMax',   n:'No đủ, Thể lực, Tâm trạng tối đa',  lv1:0.0515,moiLv:0.0015,maxLv:200},
                                     {k:'hp',          n:'HP',                               lv1:0.0515,moiLv:0.0015,maxLv:200},
                                     {k:'def',         n:'DEF',                              lv1:0.0515,moiLv:0.0015,maxLv:200}]},
 library:{n:'Thư viện tri thức',   c:[{k:'xp',          n:'EXP thợ săn nhận',                 lv1:0.10,  moiLv:0.005, maxLv:200},
                                     {k:'anKy',   n:'Ấn Ký nhận',                 lv1:0.0515,moiLv:0.0015,maxLv:200},
                                     {k:'coThu', n:'Cổ Thư nhận',               lv1:0.0515,moiLv:0.0015,maxLv:200}]},
 stele:  {n:'Bia đá dũng cảm',     c:[{k:'tocChay',     n:'Tốc chạy',                         lv1:0.0515,moiLv:0.0015,maxLv:300},
                                     {k:'atk',         n:'ATK',                              lv1:0.0515,moiLv:0.0015,maxLv:300},
                                     {k:'stChiMang',   n:'Sát thương chí mạng',              lv1:0.0515,moiLv:0.0015,maxLv:300}]}};

// Kinh tế: mọi vàng thợ săn tiêu (dịch vụ, mua đồ, thuốc, cường hóa, rèn…) chảy 100% về vàng thị trấn.
const VANG_VE_THI_TRAN=1;

// Thợ săn (Đợt 2, người dùng đã chốt).
// sucChua: số người trong thị trấn = dau + moiCap × cấp Tòa thị chính.
const TS={sucChua:{dau:4,moiCap:2}};
// Đợt 3 (người dùng đã chốt): quái Rừng Sương dùng chỉ số gốc trong ZONES, chưa nhân MBUF và FB của game cũ; mỗi lượt dịch vụ trả đủ giá.
// Nâng công trình khác (dịch vụ, Thánh đàn…): nửa giá vàng Tòa thị chính + 50 nguyên liệu thường cùng bậc. Tòa thị chính chưa nâng ở thế giới đầu (chờ nguyên liệu bậc 1).
const D3={quaiGoc:true,dichVuTraDu:true,nangCT:{vang:[1000,5000,25000,125000,625000],nguyenLieu:{loai:'thường',sl:50,bac:[1,2,3,4,5]}}};

// Boss Núi Lửa rơi Tinh chất (người dùng duyệt 22/12/2026, mô tả ở mota/boss-nui-lua.md). cho, danh, nghi: giây chờ boss ra, đánh tối đa, chờ gọi lại.
const BOSS_NUI={ten:'Quỷ Vương Nham Thạch',hp:800000,atk:1800,def:120,nhip:2,cho:60,danh:600,nghi:1800,capTu:67,nguoi:2,
 giam:{moi:15,bao:2,he:0.6},gian:{duoi:0.3,them:0.25},thuong:{tinh:1,vang:9000,xp:45000,cuong:10,da:20,sang:0.3}};

// Bậc thế giới và thức tỉnh (Đợt 6b, người dùng duyệt 22/12/2026). he: hệ số máu, công, thủ, EXP, vàng, thưởng của quái ở thế giới 0 → 5.
const TG={he:[1,3,7.2,14.3,24,35.6],can:[1,2,3,4,10],thucTinh:{vang:[5000,10000,15000,20000,25000],tg:600,crit:1,cdmg:5,eva:1,xpDu:0.01},tap:{vang:[2500,5000,7500,10000,12500],tg:300}};

// Boss Hư Không và Lõi thế giới (Đợt 6c, người dùng chốt 22/12/2026, mô tả ở mota/boss-hu-khong.md). Máu tính để 10 người đồ Đầm Lầy bậc 5 +20 Tuyệt phẩm dòng tối đa hạ trong khoảng 8 phút;
// công là số cố định (có trừ phòng thủ), mỗi đòn làm đội đó mất khoảng 50% HP. Mọi số nhân hệ số thế giới. de: đệ ra mỗi khi boss mất 20% máu. rut, hoi: dưới rut thì về chữa, trên hoi thì đánh tiếp.
// theo: máu, công thật ở thế giới 6 → 10, từ 11 tăng theo hệ số; đệ tăng cùng tỉ lệ với boss (người dùng duyệt 24/12/2026). hp, atk ngoài chỉ cho thế giới 5.
const BOSS_HU={theo:{tu:6,hp:[7e9,26e9,38e9,220e9,650e9],atk:[13e9,53e9,62e9,240e9,258e9]},ten:'Kẻ Canh Cổng Hư Không',tuTheGioi:5,hp:4200000,atk:16630000,def:120,nhip:6,cho:60,danh:600,nghi:300,capTu:67,nguoi:2,rut:0.55,hoi:0.6,
 de:{ten:'Đệ Hư Không',moi:0.2,n:8,hp:27600,atk:750,def:96,nhip:1.5},loi:0.1};
// Thế giới 6 → 50: mỗi thế giới có 1 Lõi duy nhất, chỉ mở được thế giới ngay sau. Hệ số thế giới 6 → 9 nhân thêm max(0,1; 2 × 0,7^(n − 1)) như game cũ, từ 10 theo TG_KHO. Nguyên liệu tối đa bậc 5, thức tỉnh tối đa 5 lần.
const TG_SAU={toiDa:50,bacToiDa:5,saoToiDa:5,loiMoiLan:1};

// Nấu món ở Quán ăn, Quán rượu, Nhà trọ, Điện thờ (người dùng chốt 22/12/2026, mô tả ở mota/nau-mon.md). Mỗi mẻ: nl nguyên liệu thường cùng bậc → phan phần, xong ngay, không giới hạn số phần; tự nấu khi còn dưới tuDuoi phần, chừa lại chuaLai nguyên liệu. Bậc 0 bán vô hạn.
const BEP_SO={nl:20,phan:10,tuDuoi:20,chuaLai:50};

// Nâng trang bị (người dùng chốt 22/12/2026, mô tả ở mota/nang-trang-bi.md). bac: số Đá Nâng Cấp và tỉ lệ từ bậc 0 → 5; than: Thần I → V, mỗi lần tinhThe Tinh thể cường hóa, thêm 5 Đá Thần đúng bậc thì tỉ lệ +5%;
// phatTrien: đồ bậc 5, luôn thành công, mỗi lần chỉ số chính đang có ×1,3 (tc: tinh chất quái, hiem: nguyên liệu Bí cảnh); tiemAn: moc là số món mặc cùng dòng cho mức 1, 2, 3, tinh: Tinh chất hư không để tỉ lệ thành 100%.
const NANG_DO={bac:{da:[1,2,4,6,10],tiLe:[0.9,0.7,0.5,0.35,0.2],them:0.05,vang:[2000,8000,30000,100000,300000]},than:{tuEn:20,tinhThe:5,tiLe:[0.5,0.4,0.3,0.2,0.1],daThan:5,them:0.05,vang:[1200,1800,2700,4050,6075],so:{wpn:[0.08,0.1,0.12,0.14,0.16],giap:[0.012,0.015,0.018,0.021,0.024],suc:[0.08,0.1,0.12,0.14,0.16]}},
 phatTrien:{tuBac:5,max:4,tc:[100,200,300,400],hiem:[1,2,3,4],nl:{wpn:'huyettinh',giap:'thachtinh',suc:'doctinh'},he:1.3,vang:[1e6,2e6,3e6,4e6]},tiemAn:{tuBac:5,da:2,tiLe:0.3,tinh:1,vang:500000,moc:[2,4,6]}};

// Từ thế giới 10 (người dùng chốt 22/12/2026): thay mức nhân 1,1 mỗi thế giới. Lấy thế giới 9 làm gốc, mỗi thế giới cộng thêm: máu 100%, công và thủ 25%, vàng (kèm thuế, EXP) 10%. Áp dụng cho quái, boss, đệ, boss bí cảnh.
const TG_KHO={tu:10,hp:1,cong:0.25,vang:0.1};
// Tỉ lệ rơi đồ của quái nhân vào tỉ lệ gốc: thế giới 0 là 50%, mỗi thế giới +5% (thế giới 9: 95%), từ thế giới 10 mỗi thế giới +1% (thế giới 50: 136%). Quà boss, rương, đá quý không đổi.
const ROI_TG={goc:0.5,moi:0.05,sau:0.01};

// Vũ khí bậc 6 thường (người dùng chốt 22/12/2026, mô tả ở mota/do-bac-6.md). atk: món Thường ở +0, đã riêng từng nghề. chung: 4 dòng mọi nghề; rieng: dòng (Duy nhất) theo nghề, he là số lần DPS đòn thường.
const VK6={atk:{war:163760,kni:186098,arc:148878,mag:171210,ass:171210},chung:{cdmg:[25,40],atk:[11,23],xuyen:[30,50],stQuai:[20,35]},
 rieng:{war:{x3:[15,30]},kni:{auraDoc:[15,25]},arc:{muaDoc:[25,35]},mag:{lanNguyen:[5,15]},ass:{nanhDoc:[15,25]}},he:{auraDoc:4,muaDoc:4,lanNguyen:8,nanhDoc:10},aura:{tg:7,nhip:2,def:1},
 nl:{huyettinh:5,cuongthu:300,oanhon:300,mahoa:300},gia:19683000};   // giá đồ bậc 6, 7 người dùng nâng gấp 10 ngày 24/12/2026

// Giáp và trang sức bậc 6 (người dùng chốt số chính và kho dòng 22/12/2026; mỗi món 5 dòng khác nhau, nhiều món cùng dòng thì cộng dồn).
// Số chính là món Thường ở +0. Dòng phụ quay ngẫu nhiên từ kho, đơn vị %, lấy từ SB game cũ, riêng atk, def, hp đổi thành 17–30.
const TB6={giap:{cs:'def',arm:75925,glv:0.75,pant:0.75},trangSuc:{cs:'hp',so:768711},
 soDong:5,soDongNhat:3,muTuTG:6,daiTuBac:6, // Mũ (số như áo, boss Hư Không) và Đai (số như dây chuyền, Chúa Ngục) chỉ nhặt, 3 dòng, chốt 27/12/2026
 kho:{atk:[17,30],def:[17,30],hp:[17,30],aspd:[10,20],crit:[10,15],cdmg:[30,35],hutMau:[10,20],eva:[10,15],giamST:[15,20],spd:[10,20],moodD:[10,20],satD:[10,20],staD:[10,20],stBoss:[30,45],nhom0:[30,45],nhom1:[30,45],nhom2:[30,45],gold:[10,20]},
 choQuyet:{cdr:[5,10],skd:[20,35]}, // chưa có trong game. cdr giảm hồi chiêu: chốt 23/12/2026 cho nhẫn và dây chuyền bậc 7 (TB7), đồ bậc 6 không có. skd sát thương kỹ năng: người dùng tạm bỏ 23/12/2026
 nlGiap:{thachtinh:5,thietbi:300,tukhi:300,magiap:300},nlTrangSuc:{doctinh:5,cuongthu:150,thietbi:150,oanhon:150,tukhi:150,mahoa:150,magiap:150},gia:{giap:16402500,trangSuc:13122000}};
// Đổi dòng đồ bậc 6, trả bằng đá quý, giá như game cũ (swC, qrC, idCost): đổi 1 dòng, đổi chất lượng, quay lại % (mỗi dòng khóa thêm 50%).
const DOI={tuBac:6,dong:40,chat:70,phanTram:70,khoa:0.5};

// hp, atk: máu và công thật ở thế giới 6 → 10, từ 11 tăng theo hệ số máu, hệ số công; hp, atk của DIET_THE vẫn × hệ số thế giới (người dùng duyệt cả hai 24/12/2026).
// Bí cảnh, boss tuần Cự Thú Nuốt Trăng (người dùng chốt máu, rương, 4 trạng thái 22/12/2026; mô tả ở mota/bi-canh.md)
const BI_CANH={hp:[120e9,600e9,3e12,15e12,75e12],atk:[13e9,53e9,62e9,240e9,258e9],def:120,doi:4,danh:180,nghi:1800,nhip:6,bao:1.5,tam:130,ruong:10,haRuong:5,haDa:100,qua:{nl:[3,5],da:[5,10],tthe:1,nangcap:1},
 trangThai:[{ten:'Trăng Máu',nl:'huyettinh',nhip:4.5},{ten:'Trăng Đá',nl:'thachtinh',giam:0.5},{ten:'Trăng Độc',nl:'doctinh',doc:{tg:3,he:0.15}},{ten:'Nguyệt Thực',nl:'nguyettinh',mau:1.5,nhip:4.5,giam:0.5,doc:{tg:3,he:0.15}}]};

// Boss thế giới Cổ Thụ Diệt Thế (người dùng duyệt 22/12/2026, mota/boss-the-gioi.md). hoi: giây chờ sống lại; vong: số vòng đỏ mỗi lần; haNL: Nhựa chắc chắn khi hạ gục; tiLe: tỉ lệ mỗi rương có Nhựa.
const DIET_THE={hp:2.5e12,atk:2.7e9,def:120,doi:10,danh:300,nghi:1800,hoi:86400,nhip:6,bao:1.5,tam:130,vong:3,ruong:10,haRuong:0,haDa:100,haNL:2,qua:{nl:[1,1],tiLe:0.3,da:[5,10],tthe:1,nangcap:1}};

// Bậc đồ (người dùng chốt 22/12/2026): bậc 7 là vũ khí đặc biệt và bộ giáp, trang sức đặc biệt; bậc 8 là vũ khí Diệt Thế từ boss thế giới. Chưa làm vào game.
const VK7={atk:{war:239760,kni:287712,arc:215784,mag:263736,ass:263736},dong:{cdmg:[50,80],atk:[15,28],xuyen:[35,55],stQuai:[25,40],trangThai:[15,25]},gia:59049000,nl:{nguyettinh:5,cuongthu:300,oanhon:300,mahoa:300}};
// Trạng thái riêng của nghề khi cầm vũ khí bậc 7 (người dùng chốt 23/12/2026, mota/dot-10.md), kéo dài tg giây. nghe: phần chung của nghề; nghe2, nghe3: thứ tự như SK2, SK3. x: nhân vào số của kỹ năng ("tăng"), them: cộng thẳng ("tăng thêm"), dat: đổi thành.
// tgMinh: giây thêm chỉ cho người thi triển. haiDon: nhân cả hai đòn của kỹ năng 1. stDon: nhân vào đòn thường của Kiếm Khí Phi Không.
const TT7={tg:10,nghe:{war:{def:-0.1},kni:{hutMau:0.1},arc:{tocDanhX:1.8},mag:{crit:0.1},ass:{giamSTNhan:0.1}},
 nghe2:{war:[{x:{donTayTrai:1.2}},{x:{dps:5.2}},{dat:{tiLe:1},x:{dps:1.5}}],kni:[{them:{mienNhiem:6}},{haiDon:2.5},{them:{stThemNhan:0.05}}],arc:[{x:{dpsMoiDot:4.5}},{x:{dps:4}},{x:{dps:3}}],mag:[{x:{dpsMoiDot:4.7}},{x:{dps:4}},{x:{dps:4.2}}],ass:[{haiDon:2.5},{x:{dps:5}},{x:{dpsMoiNhip:4.5}}]},
 nghe3:{war:[{tgMinh:10},{dat:{tiLeBoQuaDEFvaNe:1},stDon:1.5},{x:{dpsMoiNhip:4}}],kni:[{tgMinh:10},{x:{dpsX:2},dat:{nhip:1},giamSTNhan:0.15},{them:{tg:10}}],arc:[{them:{hoiHPNoDuTamTrang:0.04}},{x:{dpsMoiNhip:5}},{dat:{tiLeBoQuaNeVaDEF:1}}],mag:[{x:{stGoc:1.1}},{them:{giamAtkQuaiQuanh:0.05}},{x:{atk:14}}],ass:[{x:{dps:4}},{x:{dps:4.5}},{x:{dpsMoiNhip:4}}]}};
// Giáp, trang sức bậc 7 (chốt 23/12/2026): số chính ×1,5 bậc 6; kho dòng như TB6, đầu dưới +5, đầu trên +10 điểm %; cdr giảm hồi chiêu chỉ có ở nhẫn, dây chuyền, không tăng theo cường hóa.
// bo: đếm trên áo, quần, găng, nhẫn, dây chuyền. 3 món: HP dưới nguong thì khiên bằng khien HP trong tg giây, hồi cho giây. 5 món: mỗi chuKy giây có tg giây luôn chí mạng, thêm cdmg sát thương chí mạng.
const TB7={x:1.5,giap:{cs:'def',arm:113888,glv:0.75,pant:0.75},trangSuc:{cs:'hp',so:1153067},soDong:5,them:[5,10],cdr:{so:[5,10],o:['ring','nek'],toiDa:0.2},bo:{3:{nguong:0.3,khien:0.25,tg:6,cho:45},5:{chuKy:20,tg:5,cdmg:0.5}},
 gia:{giap:49207500,trangSuc:39366000},nlGiap:{nguyettinh:5,thietbi:300,tukhi:300,magiap:300},nlTrangSuc:{nguyettinh:5,cuongthu:150,thietbi:150,oanhon:150,tukhi:150,mahoa:150,magiap:150}};
// Đổi viên Cự Thú trong Kho (chốt 23/12/2026): khac viên lấy 1 viên loại khác trong ba loại, nguyettinh viên bất kỳ lấy 1 Nguyệt Tinh; không đổi ngược
const DOI_CUTHU={loai:['huyettinh','thachtinh','doctinh'],khac:2,nguyettinh:3};
const VK8={atk:{war:359640,kni:431568,arc:323676,mag:395604,ass:395604},dong:{cdmg:[60,90],atk:[20,33],xuyen:[40,60],stQuai:[30,45],trangThai:[20,30],dietThe:[10,20]},gia:177147000,nl:{nhua:10,cuongthu:1500,oanhon:1500,mahoa:1500},tg:10,
 chieu:{dps:30,war:{them:0.1,tg:5},kni:{khien:0.15,tg:5},arc:{giamAtk:0.15,tg:5},mag:{choang:2},ass:{nguong:0.2,nhan:2}}};   // chốt 24/12/2026: 5 dòng như bậc 7 thêm 5 điểm % (cdmg thêm 10), dòng độc nhất dietThe: tỉ lệ tung chiêu Diệt Thế, dps là số lần DPS đòn thường

// Đá Hy Vọng rơi mỗi lần hạ boss Hư Không (người dùng chốt 22/12/2026)
const HY_VONG_HU=3;

// Ngục Sâu (đợt 8a, chốt 23/12/2026). quai: bậc 0 → 5 [máu, công quái thường tầng 1, máu Chúa Ngục].
// mauChua: từ bậc 6, máu Chúa Ngục = 1% sát thương đội 4 người mạnh nhất ở bậc đó gây ra trong 5 phút.
// Số quái đã chốt theo DPS nghề 2 (23/12/2026), không đo lại khi có nghề hoặc đồ mới
const NGUC = {
  tang: 50, doi: 4, chia: .3, hoi: .3, tuCong: 6, cong: .005, phanTram: .01,
  quai: [[900, 80, 610e3], [9000, 560, 6.1e6], [27000, 2900, 18e6], [97000, 27000, 66e6], [365000, 510000, 248e6], [950000, 4.4e6, 650e6]],
  mauChua: { 6: 16.3e9, 7: 17.2e9, 8: 18.1e9, 9: 19.2e9, 10: 18.5e9, 15: 18.8e9, 20: 20.2e9, 30: 23.8e9, 50: 31.7e9 },
};

// Bảng tin làng (đợt 11b, duyệt 24/12/2026). so: số ô; cho, doi: giây chờ yêu cầu mới, giây được đổi; mat, hunt, str: số cần; dv, da: Danh vọng, đá quý; phut: vàng bằng mấy phút thu nhập
const BANG_TIN={so:3,cho:600,doi:3600,mat:30,hunt:100,str:3,dv:5,da:5,phut:3,vangIt:500,heChuyen:1.5,daChuyen:150};
// Danh vọng ở Cây Thế Giới (đợt 11b): giá cấp n là gia × n; nut: [mỗi cấp, cấp tối đa]. giaCT chỉ giảm vàng nâng cấp công trình.
const DANH_VONG={gia:5,nut:{gold:[0.02,10],giaCT:[-0.04,10],thue:[0.03,10],atk:[0.01,10],def:[0.01,10],exp:[0.03,10],hoiSta:[0.05,10],haoNC:[-0.03,10],phong:[1,3]}};

// Thú cưng (đợt 11c, duyệt 24/12/2026). thu: [chỉ số, Thường, Hiếm, Huyền thoại]; trung: roi mỗi tầng Ngục vượt qua, ap giây ấp, tiLe nở ra từng bậc, ghep số con để lên bậc
const THU_CUNG={trung:{roi:0.02,ap:1800,tiLe:[0.7,0.25,0.05],ghep:3},thu:{wolf:['atk',0.05,0.1,0.15],tur:['def',0.05,0.1,0.15],owl:['crit',0.03,0.06,0.09],cat:['aspd',0.05,0.1,0.15],rab:['spd',0.1,0.2,0.3],pen:['def',0.05,0.1,0.15],lxc:['aspd',0.05,0.1,0.15],dth:['spd',0.1,0.2,0.3],rong:['atk',0.05,0.1,0.15],cao:['crit',0.03,0.06,0.09],doi:['aspd',0.05,0.1,0.15]}};   // pen, lxc, dth: thú theo mùa, chỉ đổi ở Quầy quà; rong, cao, doi: chỉ ra từ rương Thú cưng (đợt 21). Ô thú thứ hai mở khi thức tỉnh 3 lần, cộng đủ như ô thứ nhất, hai con phải khác loài

// Nhiệm vụ ngày (đợt 12, duyệt 24/12/2026). so: số việc săn, việc thị trấn mỗi ngày, đá quý mỗi việc, lượt đổi, Rương ngày (vàng bằng phut phút thu nhập, ít nhất vangIt); viec: số cần làm
const NHIEM_VU={so:{san:2,tran:3,da:10,doi:1,ruong:{da:50,tinhThe:2,phut:10,vangIt:2000}},viec:{kill:500,el:10,ld:1,dg:1,boss:1,sum:1,sk:3,en:2,cr:1,bt:2,ct:1,th:2}};

// Điểm danh (đợt 13, duyệt 24/12/2026). qua: quà 7 ngày (da: đá quý, tinhThe: Tinh thể cộng điểm, còn lại là mã vật phẩm); moc: [tổng số ngày, đá quý] (số game cũ); vang: vắng từ mấy ngày thì Linh mừng trở lại
const DIEM_DANH={qua:[{da:20},{'cuong.0':100},{'chia.0':3},{da:40},{'sang.0':10},{tinhThe:3},{da:100,'trung.0':1}],moc:[[7,30],[30,100],[100,300]],vang:3};

// Cửa hàng đá quý (đợt 15). gia: đá quý mỗi món như ITM cũ; sach: tổng điểm thợ săn được gọi. Nước Mắt Hư Không (60), Bùa bảo hộ (20) của game cũ không còn trong game mới. Từ cuong.0 trở đi thêm ở đợt 21; ngay: mỗi ngày tối đa mấy món
const CUA_HANG={gia:{'nangcap.0':10,'thuoctc.0':30,'thuoctot.0':100,'sachah.0':150,'sachht.0':400,'cuong.0':0.2,'chia.0':30,'trung.0':100,tinhThe:150},ngay:{'chia.0':3,'trung.0':1,tinhThe:1},sach:{sachah:[15,19],sachht:[20,24]}};

// Thành tựu (đợt 14, duyệt 24/12/2026). mã:[[số cần đạt],[đá quý]]. Theo bảng ACH cũ, trừ hn mốc cuối 18; thêm mốc cao và j4, rd, bt, pet. boss là bs cũ; st, set tính theo bậc 3–8 và bậc 0, 4, 5, 6; tr là bậc thợ săn
const THANH_TUU={
 kill:[[100,1e3,5e3,2e4,1e5],[10,30,60,120,300]],el:[[10,50,200,1e3],[20,50,100,250]],ld:[[1,10,50,200],[30,80,200,500]],boss:[[1,5,20,50],[50,100,250,500]],
 dg:[[5,15,30,60,150,300,600],[30,60,120,250,300,400,500]],wd:[[5,10,20,30,40,50],[30,80,200,300,400,500]],hn:[[5,10,15,18],[20,40,80,150]],lv:[[20,40,60,80,100],[20,40,80,150,300]],
 aw:[[1,5,15,30],[30,60,120,250]],tr:[[3,4,5],[30,100,300]],j3:[[1,5,10],[50,120,300]],j4:[[1,5,10],[100,250,500]],die:[[1,10,50],[10,20,40]],
 gold:[[1e4,1e5,1e6,1e7,1e8,1e9],[10,40,120,400,500,600]],bl:[[10,25,40],[20,60,150]],st:[[3,4,5,6,7,8],[20,60,150,200,300,400]],set:[[1,2,3,4],[50,150,400,500]],en:[[5,8,10,15,20],[30,80,200,300,500]],
 dd:[[7,30,100],[30,100,300]],rd:[[7,30,100],[30,100,300]],bt:[[10,50,200],[20,60,150]],pet:[[1,3,5],[20,60,150]],th:[[10,50,200],[20,60,150]],sg:[[1,10,50,200],[20,50,120,300]]};

// Thám hiểm (đợt 16, duyệt 24/12/2026): ba con thú đi chung một chuyến, lên cấp riêng, cả nhóm hưởng trung bình cộng điểm kỹ năng.
// chung: mo cấp Tòa thị chính, EXP lên cấp kế = goc + cấp³ / chia, nang giá đá quý 3 lần nâng EXP mỗi ngày, datLai đá quý đặt lại điểm, xa ô tích Đi xa hơn; kn: [mỗi điểm, tối đa];
// noi: [cấp trung bình, giây, EXP mỗi con, đá quý, [giây thu nhập, vàng ít nhất], [thường, hiếm], khu (null: 1 trong 3), tỉ lệ đồ quý]; quy: [mã, số lượng, tỉ lệ]
const THAM_HIEM={chung:{mo:1,capMax:50,lenCap:{goc:20,chia:25},nang:[10,20,30],datLai:50,xa:{gio:2,thuong:2.2}},kn:{xp:[0.03,20],vang:[0.05,20],nl:[0.05,20],quy:[0.05,20]},
 noi:[[1,900,10,3,[45,300],[24,3],'rung',0.09],[10,1800,23,6,[105,700],[54,6],'rung',0.21],[20,3600,52,9,[240,1600],[120,15],'dam',0.45],[30,7200,118,15,[540,3600],[270,33],'nui',1],[40,14400,265,24,[1200,8000],[600,72],null,2.25]],
 quy:[['cuong.0',10,0.35],['sang.0',2,0.2],['chia.0',1,0.18],['tinhThe',1,0.14],['thuoctc.0',1,0.08],['trung.0',1,0.05]]};

// Quỷ Vây Thành (đợt 17a, duyệt 24/12/2026): cứ 3 giờ thật có một đêm trăng máu, ba đợt quái đánh bốn cổng. Ý nghĩa từng số ghi ở game/data/vaythanh.js.
// muc.hp, muc.atk, chung.dap, chung.def, hang: đo bằng tools/do-vay.mjs, người dùng duyệt 26/12/2026
const VAY_THANH={chung:{mo:2,nguoi:4,cho:10800,dot:[60,150,240],het:360,hoi:.3,nhip:2,moiNguoi:3,them:[[],['tinhanh','tinhanh'],['thulinh','tinhanh']],def:200,dap:.2,hang:3,chuan:4,buGio:360,lech:.5},
 hang:{thuong:{hp:1,atk:1},tinhanh:{hp:5,atk:1.5},thulinh:{hp:20,atk:2.5}},
 muc:{hp:500,tang:1.15,dps:83,atk:[[1,320],[9,730],[22,2100],[29,5200],[47,2.5e5],[80,2e8],[97,6.5e8],[110,3.5e9],[116,5.6e9]]},
 kq:{trangVen:.9,tron:3,du:1,thua:-1},nang:{max:10,mau:.1,thap:.05,nhipThap:2,vang:2000,thuong:30,hiem:3},thuong:{da:3,thuong:30,hiem:4,duDa:8,quy:1,mucDa:5}};

// Thời tiết ở ba khu săn (đợt 17b, duyệt 24/12/2026). Ý nghĩa từng số ghi ở game/data/troi.js
const THOI_TIET={mua:{tiLe:.3,tg:180,cham:.1,truot:.05,nl:.2},suong:{tiLe:.2,tg:240,tam:.25,truot:.05,bienDi:3},giong:{tiLe:.1,tg:180,cham:.15,truot:.08,hao:.3,set:{nhip:8,hp:.05},exp:.3}};
// Sổ tay quái vật (đợt 17b, duyệt 24/12/2026). [số đã hạ, đá quý]; cong: % sát thương lên nhóm mỗi mốc, du: khi đủ cả 3 nhóm, vay: một con ở cổng tính bằng mấy con
const SO_TAY={quai:[[200,5],[2000,10],[10000,20]],boss:[[1,10],[10,20],[30,40]],cong:.01,du:.1,vay:5};

// Sự kiện theo mùa (đợt 18, duyệt 27/12/2026). so: ý nghĩa ghi ở game/data/mua.js; ngay: Giáng sinh từ, tới [tháng, ngày], Tết và Trung thu [số ngày trước, sau] mùng 1 và rằm (TET, TTH trong solieu-cu.js);
// quay: [vật phẩm, số món, giá, số lần mỗi mùa (0 là không giới hạn)]
const SU_KIEN={so:{quai:{tiLe:.01,hp:3,chay:1.2,nghi:2.2,toc:50},ngay:40,hop:10,doi:5,danhHieu:50,nhac:2,lixi:{den:3,da:20,tg:7}},ngay:{xmas:[[12,18],[1,5]],tet:[7,10],moon:[7,7]},quay:[['nangcap.0',1,5,0],['sang.0',3,10,10],['chia.0',1,15,5],['mu',1,20,0],['sachah.0',1,60,1],['thu',1,80,3]]};

// Sự kiện cuối tuần (đợt 19b, duyệt 27/12/2026): thứ Bảy, Chủ nhật, xoay vòng vang, bau, hoc, ren từ ngày tu. Ý nghĩa từng số ghi ở game/data/tuan.js
const CUOI_TUAN={tu:'2027-01-02',vang:1,bau:2,hoc:.5,ren:.1};

// Đi tới nơi rồi mới tương tác (đợt 20, duyệt 27/12/2026): giây đứng chờ người chơi bấm; mua, học xong mà thẻ đóng thì chừng này giây sau đi. Ở game/data/thosan.js
const HEN={tg:60,xong:3};

// Rương (đợt 21, duyệt 27/12/2026). gia: đá quý; tiepte.ra: [mã, số lượng, tỉ lệ]; thu.tiLe: Thường, Hiếm, Huyền thoại, chac: từng này rương chắc chắn có Huyền thoại; ngoai: 10 rương giá 540, chacTim, chacVang: từng này rương chắc chắn có Sử thi trở lên, Huyền thoại. Ở game/data/ruong.js
const RUONG={tiepte:{gia:40,free:1,ra:[['cuong.0',100,0.4],['nangcap.0',4,0.25],['sang.0',5,0.15],['chia.0',2,0.12],['tinhThe',1,0.05],['sachah.0',1,0.03]]},thu:{gia:150,tiLe:[0.7,0.25,0.05],chac:20},ngoai:{gia:60,giaN:{10:540},tiLe:[0.6,0.28,0.1,0.02],chacTim:10,chacVang:60}};

// Ngoại trang (đợt 21b, duyệt 27/12/2026). so: % cộng cho người mặc theo bậc Thường, Hiếm, Sử thi, Huyền thoại; o: ô nào cộng gì; bo: [tên, bậc, cả thị trấn được khi đủ 4 món]; ra, doi: Vải Lụa khi phân rã, khi đổi; mua: đá quý ở quầy; quay: tỉ lệ bậc của 4 chỗ bày mỗi ngày. Ở game/data/ngoaitrang.js
const NGOAI_TRANG={so:[0.01,0.02,0.04,0.06],o:{vkdep:'atk',trangphuc:'hp',phukien:'cdmg',khiendep:'def'},bo:[['Lính Gác',0,{def:0.01}],['Thợ Rừng',0,{hp:0.01}],['Du Mục',0,{atk:0.01}],['Băng Giá',1,{def:0.02}],['Hoa Anh Đào',1,{hp:0.02}],['Dạ Dơi',2,{cdmg:0.04}],['Thiên Sứ',2,{atk:0.03}],['Rồng Lửa',3,{atk:0.05,hp:0.05,def:0.05}]],ra:[1,3,10,40],doi:[5,15,50,200],mua:[40,120,400,1500],quay:[0.4,0.35,0.2,0.05]};
