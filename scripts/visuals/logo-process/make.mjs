// Builds three 1:1 images of the Daventertainment seal for /visuals, one per design stage:
//   logo-1-sketch.png  pencil construction sketch drawn from the vector seal
//   logo-2-final.png   the flat vector seal on the site navy
//   logo-3-3d.png      the home page's 3D badge (same rim profile, metal and face image)
//   logo-4-concept-to-brand.png  the sketch on the left dissolving into the 3D badge on the right
// Usage (from the project root): node scripts/visuals/logo-process/make.mjs [outDir]
// Delivered 2026-11-29 to Downloads/dcoxmen-media/logo-process/ (2048 × 2048 PNG, all four)
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1"));
const ROOT = path.join(HERE, "../../..");
const OUT = process.argv[2] ?? path.join(HERE, "out");
const SIZE = 2048;

// The seal is drawn in a 100 × 100 box: ring r48, disc r42, band y 43.5–56.5.
const SEAL = fs.readFileSync(path.join(HERE, "source/daventertainment-seal.svg"), "utf8");
const glyphs = [...SEAL.matchAll(/<path fill="(#[0-9A-F]+)" d="([^"]+)"/g)]
  .filter(([, fill]) => fill === "#D9B56C" || fill === "#F4E9D0")
  .map(([, fill, d]) => ({ fill, d }));
const [dav, entertainment, inc] = glyphs; // gold DAV, cream ENTERTAINMENT, cream INC

const GRAPHITE = "#34343a";
const BLUE_PENCIL = "#5f86c4";

// ---------- 1. Sketch ----------
function arrow(x1, y1, cx, cy, x2, y2) {
  const a = Math.atan2(y2 - cy, x2 - cx);
  const h = 2.2;
  const p = (da) => `${x2 - h * Math.cos(a + da)} ${y2 - h * Math.sin(a + da)}`;
  return `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2} M${p(0.45)} L${x2} ${y2} L${p(-0.45)}" />`;
}

const note = (x, y, text, size = 3.3, extra = "") =>
  `<text x="${x}" y="${y}" font-size="${size}" ${extra}>${text}</text>`;

const sketchPage = ({ paper = true, lines = true, side = true, footer = true } = {}) => `<!doctype html><html><head><style>
html,body{margin:0;width:${SIZE}px;height:${SIZE}px;overflow:hidden}
body{background:${paper ? "#f2ecdf" : "transparent"}}
svg{position:absolute;inset:0;width:${SIZE}px;height:${SIZE}px}
text{font-family:"Ink Free","Segoe Print",cursive;fill:${GRAPHITE}}
</style></head><body>
<!-- Paper: fibre noise and a soft vignette -->
${paper ? `<svg viewBox="0 0 ${SIZE} ${SIZE}">
  <filter id="paper"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7"/>
    <feColorMatrix values="0 0 0 0 0.42  0 0 0 0 0.38  0 0 0 0 0.3  0 0 0 0.14 0"/></filter>
  <filter id="blotch"><feTurbulence type="fractalNoise" baseFrequency="0.004" numOctaves="3" seed="2"/>
    <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.48  0 0 0 0 0.36  0 0 0 0.22 -0.05"/></filter>
  <radialGradient id="vig" cx="50%" cy="48%" r="72%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#4a3b22" stop-opacity="0.22"/></radialGradient>
  <rect width="100%" height="100%" filter="url(#blotch)"/>
  <rect width="100%" height="100%" filter="url(#paper)"/>
  <rect width="100%" height="100%" fill="url(#vig)"/>
</svg>` : ""}
${lines ? `<svg viewBox="-28 -28 156 156">
  <defs>
    <!-- Hand wobble plus graphite grain on every stroke -->
    <filter id="pencil" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves="2" seed="4" result="wob"/>
      <feDisplacementMap in="SourceGraphic" in2="wob" scale="0.55" xChannelSelector="R" yChannelSelector="G" result="moved"/>
      <feTurbulence type="fractalNoise" baseFrequency="9" numOctaves="1" seed="9" result="grain"/>
      <feColorMatrix in="grain" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.9" result="mask"/>
      <feComposite in="moved" in2="mask" operator="in"/>
    </filter>
    <filter id="pencil2" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.3" numOctaves="2" seed="21" result="wob"/>
      <feDisplacementMap in="SourceGraphic" in2="wob" scale="0.8" xChannelSelector="G" yChannelSelector="R" result="moved"/>
      <feTurbulence type="fractalNoise" baseFrequency="8" numOctaves="1" seed="3" result="grain"/>
      <feColorMatrix in="grain" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.6 2.1" result="mask"/>
      <feComposite in="moved" in2="mask" operator="in"/>
    </filter>
    <filter id="smudge"><feGaussianBlur stdDeviation="2.2"/></filter>
    <pattern id="hatch" width="1.5" height="1.5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
      <line x1="0" y1="0" x2="0" y2="1.5" stroke="${GRAPHITE}" stroke-width="0.16" stroke-opacity="0.5"/></pattern>
    <pattern id="hatch2" width="1.15" height="1.15" patternUnits="userSpaceOnUse" patternTransform="rotate(-42)">
      <line x1="0" y1="0" x2="0" y2="1.15" stroke="${GRAPHITE}" stroke-width="0.17" stroke-opacity="0.55"/></pattern>
    <pattern id="band" width="0.8" height="0.8" patternUnits="userSpaceOnUse" patternTransform="rotate(80)">
      <line x1="0" y1="0" x2="0" y2="0.8" stroke="${GRAPHITE}" stroke-width="0.22" stroke-opacity="0.75"/></pattern>
    <clipPath id="top"><path d="M8 50A42 42 0 0 1 92 50Z"/></clipPath>
    <clipPath id="bottom"><path d="M8 50A42 42 0 0 0 92 50Z"/></clipPath>
    <mask id="noLetters">
      <rect x="-30" y="-30" width="160" height="160" fill="#fff"/>
      <path d="${dav.d}" fill="#000"/><path d="${inc.d}" fill="#000"/>
      <rect x="8" y="43" width="84" height="14" fill="#000"/>
    </mask>
  </defs>

  <!-- Eraser smudges -->
  <g filter="url(#smudge)" fill="#8a8170" opacity="0.18">
    <ellipse cx="30" cy="20" rx="14" ry="5"/><ellipse cx="74" cy="82" rx="12" ry="4"/><ellipse cx="112" cy="40" rx="8" ry="3"/>
  </g>

  <!-- Non-photo blue construction: grid, axes, compass guides -->
  <g stroke="${BLUE_PENCIL}" stroke-width="0.14" fill="none" opacity="0.55" filter="url(#pencil2)">
    ${Array.from({ length: 11 }, (_, i) => `<line x1="${i * 10}" y1="-6" x2="${i * 10}" y2="106"/><line x1="-6" y1="${i * 10}" x2="106" y2="${i * 10}"/>`).join("")}
  </g>
  <g stroke="${BLUE_PENCIL}" stroke-width="0.22" fill="none" opacity="0.85" filter="url(#pencil2)">
    <line x1="50" y1="-16" x2="50" y2="116"/><line x1="-16" y1="50" x2="116" y2="50"/>
    <line x1="10" y1="10" x2="90" y2="90" stroke-dasharray="1.6 1.2"/>
    <circle cx="50" cy="50" r="45" stroke-dasharray="2 1.4"/>
    <circle cx="50" cy="50" r="51.5" stroke-dasharray="1 1.6"/>
    <line x1="6" y1="22.6" x2="94" y2="22.6"/><line x1="6" y1="38" x2="94" y2="38"/>
    <line x1="6" y1="62" x2="94" y2="62"/><line x1="6" y1="77" x2="94" y2="77"/>
  </g>

  <!-- Shading: hatched blue top, cross-hatched crimson bottom, dense navy band -->
  <g filter="url(#pencil)" mask="url(#noLetters)">
    <rect x="0" y="0" width="100" height="100" fill="url(#hatch)" clip-path="url(#top)" opacity="0.75"/>
    <g clip-path="url(#bottom)"><rect width="100" height="100" fill="url(#hatch)"/><rect width="100" height="100" fill="url(#hatch2)"/></g>
  </g>
  <rect x="8" y="43.5" width="84" height="13" fill="url(#band)" filter="url(#pencil)"/>

  <!-- Linework, drawn twice for a sketchy double line -->
  ${[["pencil", 0.34, 0.95], ["pencil2", 0.22, 0.55]].map(([f, w, o]) => `
  <g stroke="${GRAPHITE}" stroke-width="${w}" fill="none" opacity="${o}" filter="url(#${f})" stroke-linecap="round">
    <circle cx="50" cy="50" r="48.7"/><circle cx="50" cy="50" r="47.3"/>
    <circle cx="50" cy="50" r="42"/>
    <path d="M7 43 H93 M7 43.8 H93 M7 56.2 H93 M7 57 H93"/>
    <path d="${dav.d}" stroke-width="${w * 1.2}"/>
    <path d="${inc.d}"/>
  </g>`).join("")}
  <path d="${entertainment.d}" fill="#f2ecdf" stroke="#f2ecdf" stroke-width="0.5" stroke-linejoin="round"/>
  <path d="${entertainment.d}" fill="#f2ecdf" stroke="${GRAPHITE}" stroke-width="0.12" filter="url(#pencil2)"/>
  <path d="${dav.d}" fill="url(#hatch2)" filter="url(#pencil)" opacity="0.35"/>

  <!-- Compass point -->
  <g stroke="${GRAPHITE}" stroke-width="0.25" fill="none" filter="url(#pencil)">
    <circle cx="50" cy="50" r="0.7"/><path d="M48 50h4M50 48v4"/>
  </g>

  <!-- Radius callouts -->
  <g stroke="${GRAPHITE}" stroke-width="0.22" fill="none" filter="url(#pencil2)" opacity="0.85">
    <line x1="50" y1="50" x2="${50 + 48 * Math.cos(-2.45)}" y2="${50 + 48 * Math.sin(-2.45)}"/>
  </g>
  ${note(19.5, 20, "r 48", 2.4, 'transform="rotate(38 21 19)"')}

  <!-- Notes and arrows -->
  <g stroke="${GRAPHITE}" stroke-width="0.3" fill="none" stroke-linecap="round" stroke-linejoin="round" filter="url(#pencil)">
    ${arrow(-14, 2, -4, 6, 8.2, 18)}
    ${arrow(-2, 28.5, 12, 26, 27.5, 30)}
    ${side ? arrow(108, 14, 100, 18, 82, 26) + arrow(110, 44, 104, 47, 94.5, 49.5) + arrow(108, 86, 100, 84, 80, 76) : ""}
    ${arrow(-14, 76, -2, 70, 15, 54)}
    <path d="M-25 -12.5 C 0 -13.8, 30 -12, 52 -13.2"/>
  </g>
  ${note(-25, -15, "DAV seal · primary mark", 5.4, 'font-weight="bold"')}
  ${note(-25, -6.5, "round badge · reads at favicon size", 3)}
  ${note(-26, 0.5, "gold ring")}
  ${note(-26, 30, "slab mono, bold")}
  ${note(-26, 34.5, "cap height = 15", 2.6)}
  ${side ? [note(98, 11, "royal blue"), note(98, 15, "#23409A", 2.6), note(104, 38, "navy band"),
    note(104, 42, "gold pinstripes", 2.6), note(97, 92, "crimson"), note(97, 96, "#9E1F36", 2.6)].join("") : ""}
  ${note(-26, 80, "wide tracking")}
  ${note(-26, 84, "mono caps", 2.6)}

  ${footer ? `<!-- Thumbnail: the seal as a coin, for the 3D badge -->
  <g stroke="${GRAPHITE}" stroke-width="0.3" fill="none" filter="url(#pencil)" stroke-linecap="round">
    <ellipse cx="98" cy="114" rx="7" ry="10" transform="rotate(-14 98 114)"/>
    <ellipse cx="99.6" cy="113.6" rx="7" ry="10" transform="rotate(-14 99.6 113.6)" opacity="0.6"/>
    <path d="M92 108 l-3 -2 M106 120 l3 2"/>
  </g>
  ${note(30, 116, "next: turn it into a coin → 3D badge", 3.4)}
  ${note(30, 121, "gold metal rim, gloss enamel face", 2.6)}` : ""}
</svg>` : ""}
</body></html>`;

// ---------- 2. Final ----------
const final = `<!doctype html><html><head><style>
html,body{margin:0;width:${SIZE}px;height:${SIZE}px;overflow:hidden}
body{background:
  radial-gradient(60% 55% at 22% 18%, rgba(212,176,106,0.09), transparent 70%),
  radial-gradient(65% 60% at 82% 86%, rgba(109,156,240,0.18), transparent 70%),
  #0b1326;display:grid;place-items:center}
.seal{width:1520px;height:1520px;filter:drop-shadow(0 0 70px rgba(212,176,106,0.14))}
.seal svg{width:100%;height:100%}
</style></head><body><div class="seal">${SEAL}</div></body></html>`;

// ---------- 3. 3D badge ----------
const badgePage = ({ scale = 1.36, rotation = [0.16, -0.52, 0.04], position = [0.04, 0.06], shadowTop = 83 } = {}) => `<!doctype html><html><head>
<script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script>
<style>
html,body{margin:0;width:${SIZE}px;height:${SIZE}px;overflow:hidden}
body{background:
  radial-gradient(55% 50% at 50% 46%, rgba(109,156,240,0.20), transparent 72%),
  radial-gradient(40% 35% at 30% 22%, rgba(212,176,106,0.12), transparent 70%),
  #0b1326}
.shadow{position:absolute;left:50%;top:${shadowTop}%;width:1100px;height:150px;transform:translate(-50%,-50%);
  background:radial-gradient(closest-side, rgba(0,0,0,0.6), transparent);filter:blur(24px)}
canvas{position:absolute;inset:0}
</style></head><body><div class="shadow"></div>
<script type="module">
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(${SIZE}, ${SIZE});
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
camera.position.set(0, 0, 6.4);

// Same rim profile as BadgeScene.tsx, a little thicker so the edge reads in a still image.
const T = 0.07;
const profile = [[0, -T], [0.975, -T], [1, -T * 0.4], [1, T * 0.4], [0.975, T], [0, T]]
  .map(([r, h]) => new THREE.Vector2(r, h));
const rim = new THREE.Mesh(
  new THREE.LatheGeometry(profile, 256).rotateX(Math.PI / 2),
  new THREE.MeshStandardMaterial({ color: "#d4b06a", metalness: 1, roughness: 0.26 })
);

const face = await new THREE.TextureLoader().loadAsync("/public/badge-face.webp");
face.colorSpace = THREE.SRGBColorSpace;
face.anisotropy = 8;
// The face keeps the logo's exact colors (like the site's shader); a black clear-coat
// layer added on top contributes only the glossy enamel reflection.
const disc = new THREE.CircleGeometry(0.975, 256);
const enamel = new THREE.Mesh(disc, new THREE.MeshBasicMaterial({ map: face }));
enamel.position.z = T + 0.001;
const gloss = new THREE.Mesh(disc, new THREE.MeshPhysicalMaterial({
  color: "#000000", roughness: 1, specularIntensity: 0, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 0.5,
  transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
}));
gloss.position.z = T + 0.002;

const badge = new THREE.Group();
badge.add(rim, enamel, gloss);
badge.scale.setScalar(${scale});
badge.rotation.set(${rotation});
badge.position.set(${position}, 0);
scene.add(badge);

const key = new THREE.DirectionalLight("#fff4dc", 0.35);
key.position.set(-3, 4, 5);
scene.add(key);

renderer.render(scene, camera);
window.done = true;
</script></body></html>`;

// ---------- Render ----------
const MIME = { ".js": "text/javascript", ".webp": "image/webp", ".html": "text/html" };
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: SIZE, height: SIZE } });
await page.route("http://render.local/**", (route) => {
  const url = new URL(route.request().url());
  if (url.pathname === "/badge.html") return route.fulfill({ body: badgeHtml, contentType: "text/html" });
  const file = url.pathname.startsWith("/three/")
    ? path.join(ROOT, "node_modules", url.pathname)
    : path.join(ROOT, url.pathname);
  route.fulfill({ body: fs.readFileSync(file), contentType: MIME[path.extname(file)] ?? "application/octet-stream" });
});

let badgeHtml = "";
page.on("pageerror", (e) => console.error(e));
const shoot = async (html, transparent = false) => {
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  return page.screenshot({ omitBackground: transparent });
};
const shoot3d = async (options) => {
  badgeHtml = badgePage(options);
  await page.goto("http://render.local/badge.html");
  await page.waitForFunction(() => window.done, null, { timeout: 120000 });
  return page.screenshot();
};
const save = (name, png) => {
  fs.writeFileSync(path.join(OUT, `${name}.png`), png);
  console.log("wrote", name);
};

save("logo-1-sketch", await shoot(sketchPage()));
save("logo-2-final", await shoot(final));
save("logo-3-3d", await shoot3d());

// ---------- 4. Concept to brand ----------
// Three layers in register: the 3D badge (its face sized and centered on the sketch's r42
// disc), the paper, then the pencil lines. The paper dissolves first, so color shows through
// under the linework, then the lines dissolve into the finished badge.
const PX_PER_UNIT = SIZE / (2 * 6.4 * Math.tan((15 * Math.PI) / 180)); // camera fov 30 at z 6.4
const faceRadius = (42 / 156) * SIZE; // sketch disc r42 in its 156-unit view
const TURN = -0.2; // badge turn around its vertical axis, in radians
const badgeScale = faceRadius / (0.975 * PX_PER_UNIT);
const base = await shoot3d({ scale: badgeScale.toFixed(4), rotation: [0, TURN, 0], position: [0, 0], shadowTop: 81 });
// The pencil layer gets the same turn, perspective and face depth in CSS, so its
// lines sit exactly on the 3D badge's face (the plain paper needs no registration).
const register = `transform:perspective(${(6.4 * PX_PER_UNIT).toFixed(1)}px) rotateY(${TURN}rad) translateZ(${(0.071 * badgeScale * PX_PER_UNIT).toFixed(1)}px)`;
const paperLayer = await shoot(sketchPage({ lines: false }));
const lineLayer = await shoot(sketchPage({ paper: false, side: false, footer: false }), true);

const png = (buf) => `data:image/png;base64,${buf.toString("base64")}`;
// Left-to-right alpha ramps, tilted a little. "dissolve" thresholds the ramp against noise,
// so the paper breaks into specks instead of turning into a gray haze over the navy;
// "soft" is a plain fade with a torn edge, for the pencil lines.
const mask = (from, to, seed, mode) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="0" gradientTransform="rotate(14 .5 .5)">
      <stop offset="${from}" stop-color="#fff"/><stop offset="${to}" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.006 0.014" numOctaves="4" seed="${seed}"/>
      <feDisplacementMap in="SourceGraphic" scale="190" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="dissolve" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="4" seed="${seed}" result="n"/>
      <feColorMatrix in="n" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.5 0 0 0 -0.25" result="na"/>
      <feComposite in="SourceGraphic" in2="na" operator="arithmetic" k2="1" k3="0.62" k4="-0.31" result="sum"/>
      <feComponentTransfer in="sum"><feFuncA type="linear" slope="7" intercept="-3"/></feComponentTransfer>
    </filter>
  </defs>
  <rect width="${SIZE}" height="${SIZE}" fill="url(#g)" filter="url(#${mode})"/>
</svg>`)}`;
const font = (file) =>
  `data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, "src/app/fonts", file)).toString("base64")}`;
const paperMask = mask(0.34, 0.6, 5, "dissolve");
const lineMask = mask(0.44, 0.62, 5, "soft");
const blend = `<!doctype html><html><head><style>
@font-face{font-family:JBM;src:url(${font("jetbrains-mono-latin.woff2")}) format("woff2");font-weight:100 800}
html,body{margin:0;width:${SIZE}px;height:${SIZE}px;overflow:hidden;background:#0b1326}
img{position:absolute;inset:0;width:${SIZE}px;height:${SIZE}px}
.paper{mask-image:url("${paperMask}");-webkit-mask-image:url("${paperMask}")}
.lines{${register};mask-image:url("${lineMask}");-webkit-mask-image:url("${lineMask}")}
.tag{position:absolute;bottom:92px;font-size:46px}
.concept{left:110px;font-family:"Ink Free","Segoe Print",cursive;color:${GRAPHITE}}
.brand{right:110px;font-family:JBM;font-weight:600;letter-spacing:0.32em;color:#d4b06a;font-size:34px}
</style></head><body>
<img src="${png(base)}"><img class="paper" src="${png(paperLayer)}"><img class="lines" src="${png(lineLayer)}">
<div class="tag concept">concept</div><div class="tag brand">BRAND</div>
</body></html>`;
save("logo-4-concept-to-brand", await shoot(blend));
await browser.close();
