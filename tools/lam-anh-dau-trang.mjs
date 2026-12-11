// Sinh ảnh cho máy tính đã gộp sẵn hiệu ứng "mờ ở bên trái rồi rõ dần sang phải",
// để trình duyệt không phải tính lại bằng CSS khi cuộn:
//   - public/images/trang-chu/dau-trang.webp: ảnh đầu trang chủ (homeHero), thêm tông ấm
//   - public/images/trang-chu/cong-nghe.webp: ảnh phần Công nghệ và con người (homeTech)
// Chạy lại khi đổi ảnh homeHero hoặc homeTech trong src/data/photos.ts:  node tools/lam-anh-dau-trang.mjs
import sharp from 'sharp';

const JOBS = [
  { src: 'public/images/trang-chu/tau-fansipan.webp', out: 'public/images/trang-chu/dau-trang.webp', tone: true },
  { src: 'public/images/du-an/dai-xuyen-san-dinh-co-che.webp', out: 'public/images/trang-chu/cong-nghe.webp', tone: false },
];
const BLUR = 8;                        // độ mờ phần bên trái (px của ảnh gốc)
const SHARP_FROM = 0.22, SHARP_TO = 0.72; // mờ hoàn toàn tới 22% bề ngang, rõ hẳn từ 72%

// Tương đương filter: saturate(1.08) sepia(.1) của CSS
const s = 1.08, a = 0.1;
const sat = [[0.213 + 0.787 * s, 0.715 - 0.715 * s, 0.072 - 0.072 * s], [0.213 - 0.213 * s, 0.715 + 0.285 * s, 0.072 - 0.072 * s], [0.213 - 0.213 * s, 0.715 - 0.715 * s, 0.072 + 0.928 * s]];
const sep = [[0.393 + 0.607 * (1 - a), 0.769 - 0.769 * (1 - a), 0.189 - 0.189 * (1 - a)], [0.349 - 0.349 * (1 - a), 0.686 + 0.314 * (1 - a), 0.168 - 0.168 * (1 - a)], [0.272 - 0.272 * (1 - a), 0.534 - 0.534 * (1 - a), 0.131 + 0.869 * (1 - a)]];
const toneMatrix = sep.map((row) => [0, 1, 2].map((j) => row.reduce((sum, v, k) => sum + v * sat[k][j], 0)));

for (const { src, out: OUT, tone } of JOBS) {
  let img = sharp(src).removeAlpha();
  if (tone) img = img.recomb(toneMatrix);
  const base = await img.png().toBuffer();
  const { data, info } = await sharp(base).blur(BLUR).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  for (let x = 0; x < w; x++) {
    const alpha = Math.round(255 * (1 - Math.min(1, Math.max(0, (x / w - SHARP_FROM) / (SHARP_TO - SHARP_FROM)))));
    for (let y = 0; y < h; y++) data[(y * w + x) * 4 + 3] = alpha;
  }
  const out = await sharp(base).composite([{ input: data, raw: { width: w, height: h, channels: 4 } }]).webp({ quality: 76 }).toFile(OUT);
  console.log(OUT, `${out.width}x${out.height}`, `${Math.round(out.size / 1024)} KB`);
}
