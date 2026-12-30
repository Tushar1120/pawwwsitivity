// Draws public/og.png, the picture WhatsApp and Instagram show for a shared link, and the app icons. Run: node local/og.mjs
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const sharp = createRequire(import.meta.url)("sharp");
const at = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const icon = readFileSync(at("public/icon.svg"), "utf8").trim();
const mark = icon.replace(/^<svg[^>]*>|<\/svg>$/g, "");

/* Link preview: the four doors, all open. */
const W = 230, doors = [["bruno", 440, "bottom"], ["mishti", 520, "center"], ["tota", 400, "center"], ["sheru", 480, "center"]];
const layers = await Promise.all(doors.map(async ([name, h, position], i) => ({
  input: await sharp(at(`public/lane/${name}.webp`)).resize(W, h, { fit: "cover", position })
    .composite([{ input: Buffer.from(`<svg width="${W}" height="${h}"><rect width="${W}" height="${h + W}" rx="${W / 2}"/></svg>`), blend: "dest-in" }]).png().toBuffer(),
  left: 98 + i * (W + 28), top: 566 - h,
})));
const back = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#f7c8c0"/><rect y="566" width="1200" height="64" fill="#42182a"/></svg>`;
await sharp(Buffer.from(back)).composite(layers).png({ palette: true, quality: 90 }).toFile(at("public/og.png"));

/* App icons on cream. `pad` is the empty share of each side; the maskable one needs more. */
const app = (size, pad, file, bg = "#fff2e4") => {
  const s = 64 / (1 - 2 * pad), o = (s - 64) / 2;
  return sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${-o} ${-o} ${s} ${s}"><rect x="${-o}" y="${-o}" width="${s}" height="${s}" fill="${bg}"/>${mark}</svg>`)).png({ palette: true }).toFile(at(file));
};
await Promise.all([app(192, .1, "public/icon-192.png"), app(512, .1, "public/icon-512.png"), app(512, .2, "public/icon-mask.png"), app(180, .13, "src/app/apple-icon.png")]);
