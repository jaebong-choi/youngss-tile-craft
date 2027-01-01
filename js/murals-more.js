/* 산토리니, 서울, 멜버른 그림 타일과 이스탄불·단청 무늬 */
'use strict';
Object.assign(PALS, {
  iznik: { name: '이즈닉', bg: '#fbfcfa', dk: '#152f6e', c1: '#1f4fa6', c2: '#7fcfd0', c3: '#d6452f', c4: '#1c8f84' },
  dan: { name: '단청', bg: '#fdf5e2', dk: '#22252d', c1: '#1f5fa8', c2: '#ea7350', c3: '#eeae33', c4: '#2f8f6b' }
});
Object.assign(TILES, {
  tulip: { name: '이즈닉 튤립', sym: 1, draw(x, p) {
    izCorner(x, p); path(x, 'M50,100C50,84 49,74 50,60', null, p.c4, 3.6);
    both2(x, () => { path(x, 'M0,98C-16,92 -34,78 -33,52C-33,44 -28,36 -22,32C-27,52 -16,74 0,86Z', p.c1, p.dk, 1.8); path(x, 'M-6,88C-20,78 -28,62 -27,46', null, p.c2, 2.2); path(x, 'M-2,70C-10,66 -14,58 -13,50', null, p.c4, 2.2); disc(x, -13, 47, 3.2, p.c3, p.dk, 1.2); });
    path(x, 'M50,64C34,58 34,36 40,14C44,20 47,24 50,10C53,24 56,20 60,14C66,36 66,58 50,64Z', p.c3, p.dk, 2); path(x, 'M50,62C43,48 44,32 50,12C56,32 57,48 50,62Z', p.c2, p.dk, 1.6); for (const y of [30, 38, 46]) disc(x, 50, y, 1.8, p.c1);
  } },
  carn: { name: '이즈닉 카네이션', sym: 1, draw(x, p) {
    izCorner(x, p); path(x, 'M50,100C51,84 49,72 50,56', null, p.c4, 3.6);
    both2(x, () => { leaf(x, 0, 92, 34, 6.5, -2.45, p.c4, p.dk, 1.6); leaf(x, 0, 78, 28, 5.5, -2.2, p.c4, p.dk, 1.6); path(x, 'M-3,66C-14,64 -28,62 -32,50', null, p.c4, 2.2); flower(x, -32, 46, 8.5, 6, p.c1, p.dk, p.c2); });
    path(x, 'M50,56L22,34L28,31L23,24L31,24L29,15L37,19L39,10L45,16L50,8L55,16L61,10L63,19L71,15L69,24L77,24L72,31L78,34Z', p.c3, p.dk, 1.8); path(x, 'M50,52L36,30M50,52L44,24M50,52V20M50,52L56,24M50,52L64,30', null, p.bg, 1.8); path(x, 'M43,58Q43,48 50,48Q57,48 57,58L50,68Z', p.c4, p.dk, 1.8);
  } },
  iznE: { name: '이즈닉 테두리', sym: 1, draw(x, p) {
    x.fillStyle = p.c2; x.fillRect(0, 12, 100, 70); path(x, 'M0,5H100M0,92H100', null, p.c1, 4); path(x, 'M0,12H100M0,82H100', null, p.dk, 2.4);
    for (const a of [0, 100]) { x.save(); x.beginPath(); x.rect(0, 12, 100, 70); x.clip(); flower(x, a, 47, 24, 8, p.bg, p.dk, p.c3); x.restore(); }
    both2(x, () => path(x, 'M0,24C-14,24 -25,36 -25,47C-25,58 -14,70 0,70Z', p.c1)); path(x, 'M50,24C36,24 25,36 25,47C25,58 36,70 50,70C64,70 75,58 75,47C75,36 64,24 50,24Z', null, p.dk, 2.2); flower(x, 50, 47, 18, 6, p.c3, p.dk, p.bg);
  } },
  iznK: { name: '이즈닉 모서리', sym: 1, draw(x, p) {
    path(x, 'M100,12H12V100H82V82H100Z', p.c2); path(x, 'M100,5H5V100M100,92H92V100', null, p.c1, 4); path(x, 'M100,12H12V100M100,82H82V100', null, p.dk, 2.4);
    x.save(); x.beginPath(); x.rect(0, 0, 100, 100); x.clip(); flower(x, 100, 47, 24, 8, p.bg, p.dk, p.c3); flower(x, 47, 100, 24, 8, p.bg, p.dk, p.c3); x.restore(); disc(x, 47, 47, 26, p.c1, p.dk, 2.2); flower(x, 47, 47, 21, 8, p.c3, p.dk, p.bg);
  } },
  lotus: { name: '단청 연꽃', sym: 1, draw(x, p) {
    x.fillStyle = p.c4; x.fillRect(0, 0, 100, 100);
    for (const [r, c] of [[97, p.dk], [94.500, p.bg], [90, p.c1], [80, '#7fb4dc'], [72, p.bg], [68.500, p.dk]]) disc(x, 100, 100, r, c);
    spin(x, 100, 100, 8, () => { const q = 'M0,-20C-30,-26 -32,-54 0,-67C32,-54 30,-26 0,-20Z', s = k => { x.save(); x.translate(0, -42); x.scale(k, k); x.translate(0, 42); }; path(x, q, p.c2, p.dk, 2.2); s(.74); path(x, q, '#f6b795', p.bg, 2.4); x.restore(); s(.42); path(x, q, p.c2); x.restore(); }, TAU / 16);
    disc(x, 100, 100, 27, p.dk); disc(x, 100, 100, 24.500, p.c3); disc(x, 100, 100, 14, p.c4, p.dk, 2); spin(x, 100, 100, 8, () => disc(x, 0, -7.500, 2.2, p.bg));
    for (const [r, c] of [[41, p.dk], [38.500, p.bg], [34, p.c2], [25, '#f6b795'], [18, p.bg], [15, p.c3]]) disc(x, 0, 0, r, c); disc(x, 0, 0, 7, p.dk);
  } }
});
function izCorner(x, p) { x.save(); x.beginPath(); x.rect(0, 0, 100, 100); x.clip(); for (const [a, b] of [[0, 0], [100, 0], [0, 100], [100, 100]]) { disc(x, a, b, 24, p.c1, p.dk, 2); flower(x, a, b, 19, 8, p.c2, p.dk, p.c3); } for (const [a, b, c, d] of [[24, 0, 76, 0], [24, 100, 76, 100]]) path(x, `M${a},${b}H${c}`, null, p.c1, 5); path(x, 'M0,24V76M100,24V76', null, p.c1, 5); x.restore(); }
PATTERNS.tulip = { name: '이즈닉 튤립', kinds: ['tulip', 'carn'], plan: (i, j) => [(i + j) % 2 ? 'carn' : 'tulip', 0] };
PATTERNS.lotus = { name: '단청 연꽃', kinds: ['lotus'], plan: (i, j) => ['lotus', quarter(i, j)] };
BORDERS.iznik = { name: '이즈닉', e: 'iznE', k: 'iznK' };

const PK = '#e0588f', GR1 = '#3f8a5c', GR2 = '#8cc79d';
function bush(x, a, b, s, c) { x.save(); x.translate(a, b); x.scale(s, s); for (const [i, j] of [[-26, 4], [-10, -10], [10, -8], [26, 6], [0, 8]]) { leaf(x, i, j, 16, 5, i * .06 - 1.6, GR1, B[5], 1.4); } for (const [i, j, r] of [[-30, 0, 9], [-16, -12, 10], [0, -4, 10], [14, -14, 10], [28, -2, 9], [-6, 10, 8], [14, 8, 8]]) flower(x, i, j, r, 5, c, B[5], YE); x.restore(); }
Object.assign(MURALS, {
  santorini(x, W, H) {
    sky(x, W, H, 220); cloud(x, 150, 72, .8); gull(x, 92, 110, .9); gull(x, 116, 124, .6);
    path(x, 'M34,196C70,176 96,182 120,192C150,178 176,186 200,198V212H34Z', B[2], B[3], 2); water(x, W, 198, 330);
    x.save(); x.translate(106, 250); path(x, 'M-30,0C-22,16 22,16 32,-4L-22,-2Z', B[0], B[5], 2.6); path(x, 'M0,-2V-46', null, B[5], 2.6); path(x, 'M3,-46C24,-32 26,-16 24,-8H3Z', B[0], B[5], 2.2); path(x, 'M-3,-38C-16,-26 -18,-14 -18,-8H-3Z', YE, B[5], 2.2); x.restore();
    path(x, 'M200,366V250C240,200 330,150 466,122V366Z', B[2], B[4], 2.4); hatch(x, 'M200,366V250C240,200 330,150 466,122V200C360,220 260,260 230,366Z', B[3], 12, 2, .5);
    const w = (a, b, c, d, t = 0) => { box2(x, a, b, c, d, B[t]); hatch(x, `M${a + c * .7},${b}h${c * .3}v${d}h${-c * .3}z`, B[1], 5, 2); pen(x, B[5], 2.8); x.strokeRect(a, b, c, d); }, win = (a, b, c = 11, d = 15) => { path(x, `M${a},${b + d}v${-d}q${c / 2},-9 ${c},0v${d}z`, B[4], B[5], 1.8); }, door = (a, b, c = 18, d = 28) => path(x, `M${a},${b}v${-d}q${c / 2},-13 ${c},0v${d}z`, B[4], B[5], 2.4);
    const dome = (a, b, r) => { box2(x, a - r - 3, b, r * 2 + 6, r * .34, B[0]); path(x, `M${a - r},${b}C${a - r},${b - r * 1.28} ${a + r},${b - r * 1.28} ${a + r},${b}Z`, B[4], B[5], 3.2); for (const k of [-.5, 0, .5]) path(x, `M${a + r * k * 1.3},${b - 2}Q${a + r * k * 1.1},${b - r * .6} ${a},${b - r * .95}`, null, B[3], 2.2); path(x, `M${a - r * .66},${b - r * .3}Q${a - r * .5},${b - r * .72} ${a - r * .18},${b - r * .82}`, null, B[0], 3.4); path(x, `M${a},${b - r * .96}v-17M${a - 6},${b - r * .96 - 11}h12`, null, YD, 3.4); };
    /* 풍차 */ path(x, 'M408,148L414,98H444L450,148Z', B[0], B[5], 3); path(x, 'M409,98L429,76L449,98Z', YD, B[5], 2.8); for (let i = 0; i < 8; i++) { x.save(); x.translate(429, 100); x.rotate(i * TAU / 8 + .2); path(x, 'M0,0V-31', null, B[5], 2.2); path(x, 'M1,-30L11,-26L1,-8Z', i % 2 ? RE : B[0], B[5], 1.6); x.restore(); } disc(x, 429, 100, 4, YE, B[5], 1.8); win(424, 124, 10, 13);
    w(376, 150, 90, 74); win(390, 176); win(414, 176); win(438, 176); w(270, 196, 112, 90); dome(326, 194, 46); win(286, 226); win(352, 226); door(317, 286, 20, 38); w(392, 220, 74, 78, 1); door(420, 298, 20, 34);
    /* 종탑 */ path(x, 'M214,262V176Q214,146 237,146Q260,146 260,176V262Z', B[0], B[5], 3.2); for (const [a, b] of [[222, 200], [241, 200], [231, 168]]) { path(x, `M${a},${b}v-14q6,-9 12,0v14z`, B[2], B[5], 2); path(x, `M${a + 2},${b - 2}q0,-9 4,-9q4,0 4,9z`, YE, B[5], 1.4); } path(x, 'M237,146V128M231,134H243', null, YD, 3.4); win(230, 224, 14, 18);
    w(148, 268, 96, 98); dome(196, 266, 34); win(162, 300); win(214, 300); door(186, 366, 22, 42); w(244, 286, 110, 80); win(258, 308); win(282, 308); door(314, 366, 22, 40);
    for (let i = 0; i < 6; i++) box2(x, 354 + i * 9, 353 - i * 12, 112 - i * 9, 13, B[i % 2], 2); w(34, 318, 116, 48, 1); win(50, 334, 10, 13); win(74, 334, 10, 13);
    bush(x, 118, 318, 1, PK); bush(x, 262, 284, .66, PK); bush(x, 440, 222, .7, PK);
    x.save(); x.translate(378, 322); path(x, 'M-9,8C-12,-6 -4,-12 2,-10L2,-18L6,-14H12L16,-18V-8C16,-4 12,-2 10,0V8Z', B[5]); path(x, 'M-8,6C-18,8 -20,-4 -14,-8', null, B[5], 3); disc(x, 7, -9, 1.2, YE); disc(x, 12, -9, 1.2, YE); x.restore();
    frame(x, W, H);
  },
  seoul(x, W, H) {
    const gold = YE, g1 = '#2f8f6b', g2 = '#9ccfb6';
    const sk = x.createLinearGradient(0, 30, 0, 280); sk.addColorStop(0, B[3]); sk.addColorStop(1, B[1]); x.fillStyle = sk; x.fillRect(0, 0, W, H);
    disc(x, 478, 84, 25, RE, B[5], 3); disc(x, 122, 84, 25, B[0], B[5], 3);
    /* 일월오봉도의 다섯 봉우리 */ const peak = (a, top, w, c) => { const d = `M${a - w},300C${a - w * .8},${top + 90} ${a - w * .42},${top + 74} ${a - w * .3},${top + 30}C${a - w * .22},${top + 4} ${a - 10},${top - 2} ${a},${top}C${a + 12},${top - 2} ${a + w * .24},${top + 6} ${a + w * .32},${top + 32}C${a + w * .44},${top + 78} ${a + w * .8},${top + 92} ${a + w},300Z`; path(x, d, c, B[5], 3); x.save(); x.clip(new Path2D(d)); for (let i = 1; i < 5; i++) path(x, `M${a - w},${300 + i * 26}C${a - w * .6},${top + 70 + i * 26} ${a - w * .2},${top + i * 24} ${a},${top + i * 24}C${a + w * .2},${top + i * 24} ${a + w * .6},${top + 72 + i * 26} ${a + w},${300 + i * 26}`, null, i % 2 ? g2 : B[1], 2.4); x.restore(); };
    peak(74, 128, 84, B[3]); peak(526, 128, 84, B[3]); peak(178, 96, 92, B[4]); peak(422, 96, 92, B[4]); peak(300, 52, 120, g1);
    /* 월대 */ x.fillStyle = B[1]; x.fillRect(0, 290, W, 110); box2(x, 92, 306, 416, 28, B[0]); box2(x, 62, 332, 476, 34, B[0]); for (let i = 0; i < 18; i++) path(x, `M${100 + i * 24},${306}v28`, null, B[2], 2); for (let i = 0; i < 20; i++) path(x, `M${72 + i * 24},${334}v32`, null, B[2], 2);
    for (const [a, b, n] of [[92, 306, 17], [62, 332, 20]]) for (let i = 0; i <= n; i++) { const X = a + i * (b > 320 ? 23.8 : 24.4); if (X > 262 && X < 338) continue; box2(x, X - 3, b - 14, 6, 14, B[0], 1.8); } path(x, 'M92,298H262M338,298H508M62,324H262M338,324H538', null, B[5], 2.4);
    path(x, 'M268,304H332L344,366H256Z', B[0], B[5], 3); for (let i = 1; i < 7; i++) path(x, `M${268 - i * 1.7},${304 + i * 9}H${332 + i * 1.7}`, null, B[3], 2); path(x, 'M288,304H312L316,366H284Z', B[2], B[5], 2.2); flower(x, 300, 334, 10, 8, B[0], B[5], gold);
    /* 전각 */ const col = (a, b, h) => { box2(x, a - 4.500, b - h, 9, h, RE, 2.2); }, bay = (a, b, w, h) => { box2(x, a, b - h, w, h, g1, 2); for (let i = 1; i < 4; i++) path(x, `M${a + i * w / 4},${b - h}v${h}`, null, gold, 1.5); for (let i = 1; i < 4; i++) path(x, `M${a},${b - h + i * h / 4}h${w}`, null, gold, 1.5); };
    const eave = (y, w, up) => { const L = 300 - w, R = 300 + w; path(x, `M${L + 14},${y}H${R - 14}V${y + 9}H${L + 14}Z`, RE, B[5], 2); for (let i = 0; i < w / 6.5; i++) { const X = L + 20 + i * (2 * w - 40) / (w / 6.5 - 1); disc(x, X, y + 4.500, 3.6, i % 2 ? g2 : gold, B[5], 1.4); } path(x, `M${L + 26},${y + 9}H${R - 26}V${y + 18}H${L + 26}Z`, B[3], B[5], 2); for (let i = 0; i < w / 13; i++) { const X = L + 36 + i * (2 * w - 72) / (w / 13 - 1); path(x, `M${X - 5},${y + 18}v-6q5,-5 10,0v6z`, i % 2 ? g1 : RE, B[5], 1.3); } };
    const roof = (y, w, h, tw) => { const d = `M${300 - w},${y - 8}C${300 - w * .84},${y + 4} ${300 - w * .5},${y + 5} 300,${y + 5}C${300 + w * .5},${y + 5} ${300 + w * .84},${y + 4} ${300 + w},${y - 8}C${300 + w * .8},${y - h * .34} ${300 + tw * 1.06},${y - h * .6} ${300 + tw},${y - h}H${300 - tw}C${300 - tw * 1.06},${y - h * .6} ${300 - w * .8},${y - h * .34} ${300 - w},${y - 8}Z`; path(x, d, B[5]); x.save(); x.clip(new Path2D(d)); const n = Math.round(w / 8); for (let i = -n; i <= n; i++) path(x, `M${300 + i * tw / n},${y - h}Q${300 + i * (tw + (w - tw) * .3) / n},${y - h * .4} ${300 + i * w / n},${y + 6}`, null, B[3], 2.2); x.restore(); path(x, d, null, B[5], 3.4); path(x, `M${300 - w},${y - 8}C${300 - w * .84},${y + 4} ${300 - w * .5},${y + 5} 300,${y + 5}C${300 + w * .5},${y + 5} ${300 + w * .84},${y + 4} ${300 + w},${y - 8}`, null, B[1], 3); };
    for (let i = 0; i < 5; i++) bay(158 + i * 57.5, 306, 54, 42); for (let i = 0; i < 6; i++) col(156 + i * 57.6, 306, 44); eave(246, 186); roof(246, 204, 42, 116);
    for (let i = 0; i < 5; i++) { box2(x, 192 + i * 43.5, 180, 41, 22, g1, 2); path(x, `M${192 + i * 43.5},191h41M${202 + i * 43.5},180v22M${212 + i * 43.5},180v22M${222 + i * 43.5},180v22`, null, gold, 1.4); } for (let i = 0; i < 6; i++) col(191 + i * 43.6, 203, 24); eave(164, 142); roof(164, 160, 48, 84);
    box2(x, 212, 108, 176, 10, B[0], 2.8); for (const k of [-1, 1]) { path(x, `M${300 + k * 82},112l${k * 2},-18q${k * 12},2 ${k * 10},18z`, B[5]); for (let i = 0; i < 4; i++) disc(x, 300 + k * (104 + i * 11), 130 + i * 7, 2.6, B[0], B[5], 1.3); } box2(x, 282, 166, 36, 17, B[5], 2); pen(x, gold, 1.8); x.strokeRect(282, 166, 36, 17); x.fillStyle = gold; x.font = '700 10px Hahmlet, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('근정전', 300, 175);
    /* 붉은 소나무 */ for (const k of [-1, 1]) { x.save(); x.translate(300 + k * 238, 340); x.scale(k, 1); path(x, 'M8,24C2,-20 18,-50 2,-92C-4,-112 4,-130 10,-142', null, B[5], 14); path(x, 'M8,24C2,-20 18,-50 2,-92C-4,-112 4,-130 10,-142', null, RE, 9); path(x, 'M8,-58C-10,-66 -22,-70 -34,-70', null, RE, 6); for (const [a, b, s] of [[6, -146, 1.1], [-14, -118, .9], [22, -112, .8], [-36, -76, .9]]) { x.save(); x.translate(a, b); x.scale(s, s); path(x, 'M-30,8C-34,-8 -18,-16 -10,-12C-4,-24 14,-22 16,-12C30,-16 36,2 28,8C12,14 -14,14 -30,8Z', g1, B[5], 2.8); path(x, 'M-20,4l4,-10M-8,5l3,-12M4,5l2,-13M16,4l2,-10', null, g2, 2); x.restore(); } x.restore(); }
    for (const a of [34, 470]) for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { disc(x, a + 14 + i * 28 - (j % 2) * 14, 370 + j * 12, 17, j ? B[3] : B[2], B[5], 2); disc(x, a + 14 + i * 28 - (j % 2) * 14, 370 + j * 12, 9, B[0], B[4], 1.8); }
    /* 단청 테두리 */ const dk = '#22252d'; x.fillStyle = g1; x.beginPath(); x.rect(0, 0, W, H); x.rect(34, 34, W - 68, H - 68); x.fill('evenodd'); pen(x, dk, 5); x.strokeRect(3, 3, W - 6, H - 6); pen(x, gold, 2.6); x.strokeRect(8, 8, W - 16, H - 16); pen(x, gold, 2.6); x.strokeRect(30, 30, W - 60, H - 60); pen(x, dk, 3); x.strokeRect(34, 34, W - 68, H - 68);
    const run = (len, tx, ty, a) => { x.save(); x.translate(tx, ty); x.rotate(a); const n = Math.round((len - 84) / 36), s = (len - 84) / n; for (let i = 0; i < n; i++) { x.save(); x.translate(42 + s * (i + .5), 0); path(x, `M${-s / 2 + 1},0L0,-9.500L${s / 2 - 1},0L0,9.500Z`, i % 2 ? RE : B[4], B[0], 2); disc(x, 0, 0, 4, gold, dk, 1.4); x.restore(); } x.restore(); }; run(W, 0, 19, 0); run(W, 0, H - 19, 0); run(H, 19, 0, Math.PI / 2); run(H, W - 19, 0, Math.PI / 2);
    for (const [a, b] of [[24, 24], [W - 24, 24], [24, H - 24], [W - 24, H - 24]]) { disc(x, a, b, 21, B[4], B[0], 2.6); flower(x, a, b, 18, 8, '#ea7350', dk, gold); }
  },
  melbourne(x, W, H) {
    sky(x, W, H, 300); cloud(x, 96, 86, .8); cloud(x, 408, 74, .8);
    /* 열기구 */ for (const [a, b, s, c] of [[522, 104, 1, RE], [172, 128, .56, YE]]) { x.save(); x.translate(a, b); x.scale(s, s); path(x, 'M0,34C-30,12 -34,-10 -26,-26C-16,-46 16,-46 26,-26C34,-10 30,12 0,34Z', c, B[5], 3); path(x, 'M0,34C-13,10 -13,-20 0,-41C13,-20 13,10 0,34Z', B[0], B[5], 2.2); path(x, 'M-7,31L-6,44M7,31L6,44', null, B[5], 1.8); box2(x, -7, 44, 14, 10, YD, 2); x.restore(); }
    for (const [a, w, h, t] of [[36, 30, 120, 1], [70, 36, 156, 2], [486, 34, 104, 1], [526, 40, 132, 2]]) { box2(x, a, 300 - h, w, h, B[t]); for (let j = 0; j < h / 17 - 1; j++) path(x, `M${a + 5},${308 - h + j * 17}h${w - 10}`, null, B[t + 1], 4); }
    /* 플린더스역 */ const OC = '#f0b848', OL = '#fbe0a0', GC = '#3f9a7c', GL = '#9bd0b8', ar = (a, b, w, h, c = B[4]) => path(x, `M${a},${b}v${-h}a${w / 2},${w / 2} 0 0 1 ${w},0v${h}z`, c, B[5], 2);
    box2(x, 96, 196, 400, 108, OC, 3.2); path(x, 'M96,204H496M96,240H496M96,246H496', null, B[0], 3.4); for (let i = 0; i < 6; i++) { ar(108 + i * 22, 236, 13, 14); ar(108 + i * 22, 292, 13, 26); ar(359 + i * 22, 236, 13, 14); ar(359 + i * 22, 292, 13, 26); } for (let i = 0; i < 13; i++) { const X = 104 + i * 32; if (X > 224 && X < 372) continue; path(x, `M${X - 7},196v-9h14v9z`, OL, B[5], 2); }
    for (const a of [246, 354]) { box2(x, a - 17, 158, 34, 146, OL); path(x, `M${a - 18},158C${a - 18},132 ${a + 18},132 ${a + 18},158Z`, GC, B[5], 2.8); path(x, `M${a},138V124`, null, B[5], 2.4); disc(x, a, 123, 3, YE, B[5], 1.4); ar(a - 7, 190, 14, 12); ar(a - 7, 234, 14, 14); ar(a - 7, 284, 14, 18); }
    box2(x, 262, 170, 76, 134, OC, 3.2); path(x, 'M268,304V240A32,32 0 0 1 332,240V304Z', B[4], B[5], 3.4); path(x, 'M300,240L274,222M300,240L286,211M300,240V208M300,240L314,211M300,240L326,222M268,241H332', null, OL, 2.2); for (let i = 0; i < 5; i++) { disc(x, 276 + i * 12, 254, 5, B[0], B[5], 1.6); path(x, `M${276 + i * 12},254v-3.500M${276 + i * 12},254l2.400,1.400`, null, B[5], 1.3); } box2(x, 274, 264, 52, 40, B[5]); for (const a of [286, 300, 314]) path(x, `M${a},304V270`, null, YE, 2.6);
    box2(x, 264, 144, 72, 28, OL); for (let i = 0; i < 4; i++) ar(270 + i * 16.500, 168, 10, 12); path(x, 'M258,144C258,70 342,70 342,144Z', GC, B[5], 3.6); for (const k of [-22, -8, 8, 22]) path(x, `M${300 + k * 1.5},142Q${300 + k * 1.3},104 ${300 + k * .2},90`, null, GL, 2.6); box2(x, 291, 72, 18, 18, B[0], 2.6); path(x, 'M288,72Q300,54 312,72Z', GC, B[5], 2.6); path(x, 'M300,60V42', null, B[5], 2.8); path(x, 'M300,42L318,47L300,53Z', RE, B[5], 1.6);
    /* 시계탑 */ box2(x, 452, 142, 34, 162, OC, 3.2); disc(x, 469, 162, 12, B[0], B[5], 2.6); path(x, 'M469,162V154M469,162L475,165', null, B[5], 2.2); ar(462, 214, 14, 20); path(x, 'M448,142L469,112L490,142Z', GC, B[5], 2.8);
    path(x, 'M34,302H566V366H34Z', B[2]); path(x, 'M34,302H566', null, B[5], 3); path(x, 'M34,352H566M34,360H566', null, B[4], 2.4);
    /* 초록 트램 */ x.save(); x.translate(382, 352); path(x, 'M-130,-96C60,-100 110,-98 168,-94', null, B[5], 1.6); path(x, 'M-6,-72L14,-96', null, B[5], 2.8); path(x, 'M-118,-6V-58Q-118,-72 -104,-72H106Q120,-72 120,-58V-6Z', '#2f7d4f', B[5], 3.6); path(x, 'M-118,-52H120V-32H-118Z', '#fbf0cf'); path(x, 'M-118,-54H120M-118,-31H120', null, B[5], 2); path(x, 'M-118,-20H120', null, YE, 3.4); for (let i = 0; i < 9; i++) { const a = -110 + i * 25; if (i === 2 || i === 6) { box2(x, a, -58, 19, 50, '#fbf0cf', 2); box2(x, a + 3, -53, 13, 24, B[3], 1.6); } else box2(x, a, -52, 20, 20, i % 3 ? B[2] : B[3], 1.8); } path(x, 'M-40,-72H42V-84H-40Z', B[5]); x.fillStyle = YE; x.font = '700 10px Hahmlet, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('MELBOURNE', 1, -77.500); disc(x, 112, -20, 4.500, YE, B[5], 1.8); disc(x, -110, -20, 4.500, YE, B[5], 1.8); for (const a of [-76, -50, 50, 76]) { disc(x, a, -3, 9, B[5]); disc(x, a, -3, 3.4, B[2]); } x.restore();
    /* 꼬마펭귄 행렬과 쌀이 */ const pen1 = (a, b, s) => { x.save(); x.translate(a, b); x.scale(s, s); path(x, 'M-10,2l-8,5h12zM10,2l8,5H6z', YE, B[5], 1.8); path(x, 'M-17,-2C-26,-24 -18,-54 0,-56C18,-54 26,-24 17,-2C10,4 -10,4 -17,-2Z', B[4], B[5], 3); path(x, 'M-11,-4C-17,-20 -10,-34 0,-34C10,-34 17,-20 11,-4C6,0 -6,0 -11,-4Z', B[0]); path(x, 'M-18,-32C-29,-24 -29,-14 -25,-9L-17,-20ZM18,-32C29,-24 29,-14 25,-9L17,-20Z', B[5]); disc(x, -6, -44, 3.6, B[0]); disc(x, 6, -44, 3.6, B[0]); disc(x, -5.500, -44, 1.8, B[5]); disc(x, 6.500, -44, 1.8, B[5]); path(x, 'M-4,-40H4L0,-34Z', YE, B[5], 1.4); x.restore(); };
    pen1(70, 356, 1); pen1(118, 358, .86); pen1(160, 359, .74); people(x, 218, 361, .5, true, 'd');
    frame(x, W, H);
  }
});
