// Lớp hạt gợn sóng ở đầu trang chủ: lưới điểm trên mặt phẳng nằm ngang, nhìn phối cảnh từ trên xuống,
// độ cao mỗi điểm là tổng vài sóng sin chạy theo thời gian. Hạt gần to và đậm, hạt xa nhỏ và nhạt.
// Dùng chung cho wave.worker.ts (vẽ nền, không chiếm luồng chính) và cho trình duyệt cũ vẽ thẳng trên trang.

type Surface = HTMLCanvasElement | OffscreenCanvas;
type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

const RGB = [104, 10, 18]; // --maroon #680a12
const Z_NEAR = 1, Z_FAR = 7;
// Hạt ở đỉnh sóng đậm hơn, ở chân sóng nhạt hơn: chia mỗi hàng làm 3 mức để vẽ theo lô
const LEVELS = [0.45, 0.75, 1];

export function createWave(canvas: Surface) {
  const ctx = canvas.getContext('2d') as Ctx | null;
  if (!ctx) return null;
  let W = 0, H = 0, f = 1, horizon = 0, camH = 1, AMP = 0.42;
  let rows: { z: number; xs: Float32Array }[] = [];

  const resize = (w: number, h: number, dpr: number) => {
    W = w; H = h;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const wide = W >= 900;
    f = Math.max(W, H) * 0.55;
    horizon = H * (wide ? 0.44 : 0.36);         // chân trời nằm dưới tiêu đề
    camH = ((H * 1.02 - horizon) / f) * Z_NEAR; // hàng gần nhất chạm mép dưới
    // Độ cao sóng tỉ lệ theo độ cao máy quay, để dáng sóng giữ như khi chân trời ở 42%
    AMP = 0.42 * camH / ((H * 0.6) / f);
    const gap = wide ? 9 : 8;                   // khoảng cách hạt trên màn hình (px)
    const nRows = wide ? 56 : 42;
    rows = [];
    for (let i = 0; i < nRows; i++) {
      const k = i / (nRows - 1);
      const z = Z_NEAR + (Z_FAR - Z_NEAR) * k * k * 0.35 + (Z_FAR - Z_NEAR) * k * 0.65;
      const step = (gap * z) / f;
      const half = (W / 2 / f) * z * 1.08;
      const n = Math.ceil((half * 2) / step) + 1;
      const xs = new Float32Array(n);
      const shift = ((i * 0.618) % 1) * step; // so le từng hàng để hạt không xếp thành cột dọc
      for (let j = 0; j < n; j++) xs[j] = -half + shift + j * step;
      rows.push({ z, xs });
    }
  };

  // Độ cao mặt sóng: một con sóng lớn cuộn từ xa vào gần + hai sóng nhỏ chéo nhau
  const height = (x: number, z: number, t: number) =>
    AMP * (0.62 * Math.sin(x * 0.42 + z * 1.05 - t * 1.25) +
           0.26 * Math.sin(x * 1.1 - z * 0.6 + t * 0.85) +
           0.18 * Math.sin((x - z) * 0.3 + t * 0.55));

  const draw = (t: number) => {
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2;
    for (let i = rows.length - 1; i >= 0; i--) {
      const { z, xs } = rows[i];
      const s = f / z;
      const depth = 1 - (z - Z_NEAR) / (Z_FAR - Z_NEAR); // 1 gần, 0 xa
      const rad = Math.max(0.6, Math.min(3, 3 * (Z_NEAR / z)));
      const base = 0.14 + 0.86 * depth;
      const paths = LEVELS.map(() => new Path2D());
      for (let j = 0; j < xs.length; j++) {
        const x = xs[j];
        const sx = cx + x * s;
        if (sx < -4 || sx > W + 4) continue;
        const h = height(x, z, t);
        const sy = horizon + (camH - h) * s;
        const l = h < -AMP * 0.25 ? 0 : h < AMP * 0.25 ? 1 : 2;
        // Chấm nhỏ (hàng xa) vẽ ô vuông: trông như chấm tròn nhưng vẽ nhanh hơn nhiều
        if (rad < 1.6) paths[l].rect(sx - rad, sy - rad, rad * 2, rad * 2);
        else { paths[l].moveTo(sx + rad, sy); paths[l].arc(sx, sy, rad, 0, Math.PI * 2); }
      }
      for (let l = 0; l < LEVELS.length; l++) {
        ctx.fillStyle = `rgba(${RGB[0]},${RGB[1]},${RGB[2]},${(base * LEVELS[l]).toFixed(3)})`;
        ctx.fill(paths[l]);
      }
    }
  };

  // Sóng chuyển động chậm: vẽ 30 khung hình/giây là đủ mượt và chỉ tốn một nửa công vẽ
  let raf = 0, last = 0;
  const loop = (ms: number) => {
    if (ms - last >= 31) { last = ms; draw(ms / 1000); }
    raf = requestAnimationFrame(loop);
  };
  const run = (on: boolean) => {
    if (on && !raf) raf = requestAnimationFrame(loop);
    else if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  return { resize, run, redraw: () => draw(performance.now() / 1000) };
}
