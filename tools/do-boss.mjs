// Đo sức đội 10 người (cấp 100, sao 5, đồ +20, Thần V, phát triển 4) trước boss thế giới, chạy bằng luật thật của game.
// node tools/do-boss.mjs <nui|ngau|cong>…: đồ Núi Lửa, đồ bậc 6 dòng ngẫu nhiên, đồ bậc 6 đủ dòng công. Đổi thế giới và sức công ở vòng lặp cuối.
const G='../game/';
const T=await import(G+'logic/thosan.js'),{banMoi}=await import(G+'logic/luu.js'),TB=await import(G+'logic/trangbi.js'),BC=await import(G+'logic/bicanh.js'),{DIET_THE}=await import(G+'data/bicanh.js'),{KHO_DONG}=await import(G+'data/trangbi.js');
const rnd=s=>()=>(s=s*16807%2147483647)/2147483647,NC=['hp','sat','mood','sta'],O=['wpn','arm','pant','glv','nek','ring'],giua=it=>TB.dongCua(it).map(d=>Math.round((d[1]+d[2])/2)),CONG=['atk','aspd','cdmg','stBoss','hutMau'];
const lap=(s,tg,bo)=>{const R=rnd(s*7+1),S=banMoi();S.da=1e5;S.ct.hall=4;for(let i=0;i<10;i++)T.trieuHoi(S,1,R);S.den=1e12;S.tg=tg;S.vang=1e12;for(const x of['food','tavern','inn','temple','altar'])S.ct[x]=5;
 S.thoSan.forEach((h,i)=>{h.o='tran';h.nghe=['war','arc','mag','kni','ass'][i%5];h.sao=5;h.cap=100;h.tb={};let id=h.id*100;for(const o of O){const w=o==='wpn',b6=w||bo!=='nui';const it={id:id++,k:b6?'thu':'nui',o,l:w||!b6?'cong':'tuy',...(w?{n:h.nghe}:{}),b:b6?6:5,q:2,en:20};
   if(b6&&!w){const k=Object.keys(KHO_DONG);it.d=bo==='cong'?[...CONG]:Array.from({length:5},()=>k.splice(Math.floor(R()*k.length),1)[0])}it.p=giua(it);it.th=5;it.pt=4;it.ta='congLy';h.tb[o]=it}
  h.vang=1e10;const c=T.chiSo(h);for(const x of NC)h[x]=c[x]});return[S,R]};
for(const bo of process.argv.slice(2))for(const tg of [10,15,20])for(const atk of [18e6,25e6,35e6,50e6]){DIET_THE.atk=atk;const kq=[];
 for(let s=1;s<=2;s++){const[S,R]=lap(s,tg,bo);S.bc=null;let t=0,L=null,song=[],dau=0;for(;t<700;t+=.2){T.buocTran(S,.2,R);const l=S.r.dt.luot;if(l?.m){if(!L){L=l;dau=t}const n=BC.dangTrongBC(S,'dt').filter(h=>!h.chet).length;for(const k of [60,120,180,240,298])if(Math.abs(t-dau-k)<.11)song.push(n)}else if(L)break}
  kq.push(`${L?.ids.length} người, ${(t-dau).toFixed(0)}s, còn sống ${song.join('/')}, gây ${((S.dt.mhp-S.dt.hp)/S.dt.mhp*100).toFixed(1)}%`)}console.log(bo,'TG',tg,'công',atk/1e6,'tr |',kq.join(' | '))}
