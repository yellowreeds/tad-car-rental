// Blurs licence plates and third-party signs in the reference photos, using the boxes in data/photo-blur.json
// (fractions of each photo, keyed by the Wikimedia page). Safe to run again. Run: node scripts/blur-photos.mjs
import sharp from "sharp";
import { readFileSync } from "node:fs";

const photos = JSON.parse(readFileSync("data/photos.json", "utf8"));
const boxes = JSON.parse(readFileSync("data/photo-blur.json", "utf8"));
let n = 0;
for (const [id, p] of Object.entries(photos)) {
  const list = boxes[p.source];
  if (!list) continue;
  const file = `public${p.file}`;
  const img = readFileSync(file);
  const { width, height } = await sharp(img).metadata();
  const patches = [];
  for (const [x0, y0, x1, y1] of list) {
    const left = Math.round(x0 * width), top = Math.round(y0 * height);
    const w = Math.max(2, Math.round((x1 - x0) * width)), h = Math.max(2, Math.round((y1 - y0) * height));
    patches.push({ input: await sharp(img).extract({ left, top, width: w, height: h }).blur(Math.max(6, Math.round(w / 5))).toBuffer(), left, top });
  }
  await sharp(img).composite(patches).jpeg({ quality: 88 }).toFile(`${file}.tmp`);
  await import("node:fs/promises").then((fs) => fs.rename(`${file}.tmp`, file));
  n++;
}
console.log(`blurred ${n} photos`);
