/* 그림 타일(아줄레주 패널). 타일 한 장이 100 단위. 다섯 단계 푸른색과 노랑·빨강만 쓴다. */
'use strict';
const B = ['#f7fafc', '#d3e2f6', '#a3c1ec', '#6b97da', '#2f62b8', '#173a86'], YE = '#f2b632', YD = '#c98714', RE = '#cf4436';
function hatch(x, d, col, gap = 7, w = 1.4, ang = .8) { x.save(); x.clip(new Path2D(d)); x.rotate(ang); pen(x, col, w); x.beginPath(); for (let i = -900; i < 1100; i += gap) { x.moveTo(-900, i); x.lineTo(1200, i); } x.stroke(); x.restore(); }
function frame(x, W, H) {
  pen(x, B[5], 5); x.strokeRect(5, 5, W - 10, H - 10); x.fillStyle = B[1]; x.beginPath(); x.rect(9, 9, W - 18, H - 18); x.rect(34, 34, W - 68, H - 68); x.fill('evenodd'); pen(x, B[4], 2.6); x.strokeRect(34, 34, W - 68, H - 68);
  const run = (len, tx, ty, a) => { x.save(); x.translate(tx, ty); x.rotate(a); const n = Math.round((len - 90) / 34), s = (len - 90) / n; for (let i = 0; i < n; i++) { x.save(); x.translate(45 + s * (i + .5), 0); x.scale(1, i % 2 ? 1 : -1); path(x, `M${-s / 2},0C${-s / 4},-11 ${s / 4},-11 ${s / 2},0`, null, B[4], 2.4); leaf(x, 0, -2, 11, 3.4, 1.2, B[3]); x.restore(); } x.restore(); };
  run(W, 0, 21, 0); run(W, 0, H - 21, 0); run(H, 21, 0, Math.PI / 2); run(H, W - 21, 0, Math.PI / 2);
  for (const [a, b] of [[27, 27], [W - 27, 27], [27, H - 27], [W - 27, H - 27]]) { disc(x, a, b, 21, B[0], B[4], 2.6); flower(x, a, b, 16, 8, B[4], B[5], YE); }
}
function sky(x, W, H, y) { const g = x.createLinearGradient(0, 30, 0, y); g.addColorStop(0, B[2]); g.addColorStop(1, B[0]); x.fillStyle = g; x.fillRect(0, 0, W, y); }
function cloud(x, cx, cy, s) { x.save(); x.translate(cx, cy); x.scale(s, s); path(x, 'M-46,10C-60,10 -60,-8 -44,-8C-42,-26 -18,-28 -12,-16C-4,-30 22,-26 22,-10C40,-16 52,8 34,10Z', B[0], B[3], 2); path(x, 'M-34,2C-24,6 -10,6 0,1M8,2C16,5 24,4 28,1', null, B[2], 2); x.restore(); }
function water(x, W, y0, y1) { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, B[2]); g.addColorStop(1, B[4]); x.fillStyle = g; x.fillRect(0, y0, W, y1 - y0); for (let y = y0 + 8, k = 0; y < y1; y += 11 + k, k += 1.2) for (let i = -1; i < W / 46; i++) { const a = i * 52 + (Math.round(y) % 3) * 17; path(x, `M${a},${y}q9,-7 18,0q8,5 17,0`, null, k > 4 ? B[1] : B[0], 2); } }
function gull(x, a, b, s) { x.save(); x.translate(a, b); x.scale(s, s); path(x, 'M-16,-4C-10,-12 -4,-8 0,0C4,-8 10,-12 16,-4', null, B[5], 3); x.restore(); }
function house(x, a, y, w, h, o = {}) {
  const t = o.t ?? 0; x.fillStyle = B[t]; x.fillRect(a, y - h, w, h); pen(x, B[4], 2); x.strokeRect(a, y - h, w, h);
  path(x, `M${a - 4},${y - h}L${a + w / 2},${y - h - (o.r ?? 18)}L${a + w + 4},${y - h}Z`, B[o.rt ?? 3], B[5], 2);
  const n = Math.max(1, Math.floor(w / 24)), m = Math.max(1, Math.floor(h / 34));
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const X = a + (i + .5) * w / n - 5, Y = y - h + 10 + j * 32; x.fillStyle = B[4]; x.fillRect(X, Y, 10, 16); x.fillStyle = B[1]; x.fillRect(X + 1.5, Y + 2, 3, 12); path(x, `M${X - 3},${Y + 18}h16`, null, B[5], 1.8); }
}
const MURALS = {
  sardine(x, W, H) {
    x.fillStyle = B[0]; x.fillRect(0, 0, W, H);
    for (let j = 0; j < 7; j++) for (let i = 0; i < 9; i++) path(x, `M${i * 50 + (j % 2) * 25},${j * 50}q12,-9 25,0q12,9 25,0`, null, B[1], 3);
    const fish = (cx, cy, s, flip, t) => {
      x.save(); x.translate(cx, cy); x.scale(flip * s, s); const b = 'M-140,2C-110,-38 20,-46 98,-10L142,-36C132,-12 132,14 142,38L98,13C20,46 -110,40 -140,2Z';
      path(x, b, B[1]); x.save(); x.clip(new Path2D(b)); path(x, 'M-150,-4C-60,-16 40,-14 150,-4V-60H-150Z', B[t]); for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) path(x, `M${-58 + i * 17 + (j % 2) * 8},${-20 + j * 13}q9,6.500 0,13`, null, j < 1 ? B[2] : B[3], 2.2); x.restore();
      path(x, b, null, B[5], 4); path(x, 'M-82,-27C-66,-10 -66,14 -82,29', null, B[5], 3.4); disc(x, -108, -7, 8, B[0], B[5], 3); disc(x, -109, -7, 3, B[5]); path(x, 'M-136,9Q-122,15 -112,11', null, B[5], 2.6);
      path(x, 'M-20,-35C-10,-58 24,-52 34,-30Z', B[3], B[5], 3); path(x, 'M-40,34C-34,50 -14,50 -8,35Z', B[3], B[5], 3); path(x, 'M104,-4L132,-22M106,2H130M104,8L132,24', null, B[4], 2.4); for (let i = 0; i < 5; i++) disc(x, -50 + i * 26, 4, 3.4, B[5]); x.restore();
    };
    fish(206, 88, .98, 1, 4); fish(194, 156, .98, -1, 3); fish(206, 224, .98, 1, 4);
    for (const [a, b] of [[66, 262], [338, 46]]) { disc(x, a, b, 21, YE, YD, 3); disc(x, a, b, 16, '#fff6d4'); spin(x, a, b, 8, () => path(x, 'M0,-3L-4,-13H4Z', YE)); }
    for (const [a, b, r] of [[58, 48, .6], [342, 262, 3.6]]) { leaf(x, a, b, 26, 7, r, B[3], B[5], 2); leaf(x, a, b, 22, 6, r + .9, B[2], B[5], 2); leaf(x, a, b, 22, 6, r - .9, B[2], B[5], 2); }
    pen(x, B[5], 6); x.strokeRect(6, 6, W - 12, H - 12); pen(x, YE, 4); x.strokeRect(14, 14, W - 28, H - 28);
  },
  tram(x, W, H) {
    sky(x, W, H, 250); cloud(x, 250, 72, .9);
    house(x, 34, 330, 74, 210, { r: 22 }); house(x, 104, 322, 54, 160, { t: 1, rt: 4 }); house(x, 394, 330, 74, 226, { r: 22, t: 1 }); house(x, 344, 322, 54, 150, { rt: 4 });
    path(x, 'M158,300L344,300L470,370H30Z', B[1]); path(x, 'M0,400V344L158,296H344L500,344V400Z', B[2]); for (let i = 0; i < 9; i++) path(x, `M${40 + i * 52},${350 + (i % 2) * 12}q12,-6 24,0`, null, B[3], 2);
    path(x, 'M206,400L232,300M296,400L270,300', null, B[5], 4);
    path(x, 'M34,96C140,130 360,130 466,92M108,150C180,164 320,164 394,148', null, B[4], 1.8);
    path(x, 'M251,112L238,128L264,128Z', null, B[5], 3); path(x, 'M251,92V112', null, B[5], 3);
    path(x, 'M168,342V160C168,138 196,128 251,128C306,128 334,138 334,160V342Z', YE, B[5], 4.5);
    path(x, 'M168,172C190,160 312,160 334,172V160C334,138 306,128 251,128C196,128 168,138 168,160Z', B[0], B[5], 3.4);
    x.fillStyle = B[5]; x.fillRect(222, 138, 58, 22); x.fillStyle = YE; x.font = '700 19px Hahmlet, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('28', 251, 150);
    for (const [a, w] of [[180, 36], [222, 58], [286, 36]]) { x.fillStyle = B[2]; x.fillRect(a, 182, w, 66); path(x, `M${a},${236}L${a + w * .7},${182}H${a + w * .35}L${a},${210}Z`, B[1]); pen(x, B[5], 3.4); x.strokeRect(a, 182, w, 66); }
    disc(x, 251, 222, 8, B[5]); path(x, 'M240,248C240,232 262,232 262,248Z', B[5]); path(x, 'M168,262H334', null, B[5], 3); x.fillStyle = B[0]; x.fillRect(170, 264, 162, 12); path(x, 'M168,278H334', null, B[5], 3);
    disc(x, 251, 300, 15, B[0], B[5], 4); disc(x, 251, 300, 8, '#fff3c4', YD, 2); disc(x, 192, 304, 6, RE, B[5], 2.4); disc(x, 310, 304, 6, RE, B[5], 2.4);
    path(x, 'M158,332H344V348H158Z', B[4], B[5], 3.4); path(x, 'M178,348H324L312,364H190Z', B[5]);
    for (const [a, b, c] of [[72, 176, YE], [432, 168, RE]]) { path(x, `M${a - 20},${b}h40v8h-40z`, B[4]); for (let i = 0; i < 4; i++) disc(x, a - 15 + i * 10, b - 4, 5, c, B[5], 1.4); }
    frame(x, W, H);
  },
  belem(x, W, H) {
    sky(x, W, H, 360); cloud(x, 98, 110, .9); cloud(x, 318, 158, .8); gull(x, 300, 92, 1); gull(x, 328, 108, .7); gull(x, 82, 210, .8);
    water(x, W, 352, H);
    x.save(); x.translate(84, 348); path(x, 'M-26,0C-22,15 22,15 28,-4L-18,-2Z', B[4], B[5], 2.4); path(x, 'M0,-2V-52', null, B[5], 2.6); path(x, 'M0,-50C22,-44 22,-20 2,-10Z', B[0], B[5], 2); path(x, 'M9,-40V-20M3,-30H17', null, RE, 3.4); x.restore();
    const merlon = (a, y, w, n) => { for (let i = 0; i < n; i++) { const s = w / n, X = a + i * s + 1.5; path(x, `M${X},${y}v-12l${(s - 3) / 2},-6l${(s - 3) / 2},6v12z`, B[0], B[5], 2); path(x, `M${X + (s - 3) / 2},${y - 12}v8M${X + (s - 3) / 2 - 2.6},${y - 8}h5.2`, null, B[4], 1.4); } };
    const box = (a, y, w, h) => { const d = `M${a},${y}h${w}v${h}h${-w}z`; path(x, d, B[0]); hatch(x, `M${a + w * .66},${y}h${w * .34}v${h}h${-w * .34}z`, B[2], 6, 2); path(x, d, null, B[5], 3); };
    const turret = (a, y, s = 1) => { x.save(); x.translate(a, y); x.scale(s, s); path(x, 'M-13,0H13V36C13,48 5,54 0,60C-5,54 -13,48 -13,36Z', B[1], B[5], 2.8); path(x, 'M-15,0C-15,-20 -6,-26 0,-32C6,-26 15,-20 15,0Z', B[3], B[5], 2.8); path(x, 'M-7,-2C-7,-14 -3,-20 0,-25M7,-2C7,-14 3,-20 0,-25', null, B[1], 1.8); disc(x, 0, -35, 4, YE, B[5], 1.8); x.fillStyle = B[5]; x.fillRect(-4, 12, 8, 14); x.restore(); };
    box(160, 156, 108, 190); merlon(160, 156, 108, 6); box(178, 112, 72, 40); merlon(178, 112, 72, 4);
    turret(160, 140, .82); turret(268, 140, .82);
    path(x, 'M150,232H278V246H150Z', B[2], B[5], 2.8); for (let i = 0; i < 7; i++) path(x, `M${156 + i * 17.4},${232}v-26c0,-10 14,-10 14,0v26`, B[4], B[5], 2); path(x, 'M148,204H280', null, B[5], 3);
    path(x, 'M200,196V178C200,166 228,166 228,178V196Z', B[5]); path(x, 'M197,272h34v40h-34z', B[1], B[5], 2.6); path(x, 'M214,277v30M202,290h24', null, YD, 4);
    path(x, 'M108,372V330H322V372L304,402H126Z', B[0], B[5], 3.4); hatch(x, 'M236,330H322V372L304,402H236Z', B[2], 6, 2); merlon(108, 330, 214, 11); path(x, 'M108,346H322', null, YE, 4); path(x, 'M108,352H322', null, B[4], 2);
    for (let i = 0; i < 6; i++) path(x, `M${128 + i * 32},${384}v-12c0,-8 13,-8 13,0v12z`, B[5]);
    turret(108, 326, .8); turret(322, 326, .8); turret(215, 326, .7);
    path(x, 'M90,408q20,-10 40,0t40,0t40,0t40,0t40,0t40,0', null, B[0], 4); frame(x, W, H);
  },
  rooster(x, W, H) {
    x.fillStyle = B[0]; x.fillRect(0, 0, W, H);
    for (let j = 0; j < 6; j++) for (let i = 0; i < 5; i++) { const a = 62 + i * 69, b = 66 + j * 74; path(x, `M${a},${b - 7}L${a + 5},${b}L${a},${b + 7}L${a - 5},${b}Z`, B[1]); }
    path(x, 'M96,420H304L288,450H112Z', B[4], B[5], 4); for (let i = 0; i < 7; i++) disc(x, 124 + i * 25, 434, 6, i % 2 ? YE : B[0], B[5], 2);
    path(x, 'M186,372L180,420M222,372L228,420', null, YD, 10); path(x, 'M168,420h26M214,420h26', null, B[5], 5);
    const tail = [['M246,300C300,290 338,226 312,132C350,186 356,300 268,344Z', B[4]], ['M240,290C282,262 300,200 268,122C318,160 326,262 262,322Z', RE], ['M232,286C262,250 262,206 236,154C284,182 292,252 252,312Z', YE]];
    for (const [d, c] of tail) path(x, d, c, B[5], 4);
    path(x, 'M300,196C316,236 306,284 286,312M276,176C296,220 288,258 272,288', null, B[0], 3);
    const body = 'M128,152C122,110 176,92 196,128C210,160 196,214 232,254C268,292 262,370 204,384C140,396 98,344 104,280C108,236 134,200 128,152Z';
    path(x, body, B[5], B[5], 4);
    path(x, 'M132,146C118,112 130,104 134,112C132,88 152,82 156,98C162,78 182,82 178,102C192,92 204,108 192,130C176,112 150,114 132,146Z', RE, B[5], 4);
    path(x, 'M126,138L92,152L128,164Z', YE, B[5], 3.6); path(x, 'M128,166C108,172 108,204 124,206C140,204 142,180 140,168Z', RE, B[5], 3.6); disc(x, 152, 138, 10, B[0], YE, 3.6); disc(x, 150, 138, 4, B[5]);
    const heart = (a, b, s, c, st) => { x.save(); x.translate(a, b); x.scale(s, s); path(x, 'M0,18C-26,0 -20,-20 -8,-19C-3,-19 0,-14 0,-10C0,-14 3,-19 8,-19C20,-20 26,0 0,18Z', c, st, 3 / s); x.restore(); };
    heart(182, 296, 2.3, RE, YE); heart(182, 294, 1.1, B[0], null); flower(x, 182, 292, 13, 6, YE, B[5], RE);
    for (const [a, b] of [[146, 228], [184, 222], [132, 262], [226, 276], [130, 330], [160, 358], [204, 360], [232, 330]]) { disc(x, a, b, 7, YE); disc(x, a, b, 3, B[5]); }
    path(x, 'M142,186C156,196 176,196 190,186M140,200C158,212 178,210 194,200', null, B[0], 4);
    frame(x, W, H);
  },
  douro(x, W, H) {
    sky(x, W, H, 250); cloud(x, 140, 78, .9); cloud(x, 470, 92, 1); gull(x, 330, 74, 1); gull(x, 360, 90, .7);
    path(x, 'M0,262V150C60,120 130,140 190,196L220,262Z', B[2]); path(x, 'M600,262V126C540,112 480,140 424,196L390,262Z', B[2]);
    for (const [a, y, w, h, t, r] of [[36, 190, 40, 50, 0, 3], [78, 184, 34, 44, 1, 4], [112, 204, 40, 52, 0, 3], [34, 262, 46, 62, 1, 4], [82, 262, 40, 52, 0, 3], [124, 262, 44, 48, 1, 4], [524, 180, 42, 54, 0, 3], [484, 198, 38, 46, 1, 4], [520, 262, 48, 66, 0, 4], [474, 262, 44, 50, 1, 3], [432, 262, 40, 44, 0, 4]]) house(x, a, y, w, h, { t, rt: r, r: 13 });
    x.save(); pen(x, B[5], 5); x.beginPath(); x.moveTo(140, 138); x.lineTo(470, 138); x.stroke(); pen(x, B[5], 2); x.beginPath(); x.moveTo(140, 130); x.lineTo(470, 130); x.stroke();
    path(x, 'M168,262C196,110 414,110 442,262', null, B[5], 5); path(x, 'M190,262C218,140 392,140 420,262', null, B[5], 3.4);
    for (let i = 1; i < 17; i++) { const t = i / 17, f = (a, b, c, e) => a * (1 - t) ** 3 + 3 * b * t * (1 - t) ** 2 + 3 * c * t * t * (1 - t) + e * t ** 3; const X = f(168, 196, 414, 442), Y = f(262, 110, 110, 262), t2 = t, X2 = 190 + (420 - 190) * t2, Y2 = f(262, 140, 140, 262); path(x, `M${X},${Y}L${X2},${Y2}`, null, B[4], 2); if (i % 2) path(x, `M${X},${Y}V138`, null, B[4], 2.4); }
    path(x, 'M130,238H480', null, B[5], 5); x.restore();
    water(x, W, 258, H);
    x.save(); x.translate(296, 322); path(x, 'M-150,-14C-132,26 92,30 150,-34C128,-16 84,-8 40,-8H-100C-120,-8 -138,-10 -150,-14Z', B[4], B[5], 4); path(x, 'M-120,2C-60,12 60,12 118,-8', null, YE, 4);
    path(x, 'M-6,-8V-140', null, B[5], 6); path(x, 'M-66,-132H56', null, B[5], 5); path(x, 'M-62,-130C-50,-90 -52,-62 -58,-34C-20,-26 24,-26 50,-34C56,-64 58,-94 52,-130Z', B[0], B[5], 3.4); hatch(x, 'M14,-130H52C58,-94 56,-64 50,-34C34,-28 20,-28 10,-29Z', B[1], 7, 3); path(x, 'M-36,-96C-20,-112 10,-112 26,-96C10,-76 -20,-76 -36,-96Z', YE, B[5], 2.6); path(x, 'M-22,-96H12', null, B[5], 2.4);
    for (let i = 0; i < 6; i++) { const a = -96 + i * 31; if (Math.abs(a + 6) < 12) continue; x.beginPath(); x.ellipse(a, -18, 15, 11, 0, 0, TAU); x.fillStyle = YD; x.fill(); pen(x, B[5], 3); x.stroke(); path(x, `M${a - 6},-28v20M${a + 6},-28v20`, null, B[5], 1.8); }
    path(x, 'M118,-22L166,30', null, B[5], 5); disc(x, 108, -52, 8, B[0], B[5], 2.6); path(x, 'M98,-22C98,-44 118,-44 118,-22Z', B[3], B[5], 2.6); path(x, 'M97,-56C100,-66 116,-66 119,-56Z', B[5]); x.restore();
    frame(x, W, H);
  },
  family(x, W, H) {
    const g = x.createRadialGradient(300, 290, 60, 300, 300, 330); g.addColorStop(0, B[0]); g.addColorStop(1, B[1]); x.fillStyle = g; x.fillRect(0, 0, W, H);
    path(x, 'M34,462H566V566H34Z', B[2]); path(x, 'M34,462H566', null, B[4], 3); for (let i = 0; i < 9; i++) path(x, `M${40 + i * 62},520q16,-8 32,0`, null, B[3], 3);
    people(x, 276, 470, 1.16, true);
    spin(x, 300, 300, 26, i => { x.translate(0, -238); leaf(x, 0, 0, 30, 8, .25, B[3], B[4], 2); leaf(x, 0, 0, 26, 6, -.5, B[2], B[4], 2); if (i % 2) flower(x, 4, -12, 11, 6, i % 4 === 1 ? YE : B[0], B[4], B[4]); });
    x.save(); x.translate(300, 520); path(x, 'M-150,-20H150L132,2L150,24H-150L-132,2Z', B[0], B[5], 3.4); x.fillStyle = B[5]; x.font = '700 27px Hahmlet, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('영쓰  찌니  쌀이', 0, 4); x.restore();
    frame(x, W, H);
  }
};

/* 공방 식구: 발밑 가운데가 (cx,by). blue면 아줄레주 색으로 그린다 */
function people(x, cx, by, s, blue, only) {
  const C = blue ? { hair: B[5], hl: B[4], skin: B[0], sk2: B[1], ck: B[2], red: B[3], apron: B[4], apr2: B[2], yel: YE, den: B[4], line: B[5], dog: '#ffffff', dg2: B[1], ear: B[1], col: B[3], tag: YE, mouth: B[3] }
    : { hair: '#1d1b22', hl: '#3b3844', skin: '#fbd9bd', sk2: '#f2c3a2', ck: '#f5a493', red: '#d83a36', apron: '#2456b5', apr2: '#a3c1ec', yel: '#f6bb2f', den: '#3f74c4', line: '#2a2530', dog: '#ffffff', dg2: '#e9e6e2', ear: '#ffffff', col: '#d83a36', tag: '#f2b632', mouth: '#b8433f' };
  const L = 2.8;
  const face = (X, Y, r) => { for (const k of [-1, 1]) { disc(x, X + k * r * .38, Y + r * .1, r * .1, C.line); disc(x, X + k * r * .38 - r * .03, Y + r * .06, r * .035, '#fff'); disc(x, X + k * r * .6, Y + r * .36, r * .13, C.ck); path(x, `M${X + k * r * .26},${Y - r * .16}q${k * r * .12},${-r * .08} ${k * r * .25},0`, null, C.line, 2.2); } path(x, `M${X - r * .18},${Y + r * .38}Q${X},${Y + r * .62} ${X + r * .18},${Y + r * .38}Z`, C.mouth, C.line, 1.8); };
  x.save(); x.translate(cx, by); x.scale(s, s);
  if (!only || only === 'y') { /* 영쓰: 긴 검은 머리, 빨간 옷, 파란 앞치마 */
    x.save(); x.translate(only ? 0 : -62, 0);
    path(x, 'M-62,-34C-74,-120 -72,-262 0,-264C72,-262 74,-120 60,-34C40,-20 -40,-20 -62,-34Z', C.hair, C.line, L);
    path(x, 'M-58,0C-62,-80 -48,-112 0,-114C48,-112 62,-80 58,0Z', C.red, C.line, L); path(x, 'M-15,-134H15V-108C8,-100 -8,-100 -15,-108Z', C.sk2, C.line, L);
    path(x, 'M-34,0V-78H34V0Z', C.apron, C.line, L); path(x, 'M-34,-78L-22,-110M34,-78L22,-110', null, C.apron, 8); path(x, 'M0,-58L14,-42L0,-26L-14,-42Z', C.apr2); path(x, 'M0,-52L9,-42L0,-32L-9,-42Z', C.apron);
    disc(x, 0, -176, 50, C.skin, C.line, L); face(0, -176, 50);
    path(x, 'M-52,-166C-58,-240 -20,-242 2,-240C34,-240 58,-226 52,-166C46,-184 40,-196 30,-204C6,-196 -26,-196 -38,-204C-46,-194 -50,-182 -52,-166Z', C.hair, C.line, L); path(x, 'M-30,-224C-14,-232 10,-232 26,-226', null, C.hl, 5); x.restore();
  }
  if (!only || only === 'j') { /* 찌니: 짧은 뾰족 머리, 노란 소매, 파란 멜빵 */
    x.save(); x.translate(only ? 0 : 44, 0);
    path(x, 'M-44,0C-48,-58 -34,-80 0,-82C34,-80 48,-58 44,0Z', C.yel, C.line, L); path(x, 'M-27,0V-54H27V0Z', C.den, C.line, L); path(x, 'M-22,-52L-18,-78M22,-52L18,-78', null, C.den, 8); disc(x, -21, -50, 4, C.tag, C.line, 1.6); disc(x, 21, -50, 4, C.tag, C.line, 1.6);
    disc(x, -44, -120, 9, C.skin, C.line, L); disc(x, 44, -120, 9, C.skin, C.line, L); disc(x, 0, -122, 45, C.skin, C.line, L); face(0, -122, 45);
    path(x, 'M-46,-122C-52,-150 -44,-166 -34,-170L-36,-182L-20,-176L-16,-190L-2,-179L8,-192L14,-178L30,-184L31,-170C44,-164 52,-148 46,-122C42,-136 38,-142 30,-148L20,-140L10,-149L0,-140L-10,-149L-20,-140L-30,-148C-38,-142 -42,-134 -46,-122Z', C.hair, C.line, L); x.restore();
  }
  if (!only || only === 'd') { /* 쌀이: 흰 말티즈, 긴 귀 */
    x.save(); x.translate(only ? 0 : 124, 0);
    path(x, 'M-36,0C-46,-40 -30,-62 2,-62C38,-62 48,-36 42,0Z', C.dog, C.line, L); path(x, 'M42,-30C62,-34 62,-58 48,-58C50,-48 44,-44 38,-44Z', C.dog, C.line, L);
    path(x, 'M-20,0c-2,-14 16,-14 16,0M10,0c0,-14 18,-14 18,0', C.dog, C.line, L);
    path(x, 'M-22,-46Q0,-34 24,-46', null, C.col, 8); disc(x, 1, -36, 6, C.tag, C.line, 2);
    path(x, 'M-30,-106C-56,-102 -56,-60 -42,-50C-30,-50 -24,-70 -24,-90Z', C.ear, C.line, L); path(x, 'M32,-106C58,-102 58,-60 44,-50C32,-50 26,-70 26,-90Z', C.ear, C.line, L);
    path(x, 'M-34,-80C-38,-112 -20,-120 1,-120C22,-120 40,-112 36,-80C34,-56 18,-50 1,-50C-16,-50 -32,-56 -34,-80Z', C.dog, C.line, L);
    disc(x, -14, -86, 6.5, C.line); disc(x, 16, -86, 6.5, C.line); disc(x, -16, -88, 2.2, '#fff'); disc(x, 14, -88, 2.2, '#fff'); disc(x, -24, -74, 5, C.ck); disc(x, 26, -74, 5, C.ck);
    x.beginPath(); x.ellipse(1, -74, 7, 5.4, 0, 0, TAU); x.fillStyle = C.line; x.fill(); path(x, 'M1,-69V-64M-8,-64Q-3,-58 1,-64Q5,-58 10,-64', null, C.line, 2.2); path(x, 'M-3,-61Q1,-50 5,-61Z', C.ck, C.line, 1.4);
    path(x, 'M-16,-113C-12,-104 -8,-101 -4,-100M18,-113C14,-104 10,-101 6,-100M1,-119V-106', null, C.dg2, 3); x.restore();
  }
  x.restore();
}
