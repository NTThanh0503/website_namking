// Tạo ảnh chia sẻ mạng xã hội (1200 x 630) giống phần đầu trang chủ (src/components/Hero.astro):
//   nền trắng, sóng hạt đỏ đô, ảnh tàu Fansipan mờ dần bên phải, tiêu đề chữ mảnh Be Vietnam Pro,
//   dải dưới: khẩu hiệu | nút đỏ đô "namkinh.vn".
//   public/og-image.jpg (tiếng Việt) · public/og-image-en.jpg (trang /en)
// Chạy lại khi đổi tiêu đề trang chủ, khẩu hiệu, màu hoặc ảnh đầu trang:  node scripts/og-image.mjs
//
// Chữ được đổi thành đường vẽ từ chính file font của website (@fontsource), vì sharp trên Windows
// không nạp được font ngoài hệ thống và sẽ thay bằng Segoe UI / Times.
import { readFileSync } from 'node:fs';
import sharp from 'sharp';
import { create } from 'fontkitten';
import { NK_PATH, NK_VIEWBOX } from '../src/lib/brand.ts';

const W = 1200, H = 630;

// Màu lấy từ :root trong src/styles/global.css
const C = {
  maroon: '#660810', ink: '#2b1b1d', lead: '#3d2b2c', hair: 'rgba(43,27,29,.12)', white: '#ffffff',
};

/* ---------- Chữ → đường vẽ ---------- */
// fontsource chia font theo bảng chữ (latin, vietnamese, latin-ext): mỗi ký tự lấy từ file đầu tiên có nó
const fontDir = (fam) => `node_modules/@fontsource/${fam}/files`;
const loadFace = (fam, weight) =>
  ['latin', 'vietnamese', 'latin-ext']
    .map((sub) => { try { return create(readFileSync(`${fontDir(fam)}/${fam}-${sub}-${weight}-normal.woff`)); } catch { return null; } })
    .filter(Boolean);
const F = {
  light: loadFace('be-vietnam-pro', 300),
  regular: loadFace('be-vietnam-pro', 400),
  medium: loadFace('be-vietnam-pro', 500),
  semibold: loadFace('be-vietnam-pro', 600),
  brand: loadFace('montserrat', 800),
};

function shape(face, str, size, tracking = 0) {
  const glyphs = [];
  let x = 0;
  for (const ch of str) {
    const cp = ch.codePointAt(0);
    const font = face.find((f) => f.glyphForCodePoint(cp).id !== 0) ?? face[0];
    const g = font.glyphForCodePoint(cp);
    const s = size / font.unitsPerEm;
    glyphs.push({ x, s, d: g.path.toSVG() });
    x += g.advanceWidth * s + tracking * size;
  }
  return { glyphs, width: x - tracking * size };
}
const measure = (face, str, size, tracking) => shape(face, str, size, tracking).width;
function text(face, str, { x, y, size, fill, tracking = 0, anchor = 'start' }) {
  const { glyphs, width } = shape(face, str, size, tracking);
  const x0 = anchor === 'end' ? x - width : anchor === 'middle' ? x - width / 2 : x;
  return `<g fill="${fill}">${glyphs.filter((g) => g.d).map((g) =>
    `<path transform="translate(${(x0 + g.x).toFixed(2)} ${y}) scale(${g.s.toFixed(5)} ${(-g.s).toFixed(5)})" d="${g.d}"/>`).join('')}</g>`;
}

/* ---------- Sóng hạt (cùng công thức src/scripts/wave.ts, chụp ở một thời điểm) ---------- */
function wave(w, h, top, t = 2.4) {
  const Z_NEAR = 1, Z_FAR = 7, LEVELS = [0.45, 0.75, 1];
  const f = Math.max(w, h) * 0.55;
  const horizon = h * 0.44;
  const camH = ((h * 1.02 - horizon) / f) * Z_NEAR;
  const AMP = 0.42 * camH / ((h * 0.6) / f);
  const gap = 9, nRows = 56;
  const radius = (z) => Math.max(0.6, Math.min(3, 3 * (Z_NEAR / z)));
  const depthAlpha = (z) => 0.14 + 0.86 * (1 - (z - Z_NEAR) / (Z_FAR - Z_NEAR));
  // Mặt nạ CSS của .hs-wave: nhạt dần từ dưới lên và từ trái sang phải (nhân hai lớp)
  const lerp = (stops, v) => {
    if (v <= stops[0][0]) return stops[0][1];
    for (let i = 1; i < stops.length; i++) if (v <= stops[i][0]) {
      const [a, va] = stops[i - 1], [b, vb] = stops[i];
      return va + (vb - va) * (v - a) / (b - a);
    }
    return stops[stops.length - 1][1];
  };
  const fromBottom = [[0.3, 1], [0.46, 0.75], [0.66, 0.35]];
  const fromLeft = [[0.3, 1], [0.6, 0.85], [1, 0.55]];
  const out = [];
  for (let i = 0; i < nRows; i++) {
    const k = i / (nRows - 1);
    const z = Z_NEAR + (Z_FAR - Z_NEAR) * k * k * 0.35 + (Z_FAR - Z_NEAR) * k * 0.65;
    const step = (gap * z) / f;
    const half = (w / 2 / f) * z * 1.08;
    const n = Math.ceil((half * 2) / step) + 1;
    const shift = ((i * 0.618) % 1) * step;
    const r = radius(z), base = depthAlpha(z), s = f / z;
    for (let j = 0; j < n; j++) {
      const x = -half + shift + j * step;
      const hh = AMP * (0.62 * Math.sin(x * 0.42 + z * 1.05 - t * 1.25) + 0.26 * Math.sin(x * 1.1 - z * 0.6 + t * 0.85) + 0.18 * Math.sin((x - z) * 0.3 + t * 0.55));
      const sx = w * 0.5 + x * s, sy = horizon + (camH - hh) * s;
      if (sx < -4 || sx > w + 4 || sy < -4 || sy > h + 4) continue;
      const lv = hh < -AMP * 0.25 ? LEVELS[0] : hh < AMP * 0.25 ? LEVELS[1] : LEVELS[2];
      const a = base * lv * lerp(fromBottom, 1 - sy / h) * lerp(fromLeft, sx / w);
      if (a < 0.02) continue;
      const y = (sy + top).toFixed(1), xx = sx.toFixed(1), o = a.toFixed(2);
      out.push(r < 1.6
        ? `<rect x="${(sx - r).toFixed(1)}" y="${(sy + top - r).toFixed(1)}" width="${(2 * r).toFixed(1)}" height="${(2 * r).toFixed(1)}" fill-opacity="${o}"/>`
        : `<circle cx="${xx}" cy="${y}" r="${r.toFixed(1)}" fill-opacity="${o}"/>`);
    }
  }
  return `<g fill="#680a12">${out.join('')}</g>`;
}

/* ---------- Bố cục ---------- */
const HEADER = 84;      // thanh trên: logo
const BAR = 124;        // dải dưới: khẩu hiệu | nút
const PAD = 64;         // lề trái/phải
const stageH = H - HEADER - BAR;

// Ảnh đầu trang (bản máy tính, đã mờ sẵn mép trái): phủ 68% bề ngang bên phải, cao bằng phần giữa
const PHOTO_W = Math.round(W * 0.68);
const photo = await sharp('public/images/trang-chu/dau-trang.webp')
  .resize(PHOTO_W, stageH, { fit: 'cover', position: 'centre' }).jpeg({ quality: 90 }).toBuffer();
const photoURI = `data:image/jpeg;base64,${photo.toString('base64')}`;

const COPY = {
  vi: {
    title: ['Công nghệ cho di sản', 'và công nghiệp văn hóa.'],
    slogan: 'Số hóa chuẩn – Di sản sống',
    out: 'public/og-image.jpg',
  },
  en: {
    title: ['Technology for heritage', 'and cultural industries.'],
    slogan: 'Digitized to standard – Heritage alive',
    out: 'public/og-image-en.jpg',
  },
};

function card({ title, slogan }) {
  // Tiêu đề nét mảnh (300), khít chữ -0.04em như h1 trang chủ; cỡ chữ tự thu để dòng dài nhất không quá 700px
  const TR = -0.04;
  let size = 70;
  while (Math.max(...title.map((l) => measure(F.light, l, size, TR))) > 700) size -= 1;
  const titleTop = HEADER + 128;

  const btnLabel = 'namkinh.vn';
  const btnFs = 22, btnH = 58, icW = 58;
  const btnLabelW = measure(F.semibold, btnLabel, btnFs) + 30 + 44;
  const btnX = W - PAD - btnLabelW - icW, btnY = H - BAR / 2 - btnH / 2;
  const barSplit = btnX - 40;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <!-- Mặt nạ ảnh: trong suốt ở mép trái rồi rõ dần (như .hs-photo), tan vào sóng ở mép dưới -->
    <linearGradient id="pmx" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".12" stop-color="#fff" stop-opacity=".02"/>
      <stop offset=".25" stop-color="#fff" stop-opacity=".12"/><stop offset=".40" stop-color="#fff" stop-opacity=".52"/>
      <stop offset=".55" stop-color="#fff" stop-opacity=".93"/><stop offset=".64" stop-color="#fff"/>
    </linearGradient>
    <linearGradient id="pmy" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".34" stop-color="#fff"/>
    </linearGradient>
    <mask id="pmy-m" maskContentUnits="userSpaceOnUse"><rect x="${W - PHOTO_W}" y="${HEADER}" width="${PHOTO_W}" height="${stageH}" fill="url(#pmy)"/></mask>
    <mask id="pm" maskContentUnits="userSpaceOnUse"><rect x="${W - PHOTO_W}" y="${HEADER}" width="${PHOTO_W}" height="${stageH}" fill="url(#pmx)" mask="url(#pmy-m)"/></mask>
    <!-- Lớp trắng mờ sau tiêu đề (.hs::before), chỉ ở nửa trái -->
    <linearGradient id="veil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".34" stop-color="#fff" stop-opacity=".45"/><stop offset=".52" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="veilx" x1="0" y1="0" x2="1" y2="0">
      <stop offset=".5" stop-color="#fff"/><stop offset=".68" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <mask id="veil-m" maskContentUnits="userSpaceOnUse"><rect y="${HEADER}" width="${W}" height="${H - HEADER}" fill="url(#veilx)"/></mask>
  </defs>

  <rect width="${W}" height="${H}" fill="${C.white}"/>
  ${wave(W, H - HEADER, HEADER)}
  <rect y="${HEADER}" width="${W}" height="${H - HEADER}" fill="url(#veil)" mask="url(#veil-m)"/>
  <image x="${W - PHOTO_W}" y="${HEADER}" width="${PHOTO_W}" height="${stageH}" href="${photoURI}" mask="url(#pm)" preserveAspectRatio="none"/>

  <!-- Thanh trên: logo đỏ đô (biểu tượng nk + chữ Montserrat đậm) -->
  <rect width="${W}" height="${HEADER}" fill="${C.white}"/>
  <rect y="${HEADER - 1}" width="${W}" height="1" fill="${C.hair}"/>
  <svg x="${PAD}" y="${HEADER / 2 - 17}" width="44" height="35" viewBox="${NK_VIEWBOX}"><path d="${NK_PATH}" fill="${C.maroon}" fill-rule="evenodd"/></svg>
  ${text(F.brand, 'NAM KINH GROUP', { x: PAD + 44 + 13, y: HEADER / 2 + 8, size: 22, fill: C.maroon, tracking: 0.01 })}

  <!-- Nhãn "■ Nam Kinh Digital" + tiêu đề hai dòng -->
  <rect x="${PAD}" y="${titleTop - 64}" width="9" height="9" fill="${C.ink}"/>
  ${text(F.medium, 'Nam Kinh Digital', { x: PAD + 20, y: titleTop - 53, size: 20, fill: C.ink })}
  ${title.map((l, i) => text(F.light, l, { x: PAD - 3, y: titleTop + 22 + i * size * 1.08, size, fill: C.ink, tracking: TR })).join('\n  ')}

  <!-- Dải dưới: nền trắng trong mờ, đường kẻ mảnh; khẩu hiệu có vạch đỏ đô | nút tách đôi đỏ đô -->
  <rect y="${H - BAR}" width="${W}" height="${BAR}" fill="#fff" fill-opacity=".92"/>
  <rect y="${H - BAR}" width="${W}" height="1" fill="${C.hair}"/>
  <rect x="${barSplit}" y="${H - BAR}" width="1" height="${BAR}" fill="${C.hair}"/>
  <rect x="${PAD}" y="${H - BAR / 2 - 22}" width="3" height="44" fill="${C.maroon}"/>
  ${text(F.medium, slogan, { x: PAD + 24, y: H - BAR / 2 + 10, size: 28, fill: C.lead, tracking: -0.01 })}
  <rect x="${btnX}" y="${btnY}" width="${btnLabelW}" height="${btnH}" fill="${C.maroon}"/>
  ${text(F.semibold, btnLabel, { x: btnX + 30, y: btnY + btnH / 2 + 8, size: btnFs, fill: C.white })}
  <rect x="${btnX + btnLabelW + 2}" y="${btnY}" width="${icW}" height="${btnH}" fill="${C.maroon}"/>
  <g transform="translate(${btnX + btnLabelW + 2 + icW / 2} ${btnY + btnH / 2})" fill="none" stroke="${C.white}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-9 0H9M2 -7L9 0L2 7"/>
  </g>
</svg>`;
}

for (const copy of Object.values(COPY)) {
  const out = await sharp(Buffer.from(card(copy))).flatten({ background: '#ffffff' }).jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(copy.out);
  console.log(`Đã tạo ${copy.out} (${out.width}x${out.height}, ${Math.round(out.size / 1024)} KB)`);
}
