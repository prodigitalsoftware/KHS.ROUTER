import sharp from "sharp";
import { mkdirSync } from "fs";

/**
 * Rasterizes the KHS.ROUTER AI favicon design for PWA / iOS use.
 * Uses a full-bleed square (rx=0) so OS maskers can round it themselves.
 */
const iconSvg = (size) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="${size}" height="${size}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#E56A4A"/>
      <stop offset="0.5" stop-color="#cc5236"/>
      <stop offset="1" stop-color="#a64027"/>
    </linearGradient>
  </defs>
  <rect width="32" height="32" fill="url(#g)"/>
  <circle cx="16" cy="16" r="3.2" fill="#fff"/>
  <circle cx="16" cy="7.5" r="2.1" fill="#fff"/>
  <circle cx="16" cy="24.5" r="2.1" fill="#fff"/>
  <circle cx="7.5" cy="16" r="2.1" fill="#fff"/>
  <circle cx="24.5" cy="16" r="2.1" fill="#fff"/>
  <g stroke="#fff" stroke-width="1.4">
    <line x1="16" y1="9.6" x2="16" y2="12.8"/>
    <line x1="16" y1="19.2" x2="16" y2="22.4"/>
    <line x1="9.6" y1="16" x2="12.8" y2="16"/>
    <line x1="19.2" y1="16" x2="22.4" y2="16"/>
  </g>
</svg>`;

mkdirSync("/home/z/my-project/public/icons", { recursive: true });

const jobs = [
  { size: 180, out: "/home/z/my-project/src/app/apple-icon.png" }, // App Router auto-convention
  { size: 192, out: "/home/z/my-project/public/icons/icon-192.png" },
  { size: 512, out: "/home/z/my-project/public/icons/icon-512.png" },
];

for (const { size, out } of jobs) {
  await sharp(Buffer.from(iconSvg(size)))
    .resize(size, size)
    .png()
    .toFile(out);
  console.log(`saved ${out} (${size}x${size})`);
}
