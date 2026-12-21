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

// Nghề 4 (cây kỹ năng, cách nâng chưa chốt). Nguồn thietke/nghe4.xlsx. Mỗi dòng chọn 1 nút; dòng 4 theo nghề 2, dòng 6 theo nghề 3.
// "so" = các khoảng [cấp 1, cấp 10] trích từ câu tác dụng, theo thứ tự xuất hiện.
const SK4={
 "chung": {
  "dong3": [
   {
    "ten": "ATK tăng 23~50%",
    "tacDung": "ATK tăng 23 → 50%",
    "so": [
     [
      23.0,
      50.0
     ]
    ],
    "lv": 10
   },
   {
    "ten": "HP tăng 23~50%",
    "tacDung": "HP tăng 23 → 50%",
    "so": [
     [
      23.0,
      50.0
     ]
    ],
    "lv": 10
   }
  ],
  "dong5": [
   {
    "ten": "CRIT DMG + 13-40%",
    "tacDung": "CRIT DMG + 13 → 40%",
    "so": [
     [
      13.0,
      40.0
     ]
    ],
    "lv": 10
   },
   {
    "ten": "Giảm sát thương",
    "tacDung": "Sát thương phải nhận giảm 6 → 15%",
    "so": [
     [
      6.0,
      15.0
     ]
    ],
    "lv": 10
   }
  ]
 },
 "war": {
  "huong": [
   {
    "huong": "Kiếm Vương",
    "kyNang": {
     "ten": "Thiên kiếm",
     "meta": "10 cấp, hồi 20 → 15 giây",
     "lv": 10,
     "tacDung": "triệu hồi kiếm tấn công đơn với sát thương 3500 → 8000 DPS",
     "so": [
      [
       3500.0,
       8000.0
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Lưỡi Kiếm Hủy Diệt",
      "lv": 10,
      "tacDung": "ATK kỹ năng Hoàn tất Lưỡi kiếm giảm mạnh 70 → 25%. Thay đổi thành kỹ năng tấn công diện rộng, tấn công nhiều mục tiêu trong phạm vi.",
      "so": [
       [
        70.0,
        25.0
       ]
      ]
     },
     {
      "ten": "Kiếm Mũi",
      "lv": 10,
      "tacDung": "ATK kỹ năng Hoàn tất Lưỡi kiếm giảm mạnh 90%. Khi tấn công thường, với 16 → 25% xác suất thay đổi thành kỹ năng được phát động",
      "so": [
       [
        16.0,
        25.0
       ]
      ]
     }
    ]
   },
   {
    "huong": "Chỉ Huy Trận Chiến",
    "kyNang": {
     "ten": "Tiếng Hét Chỉ Huy",
     "meta": "hồi 30 → 22,5 giây 10 cấp",
     "lv": 10,
     "tacDung": "Lượng sát thương CRIT của quân đồng minh xung quanh tăng 13 → 40% trong vòng 30 giây",
     "so": [
      [
       13.0,
       40.0
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Tư Lệnh Dũng Cảm",
      "lv": 10,
      "tacDung": "Tiếng Hét Chỉ Huy áp dụng dũng cảm cho đồng minh xung quanh trong vòng 30 giây. Dũng cảm làm tăng 13 → 40% lượng sát thương CRIT quân đồng minh.",
      "so": [
       [
        13.0,
        40.0
       ]
      ]
     },
     {
      "ten": "Tư Lệnh Kiên Cường",
      "lv": 10,
      "tacDung": "Khi nhận hiệu ứng Tiếng Hét Chỉ Huy, thêm hiệu ứng miễn nhiễm CC và hiệu ứng giảm 11 → 20% sát thương phải nhận",
      "so": [
       [
        11.0,
        20.0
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
      10.0,
      100.0
     ]
    ]
   },
   {
    "ten": "Kiếm Thuật Cấm",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Khi thi triển Cuồng nộ, không tăng sát thương tấn công thường nhưng ATK mỗi giây tăng mạnh 5 → 50%",
    "so": [
     [
      5.0,
      50.0
     ]
    ]
   },
   {
    "ten": "Xe Tăng Bọc Thép",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Trong thời gian duy trì Thét Xông Trận, sát thương phải nhận của người thi triển giảm 11 → 20%",
    "so": [
     [
      11.0,
      20.0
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
      6.0,
      15.0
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
      25.0
     ]
    ]
   },
   {
    "ten": "Cú Đánh Tập Trung",
    "dieuKien": "Cuồng Chiến Sĩ",
    "lv": 10,
    "tacDung": "Phạm vi tấn công của Búa Nghiền Đất giảm 50%, ATK kỹ năng tăng mạnh 5 → 50%",
    "so": [
     [
      5.0,
      50.0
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
      6.0,
      15.0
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
      5.0,
      15.0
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
      14.0,
      50.0
     ]
    ]
   }
  ]
 },
 "arc": {
  "huong": [
   {
    "huong": "Người đối lập",
    "kyNang": {
     "ten": "",
     "meta": "hồi 30 → 22,5 giây 10 cấp",
     "lv": 10,
     "tacDung": "Trong vòng 10 giây khi tấn công thường, có 100% cơ hội để thi triển Mũi Tên Báo Thù. Mũi Tên Báo Thù gây một cú đánh đơn với sát thương bằng 290 → 650% DPS của bản thân",
     "so": [
      [
       290.0,
       650.0
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Báo Thù Kiên Trì",
      "lv": 10,
      "tacDung": "Thời gian duy trì Báo Thù tăng 1 → 10 giây",
      "so": [
       [
        1.0,
        10.0
       ]
      ]
     },
     {
      "ten": "Nội Tâm Bình Yên",
      "lv": 10,
      "tacDung": "Không thể sử dụng kỹ năng Báo thù nhưng khi thi triển Liên thanh, tạo Mũi tên phục thù với ATK kỹ năng tăng mạnh 120 → 300%",
      "so": [
       [
        120.0,
        300.0
       ]
      ]
     }
    ]
   },
   {
    "huong": "Xạ Thủ Ngôi Sao",
    "kyNang": {
     "ten": "Sao rơi",
     "meta": "hồi 20 → 15 giây, 10 cấp",
     "lv": 10,
     "tacDung": "Trong vòng 7 giây, tấn công diện rộng mỗi 1 giây với sát thương bằng 240 → 600% DPS của bản thân.",
     "so": [
      [
       240.0,
       600.0
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Sao Băng Tấn Công",
      "lv": 10,
      "tacDung": "ATK kỹ năng Sao băng tăng mạnh 6 → 15%. Chu kỳ tấn công giảm xuống 0,7 giây.",
      "so": [
       [
        6.0,
        15.0
       ]
      ]
     },
     {
      "ten": "Sao Suy Nhược",
      "lv": 10,
      "tacDung": "ATK kỹ năng Sao băng tăng mạnh 7 → 25%. ATK của kẻ địch trong phạm vi giảm mạnh 6 → 15%.",
      "so": [
       [
        7.0,
        25.0
       ],
       [
        6.0,
        15.0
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
    "tacDung": "ATK kỹ năng Liên thanh tăng mạnh 7 → 25%. Tổng lượng sát thương kỹ năng Liên thanh được chia đều cho 3 phát.",
    "so": [
     [
      7.0,
      25.0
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
      15.0,
      33.0
     ]
    ]
   },
   {
    "ten": "Tách Rời Thể Xác",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Trong thời gian duy trì Tránh né, sát thương phải nhận giảm 1 → 10%",
    "so": [
     [
      1.0,
      10.0
     ]
    ]
   }
  ],
  "dong4": [
   {
    "ten": "Mưa Chết Chóc",
    "dieuKien": "Ưng Nhãn",
    "lv": 10,
    "tacDung": "Lượng sát thương CRIT của kỹ năng Vạn Tiễn tăng 26 → 80%",
    "so": [
     [
      26.0,
      80.0
     ]
    ]
   },
   {
    "ten": "Cú Bắn Chính Xác",
    "dieuKien": "Thần Xạ",
    "lv": 10,
    "tacDung": "ATK kỹ năng Xuyên Tâm Tiễn tăng mạnh 13 → 40%",
    "so": [
     [
      13.0,
      40.0
     ]
    ]
   },
   {
    "ten": "Phượng Hoàng Trưởng thành",
    "dieuKien": "Linh Cung Sư",
    "lv": 10,
    "tacDung": "ATK kỹ năng Gọi Chu Tước tăng mạnh 55 → 100%",
    "so": [
     [
      55.0,
      100.0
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
      5.0
     ]
    ]
   },
   {
    "ten": "Độc Thần Kinh",
    "dieuKien": "Độc Xạ",
    "lv": 10,
    "tacDung": "ATK kỹ năng Bình Độc Khói Mù tăng mạnh 7,5 → 30%. Lượng giảm né tránh tăng 5%",
    "so": [
     [
      7.5,
      30.0
     ]
    ]
   },
   {
    "ten": "Mũi Tên Không Gian",
    "dieuKien": "Huyền Xạ",
    "lv": 10,
    "tacDung": "Khi kích hoạt đòn tấn công bỏ qua phòng thủ và né tránh của Huyền Tiễn, ATK của phát bắn đó tăng mạnh 14 → 50%",
    "so": [
     [
      14.0,
      50.0
     ]
    ]
   }
  ]
 },
 "mag": {
  "huong": [
   {
    "huong": "Chúa Tể Mana",
    "kyNang": {
     "ten": "Tích Tụ Mana",
     "meta": "10 cấp",
     "lv": 10,
     "tacDung": "Khi một thợ săn thi triển skill, nhận được 1 quả cầu mana. Quả cầu mana duy trì trong 30 giây, và có thể sở hữu tối đa 5 Quả cầu. Khi thi triển kỹ năng, sử dụng 1 quả cầu mana để tăng ATK kỹ năng lên 14 → 50%",
     "so": [
      [
       14.0,
       50.0
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Nạp Quá Mức",
      "lv": 10,
      "tacDung": "Khi thi triển Lôi Tiễn, có 55 → 100% tỉ lệ nhận thêm 1 → 4 Quả cầu Mana. Khi thi triển Kỹ năng tiêu thụ Quả cầu mana, tiêu thụ tối đa 2 Quả cầu mana, và có thể tăng mạnh ATK kỹ năng",
      "so": [
       [
        55.0,
        100.0
       ],
       [
        1.0,
        4.0
       ]
      ]
     },
     {
      "ten": "Quả Cầu Sét",
      "lv": 10,
      "tacDung": "Hiệu ứng tiêu thụ Quả cầu Mana biến mất, nhưng tăng mạnh 1 → 10% ATK kỹ năng Lôi tiễn với mỗi 1 Quả cầu sấm sét đang có.",
      "so": [
       [
        1.0,
        10.0
       ]
      ]
     }
    ]
   },
   {
    "huong": "Người Nguyên Tố",
    "kyNang": {
     "ten": "Lực Lượng Nguyên Tố",
     "meta": "10 cấp",
     "lv": 10,
     "tacDung": "Khi tấn công thường, có 25% cơ hội để thi triển Lực Lượng Nguyên Tố để hoặc gây một cú đánh lửa đơn với sát thương bằng 180 → 450% DPS, hoặc đòn tấn công diện rộng băng với sát thương bằng 83 → 200% của DPS",
     "so": [
      [
       180.0,
       450.0
      ],
      [
       83.0,
       200.0
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Ma Phép Lực",
      "lv": 10,
      "tacDung": "ATK kỹ năng của Lực Lượng Nguyên Tố tăng mạnh 46 → 100%",
      "so": [
       [
        46.0,
        100.0
       ]
      ]
     },
     {
      "ten": "Hợp Nhất Lực",
      "lv": 10,
      "tacDung": "Khi thi triển Lực Lượng Nguyên Tố, áp dụng buff Ngọn lửa băng cho bản thân trong vòng 7 giây. Ngọn lửa băng sẽ gây sát thương diện rộng cho kẻ thù xung quanh với sát thương bằng 115 → 250% DPS mỗi 2 giây.",
      "so": [
       [
        115.0,
        250.0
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
      10.0
     ]
    ]
   },
   {
    "ten": "Cột Thu Lôi",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "Thi triển Lôi tiễn tập trung vào mục tiêu đang bị tấn công. ATK kỹ năng tăng mạnh 3,7 → 10%",
    "so": [
     [
      3.7,
      10.0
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
      25.0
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
      24.0,
      60.0
     ]
    ]
   },
   {
    "ten": "Lời Nguyền Cao Cấp",
    "dieuKien": "Tà Thuật Sư",
    "lv": 10,
    "tacDung": "ATK kỹ năng Thạch Nguyền tăng mạnh 12 → 30%. Thời gian duy trì hóa đá tăng 2 giây",
    "so": [
     [
      12.0,
      30.0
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
      110.0,
      200.0
     ]
    ]
   }
  ],
  "dong6": [
   {
    "ten": "Thú Triệu Hồi Cao Cấp",
    "dieuKien": "Triệu Linh Sư",
    "lv": 10,
    "tacDung": "ATK kỹ năng tái thi triển của Linh Thú Song Hành tăng 5,5 → 10%",
    "so": [
     [
      5.5,
      10.0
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
      7.0,
      25.0
     ]
    ]
   },
   {
    "ten": "Bậc Thầy Khủng Bố",
    "dieuKien": "Mộng Yểm Sư",
    "lv": 10,
    "tacDung": "Khi thi triển Mộng Yểm Kinh Hồn, ATK của người thi triển tăng mạnh 7 → 25% trong vòng 15 giây",
    "so": [
     [
      7.0,
      25.0
     ]
    ]
   }
  ]
 },
 "kni": {
  "huong": [
   {
    "huong": "Xạ Thủ Sao",
    "kyNang": {
     "ten": "Dấu Hiệu Trừng Phạt",
     "meta": "10 cấp",
     "lv": 10,
     "tacDung": "Khi tấn công thường, có 16 → 25% xác suất nhận Dấu Hiệu Trừng Phạt. Dấu hiệu duy trì trong vòng 30 giây, và với mỗi Dấu hiệu trừng phạt ATK của bản thân tăng mạnh 2%. Có thể sở hữu tối đa 5 Dấu Hiệu Trừng Phạt",
     "so": [
      [
       16.0,
       25.0
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Vụ Nổ Nova",
      "lv": 10,
      "tacDung": "Khi đạt được 5 Dấu Ấn Trừng Phạt, kích hoạt Vụ Nổ Thánh, tấn công diện rộng kẻ thù xung quanh với sát thương bằng 920 → 2000% DPS. Tiêu hao 5 Dấu Ấn Trừng Phạt khi kích hoạt Vụ Nổ Thánh",
      "so": [
       [
        920.0,
        2000.0
       ]
      ]
     },
     {
      "ten": "Trừng Phạt Dâng Trào",
      "lv": 10,
      "tacDung": "Mỗi Dấu Ấn Trừng Phạt tăng thêm 2% ATK. Trong khi duy trì 5 Dấu Ấn Trừng Phạt, lượng sát thương CRIT tăng 13 → 40%",
      "so": [
       [
        13.0,
        40.0
       ]
      ]
     }
    ]
   },
   {
    "huong": "Linh mục cao cấp",
    "kyNang": {
     "ten": "Ân Sủng của Ánh Sáng",
     "meta": "hồi 30-22,5s, 10 cấp",
     "lv": 10,
     "tacDung": "Thêm cho quân đồng minh xung quanh lớp màn bảo vệ tương đương 6 → 15% HP tối đa của quân đồng minh. Lớp màn bảo vệ này kéo dài trong 5 → 7,5 giây",
     "so": [
      [
       6.0,
       15.0
      ],
      [
       5.0,
       7.5
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Ánh Sáng Lửa Thánh",
      "lv": 10,
      "tacDung": "Khi thi triển Ân Sủng của Ánh Sáng, thêm Ánh sáng Thanh tẩy cho quân đồng minh xung quanh. Ánh sáng Thanh tẩy làm ATK của quân đồng minh tăng mạnh 5,5 → 10% trong vòng 10 giây.",
      "so": [
       [
        5.5,
        10.0
       ]
      ]
     },
     {
      "ten": "Ánh Sáng của Sự Sống",
      "lv": 10,
      "tacDung": "Khi thi triển Ân Sủng của Ánh Sáng, thêm Ánh sáng Tẩy tủy cho quân đồng minh xung quanh. Ánh sáng Tẩy tủy hồi HP của quân đồng minh mỗi 2%/s trong vòng 10 giây.",
      "so": []
     }
    ]
   }
  ],
  "dong2": [
   {
    "ten": "Ánh Sáng Trừng Phạt",
    "dieuKien": null,
    "lv": 10,
    "tacDung": "ATK kỹ năng Ánh Sáng Thần tăng mạnh 12 → 30%. Trường hợp học kỹ năng Dấu Hiệu Trừng Phạt, khi thi triển Ánh Sáng Thần sẽ tạo ra Dấu Hiệu Trừng Phạt x2",
    "so": [
     [
      12.0,
      30.0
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
      23.0,
      50.0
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
      66.0,
      120.0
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
      16.0,
      25.0
     ]
    ]
   },
   {
    "ten": "Kẻ Sát Quái",
    "dieuKien": "Ngân Giáp Vệ",
    "lv": 10,
    "tacDung": "Khi học Ngân Nhận, sát thương gây cho quái tăng 11 → 20%, sát thương lên quá quỷ và xác sống tăng 14 → 50%",
    "so": [
     [
      11.0,
      20.0
     ],
     [
      14.0,
      50.0
     ]
    ]
   },
   {
    "ten": "Ngọn Lửa Đen",
    "dieuKien": "Hắc Hiệp Sĩ",
    "lv": 10,
    "tacDung": "Khi học Hắc Nhận, ATK kỹ năng Ánh Sáng Thần tăng mạnh 14 → 50%. Thời gian duy trì hiệu ứng tăng sát thương phải nhận tăng 4 giây.",
    "so": [
     [
      14.0,
      50.0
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
      12.0,
      30.0
     ]
    ]
   },
   {
    "ten": "Nắm Đấm Cuồng Nộ",
    "dieuKien": "Thần Phạt",
    "lv": 10,
    "tacDung": "Trong số hiệu ứng kỹ năng của Thiên Thủ Phán Xét, ATK kỹ năng của tấn công bỏ qua Phòng thủ và né tránh tăng mạnh 55 → 100%",
    "so": [
     [
      55.0,
      100.0
     ]
    ]
   },
   {
    "ten": "Kẻ Đoạt Hồn",
    "dieuKien": "Hành Hình",
    "lv": 10,
    "tacDung": "Trong số hiệu ứng Phán Quyết Bóng Tối, ATK kỹ năng của tấn công bỏ qua né tránh và phòng thủ tăng mạnh 23 → 50%",
    "so": [
     [
      23.0,
      50.0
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
     "ten": "Tốc Kích Tối Đa",
     "meta": "10 cấp",
     "lv": 10,
     "tacDung": "Khi tấn công thường, có 25% tỉ lệ thi triển 5 đòn tấn công diện rộng với sát thương bằng 35 → 80% DPS. Tốc Kích Tối Đa bỏ qua DEF của kẻ địch",
     "so": [
      [
       35.0,
       80.0
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Cuồng Kích",
      "lv": 10,
      "tacDung": "ATK kỹ năng Tốc Kích Tối Đa tăng mạnh 16 → 70%",
      "so": [
       [
        16.0,
        70.0
       ]
      ]
     },
     {
      "ten": "Hắc Kích",
      "lv": 10,
      "tacDung": "Có thể thi triển Hắc Kích. Bỏ qua DEF của kẻ địch, tấn công diện rộng 5 lần với sát thương bằng 240 → 600% DPS. [không thể thi triển trong 10 giây sau khi thi triển",
      "so": [
       [
        240.0,
        600.0
       ]
      ]
     }
    ]
   },
   {
    "huong": "Sứ giả Tử thần",
    "kyNang": {
     "ten": "Mistilteinn",
     "meta": "hồi 20 → 15 giây, 10 cấp",
     "lv": 10,
     "tacDung": "Thi triển đòn tấn công diện rộng với sát thương bằng 700 → 2500% DPS. Tạo ra một vùng đất nguyền rủa trong 7 giây, gây hiệu ứng trạng thái làm tăng 6 → 15% sát thương CRIT phải nhận cho kẻ địch trong phạm vi",
     "so": [
      [
       700.0,
       2500.0
      ],
      [
       6.0,
       15.0
      ]
     ]
    },
    "dong7": [
     {
      "ten": "Kẻ Nuốt Lời Nguyền",
      "lv": 10,
      "tacDung": "Khi thi triển Mistilteinn, ATK của người thi triển tăng mạnh 6,5 → 20% trong vòng 7 giây, sát thương phải nhận giảm 5,5 → 10%",
      "so": [
       [
        6.5,
        20.0
       ],
       [
        5.5,
        10.0
       ]
      ]
     },
     {
      "ten": "Vùng Chết Chóc",
      "lv": 10,
      "tacDung": "Trong thời gian duy trì của Mistilteinn, cứ mỗi 1 giây sẽ tấn công diện rộng với sát thương bằng 125 → 350% DPS",
      "so": [
       [
        125.0,
        350.0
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
    "tacDung": "ATK kỹ năng Chém Vòng Cung tăng mạnh 6,5 → 20%",
    "so": [
     [
      6.5,
      20.0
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
      1.0,
      10.0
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
      1.0,
      10.0
     ]
    ]
   }
  ],
  "dong4": [
   {
    "ten": "Xung Kích Kỵ Binh",
    "dieuKien": "Thiết Kỵ",
    "lv": 10,
    "tacDung": "Khi áp dụng Chiến Mã Xung Phong, ATK tăng mạnh 6,5 → 20%",
    "so": [
     [
      6.5,
      20.0
     ]
    ]
   },
   {
    "ten": "Giáp Bóng Đêm",
    "dieuKien": "Ảnh Thương Khách",
    "lv": 10,
    "tacDung": "ATK kỹ năng Ảnh Tập tăng mạnh 6,5 → 20%, và khi thi triển Ảnh Tập sát thương phải nhận của người thi triển giảm 11 → 20% trong 8 giây",
    "so": [
     [
      6.5,
      20.0
     ],
     [
      11.0,
      20.0
     ]
    ]
   },
   {
    "ten": "Xoay Tốc Độ",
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
      10.0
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
      14.0,
      50.0
     ]
    ]
   },
   {
    "ten": "Ngọn Lửa Tối Đa",
    "dieuKien": "Long Kỵ",
    "lv": 10,
    "tacDung": "ATK kỹ năng Long Viêm tăng mạnh 14 → 50%",
    "so": [
     [
      14.0,
      50.0
     ]
    ]
   }
  ]
 }
};
