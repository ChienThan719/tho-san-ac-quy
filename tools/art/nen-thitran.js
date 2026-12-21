// Vẽ nền thị trấn (đất, đường, tường thành, cây, đồ trang trí) thành một ảnh. Chạy qua: node tools/art/ve-nen.mjs
// Phần vẽ đất và tường lấy từ game cũ (thi-tran-tho-san), chỉ giữ cảnh thị trấn; công trình KHÔNG vẽ ở đây.
const TPX={},DNK=720,DMX=80,DMT=130,DMB=80,TWK=.86;
const rnd=seed=>()=>(seed=(seed*16807)%2147483647)/2147483647;
const ES=.85;let BAI=null;
function bgaReady(cb){if(!BAI){BAI=new Image();BAI.src=BGA.src}if(BAI.complete)cb();else BAI.onload=cb}
function spr(g,n,x,y,k,ax,ay,flip){const r=BGA.r[n];if(!r)return;k=k||ES;ax=ax==null?.5:ax;ay=ay==null?1:ay;
 if(flip){g.save();g.translate(x,y);g.scale(-1,1);g.drawImage(BAI,r[0],r[1],r[2],r[3],-r[2]*k*ax,-r[3]*k*ay,r[2]*k,r[3]*k);g.restore()}
 else g.drawImage(BAI,r[0],r[1],r[2],r[3],x-r[2]*k*ax,y-r[3]*k*ay,r[2]*k,r[3]*k)}
function sprH(n){const r=BGA.r[n];return r?r[3]*ES:0}
const TGL=[[0,'#fff'],[.35,'#dccfbd'],[.5,'#c9b9a2'],[.65,'#ad9c84']];let TGRD=2;
function buildPix(g,sc,w,h,r,W){
 const RR=(a,b)=>a+r()*(b-a),pick=a=>a[Math.floor(r()*a.length)];g.imageSmoothingEnabled=false;
 const fill=(n,x0,y0,x1,y1)=>{const t=32*ES;for(let y=y0;y<y1;y+=t)for(let x=x0;x<x1;x+=t)spr(g,'f_'+n,x,y,ES,0,0)};
 const blob=(n,x,y,s)=>spr(g,'x_'+n,x,y,(s||1)*ES,.5,.5);
 const blobs=(n,cnt,x0,y0,x1,y1,s0,s1,ok)=>{for(let i=0;i<cnt;i++){const x=RR(x0,x1),y=RR(y0,y1);if(ok&&!ok(x,y))continue;blob(n,x,y,RR(s0||1,s1||1))}};
 const patch=(n,x,y,rx,ry)=>{const c=Math.max(3,Math.round(rx*ry/900));for(let i=0;i<c;i++){const a=r()*6.28,q=Math.sqrt(r());blob(n,x+Math.cos(a)*rx*q,y+Math.sin(a)*ry*q,RR(.9,1.3))}};
 const road=(n,a,b,wd)=>{const L=Math.hypot(b.x-a.x,b.y-a.y);for(let s=0;s<=L;s+=22){const t=s/L;blob(n,a.x+(b.x-a.x)*t+RR(-4,4),a.y+(b.y-a.y)*t+RR(-4,4),wd||1)}};
 const segD=(x,y,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy,t=Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/l));return Math.hypot(x-a.x-t*dx,y-a.y-t*dy)};
  const items=[];const put=(n,x,y,k,fl)=>{items.push([y,()=>spr(g,n,x,y,k,.5,1,fl)])};const flush=()=>{items.sort((a,b)=>a[0]-b[0]).forEach(e=>e[1]());items.length=0};
 const road2=(n,a,b,inv)=>{const L=Math.hypot(b.x-a.x,b.y-a.y);for(let s=0;s<=L;s+=16){const t=s/L;if(r()>(inv?1-t:t))continue;blob(n,a.x+(b.x-a.x)*t+RR(-5,5),a.y+(b.y-a.y)*t+RR(-5,5),1)}};
 // Đợt CA: nền vẽ một lượt bằng JS ở độ phân giải điểm ảnh gốc (1 điểm = ES). Mỗi lớp {t:vân f_, f(x,y):giá trị, th:ngưỡng, sf:độ rộng mép rải chấm};
 // f tính trên lưới thưa (8 điểm) rồi nội suy; điểm lấy vân của lớp trên cùng có giá trị > ngưỡng. sets = nhiều bộ lớp, pick(x,y) chọn bộ theo vị trí.
 const tpx=n=>TPX[n]||(TPX[n]=(()=>{const b=BGA.r['f_'+n],t=document.createElement('canvas');t.width=t.height=32;const q=t.getContext('2d');q.drawImage(BAI,b[0],b[1],32,32,0,0,32,32);const d=new Uint32Array(q.getImageData(0,0,32,32).data.buffer.slice(0));t.width=0;return d})());
 const NZ=fr=>{const G=new Float32Array(4096);for(let i=0;i<4096;i++)G[i]=r();const oz=r()*99+640,vn=(x,y)=>{x+=640;y+=640;const X=x|0,Y=y|0,u=x-X,v=y-Y,i0=X&63,i1=(X+1)&63,j0=(Y&63)<<6,j1=((Y+1)&63)<<6,a=G[j0|i0],b=G[j0|i1],c=G[j1|i0],d=G[j1|i1],U=u*u*(3-2*u),V=v*v*(3-2*v);return a+(b-a)*U+(c-a)*V+(a-b-c+d)*U*V};
  const f=(x,y)=>{x*=fr;y*=fr*1.35;return .55*vn(x+oz,y)+.3*vn(x*2.1+oz,y*2.1+7)+.15*vn(x*4.3,y*4.3+oz)};f.cz=1;return f};
 // đường (L=[{P,wd}], nửa rộng hw) + khoảng hình bầu dục E: RD(...)(ex) = hàm giá trị (>0 bên trong, ex = nới rộng cho viền)
 const RD=(L,hw,E)=>{const W=NZ(1/70),WX=NZ(1/90),WY=NZ(1/90),sg=[];for(const{P,wd}of L)for(let i=1;i<P.length;i++)sg.push([P[i-1],P[i],wd||1]);
  return ex=>(X,Y)=>{let v=-9;const m=1+.3*(W(X,Y)-.5),x=X+26*(WX(X,Y)-.5),y=Y+18*(WY(X,Y)-.5);for(const[a,b,wd]of sg){const R0=hw*wd*m+ex;if(x<Math.min(a.x,b.x)-R0-9||x>Math.max(a.x,b.x)+R0+9||y<Math.min(a.y,b.y)-R0-9||y>Math.max(a.y,b.y)+R0+9)continue;const u=1-segD(x,y,a,b)/R0;if(u>v)v=u}
   for(const e of E){const ax=e.rx+ex,ay=e.ry+ex*.7;if(Math.abs(x-e.x)>ax*1.3||Math.abs(y-e.y)>ay*1.3)continue;const q=1-Math.hypot((x-e.x)/ax,(y-e.y)/ay)*(1+.16*(W(x+500,y)-.5));if(q>v)v=q}return v}};
 const ground=(sets,pick)=>{const k=ES,x0=-DMX-40,y0=-DMT-40,AW=Math.ceil((w+2*DMX+80)/k),AH=Math.ceil((h+DMT+DMB+80)/k),SG=8,gw=Math.ceil(AW/SG)+1,gh=Math.ceil(AH/SG)+1,VC=new Map();
  const prep=f=>{let V=VC.get(f);if(!V){V=new Float32Array(gw*gh);if(f.cz){const hw2=(gw>>1)+2,hh2=(gh>>1)+2,C=new Float32Array(hw2*hh2);for(let j=0;j<hh2;j++)for(let i=0;i<hw2;i++)C[j*hw2+i]=f(x0+i*2*SG*k,y0+j*2*SG*k);for(let j=0;j<gh;j++){const J=j>>1,fv=(j&1)*.5;for(let i=0;i<gw;i++){const I=i>>1,fu=(i&1)*.5,q=J*hw2+I;V[j*gw+i]=(C[q]+(C[q+1]-C[q])*fu)*(1-fv)+(C[q+hw2]+(C[q+hw2+1]-C[q+hw2])*fu)*fv}}}else for(let j=0;j<gh;j++)for(let i=0;i<gw;i++)V[j*gw+i]=f(x0+i*SG*k,y0+j*SG*k);VC.set(f,V)}return V},prepM=l=>{if(!l.m)return prep(l.f);const K=l;let V=VC.get(K);if(!V){const M=prep(l.m),N=prep(l.f);V=new Float32Array(gw*gh);for(let q=0;q<V.length;q++)V[q]=M[q]>l.mt?N[q]:-9;VC.set(K,V)}return V};
  const SS=sets.map(st=>({b:tpx(st.b),L:st.L.map((l,li)=>{const sf=l.sf||.06;return {V:prepM(l),T:tpx(l.t),th:l.th,sf,lo:l.th-sf/2,hi:l.th+sf/2,s:(li+1)*83492791}})}));
  const im=new ImageData(AW,AH),O=new Uint32Array(im.data.buffer),MX=24,A0=new Float64Array(MX),B0=new Float64Array(MX),A1=new Float64Array(MX),B1=new Float64Array(MX),TH=new Float64Array(MX),SF=new Float64Array(MX),SD=new Int32Array(MX),TS=[];let np=0;
  // chuẩn bị khối: lớp trên cùng phủ kín (tf) và các lớp dở dang phía trên nó (xét từng điểm)
  const setup=(si,c)=>{const st=SS[si],L=st.L;let tf=-1;np=0;for(let li=L.length-1;li>=0;li--){const l=L[li],V=l.V,a0=V[c],b0=V[c+1],a1=V[c+gw],b1=V[c+gw+1];if(Math.max(a0,b0,a1,b1)<l.lo)continue;if(Math.min(a0,b0,a1,b1)>l.hi){tf=li;break}A0[np]=a0;B0[np]=b0;A1[np]=a1;B1[np]=b1;TH[np]=l.th;SF[np]=l.sf;SD[np]=l.s;TS[np]=l.T;np++}return tf<0?st.b:L[tf].T};
  for(let J=0;J<gh-1;J++)for(let I=0;I<gw-1;I++){const i0=I*SG,j0=J*SG;if(i0>=AW||j0>=AH)continue;const i1=Math.min(AW,i0+SG),j1=Math.min(AH,j0+SG),c=J*gw+I;
   const X0=x0+i0*k,Y0=y0+j0*k,X1=x0+i1*k,Y1=y0+j1*k,p0=pick?pick(X0,Y0):0,pm=pick&&(p0!=pick(X1,Y0)||p0!=pick(X0,Y1)||p0!=pick(X1,Y1));let cur=p0,Tb=setup(p0,c);
   if(!pm&&!np){for(let j=j0;j<j1;j++){const row=(j&31)*32,o=j*AW;for(let i=i0;i<i1;i++)O[o+i]=Tb[row+(i&31)]}continue}
   for(let j=j0;j<j1;j++){const fv=(j-j0)/SG,gv=1-fv,row=(j&31)*32,o=j*AW,hj=(j>>1)*19349663;for(let i=i0;i<i1;i++){if(pm){const si=pick(x0+i*k,y0+j*k);if(si!=cur){cur=si;Tb=setup(si,c)}}let T=Tb;
    if(np){const fu=(i-i0)/SG,hi=(i>>1)*73856093;for(let q=0;q<np;q++){const v=(A0[q]+(B0[q]-A0[q])*fu)*gv+(A1[q]+(B1[q]-A1[q])*fu)*fv,hh=(((hi^hj^SD[q])>>>0)&1023)/1024;if(v>TH[q]+(hh-.5)*SF[q]){T=TS[q];break}}}
    O[o+i]=T[row+(i&31)]}}}
  const c=document.createElement('canvas');c.width=AW;c.height=AH;c.getContext('2d').putImageData(im,0,0);g.save();g.imageSmoothingEnabled=false;g.drawImage(c,x0,y0,AW*k,AH*k);g.restore();c.width=c.height=0};
 // sỏi lác đác dọc mép đường
 const pebs=(L,hw,pb)=>{for(const{P,wd}of L)for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.hypot(b.x-a.x,b.y-a.y)||1,nx=-(b.y-a.y)/l,ny=(b.x-a.x)/l;for(let s=0;s<=l;s+=5){if(r()>pb)continue;const t=s/l,sd=r()<.5?1:-1,d=hw*(wd||1)+RR(-3,7),X=Math.round(a.x+(b.x-a.x)*t+nx*d*sd),Y=Math.round(a.y+(b.y-a.y)*t+ny*d*sd),z=r()<.3?3:2;g.fillStyle=pick(['#2f2721','#4a3f35','#6e6152','#857664']);g.fillRect(X,Y,z,z);if(z==3){g.fillStyle='rgba(255,240,220,.18)';g.fillRect(X,Y,1,1)}}}};
 const NLs=A=>A.map(([t,th,q])=>({t,th,f:NZ(1/q)}));
 if(sc<4){const DA=w/2,DB=h/2,cx=DA,cy=DB,dq=(x,y)=>Math.abs(x-cx)/DA+Math.abs(y-cy)/DB,inD=(x,y,m)=>(dq(x,y)-1)*DNK<-m,scat=(n,m,f)=>{n=Math.round(n*2);for(let i=0;i<n;i++){const x=RR(-40,w+40),y=RR(-30,h+40);if(inD(x,y,m))f(x,y)}},bl2=(n,c,s0,s1,ok)=>scat(c,-90,(x,y)=>{const k=2+Math.floor(r()*5);for(let i=0;i<k;i++){const X=x+RR(-62,62)*(i?1:0),Y=y+RR(-34,34)*(i?1:0);if(!ok||ok(X,Y))blob(n,X,Y,RR(s0||1,s1||1))}}),path=(n,P,wd)=>{for(let i=1;i<P.length;i++)road(n,P[i-1],P[i],wd)},near=(L,x,y,d)=>L.some(P=>P.some((p,i)=>i&&segD(x,y,P[i-1],p)<d)),P2=(x,y)=>({x:cx+x,y:cy+y});
  // mép ô: đường chéo lởm chởm, hơi mờ để hòa vào ô bên cạnh
  const cut=()=>{const mw=Math.ceil((w+2*DMX)/4),mh=Math.ceil((h+DMT+DMB)/4),c=document.createElement('canvas');c.width=mw;c.height=mh;const q=c.getContext('2d'),im=q.createImageData(mw,mh),a=im.data,p=sc*2.1;for(let yy=0;yy<mh;yy++)for(let xx=0;xx<mw;xx++){const x=xx*4-DMX,y=yy*4-DMT,d=(dq(x,y)-1)*DNK,n=15*Math.sin(x*.023+y*.017+p)+10*Math.sin(x*.051-y*.043+p)+7*Math.sin(x*.11+y*.13)+5*Math.sin(x*.21-y*.19+p);a[(yy*mw+xx)*4+3]=255*Math.max(0,Math.min(1,(22+n-d)/16))}q.putImageData(im,0,0);g.save();g.globalCompositeOperation='destination-in';g.imageSmoothingEnabled=true;g.drawImage(c,-DMX,-DMT,w+2*DMX,h+DMT+DMB);g.restore();g.imageSmoothingEnabled=false};
  const tgr=()=>{const L=TGL[TGRD];if(L[0]){const cv=g.canvas,sv=document.createElement('canvas');sv.width=cv.width;sv.height=cv.height;sv.getContext('2d').drawImage(cv,0,0);g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='saturation';g.fillStyle='rgba(128,128,128,'+L[0]+')';g.fillRect(0,0,cv.width,cv.height);g.globalCompositeOperation='multiply';g.fillStyle=L[1];g.fillRect(0,0,cv.width,cv.height);g.globalCompositeOperation='destination-in';g.drawImage(sv,0,0);g.restore();sv.width=sv.height=0}};
  const M=-DMX,N=-DMT,X9=w+DMX,Y9=h+DMB;
  if(sc==0){const K=TWK,F=W.FOUNT,BLD=W.BLD,iq=(x,y)=>dq(x,y)/K,WL=P2(-DA*K,0),WT=P2(0,-DB*K),WR=P2(DA*K,0),WB=P2(0,DB*K),lp=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
   const AX=[[F,P2(-DA*.56,-DB*.56)],[F,P2(-DA*.56,DB*.56)],[F,P2(DA*.56,DB*.56)],[F,P2(0,DB+30)]],ST2=[[P2(-915,45),P2(-660,-60),P2(-420,30),F],[F,P2(420,30),P2(660,-60),P2(920,45)],[P2(-420,30),P2(-420,150),P2(-740,225)],[P2(420,30),P2(420,150),P2(765,225)],
    [F,P2(0,-175)],[P2(0,-175),P2(-345,-245)],[P2(0,-175),P2(350,-245)],[P2(-200,120),P2(-270,320),P2(-145,480),P2(0,500)],[P2(200,120),P2(270,320),P2(145,480),P2(0,500)]],ALL=AX.concat(ST2);
   
   // nền trong tường
   // nền + đường đá cuội vẽ một lượt; trong tường và ngoài tường dùng bộ lớp khác nhau (Đợt CA)
   {const Lr=ST2.map(P=>({P,wd:.95})).concat(AX.map(P=>({P,wd:1.2}))),rr=RD(Lr,17,[{x:F.x,y:F.y,rx:160,ry:94},{x:cx,y:h+4,rx:105,ry:52}]),r0=rr(0),z1=NZ(1/55),z2=NZ(1/70),
     RL=[{t:'Dirt_Dark',f:rr(8),th:0,sf:.3},{t:'Cob',f:r0,th:0,sf:.25},{t:'Earth_Cracked',f:z1,m:r0,mt:.15,th:.6,sf:.1},{t:'Mud_Brown',f:z2,m:r0,mt:.15,th:.66,sf:.1}];
    ground([{b:'Dirt_Dark',L:NLs([['Grass_Dead',.5,220],['Mud_Brown',.64,160],['Grass_Dark',.7,150],['Earth_Cracked',.78,110]]).concat(RL)},{b:'Dirt_Brown',L:NLs([['Dirt_Dark',.52,200],['Earth_Cracked',.62,150],['Grass_Dead',.7,170],['Mud_Brown',.76,120],['Grass',.85,100]]).concat(RL)}],(x,y)=>iq(x,y)<1.015?1:0);pebs(Lr,17,.4)}
   const inn=(x,y)=>iq(x,y)<.97;
   {for(let i=0;i<26;i++){const x=RR(40,w-40),y=RR(40,h-40);if(iq(x,y)>.9||Math.hypot((x-F.x)/120,(y-F.y)/70)<1)continue;const rx=RR(26,60),gr=g.createRadialGradient(x,y,2,x,y,rx);gr.addColorStop(0,'rgba(18,12,8,.55)');gr.addColorStop(1,'rgba(18,12,8,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,rx,rx*.5,0,0,7);g.fill()}}
   cut();
   // tường thành chéo: mặt trên sáng, mặt đứng tối
   const TP='#8a867c',TD='#6d6960',FC='#5a574f',FD='#48453f',JN='#37342f',H=32,TH3=13;
   const wallS=(a,b,t0,t1,nh)=>{const p=lp(a,b,t0),q=lp(a,b,t1),L=Math.abs(q.x-p.x),sg=Math.sign(q.x-p.x),sl=(q.y-p.y)/L,st=4;let hole=0;for(let u=0;u<L;u+=st){const x=Math.round((p.x+sg*u)/2)*2,y=p.y+sl*u,br=Math.floor(u/12);if(!nh&&hole<=0&&r()<.006)hole=RR(20,36);const lo=hole>0?RR(12,22):0;hole-=st;const y0=Math.round((y-H+lo)/2)*2,y1=Math.round(y/2)*2+6;
      g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x,y1,st+.5,7);g.fillStyle=FC;g.fillRect(x,y0+TH3,st+.5,y1-y0-TH3);g.fillStyle=FD;g.fillRect(x,y1-7,st+.5,7);g.fillStyle=JN;if(u%24<st)g.fillRect(x,y0+TH3,1.5,9);if((u+12)%24<st)g.fillRect(x,y0+TH3+10,1.5,9);g.fillRect(x,y0+TH3+9,st+.5,1.2);
      g.fillStyle=TP;g.fillRect(x,y0,st+.5,TH3);g.fillStyle='#a19c90';g.fillRect(x,y0,st+.5,2);g.fillStyle=TD;g.fillRect(x,y0+TH3-3,st+.5,3);if(!lo&&br%2==0){g.fillStyle=TP;g.fillRect(x,y0-7,st+.5,8);g.fillStyle='#b0ab9e';g.fillRect(x,y0-7,st+.5,2)}}};
   const pal=(a,b,t0,t1)=>{const p=lp(a,b,t0),q=lp(a,b,t1),L=Math.abs(q.x-p.x),sg=Math.sign(q.x-p.x),sl=(q.y-p.y)/L,st=25*ES*.95;for(let u=0;u<=L-st*.6;u+=st){const x=p.x+sg*(u+st/2),y=p.y+sl*(u+st/2);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-st/2,y+2,st,6);spr(g,r()<.5?'pal':'pal2',x,y+6,ES*.95)}};const brk=(a,b,t0,t1)=>{const p=lp(a,b,t0),q=lp(a,b,t1),n=Math.max(1,Math.round(Math.abs(q.x-p.x)/34));for(let i=0;i<n;i++){const t=(i+.5)/n,x=p.x+(q.x-p.x)*t,y=p.y+(q.y-p.y)*t;spr(g,r()<.5?'rub1':'rub2',x+RR(-6,6),y+RR(2,10),ES*RR(.8,1));if(r()<.6)spr(g,'sbar',x+RR(-8,8),y+RR(-2,6),ES*RR(.85,1),.5,1,r()<.5)}};const wall0=(a,b,t0,t1)=>{let t=t0;while(t<t1-.004){const e=Math.min(t1,t+RR(.07,.16)),k=r();if(t1-e<.03){wallS(a,b,t,t1);break}if(k<.5)wallS(a,b,t,e);else if(k<.82)pal(a,b,t,e);else brk(a,b,t,e);t=e}},wall=(a,b,t0,t1,s)=>{if(!(W.wr&&W.wr[s]))return wall0(a,b,t0,t1);const g0=g,r0=r;g=WRDC();wall0(a,b,t0,t1);g=g0;r=rnd(900+s*31+Math.round(t0*100));wallS(a,b,t0,t1,1);r=r0};
   const tow=(x,y,k,b)=>{k=k||1;g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(x+5,y+9,30*k,10,0,0,7);g.fill();spr(g,b?'k_twb':'k_tw',x,y+10,ES*.9*k)},towO=(x,y,k)=>{k=k||1;const W2=25*k,H2=64*k;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x+5,y+9,W2*1.25,10,0,0,7);g.fill();g.fillStyle=FC;g.fillRect(x-W2,y-H2,W2*2,H2+8);g.fillStyle=FD;g.fillRect(x+W2*.45,y-H2,W2*.55,H2+8);g.fillStyle='#6d6960';g.fillRect(x-W2,y-H2,W2*.35,H2+8);g.fillStyle=JN;for(let j=0;j<5;j++){g.fillRect(x-W2,y-H2+18+j*11*k,W2*2,1.2);for(let i=0;i<3;i++)g.fillRect(x-W2+8+i*16*k+(j%2)*7,y-H2+18+j*11*k,1.2,11*k)}
     g.fillStyle=TD;g.fillRect(x-W2-4,y-H2-6,W2*2+8,12);g.fillStyle=TP;g.fillRect(x-W2-4,y-H2-14,W2*2+8,10);g.fillStyle='#a19c90';for(let i=0;i<4;i++)g.fillRect(x-W2-4+i*(W2*2+8-9)/3,y-H2-23,9,11);g.fillStyle='#14110f';g.fillRect(x-3,y-H2+20,6,13)};
   const gateT=(p,q)=>[[p,0],[q,0]].sort((a,b)=>a[0].y-b[0].y).forEach(([t])=>{tow(t.x,t.y);spr(g,'banner',t.x,t.y-12,ES*.85)});
   const gw=.075,ok=(x,y,d)=>{if(iq(x,y)>.93||Math.hypot((x-F.x)/200,(y-F.y)/125)<1)return false;for(const k in BLD){const rb=BGA.r['b_'+k];if(Math.abs(x-BLD[k].x)<d+(rb?rb[2]*ES*.47:100)&&y>BLD[k].y-d-30&&y<BLD[k].y+d+62)return false}return!near(ALL,x,y,d+20)&&!near(ALL,x,y-60,d+10)};
   // tường sau
   wall(WL,WT,0,.5-gw,0);wall(WL,WT,.5+gw,1,0);wall(WR,WT,0,1,1);tow(WL.x,WL.y,.9,r()<.5);tow(WT.x,WT.y,.95);tow(WR.x,WR.y,.9,r()<.5);gateT(lp(WL,WT,.5-gw),lp(WL,WT,.5+gw));
   scat(300,0,(x,y)=>{if(!ok(x,y,18))return;const t=r();if(t<.14)put(pick(['td3','tg0','tg3','ta0','ta1']),x,y,ES*RR(.7,.85),r()<.5);else if(t<.42)put(pick(['bd0','bd1','bg0','bg1']),x,y,ES*.9);else if(t<.52)put(pick(['stone1','stone2','rock1']),x,y,ES);else if(t<.6)put(pick(['barrels','crate','stump','wood','cart','c_bar3','c_crs','c_cr3','c_sks','c_cro','c_wood','c_hay']),x,y,ES*.95)});
   for(const[dx,dy]of[[-178,-40],[178,-40],[-178,70],[178,70]])put('lamp',F.x+dx,F.y+dy,ES);
   put('wagon',cx+190,cy-470,ES*.9);{let n=0;for(let i=0;i<400&&n<9;i++){const x=RR(80,w-80),y=RR(60,h-60);if(!ok(x,y,46))continue;n++;const t=n%3;if(t==0){put(r()<.5?'tent':'tent2',x,y,ES*.78,r()<.5)}else if(t==1){put('fire0',x,y,ES*.8);put(r()<.5?'wood':'c_wood',x+26,y+8,ES*.6);if(r()<.5)put('d_caul',x-26,y+4,ES*.7)}else{put(pick(['rub1','rub2']),x,y,ES);put('sbar',x+30,y+4,ES*.9,r()<.5)}}}{const A=BLD.altar;let n=0;for(let i=0;i<200&&n<9;i++){const x=A.x+RR(-260,-90),y=A.y+RR(-90,40);if(!ok(x,y,14))continue;n++;put(pick(['g_rnd','g_rip','g_scr','g_wcr','g_big','g_tall','g_rcr','grave3','cross']),x,y,ES*RR(.7,.85))}for(let i=0;i<40;i++){const x=A.x+RR(-240,-110),y=A.y+RR(-60,60);if(ok(x,y,36)){put('g_tomb',x,y,ES*.8);break}}}for(let i=0;i<14;i++){const x=RR(80,w-80),y=RR(60,h-60);if(ok(x,y,10))put(pick(['skel','skel','d_skull','d_bones','d_skp']),x,y,ES*RR(.6,.8),r()<.5)}{for(const k of['market','smith','inn']){const b=BLD[k];if(!b)continue;let n=0;for(let i=0;i<60&&n<3;i++){const x=b.x+RR(-150,150),y=b.y+RR(20,70);if(!ok(x,y,12))continue;n++;put(pick(['c_bar3','c_bar4','c_crs','c_cr1','c_sks','c_sk3','c_hays']),x,y,ES*RR(.75,.85),r()<.5)}}}put('hay',cx-820,cy+120,ES*.9);put('statue',cx-95,cy+250,ES);put('statue',cx+95,cy+250,ES);
   // công trình phụ (Đợt CB): cối xay gió, kho lúa, giàn giếng mỏ + cửa hầm
   for(const[n,k,d,n2]of[['k_mill',.85,70],['k_silo',.85,40],['k_silo',.8,40],['k_crane',.8,60,'k_mine']])for(let i=0;i<1500;i++){const x=RR(150,w-150),y=RR(140,h-120);if(iq(x,y)>.84||!ok(x,y,d))continue;put(n,x,y,ES*k);if(n2)put(n2,x+62,y+6,ES*.8);ALL.push([{x:x-d,y},{x:x+d,y}]);break}
   // rừng thưa ngoài tường
   scat(520,10,(x,y)=>{if(iq(x,y)<1.05||y>cy&&dq(x,y)>.97||near(AX,x,y,58)||near(AX,x,y-60,50))return;if(y>cy&&iq(x,y)<1.09)return;const t=r();put(t<.5?pick(['td0','td1','td2','td3','td4','td5','tg0','tg3']):t<.72?pick(['ta0','ta1','ta2','ta3']):t<.88?pick(['bd0','bd1','bg0']):pick(['stone1','stone2','rock1']),x,y,ES*RR(.7,.92),r()<.5)});
   // tường trước vẽ xen lớp với cây
   items.push([cy+DB*K*.5,()=>{}]);const inner=items.filter(e=>1);items.length=0;inner.sort((a,b)=>a[0]-b[0]).forEach(e=>e[1]());
   wall(WL,WB,0,.5-gw,2);wall(WL,WB,.5+gw,1-.085,3);wall(WR,WB,0,.5-gw,4);wall(WR,WB,.5+gw,1-.085,5);
   gateT(lp(WL,WB,.5-gw),lp(WL,WB,.5+gw));gateT(lp(WR,WB,.5-gw),lp(WR,WB,.5+gw));gateT(lp(WL,WB,1-.085),lp(WR,WB,1-.085));tgr();
  }
 }
}
