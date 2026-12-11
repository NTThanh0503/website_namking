// Lớp hạt gợn sóng ở đầu trang chủ: lưới điểm trên mặt phẳng nằm ngang, nhìn phối cảnh từ trên xuống,
// độ cao mỗi điểm là tổng vài sóng sin chạy theo thời gian. Hạt gần to và đậm, hạt xa nhỏ và nhạt.
// Dùng chung cho wave.worker.ts (vẽ nền, không chiếm luồng chính) và cho trình duyệt cũ vẽ thẳng trên trang.
//
// Vẽ bằng WebGL: cả ~10.000 hạt là một lệnh vẽ, vị trí tính trên card đồ họa nên gần như không tốn gì.
// (Bản canvas 2D cũ vẽ từng hạt một làm card đồ họa bận gần 100%, kéo theo cuộn trang bị khựng.)
// Máy không có WebGL thì dùng lại cách vẽ canvas 2D, hình dáng giống hệt.

type Surface = HTMLCanvasElement | OffscreenCanvas;
type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
export type Wave = { resize: (w: number, h: number, dpr: number) => void; run: (on: boolean) => void; redraw: () => void };

const RGB = [104, 10, 18]; // --maroon #680a12
const Z_NEAR = 1, Z_FAR = 7;
// Hạt ở đỉnh sóng đậm hơn, ở chân sóng nhạt hơn: 3 mức
const LEVELS = [0.45, 0.75, 1];

// Thông số dựng cảnh theo kích thước khung (dùng chung cho hai cách vẽ)
type Rows = { z: number; xs: Float32Array }[];
function layout(W: number, H: number) {
  const wide = W >= 900;
  const f = Math.max(W, H) * 0.55;
  const horizon = H * (wide ? 0.44 : 0.36);         // chân trời nằm dưới tiêu đề
  const camH = ((H * 1.02 - horizon) / f) * Z_NEAR; // hàng gần nhất chạm mép dưới
  // Độ cao sóng tỉ lệ theo độ cao máy quay, để dáng sóng giữ như khi chân trời ở 42%
  const AMP = 0.42 * camH / ((H * 0.6) / f);
  const gap = wide ? 9 : 8;                         // khoảng cách hạt trên màn hình (px)
  const nRows = wide ? 56 : 42;
  const rows: Rows = [];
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
  return { f, horizon, camH, AMP, rows };
}
const radius = (z: number) => Math.max(0.6, Math.min(3, 3 * (Z_NEAR / z)));
const depthAlpha = (z: number) => 0.14 + 0.86 * (1 - (z - Z_NEAR) / (Z_FAR - Z_NEAR)); // gần đậm, xa nhạt

// Vẽ tối đa 60 khung/giây nếu dùng WebGL (rẻ), 30 khung/giây với canvas 2D
function loop(draw: (t: number) => void, minGap: number) {
  let raf = 0, last = 0;
  const tick = (ms: number) => {
    if (ms - last >= minGap) { last = ms; draw(ms / 1000); }
    raf = requestAnimationFrame(tick);
  };
  return (on: boolean) => {
    if (on && !raf) raf = requestAnimationFrame(tick);
    else if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
}

export function createWave(canvas: Surface): Wave | null {
  return createWaveGL(canvas) ?? createWave2D(canvas);
}

/* ---------- WebGL ---------- */
// Mỗi hạt: (x, z, bán kính, độ đậm theo chiều sâu). Vị trí trên màn hình, độ cao sóng, mức đậm tính trong shader,
// đúng công thức của bản 2D. Hạt nhỏ (bán kính < 1.6) vẽ ô vuông như bản 2D, hạt lớn vẽ chấm tròn; mép khử răng cưa.
const VS = `
attribute vec4 a;
uniform float t, f, horizon, camH, amp, W, H, dpr;
varying float vR, vA, vSq, vS;
void main() {
  float x = a.x, z = a.y, s = f / z;
  float h = amp * (0.62 * sin(x * 0.42 + z * 1.05 - t * 1.25) + 0.26 * sin(x * 1.1 - z * 0.6 + t * 0.85) + 0.18 * sin((x - z) * 0.3 + t * 0.55));
  float sx = W * 0.5 + x * s;
  float sy = horizon + (camH - h) * s;
  float lv = h < -amp * 0.25 ? ${LEVELS[0].toFixed(2)} : (h < amp * 0.25 ? ${LEVELS[1].toFixed(2)} : ${LEVELS[2].toFixed(2)});
  vA = a.w * lv;
  vR = a.z * dpr;                                    // bán kính theo điểm ảnh thật
  vSq = a.z < 1.6 ? 1.0 : 0.0;
  vS = ceil(vR * 2.0) + 2.0;                         // chừa viền 1px để khử răng cưa
  gl_Position = vec4(sx / W * 2.0 - 1.0, 1.0 - sy / H * 2.0, 0.0, 1.0);
  gl_PointSize = vS;
}`;
const FS = `
precision mediump float;
uniform vec3 rgb;
varying float vR, vA, vSq, vS;
void main() {
  vec2 p = (gl_PointCoord - 0.5) * vS;               // lệch của điểm ảnh so với tâm hạt (đúng tới phần lẻ điểm ảnh)
  float cov;
  if (vSq > 0.5) { vec2 o = clamp(vR + 0.5 - abs(p), 0.0, 1.0); cov = min(o.x, 1.0) * min(o.y, 1.0); } // ô vuông, phủ theo diện tích
  else cov = clamp(vR + 0.5 - length(p), 0.0, 1.0);                                                     // chấm tròn
  float al = vA * cov;
  if (al <= 0.0) discard;
  gl_FragColor = vec4(rgb * al, al);                 // màu nhân sẵn độ trong (premultiplied)
}`;

function createWaveGL(canvas: Surface): Wave | null {
  const opts = { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: 'low-power' } as WebGLContextAttributes;
  let gl: WebGLRenderingContext | null = null;
  try { gl = canvas.getContext('webgl', opts) as WebGLRenderingContext | null; } catch { gl = null; }
  if (!gl) return null;

  let W = 0, H = 0, dpr = 1, count = 0, lost = false;
  let prog: WebGLProgram, buf: WebGLBuffer, U: Record<string, WebGLUniformLocation | null> = {};
  let rowsData: Float32Array | null = null;
  let sceneU: number[] = [];

  const setup = () => {
    const g = gl!;
    const sh = (type: number, src: string) => { const s = g.createShader(type)!; g.shaderSource(s, src); g.compileShader(s); return s; };
    prog = g.createProgram()!;
    g.attachShader(prog, sh(g.VERTEX_SHADER, VS));
    g.attachShader(prog, sh(g.FRAGMENT_SHADER, FS));
    g.linkProgram(prog);
    if (!g.getProgramParameter(prog, g.LINK_STATUS)) return false;
    g.useProgram(prog);
    for (const n of ['t', 'f', 'horizon', 'camH', 'amp', 'W', 'H', 'dpr', 'rgb']) U[n] = g.getUniformLocation(prog, n);
    buf = g.createBuffer()!;
    g.bindBuffer(g.ARRAY_BUFFER, buf);
    const loc = g.getAttribLocation(prog, 'a');
    g.enableVertexAttribArray(loc);
    g.vertexAttribPointer(loc, 4, g.FLOAT, false, 0, 0);
    g.uniform3f(U.rgb, RGB[0] / 255, RGB[1] / 255, RGB[2] / 255);
    g.enable(g.BLEND);
    g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);        // chồng màu kiểu "source-over" như canvas 2D
    g.clearColor(0, 0, 0, 0);
    if (rowsData) g.bufferData(g.ARRAY_BUFFER, rowsData, g.STATIC_DRAW);
    return true;
  };
  if (!setup()) return null;

  const resize = (w: number, h: number, d: number) => {
    W = w; H = h; dpr = d;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const { f, horizon, camH, AMP, rows } = layout(W, H);
    sceneU = [f, horizon, camH, AMP];
    // Xếp hạt từ hàng xa tới hàng gần để hạt gần đè lên hạt xa
    count = rows.reduce((a, r) => a + r.xs.length, 0);
    rowsData = new Float32Array(count * 4);
    let o = 0;
    for (let i = rows.length - 1; i >= 0; i--) {
      const { z, xs } = rows[i];
      const rad = radius(z), base = depthAlpha(z);
      for (let j = 0; j < xs.length; j++) { rowsData[o++] = xs[j]; rowsData[o++] = z; rowsData[o++] = rad; rowsData[o++] = base; }
    }
    if (lost) return;
    const g = gl!;
    g.viewport(0, 0, canvas.width, canvas.height);
    g.bufferData(g.ARRAY_BUFFER, rowsData, g.STATIC_DRAW);
    g.uniform1f(U.f, sceneU[0]); g.uniform1f(U.horizon, sceneU[1]); g.uniform1f(U.camH, sceneU[2]); g.uniform1f(U.amp, sceneU[3]);
    g.uniform1f(U.W, W); g.uniform1f(U.H, H); g.uniform1f(U.dpr, dpr);
  };

  const draw = (t: number) => {
    if (lost || !count) return;
    const g = gl!;
    g.clear(g.COLOR_BUFFER_BIT);
    g.uniform1f(U.t, t);
    g.drawArrays(g.POINTS, 0, count);
  };

  // Card đồ họa có thể bị hệ thống thu hồi (ngủ máy, đổi card): dừng vẽ rồi dựng lại khi được trả
  const target = canvas as unknown as EventTarget;
  target.addEventListener?.('webglcontextlost', (e) => { e.preventDefault(); lost = true; });
  target.addEventListener?.('webglcontextrestored', () => {
    lost = false; U = {};
    if (setup() && W) { resize(W, H, dpr); draw(performance.now() / 1000); }
  });

  return { resize, run: loop(draw, 15), redraw: () => draw(performance.now() / 1000) }; // tối đa ~60 khung/giây, kể cả màn hình 120–144Hz
}

/* ---------- Canvas 2D (máy không có WebGL) ---------- */
function createWave2D(canvas: Surface): Wave | null {
  const ctx = canvas.getContext('2d') as Ctx | null;
  if (!ctx) return null;
  let W = 0, H = 0, sc = layout(1, 1);

  const resize = (w: number, h: number, dpr: number) => {
    W = w; H = h;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sc = layout(W, H);
  };

  // Độ cao mặt sóng: một con sóng lớn cuộn từ xa vào gần + hai sóng nhỏ chéo nhau
  const height = (x: number, z: number, t: number) =>
    sc.AMP * (0.62 * Math.sin(x * 0.42 + z * 1.05 - t * 1.25) +
              0.26 * Math.sin(x * 1.1 - z * 0.6 + t * 0.85) +
              0.18 * Math.sin((x - z) * 0.3 + t * 0.55));

  const draw = (t: number) => {
    const { f, horizon, camH, AMP, rows } = sc;
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2;
    for (let i = rows.length - 1; i >= 0; i--) {
      const { z, xs } = rows[i];
      const s = f / z;
      const rad = radius(z);
      const base = depthAlpha(z);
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

  return { resize, run: loop(draw, 31), redraw: () => draw(performance.now() / 1000) };
}
