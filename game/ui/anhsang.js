// Lớp ánh sáng: nhận khung hình thế giới đã vẽ trên canvas 2D, chiếu sáng bằng WebGL2 rồi vẽ hạt sáng lên trên.
// Chỉ là phần nhìn, không ghi gì vào thợ săn hay quái. Máy không có WebGL2, bật Giảm hiệu ứng hoặc máy quá chậm thì bando.js vẽ theo cách cũ.
import { MAU_CHIEU } from '../data/kynang.js';
import { MAU_HOA, MAU_PHAO } from './vemua.js';
// Không khí từng mảnh: [màu sương, độ dày sương ở rìa, độ rõ tia nắng, loại hạt bay, sáng thêm ban đêm (nền sẫm thì trên 1)]
export const KHI = { tran: [[.76, .82, .84], .22, .5, 'bui', 1.15], rung: [[.66, .76, .72], .62, 1, 'la', 1.1], dam: [[.52, .64, .44], .62, .35, 'dom', 1.1], nui: [[.50, .30, .24], .55, 0, 'than', 1.75], bi: [[.46, .42, .70], .6, 0, 'tim', 1], dt: [[.48, .30, .26], .55, 0, 'than', 1.5], ng: [[.40, .40, .46], .4, 0, 'bui', 1.25] };
const VS = `#version 300 es
in vec2 a; void main(){ gl_Position=vec4(a,0.,1.); }`;
const FS = `#version 300 es
precision highp float; uniform sampler2D anh, den; uniform vec2 co, goc, cam, giat; uniform float z, T, toi, chieu; uniform vec3 dem; uniform vec4 bien, manh[4]; uniform vec4 suong[4]; uniform vec4 troi; uniform float tuyet; out vec4 ra;
float bam(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float nhieu(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(bam(i),bam(i+vec2(1,0)),f.x),mix(bam(i+vec2(0,1)),bam(i+1.),f.x),f.y); }
float may(vec2 p){ return nhieu(p)*.55+nhieu(p*2.1+7.)*.3+nhieu(p*4.3+3.)*.15; }
// một lớp mưa: mỗi cột 9 px rơi một nhịp riêng, hơi xiên
float giot(vec2 p){ p.x+=p.y*.2; float cot=floor(p.x/9.),r=bam(vec2(cot,7.)),y=p.y/190.-T*(3.2+r)+r*19.,f=fract(y); return step(.8,bam(vec2(cot,floor(y)+500.)))*smoothstep(1.3,.2,abs(fract(p.x/9.)*9.-4.5))*smoothstep(0.,.25,f)*smoothstep(.42,.25,f); }
// một lớp tuyết: mỗi ô o px có thể có một bông, vừa rơi vừa đung đưa
float bong(vec2 p, float o, float v, float co_){ p-=vec2(T*v*.22,T*v); vec2 c=floor(p/o); float r=bam(c+3.); vec2 d=fract(p/o)-vec2(.5+.26*sin(T*(.7+r)+r*40.),.3+.4*bam(c+17.)); return step(.45,bam(c+31.))*smoothstep(co_,co_*.35,length(d)*o); }
void main(){
  vec2 uv=gl_FragCoord.xy/co, p=vec2(uv.x,1.-uv.y)*goc.xy*2.; vec3 c=texture(anh,vec2(uv.x,1.-uv.y)+giat).rgb; vec2 w=cam+(p-goc)/z;
  float x=dot(c,vec3(.3,.59,.11)); c=mix(vec3(x),c,1.16); c=mix(c,c*c*(3.-2.*c),.3);                    // đậm màu, tương phản
  float q=abs(w.x-bien.x)/bien.z+abs(w.y-bien.y)/bien.w, ria=smoothstep(.84,1.,q)*smoothstep(1.1,1.015,q), gan=1e9, sd=1.; vec3 ms=vec3(.7); vec2 mk=vec2(0.);   // sương chỉ ở rìa ngoài bản đồ lớn, trong bãi để sạch
  for(int i=0;i<4;i++){ vec2 o=abs(w-manh[i].xy)/vec2(1400.,840.); if(o.x+o.y<gan){ gan=o.x+o.y; ms=suong[i].rgb; sd=suong[i].w; mk=manh[i].zw; } }
  vec3 L=mix(vec3(1.13,1.09,.99),vec3(1.62,1.02,.60),chieu); L=mix(L,dem*sd,toi); L*=mix(vec3(1.),vec3(.68,.77,.90),troi.x)*mix(vec3(1.),vec3(.90,.93,.95),troi.y)*mix(vec3(1.),vec3(.45,.50,.64),troi.z); L+=troi.w*vec3(.7,.8,1.1); vec3 A=texture(den,uv).rgb/.3;
  float m=max(A.r,max(A.g,A.b)); L+=A/(1.+m*.55); c*=L; c=c/(1.+max(vec3(0.),c-.72)*.75);
  float s=may(w*vec2(.0022,.004)+vec2(T*.025,0.))*.7+may(w*vec2(.005,.009)-vec2(T*.04,T*.01))*.45;
  c=mix(c,mix(mix(ms,ms*vec3(1.42,.92,.66),chieu),ms*dem*1.1,toi),ria*smoothstep(.35,.95,s)*mk.x);
  float tia=pow(nhieu(vec2((w.x*.8-w.y)*.008+T*.03,3.)),3.)*mk.y*(1.-toi); c+=mix(vec3(.9,.95,.7),vec3(1.,.62,.3),chieu)*tia*(.10+.20*chieu)*smoothstep(.80,.97,q)*smoothstep(1.06,1.,q);   // tia nắng xiên qua tán cây
  float trong_=smoothstep(1.05,.99,q); if(troi.y>.01){ float lop=may(w*vec2(.0018,.0036)+vec2(T*.035,T*.006))*.6+may(w*vec2(.004,.008)-vec2(T*.05,0.))*.4; c=mix(c,vec3(.72,.79,.81),troi.y*trong_*(.16+.5*smoothstep(.3,.75,lop))); }
  float mua=max(troi.x,troi.z); if(mua>.01){ vec2 m=p+cam*z; c+=vec3(.62,.72,.86)*(giot(m)*.42+giot(m*1.6+73.)*.26)*mua*trong_; }
  if(tuyet>.01){ vec2 m=p+cam*z; float b=bong(m,34.,34.,2.1)*.55+bong(m+211.,52.,48.,3.)*.8+bong(m+57.,88.,66.,4.2)*.95; c=mix(c,vec3(.96,.98,1.)*(1.-.3*toi),min(1.,b)*tuyet*trong_); }   // tuyết mùa Giáng sinh
  float v=length((uv-.5)*vec2(1.,.9)); c*=1.-smoothstep(.35,.85,v)*(.28+.3*toi);
  ra=vec4(c,1.);
}`;
const VH = `#version 300 es
in vec2 a; in vec4 cho; in vec4 mau; in vec3 kieu; uniform vec2 goc, cam; uniform float z; out vec2 u; out vec4 m; flat out vec2 k;
void main(){ float c=cos(kieu.x),s=sin(kieu.x); vec2 q=a*cho.zw; q=vec2(q.x*c-q.y*s,q.x*s+q.y*c); vec2 p=(goc+(cho.xy+q-cam)*z)/goc-1.; gl_Position=vec4(p.x,-p.y,0.,1.); u=a; m=mau; k=kieu.yz; }`;
// kiểu hạt: 0 quầng mềm, 1 vệt nhọn, 2 vệt chém lưỡi liềm, 3 lá, 4 vòng, 5 đèn (vẽ vào ảnh ánh sáng nhỏ bằng 1/4)
const FH = `#version 300 es
precision mediump float; in vec2 u; in vec4 m; flat in vec2 k; out vec4 ra;
void main(){ float r=length(u),a; int i=int(k.x+.5);
  if(i==0){ a=max(0.,1.-r); a=a*a+smoothstep(.28,.05,r)*.8; }
  else if(i==1){ a=max(0.,1.-abs(u.x))*max(0.,1.-abs(u.y)*(1.+abs(u.x)*2.)); a=a*a*1.6; }
  else if(i==2){ float g=smoothstep(1.,.93,r)*smoothstep(.62+.36*abs(u.y),.98,length(u+vec2(.10,0.))); a=g*step(0.,u.x)*1.4; }
  else if(i==3){ a=step(abs(u.x)+u.y*u.y,.95)*step(abs(u.x),.8*(1.-u.y*u.y)); }
  else if(i==4){ a=smoothstep(1.,.9,r)*smoothstep(.86,.97,r); }
  else { a=max(0.,1.-r); a=a*a*(1.+a)*.5; }
  a=min(1.,a)*m.a; if(a<.004) discard; ra=vec4(m.rgb*a, a*(1.-k.y)); }`;
const rgb = s => { const n = parseInt(s.slice(1, 7).padEnd(6, '0'), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }, ng = (a, b) => a + Math.random() * (b - a);

export function taoAnhSang(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' }); if (!gl) return null;
  let hong = false, anhDen, boDen, coDen = ''; canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); hong = true; });
  const chuong = (v, f) => { const P = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(P, h); } gl.bindAttribLocation(P, 0, 'a'); gl.linkProgram(P); return P; };
  const PC = chuong(VS, FS), PH = chuong(VH, FH), U = (P, ds) => Object.fromEntries(ds.map(k => [k, gl.getUniformLocation(P, k)])), uc = U(PC, ['co', 'goc', 'cam', 'giat', 'z', 'T', 'toi', 'chieu', 'dem', 'bien', 'manh', 'suong', 'troi', 'tuyet', 'anh', 'den']), uh = U(PH, ['goc', 'cam', 'z']);
  const bo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bo); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const MAX = 900, D = new Float32Array(MAX * 11), va = gl.createVertexArray(), bh = gl.createBuffer(); gl.bindVertexArray(va); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, bh); gl.bufferData(gl.ARRAY_BUFFER, D.byteLength, gl.DYNAMIC_DRAW); let vt = 0; for (const [k, c] of [['cho', 4], ['mau', 4], ['kieu', 3]]) { const l = gl.getAttribLocation(PH, k); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, gl.FLOAT, false, 44, vt * 4); gl.vertexAttribDivisor(l, 1); vt += c; }
  const taoTex = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }, tex = taoTex(); anhDen = taoTex(); boDen = gl.createFramebuffer();
  let H = [], den = [], rung = 0, cu = 0, song = {}, loe = 0, phao = [], choPhao = 0; const thay = new WeakSet(), nho = new WeakMap();
  // hạt: x, y, vx, vy, g (rơi), t còn, T tổng, w, h, q góc, vq, c màu, a, k kiểu, add, lon: to dần
  const hat = o => { if (H.length < MAX) H.push({ vx: 0, vy: 0, g: 0, w: 4, h: o.w || 4, q: 0, vq: 0, a: 1, k: 0, add: 1, lon: 0, tat: 0, ...o, T: o.t }); }, chop = (x, y, r, c, w, t) => { if (den.length < 60) den.push({ x, y, r, c, w, t, T: t }); };
  const toe = (x, y, n, c, v, t = .4, w = 7) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = ng(.3, 1) * v, vx = Math.cos(a) * s, vy = Math.sin(a) * s * .8 - v * .25; hat({ x, y, vx, vy, g: v * 1.6, t: ng(.5, 1) * t, w: ng(.7, 1.3) * w, h: 1.7, k: 1, huong: true, c, tat: 2 }); } };
  // nguoi, quai, bay của mảnh c, tọa độ trong mảnh (dx, dy là góc mảnh trên bản đồ lớn)
  function ghiNhan({ c: canh, nguoi, quai, bay, dx, dy }, dt) {
    for (const b of bay) { if (!b.kieu && !b.vong || b.kieu === 'nemda' || b.kieu === 'thap' || thay.has(b)) continue; thay.add(b); if (b.kieu === 'set') loe = 1; const c = rgb(b.mau || '#ffffff'), x = b.x + dx, y = b.y + dy, R = Math.min(170, b.vong || 60); chop(x, y - 15, R * 2.1, c, 1.1, .5); hat({ x, y: y - 6, w: R * .5, h: R * .32, lon: 2.4, t: .5, k: 4, c, a: .4 }); hat({ x, y: y - 20, w: R * .6, h: R * .48, t: .25, c, a: .35 }); toe(x, y - 20, 22, c, R * 1.7, .6, 10); for (let i = 0; i < 12; i++) hat({ x: x + ng(-R, R) * .6, y: y + ng(-R, R) * .3, vx: ng(-8, 8), vy: ng(-70, -25), t: ng(.5, 1.1), w: ng(2.5, 5), c }); }
    for (const h of nguoi) {
      const r = h.r, x = r.x + dx, y = r.y + dy, n = nho.get(h) || {}, xaDon = h.nghe === 'arc' || h.nghe === 'mag'; const c = rgb(MAU_CHIEU[h.nghe]);
      if (r.danh > (n.danh || 0) + .02 && !xaDon) { n.cho = r.danh * .45; } if (n.cho > 0 && (n.cho -= dt) <= 0) hat({ x: x + r.mat * 15, y: y - 22, w: r.mat * 25, h: 23, q: ng(-.5, .2) * r.mat, vq: r.mat * 5, t: .2, k: 2, c: [1, .95, .82], a: .95 });
      if (r.ban) { const k = 1 - r.ban.t / .18, x0 = r.x + r.mat * 10, y0 = r.y - 24, px = x0 + (r.ban.x - x0) * k + dx, py = y0 + (r.ban.y - y0) * k + dy, mg = h.nghe === 'mag', m = mg ? c : [1, .82, .45]; hat({ x: px, y: py, w: mg ? 13 : 6, t: .22, c: m, a: .8 }); hat({ x: px, y: py, w: 16, h: 2.5, q: Math.atan2(r.ban.y - y0, r.ban.x - x0), t: .14, k: 1, c: m }); if (mg) chop(px, py, 95, m, .5, .12); }
      if (r.chay > 0 && Math.random() < dt * 5) hat({ x, y, vx: ng(-8, 8), vy: ng(-12, -4), w: 4, lon: 1.5, t: .5, c: [.42, .46, .32], a: .3, add: 0 }); n.danh = r.danh; nho.set(h, n);
    }
    const nay = new Map(); for (const m of quai) {
      const x = m.x + dx, y = m.y + dy, n = nho.get(m) || {}, to = m.boss ? 3 : m.hang === 'thulinh' ? 2 : m.hang === 'tinhanh' ? 1.4 : 1; nay.set(m, [x, y, to]);
      if (m.trung > (n.trung || 0)) { toe(x, y - 26 * to, 7, [1, .78, .4], 120, .35, 8); hat({ x, y: y - 26 * to, w: 17 * to, t: .13, c: [1, .9, .7], a: .75 }); chop(x, y - 20, 90, [1, .75, .4], .55, .14); }
      if (m.danh > (n.danh || 0) && to === 2) { rung = Math.max(rung, .3); for (let i = 0; i < 16; i++) { const a = i * .4; hat({ x: x + Math.cos(a) * 24, y: y + Math.sin(a) * 11, vx: Math.cos(a) * 75, vy: Math.sin(a) * 36 - 8, w: 9, lon: 1.6, t: .6, c: [.45, .43, .33], a: .4, add: 0, tat: 3 }); } }
      if (m.no > (n.no || 0) + .1) { rung = Math.max(rung, .4); for (const v of [m.noTai || m].flat()) { chop(v.x + dx, v.y + dy - 20, 300, [1, .5, .28], 1.1, .5); for (let i = 0; i < 20; i++) { const a = i * .314, s = v.tam ? .7 : 1; hat({ x: v.x + dx + Math.cos(a) * 40 * s, y: v.y + dy + Math.sin(a) * 22 * s, vx: Math.cos(a) * 170 * s, vy: Math.sin(a) * 90 * s - 10, w: 13 * s, lon: 1.6, t: .7, c: [.46, .4, .34], a: .4, add: 0, tat: 3 }); } } }
      if (to === 2 && Math.random() < dt * 14) hat({ x: x + ng(-28, 28), y: y - ng(0, 60), vy: ng(-40, -15), vx: ng(-6, 6), t: ng(.5, 1), w: 3.4, c: [1, .3, .16] }); n.trung = m.trung; n.danh = m.danh; n.no = m.no; nho.set(m, n);
    }
    for (const [m, [x, y, to]] of song[canh] || []) if (!nay.has(m) && m.hp <= 0) { chop(x, y - 20, 130 * to, [.6, .75, 1], .7, .5); for (let i = 0; i < 14 * to; i++) hat({ x: x + ng(-17, 17) * to, y: y - ng(0, 40) * to, vx: ng(-14, 14), vy: ng(-52, -16), t: ng(.7, 1.5), w: ng(2, 4), c: i % 3 ? [.55, .72, 1] : [1, .8, .5], a: .9 }); } song[canh] = nay;
  }
  function troi(k, dt, toi) {   // hạt bay theo từng mảnh: lá và đom đóm ở rừng, tàn lửa ở núi, bụi nắng ở thị trấn…
    const w = k.goc[0] / k.z, h = k.goc[1] / k.z, x = k.cam[0] + ng(-w, w), y = k.cam[1] + ng(-h, h), m = k.manh.find(m => Math.abs(x - m.x) / 1400 + Math.abs(y - m.y) / 840 < .97); if (!m || k.z < .3) return; const kieu = KHI[m.c][3], mua = Math.max(k.troi.mua, k.troi.giong);
    if (mua > .3) { for (let i = Math.floor(90 * dt * mua + Math.random()); i > 0; i--) { const x = k.cam[0] + ng(-w, w), y = k.cam[1] + ng(-h, h); if (k.manh.some(m => Math.abs(x - m.x) / 1400 + Math.abs(y - m.y) / 840 < .97)) hat({ x, y, w: 2.5, h: 1.3, lon: 2.4, t: .32, k: 4, c: [.75, .85, 1], a: .55 }); } if (kieu !== 'than') return; }   // giọt mưa bắn trên đất
    if (k.hoa > .01) for (let i = Math.floor(16 * dt * k.hoa + Math.random()); i > 0; i--) { const q = 1 - .45 * toi; hat({ x: x + ng(-90, 90), y: y - ng(0, 90), vx: ng(10, 30), vy: ng(16, 34), t: ng(4, 7), w: ng(2.8, 4), h: ng(1.6, 2.4), q: ng(0, 6), vq: ng(-2.5, 2.5), c: rgb(MAU_HOA[Math.floor(Math.random() * 4)]).map(v => v * q), k: 3, add: 0, mem: true, luon: true }); }   // cánh hoa đào, hoa mai ngày Tết
    if (kieu === 'than') { if (Math.random() < dt * 14) hat({ x, y, vx: ng(-10, 16), vy: ng(-46, -16), t: ng(2, 4), w: ng(1.8, 3.4), c: Math.random() < .5 ? [1, .42, .14] : [1, .66, .24], nhay: ng(2, 5), mem: true, luon: true }); return; }
    if (kieu === 'tim') { if (Math.random() < dt * 9) hat({ x, y, vx: ng(-8, 8), vy: ng(-20, -6), t: ng(3, 6), w: ng(2, 4), c: [.72, .58, 1], nhay: ng(1.5, 3), mem: true, luon: true }); return; }
    if (toi > .5 && kieu !== 'bui' || kieu === 'dom' && Math.random() < .3) { if (Math.random() < dt * 9) hat({ x, y, vx: ng(-12, 12), vy: ng(-9, 5), t: ng(3, 6), w: ng(3, 5), c: [.72, 1, .35], nhay: ng(2, 4), mem: true, luon: true }); }
    else { if (Math.random() < dt * 5) hat({ x, y, vx: ng(-10, 14), vy: ng(-7, 3), t: ng(3, 6), w: ng(1.4, 2.4), c: [1, .95, .7], a: .55, mem: true, luon: true }); if (kieu === 'la' && Math.random() < dt * 2.2) hat({ x, y: y - 60, vx: ng(14, 32), vy: ng(12, 22), t: ng(3, 5), w: 3.4, h: 2, q: ng(0, 6), vq: ng(-3, 3), c: Math.random() < .6 ? [.62, .32, .14] : [.42, .5, .16], k: 3, add: 0, mem: true, luon: true }); }
  }
  // pháo hoa đêm Tết trên thị trấn: k.phao 1 là thưa, 2 là dày
  function buocPhao(k, dt) {
    const m = k.phao && k.toi > .6 && k.manh.find(m => m.c === 'tran'); if (m && (choPhao -= dt) <= 0) { choPhao = k.phao > 1 ? ng(.3, .9) : ng(2.2, 4.6); const w = k.goc[0] / k.z, h = k.goc[1] / k.z; for (let i = 0; i < 6; i++) { const x = k.cam[0] + ng(-w, w) * .9, y = k.cam[1] + ng(-.75 * h, .3 * h); if (Math.abs(x - m.x) / 1400 + Math.abs(y - m.y) / 840 > .85) continue; const t = ng(.6, .9); k.tieng?.('phaobay', x, y); phao.push({ x, y, y0: y + ng(150, 230), t, T: t, c: rgb(MAU_PHAO[Math.floor(Math.random() * 6)]), c2: rgb(MAU_PHAO[Math.floor(Math.random() * 6)]), kieu: Math.floor(Math.random() * 3) }); break; } }
    for (const p of phao) { if ((p.t -= dt) > 0) { hat({ x: p.x + ng(-1, 1), y: p.y + (p.y0 - p.y) * (p.t / p.T) ** 1.6, vy: ng(10, 30), w: 3.4, t: ng(.2, .4), c: [1, .8, .45] }); continue; } const { x, y, c, c2, kieu } = p;
      k.tieng?.('phaono', x, y); chop(x, y + 50, 560, c, .85, .9); hat({ x, y, w: 46, t: .3, c: [1, .95, .85], a: .9 }); const tia = (n, v, c, o = {}) => { for (let i = 0; i < n; i++) { const a = (i + Math.random() * .5) / n * 6.283, s = v * ng(.9, 1.05); hat({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 12, g: 42, t: ng(1, 1.5), w: ng(13, 19), h: 3.6, k: 1, huong: true, c, a: 1.4, tat: 1.7, ...o }); } };
      if (kieu === 0) { tia(30, 200, c); tia(18, 115, c2); } else if (kieu === 1) { tia(26, 185, [1, .78, .36], { g: 75, t: 2, tat: 1.9, w: 22 }); tia(14, 90, [1, .9, .6], { g: 60, t: 1.7 }); } else { tia(34, 190, c, { tat: 2.2 }); for (let i = 0; i < 16; i++) hat({ x: x + ng(-55, 55), y: y + ng(-55, 55), vy: 16, t: ng(.9, 1.7), w: ng(4, 6), c: [1, .96, .82], nhay: ng(8, 14) }); } } phao = phao.filter(p => p.t > 0);
  }
  function veHat(k, n, tron) { const nw = k.anh.width / k.net / 2, nh = k.anh.height / k.net / 2; gl.useProgram(PH); gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, bh); gl.bufferSubData(gl.ARRAY_BUFFER, 0, D.subarray(0, n * 11)); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, tron); gl.uniform2f(uh.goc, nw, nh); gl.uniform2f(uh.cam, k.cam[0] + (nw - k.goc[0]) / k.z, k.cam[1] + (nh - k.goc[1]) / k.z); gl.uniform1f(uh.z, k.z); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); }
  return {
    rung: s => { rung = Math.max(rung, s); }, get so() { return H.length; }, get hong() { return hong || gl.isContextLost(); }, ghiNhan, xoa() { H = []; den = []; phao = []; song = {}; },
    // k: { anh, goc: [ox, oy], cam: [x, y], z, T, toi 0–1, chieu 0–1, dem: màu trời đêm, manh: [{ c, x, y }] tâm các mảnh, bien: [x, y, rx, ry] hình thoi ngoài, denS: [{ x, y, r, c, w }] theo bản đồ lớn, troi: { mua, suong, giong } 0–1, tuyet 0–1, hoa 0–1 (cánh hoa Tết), phao 0–2 (pháo hoa), tieng(tên, x, y, to): kêu một tiếng }
    ve(k) {
      const dt = Math.min(.05, Math.max(0, k.T - cu)); cu = k.T; troi(k, dt, k.toi); buocPhao(k, dt); const Wp = k.anh.width, Hp = k.anh.height; if (canvas.width !== Wp || canvas.height !== Hp) { canvas.width = Wp; canvas.height = Hp; } gl.viewport(0, 0, Wp, Hp);
      den = den.filter(d => (d.t -= dt) > 0); rung = Math.max(0, rung - dt); loe = Math.max(0, loe - dt * 3.2); if (k.troi.giong > .8 && Math.random() < dt / 9) { loe = Math.max(loe, .55); k.tieng?.('sam', null, 0, .45); } const nx = k.goc[0] / k.z + 60, ny = k.goc[1] / k.z + 60, L = [...den.map(d => ({ ...d, w: d.w * d.t / d.T })), ...k.denS].filter(d => Math.abs(d.x - k.cam[0]) < nx * 1.4 + d.r && Math.abs(d.y - k.cam[1]) < ny * 1.4 + d.r).slice(0, 300);
      const dw = Math.max(1, Wp >> 2), dh = Math.max(1, Hp >> 2); gl.activeTexture(gl.TEXTURE0); gl.bindFramebuffer(gl.FRAMEBUFFER, boDen); if (coDen !== dw + 'x' + dh) { coDen = dw + 'x' + dh; gl.bindTexture(gl.TEXTURE_2D, anhDen); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, dw, dh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, anhDen, 0); }
      gl.viewport(0, 0, dw, dh); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); L.forEach((d, i) => D.set([d.x, d.y, d.r, d.r / 1.45, ...d.c, d.w * .6, 0, 5, 1], i * 11)); if (L.length) veHat(k, L.length, gl.ONE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, Wp, Hp); gl.disable(gl.BLEND); gl.useProgram(PC); gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, bo); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, anhDen); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, k.anh); gl.uniform1i(uc.anh, 0); gl.uniform1i(uc.den, 1);
      const mv = new Float32Array(16).fill(1e7), sv = new Float32Array(16); k.manh.forEach((m, i) => { const [mau, dam, tia, , sang] = KHI[m.c]; mv.set([m.x, m.y, dam, tia], i * 4); sv.set([...mau, sang], i * 4); });
      gl.uniform2f(uc.co, Wp, Hp); gl.uniform2f(uc.goc, k.anh.width / k.net / 2, k.anh.height / k.net / 2); gl.uniform2f(uc.cam, k.cam[0] + (k.anh.width / k.net / 2 - k.goc[0]) / k.z, k.cam[1] + (k.anh.height / k.net / 2 - k.goc[1]) / k.z); gl.uniform2f(uc.giat, rung ? Math.sin(k.T * 71) * rung * .014 : 0, rung ? Math.cos(k.T * 63) * rung * .014 : 0);
      gl.uniform1f(uc.z, k.z); gl.uniform1f(uc.T, k.T % 3600); gl.uniform1f(uc.toi, k.toi); gl.uniform1f(uc.chieu, k.chieu); gl.uniform3f(uc.dem, ...k.dem); gl.uniform4f(uc.bien, ...k.bien); gl.uniform4fv(uc.manh, mv); gl.uniform4fv(uc.suong, sv); gl.uniform4f(uc.troi, k.troi.mua, k.troi.suong, k.troi.giong, loe * loe); gl.uniform1f(uc.tuyet, k.tuyet || 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      let n = 0; H = H.filter(h => (h.t -= dt) > 0); for (const h of H) { h.vy += h.g * dt; const m = Math.exp(-h.tat * dt); h.vx *= m; h.vy *= m; h.x += (h.vx + (h.luon ? Math.sin(k.T * 1.3 + h.T * 9) * 9 : 0)) * dt; h.y += (h.vy + (h.luon ? Math.cos(k.T * 1.1 + h.T * 7) * 6 : 0)) * dt; h.q += h.vq * dt; const p = h.t / h.T, a = h.a * (h.mem ? Math.min(1, p * 4, (1 - p) * 4) : p) * (h.nhay ? .35 + .65 * Math.max(0, Math.sin(k.T * h.nhay + h.T * 20)) : 1), s = 1 + h.lon * (1 - p); D.set([h.x, h.y, h.w * s, h.h * s, ...h.c, a, h.huong ? Math.atan2(h.vy, h.vx) : h.q, h.k, h.add], n++ * 11); }
      if (n) veHat(k, n, gl.ONE_MINUS_SRC_ALPHA);
    },
  };
}
