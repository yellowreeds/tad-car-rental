// Shrinks the reference photos: at most 1280px wide, mozjpeg quality 74 (about 100 to 200 KB each).
// Files already under 220 KB are left alone, so running it again does not wear them down further.
import sharp from "sharp";
import { readdirSync, readFileSync, renameSync, statSync } from "node:fs";

let before = 0, after = 0;
for (const name of readdirSync("public/cars").filter((f) => f.endsWith(".jpg"))) {
  const file = `public/cars/${name}`;
  const size = statSync(file).size;
  before += size;
  if (size < 220 * 1024) { after += size; continue; }
  await sharp(readFileSync(file)).resize({ width: 1280, withoutEnlargement: true }).jpeg({ quality: 74, mozjpeg: true }).toFile(`${file}.tmp`);
  renameSync(`${file}.tmp`, file);
  after += statSync(file).size;
}
console.log(`${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
