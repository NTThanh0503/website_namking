// Mô hình 3D minh họa ở phần đầu trang chủ: một ngôi đình làng Bắc Bộ dựng bằng nét khung (wireframe), không dùng ảnh.
// Hình khối được tạo bằng code: nền, bậc, hàng cột, xà, vách, mái chảy cong với bốn đầu đao và bờ nóc có mặt nguyệt.
// Vẽ trên <canvas> 2D: xoay chậm, kéo chuột/vuốt để xoay; lúc tải trang các nét "dựng" dần từ dưới lên theo vạch quét,
// sau đó vạch quét đi lại định kỳ. Tắt chuyển động khi người dùng chọn giảm chuyển động; dừng vẽ khi không nhìn thấy.

type V = [number, number, number];
// Mỗi nét là một đường gấp khúc (đủ dày điểm để cắt theo vạch quét). Loại nét:
// 0 = khung chính, 1 = chi tiết mờ, 2 = nét nhấn (diềm mái, đao, bờ nóc), 3 = mặt mái
const lines: { k: number; p: Float32Array }[] = [];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const poly = (list: V[], k: number) => { lines.push({ k, p: new Float32Array(list.flat()) }); };
const seg = (a: V, b: V, step: number, k: number) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const n = Math.max(1, Math.ceil(d / Math.max(step, 0.35)));
  const list: V[] = [];
  for (let i = 0; i <= n; i++) { const t = i / n; list.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]); }
  poly(list, k);
};
const curve = (fn: (t: number) => V, n: number, k: number) => { const list: V[] = []; for (let i = 0; i <= n; i++) list.push(fn(i / n)); poly(list, k); };

function build() {
  // Nền đình
  const PX = 7.6, PZ = 5.2, PY = -0.8;
  for (const y of [PY, 0]) {
    seg([-PX, y, -PZ], [PX, y, -PZ], 0.14, 0); seg([-PX, y, PZ], [PX, y, PZ], 0.14, 0);
    seg([-PX, y, -PZ], [-PX, y, PZ], 0.14, 0); seg([PX, y, -PZ], [PX, y, PZ], 0.14, 0);
  }
  for (const x of [-PX, PX]) for (const z of [-PZ, PZ]) seg([x, PY, z], [x, 0, z], 0.14, 0);
  for (let z = -4; z <= 4; z += 1) seg([-PX, 0, z], [PX, 0, z], 0.32, 1);
  for (let x = -7; x <= 7; x += 1) seg([x, 0, -PZ], [x, 0, PZ], 0.32, 1);
  // Bậc thềm phía trước
  for (let s = 1; s <= 3; s++) {
    const z0 = PZ + (s - 1) * 0.42, z1 = PZ + s * 0.42, y = -s * 0.27 + 0.27 - 0.27;
    seg([-2.6, y, z1], [2.6, y, z1], 0.14, 0);
    seg([-2.6, y, z0], [-2.6, y, z1], 0.14, 0); seg([2.6, y, z0], [2.6, y, z1], 0.14, 0);
  }

  // Hàng cột: hàng ngoài thấp, hàng trong (cột cái) cao
  const XS = [-5.6, -3.4, -1.15, 1.15, 3.4, 5.6], ZS = [-3.4, -1.2, 1.2, 3.4];
  const colH = (z: number) => (Math.abs(z) > 2 ? 3.9 : 5.4);
  for (const x of XS) for (const z of ZS) {
    const h = colH(z);
    for (let a = 0; a < 6; a++) { const r = 0.17, an = (a / 6) * Math.PI * 2; seg([x + Math.cos(an) * r, 0.18, z + Math.sin(an) * r], [x + Math.cos(an) * r, h, z + Math.sin(an) * r], 0.16, 0); }
    // chân tảng
    const q = 0.3;
    seg([x - q, 0.18, z - q], [x + q, 0.18, z - q], 0.1, 1); seg([x - q, 0.18, z + q], [x + q, 0.18, z + q], 0.1, 1);
    seg([x - q, 0.18, z - q], [x - q, 0.18, z + q], 0.1, 1); seg([x + q, 0.18, z - q], [x + q, 0.18, z + q], 0.1, 1);
  }
  // Xà dọc, xà ngang, bẩy đỡ mái, trụ đỡ nóc
  for (const z of ZS) seg([XS[0], colH(z), z], [XS[5], colH(z), z], 0.14, 0);
  for (const x of XS) {
    seg([x, 3.9, -3.4], [x, 3.9, -1.2], 0.14, 0); seg([x, 5.4, -1.2], [x, 5.4, 1.2], 0.14, 0); seg([x, 3.9, 1.2], [x, 3.9, 3.4], 0.14, 0);
    seg([x, 3.5, 3.4], [x, 4.15, 5.3], 0.12, 0); seg([x, 3.5, -3.4], [x, 4.15, -5.3], 0.12, 0);
    seg([x, 5.4, 0], [x, 7.8, 0], 0.16, 1);
  }
  // Vách sau, vách hồi, cửa bức bàn phía trước
  for (let x = -5.4; x <= 5.4; x += 0.36) seg([x, 0.2, -3.4], [x, 3.6, -3.4], 0.24, 1);
  for (const x of [-5.6, 5.6]) for (let z = -3.0; z <= 3.0; z += 0.5) seg([x, 0.2, z], [x, 3.6, z], 0.26, 1);
  for (let i = 0; i < 5; i++) {
    const a = XS[i] + 0.2, b = XS[i + 1] - 0.2, m = (a + b) / 2, z = 3.4;
    seg([a, 0.2, z], [a, 3.1, z], 0.12, 0); seg([b, 0.2, z], [b, 3.1, z], 0.12, 0); seg([a, 3.1, z], [b, 3.1, z], 0.12, 0);
    seg([m, 0.2, z], [m, 3.1, z], 0.14, 1); seg([a, 2.4, z], [b, 2.4, z], 0.14, 1); seg([a, 0.9, z], [b, 0.9, z], 0.14, 1);
  }

  // Mái: mái chảy bốn mặt, lõm giữa, góc cong vút lên (đao)
  const RY = 8.0, L0 = 4.4, X1 = 8.4, Z1 = 6.0;
  const eaveY = (v: number) => 4.4 + 0.7 * Math.pow(Math.abs(v), 4);
  const sag = (u: number) => 0.42 * Math.sin(Math.PI * u);
  const front = (u: number, v: number, s: number): V => [v * lerp(L0, X1, u), lerp(RY, eaveY(v), u) - sag(u), s * u * Z1];
  const side = (u: number, w: number, s: number): V => [s * lerp(L0, X1, u), lerp(RY, eaveY(w), u) - sag(u), w * u * Z1];
  for (const s of [-1, 1]) {
    for (let i = 0; i <= 22; i++) { const v = -1 + (2 * i) / 22; curve((u) => front(u, v, s), Math.abs(v) === 1 ? 70 : 40, Math.abs(v) === 1 ? 2 : 3); }
    for (let i = 1; i < 8; i++) { const w = -1 + (2 * i) / 8; curve((u) => side(u, w, s), 34, 3); }
    for (const u of [0.2, 0.4, 0.6, 0.8]) { curve((v) => front(u, -1 + 2 * v, s), 110, 3); curve((w) => side(u, -1 + 2 * w, s), 60, 3); }
    // diềm mái: hai đường song song
    curve((v) => front(1, -1 + 2 * v, s), 170, 2); curve((w) => side(1, -1 + 2 * w, s), 120, 2);
    curve((v) => { const p = front(1, -1 + 2 * v, s); return [p[0], p[1] - 0.28, p[2]]; }, 130, 0);
    curve((w) => { const p = side(1, -1 + 2 * w, s); return [p[0], p[1] - 0.28, p[2]]; }, 90, 0);
  }
  // Đầu đao: vút lên và cuộn ở bốn góc
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const c = front(1, sx, sz), hx = sx * Math.SQRT1_2, hz = sz * Math.SQRT1_2, L = 1.0, UP = 1.05;
    curve((t) => [c[0] + hx * L * t, c[1] + UP * t * t, c[2] + hz * L * t], 24, 2);
    const e: V = [c[0] + hx * L, c[1] + UP, c[2] + hz * L], r0 = 0.24;
    // cuộn: bắt đầu ở mũi đao, đi lên rồi quặt vào trong, bán kính nhỏ dần
    curve((t) => { const a = Math.PI * 1.5 * t, r = r0 * (1 - 0.4 * t); return [e[0] - hx * r0 + hx * r * Math.cos(a), e[1] + r * Math.sin(a), e[2] - hz * r0 + hz * r * Math.cos(a)]; }, 20, 2);
  }
  // Bờ nóc: hai đường, hai đầu kìm cong, mặt nguyệt ở giữa
  seg([-L0, RY, 0], [L0, RY, 0], 0.07, 2); seg([-L0, RY + 0.3, 0], [L0, RY + 0.3, 0], 0.09, 2);
  for (const s of [-1, 1]) {
    curve((t) => [s * (L0 + 0.7 * t), RY + 0.15 + 1.0 * t * t, 0], 18, 2);
    curve((t) => { const a = Math.PI * 1.7 * t; return [s * (L0 + 0.7 - 0.3 + 0.3 * Math.cos(a)), RY + 1.15 + 0.3 * Math.sin(a), 0]; }, 20, 2);
  }
  curve((t) => { const a = Math.PI * 2 * t; return [0.4 * Math.cos(a), RY + 1.05 + 0.4 * Math.sin(a), 0]; }, 40, 2);
  for (const s of [-1, 1]) curve((t) => [s * (0.45 + 1.2 * t), RY + 0.5 + 0.35 * Math.sin(Math.PI * t), 0], 24, 2);

  // Mặt đất: một vòng đo liền nét
  curve((t) => [Math.cos(t * Math.PI * 2) * 11, PY, Math.sin(t * Math.PI * 2) * 11], 120, 1);
}

export function mountModel(canvas: HTMLCanvasElement, still: boolean) {
  if (!lines.length) build();
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const hero = canvas.closest<HTMLElement>('[data-hero]')!;
  const copy = hero.querySelector<HTMLElement>('.hs-copy');

  let W = 0, H = 0, dpr = 1, cx = 0, cy = 0, f = 10;
  const layout = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const hr = hero.getBoundingClientRect(), cr = copy?.getBoundingClientRect();
    if (W >= 1080 && cr) {
      const left = cr.right - hr.left + 24;
      cx = (left + W) / 2; cy = H * 0.47;
      f = Math.min((W - left) / 28, H * 0.6 / 12);
    } else {
      const top = cr ? cr.bottom - hr.top + 8 : H * 0.5;
      const avail = Math.max(H - top - 16, 200);
      cx = W / 2; cy = top + avail * 0.42;
      f = Math.min(W * 0.9 / 27, avail / 14);
    }
  };

  // Góc nhìn ban đầu: chéo 45° từ trên xuống; sau khi thả tay, góc cao thấp tự trở về như ban đầu
  const PITCH0 = 0.42;
  let yaw = -0.785, pitch = PITCH0, drag = false, lastX = 0, lastY = 0, idle = 0;
  const D = 44;
  const t0 = performance.now();
  const BUILD = 3600, PASS = 9000, PASS_LEN = 2800;

  const draw = (now: number) => {
    const t = now - t0;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    // vạch quét: lúc đầu dựng mô hình, sau đó đi lại định kỳ
    const building = !still && t < BUILD;
    const pb = building ? 1 - Math.pow(1 - t / BUILD, 3) : 1;
    let scanY = -99;
    if (building) scanY = -1 + pb * 11.5;
    else if (!still) { const pt = (t - BUILD) % PASS; if (pt < PASS_LEN) scanY = -1 + (pt / PASS_LEN) * 11.5; }
    const proj = (x: number, y: number, z: number) => {
      const x1 = x * cyw - z * syw, z1 = x * syw + z * cyw, yy = y - 4.2;
      const y2 = yy * cp - z1 * sp, z2 = yy * sp + z1 * cp;
      const k = D / (D - z2);
      return [cx + x1 * f * k, cy - y2 * f * k, z2, k];
    };
    // Vẽ nét theo từng loại; khi đang dựng chỉ vẽ phần nằm dưới vạch quét, phần gần vạch quét tô đỏ nhạt
    const style: Record<number, [string, number, number]> = { 0: ['255,236,238', 0.62, 1], 1: ['255,226,228', 0.2, 0.8], 2: ['255,255,255', 0.95, 1.4], 3: ['255,226,228', 0.3, 0.8] };
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const hot: number[] = [];
    // độ sâu trung bình của từng nét (để làm mờ nét phía sau)
    const zs = lines.map((ln) => { const p = ln.p, n = p.length / 3, m = (n >> 1) * 3; const x = p[m], y = p[m + 1] - 4.2, z = p[m + 2]; return y * sp + (x * syw + z * cyw) * cp; });
    const FADE = [0.28, 0.6, 1];
    for (const kind of [1, 3, 0, 2]) {
      const [col, a, lw] = style[kind];
      ctx.strokeStyle = `rgb(${col})`; ctx.lineWidth = lw;
      for (let band = 0; band < 3; band++) {
        ctx.globalAlpha = a * FADE[band];
        ctx.beginPath();
        lines.forEach((ln, li) => {
          if (ln.k !== kind) return;
          const zb = zs[li] < -3 ? 0 : zs[li] < 3 ? 1 : 2;
          if (zb !== band) return;
          const p = ln.p, n = p.length / 3;
          let pen = false, px = 0, py = 0, pyw = 0;
          for (let i = 0; i < n; i++) {
            const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2];
            const [sx, sy] = proj(x, y, z);
            const shown = !building || y <= scanY;
            if (shown && pen) { ctx.lineTo(sx, sy); if (Math.abs(y - scanY) < 0.4 || Math.abs(pyw - scanY) < 0.4) hot.push(px, py, sx, sy); }
            else if (shown) ctx.moveTo(sx, sy);
            pen = shown; px = sx; py = sy; pyw = y;
          }
        });
        ctx.stroke();
      }
    }
    if (hot.length) {
      ctx.globalAlpha = 0.95; ctx.strokeStyle = 'rgb(255,170,178)'; ctx.lineWidth = 1.6; ctx.beginPath();
      for (let i = 0; i < hot.length; i += 4) { ctx.moveTo(hot[i], hot[i + 1]); ctx.lineTo(hot[i + 2], hot[i + 3]); }
      ctx.stroke();
    }
    // mặt phẳng quét
    if (scanY > -2) {
      ctx.globalAlpha = 0.45; ctx.strokeStyle = 'rgb(255,170,178)'; ctx.lineWidth = 1; ctx.beginPath();
      for (let i = 0; i <= 64; i++) { const an = (i / 64) * Math.PI * 2; const [px, py] = proj(Math.cos(an) * 9.5, scanY, Math.sin(an) * 9.5); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };

  let raf = 0, visible = true, last = performance.now();
  const loop = (now: number) => {
    raf = 0;
    if (!canvas.isConnected) return;
    const dt = Math.min(now - last, 50); last = now;
    if (!drag) { idle += dt; yaw += dt * 0.00012 * Math.min(1, idle / 1200); pitch += (PITCH0 - pitch) * Math.min(1, dt / 600); }
    draw(now);
    if (visible && !document.hidden) raf = requestAnimationFrame(loop);
  };
  const start = () => { if (!raf && !still) { last = performance.now(); raf = requestAnimationFrame(loop); } };

  layout();
  if (still) draw(t0 + BUILD + PASS);
  else start();

  new ResizeObserver(() => { layout(); if (still) draw(t0 + BUILD + PASS); }).observe(canvas);
  if (still) return;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });

  // Kéo để xoay (chuột hoặc vuốt ngang); cuộn dọc trên điện thoại vẫn bình thường nhờ touch-action: pan-y
  canvas.addEventListener('pointerdown', (e) => { drag = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); canvas.classList.add('is-drag'); });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    yaw += (e.clientX - lastX) * 0.007;
    pitch = Math.min(0.6, Math.max(0.04, pitch + (e.clientY - lastY) * 0.004));
    lastX = e.clientX; lastY = e.clientY;
  });
  const end = () => { drag = false; idle = 0; canvas.classList.remove('is-drag'); };
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
}
