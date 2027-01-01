/* 세계 여행 연작 */
'use strict';
Object.assign(MURALS, {
  eiffel(x, W, H) {
    sky(x, W, H, 420); cloud(x, 96, 120, .9); cloud(x, 314, 92, .8); cloud(x, 322, 218, .7); gull(x, 108, 196, .9); gull(x, 134, 212, .6);
    for (const [a, w, h] of [[36, 44, 62], [82, 36, 50], [282, 38, 54], [322, 44, 66]]) { box2(x, a, 408 - h, w, h, B[0]); path(x, `M${a - 3},${408 - h}l6,-16h${w - 6}l6,16z`, B[3], B[5], 2); for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { x.fillStyle = B[4]; x.fillRect(a + 6 + i * (w - 18) / 2, 408 - h + 9 + j * 22, 6, 12); } }
    path(x, 'M34,400H366V466H34Z', B[2]); path(x, 'M150,466L188,400H212L250,466Z', B[0], B[4], 2); for (const a of [52, 84, 116, 284, 316, 348]) { path(x, `M${a},420v-16`, null, B[5], 3); disc(x, a, 394, 15, B[3], B[5], 2.4); disc(x, a - 4, 390, 6, B[2]); }
    const tw = 'M196,74H204L212,214L226,292L270,414H232C228,372 172,372 168,414H130L174,292L188,214Z'; path(x, tw, B[1]); hatch(x, tw, B[3], 9, 2, .8); hatch(x, tw, B[3], 9, 2, -.8); path(x, tw, null, B[5], 4);
    path(x, 'M200,40V74', null, B[5], 4); disc(x, 200, 42, 4.500, YE, B[5], 2); box2(x, 190, 92, 20, 10, B[4]); path(x, 'M180,206H220V220H180ZM166,284H234V302H166Z', B[4], B[5], 3); path(x, 'M170,293H230', null, YE, 3); path(x, 'M168,414C172,346 228,346 232,414', null, B[5], 4); path(x, 'M124,412H176M224,412H276', null, B[5], 8);
    for (const [a, b] of [[62, 446], [102, 450], [298, 450], [338, 446]]) { leaf(x, a, b + 8, 16, 5, -1.9, B[4]); leaf(x, a, b + 8, 16, 5, -1.2, B[4]); disc(x, a, b - 8, 7, a % 4 ? RE : YE, B[5], 2); }
    frame(x, W, H);
  },
  bigben(x, W, H) {
    sky(x, W, H, 400); cloud(x, 92, 108, .9); cloud(x, 326, 168, .8); gull(x, 90, 190, .8);
    const win = (a, b, w, h) => path(x, `M${a},${b}v${-h}q${w / 2},${-w * .8} ${w},0v${h}z`, B[4], B[5], 1.6);
    box2(x, 36, 310, 138, 104, B[1]); for (let i = 0; i < 6; i++) { win(44 + i * 21, 350, 12, 22); win(44 + i * 21, 396, 12, 24); path(x, `M${40 + i * 21},310l4,-16l4,16z`, B[3], B[5], 1.8); } path(x, 'M36,360H174', null, B[5], 2);
    box2(x, 172, 236, 92, 180, B[0]); hatch(x, 'M234,236h30v180h-30z', B[2], 6, 2); for (const a of [190, 208, 226, 244]) path(x, `M${a},248V410`, null, B[3], 2.4); for (let j = 0; j < 4; j++) path(x, `M172,${262 + j * 40}H264`, null, B[3], 2); pen(x, B[5], 3.4); x.strokeRect(172, 236, 92, 180);
    path(x, 'M162,140H274V238H162Z', B[1], B[5], 3.4); disc(x, 218, 189, 42, YE, B[5], 3.4); disc(x, 218, 189, 35, B[0], B[5], 2.4); spin(x, 218, 189, 12, i => path(x, `M0,-32V${i % 3 ? -27 : -22}`, null, B[5], 3)); path(x, 'M218,189V163M218,189L236,199', null, B[5], 4.4); disc(x, 218, 189, 4, RE);
    path(x, 'M158,140H278L262,120H174Z', B[4], B[5], 3); box2(x, 184, 92, 68, 28, B[0]); for (let i = 0; i < 4; i++) win(189 + i * 15.5, 116, 10, 14); path(x, 'M178,92L212,50H224L258,92Z', B[3], B[5], 3.4); path(x, 'M218,50V38', null, B[5], 3); disc(x, 218, 38, 3.6, YE); for (const a of [162, 274]) path(x, `M${a - 6},140L${a},112L${a + 6},140Z`, B[3], B[5], 2.4);
    path(x, 'M34,414H366V466H34Z', B[3]); path(x, 'M34,414H366', null, B[5], 3.4); path(x, 'M34,456H366', null, B[0], 3); x.setLineDash([16, 12]); path(x, 'M34,440H366', null, B[1], 3); x.setLineDash([]);
    path(x, 'M272,344Q272,336 280,336H352Q360,336 360,344V436H272Z', RE, B[5], 3.4); x.fillStyle = B[5]; x.fillRect(272, 384, 88, 4); for (let i = 0; i < 4; i++) { box2(x, 279 + i * 20, 348, 15, 26, B[1], 2); if (i < 3) box2(x, 279 + i * 20, 396, 15, 24, B[1], 2); } box2(x, 340, 396, 14, 38, B[1], 2); for (const a of [292, 334]) { disc(x, a, 438, 10, B[5]); disc(x, a, 438, 4, B[1]); }
    frame(x, W, H);
  },
  newyork(x, W, H) {
    sky(x, W, H, 300); cloud(x, 180, 82, .9); cloud(x, 520, 78, .8); gull(x, 76, 120, 1); gull(x, 104, 134, .7);
    let i = 0; for (const [a, w, h] of [[250, 30, 96], [282, 36, 140], [320, 30, 112], [404, 34, 150], [440, 28, 104], [470, 40, 166], [512, 30, 120], [540, 26, 90]]) { box2(x, a, 296 - h, w, h, B[i++ % 2]); for (let j = 0; j < Math.floor(h / 17) - 1; j++) for (let k = 0; k < 3; k++) { x.fillStyle = (i * 7 + j * 3 + k) % 6 ? B[3] : YE; x.fillRect(a + 5 + k * (w - 16) / 2, 304 - h + j * 17, 6, 9); } }
    path(x, 'M350,296V150H358V124H366V98H384V124H392V150H402V296Z', B[1], B[5], 3); path(x, 'M375,98V52', null, B[5], 3.4); path(x, 'M368,98L375,74L382,98Z', B[3], B[5], 2.4); for (const a of [362, 375, 388]) path(x, `M${a},134V290`, null, B[3], 4);
    path(x, 'M476,130L490,86L504,130Z', B[3], B[5], 2.4);
    water(x, W, 294, H);
    x.save(); x.translate(470, 330); path(x, 'M-72,-10H76L58,16H-54Z', YE, B[5], 3.4); box2(x, -44, -32, 92, 22, B[0]); for (let k = 0; k < 5; k++) { x.fillStyle = B[4]; x.fillRect(-38 + k * 17, -26, 11, 9); } box2(x, -12, -48, 30, 16, B[0]); path(x, 'M-60,8H62', null, B[5], 2); x.restore();
    /* 자유의 여신상 */
    path(x, 'M62,356L78,322H214L230,356Z', B[3], B[5], 3.4); path(x, 'M96,322L106,268H186L196,322Z', B[0], B[5], 3.4); hatch(x, 'M160,268H186L196,322H160Z', B[2], 6, 2); path(x, 'M100,302H192M112,286H180', null, B[4], 2.4);
    path(x, 'M118,268C112,222 116,176 130,152L162,150C178,176 182,222 176,268Z', B[2], B[5], 3.6); path(x, 'M130,262C128,224 132,190 140,166M147,264C146,230 148,200 148,176M164,262C166,224 162,194 156,170', null, B[4], 3); path(x, 'M128,160C146,180 158,200 172,232', null, B[5], 3);
    path(x, 'M134,164C118,142 108,116 104,90L116,86C122,108 132,128 146,146Z', B[2], B[5], 3.4); path(x, 'M100,90L98,70H122L120,88Z', B[4], B[5], 3); path(x, 'M110,70C96,58 108,48 108,36C120,46 126,58 110,70Z', YE, B[5], 2.8);
    path(x, 'M158,168L186,176L180,214L160,206Z', B[1], B[5], 3); disc(x, 147, 130, 18, B[1], B[5], 3.4); path(x, 'M128,122Q147,110 166,122L164,114Q147,102 130,114Z', B[4], B[5], 2.4); for (let k = -3; k <= 3; k++) { x.save(); x.translate(147, 122); x.rotate(k * .34); path(x, 'M-3,-14L0,-34L3,-14Z', YE, B[5], 1.6); x.restore(); } disc(x, 141, 130, 2, B[5]); disc(x, 153, 130, 2, B[5]); path(x, 'M143,139h8', null, B[5], 2);
    frame(x, W, H);
  },
  malta(x, W, H) {
    sky(x, W, H, 262); cloud(x, 356, 76, .9); gull(x, 320, 124, .9); gull(x, 346, 138, .6);
    for (const [a, w, h, t] of [[246, 40, 62, 0], [286, 34, 50, 1], [384, 40, 58, 0], [424, 42, 72, 1]]) { box2(x, a, 250 - h, w, h, B[t]); for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { x.fillStyle = B[4]; x.fillRect(a + 8 + i * (w - 24), 260 - h + j * 22, 8, 12); } }
    box2(x, 316, 184, 72, 68, B[0]); for (let i = 0; i < 4; i++) path(x, `M${322 + i * 16},246v-34q5,-8 10,0v34z`, B[3], B[5], 1.8); path(x, 'M314,184C314,136 390,136 390,184Z', B[3], B[5], 3.4); path(x, 'M334,184C334,156 342,148 352,146C362,148 370,156 370,184', null, B[1], 2.6); box2(x, 345, 130, 14, 14, B[0], 2.4); path(x, 'M352,130V114M346,120H358', null, YD, 3.4); path(x, 'M402,192L412,132L422,192Z', B[3], B[5], 2.8);
    path(x, 'M36,262V240L470,240V262Z', B[2], B[5], 2.6); for (let i = 0; i < 13; i++) path(x, `M${52 + i * 33},262v-8q8,-10 16,0v8z`, B[4]);
    water(x, W, 260, H);
    /* 몰타 국기 */
    path(x, 'M62,326V52', null, B[5], 7); disc(x, 62, 50, 7, YE, B[5], 2.6);
    const top = 'M66,62C106,48 138,80 178,68C208,58 226,56 250,64'; path(x, 'M66,62C96,52 124,68 158,70V186C124,184 96,168 66,178Z', '#ffffff'); path(x, 'M158,70C196,72 220,54 250,64V180C220,170 196,188 158,186Z', RE); path(x, 'M66,62C96,52 124,68 158,70C196,72 220,54 250,64V180C220,170 196,188 158,186C124,184 96,168 66,178Z', null, B[5], 4); path(x, 'M110,64V176M205,67V178', null, '#173a8622', 9);
    x.save(); x.translate(96, 92); x.rotate(.08); path(x, 'M-7,-22H7V-7H22V7H7V22H-7V7H-22V-7H-7Z', '#c9d3de', RE, 3); disc(x, 0, 0, 6, B[0], B[4], 2); x.restore();
    /* 눈이 그려진 배, 루추 */
    x.save(); x.translate(300, 312); path(x, 'M-150,-30C-136,26 112,30 152,-44C134,-22 108,-16 76,-14H-100C-124,-16 -140,-22 -150,-30Z', B[4], B[5], 4); path(x, 'M-146,-20C-124,-8 -104,-6 -90,-6H76C106,-8 130,-14 146,-32L140,-20C124,-2 100,4 74,5H-88C-116,4 -134,-4 -142,-12Z', YE, B[5], 2); path(x, 'M-132,2C-90,10 82,12 128,-6', null, RE, 6); path(x, 'M-150,-30L-154,-56M152,-44L158,-72', null, B[5], 7);
    for (const a of [-118, 120]) { path(x, `M${a - 13},-8q13,-15 26,0q-13,11 -26,0z`, '#fff', B[5], 2.6); disc(x, a, -8, 4.6, B[5]); path(x, `M${a - 14},-19q14,-12 28,0`, null, B[5], 2.8); }
    path(x, 'M-34,-14V-48H34V-14Z', B[0], B[5], 3.4); path(x, 'M-42,-48H42L36,-58H-36Z', RE, B[5], 3); box2(x, -24, -40, 18, 15, B[3], 2); box2(x, 6, -40, 18, 15, B[3], 2); x.restore();
    path(x, 'M140,342q22,-9 44,0t44,0t44,0t44,0t44,0t44,0', null, B[0], 4); frame(x, W, H);
  }
});
function box2(x, a, b, w, h, f, lw = 2.8) { x.fillStyle = f; x.fillRect(a, b, w, h); pen(x, B[5], lw); x.strokeRect(a, b, w, h); }
/* 네모나게 다듬은 오렌지 나무 */
function cubeTree(x, a, y, s, c = { leaf: B[4], lt: B[3], line: B[5], trunk: YD, org: '#f08a24', bg: B[0] }) {
  x.save(); x.translate(a, y); x.scale(s, s); path(x, 'M-4,0V-34H4V0Z', c.trunk, c.line, 2); const d = 'M-25,-34V-80Q-25,-85 -20,-85H20Q25,-85 25,-80V-34Q25,-30 20,-30H-20Q-25,-30 -25,-34Z'; path(x, d, c.leaf); x.save(); x.clip(new Path2D(d)); for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) path(x, `M${-26 + i * 10 + (j % 2) * 5},${-76 + j * 11}q5,-7 10,0`, null, c.lt, 2); x.restore(); path(x, d, null, c.line, 3);
  for (const [i, j] of [[-15, -72], [4, -76], [16, -62], [-6, -58], [-16, -44], [6, -43]]) { disc(x, i, j, 5.2, c.org, c.line, 1.8); } x.restore();
}
MURALS.sevilla = (x, W, H) => {
  sky(x, W, H, 400); cloud(x, 92, 92, .8); cloud(x, 420, 130, .9); gull(x, 268, 84, .9); gull(x, 292, 98, .6);
  const arch = (a, b, w, h, c = B[4]) => path(x, `M${a},${b}v${-h}q0,${-w * .55} ${w / 2},${-w * .8}q${w / 2},${w * .25} ${w / 2},${w * .8}v${h}z`, c, B[5], 2);
  /* 대성당 */
  box2(x, 236, 268, 226, 146, B[0]); hatch(x, 'M400,268H462V414H400Z', B[2], 6, 2); box2(x, 290, 218, 118, 50, B[1]); path(x, 'M308,218C308,170 390,170 390,218Z', B[3], B[5], 3.4); path(x, 'M328,218C330,192 340,184 349,182C358,184 368,192 370,218', null, B[1], 2.4); path(x, 'M349,178V156M342,164H356', null, YD, 3.6);
  for (let i = 0; i < 7; i++) { const a = 242 + i * 35.6; path(x, `M${a - 6},268V246L${a},222L${a + 6},246V268Z`, B[1], B[5], 2.4); disc(x, a, 220, 2.8, YE); } for (let i = 0; i < 6; i++) { arch(250 + i * 35, 318, 18, 26); path(x, `M${241 + i * 35.6},330l17.800,-9l17.800,9`, null, B[4], 2); } path(x, 'M236,334H462', null, B[5], 3); disc(x, 349, 286, 11, YE, B[5], 2.4); spin(x, 349, 286, 8, () => path(x, 'M0,0V-10', null, B[5], 1.6));
  arch(326, 414, 46, 44, B[5]); arch(333, 414, 32, 38, B[4]); arch(262, 414, 28, 34); arch(408, 414, 28, 34);
  /* 히랄다 탑 */
  box2(x, 124, 176, 82, 240, B[0]); hatch(x, 'M180,176h26v240h-26z', B[2], 6, 2); for (const a of [133, 181]) { path(x, `M${a},192h16v76h-16zM${a},290h16v88h-16z`, B[1], B[4], 2); for (let j = 0; j < 9; j++) { const y = j < 4 ? 200 + j * 18 : 298 + (j - 4) * 18; path(x, `M${a + 8},${y}l7,8l-7,8l-7,-8z`, null, B[3], 2); } } for (const y of [226, 290, 352]) { arch(157, y, 16, 20); } path(x, 'M120,176H210M124,278H206', null, B[5], 4);
  box2(x, 130, 136, 70, 38, B[1]); for (let i = 0; i < 4; i++) arch(135 + i * 16, 172, 11, 20, B[5]); path(x, 'M124,136H206', null, B[5], 5); for (const a of [128, 202]) path(x, `M${a - 4},134v-12l4,-8l4,8v12z`, YE, B[5], 2); box2(x, 142, 106, 46, 28, B[0]); for (let i = 0; i < 3; i++) arch(147 + i * 13, 132, 9, 12); box2(x, 151, 84, 28, 22, B[1]); path(x, 'M149,84C149,62 181,62 181,84Z', B[3], B[5], 3); path(x, 'M165,66V46', null, B[5], 3); path(x, 'M165,44C160,48 160,56 165,58C172,56 174,50 170,46M170,48L180,44V56', YE, B[5], 2);
  path(x, 'M34,414H466V466H34Z', YE); path(x, 'M34,414H466', null, B[5], 3.4); for (let j = 0; j < 3; j++) for (let i = 0; i < 13; i++) path(x, `M${44 + i * 34 + (j % 2) * 17},${428 + j * 14}l7,-5l7,5l-7,5z`, '#ffffff99');
  for (const [a, s] of [[70, 1.15], [232, 1.1], [306, .98], [392, .98], [436, 1.15]]) cubeTree(x, a, 452, s, { leaf: '#3f8a5c', lt: '#8cc79d', line: B[5], trunk: YD, org: '#f08a24' }); path(x, 'M52,452h36M214,452h36M288,452h36M374,452h36M418,452h36', null, B[5], 6);
  frame(x, W, H);
};
TILES.orange = { name: '오렌지 나무', sym: 1, draw(x, p) {
  path(x, 'M3,3H97V97H3Z', null, p.c1, 2.6); for (const [a, b] of [[3, 3], [97, 3], [3, 97], [97, 97]]) { x.save(); x.beginPath(); x.rect(0, 0, 100, 100); x.clip(); disc(x, a, b, 15, p.c2, p.c1, 2.2); x.restore(); }
  cubeTree(x, 50, 86, .86, { leaf: p.c4, lt: p.c2, line: p.dk, trunk: p.c3, org: p === PALS.cobalt ? p.bg : '#f0852a' }); path(x, 'M30,77H70L66,92H34Z', p.c1, p.dk, 2.2); path(x, 'M33,84H67', null, p.c3, 2.6);
} };
TILES.blossom = { name: '오렌지 꽃', sym: 4, draw(x, p) {
  path(x, 'M50,2L98,50L50,98L2,50Z', p.c2, p.c1, 2.6); path(x, 'M50,12L88,50L50,88L12,50Z', p.bg, p.c1, 2); spin(x, 50, 50, 4, () => { leaf(x, 0, -20, 26, 7, -1.2, p.c4, p.dk, 1.6); leaf(x, 0, -20, 26, 7, -1.94, p.c4, p.dk, 1.6); }); flower(x, 50, 50, 24, 5, '#ffffff', p.dk, p.c3); spin(x, 50, 50, 4, () => { disc(x, -41, -41, 7, p === PALS.cobalt ? p.c3 : '#f0852a', p.dk, 2); leaf(x, -35, -35, 11, 4, .785, p.c4, p.dk, 1.2); });
} };
PATTERNS.orange = { name: '네모 오렌지 나무', kinds: ['orange', 'blossom'], plan: (i, j) => [(i + j) % 2 ? 'blossom' : 'orange', 0] };
