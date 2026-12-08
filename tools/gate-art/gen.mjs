// Cách dùng: node tools/gate-art/gen.mjs tools/gate-art/out.json [góc xoay=24] [góc nghiêng=16] rồi node tools/gate-art/build.mjs
// Sinh hình cổng tam quan dạng nét kẻ, góc nhìn ba phần tư (chiếu song song), xuất ra GateArt.astro
import { writeFileSync } from 'node:fs';

const [, , OUT, YAW = '24', PITCH = '16'] = process.argv;
const th = (+YAW * Math.PI) / 180, ph = (+PITCH * Math.PI) / 180;
const ct = Math.cos(th), st = Math.sin(th), cp = Math.cos(ph), sp = Math.sin(ph);
// x: ngang (phải +), y: sâu (sau +), z: cao
const proj = ([x, y, z]) => {
  const D = x * st + y * ct;
  return [x * ct - y * st, -z * cp - D * sp];
};
const F = [st * cp, ct * cp, -sp]; // hướng nhìn vào cảnh
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };

const items = []; // {pts3d[], fill, stroke, sw, close}
const face = (pts, fill, opts = {}) => items.push({ pts, fill, close: true, ...opts });
const line = (pts, opts = {}) => items.push({ pts, fill: 'none', close: false, ...opts });

// Pháp tuyến hướng ra ngoài (theo bàn tay phải với thứ tự điểm), chỉ vẽ mặt quay về phía người xem
const visible = (pts, n) => dot(n, F) < 0;
const normalOf = (pts) => {
  let n = [0, 0, 0];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])];
  }
  return norm(n);
};
const shade = (n) => {
  if (n[2] > 0.25) return n[1] < -0.2 ? '#f3f4f6' : n[0] < -0.2 ? '#e2e5ea' : '#eceef1';
  if (n[1] < -0.5) return '#ffffff';
  return '#e9ebef';
};
const centroid = (pts) => pts.reduce((c, p) => [c[0] + p[0] / pts.length, c[1] + p[1] / pts.length, c[2] + p[2] / pts.length], [0, 0, 0]);
const orient = (pts, C) => { let n = normalOf(pts); if (C && dot(n, sub(centroid(pts), C)) < 0) n = n.map((v) => -v); return n; };
const poly = (pts, fill, C) => { const n = orient(pts, C); if (visible(pts, n)) face(pts, fill ?? shade(n)); };

// Khối hộp: [x0,x1]×[y0,y1]×[z0,z1]
function box(x0, x1, y0, y1, z0, z1, fills = {}) {
  const P = (x, y, z) => [x, y, z]; const C = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2];
  // mỗi mặt liệt kê ngược chiều kim đồng hồ khi nhìn từ ngoài
  poly([P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1)], fills.front, C); // trước (y0)
  poly([P(x1, y1, z0), P(x0, y1, z0), P(x0, y1, z1), P(x1, y1, z1)], fills.back, C);
  poly([P(x0, y1, z0), P(x0, y0, z0), P(x0, y0, z1), P(x0, y1, z1)], fills.left, C);
  poly([P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1)], fills.right, C);
  poly([P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)], fills.top, C);
}

// Cửa vòm trên mặt trước y = y0
function arch(cx, w, zs, y0, fill = '#e4e7ec') {
  const pts = [[cx - w / 2, y0, 0]];
  for (let i = 0; i <= 16; i++) { const a = Math.PI - (i / 16) * Math.PI; pts.push([cx + (w / 2) * Math.cos(a), y0, zs + (w / 2) * Math.sin(a)]); }
  pts.push([cx + w / 2, y0, 0]);
  face(pts.map((p) => [p[0], p[1] - 0.01, p[2]]), fill);
  line([[cx, y0 - 0.02, 0], [cx, y0 - 0.02, zs + w / 2]], { stroke: '#aab0ba', sw: 0.9 });
  return pts;
}

// Mái có đầu đao cong: chân mái [x0,x1]×[y0,y1] (đã gồm phần vươn), cao chân mái ze, nóc zr, lùi nóc r
function roof(x0, x1, y0, y1, ze, zr, { lift = 14, tiles = 9, ridgeEnds = true, pearl = false } = {}) {
  const N = 24, ym = (y0 + y1) / 2, rx0 = x0 + (y1 - y0) * 0.55, rx1 = x1 - (y1 - y0) * 0.55;
  const L = (t) => { const k = Math.max(0, (Math.abs(t - 0.5) * 2 - 0.55) / 0.45); return lift * k * k; };
  const eave = (a, b, n = N) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, ze + L(t)]; });
  const FL = [x0, y0], FR = [x1, y0], BR = [x1, y1], BL = [x0, y1];
  const RL = [rx0, ym, zr], RR = [rx1, ym, zr];
  const front = eave(FL, FR), back = eave(BR, BL), left = eave(BL, FL, 10), right = eave(FR, BR, 10);
  // dải diềm mái (độ dày)
  const C = [(x0 + x1) / 2, ym, ze - 10];
  const band = (e) => { const n = orient([e[0], e[e.length - 1], [e[e.length - 1][0], e[e.length - 1][1], e[e.length - 1][2] - 5], [e[0][0], e[0][1], e[0][2] - 5]], C); if (!visible(null, n)) return; face([...e, ...e.slice().reverse().map((p) => [p[0], p[1], p[2] - 5])], '#d9dde3'); };
  band(back); band(left); band(right);
  poly([...back, RL, RR], undefined, C);
  poly([...left, RL], undefined, C);
  poly([...right, RR], undefined, C);
  // mặt trước + các đường ngói
  const fn = orient([...front, RR, RL], C);
  if (visible(null, fn)) {
    face([...front, RR, RL], '#f3f4f6');
    for (let i = 1; i < tiles; i++) {
      const t = i / tiles; const e = front[Math.round(t * N)];
      const rxx = rx0 + (rx1 - rx0) * t;
      line([e, [rxx, ym, zr]], { stroke: '#c3c8d0', sw: 0.8 });
    }
  }
  band(front);
  if (lift > 8) for (const e of [front[0], front[N]]) { const dx = e[0] < (x0 + x1) / 2 ? -1 : 1; line([e, [e[0] + dx * 4, e[1] - 2, e[2] + 6], [e[0] + dx * 3, e[1] - 2, e[2] + 12]], { sw: 1.4 }); }
  // bờ nóc + đầu kìm cong
  line([[rx0, ym, zr], [rx1, ym, zr]], { sw: 2.2 });
  if (ridgeEnds) { line([[rx0, ym, zr], [rx0 - 7, ym, zr + 4], [rx0 - 9, ym, zr + 11]], { sw: 1.6 }); line([[rx1, ym, zr], [rx1 + 7, ym, zr + 4], [rx1 + 9, ym, zr + 11]], { sw: 1.6 }); }
  if (pearl) items.push({ circle: [(rx0 + rx1) / 2, ym, zr + 9], r: 6 });
  return { front, ym, rx0, rx1, zr };
}

// Trụ biểu
function pillar(cx) {
  box(cx - 9, cx + 9, -9, 9, 0, 150);
  box(cx - 13, cx + 13, -13, 13, 150, 178);
  face([[cx - 8, -13.01, 156], [cx + 8, -13.01, 156], [cx + 8, -13.01, 172], [cx - 8, -13.01, 172]], '#eceef1');
  roof(cx - 19, cx + 19, -19, 19, 178, 192, { lift: 5, tiles: 0, ridgeEnds: false });
  box(cx - 4, cx + 4, -4, 4, 192, 202);
  items.push({ circle: [cx, 0, 210], r: 5 });
  box(cx - 13, cx + 13, -13, 13, 0, 10);
}

// ——— Dựng cảnh (vẽ từ xa đến gần: phải → trái, sau → trước)
const anchors = {};
box(-270, 270, -48, 48, -8, 0, { top: '#f1f2f4' }); // nền
pillar(245);
box(200, 232, -8, 8, 0, 62); box(197, 235, -11, 11, 62, 68);
box(92, 200, -26, 26, 0, 104);
let a = arch(146, 46, 56, -26); anchors.map = [146, -26, 40];
roof(70, 222, -46, 46, 104, 142, { lift: 20, tiles: 9 });
box(-72, 72, -32, 32, 0, 150);
a = arch(0, 68, 74, -32, '#dfe3e9'); anchors.done = [0, -32, 50];
face([[-26, -32.01, 114], [26, -32.01, 114], [26, -32.01, 128], [-26, -32.01, 128]], '#eceef1');
for (const zz of [119, 123]) line([[-18, -32.02, zz], [18, -32.02, zz]], { stroke: '#b4bac3', sw: 0.9 });
roof(-100, 100, -56, 56, 150, 186, { lift: 24, tiles: 13 });
box(-42, 42, -20, 20, 172, 214);
items.push({ ring: [0, -20.5, 193], r: 12 }); anchors.scan = [0, -20, 193];
roof(-66, 66, -40, 40, 214, 250, { lift: 22, tiles: 9, pearl: true });
anchors.langs = [40, -50, 166];
box(-200, -92, -26, 26, 0, 104);
arch(-146, 46, 56, -26); anchors.qr = [-146, -26, 40];
roof(-222, -70, -46, 46, 104, 142, { lift: 20, tiles: 9 });
box(-232, -200, -8, 8, 0, 62); box(-235, -197, -11, 11, 62, 68);
pillar(-245);

// ——— Khớp vào khung 640 × 440
const W = 640, X0 = 40, X1 = 600, Y0 = 70, Y1 = 400;
let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9;
for (const it of items) for (const p of it.pts ?? [it.circle ?? it.ring]) { const [sx, sy] = proj(p); mnx = Math.min(mnx, sx); mxx = Math.max(mxx, sx); mny = Math.min(mny, sy); mxy = Math.max(mxy, sy); }
const s = Math.min((X1 - X0) / (mxx - mnx), (Y1 - Y0) / (mxy - mny));
const ox = (X0 + X1) / 2 - ((mnx + mxx) / 2) * s, oy = Y1 - mxy * s;
const T = (p) => { const [sx, sy] = proj(p); return [+(sx * s + ox).toFixed(1), +(sy * s + oy).toFixed(1)]; };
const STROKE = '#3d424c';
let svg = '';
for (const it of items) {
  if (it.circle) { const [x, y] = T(it.circle); svg += `<circle cx="${x}" cy="${y}" r="${(it.r * s).toFixed(1)}" fill="#e9ebef" stroke="${STROKE}" stroke-width="1"/>\n`; continue; }
  if (it.ring) { const [x, y] = T(it.ring); svg += `<ellipse cx="${x}" cy="${y}" rx="${(it.r * s * ct).toFixed(1)}" ry="${(it.r * s * cp).toFixed(1)}" fill="#e4e7ec" stroke="${STROKE}" stroke-width="1"/>\n`; continue; }
  const d = it.pts.map((p, i) => (i ? 'L' : 'M') + T(p).join(',')).join('') + (it.close ? 'Z' : '');
  svg += `<path d="${d}" fill="${it.fill}" stroke="${it.stroke ?? STROKE}" stroke-width="${it.sw ?? 1}" stroke-linejoin="round"/>\n`;
}
const A = Object.fromEntries(Object.entries(anchors).map(([k, p]) => [k, T(p)]));
writeFileSync(OUT, JSON.stringify({ svg, A, s }, null, 1));
console.log(JSON.stringify(A), 'scale', s.toFixed(3));
