import { readFileSync, writeFileSync } from 'node:fs';
const { svg, A } = JSON.parse(readFileSync(new URL('./out.json', import.meta.url), 'utf8'));
const [sx, sy] = A.scan, [lx, ly] = A.langs, [qx, qy] = A.qr, [mx, my] = A.map, [dx, dy] = A.done;
const indent = (t) => t.trim().split('\n').map((l) => '      ' + l).join('\n');
const out = `---
// Minh họa cổng tam quan (đình, đền) dạng nét kẻ, góc nhìn ba phần tư, tông xám, ở khối "Về chúng tôi" trang chủ.
// Hình khối được dựng 3D rồi chiếu song song (sinh bằng tools/gate-art, đổi góc nhìn ở đó). Chấm đỏ nhấp nháy: điểm đến đã số hóa.
// Lưới chấm, khung ngắm, vệt quét và nhãn dữ liệu tạo cảm giác "bản sao số" của di tích.
import { getLang } from '../i18n';
const lang = getLang(Astro.url);
const label = { vi: 'Minh họa cổng tam quan của một ngôi đình', en: 'Illustration of a Vietnamese temple gate' }[lang];
const tags = {
  vi: { scan: 'QUÉT 360°', langs: 'VI · EN', done: 'ĐÃ SỐ HÓA', qr: 'QR · NFC', map: 'BẢN ĐỒ SỐ' },
  en: { scan: '360° SCAN', langs: 'VI · EN', done: 'DIGITIZED', qr: 'QR · NFC', map: 'DIGITAL MAP' },
}[lang];
const w = (txt: string) => Math.round([...txt].reduce((n, c) => n + (c.charCodeAt(0) > 0x2e80 ? 11 : 6.7), 0) + 20);
---
<div class="gate-wrap">
  <svg class="gate" viewBox="0 0 640 440" role="img" aria-labelledby="gate-t" xmlns="http://www.w3.org/2000/svg">
    <title id="gate-t">{label}</title>
    <defs>
      <pattern id="gate-dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#dfe2e7"/></pattern>
      <linearGradient id="gate-scan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8202e" stop-opacity="0"/><stop offset="1" stop-color="#c8202e" stop-opacity=".12"/></linearGradient>
    </defs>
    <rect x="0" y="24" width="640" height="416" fill="url(#gate-dots)"/>
    <path d="M12,62 v-22 h22 M606,40 h22 v22 M628,406 v22 h-22 M34,428 h-22 v-22" fill="none" stroke="#9aa0aa" stroke-width="1.5"/>
    <g class="draw">
${indent(svg)}
    </g>
    <g class="ping"><circle cx="${dx}" cy="${dy}" r="16" fill="var(--maroon, #680a12)" opacity=".12" class="ring"/><circle cx="${dx}" cy="${dy}" r="5" fill="var(--maroon, #680a12)"/></g>
    <g class="tags" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="11" font-weight="500">
      <path d={\`M\${28 + w(tags.scan)},112 H${sx - 50} L${sx},${sy}\`} fill="none" stroke="#0f1115" stroke-width="1"/><circle cx="${sx}" cy="${sy}" r="3.5" fill="#0f1115"/>
      <rect x="28" y="100" width={w(tags.scan)} height="24" rx="4" fill="#0f1115"/><text x="38" y="116" fill="#fff">{tags.scan}</text>
      <path d={\`M\${612 - w(tags.langs)},150 H${lx + 46} L${lx},${ly}\`} fill="none" stroke="#0f1115" stroke-width="1"/><circle cx="${lx}" cy="${ly}" r="3.5" fill="#0f1115"/>
      <rect x={612 - w(tags.langs)} y="138" width={w(tags.langs)} height="24" rx="4" fill="#0f1115"/><text x={622 - w(tags.langs)} y="154" fill="#fff">{tags.langs}</text>
      <path d="M${qx},${qy} L${qx - 30},286 H150" fill="none" stroke="#0f1115" stroke-width="1"/><circle cx="${qx}" cy="${qy}" r="3.5" fill="#0f1115"/>
      <rect x={150 - w(tags.qr)} y="274" width={w(tags.qr)} height="24" rx="4" fill="#0f1115"/><text x={160 - w(tags.qr)} y="290" fill="#fff">{tags.qr}</text>
      <path d={\`M${mx},${my} L${mx + 34},236 H\${612 - w(tags.map)}\`} fill="none" stroke="#0f1115" stroke-width="1"/><circle cx="${mx}" cy="${my}" r="3.5" fill="#0f1115"/>
      <rect x={612 - w(tags.map)} y="224" width={w(tags.map)} height="24" rx="4" fill="#0f1115"/><text x={622 - w(tags.map)} y="240" fill="#fff">{tags.map}</text>
      <path d="M${dx + 5},${dy + 5} L${dx + 46},${dy + 46} H${dx + 58}" fill="none" stroke="var(--maroon, #680a12)" stroke-width="1"/>
      <rect x="${dx + 58}" y="${dy + 34}" width={w(tags.done) + 12} height="24" rx="4" fill="var(--maroon, #680a12)"/><circle cx="${dx + 70}" cy="${dy + 46}" r="3" fill="#ff5a66"/><text x="${dx + 80}" y="${dy + 50}" fill="#fff">{tags.done}</text>
    </g>
    <rect class="scan" x="12" y="40" width="616" height="44" fill="url(#gate-scan)"/>
  </svg>
</div>
<style>
  .gate-wrap { display: grid; place-items: center; width: 100%; height: 100%; }
  .gate { width: 100%; height: auto; max-height: calc(100svh - var(--header-h) - 5rem); }
  .ring { transform-origin: ${dx}px ${dy}px; transform-box: view-box; }
  .scan { opacity: 0; }
  @media (prefers-reduced-motion: no-preference) {
    .ring { animation: ping 2.4s ease-out infinite; }
    .scan { animation: scan 5s cubic-bezier(.45, 0, .55, 1) infinite; }
    @keyframes scan { 0% { transform: translateY(20px); opacity: 0; } 10% { opacity: 1; } 85% { opacity: 1; } 100% { transform: translateY(340px); opacity: 0; } }
    @keyframes ping { from { transform: scale(.5); opacity: .35; } to { transform: scale(1.8); opacity: 0; } }
  }
</style>
`;
writeFileSync(new URL('../../src/components/GateArt.astro', import.meta.url), out);
console.log('written', out.length);
