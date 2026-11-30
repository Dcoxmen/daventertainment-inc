// Builds framed video posters: a crop of a video frame (the result, without the
// mouse cursor) on the navy brand backdrop, like the /work covers.
//   source/<frame>.png  ->  public/videos/<name>.webp (1600x900)
// Usage (from the project root): node scripts/videos/make-posters.mjs
import path from "node:path";
import sharp from "sharp";

const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1"));
const OUT = path.join(HERE, "../../public/videos");
const W = 1600, H = 900;

// crop: [left, top, width, height] in the 1920x1080 frame; width: size of the framed crop on the poster
const POSTERS = [
  { name: "pagescore-agency-walkthrough-framed-poster", frame: "pagescore-agency-44s.png", crop: [0, 392, 1720, 600], width: 1360, glow: "212,140,40" },
  { name: "bundle-builder-walkthrough-framed-poster", frame: "bundle-builder-107s.png", crop: [600, 205, 724, 640], width: 640, glow: "200,30,40" },
];

const backdrop = (glow) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="a" cx="50%" cy="50%" r="55%"><stop offset="0" stop-color="rgb(${glow})" stop-opacity="0.22"/><stop offset="1" stop-color="rgb(${glow})" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="85%" cy="15%" r="45%"><stop offset="0" stop-color="#6d9cf0" stop-opacity="0.16"/><stop offset="1" stop-color="#6d9cf0" stop-opacity="0"/></radialGradient>
    <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#fff" stroke-opacity="0.035"/></pattern>
  </defs>
  <rect width="100%" height="100%" fill="#0b1326"/><rect width="100%" height="100%" fill="url(#a)"/><rect width="100%" height="100%" fill="url(#b)"/><rect width="100%" height="100%" fill="url(#g)"/>
</svg>`;

for (const p of POSTERS) {
  const [left, top, cw, ch] = p.crop;
  const w = p.width, h = Math.round((ch / cw) * w);
  const x = Math.round((W - w) / 2), y = Math.round((H - h) / 2);
  const r = 18;
  const shot = await sharp(path.join(HERE, "source", p.frame))
    .extract({ left, top, width: cw, height: ch })
    .resize(w, h)
    .composite([{ input: Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" fill="#fff"/></svg>`), blend: "dest-in" }])
    .png()
    .toBuffer();
  const frame = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="28"/></filter></defs>
    <rect x="${x}" y="${y + 30}" width="${w}" height="${h}" rx="${r}" fill="#000" opacity="0.55" filter="url(#s)"/>
    <rect x="${x - 2}" y="${y - 2}" width="${w + 4}" height="${h + 4}" rx="${r + 2}" fill="none" stroke="#d4b06a" stroke-opacity="0.8" stroke-width="2"/>
  </svg>`);
  await sharp(Buffer.from(backdrop(p.glow)))
    .composite([{ input: frame }, { input: shot, left: x, top: y }])
    .webp({ quality: 86 })
    .toFile(path.join(OUT, `${p.name}.webp`));
  console.log(`${p.name}.webp`);
}
