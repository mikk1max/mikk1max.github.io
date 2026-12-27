// Writes a small copy of every screenshot in public/work as {name}-s.webp. The device preview uses
// it for small screens and falls back to the full image for big ones (see DeviceShowcase).
import { readdirSync } from "node:fs";
import sharp from "sharp";

const dir = new URL("../public/work/", import.meta.url).pathname;
const width = { desktop: 720, tablet: 400, phone: 300 };
const re = /^[a-z0-9]+-\d+-(desktop|tablet|phone)-(light|dark)\.webp$/;
let n = 0;
for (const f of readdirSync(dir)) {
  const m = re.exec(f);
  if (!m) continue;
  await sharp(dir + f).resize({ width: width[m[1]] }).webp({ quality: 74 }).toFile(dir + f.replace(".webp", "-s.webp"));
  n++;
}
console.log(`${n} small images written`);
