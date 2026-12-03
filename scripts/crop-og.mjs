import sharp from "sharp";

const src = "/tmp/og-raw.png";
const out = "/home/z/my-project/public/og-khs-router.png";

// 1344x768 -> center-crop to standard OG 1200x630
const W = 1200, H = 630;
const left = Math.round((1344 - W) / 2);
const top = Math.round((768 - H) / 2);

await sharp(src)
  .extract({ left, top, width: W, height: H })
  .png({ quality: 90, compressionLevel: 9 })
  .toFile(out);

const meta = await sharp(out).metadata();
console.log(`saved ${out} ${meta.width}x${meta.height}`);
