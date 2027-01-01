/* 트렌카디스: 깨진 타일 조각으로 그리는 그림. 윤곽선 양쪽에 씨앗을 놓아 조각 경계가 그림을 따라가게 한다. */
'use strict';
const SHC = { w: ['흰색', '#f5f4ec'], s: ['하늘', '#93cdea'], b: ['파랑', '#1f55b8'], t: ['청록', '#1f9c94'], g: ['초록', '#62ab4c'], y: ['노랑', '#f6c22f'], o: ['주황', '#ef7f2a'], r: ['빨강', '#d0402f'] };
const cap = (px, py, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy))); return [Math.hypot(px - a[0] - dx * t, py - a[1] - dy * t) - (a[2] + (b[2] - a[2]) * t), t, a[2] + (b[2] - a[2]) * t]; };
const SPINE = [[62, 190, 15], [98, 182, 32], [140, 186, 28], [188, 204, 41], [240, 212, 45], [290, 200, 38], [332, 178, 26], [372, 170, 20], [408, 188, 16], [424, 226, 14], [408, 262, 12], [374, 268, 11], [356, 246, 9]];
const LEGS = [[[184, 184, 15], [176, 130, 13], [140, 104, 17]], [[192, 236, 15], [172, 288, 13], [132, 302, 17]], [[288, 178, 15], [306, 124, 13], [350, 104, 17]], [[284, 228, 15], [290, 288, 13], [328, 318, 17]]];
const MOSAICS = {
  drac: {
    shapes: [
      (x, y) => { let m = 1e9; for (let i = 1; i < SPINE.length; i++) m = Math.min(m, cap(x, y, SPINE[i - 1], SPINE[i])[0]); for (const l of LEGS) m = Math.min(m, cap(x, y, l[0], l[1])[0], cap(x, y, l[1], l[2])[0]); return m; },
      (x, y) => Math.hypot(x - 436, y - 74) - 36,
      (x, y) => -Math.min(x - 25, y - 25, 475 - x, 375 - y)
    ],
    color(x, y, r) {
      const [L, sun, edge] = this.shapes.map(f => f(x, y)); if (edge > 0) return Math.floor((x + y * 1.01) / 52) % 2 ? 'b' : 'y'; if (sun < 0) return Math.hypot(x - 436, y - 74) < 15 ? 'r' : r < .5 ? 'o' : 'y';
      if (L < 0) { let k = [1e9, 0, 1], s = 0; for (let i = 1; i < SPINE.length; i++) { const q = cap(x, y, SPINE[i - 1], SPINE[i]); if (q[0] < k[0]) { k = q; s = i - 1 + q[1]; } } let leg = 1e9, foot = 0; for (const l of LEGS) { const a = cap(x, y, l[0], l[1]), b = cap(x, y, l[1], l[2]); if (Math.min(a[0], b[0]) < leg) { leg = Math.min(a[0], b[0]); foot = b[0] < a[0] ? b[1] : 0; } }
        if (leg < k[0]) return foot > .55 ? 'b' : r < .5 ? 't' : 'g'; const q = (k[0] + k[2]) / k[2]; if (s > 5.2) return 'btog'[Math.floor((s - 5.2) * 1.5) % 4]; if (s < 1.3) return q < .3 ? 'o' : 't'; return q < .34 ? (Math.floor(s * 2.2) % 2 ? 'o' : 'y') : q < .66 ? 'b' : r < .4 ? 'g' : 't'; }
      if (sun < 24) return 'y'; return L < 30 || r < .12 ? 'w' : 's';
    },
    paint(x) { for (const k of [-1, 1]) { disc(x, 88, 184 + k * 17, 7.5, '#ffffff', '#14295a', 2.6); disc(x, 86, 184 + k * 17, 3.4, '#14295a'); } path(x, 'M54,182q-4,8 0,15', null, '#14295a', 2.6); }
  }
};
const mosCache = new Map();
function mosaicOf(d) {
  if (mosCache.has(d.mosaic)) return mosCache.get(d.mosaic); const M = MOSAICS[d.mosaic], W = d.cols * 100, H = d.rows * 100; let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  const S = [], far = (x, y, r) => S.every(s => (s[0] - x) ** 2 + (s[1] - y) ** 2 > r * r), inb = (x, y) => x > 4 && y > 4 && x < W - 4 && y < H - 4;
  M.shapes.forEach((f, n) => { const on = []; for (let y = 6; y < H; y += 7) for (let x = 6; x < W; x += 7) { let a = x, b = y; if (Math.abs(f(a, b)) > 9) continue; let gx = 0, gy = 0; for (let i = 0; i < 3; i++) { gx = (f(a + .5, b) - f(a - .5, b)); gy = (f(a, b + .5) - f(a, b - .5)); const v = f(a, b), l = Math.hypot(gx, gy) || 1; gx /= l; gy /= l; a -= gx * v; b -= gy * v; } if (Math.abs(f(a, b)) > 1 || !inb(a, b) || !on.every(o => (o[0] - a) ** 2 + (o[1] - b) ** 2 > 24 * 24)) continue; on.push([a, b]); const e = 9.5, p = [a + gx * e, b + gy * e], q = [a - gx * e, b - gy * e]; if (far(...p, 13) && far(...q, 13) && inb(...p) && inb(...q)) S.push(p, q); } });
  for (let i = 0; i < 9000; i++) { const x = 5 + rnd() * (W - 10), y = 5 + rnd() * (H - 10); if (far(x, y, i < 6000 ? 26 : 21)) S.push([x, y]); }
  const cells = S.map((s, i) => { let poly = [[0, 0], [W, 0], [W, H], [0, H]]; const edges = [[1, 0, 0], [0, 1, 0], [-1, 0, -W], [0, -1, -H]]; S.forEach((t, j) => { const dx = s[0] - t[0], dy = s[1] - t[1], l = Math.hypot(dx, dy); if (j === i || l > 130) return; const nx = dx / l, ny = dy / l, c = nx * (s[0] + t[0]) / 2 + ny * (s[1] + t[1]) / 2, out = []; let cut = false; for (let k = 0; k < poly.length; k++) { const A = poly[k], B2 = poly[(k + 1) % poly.length], a = nx * A[0] + ny * A[1] - c, b = nx * B2[0] + ny * B2[1] - c; if (a >= 0) out.push(A); if (a * b < 0) { const u = a / (a - b); out.push([A[0] + (B2[0] - A[0]) * u, A[1] + (B2[1] - A[1]) * u]); cut = true; } } if (cut) { poly = out; edges.push([nx, ny, c]); } }); return { x: s[0], y: s[1], poly, edges, c: M.color(s[0], s[1], rnd()), r: rnd() }; });
  /* 조각 번호와 가장자리까지의 거리 지도 */ const K = 1, mw = W * K, mh = H * K, map = new Uint8Array(mw * mh * 4); cells.forEach((s, i) => { const xs = s.poly.map(p => p[0]), ys = s.poly.map(p => p[1]), x1 = Math.min(mw - 1, Math.ceil(Math.max(...xs))), y1 = Math.min(mh - 1, Math.ceil(Math.max(...ys))); for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= y1; y++) for (let x = Math.max(0, Math.floor(Math.min(...xs))); x <= x1; x++) { let m = 99; for (const e of s.edges) { const v = e[0] * (x + .5) + e[1] * (y + .5) - e[2]; if (v < m) m = v; } if (m >= 0) { const o = (y * mw + x) * 4; map[o] = Math.min(255, m / 12 * 255); map[o + 1] = i & 255; map[o + 2] = i >> 8; map[o + 3] = 255; } } });
  const o = { W, H, cells, map, mw, mh, M }; mosCache.set(d.mosaic, o); return o;
}
const polyPath = (x, p) => { x.beginPath(); p.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.closePath(); };
function mosaicPic(d, S, grout, fancy = true) { /* grout가 없으면 줄눈 없이 색만 채운 그림 */
  const m = mosaicOf(d), c = mk(d.cols * S, d.rows * S), x = c.getContext('2d'); x.scale(S / 100, S / 100); x.fillStyle = grout || '#fff'; x.fillRect(0, 0, m.W, m.H);
  for (const s of m.cells) { const col = SHC[s.c][1]; polyPath(x, s.poly); x.fillStyle = col; x.fill(); if (!grout) { pen(x, col, 1.5); x.stroke(); } if (fancy && s.r < ('ws'.includes(s.c) ? .36 : .16)) { x.save(); polyPath(x, s.poly); x.clip(); x.translate(s.x, s.y); x.rotate(s.r * 15); const ink = 'wsy'.includes(s.c) ? '#1f55b866' : '#ffffff99'; if (s.r < .14) { path(x, 'M-20,-6H20M-20,1H20M-20,8H20', null, ink, 2.2); } else if (s.r < .28) { flower(x, 0, 0, 9, 6, ink, '#00000000', ink); } else for (let i = -1; i < 2; i++) path(x, `M-18,${i * 9}q9,-7 18,0t18,0`, null, ink, 2); x.restore(); } }
  m.M.paint?.(x); if (grout) { pen(x, grout, 3.4); for (const s of m.cells) { polyPath(x, s.poly); x.stroke(); } } return c;
}
