// Số liệu cân bằng và bảng dữ liệu của game cũ (thi-tran-tho-san, commit 53700e0).
// Trích tự động từ game/index.html, giữ nguyên giá trị. Chỉ để tra cứu khi làm lại, không chạy trực tiếp.
// Bỏ qua (quá lớn/là hình): CMI (7597), LNA (92744)

const KEY='thitran-thosan-v2';

const TW=1400;

const TH=1040;

const ROMAN=['','I','II','III','IV','V'];

const ST=[['hp','HP'],['sat','No đủ'],['mood','Tâm trạng'],['sta','Thể lực'],['atk','ATK'],['def','DEF'],['crit','CRIT'],['cdmg','CRIT DMG'],['aspd','Tốc đánh'],['eva','Né tránh']];

const BASE={hp:5000,sat:100,mood:100,sta:100,atk:150,def:150};

const MK=['hp','sat','mood','sta'];

const MKN={hp:'HP',sat:'No đủ',mood:'Tâm trạng',sta:'Thể lực'};

const MKC={hp:'#4fc35a',sat:'#f0a04b',mood:'#7cc96f',sta:'#4f8fe0'};

const PTC=['#ffffff','#5cc96a','#4f8fe0','#f2c94c','#eb5757'];

const TIERS=[[0,'Bình thường','#8a9199'],[5,'Hiếm','#3fae4f'],[10,'Siêu việt','#2f80ed'],[15,'Anh hùng','#9b51e0'],[20,'Huyền thoại','#e8892f'],[25,'Tối thượng','#e5484d']];

const CLS={war:{n:'Chiến binh',col:'#c0392b',rng:25,b:{hp:.1,def:.1}},arc:{n:'Cung thủ',col:'#2e8b57',rng:120,b:{aspd:.2}},mag:{n:'Pháp sư',col:'#5b4bd6',rng:95,b:{atk:.1}},kni:{n:'Hiệp sĩ',col:'#3b6fb6',rng:25,b:{def:.2}},ass:{n:'Sát thủ',col:'#3a3a48',rng:25,b:{crit:5}}};

const TRAITS=[['Mạnh mẽ',1,{atk:.1},'ATK +10%'],['Chạy nhanh',1,{spd:.1},'Tốc chạy +10%'],['Nhanh nhẹn',1,{aspd:.1},'Tốc đánh +10%'],['Thông thái',1,{eva:3},'Né tránh +3%'],['Nhạy bén',1,{crit:3},'CRIT +3%'],['Nhà lãnh đạo',1,{},'Cả đội +5% sát thương và chịu đòn ở Ngục'],['Năng động',1,{staD:-.2},'Thể lực tiêu hao −20%'],['Gầy còm',1,{satD:-.2},'No đủ tiêu hao −20%'],['Lạc quan',1,{moodD:-.2},'Tâm trạng tiêu hao −20%'],['Anh dũng',1,{atk:.07,aspd:.07,spd:.07},'ATK, tốc đánh, tốc chạy +7%'],['Giàu có',1,{gold:.2},'Vàng từ quái +20%'],['Anh hùng thép',1,{taken:-.1},'Sát thương nhận −10%'],
 ['Yếu ớt',0,{atk:-.1},'ATK −10%'],['Chậm chạp',0,{spd:-.1},'Tốc chạy −10%'],['Kém nhạy bén',0,{aspd:-.1},'Tốc đánh −10%'],['Lề mề',0,{eva:-3},'Né tránh −3%'],['Ngốc nghếch',0,{crit:-3},'CRIT −3%'],['Gánh nặng',0,{},'Cả đội −5% sát thương và chịu đòn ở Ngục'],['Mắt thâm',0,{staD:.2},'Thể lực tiêu hao +20%'],['Thừa cân',0,{satD:.2},'No đủ tiêu hao +20%'],['Bi quan',0,{moodD:.2},'Tâm trạng tiêu hao +20%']];

const SKD={
 war:[{n:'Chém xoáy',cd:8,d:f=>pc(150*f)+'% ATK lên mọi quái quanh mình'},{n:'Da thép',d:f=>'HP dưới 30% thì DEF +'+pc(30*f)+'%'},{n:'Cuồng chiến',cd:45,d:f=>p1(10*f)+' giây ATK +'+pc(30*f)+'%, tốc đánh +'+pc(20*f)+'%'}],
 arc:[{n:'Tên ba mũi',cd:8,d:f=>'Bắn 3 quái gần nhất, mỗi mũi '+pc(120*f)+'% ATK'},{n:'Mắt ưng',d:f=>'Tầm đánh +'+pc(20*f)+', CRIT +'+p1(5*f)+'%'},{n:'Mũi tên xuyên',cd:20,d:f=>pc(400*f)+'% ATK lên 1 mục tiêu'}],
 mag:[{n:'Cầu lửa',cd:6,d:f=>pc(200*f)+'% ATK, quái xung quanh nhận 60% số đó'},{n:'Tàn lửa',d:f=>'Đòn thường có '+pc(20*f)+'% gây thêm '+pc(50*f)+'% ATK lan ra xung quanh'},{n:'Bão băng',cd:30,d:f=>pc(300*f)+'% ATK lên một vùng, quái trúng −'+pc(Math.min(60,30*f))+'% tốc đánh trong '+p1(5*f)+' giây'}],
 kni:[{n:'Khiêu khích',cd:15,d:f=>'Quái trong bán kính 80 phải đánh Hiệp sĩ trong '+p1(6*f)+' giây'},{n:'Khiên chắn',d:f=>pc(20*f)+'% cơ hội chặn một nửa sát thương của một đòn'},{n:'Thành trì',cd:40,d:f=>p1(8*f)+' giây bản thân nhận ít hơn '+pc(50*(1+.4*(f-1)))+'% sát thương, đồng đội ở gần DEF +'+pc(20*f)+'%'}],
 ass:[{n:'Đâm xuyên',cd:7,d:f=>pc(250*f)+'% ATK, đòn này CRIT +'+pc(30*f)+'%'},{n:'Sát ý',d:f=>'Mỗi lần chí mạng tốc đánh +'+pc(10*f)+'% trong '+p1(3*f)+' giây, cộng dồn tối đa 3 lần'},{n:'Liên thương',cd:25,d:f=>'5 nhát trong 2 giây, mỗi nhát '+pc(80*f)+'% ATK'}]};

const NAMES=['An','Bình','Châu','Dũng','Giang','Hà','Khoa','Lam','Minh','Ngân','Phong','Quân','Sơn','Tâm','Uyên','Vy','Yến','Khải','Linh','Tú','Hải','Nhi','Đạt','Thảo','Kiên','Mai','Trung','Hưng','Ly','Nam','Oanh','Phúc','Quế','Thắng','Vũ','Xuân'];

const HCKC=['#1d1a1c','#3d2716','#6e3b1e','#93643a','#e0bd62','#e6e2d8','#b3242a','#cc6a2c','#8f9096','#2a3a6e'];

const HCKN=['Đen','Nâu sẫm','Hạt dẻ','Nâu nhạt','Vàng','Bạch kim','Đỏ','Cam','Xám','Xanh than'];

const VRP=1/200;

const VRHP=5;

const VRD=3;

const FMB=.1;

const SKN=['light','light','amber','olive','taupe','bronze','brown'];

const HCK=['black','dark_brown','chestnut','light_brown','blonde','platinum','red','ginger','gray','navy'];

const HIMG={};

const HSH={};

const GSL=['pant','arm','belt','glv','helm','wpn'];

const GIMG={};

const ZHUE={3:235,4:165};

const HAIR=['#2b1d14','#6b3e1f','#d9a441','#8a2b2b','#e8e1d4','#3b3f6b'];

const ZONES=[
 {n:'Rừng Sương',lv:'1–30',y0:427,y1:640,hp:1400,atk:48,def:50,xp:75,g:30,tax:6,c1:'#3c7d44',c2:'#2f6b3a',mons:[['Slime','#6fd16a','slime'],['Hoa ăn thịt','#e0a030','flower']]},
 {n:'Đầm Lầy',lv:'31–60',y0:213,y1:427,hp:1850,atk:130,def:65,xp:210,g:60,tax:12,c1:'#4b5e3d',c2:'#3a4a33',mons:[['Sâu đầm lầy','#c89a78','worm'],['Hồn ma','#e8f0b0','ghost']]},
 {n:'Núi Lửa',lv:'61–100',y0:0,y1:213,hp:2300,atk:250,def:80,xp:450,g:90,tax:18,c1:'#5e2f25',c2:'#41201b',mons:[['Bọ lửa','#ff7a2f','beetle'],['Golem dung nham','#d2502a','golem']]}];

const MT=[{p:'',hp:1,atk:1,xp:1,g:1,tx:1,col:'#ffffff',sz:1},{p:'Tinh anh ',hp:10,atk:2.5,xp:10,g:10,tx:3,col:'#ffd45a',sz:1.4},{p:'Thủ lĩnh ',hp:100,atk:6,xp:50,g:50,tx:10,col:'#ff5a4f',sz:2}];

const BLD={tree:{n:'Cây Thế Giới',x:1100,y:262},hall:{n:'Hội quán',x:1100,y:462,c:'#8e3b2f',big:1},train:{n:'Khu tập luyện',x:322,y:655},
 food:{n:'Quán ăn',x:540,y:570,c:'#d27a2c'},eq:{n:'Shop trang bị',x:790,y:670,c:'#8a5a2b'},shop:{n:'Tiệm thuốc',x:1410,y:670,c:'#c0392b'},tavern:{n:'Quán rượu',x:1610,y:570,c:'#7a3e8e'},
 inn:{n:'Nhà trọ',x:575,y:772,c:'#3f7fbf'},smith:{n:'Lò rèn',x:1570,y:790,c:'#4f565e'},market:{n:'Chợ',x:1780,y:680,c:'#c49a2c'},temple:{n:'Điện thờ',x:832,y:400,c:'#2a9d8f'},
 altar:{n:'Thánh đàn',x:910,y:990},aca:{n:'Học viện',x:1400,y:395,c:'#2d5f9e'},board:{n:'Bảng tin làng',x:1290,y:990}};

const SVC={temple:['hp',.01],food:['sat',.3],tavern:['mood',.3],inn:['sta',.1]};

const NEEDB={hp:'temple',sat:'food',mood:'tavern',sta:'inn'};

const DA=1100;

const DB=660;

const FOUNT={x:1100,y:660,sc:0};

const OFF=[[1100,0],[0,660],[1100,1320],[2200,660],[4700,700],[4700,1700]];

const WW=4400;

const WH=2640;

const GT={1:{x:550,y:990},2:{x:1100,y:1320},3:{x:1650,y:990},4:{x:550,y:330}};

const GTi={1:{x:682,y:911},2:{x:1100,y:1140},3:{x:1518,y:911},4:{x:682,y:409}};

const GZ={1:{x:1650,y:330},2:{x:1100,y:0},3:{x:550,y:330},4:{x:500,y:700}};

const GZi={1:{x:1490,y:445},2:{x:1100,y:190},3:{x:710,y:445},4:{x:500,y:580}};

const VGT={x:1100,y:205};

const VGP={x:1100,y:212};

const VGO={x:1075,y:320};

const VGW={x:3300,y:865};

const BOSSP={x:500,y:360};

const TM=[1.55,1.05,2,1.4,1.2,1.05];

const DLY=[20,20,30,30,40,50,100];

const POT=25;

const AWC=[5000,10000,15000,20000,25000];

const TRC=[2500,5000,7500,10000,12500];

const REQ=[1,2,3,4,10];

const ACAC=[5000,20000,80000,320000];

const MCD=2;

const DGW=1000;

const DGH=640;

const CAVE={x:1690,y:600};

const CAVEP={x:1690,y:610};

const DGO={x:1685,y:655};

const DGOi={x:1360,y:606};

const DGI={x:60,y:430};

const DGIi={x:170,y:430};

const CAVEW={x:1100+1690,y:1320+600};

const MAT=[[['Gel slime','Nhân slime','Màng slime'],['Nhựa hoa độc','Cánh hoa độc','Rễ hoa độc']],[['Vỏ sâu','Răng sâu','Tơ sâu'],['Vải hồn ma','Tinh chất ma','Tro hồn ma']],[['Vỏ bọ lửa','Hạt lửa','Cánh bọ lửa'],['Đá dung nham','Lõi golem','Mảnh đá golem']]];

const ZADJ=['Sương','Đầm Lầy','Dung Nham','Ngục Sâu','Hư Không'];

const SLOTS=[['wpn','Vũ khí'],['helm','Mũ'],['arm','Giáp'],['pant','Quần'],['glv','Găng tay'],['nek','Dây chuyền'],['ring','Nhẫn'],['belt','Đai']];

const WPN={war:'Kiếm',arc:'Cung',mag:'Trượng',kni:'Khiên',ass:'Thương'};

const MAIN={wpn:['atk',[100,150,300],[900,1350,2700]],arm:['def',[50,75,150],[750,1125,2250]],nek:['hp',[800,1200,2400],[600,900,1800]]};

const CAT={wpn:['Vũ khí',['wpn']],armor:['Giáp',['helm','arm','pant','glv']],jew:['Trang sức',['nek','ring','belt']]};

const QL=[['Rất kém',.75,'#8a9199',10],['Kém',.9,'#b9c0c7',20],['Thường',1,'#3fae4f',45],['Hiếm',1.1,'#2f80ed',20],['Tuyệt phẩm',1.25,'#b04fe0',5]];

const SB={atk:['ATK',15,30],aspd:['Tốc đánh',10,20],crit:['CRIT',10,15],cdmg:['CRIT DMG',30,35],eva:['Né tránh',10,15],ls:['Hút máu',10,20],
 hp:['HP',15,25],def:['DEF',15,25],dr:['Tỉ lệ giảm 25% sát thương',15,20],spd:['Tốc chạy',10,20],moodD:['Giảm hao tâm trạng',10,20],satD:['Giảm hao no đủ',10,20],staD:['Giảm hao thể lực',10,20],
 boss:['Sát thương lên boss',30,45],x3:['Đòn thường kế tiếp ×3',15,25],tf:['Tỉ lệ biến hình',10,15],ign:['Bỏ qua DEF quái',35,50],
 cdr:['Giảm hồi chiêu',5,10],skd:['Sát thương kỹ năng',20,35],nmd:['Sát thương lên quái thường',20,30],rgn:['Hồi HP mỗi 10 giây',10,20],thn:['Phản sát thương',20,40],bdr:['Giảm sát thương từ boss',10,20],gold:['Vàng nhận thêm',10,20],xp:['Kinh nghiệm nhận thêm',10,20]};

const SUBA=['atk','aspd','crit','cdmg','eva','ls'];

const SUBJ=[...SUBA,'hp','def','dr','spd','moodD','satD','staD'];

const SUBW=[...SUBA,'boss','x3','tf','skd','nmd','ign'];

const SUBR=[...SUBJ,'rgn','thn','bdr'];

const SUBK=[...SUBJ,'cdr','skd','gold','xp'];

const NSUB=[[1,1],[1,2],[2,3],[3,4],[4,5],[5,5]];

const TFN={war:'Huyết Chiến',arc:'Ưng Thần',mag:'Nguyên Tố',kni:'Thánh Giáp',ass:'Bóng Ma'};

const TFD={war:['Bán kính +50%','Kích hoạt khi HP dưới 50%','Hút máu +10% khi đang cuồng chiến'],arc:['Bắn 5 mũi','CRIT thêm +10%','Trúng mọi quái trên đường bắn'],mag:['Thêm 1 quả cầu lửa vào quái khác','Tỉ lệ ×2','Thời gian làm chậm ×2'],
 kni:['Quái bị khiêu khích −20% ATK','Tỉ lệ chặn ×2','Đồng đội ở gần cũng được giảm sát thương'],ass:['Luôn chí mạng','Cộng dồn tối đa 5 lần','8 nhát']};

const RC={wpn:[6,6,6,6,2,2],arm:[6,6,5,5,2,1],pant:[5,5,5,5,1,2],glv:[5,5,4,4,1,1],nek:[5,5,5,5,2,1],ring:[5,5,4,4,1,1]};

const RCT=[1,1.5,2,3,4,6];

const UPG=['food','tavern','inn','temple','market','smith','eq','aca'];

const RITE=[['Hy Sinh','🕊️',[5,10,15],v=>v+'% khi bị đánh thành miễn nhiễm 1 giây'],['Công Lý','⚖️',[10,20,30],v=>'+'+v+'% sát thương lên quái'],['Danh Dự','🛡️',[10,20,30],v=>'−'+v+'% sát thương phải chịu'],['Trắc Ẩn','💗',[20,35,50],v=>'+50% sát thương khi HP dưới '+v+'%'],['Tâm Linh','🔯',[10,20,30],v=>'chí mạng có '+v+'% hồi 25% HP (hồi chiêu 4 giây)']];

const WMAX=51;

const MDC=[1];

const ZLM=.86;

const BUFF=[['def','Thuốc giáp','DEF +20%'],['rage','Thuốc cuồng nộ','Tốc đánh +15%'],['luck','Thuốc may mắn','Tỉ lệ rơi nguyên liệu ×1,2']];

const ITM={evx:['Kẹo Gậy','Quà sự kiện Giáng sinh: đổi quà ở Hội quán khi có sự kiện',0,'🍬'],evt:['Lì Xì','Quà sự kiện Tết: đổi quà ở Hội quán khi có sự kiện',0,'🧧'],evm:['Bánh Nướng','Quà sự kiện Trung thu: đổi quà ở Hội quán khi có sự kiện',0,'🥮'],bdg:['Huy hiệu Thử thách','Nhận khi qua tầng '+5+' Thử thách tuần ở Ngục Sâu. 5 huy hiệu đổi 1 Đai Ngục Sâu (Hiếm trở lên)',0,'🎖️'],vd:['Tinh chất biến dị','Nhuộm lại màu tóc một thợ săn (Quản lý → Nhuộm tóc). Rơi từ quái Biến dị',0,'🎨'],dk:['Chìa khóa Ngục','Vào Ngục Sâu 1 lượt',0,'🗝️'],ens:['Đá cường hóa','Cường hóa trang bị',0,'🔷'],prot:['Bùa bảo hộ','Cường hóa thất bại không tụt cấp',20,'🧿'],tp:['Thuốc tính cách','Đổi tính cách ngẫu nhiên',30,'🧪'],tp2:['Thuốc tính cách cao cấp','Đổi sang tính cách tốt',100,'⚗️'],bkH:['Sách triệu hồi Anh hùng','Triệu hồi 15–19 điểm',150,'📘'],bkL:['Sách triệu hồi Huyền thoại','Triệu hồi 20–24 điểm',400,'📙'],bkU:['Sách triệu hồi Tối thượng','Triệu hồi 25–30 điểm',0,'📕'],bp:['Bí Pháp','Học Bí Pháp ở Học viện',0,'📖'],j2r:['Lệnh Hoàn Nghề','Chọn lại nghề 2, hoàn Hắc Linh',0,'📜'],ups:['Đá Nâng Cấp','Nâng 1 bậc sao trang bị',10,'⬆️'],ct:['Cổ Thư','Nâng kỹ năng nghề 3',0,'📜'],akx:['Ấn Ký Vạn Năng','Thay mọi Ấn Ký nghề 3',0,'🌟'],j3r:['Lệnh Hoàn Nghề 3','Bỏ nghề 3, hoàn Cổ Thư',0,'📃'],th1:['Đá Thần I','Lên Thần I',0,'🔱'],th2:['Đá Thần II','Lên Thần II',0,'🔱'],th3:['Đá Thần III','Lên Thần III',0,'🔱'],th4:['Đá Thần IV','Lên Thần IV',0,'🔱'],th5:['Đá Thần V','Lên Thần V',0,'🔱'],dks:['Đá Bóng Tối','+5% tỉ lệ nâng cấp',0,'🌘'],vtr:['Nước Mắt Hư Không','Mở tiềm ẩn đồ 5★',60,'💧'],hop:['Đá Hy Vọng','+10% tỉ lệ mở tiềm ẩn',0,'🍀'],wbc0:['Rương Kim Thạch','Rương boss tuần: 10–20 đá quý và 1 vật phẩm, 15% ra Lõi Kim Thạch',0,'🎁'],wbc1:['Rương Hộ Bảo','Rương boss tuần: 10–20 đá quý và 1 vật phẩm, 15% ra Lõi Hộ Bảo',0,'🎁'],wbc2:['Rương Thư Khố','Rương boss tuần: 10–20 đá quý và 1 vật phẩm, 15% ra Lõi Thư Khố',0,'🎁'],wbc3:['Rương Nham Cổ','Rương boss tuần: 10–20 đá quý và 1 vật phẩm, 15% ra Lõi Nham Cổ',0,'🎁'],wc0:['Lõi Kim Thạch','Rơi từ Rương Kim Thạch. Rèn vũ khí bậc 6 dòng Kim Thạch',0,'🟡'],wc1:['Lõi Hộ Bảo','Rơi từ Rương Hộ Bảo. Rèn vũ khí bậc 6 dòng Hộ Bảo',0,'🟢'],wc2:['Lõi Thư Khố','Rơi từ Rương Thư Khố. Rèn vũ khí bậc 6 dòng Thư Khố',0,'🔵'],wc3:['Lõi Nham Cổ','Rơi từ Rương Nham Cổ. Rèn vũ khí bậc 6 dòng Nham Cổ',0,'🔴']};

const J2={war:[{n:'Song Kiếm Khách',s:'Song Thủ Kiếm',d:L=>'Mỗi đòn thường có thêm 1 đòn tay trái gây '+j2n(j2v(30,80,L))+'% sát thương'},
  {n:'Huyết Ma',s:'Vòng Tử Khí',cd:15,d:L=>j2n(j2v(950,2400,L))+'% DPS lên 1 mục tiêu, bỏ qua né tránh; hồi HP bằng '+j2n(j2v(60,120,L))+'% sát thương gây ra'},
  {n:'Cuồng Chiến Sĩ',s:'Búa Nghiền Đất',d:L=>'Đòn thường có '+j2n(j2v(15,30,L))+'% tỉ lệ nện đất: '+j2n(j2v(40,100,L))+'% DPS lên cả vùng, bỏ qua DEF'}],
 arc:[{n:'Ưng Nhãn',s:'Vạn Tiễn',cd:20,d:L=>'Mưa tên 5 đợt lên cả vùng, mỗi đợt '+j2n(j2v(140,280,L))+'% DPS'},
  {n:'Thần Xạ',s:'Xuyên Tâm Tiễn',cd:15,d:L=>j2n(j2v(1050,2650,L))+'% DPS lên 1 mục tiêu, bỏ qua né tránh, choáng 2,5 giây'},
  {n:'Linh Cung Sư',s:'Gọi Chu Tước',d:L=>'Đòn thường có 35% tỉ lệ gọi Chu Tước: '+j2n(j2v(200,500,L))+'% DPS, quái trúng nhận thêm '+j2n(j2v(3.5,15,L))+'% sát thương trong 3 giây. Chờ 2 giây giữa hai lần'}],
 mag:[{n:'Đạo Trưởng',s:'Băng Phong Bão',cd:20,d:L=>'3 đợt lên cả vùng, mỗi đợt '+j2n(j2v(250,450,L))+'% DPS; quái trúng −50% tốc đánh trong 3 giây'},
  {n:'Tà Thuật Sư',s:'Thạch Nguyền',cd:15,d:L=>j2n(j2v(950,2400,L))+'% DPS lên 1 mục tiêu, bỏ qua né tránh, hóa đá '+j2n(j2v(2,4.5,L))+' giây'},
  {n:'Viêm Đế',s:'Hỏa Vũ Thiên Thạch',cd:20,d:L=>'Thiên thạch gây '+j2n(j2v(1017,1800,L))+'% DPS lên cả vùng'}],
 kni:[{n:'Thánh Kỵ Sĩ',s:'Thánh Ân',cd:20,d:L=>'Khi HP dưới 50%: miễn nhiễm sát thương và hồi '+j2n(j2v(6,12,L))+'% HP mỗi giây trong '+j2n(j2v(3,6,L))+' giây'},
  {n:'Ngân Giáp Vệ',s:'Ngân Nhận',d:L=>'ATK +'+j2n(j2v(10,30,L))+'%. Khiêu khích đánh thêm 1 đòn gây '+j2n(j2v(25,60,L))+'% sát thương'},
  {n:'Hắc Hiệp Sĩ',s:'Hắc Nhận',d:L=>'Đòn thường lan '+j2n(j2v(10,30,L))+'% sát thương ra quái xung quanh. Quái bị Khiêu khích nhận thêm '+j2n(j2v(3.3,12,L))+'% sát thương trong 4 giây'}],
 ass:[{n:'Thiết Kỵ',s:'Chiến Mã Xung Phong',d:L=>'Cưỡi chiến mã. Sát thương phải nhận −'+j2n(j2v(8.4,20,L))+'%. Đâm xuyên đánh thêm 1 đòn gây '+j2n(j2v(25.2,60,L))+'% sát thương'},
  {n:'Ảnh Thương Khách',s:'Ảnh Tập',cd:15,d:L=>j2n(j2v(1050,2500,L))+'% DPS lên 1 mục tiêu, bỏ qua né tránh, choáng 2,5 giây'},
  {n:'Thương Thánh',s:'Toàn Phong Thương',d:L=>'Đòn thường có 25% tỉ lệ xoáy thương 2 giây: mỗi 0,4 giây gây '+j2n(j2v(12,40,L))+'% DPS lên cả vùng, bỏ qua DEF. Chờ 2 giây giữa hai lần'}]};

const HLU=100000;

const HLR=100;

const J3={mag:[{n:'Triệu Linh Sư',s:'Linh Thú Song Hành',d:L=>'Linh thú lặp lại Cầu lửa, Bão băng và kỹ năng nghề 2 của chủ với 100% xác suất, gây '+j2n(j2v(50,100,L))+'% sát thương gốc'},
  {n:'Ma Hóa Sư',s:'Hóa Thân Dạ Quỷ',d:L=>'Hóa thân Dạ Quỷ: ATK +'+j2n(j2v(15,45,L))+'%, đòn thường thành cận chiến, thời gian làm chậm của Bão băng ×2, quái xung quanh −'+j2n(j2v(13.4,25,L))+'% ATK'},
  {n:'Mộng Yểm Sư',s:'Mộng Yểm Kinh Hồn',cd:15,d:L=>'Gây '+j2n(j2v(550,1300,L))+'% DPS lên quái quanh mục tiêu, quái trúng đòn hoảng loạn (bỏ chạy, không đánh) '+j2n(j2v(1.1,4,L))+' giây'}],
 war:[{n:'Chiến Tướng',s:'Hiệu Lệnh Xung Trận',cd:20,d:L=>'Đồng đội ở gần +'+j2n(j2v(13.4,25,L))+'% ATK trong 10 giây (không cộng dồn)'},
  {n:'Kiếm Khí Sư',s:'Kiếm Khí Phi Không',d:L=>'ATK +'+j2n(j2v(15,45,L))+'%, đòn thường thành đánh xa, '+j2n(j2v(15.2,50,L))+'% bỏ qua 50% DEF và né tránh'},
  {n:'Cuồng Phong',s:'Lốc Xoáy Thép',cd:20,d:L=>'Trong 3 giây, mỗi 0,25 giây gây '+j2n(j2v(50,90,L))+'% DPS lên quái xung quanh, bỏ qua 50% DEF'}],
 arc:[{n:'Du Ca',s:'Khúc Ca An Bình',d:L=>'Mỗi 5 giây đồng đội ở gần hồi '+j2n(j2v(1.65,6,L))+'% HP, No đủ và Tâm trạng (không cộng dồn)'},
  {n:'Độc Xạ',s:'Bình Độc Khói Mù',cd:20,d:L=>'Trong 7 giây, mỗi 0,5 giây gây '+j2n(j2v(72,110,L))+'% DPS diện rộng, bỏ qua né tránh và 50% DEF; quái trúng −'+j2n(j2v(10,25,L))+'% né tránh và ATK (không cộng dồn)'},
  {n:'Huyền Xạ',s:'Huyền Tiễn',d:L=>'ATK +'+j2n(j2v(15.2,40,L))+'%, đòn thường và liên đòn có '+j2n(j2v(15.2,50,L))+'% bỏ qua né tránh và 50% DEF'}],
 kni:[{n:'Hộ Vệ',s:'Kết Giới Hộ Thân',cd:20,d:L=>'Trong 10 giây, đồng đội ở gần nhận ít hơn '+j2n(j2v(13.4,25,L))+'% sát thương (không cộng dồn)'},
  {n:'Thần Phạt',s:'Thiên Thủ Phán Xét',d:L=>'Mỗi 3 giây đánh quái xung quanh bằng 2 lần DPS, '+j2n(j2v(9.7,30,L))+'% bỏ qua 50% DEF và né tránh'},
  {n:'Hành Hình',s:'Phán Quyết Bóng Tối',cd:25,d:L=>'Trong 10 giây: nhận ít hơn 25% sát thương, ATK +'+j2n(j2v(30,70,L))+'%, mỗi giây '+j2n(j2v(20.5,35,L))+'% đánh thêm 200% DPS bỏ qua 50% DEF và né tránh'}],
 ass:[{n:'Phá Trận Thương',s:'Xuyên Tâm Thương',cd:15,d:L=>j2n(j2v(940,2100,L))+'% DPS diện rộng; mỗi quái trúng giảm '+j2n(j2v(4.2,10,L))+'% sát thương phải nhận (tối đa 3 lần, 10 giây)'},
  {n:'Vong Linh Thương',s:'Ám Hồn Thương',cd:15,d:L=>j2n(j2v(970,2500,L))+'% DPS bỏ qua né tránh, quái hoảng loạn '+j2n(j2v(1.1,4,L))+' giây'},
  {n:'Long Kỵ',s:'Long Viêm',cd:20,d:L=>'Trong 2 giây, mỗi 0,4 giây gây '+j2n(j2v(207,600,L))+'% DPS diện rộng; lúc phun lửa không bị ngắt và nhận ít hơn 30% sát thương'}]};

const AKN=5;

const VS=0;

const ZOOM=1;

const CS=0;

const SETN=['Rừng','Đầm lầy','Núi lửa','Ngục Sâu'];

const SETD=[[['hp',.1,'HP'],['aspd',.1,'tốc đánh']],[['def',.1,'thủ'],['ls',10,'hút máu']],[['atk',.1,'công'],['cdmg',20,'sát thương chí mạng']],[['dr',.1,'sát thương nhận'],['ldm',.15,'sát thương lên Thủ lĩnh và boss']]];

const SETS=['wpn','arm','pant','glv','nek','ring'];

const BP=[['sat','No đủ','No đủ tối đa',.3,'%'],['mood','Tâm trạng','Tâm trạng tối đa',.3,'%'],['sta','Thể lực','Thể lực tối đa',.3,'%'],['hp','Sinh lực','HP',.15,'%'],['atk','Sức mạnh','ATK',.15,'%'],['def','Kiên cố','DEF',.15,'%'],['crit','May mắn','CRIT',.1,' điểm %'],['aspd','Nhanh nhẹn','Tốc đánh',.1,'%'],['eva','Tránh né','Né',.1,' điểm %'],['spd','Đi bộ','Tốc chạy',.25,'%'],['cd1','Kỹ năng 1','Hồi chiêu kỹ năng 1',-.1,'%'],['cd2','Kỹ năng 2','Hồi chiêu kỹ năng 2',-.1,'%'],['ksat','Kiểm soát No đủ','Tiêu hao no đủ',-.3,'%'],['kmood','Kiểm soát Tâm trạng','Tiêu hao tâm trạng',-.3,'%'],['ksta','Kiểm soát Thể lực','Tiêu hao thể lực',-.3,'%']];

const BPG=[2,4,8,16,36,80];

const SAVEK=['ens','dk','g','skin','hc','id','name','cls','trait','pts','lv','xp','aw','gold','debt','pots','kills','hair','hp','sat','mood','sta','sk','req','bag','eq','buy','bf','az','lock','bp','bpq','j2','j2l','j2p','j2w','j2s','j3','j3l','j3p','j3w','j3s','hl','hlx','pin','cg','kE','kL','lf','lfB','dgD','kV','hm','evK','hats','hat','arT'];

const HML=30;

const HMS=1.5;

const SKIM={};

const FXM={slash:['slash',.75],coil:['drain',1,1],snipe:['crit',.8,1],storm:['blizz',1.6,1],stone:['stone',1],meteor:['meteor',1.1],ward:['shield',1.3],night:['night',1],hand:['smite',1],breath:['breath',1.6],dash:['thrust',.8,1]};

const PXU=2;

const GLN=24;

const EXD=[[30,1,'30 phút'],[120,2,'2 giờ'],[480,4,'8 giờ']];

const EXN=[2,4];

const EXM=20;

const EXR=.05;

const EXK0=3;

const EXP=[['rặng sương mù','cây cổ thụ rỗng ruột','con suối trong vắt','bãi nấm phát sáng'],['vũng bùn sâu','rặng đước già','đầm đom đóm','cây cầu gỗ mục'],['dòng dung nham','miệng hố bốc khói','vách đá nóng rực','hang đá đen']];

const EXT=['{A} dẫn đường băng qua {P}.','{A} và {B} dựng trại nghỉ chân gần {P}.','Cả đoàn chạm trán một bầy {M}, {A} xông lên trước.','{B} phát hiện dấu chân lạ dẫn về phía {P}.','{A} kể chuyện bên đống lửa, {B} cười to đến mức {M} chạy mất.','Trời đổ mưa, cả đoàn trú tạm ở {P}.','{A} bị {M} cắn nhẹ, {B} băng bó giúp.','{B} vẽ lại bản đồ đường đi qua {P}.','{A} canh gác cả đêm, không con {M} nào dám lại gần.','Đoàn đi vòng để tránh một {M} Thủ lĩnh đang ngủ.','{A} và {B} thi xem ai hạ được nhiều {M} hơn.','{B} hái được ít quả rừng, cả đoàn ăn no.'];

const EXLN=[3,5,9];

const MBUF={hp:1.4,atk:2.3,def:1.3,dep:.4,pack:110,flee:3};

const FB=1.3;

const BHP=1200;

const BATK=60;

const RIDEY=16;

const RIDEC=46;

const BPT=5;

const DGB={hp:(1400+1850+2300)/3,atk:(48+130+250)/3,def:(50+65+80)/3,xp:(75+210+450)/3,g:(30+60+90)/3};

const DGK={n:{hp:1.3,atk:1,ae:9,ar:50,am:.8,sz:1,g:1},e:{hp:8,atk:3,ae:6,ar:65,am:1.3,sz:1.4,g:6},w:{hp:25,atk:14,ae:5,ar:85,am:1.6,sz:2,g:30},b:{hp:150,atk:16,ae:4,ar:110,am:2,sz:2.8,g:120}};

const DGTH=[{n:'Hầm Đá',gr:'#1e1c22',fl:['#3b3940','#36343b','#403e45','#38363d'],wa:['#2b2930','#312e36','#27252c'],pil:'#4a4650',gl:'255,160,60',ru:'#ff5a4a'},{n:'Hang Rêu',gr:'#18201b',fl:['#33403a','#2f3b35','#38463f','#2c3832'],wa:['#26302a','#2b362f','#222b25'],pil:'#45524a',gl:'200,255,140',ru:'#7dff8a'},{n:'Lò Dung Nham',gr:'#1f1513',fl:['#3b2b27','#362622','#41302b','#33231f'],wa:['#2e211e','#352622','#2a1d1a'],pil:'#4d3a33',gl:'255,120,40',ru:'#ff8a3d'},{n:'Động Băng',gr:'#18202a',fl:['#3a4a5a','#354554','#40525f','#33424f'],wa:['#2a3644','#303d4c','#26313d'],pil:'#55697c',gl:'150,210,255',ru:'#8fe3ff'},{n:'Vực Hư Không',gr:'#17121f',fl:['#2f2740','#2b243b','#352c47','#292137'],wa:['#241d31','#2a2238','#201a2c'],pil:'#463a5c',gl:'200,120,255',ru:'#c77dff'}];

const DGM=[['Hồn ngục','#bfc8ff','ghost'],['Bọ hang','#9a8cff','beetle']];

const DGT=[2,4,6,11,17];

const DGTK={kni:5,war:2,r:110,p:3,kr:.75,bk:.2};

const DGTR=[TRAITS.findIndex(t=>t[0]=='Nhà lãnh đạo'),TRAITS.findIndex(t=>t[0]=='Gánh nặng')];

const WKR=[['💪 Quái trâu','Quái +50% máu'],['🩸 Không hồi phục','Qua tầng không hồi máu'],['🔥 Quái cuồng nộ','Quái +50% công'],['👥 Đội nhỏ','Tối đa 3 người']];

const WKF=5;

const WKN=5;

const DGHL=.3;

const DGST=.1;

const AWXP=.01;

const OFXP=.25;

const DGPF=10;

const DGSF=15;

const SGRN=.4;

const SGK=2.5;

const SGRH=3;

const SGAA=.6;

const SG2=.5;

const SG2M=1;

const SGN={1:'Tây',2:'Nam',3:'Đông',4:'làng'};

const SGO={1:[-34,21],2:[0,40],3:[34,21],4:[-34,-21]};

const SGWL={1:{x:611,y:953},2:{x:1100,y:1200},3:{x:1589,y:953},4:{x:611,y:367}};

const TWP=[[556,901],[698,987],[1644,901],[1502,987],[556,419],[698,333],[1020,1180],[1180,1180]];

const TWD=[0,120,250,500,900,1500];

const TWC=[3000,10000,40000,160000,640000];

const WRN=['Tây Bắc (cổng làng)','Đông Bắc','Tây Nam, phía cổng Tây','Tây Nam, phía cổng Nam','Đông Nam, phía cổng Đông','Đông Nam, phía cổng Nam'];

const WRZ=[0,2,0,1,2,1];

const WRG=2e4;

const WRM=10;

const WRP=.05;

const AGR=120;

const BGS=2;

const BGD=1.5;

const BGL=.9;

const SCBG=['#2a1f17','#13231c','#2a1d15','#131214','#0b0711','#0c0a0d'];

const SCW=[[2*DA,2*DB],[2*DA,2*DB],[2*DA,2*DB],[2*DA,2*DB],[1000,700],[DGW,DGH]];

const TPX={};

const DNK=566;

const DMX=80;

const DMT=130;

const DMB=80;

const TWK=.86;

const ES=.85;

const BAI=null;

const TGL=[[0,'#fff'],[.35,'#dccfbd'],[.5,'#c9b9a2'],[.65,'#ad9c84']];

const TGRD=2;

const TET={2026:'2026-02-17',2027:'2027-02-06',2028:'2028-01-26',2029:'2029-02-13',2030:'2030-02-03',2031:'2031-01-23',2032:'2032-02-11'};

const TTH={2026:'2026-09-25',2027:'2027-09-15',2028:'2028-10-03',2029:'2029-09-22',2030:'2030-09-12',2031:'2031-10-01',2032:'2032-09-19'};

const SEAN={xmas:['🎄','Giáng sinh'],tet:['🧧','Tết'],moon:['🏮','Trung thu']};

const EVT={xmas:{it:'evx',n:'Người Tuyết Lạc',s:'snowman',c:'#bfe9ff',hat:'Mũ Noel',tt:'Bạn Của Người Tuyết',tc:'#9fdcff'},tet:{it:'evt',n:'Lân Con Nghịch Ngợm',s:'lion',c:'#ff8a7a',hat:'Khăn đỏ ngày Tết',tt:'Người Gặt Lộc Xuân',tc:'#ff7a6a'},moon:{it:'evm',n:'Thỏ Đèn Lồng',s:'rabbit',c:'#ffc46b',hat:'Mặt nạ Trung thu',tt:'Kẻ Rước Đèn',tc:'#ffc46b'}};

const EVP=1/100;

const EVHP=3;

const EVTT=50;

const EVHC=40;

const EVSH=[['ups',5,0],['prot',10,0],['dk',15,5],['bkH',60,1],['pet',80,1]];

const SEAP=[[1005,575],[1195,575]];

const SEAS=[[905,600,1295,600],[905,712,1295,712]];

const BGT=512;

const BGM=72e6;

const OTC=null;

const FZK=[1,1.15,1.3];

const HNF={war:6,arc:13,mag:7,kni:6,ass:8};

const MHT={snowman:48,lion:42,rabbit:48,slime:24,flower:36,worm:40,ghost:38,beetle:24,golem:44,gate:40};

const GLC={};

const TTLQ=[];

const BS=1.3;

const DVW=0;

const MMC=['#6e5643','#2f5a3a','#4b4a2c','#6a2e20','#3d2a58'];

const CMP={"k":"#2a1c12","w":"#fff6e0","b":"#8a5a2b","B":"#5e3a1c","l":"#c48a4a","y":"#f2c94c","Y":"#b8801c","r":"#d24a3a","R":"#8e2a22","g":"#5cb85c","G":"#2f6b3a","u":"#4f8fe0","U":"#2d5f9e","p":"#a070d8","P":"#5e3a8e","s":"#c3c7ce","S":"#6e737c","o":"#ec7a2f","t":"#3aa89a","T":"#1f6b62","c":"#f5dcb8","C":"#c9a57c","m":"#ff9db0"};

const LNL={'':['Hội trưởng ơi, chúng ta bắt đầu nhé!','Có việc gì cần em sắp xếp không?','Em đã sẵn sàng nhận chỉ thị!','Hôm nay chúng ta sẽ làm gì đây?','Mọi thứ đã sẵn sàng, xin cứ tự nhiên!','Hội trưởng muốn điều hành thế nào ạ?','Để em giúp ngài xử lý công việc nhé!','Nào, cùng làm cho thị trấn tốt hơn nhé!'],
 it:['Để em kiểm tra kho đồ nhé!','Hội trưởng muốn sắm hay rèn đồ gì nào?','Đồ đạc đã được sắp xếp gọn gàng rồi ạ!','Cùng xem chúng ta đang có gì nào!'],
 mv:['Hội trưởng muốn ghé thăm nơi nào?','Em sẽ chuẩn bị đường đi ngay!','Đi đâu tiếp theo đây ạ?','Một chuyến đi mới đang chờ chúng ta!'],
 le:['Đã đến lúc nâng cao kỹ năng rồi!','Học thêm một chút, mạnh hơn một chút!','Hội trưởng muốn nghiên cứu điều gì?','Tri thức cũng là sức mạnh đấy ạ!'],
 li:['Đừng quên chăm sóc bản thân nhé!','Một chút nghỉ ngơi cũng rất cần thiết!','Cuộc sống trong hội quán vẫn còn nhiều điều thú vị!','Hội trưởng muốn làm gì để thư giãn nào?'],
 mg:['Để em giúp ngài quản lý hội quán!','Công việc cần được sắp xếp thật tốt!','Hội trưởng muốn điều chỉnh điều gì ạ?','Cùng đưa hội quán ngày càng phát triển nhé!']};

const RHV=['Tuyệt vời! Hôm nay thật đáng mong đợi!','Ha ha! Chuyện nhỏ thôi!','Đúng là một ngày may mắn!','Cảm giác mạnh mẽ thật tuyệt!','Cứ thế này thì chẳng ai cản nổi!','Hôm nay tinh thần lên cao quá!','Lại có thêm chuyện hay để kể rồi!','Không gì khiến tôi chùn bước!','Sảng khoái thật! Đi tiếp thôi!','Thị trấn này ngày càng thú vị!'];

const RHT=['Haiz... cho tôi nghỉ một lát nhé.','Hôm nay đúng là không dễ dàng gì.','Tôi cần chút thời gian để hồi sức.','Chân tay rã rời cả rồi...','Giá mà có một giấc ngủ thật ngon.','Đừng thúc giục tôi lúc này nhé...','Hôm nay vận may không đứng về phía tôi.','Cố thêm chút nữa... chắc sẽ ổn thôi.','Tôi hơi mệt, nhưng vẫn chưa bỏ cuộc.','Mong ngày mai sẽ tốt đẹp hơn.'];

const RHO=['Rõ! Tôi đi ngay đây!','Đã hiểu, cứ giao cho tôi!','Tuân lệnh! Không thành vấn đề!','Được rồi, tôi sẽ xử lý!','Cứ yên tâm, tôi lo được!','Đã rõ! Bắt đầu thôi!','Nhận lệnh! Tôi sẽ không làm ngài thất vọng!','Hiểu rồi, cứ để tôi!','Được! Tôi sẽ hoàn thành sớm nhất có thể!','Rõ ràng rồi! Lên đường thôi!'];

const RHN=['Vậy à... thôi để lần sau nhé.','Hả? Tiếc thật đấy!','Ừm, đành chờ dịp khác vậy.'];

const CMUP={it:'',buy:'it',fg:'it',mv:'',le:'',li:'',mg:'',don:'mg'};

const CALLT=60;

const CK={bp:['📖','học Bí Pháp','aca'],sk:['✨','học kỹ năng','aca'],fg:['⚒️','rèn đồ đang mặc','smith']};

const RSORTS=['Điểm','Nghề','Cấp'];

const SLOTC={wpn:'wpn',helm:'armor',arm:'armor',pant:'armor',glv:'armor',nek:'jew',ring:'jew',belt:'jew'};

const DOLL=[['helm',-90],['nek',-45],['arm',0],['belt',45],['pant',90],['ring',135],['wpn',180],['glv',225]];

const SORTS=['Cấp','Bậc','Nghề','Trạng thái','Sát thương'];

const NQ=[['Triệu hồi thợ săn đầu tiên','Hội quán → Triệu hồi',()=>nqC('sm'),1,'g',30],
 ['Nâng cấp 1 công trình','Xây dựng → chọn công trình → Nâng cấp',()=>Math.max(...UPG.map(lvB))>=2?1:0,1,'o',1000],
 ['Hạ 100 quái','Thợ săn tự đi săn ở các vùng',()=>S.kills,100,'g',30],
 ['Có thợ săn đạt cấp 10','Thợ săn lên cấp khi săn quái',nqLv,10,'o',2000],
 ['Rèn món trang bị đầu tiên','Xây dựng → Lò rèn → Chế tạo',()=>nqC('cf'),1,'prot',1],
 ['Cường hóa 1 món lên +3','Lò rèn → Cường hóa',()=>acVal('en'),3,'ups',1],
 ['Nâng Hội quán lên cấp 2','Hội quán → Nâng cấp',()=>S.hall,2,'g',50],
 ['Hạ 1 quái Thủ lĩnh','Thủ lĩnh xuất hiện ở các vùng săn',()=>nqC('ld'),1,'dk',1],
 ['Có thợ săn đạt cấp 30','Trang bị tốt giúp lên cấp nhanh hơn',nqLv,30,'o',5000],
 ['Vào Ngục Sâu lần đầu','Ngục Sâu mở khi đủ điều kiện, cần Chìa khóa Ngục',()=>nqC('dgE'),1,'gb',100]];

const FCAT={wpn:['Vũ khí',['wpn']],armor:['Giáp',['arm','pant','glv']],jew:['Trang sức',['nek','ring']]};

const ENP=50;

const ENS=[1,1,1,2,2,3,4,5,6,8,10,12,14,16,18,20,23,26,30,35];

const ENC=[[.2,2,0,100],[.3,2,0,100],[.4,3,0,100],[.6,4,0,100],[.8,4,0,100],[1,4,1,90],[1.3,5,2,80],[1.6,5,3,70],[2,6,4,60],[2.5,6,5,50],[3,7,6,40],[4,7,7,35],[5,8,7,30],[6,8,8,25],[7,9,8,20],[8,9,9,15],[9,10,10,12],[10,11,10,10],[11,11,11,7],[12,12,12,5]];

const THN=['I','II','III','IV','V'];

const THG=[5,8,12,16,20];

const THR=[50,40,30,20,10];

const THW=[10,20,25,30,35];

const THP=[.003,.002,.0015,.001,.0005];

const THE=['tổng sát thương','sát thương phải chịu','tổng HP'];

const WXD={rain:{n:'Mưa',i:'🌧️',L:180,d:'thợ săn ngoài bãi đánh chậm 10%, trượt +5%'},fog:{n:'Sương mù',i:'🌫️',L:240,d:'cung thủ, pháp sư tầm đánh −25%; trượt +5%'},storm:{n:'Giông bão',i:'⛈️',L:180,d:'đánh chậm 15%, trượt +8%, hao thể lực +30%, sét đánh −5% HP'}};

const DAYL=1200;

const NIGHT0=840;

const FRN=500;

const RFK=['food','tavern','inn','temple','shop','eq','aca','altar'];

const RFT=3*3600e3;

const RF0=600e3;

const RFC=1000;

const RFB=.02;

const RFM=10;

const RFW=15e3;

const RFP=[[1378,838],[1444,882],[1411,927],[722,838],[656,882],[833,927],[1480,960],[760,960],[1340,900],[690,930]];

const HOFB=[[0,0],[.5,0],[1,0],[1.5,0],[2,1],[3,2]];

const HOFT=[[2,1],[1,.5],[.5,0]];

const HOF={L:[],g:0,d:0,pct:{}};

const HOFP=3600e3;

const TTL=[['🌟 Huyền Thoại Diệt Boss','#ff9a3c',1],['🥇 Đệ Nhất Thị Trấn','#ffd45a'],['🥈 Đệ Nhị Thị Trấn','#d8dde3'],['🥉 Đệ Tam Thị Trấn','#e0a070']];

const REC=[['kills','⚔️','Hạ nhiều quái nhất','Đồ Tể Quái Vật','#e8892f',h=>h.kills||0,fmt],['kE','💠','Hạ nhiều Tinh anh nhất','Kẻ Săn Tinh Anh','#7fc8ff',h=>h.kE||0,fmt],['kL','👑','Hạ nhiều Thủ lĩnh nhất','Khắc Tinh Thủ Lĩnh','#ffd45a',h=>h.kL||0,fmt],
 ['dgD','🕳️','Xuống Ngục sâu nhất','Kẻ Lặn Vực Sâu','#b98cff',h=>h.dgD||0,v=>'bậc '+Math.floor(v/100)+' · tầng '+v%100],['lfB','🛡️','Sống lâu nhất không gục','Bất Khuất','#7dff8a',h=>h.lfB||0,v=>v>=3600?Math.floor(v/3600)+' giờ '+Math.floor(v%3600/60)+' phút':Math.floor(v/60)+' phút'],['cg','💰','Kiếm nhiều vàng nhất','Đại Phú Hộ','#f2b134',h=>h.cg||0,fmt]];

const EVS=[['Tuần Vàng','🪙','Vàng từ quái ×2'],['Tuần Săn Báu','🎁','Tỉ lệ rơi đồ ×2'],['Tuần Học Giả','📚','Phí học kỹ năng −50%'],['Tuần Rèn','🔨','Cường hóa +10% tỉ lệ thành công']];

const DONV=[1e3,1e4,1e5,1e6];

const UPC=[1,2,4,6,10];

const UPR=[90,70,50,35,20];

const SHOP=['ups','vtr','prot','tp','tp2','bkH','bkL'];

const MERON=900;

const MEROFF=2700;

const MER={x:1270,y:595,tx:1270,ty:595,w:0,anim:0,face:-1};

const MERH={id:424242,cls:'mag',eq:{},pts:[0,0,0,0,0,0,0,0]};

const AWM=8*3600;

const KSK=[['Bậc',(a,b)=>b.tier-a.tier||b.q-a.q||b.v-a.v],['Chất lượng',(a,b)=>b.q-a.q||b.tier-a.tier||b.v-a.v],['Chỉ số',(a,b)=>ev(b)-ev(a)],['Mới nhất',(a,b)=>b.id-a.id]];

const TT={tree:'Cây thị trấn',pet:'Thú cưng',board:'Bảng tin làng',dg:'Ngục Sâu',arena:'Đấu Trường',hunters:'Thợ săn',hall:'Hội quán',town:'Xây dựng',store:'Kho thị trấn',shop:'Cửa hàng',daily:'Hằng ngày',ach:'Thành tựu',set:'Cài đặt'};

const ACH=[
 ['kill','Diệt quái','Thị trấn hạ quái',[100,1e3,5e3,2e4,1e5],[10,30,60,120,300]],
 ['el','Săn Tinh anh','Hạ quái Tinh anh',[10,50,200,1e3],[20,50,100,250]],
 ['ld','Diệt Thủ lĩnh','Hạ quái Thủ lĩnh',[1,10,50,200],[30,80,200,500]],
 ['bs','Phá Cửa Vạn Giới','Hạ Kẻ Giữ Cửa Vạn Giới',[1,5,20,50],[50,100,250,500]],
 ['gold','Thị trấn giàu có','Tổng vàng thị trấn kiếm được',[1e4,1e5,1e6,1e7],[10,40,120,400]],
 ['hn','Hội đông người','Số thợ săn trong thị trấn',[5,10,15,20],[20,40,80,150]],
 ['lv','Cao thủ','Cấp cao nhất của một thợ săn',[20,40,60,80,100],[20,40,80,150,300]],
 ['aw','Thức tỉnh','Số lần thức tỉnh',[1,5,15,30],[30,60,120,250]],
 ['st','Đồ quý','Có trang bị đạt số sao',[3,4,5],[20,60,150],v=>v+'★'],
 ['set','Đủ bộ','Một thợ săn mặc đủ bộ 6 món (Mũ, Đai không tính)',[1,2,3],[50,150,400],v=>['','đủ bộ','bộ 4★','bộ 5★'][v]],
 ['bl','Kiến thiết','Tổng cấp các công trình',[10,25,40],[20,60,150]],
 ['tr','Tài năng hiếm','Bậc cao nhất của một thợ săn',[3,4,5],[30,100,300],v=>TIERS[v][1]],
 ['j3','Bậc thầy','Số thợ săn đạt nghề 3',[1,5,10],[50,120,300]],
 ['wd','Vạn giới','Thế giới cao nhất đã mở',[5,10,20],[30,80,200]],
 ['die','Bài học xương máu','Số lần thợ săn gục ngã',[1,10,50],[10,20,40]],
 ['en','Thợ rèn','Có món đồ cường hóa đạt',[5,8,10],[30,80,200],v=>'+'+v],
 ['dd','Chăm chỉ','Số ngày điểm danh',[7,30,100],[30,100,300]],
 ['sg','Giữ thành','Số lần giữ thành (ít hơn 3 quái lọt vào)',[1,10,50,200],[20,50,120,300]],
 ['dg','Chinh phục Ngục','Tổng số tầng Ngục Sâu đã chinh phục (mọi bậc)',[5,15,30,60],[30,60,120,250]]];

const DQP=[['kill','Hạ quái',500,'⚔️'],['el','Hạ quái Tinh anh',10,'💠'],['ld','Hạ Thủ lĩnh',1,'👑'],['sum','Triệu hồi thợ săn',1,'✨'],['sk','Thợ săn học kỹ năng',3,'📚'],['en','Cường hóa thành công',2,'🔨'],['cr','Rèn trang bị',1,'⚒️'],['ex','Trục xuất thợ săn',5,'🚪'],['dg','Vào Ngục Sâu',1,'🗝️',()=>dgOpen()]];

const PETS={wolf:['Sói','🐺','công',[5,10,15]],tur:['Rùa','🐢','thủ',[5,10,15]],owl:['Cú','🦉','tỉ lệ chí mạng',[3,6,9]],cat:['Mèo','🐱','tốc đánh',[5,10,15]],rab:['Thỏ','🐰','tốc chạy',[10,20,30]],pen:['Chim Cánh Cụt','🐧','thủ',[5,10,15]],lxc:['Mèo Lì Xì','🐱','tốc đánh',[5,10,15]],dth:['Thỏ Đèn','🐰','tốc chạy',[10,20,30]]};

const PSEA={xmas:'pen',tet:'lxc',moon:'dth'};

const PEB={pen:'tur',lxc:'cat',dth:'rab'};

const PRR=[['Thường','#cfd6dd',70],['Hiếm','#5aa9ff',25],['Huyền thoại','#ffb02e',5]];

const PEGG=.02;

const PHT=1800e3;

const PDS={wolf:.75,cat:1.15,rab:.8,tur:1.25,owl:1.5,pen:1.05,lxc:1,dth:1};

const TGB=[['💰 Kinh tế',[['g','Vàng nhận',2],['u','Giá nâng công trình',-4],['t','Thuế từ thợ săn',3]]],['⚔️ Chiến đấu',[['a','Công toàn thị trấn',1],['d','Thủ toàn thị trấn',1],['x','Kinh nghiệm',3]]],['🏡 Sinh hoạt',[['s','Hồi thể lực',5],['n','Hao no đủ và tâm trạng',-3],['r','Ô Phòng chờ',1,3]]]];

const TGC=5;

const TGU=3;

const RMB=50;

const PLS={wolf:'10% đòn thường gọi sói cắn thêm, gây 50% sát thương',tur:'Mỗi 20 giây chặn hoàn toàn 1 đòn',owl:'Nhận ít hơn 50% sát thương từ đòn đập boss tuần và chiêu diện rộng',cat:'Hạ quái: 10% nhặt thêm 1 nguyên liệu',rab:'Hạ quái: +30% tốc đánh trong 3 giây'};

const PLW=[.1,.5];

const PLT=20;

const PLO=.5;

const PLC=.1;

const PLR=[.3,3];

const WBS=[['Golem Kim Thạch','golem',45],['Bọ Giáp Hộ Bảo','beetle',110],['Oan Hồn Thư Khố','ghost',200],['Sâu Dung Nham Cổ','worm',330]];

const WBN=['Kim Thạch','Hộ Bảo','Thư Khố','Nham Cổ'];

const WBCH=[[15,'core'],[30,'ups'],[35,'ens'],[20,'prot']];

const WBXC=.05;

const WBSL=6;

const WBSK=3;

const WBSW=1.5;

const WBSR=130;

const WBX=300;

const WBT=180;

const WBW=240;

const WBR=1800e3;

const UQ={war:[['Bất Khuất',20,40,'Máu dưới 30%: +{v}% công và hút máu'],['Chém Xoáy',15,25,'{v}% đòn thường chém lan quanh mình, gây 60% sát thương'],['Nộ Kỹ',10,20,'Kỹ năng hồi chiêu nhanh hơn {v}%'],['Thiêu Đốt',10,20,'Đòn đánh đốt quái 3 giây, mỗi giây {v}% công']],
 kni:[['Khiên Gai',10,20,'Phản {v}% sát thương nhận vào'],['Hộ Vệ',5,10,'Đồng đội đứng gần giảm {v}% sát thương nhận'],['Thánh Quang',5,10,'Mỗi 10 giây hồi {v}% máu cho đồng đội gần'],['Giáp Lửa',15,30,'Quái đánh trúng bị đốt 3 giây, mỗi giây {v}% thủ']],
 arc:[['Tên Xuyên',20,30,'{v}% mũi tên xuyên trúng thêm 1 quái'],['Mắt Thợ Săn',10,20,'Quái do người này hạ rơi thêm {v}% nguyên liệu'],['Mưa Tên',50,80,'Mỗi 8 giây bắn thêm 3 mũi, mỗi mũi {v}% sát thương'],['Tên Lửa',15,25,'{v}% mũi tên nổ lan, gây 50% sát thương']],
 mag:[['Lá Chắn Phép',10,20,'Mỗi 15 giây nhận khiên bằng {v}% máu tối đa'],['Tràn Năng',15,25,'Sát thương tăng theo máu quái đã mất, tối đa +{v}%'],['Vọng Âm',15,25,'{v}% kỹ năng tung thêm 1 lần, gây 50% sát thương'],['Hỏa Ngục',10,20,'Kỹ năng thiêu vùng trúng chiêu 3 giây, mỗi giây {v}% công']],
 ass:[['Thân Ảnh',10,20,'+{v}% né tránh; né được thì đòn kế tiếp chắc chắn chí mạng'],['Đoạt Mệnh',25,40,'Quái dưới 30% máu nhận thêm {v}% sát thương'],['Ám Kích',50,100,'Đòn đầu tiên lên mỗi quái chắc chắn chí mạng, +{v}% CRIT DMG'],['Độc Nham',5,10,'Đòn đánh gây bỏng cộng dồn 3 lớp, mỗi lớp {v}% công mỗi giây']]};

const W6C=4;

const W6G=20;

const W6A=.03;

const IGNP=.1;

const IGNC=.75;

const VQN=[['Bà Tư bán bánh','Lò bánh của tôi sắp hết nguyên liệu rồi.','Lũ quái phá vườn rau sau nhà tôi mãi.'],['Ông Năm thợ mộc','Tôi cần vật liệu để đóng chiếc xe kéo mới.','Đêm nào cũng nghe tiếng quái gần xưởng gỗ.'],['Cô Hạnh hái thuốc','Tôi cần thêm vật liệu để chế thuốc cho cả làng.','Tôi không dám vào rừng hái thuốc nữa.'],['Bé Tí chăn dê','Em muốn làm quà cho mẹ!','Đàn dê của em bị quái đuổi chạy tán loạn!'],['Lão Khang gác cổng','Tường thành cần được gia cố.','Có kẻ mạnh đang rình rập ngoài cổng thành.'],['Chị Mai thợ may','Tôi đang may áo choàng mùa đông cho trẻ nhỏ.','Hàng vải trên đường tới làng bị quái cướp.'],['Anh Lực đánh cá','Lưới của tôi rách hết, cần vật liệu vá lại.','Quái làm tôi không dám ra bờ sông.']];

const VQC=600e3;

const VQR=3600e3;

const VQS=[
 [['mat','Mùa lễ hội sắp tới, tôi muốn nướng mẻ bánh lớn nhất từ trước tới giờ. Giúp tôi gom nguyên liệu nhé!'],['hunt','Mùi bánh thơm quá nên lũ quái kéo tới quanh lò. Đuổi chúng đi giúp tôi!'],['str','Một con quái to xác đã cướp nguyên mâm bánh lễ hội! Các anh hùng ơi, lấy lại công bằng cho tôi.'],'Lễ hội năm nay ai cũng được ăn bánh. Đây là chút quà cảm ơn của tôi!'],
 [['mat','Tôi muốn đóng một chiếc xe kéo thật chắc để chở hàng cho cả làng.'],['str','Xe vừa đóng xong thì bị một con quái mạnh đạp nát bánh. Dạy cho nó một bài học!'],['hunt','Lần này tôi chở hàng sang chợ bên kia rừng. Dọn đường giúp tôi với.'],'Chiếc xe chạy êm ru! Cả làng giờ có hàng đều đặn rồi.'],
 [['hunt','Tôi cần vào sâu trong rừng hái một loại lá hiếm. Dọn bớt quái trên đường nhé.'],['mat','Lá hái được rồi, nhưng cần thêm vật liệu để sắc thành thuốc.'],['str','Thuốc này để chữa cho Bé Tí, em bị quái cắn. Kẻ cầm đầu lũ quái đó vẫn lảng vảng ngoài kia!'],'Bé Tí khỏe lại rồi! Cảm ơn các anh hùng nhiều lắm.'],
 [['hunt','Dê của em chạy mất vào rừng rồi! Anh chị dọn quái giúp để em đi tìm nhé.'],['str','Em tìm thấy dê rồi, nhưng có một con quái to đang canh chỗ đó!'],['mat','Em muốn làm cái chuồng mới thật chắc để dê không chạy mất nữa.'],'Đàn dê của em đủ cả rồi! Em tặng anh chị cái này nè.'],
 [['str','Đêm qua có kẻ mạnh thử phá cổng thành. Hãy tìm và hạ nó.'],['mat','Cổng bị sứt mẻ, ta cần vật liệu để gia cố lại.'],['hunt','Ta muốn quanh tường thành sạch bóng quái trước mùa đông.'],'Ba mươi năm gác cổng, chưa lúc nào ta thấy yên tâm như bây giờ.'],
 [['mat','Mùa đông năm nay lạnh lắm, tôi muốn may áo ấm cho lũ trẻ trong làng.'],['hunt','Xe vải của tôi kẹt ngoài đường vì lũ quái. Mở đường giúp tôi!'],['str','Hóa ra có một con quái đầu đàn chỉ huy lũ cướp vải. Phải hạ nó mới yên được.'],'Lũ trẻ ai cũng có áo mới rồi. Đây là quà của tôi cho các anh hùng.'],
 [['mat','Lưới của tôi rách tơi tả, cần vật liệu để vá lại.'],['hunt','Lũ quái cứ tụ ở bờ sông làm cá sợ hết. Đuổi chúng giúp tôi.'],['str','Có một con quái lớn sống ở khúc sông sâu. Hạ được nó thì cả làng có cá ăn quanh năm!'],'Mẻ cá hôm nay to nhất đời tôi! Cảm ơn các anh hùng.']];

const VQSM=1.5;

const VQSG=150;

const ARR=600;

const ATN=5;

const ATB=5;

const ATBC=20;

const ATK3=3;

const ATLR=10;

const ATTL=1000;

const ATMX=90;

const ATF=[[.8,.9,'Dễ',10],[.95,1.05,'Ngang tài',20],[1.1,1.25,'Khó',35]];

const ATR=[['Đồng',0,'#c98a4b',[20,0,0]],['Bạc',200,'#c9d2dc',[50,10,0]],['Vàng',500,'#f2c94c',[100,25,1]],['Kim Cương',1000,'#7fe3ff',[200,50,3]]];

const ATSH=[['ens',1,10],['gems',10,50],['prot',1,60],['dk',1,80],['ttl',1,ATTL]];

const ATTN=['Sói Xám','Quạ Đêm','Gió Bấc','Đá Lửa','Sương Bạc','Hổ Vằn','Rìu Đồng','Mũi Tên Bạc','Trăng Khuyết','Bão Cát','Rắn Lục','Cú Tuyết'];

const ATFR={kni:0,war:1,ass:2,arc:3,mag:3};

const CDK='TTTS·gift·v1·q8Zr2';

const B32='0123456789ABCDEFGHJKMNPQRSTVWXYZ';

const RWD=[['gold','Vàng','🪙'],['gems','Đá quý','💎'],['cry','Tinh thể cộng điểm','✦'],['tp',ITM.tp[0],'🧪'],['tp2',ITM.tp2[0],'⚗️'],['bkH',ITM.bkH[0],'📘'],['bkL',ITM.bkL[0],'📙'],['bkU',ITM.bkU[0],'📕'],['bp',ITM.bp[0],'📖'],['j2r',ITM.j2r[0],'📜'],['ups',ITM.ups[0],'⬆️'],['dks',ITM.dks[0],'🌘'],['vtr',ITM.vtr[0],'💧'],['hop',ITM.hop[0],'🍀'],['th1',ITM.th1[0],'🔱'],['th2',ITM.th2[0],'🔱'],['th3',ITM.th3[0],'🔱'],['th4',ITM.th4[0],'🔱'],['th5',ITM.th5[0],'🔱'],['ct',ITM.ct[0],'📜'],['akx',ITM.akx[0],'🌟'],['j3r',ITM.j3r[0],'📃'],['ens',ITM.ens[0],'🔷'],['prot',ITM.prot[0],'🧿'],['dk',ITM.dk[0],'🗝️'],['bdg',ITM.bdg[0],'🎖️'],['vd',ITM.vd[0],'🎨']];

const BKD=7*864e5;
