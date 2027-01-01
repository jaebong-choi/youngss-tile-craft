/* 타일 무늬와 그림 타일. 모든 무늬는 100x100 좌표로 그린다. */
'use strict';
const TAU = Math.PI * 2;
const PALS = {
  cobalt: { name: '코발트', bg: '#f7fafc', dk: '#163a86', c1: '#2456b5', c2: '#a3c1ec', c3: '#6b97da', c4: '#4775c6' },
  poly:   { name: '리스본', bg: '#faf9f2', dk: '#17357a', c1: '#2350a6', c2: '#a9c6ec', c3: '#f0ae2b', c4: '#4a9a6b' },
  olive:  { name: '올리브', bg: '#f9faf1', dk: '#2f5a34', c1: '#4a8246', c2: '#bcd6a0', c3: '#e9bd3f', c4: '#2f6f86' },
  sun:    { name: '햇살',   bg: '#fffaf0', dk: '#a84c12', c1: '#dd7a1c', c2: '#fbd98f', c3: '#f2b21f', c4: '#2f62b5' },
  plum:   { name: '자두',   bg: '#fbf8fb', dk: '#552456', c1: '#86407f', c2: '#dcbcdb', c3: '#eaae3c', c4: '#4a7aa8' },
  brick:  { name: '벽돌',   bg: '#fdf8f3', dk: '#7c2417', c1: '#bb4630', c2: '#f0c1ac', c3: '#eda935', c4: '#25638f' }
};
const pen = (x, c, w) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.lineJoin = 'round'; };
const path = (x, d, fill, stroke, w) => { const p = new Path2D(d); if (fill) { x.fillStyle = fill; x.fill(p); } if (stroke) { pen(x, stroke, w); x.stroke(p); } };
const disc = (x, cx, cy, r, fill, stroke, w) => { x.beginPath(); x.arc(cx, cy, r, 0, TAU); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { pen(x, stroke, w); x.stroke(); } };
const spin = (x, cx, cy, n, fn, a0 = 0) => { for (let i = 0; i < n; i++) { x.save(); x.translate(cx, cy); x.rotate(a0 + i * TAU / n); fn(i); x.restore(); } };
const both = (x, fn) => { fn(); x.save(); x.scale(-1, 1); fn(); x.restore(); };
const leaf = (x, cx, cy, len, wid, ang, fill, stroke, w = 1.6) => { x.save(); x.translate(cx, cy); x.rotate(ang); path(x, `M0,0C${len * .25},${-wid} ${len * .7},${-wid} ${len},0C${len * .7},${wid} ${len * .25},${wid} 0,0Z`, fill, stroke, w); x.restore(); };
const flower = (x, cx, cy, r, n, fill, line, mid) => { spin(x, cx, cy, n, () => path(x, `M0,${-r * .22}C${-r * .5},${-r * .5} ${-r * .34},${-r} 0,${-r}C${r * .34},${-r} ${r * .5},${-r * .5} 0,${-r * .22}Z`, fill, line, r * .09)); disc(x, cx, cy, r * .27, mid, line, r * .1); };

const TILES = {
  plain: { name: '민무늬', sym: 4, draw() {} },
  arab: { name: '아라베스크', sym: 4, draw(x, p) {
    spin(x, 50, 50, 4, () => {
      both(x, () => {
        path(x, 'M0,-7C-24,-10 -30,-36 -12,-41C-1,-43 1,-29 -8,-28', null, p.c1, 4.4);
        path(x, 'M-3,-13C-15,-17 -18,-30 -12,-35', null, p.c2, 2.6);
        path(x, 'M-9,-16C-26,-13 -41,-24 -38,-37C-35,-46 -24,-41 -28,-33', null, p.c3, 3.4);
      });
      path(x, 'M0,-26C-5,-34 -5,-41 0,-48C5,-41 5,-34 0,-26Z', p.c2, p.c1, 1.8);
      path(x, 'M-50,-50L-36,-50C-37,-42 -42,-37 -50,-36Z', p.c2, p.c1, 2.4);
      leaf(x, -20, -20, 17, 4, -Math.PI * .75, p.c2, p.c3, 1.4);
    });
    spin(x, 50, 50, 4, () => path(x, 'M0,0L-5,-6L0,-13L5,-6Z', p.c1));
    disc(x, 50, 50, 3.4, p.bg, p.c1, 1.6);
  } },
  vineE: { name: '덩굴 테두리', sym: 1, draw(x, p) {
    path(x, 'M0,4H100', null, p.c1, 4); path(x, 'M0,10.500H100', null, p.c3, 1.6);
    x.fillStyle = p.c2; x.fillRect(0, 84, 100, 11); path(x, 'M0,84H100M0,95H100', null, p.c1, 2.6);
    const side = () => { path(x, 'M-21,0C-30,-18 -42,-16 -50,0', null, p.c3, 2.8); path(x, 'M-32,-12C-44,-30 -30,-32 -29,-25', null, p.c3, 2.2); leaf(x, -38, -12, 15, 4.5, -2.1, p.c2, p.c3); leaf(x, -33, 8, 17, 5, 2, p.c2, p.c3); path(x, 'M-22,8C-30,26 -44,24 -42,14', null, p.c3, 2.2); };
    x.save(); x.translate(50, 47); both(x, side); x.restore();
    disc(x, 50, 47, 24, p.bg, p.c3, 2.8); flower(x, 50, 47, 18, 8, p.c1, p.dk, p.bg);
  } },
  vineK: { name: '덩굴 모서리', sym: 1, draw(x, p) {
    path(x, 'M100,4H8Q4,4 4,8V100', null, p.c1, 4); path(x, 'M100,10.500H14Q10.500,10.500 10.500,14V100', null, p.c3, 1.6);
    path(x, 'M100,84H84V100H95V95H100Z', p.c2); path(x, 'M100,84H84V100M100,95H95V100', null, p.c1, 2.6);
    path(x, 'M70,42C82,28 92,32 100,47M42,70C28,82 32,92 47,100', null, p.c3, 2.8);
    leaf(x, 82, 34, 15, 4.5, -.9, p.c2, p.c3); leaf(x, 34, 82, 15, 4.5, 2.5, p.c2, p.c3); leaf(x, 66, 66, 18, 6, .785, p.c2, p.c3); leaf(x, 29, 29, 15, 5, -2.36, p.c2, p.c3);
    disc(x, 47, 47, 24, p.bg, p.c3, 2.8); flower(x, 47, 47, 18, 8, p.c1, p.dk, p.bg);
  } },
  ropeE: { name: '밧줄 테두리', sym: 1, draw(x, p) {
    x.fillStyle = p.c2; x.fillRect(0, 0, 100, 16); x.fillRect(0, 84, 100, 16); path(x, 'M0,16H100M0,84H100', null, p.c1, 3.4);
    for (let i = 0; i < 4; i++) { x.save(); x.translate(i * 25, 0); path(x, 'M2,64C2,42 23,58 23,36C28,42 27,58 23,64C18,72 6,72 2,64Z', p.c3, p.dk, 2.2); path(x, 'M8,62C10,54 20,56 22,48', null, p.bg, 1.8); x.restore(); }
    for (let i = 0; i < 5; i++) disc(x, i * 25, 8, 3, p.bg), disc(x, i * 25, 92, 3, p.bg);
  } },
  ropeK: { name: '밧줄 모서리', sym: 1, draw(x, p) {
    path(x, 'M100,0H0V100H16V16H100ZM100,84H84V100H100Z', p.c2); path(x, 'M100,16H16V100M100,84H84V100', null, p.c1, 3.4);
    flower(x, 50, 50, 31, 8, p.c3, p.dk, p.c1); disc(x, 8, 8, 4.500, p.c1);
  } },
  wheel: { name: '수레바퀴', sym: 1, draw(x, p) {
    disc(x, 100, 100, 95, p.c2, p.c1, 4.5); disc(x, 100, 100, 84, p.bg, p.c1, 2);
    spin(x, 100, 100, 16, () => path(x, 'M0,-31C-11,-48 -10,-66 0,-79C10,-66 11,-48 0,-31Z', p.c1, p.dk, 1.6), TAU / 32);
    spin(x, 100, 100, 16, () => path(x, 'M0,-40C-4,-50 -4,-58 0,-66', null, p.c2, 2.4), TAU / 32);
    spin(x, 100, 100, 16, () => disc(x, 0, -73, 3.6, p.c4));
    disc(x, 100, 100, 30, p.c3, p.dk, 3); spin(x, 100, 100, 12, () => path(x, 'M0,-12V-23', null, p.dk, 2.2)); disc(x, 100, 100, 9, p.bg, p.dk, 2);
    flower(x, 0, 0, 31, 8, p.c3, p.dk, p.c1);
  } },
  starA: { name: '별 엮음 파랑', sym: 4, draw(x, p) { star8(x, p, p.c1, p.c4); } },
  starB: { name: '별 엮음 초록', sym: 4, draw(x, p) { star8(x, p, p.c4, p.c1); } },
  diamond: { name: '다이아몬드 포인트', sym: 1, draw(x, p) {
    x.fillStyle = p.c3; x.fillRect(0, 0, 100, 100); path(x, 'M4,4H96V96H4Z', null, p.dk, 2);
    path(x, 'M11,11H89L63,37H37Z', p.bg); path(x, 'M11,11V89L37,63V37Z', p.c2); path(x, 'M89,11V89L63,63V37Z', p.c4); path(x, 'M11,89H89L63,63H37Z', p.c1);
    path(x, 'M37,37H63V63H37Z', p.bg); path(x, 'M50,40L60,50L50,60L40,50Z', p.c2, p.c1, 1.6);
    path(x, 'M11,11L37,37M89,11L63,37M11,89L37,63M89,89L63,63M11,11H89V89H11ZM37,37H63V63H37Z', null, p.dk, 1.8);
  } },
  lily: { name: '백합 꽃', sym: 1, draw(x, p) {
    path(x, 'M0,0H100M0,5H100', null, p.c1, 1.6);
    path(x, 'M50,100C50,80 48,70 50,58', null, p.c4, 5);
    both2(x, () => { path(x, 'M0,98C-8,76 -42,92 -44,66C-45,52 -30,52 -32,62', null, p.c4, 3.6); leaf(x, -20, 83, 26, 7, -2.5, p.c4, p.dk, 1.4);
      path(x, 'M-2,58C-22,58 -42,40 -40,14C-26,16 -10,34 -2,58Z', p.c3, p.dk, 2.2); path(x, 'M-7,50C-18,42 -30,30 -34,22', null, p.bg, 1.8); });
    path(x, 'M50,60C34,44 36,22 50,10C64,22 66,44 50,60Z', p.c2, p.dk, 2.2); path(x, 'M50,52V26M46,46L42,32M54,46L58,32', null, p.c1, 1.8);
    disc(x, 42, 31, 2.4, p.c1); disc(x, 58, 31, 2.4, p.c1); disc(x, 50, 24, 2.4, p.c1);
  } },
  stem: { name: '백합 줄기', sym: 1, draw(x, p) {
    path(x, 'M50,0V72', null, p.c4, 5);
    both2(x, () => { path(x, 'M0,70C-14,40 -36,60 -40,34C-42,18 -26,16 -27,28', null, p.c4, 3.8); path(x, 'M0,74C-10,54 -46,64 -50,88C-34,92 -12,90 0,74Z', p.c4, p.dk, 2); path(x, 'M-6,76C-18,72 -34,76 -42,85', null, p.bg, 1.6); leaf(x, -3, 30, 28, 7, -2.6, p.c2, p.dk, 1.4); });
    path(x, 'M50,92C42,84 42,74 50,66C58,74 58,84 50,92Z', p.c3, p.dk, 2); path(x, 'M0,95H100M0,100H100', null, p.c1, 1.6);
  } },
  tapP: { name: '융단 동백', sym: 1, draw(x, p) {
    disc(x, 100, 100, 92, p.c3, p.dk, 3); disc(x, 100, 100, 82, p.bg, p.dk, 1.8);
    spin(x, 100, 100, 8, () => { path(x, 'M0,-26C-32,-36 -32,-66 0,-79C32,-66 32,-36 0,-26Z', p.c1, p.dk, 2.2); path(x, 'M0,-34C-14,-42 -14,-58 0,-66C14,-58 14,-42 0,-34Z', p.c2); path(x, 'M0,-38V-58', null, p.c1, 2); }, TAU / 16);
    disc(x, 100, 100, 29, p.c3, p.dk, 2.8); spin(x, 100, 100, 12, () => disc(x, 0, -19, 3.4, p.dk), TAU / 24); disc(x, 100, 100, 10, p.c1);
    path(x, 'M0,0H40C38,14 24,18 20,20C18,24 14,38 0,40Z', p.c1, p.dk, 2); disc(x, 11, 11, 5, p.c3);
  } },
  tapQ: { name: '융단 십자', sym: 1, draw(x, p) {
    path(x, 'M100,0H66C70,40 40,70 0,66V100H100Z', p.c1); path(x, 'M66,0C70,40 40,70 0,66', null, p.dk, 3);
    path(x, 'M78,0C82,48 48,82 0,78', null, p.c3, 5);
    path(x, 'M100,16C96,60 60,96 16,100H100Z', p.bg, p.dk, 2.4);
    path(x, 'M100,100C72,92 60,76 62,62C76,60 92,72 100,100Z', p.c3, p.dk, 2.2); path(x, 'M94,92L72,72', null, p.dk, 2);
    path(x, 'M98,96C88,80 88,56 98,42M96,98C80,88 56,88 42,98', null, p.c1, 4);
    flower(x, 0, 0, 44, 8, p.c2, p.c1, p.c3);
  } }
};
function both2(x, fn) { x.save(); x.translate(50, 0); both(x, fn); x.restore(); }
function star8(x, p, a, b) {
  spin(x, 50, 50, 4, () => { path(x, 'M-50,-50H-20L-32,-32L-50,-20Z', b, p.dk, 1.6); path(x, 'M-50,-50H-36L-50,-36Z', p.c3, p.dk, 1.4); path(x, 'M-20,-50H20L0,-38Z', p.c2, p.dk, 1.4); });
  const sq = (r, f, w) => { for (const t of [0, TAU / 8]) { x.save(); x.translate(50, 50); x.rotate(t); x.beginPath(); x.rect(-r, -r, r * 2, r * 2); if (f) { x.fillStyle = f; x.fill(); } else { pen(x, p.dk, w); x.stroke(); } x.restore(); } };
  sq(28, p.dk); sq(26, p.bg); sq(21, p.dk); sq(19.500, a);
  spin(x, 50, 50, 8, () => path(x, 'M0,-23L-4,-14L0,-9L4,-14Z', p.c3)); disc(x, 50, 50, 9, p.bg, p.dk, 1.8); spin(x, 50, 50, 8, () => path(x, 'M0,-2V-6', null, a, 2));
}
const quarter = (i, j) => [[0, 1], [3, 2]][j % 2][i % 2];
const PATTERNS = {
  arab: { name: '아라베스크', kinds: ['arab'], plan: () => ['arab', 0] },
  wheel: { name: '수레바퀴', kinds: ['wheel'], plan: (i, j) => ['wheel', quarter(i, j)] },
  star: { name: '별 엮음', kinds: ['starA', 'starB'], plan: (i, j) => [(i + j) % 2 ? 'starB' : 'starA', 0] },
  diamond: { name: '다이아몬드', kinds: ['diamond'], plan: () => ['diamond', 0] },
  lily: { name: '아르누보 백합', kinds: ['lily', 'stem'], plan: (i, j) => [j % 2 ? 'stem' : 'lily', 0] },
  tapete: { name: '융단', kinds: ['tapP', 'tapQ'], plan: (i, j) => [((i >> 1) + (j >> 1)) % 2 ? 'tapQ' : 'tapP', quarter(i, j)] }
};
const BORDERS = { none: { name: '없음' }, vine: { name: '덩굴', e: 'vineE', k: 'vineK' }, rope: { name: '밧줄', e: 'ropeE', k: 'ropeK' } };

/* 도안: 각 칸에 [타일 종류, 회전]을 돌려준다 */
function planOf(d) {
  const { cols: c, rows: r } = d, out = []; if (d.mosaic) return out;
  for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) {
    if (d.mural) { out.push(['m' + (j * c + i), 0]); continue; }
    const b = BORDERS[d.border || 'none'];
    if (b.e) {
      const L = i === 0, R = i === c - 1, T = j === 0, B = j === r - 1;
      if (T && L) { out.push([b.k, 0]); continue; } if (T && R) { out.push([b.k, 1]); continue; } if (B && R) { out.push([b.k, 2]); continue; } if (B && L) { out.push([b.k, 3]); continue; }
      if (T) { out.push([b.e, 0]); continue; } if (R) { out.push([b.e, 1]); continue; } if (B) { out.push([b.e, 2]); continue; } if (L) { out.push([b.e, 3]); continue; }
      out.push(PATTERNS[d.pat].plan(i - 1, j - 1)); continue;
    }
    out.push(PATTERNS[d.pat].plan(i, j));
  }
  return out;
}
const sameTile = (a, b) => !!a && a[0] === b[0] && (TILES[a[0]]?.sym === 4 || a[1] === b[1]);

const TS = 224, tileCache = new Map();
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function muralCanvas(d) {
  const key = 'M' + d.mural; if (tileCache.has(key)) return tileCache.get(key);
  const c = mk(d.cols * TS, d.rows * TS), x = c.getContext('2d'); x.fillStyle = '#f7fafc'; x.fillRect(0, 0, c.width, c.height); x.scale(TS / 100, TS / 100);
  MURALS[d.mural](x, d.cols * 100, d.rows * 100); tileCache.set(key, c); return c;
}
function tileCanvas(d, kind, rot = 0) {
  const key = (d.mural || d.pal) + kind + rot; if (tileCache.has(key)) return tileCache.get(key);
  const c = mk(TS, TS), x = c.getContext('2d');
  if (kind[0] === 'm' && d.mural) { const n = +kind.slice(1); x.drawImage(muralCanvas(d), (n % d.cols) * TS, Math.floor(n / d.cols) * TS, TS, TS, 0, 0, TS, TS); }
  else {
    const p = PALS[d.pal]; x.fillStyle = p.bg; x.fillRect(0, 0, TS, TS); x.translate(TS / 2, TS / 2); x.rotate(rot * Math.PI / 2); x.scale(TS / 100, TS / 100); x.translate(-50, -50);
    TILES[kind].draw(x, p);
  }
  tileCache.set(key, c); return c;
}
const dropMurals = () => { for (const k of [...tileCache.keys()]) if (/m\d/.test(k) || k[0] === 'M') tileCache.delete(k); };
/* 평면 미리보기(갤러리, 도안 카드, 장면용) */
function flatPanel(d, cells, grout = '#eef0ee', S = 64) {
  if (d.mosaic) return mosaicPic(d, S, grout);
  const c = mk(d.cols * S, d.rows * S), x = c.getContext('2d'), g = S * .022; x.fillStyle = grout; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high';
  if (d.mural && !cells) { x.save(); x.scale(S / 100, S / 100); x.fillStyle = '#f7fafc'; x.fillRect(0, 0, d.cols * 100, d.rows * 100); MURALS[d.mural](x, d.cols * 100, d.rows * 100); x.restore(); pen(x, grout, g * 2); x.beginPath(); for (let i = 0; i <= d.cols; i++) { x.moveTo(i * S, 0); x.lineTo(i * S, c.height); } for (let j = 0; j <= d.rows; j++) { x.moveTo(0, j * S); x.lineTo(c.width, j * S); } x.stroke(); return c; }
  cells = cells || planOf(d);
  cells.forEach((t, n) => { if (t) x.drawImage(tileCanvas(d, t[0], t[1]), (n % d.cols) * S + g, Math.floor(n / d.cols) * S + g, S - 2 * g, S - 2 * g); });
  return c;
}
