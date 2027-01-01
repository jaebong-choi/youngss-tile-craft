/* 작업판: WebGL2 한 장으로 바탕, 본드 결, 타일 유약, 줄눈, 때를 그린다. 좌표 단위는 타일 한 칸. */
'use strict';
const ADH = 72, GR = 14; /* 본드 캔버스 해상도, 계산용 격자 해상도(칸당) */
const VS = `#version 300 es
in vec2 a;out vec2 v;void main(){v=a*vec2(.5,-.5)+.5;gl_Position=vec4(a,0,1);}`;
const FS = `#version 300 es
precision highp float;precision highp int;
in vec2 v;out vec4 o;
uniform vec2 uN;uniform sampler2D uCol,uAdh,uGrid,uTile,uPlan;
uniform sampler2D uMap,uDst;uniform float uMos;uniform vec3 uGrout;uniform float uBase,uGhost,uShift,uGleam,uWet;
const float J=.022,R=.016;const vec3 L=vec3(-.42,-.6,.68);
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15;}
vec4 tileAt(vec2 c){if(c.x<0.||c.y<0.||c.x>=uN.x||c.y>=uN.y)return vec4(0);return texelFetch(uTile,ivec2(c),0);}
float sd(vec2 f){vec2 q=abs(f-.5)-(.5-J-R);return length(max(q,0.))+min(max(q.x,q.y),0.)-R;}
/* 조각 타일: uMap은 조각 번호, uDst는 조각 가장자리까지의 거리 */
int idAt(vec2 p){if(p.x<0.||p.y<0.||p.x>=uN.x||p.y>=uN.y)return -1;vec2 q=texelFetch(uMap,ivec2(p*100.),0).rg;return int(q.r*255.+.5)+int(q.g*255.+.5)*256;}
vec4 pieceAt(int i){return i<0?vec4(0):texelFetch(uTile,ivec2(i%32,i/32),0);}
float dst(vec2 p){return textureLod(uDst,p/uN,0.).r*.12;}
float cover(vec2 p,float s,out float rz){if(uMos>.5){vec4 q=pieceAt(idAt(p));rz=q.r;return q.a>.5?smoothstep(s,-s,J-dst(p)):0.;}vec4 t=tileAt(floor(p));rz=t.r;return t.a>.5?smoothstep(s,-s,sd(fract(p))):0.;}
vec2 uvIn(vec2 c,vec2 f){return uMos>.5?(c+f)/uN:(c+clamp((f-J)/(1.-2.*J),.006,.994))/uN;}
float lumAt(vec2 c,vec2 f){return dot(textureLod(uCol,uvIn(c,f),1.3).rgb,vec3(.3,.45,.25));}
float pane(vec2 q,float s){vec2 a=abs(q)-vec2(.17,.25);float m=smoothstep(s,-s,max(a.x,a.y));m*=smoothstep(.006,.02,abs(q.x))*smoothstep(.006,.02,abs(q.y+.06));return m;}
void main(){
 vec2 p=v*uN,c=floor(p),f=fract(p);bool mo=uMos>.5;int id0=mo?idAt(p):0;vec4 t=mo?pieceAt(id0):tileAt(c);float aa=max(fwidth(p.x),.004),d=mo?J-dst(p):sd(f);vec2 hc=mo?vec2(float(id0%32),float(id0/32)):c;
 vec2 g=texture(uGrid,v).rg;float n1=fbm(p*5.),n2=fbm(p*17.);
 /* 바탕 */
 vec3 wood=mix(vec3(.80,.63,.42),vec3(.90,.76,.55),fbm(vec2(p.x*.55+3.,p.y*7.)+ns(p*.6)*1.6))*(.95+.08*n2);
 vec3 mort=mix(vec3(.56,.52,.47),vec3(.72,.68,.62),n1)*(.88+.22*n2);
 vec3 col=mix(wood,mort,uBase);
 float e=1.6/${ADH}.;vec2 eu=e/uN;
 float h=texture(uAdh,v).r,hx=texture(uAdh,v+vec2(eu.x,0)).r-texture(uAdh,v-vec2(eu.x,0)).r,hy=texture(uAdh,v+vec2(0,eu.y)).r-texture(uAdh,v-vec2(0,eu.y)).r;
 vec3 nA=normalize(vec3(-vec2(hx,hy)*.85+(n2-.5)*.16,1.));float a=smoothstep(.10,.24,h+(n2-.5)*.05);
 float dA=dot(nA,L)/L.z;vec3 adh=vec3(.90,.885,.85)*(.5+.5*dA)+pow(max(dot(nA,normalize(L+vec3(0,0,1))),0.),40.)*.16;
 col=mix(col,adh*(.84+.2*h),a);
 if(uGhost>0.&&t.a<.5){vec3 pl=texture(uPlan,uvIn(c,f)).rgb;float m=smoothstep(aa,-aa,d);col=mix(col,pl,uGhost*m*(mo?.5:.34));}
 /* 그림자 */
 float rz,sh=0.;sh=max(sh,cover(p+vec2(-.028,-.042),.035,rz));sh=max(sh,cover(p+vec2(-.06,-.085),.06,rz)*rz);
 col*=1.-.42*sh;
 /* 줄눈 */
 float gm=smoothstep(.36,.6,g.g+(n2-.5)*.25);
 col=mix(col,uGrout*(.84+.1*n1+.16*n2)*(1.-.10*sh),gm);
 /* 타일 */
 float m=t.a>.5?smoothstep(aa*.8,-aa*.8,d):0.,spec=0.;
 if(m>0.){
  vec2 dx=dFdx(p)/uN,dy=dFdy(p)/uN;vec3 tc=textureGrad(uCol,uvIn(c,f),dx,dy).rgb;
  float q=.011,l0=lumAt(c,f);vec2 gr=vec2(lumAt(c,f+vec2(q,0))-lumAt(c,f-vec2(q,0)),lumAt(c,f+vec2(0,q))-lumAt(c,f-vec2(0,q)));
  vec2 nn=-gr*.42;vec2 bd;if(mo){vec2 gd=vec2(dst(p+vec2(.012,0))-dst(p-vec2(.012,0)),dst(p+vec2(0,.012))-dst(p-vec2(0,.012)));bd=-gd/max(length(gd),.004)*max(.034+d,0.);}else{vec2 b=abs(f-.5)-(.5-J-.05);bd=max(b,0.)*sign(f-.5);}nn+=bd*bd*sign(bd)*234.+bd*3.;
  float id=h2(hc+1.7),id2=h2(hc*1.3+9.1);nn+=vec2(id-.5,id2-.5)*(mo?.10:.035)+(t.gb-.5)*.55*step(.01,t.r);nn+=(vec2(ns(p*2.3),ns(p*2.3+31.))-.5)*.05;
  vec3 N=normalize(vec3(nn,1.));float df=dot(N,L)/L.z;
  tc=mix(tc,vec3(1),(n1-.5)*.28*(1.-l0));tc*=.965+.05*id;tc*=.5+.5*df;tc*=1.+t.r*.05;
  /* 줄눈 때: 무늬의 오목한 선에 더 남는다 */
  float hz=g.r,am=clamp(hz*(.72+.55*fbm(p*vec2(5.,13.)+n1*3.))+hz*(1.-l0)*.3,0.,1.);am=smoothstep(.02,.95,am)*.96;
  tc=mix(tc,uGrout*(.86+.16*n2),am);
  float gl=(1.-am);vec3 H=normalize(L+vec3(0,0,1));
  spec=pow(max(dot(N,H),0.),90.)*.20*gl;
  vec2 wp=(p-uN*.5)/max(uN.x,uN.y);vec2 rf=wp+N.xy*.5+vec2(.20+uShift,.17);
  spec+=pane(rf*mat2(1.,.12,0.,1.),.02)*(.17+.1*uWet)*gl;spec+=pane(rf-vec2(.46,.05),.03)*.07*gl;
  float gw=(p.x+p.y*.55)/(uN.x+uN.y*.55);spec+=smoothstep(.09,0.,abs(gw-uGleam+N.x*.10))*.55*gl;
  float sh2=0.,rn;for(int k=0;k<2;k++){vec2 pp=p+(k==0?vec2(-.05,-.07):vec2(-.02,-.035));if(mo?idAt(pp)!=id0:floor(pp)!=c){float cv=cover(pp,.05,rn);sh2=max(sh2,cv*max(rn-t.r,0.));}}
  tc*=1.-.5*sh2;
  col=mix(col,tc+spec,m);
 }
 o=vec4(col,1);
}`;
class Board {
  constructor(cv) {
    this.cv = cv; const gl = this.gl = cv.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: false }); if (!gl) throw new Error('webgl2');
    this.init(); cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => { this.init(); if (this.d) { this.alloc(); this.cells.forEach((t, n) => t && this.blit(n)); } });
  }
  init() {
    const gl = this.gl, sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(o)); return o; };
    const p = this.pr = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'a'), 2, gl.FLOAT, false, 0, 0);
    this.u = {}; for (const n of ['uN', 'uCol', 'uAdh', 'uGrid', 'uTile', 'uPlan', 'uGrout', 'uBase', 'uGhost', 'uShift', 'uGleam', 'uWet', 'uMap', 'uDst', 'uMos']) this.u[n] = gl.getUniformLocation(p, n);
    this.t = {}; ['uCol', 'uAdh', 'uGrid', 'uTile', 'uPlan', 'uMap', 'uDst'].forEach((n, i) => { this.t[n] = gl.createTexture(); gl.uniform1i(this.u[n], i); this.t[n].i = i; });
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  }
  bind(n) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + this.t[n].i); gl.bindTexture(gl.TEXTURE_2D, this.t[n]); }
  flt(min, mag) { const gl = this.gl; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, mag); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); }
  start(d, base) {
    this.d = d; this.c = d.cols; this.r = d.rows; const mo = this.mo = d.mosaic ? mosaicOf(d) : null, n = mo ? mo.cells.length : this.c * this.r; this.tw = mo ? 32 : this.c; this.th = mo ? Math.ceil(n / 32) : this.r; this.gw = this.c * GR; this.gh = this.r * GR;
    this.cells = Array(n).fill(null); this.old = Array(n).fill(0); this.raise = new Float32Array(n); this.tl = new Uint8Array(this.tw * this.th * 4);
    this.adh = mk(this.c * ADH, this.r * ADH); this.ax = this.adh.getContext('2d'); this.ax.fillStyle = '#000'; this.ax.fillRect(0, 0, this.adh.width, this.adh.height);
    this.cov = new Uint8Array(this.gw * this.gh); this.hz = new Float32Array(this.gw * this.gh); this.fl = new Float32Array(this.gw * this.gh); this.gb = new Uint8Array(this.gw * this.gh * 2);
    this.joint = new Uint8Array(this.gw * this.gh); for (let y = 0; y < this.gh; y++) for (let x = 0; x < this.gw; x++) { const a = x % GR, b = y % GR, e = k => k === 0 || k === GR - 1; if (mo ? mo.map[(Math.floor((y + .5) / GR * 100) * mo.mw + Math.floor((x + .5) / GR * 100)) * 4] / 255 * 12 < 4 : e(a) || e(b)) this.joint[y * this.gw + x] = 1; }
    this.grout = [.93, .93, .91]; this.base = base; this.ghost = 0; this.gleam = -1; this.wet = 0; this.shift = 0; this.alloc();
  }
  alloc() {
    const gl = this.gl; this.bind('uCol'); this.mo ? gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, mosaicPic(this.d, TS)) : gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, this.c * TS, this.r * TS, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); this.flt(gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR);
    this.bind('uPlan'); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, flatPanelFull(this.d)); this.flt(gl.LINEAR, gl.LINEAR);
    const m = this.mo, mw = m ? m.mw : 1, mh = m ? m.mh : 1, ids = new Uint8Array(mw * mh * 2), ds = new Uint8Array(mw * mh); if (m) for (let i = 0; i < ds.length; i++) { ds[i] = m.map[i * 4]; ids[i * 2] = m.map[i * 4 + 1]; ids[i * 2 + 1] = m.map[i * 4 + 2]; }
    this.bind('uMap'); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, mw, mh, 0, gl.RG, gl.UNSIGNED_BYTE, ids); this.flt(gl.NEAREST, gl.NEAREST); this.bind('uDst'); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, mw, mh, 0, gl.RED, gl.UNSIGNED_BYTE, ds); this.flt(gl.LINEAR, gl.LINEAR);
    this.dirty = { adh: 1, grid: 1, tile: 1, mip: 1 };
  }
  blit(n, src) { if (this.mo) return; const t = this.cells[n], gl = this.gl; this.bind('uCol'); gl.texSubImage2D(gl.TEXTURE_2D, 0, (n % this.c) * TS, Math.floor(n / this.c) * TS, gl.RGBA, gl.UNSIGNED_BYTE, src || tileCanvas(this.d, t[0], t[1])); this.dirty.mip = this.dirty.tile = 1; }
  set(n, t) { this.cells[n] = t; if (t) this.blit(n); this.dirty.tile = 1; }
  setOld(n, hp, src) { this.old[n] = hp; if (hp) this.blit(n, src); this.dirty.tile = 1; }
  render() {
    const gl = this.gl, D = this.dirty; if (gl.isContextLost()) return;
    if (D.adh) { this.bind('uAdh'); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, this.adh); this.flt(gl.LINEAR, gl.LINEAR); D.adh = 0; }
    if (D.grid) { for (let i = 0; i < this.hz.length; i++) { this.gb[i * 2] = this.hz[i] * 255; this.gb[i * 2 + 1] = this.fl[i] * 255; } this.bind('uGrid'); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, this.gw, this.gh, 0, gl.RG, gl.UNSIGNED_BYTE, this.gb); this.flt(gl.LINEAR, gl.LINEAR); D.grid = 0; }
    if (D.tile) { for (let i = 0; i < this.cells.length; i++) { const k = (i * 7919) % 97 / 97, z = Math.max(0, this.raise[i]); this.tl[i * 4] = z * 255; this.tl[i * 4 + 1] = 128 + (k > .5 ? 1 : -1) * z * 110; this.tl[i * 4 + 2] = 128 + (k % .5 > .25 ? 1 : -1) * z * 110; this.tl[i * 4 + 3] = this.cells[i] || this.old[i] ? 255 : 0; } this.bind('uTile'); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, this.tw, this.th, 0, gl.RGBA, gl.UNSIGNED_BYTE, this.tl); this.flt(gl.NEAREST, gl.NEAREST); D.tile = 0; }
    if (D.mip) { this.bind('uCol'); gl.generateMipmap(gl.TEXTURE_2D); D.mip = 0; }
    gl.viewport(0, 0, this.cv.width, this.cv.height); const u = this.u; gl.uniform2f(u.uN, this.c, this.r); gl.uniform3fv(u.uGrout, this.grout); gl.uniform1f(u.uBase, this.base); gl.uniform1f(u.uGhost, this.ghost); gl.uniform1f(u.uGleam, this.gleam); gl.uniform1f(u.uShift, this.shift); gl.uniform1f(u.uWet, this.wet); gl.uniform1f(u.uMos, this.mo ? 1 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  snap(w = 900) { const W = this.cv.width, H = this.cv.height; this.cv.width = w; this.cv.height = Math.round(w * this.r / this.c); this.render(); const c = mk(this.cv.width, this.cv.height); c.getContext('2d').drawImage(this.cv, 0, 0); this.cv.width = W; this.cv.height = H; this.render(); return c; }
  /* 원형 붓으로 격자를 훑는다 */
  dab(px, py, r, fn) { const x0 = Math.max(0, Math.floor((px - r) * GR)), x1 = Math.min(this.gw - 1, Math.ceil((px + r) * GR)), y0 = Math.max(0, Math.floor((py - r) * GR)), y1 = Math.min(this.gh - 1, Math.ceil((py + r) * GR)); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = Math.hypot((x + .5) / GR - px, (y + .5) / GR - py) / r; if (d < 1) fn(y * this.gw + x, d, x, y); } this.dirty.grid = 1; }
  /* 납작한 도구(폭 w, 각도 a)로 a→b를 훑는다 */
  swipe(ax, ay, bx, by, ang, w, fn) { const L = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.ceil(L * GR * 1.4)), m = Math.ceil(w * GR * 1.4), nx = -Math.sin(ang), ny = Math.cos(ang); for (let i = 0; i <= n; i++) { const X = ax + (bx - ax) * i / n, Y = ay + (by - ay) * i / n; for (let j = 0; j <= m; j++) { const k = (j / m - .5) * w, x = Math.floor((X + nx * k) * GR), y = Math.floor((Y + ny * k) * GR); if (x >= 0 && y >= 0 && x < this.gw && y < this.gh) fn(y * this.gw + x); } } this.dirty.grid = 1; }
  comb(prev, cur, w, teeth) { /* 톱니 흙손: 바닥을 얇게 깔고 골을 세운다 */
    const x = this.ax, K = ADH, pt = (q, k) => [(q.x - Math.sin(q.a) * k) * K, (q.y + Math.cos(q.a) * k) * K], e = w / 2;
    const A = pt(prev, -e), C = pt(prev, e), D = pt(cur, e), E = pt(cur, -e); x.fillStyle = x.strokeStyle = 'rgb(84,84,84)'; x.lineWidth = 2; x.lineJoin = 'round'; x.beginPath(); x.moveTo(...A); x.lineTo(...C); x.lineTo(...D); x.lineTo(...E); x.closePath(); x.fill(); x.stroke();
    x.lineCap = 'butt'; const P = w / teeth; for (const [c, k] of [['rgb(150,150,150)', .62], ['rgb(215,215,215)', .34]]) { x.strokeStyle = c; x.lineWidth = P * K * k; x.beginPath(); for (let i = 0; i < teeth; i++) { const o = -e + P * (i + .5), a = pt(prev, o), b = pt(cur, o), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; x.moveTo(a[0] - (b[0] - a[0]) / l * 1.5, a[1] - (b[1] - a[1]) / l * 1.5); x.lineTo(...b); } x.stroke(); }
    this.swipe(prev.x, prev.y, cur.x, cur.y, cur.a, w, i => { this.cov[i] = 1; }); this.dirty.adh = 1;
  }
  coverage() { let s = 0; for (const v of this.cov) s += v; return s / this.cov.length; }
  covCell(n) { if (this.mo) { const s = this.mo.cells[n]; return this.cov[Math.min(this.gh - 1, Math.floor(s.y / 100 * GR)) * this.gw + Math.min(this.gw - 1, Math.floor(s.x / 100 * GR))]; } const ci = n % this.c, cj = Math.floor(n / this.c); let s = 0; for (let y = 0; y < GR; y++) for (let x = 0; x < GR; x++) s += this.cov[(cj * GR + y) * this.gw + ci * GR + x]; return s / GR / GR; }
  filled() { let a = 0, b = 0; for (let i = 0; i < this.fl.length; i++) if (this.joint[i]) { b++; if (this.fl[i] > .6) a++; } return a / b; }
  clean() { let a = 0, b = 0; for (let i = 0; i < this.hz.length; i++) if (!this.joint[i]) { b++; if (this.hz[i] < .1) a++; } return a / b; }
}
function flatPanelFull(d) { if (d.mosaic) return mosaicPic(d, 112); const p = planOf(d), S = 112, c = mk(d.cols * S, d.rows * S), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; p.forEach((t, n) => x.drawImage(tileCanvas(d, t[0], t[1]), (n % d.cols) * S, Math.floor(n / d.cols) * S, S, S)); return c; }
