// Captures thejoyfactory.com home page (desktop and phone), three frames each a few seconds apart;
// copy the best frames to source/thejoyfactory-desktop.png and source/thejoyfactory-phone.png.
// Usage (from the project root): node scripts/work-images/capture-site.mjs [outDir]
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1"));
const out = process.argv[2] ?? path.join(HERE, "captures");
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch();
for (const [name, vp, mobile] of [["desk", { width: 1600, height: 900 }, false], ["phone", { width: 390, height: 844 }, true]]) {
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: mobile ? 3 : 2, isMobile: mobile, hasTouch: mobile,
    userAgent: mobile ? "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" : undefined });
  const p = await ctx.newPage();
  await p.goto("https://thejoyfactory.com", { waitUntil: "load", timeout: 90000 }).catch((e) => console.log("goto", e.message));
  await p.waitForTimeout(3000);
  await p.getByRole("button", { name: "Deny" }).first().click({ timeout: 5000 }).catch(() => console.log("no consent banner"));
  await p.waitForTimeout(1500);
  for (let i = 0; i < 3; i++) {
    await p.screenshot({ path: `${out}/thejoyfactory-${name}-${i}.png` });
    await p.waitForTimeout(2500);
  }
  console.log(name, "done");
  await ctx.close();
}
await b.close();
