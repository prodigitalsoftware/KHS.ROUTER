import sharp from "sharp";

/**
 * KHS.ROUTER AI brand assets, generated deterministically from SVG.
 *  - public/khs-router-hero.png  (1344x768, warm cream isometric hub)
 *  - public/og-khs-router.png    (1200x630, dark navy circuit banner)
 */

const FONT = "DejaVu Sans, sans-serif";
const ORANGE = "#e56a4a";
const ORANGE_DEEP = "#d5511d";
const ORANGE_LIGHT = "#ff9d4d";

/* ------------------------------- HERO (1344x768) ------------------------------- */

function hexagonPoints(cx, cy, hw, hh) {
  // flat-top hexagon
  return [
    [cx - hw, cy],
    [cx - hw / 2, cy - hh],
    [cx + hw / 2, cy - hh],
    [cx + hw, cy],
    [cx + hw / 2, cy + hh],
    [cx - hw / 2, cy + hh],
  ]
    .map((p) => p.join(","))
    .join(" ");
}

const CX = 672, CY = 384;

// six tiles around the hub
const tiles = [
  { x: 300, y: 150, icon: "chat" },
  { x: 1044, y: 150, icon: "mic" },
  { x: 150, y: 384, icon: "photo" },
  { x: 1194, y: 384, icon: "cloud" },
  { x: 300, y: 618, icon: "search" },
  { x: 1044, y: 618, icon: "play" },
];

const icons = {
  chat: `<path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.8 1.5 5.2 3.9 6.8L5 22l4.6-2.4c.8.2 1.6.3 2.4.3 5.5 0 10-3.9 10-8.7S17.5 3 12 3z" fill="${ORANGE}"/>`,
  mic: `<g fill="none" stroke="${ORANGE}" stroke-width="2" stroke-linecap="round"><rect x="9" y="2.5" width="6" height="11" rx="3" fill="${ORANGE}" stroke="none"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5v3"/><path d="M8.5 21.5h7"/></g>`,
  photo: `<g fill="none" stroke="${ORANGE}" stroke-width="2"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.6" cy="9.4" r="1.7" fill="${ORANGE}" stroke="none"/><path d="M5 17.5l4.6-5.2 3 3.4 2.4-2.6 4 4.4" stroke-linejoin="round"/></g>`,
  cloud: `<path d="M7.2 18.5a4.2 4.2 0 1 1 .8-8.3A5.6 5.6 0 0 1 18.6 12a3.6 3.6 0 0 1-.9 6.5z" fill="${ORANGE}"/>`,
  search: `<g stroke="${ORANGE}" stroke-width="2.4" fill="none" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="5.7"/><path d="M15 15l4.5 4.5"/></g>`,
  play: `<circle cx="12" cy="12" r="9.4" fill="${ORANGE}"/><path d="M10 8.4v7.2l6.2-3.6z" fill="#ffffff"/>`,
};

function tile(t) {
  return `
  <ellipse cx="${t.x}" cy="${t.y + 62}" rx="70" ry="26" fill="#8a6a3a" opacity="0.16" filter="url(#blur10)"/>
  <line x1="${t.x}" y1="${t.y}" x2="${CX}" y2="${CY}" stroke="#c9ab7c" stroke-width="3" opacity="0.7"/>
  <circle cx="${t.x}" cy="${t.y}" r="5" fill="#c9ab7c"/>
  <g transform="translate(${t.x - 65} ${t.y - 65})">
    <rect width="130" height="130" rx="30" fill="#ffffff"/>
    <rect width="130" height="130" rx="30" fill="none" stroke="#eadfc8" stroke-width="2"/>
    <g transform="translate(33 33) scale(2.6667)">${icons[t.icon]}</g>
  </g>`;
}

const heroSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1344" height="768" viewBox="0 0 1344 768">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#faf2e4"/>
      <stop offset="1" stop-color="#f1e0c4"/>
    </linearGradient>
    <linearGradient id="hexTop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${ORANGE_LIGHT}"/>
      <stop offset="1" stop-color="#ee6f2e"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#8a6a3a" stroke-opacity="0.10" stroke-width="1.5"/>
    </pattern>
    <filter id="blur10" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="10"/></filter>
    <filter id="blur18" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="18"/></filter>
  </defs>

  <rect width="1344" height="768" fill="url(#bg)"/>
  <rect width="1344" height="768" fill="url(#grid)"/>

  ${tiles.map(tile).join("\n")}

  <!-- hub shadow + body -->
  <ellipse cx="${CX}" cy="${CY + 240}" rx="330" ry="60" fill="#8a6a3a" opacity="0.22" filter="url(#blur18)"/>
  <polygon points="${hexagonPoints(CX, CY + 28, 302, 212)}" fill="${ORANGE_DEEP}" stroke="${ORANGE_DEEP}" stroke-width="42" stroke-linejoin="round"/>
  <polygon points="${hexagonPoints(CX, CY, 302, 212)}" fill="url(#hexTop)" stroke="url(#hexTop)" stroke-width="42" stroke-linejoin="round"/>
  <polygon points="${hexagonPoints(CX, CY, 302, 212)}" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="${CX - 90}" cy="${CY - 130}" rx="150" ry="60" fill="#ffffff" opacity="0.22"/>

  <text x="${CX}" y="${CY + 4}" text-anchor="middle" dominant-baseline="middle"
        font-family="${FONT}" font-weight="bold" font-size="50" fill="#ffffff" letter-spacing="1">KHS.ROUTER AI</text>

  <!-- light beams under hub -->
  <polygon points="${CX - 130},${CY + 250} ${CX - 40},${CY + 250} ${CX - 90},768 ${CX - 190},768" fill="#ffffff" opacity="0.28"/>
  <polygon points="${CX + 40},${CY + 250} ${CX + 130},${CY + 250} ${CX + 190},768 ${CX + 90},768" fill="#ffffff" opacity="0.28"/>
</svg>`;

/* ------------------------------- OG (1200x630) ------------------------------- */

function trace(points, opacity, dot = true) {
  const last = points[points.length - 1];
  return `
  <polyline points="${points.map((p) => p.join(" ")).join(" ")}" fill="none" stroke="${ORANGE_LIGHT}" stroke-width="2.5" stroke-opacity="${opacity}" stroke-linejoin="round"/>
  ${
    dot
      ? `<circle cx="${last[0]}" cy="${last[1]}" r="6" fill="${ORANGE_LIGHT}" opacity="0.35" filter="url(#gblur4)"/>
  <circle cx="${last[0]}" cy="${last[1]}" r="2.8" fill="#ffc07a"/>`
      : ""
  }`;
}

const HX = 600, HY = 205;
const traces = [
  [[HX, HY], [440, HY], [330, 120]],
  [[HX, HY], [460, HY], [300, 205]],
  [[HX, HY], [430, HY], [350, 300]],
  [[HX, HY], [760, HY], [870, 120]],
  [[HX, HY], [740, HY], [900, 205]],
  [[HX, HY], [770, HY], [850, 300]],
  [[HX, HY - 60], [520, 70], [400, 60]],
  [[HX, HY - 60], [680, 70], [800, 60]],
  [[HX, HY + 60], [480, 330], [380, 350]],
  [[HX, HY + 60], [720, 330], [820, 350]],
];

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#12245c"/>
      <stop offset="1" stop-color="#0a1430"/>
    </linearGradient>
    <linearGradient id="hexTop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${ORANGE_LIGHT}"/>
      <stop offset="1" stop-color="#ee6f2e"/>
    </linearGradient>
    <filter id="gblur4" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="4"/></filter>
    <filter id="gblur24" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="24"/></filter>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <g stroke="#ffffff" stroke-opacity="0.05" stroke-width="1.5" fill="none">
    <polyline points="80,80 240,80 320,160"/>
    <polyline points="1120,540 960,540 880,460"/>
    <polyline points="120,520 260,520 340,440"/>
    <polyline points="1080,90 940,90 860,170"/>
  </g>
  <circle cx="200" cy="300" r="210" fill="#1a2f6e" opacity="0.35"/>
  <circle cx="1010" cy="330" r="230" fill="#1a2f6e" opacity="0.30"/>

  ${traces.map((t, i) => trace(t, 0.45 + (i % 4) * 0.12)).join("\n")}

  <!-- hub glow + hexagon -->
  <ellipse cx="${HX}" cy="${HY}" rx="240" ry="120" fill="${ORANGE}" opacity="0.35" filter="url(#gblur24)"/>
  <polygon points="${hexagonPoints(HX, HY + 14, 148, 100)}" fill="${ORANGE_DEEP}" stroke="${ORANGE_DEEP}" stroke-width="24" stroke-linejoin="round"/>
  <polygon points="${hexagonPoints(HX, HY, 148, 100)}" fill="url(#hexTop)" stroke="url(#hexTop)" stroke-width="24" stroke-linejoin="round"/>
  <polygon points="${hexagonPoints(HX, HY, 148, 100)}" fill="none" stroke="#ffffff" stroke-opacity="0.4" stroke-width="2.5" stroke-linejoin="round"/>
  <ellipse cx="${HX - 45}" cy="${HY - 55}" rx="72" ry="28" fill="#ffffff" opacity="0.25"/>

  <text x="600" y="470" text-anchor="middle" font-family="${FONT}" font-weight="bold"
        font-size="88" fill="#ffffff" letter-spacing="2">KHS.ROUTER AI</text>
  <text x="600" y="552" text-anchor="middle" font-family="${FONT}" font-weight="600"
        font-size="35" fill="#dfe6f7" letter-spacing="1">One Router. 60+ AI Providers. Zero Downtime.</text>
</svg>`;

/* ------------------------------- render ------------------------------- */

await sharp(Buffer.from(heroSvg)).png({ compressionLevel: 9 }).toFile("/home/z/my-project/public/khs-router-hero.png");
console.log("saved public/khs-router-hero.png (1344x768)");

await sharp(Buffer.from(ogSvg)).png({ compressionLevel: 9 }).toFile("/home/z/my-project/public/og-khs-router.png");
console.log("saved public/og-khs-router.png (1200x630)");
