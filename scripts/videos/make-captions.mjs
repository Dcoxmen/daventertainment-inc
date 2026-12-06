// Builds WebVTT captions for the self-hosted videos from ElevenLabs word timings.
//   transcripts/<video>.words.json  ->  public/videos/<video>.vtt
// Usage (from the project root): node scripts/videos/make-captions.mjs
// Fix wording in FIXES (applied to each word), then rerun.
import fs from "node:fs";
import path from "node:path";

const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1"));
const IN = path.join(HERE, "transcripts");
const OUT = path.join(HERE, "../../public/videos");

// Spoken words that should read differently on screen
const FIXES = { "pagescore.com.": "page-score.com.", "pagescore.com": "page-score.com" };

const MAX_LINE = 42; // characters per caption line
const MAX_LINES = 2;
const MAX_SECONDS = 6;
const PAUSE = 0.7; // a gap this long starts a new caption

const stamp = (s) => {
  const ms = Math.round(s * 1000);
  const h = String(Math.floor(ms / 3600000)).padStart(2, "0");
  const m = String(Math.floor((ms % 3600000) / 60000)).padStart(2, "0");
  const sec = String(Math.floor((ms % 60000) / 1000)).padStart(2, "0");
  return `${h}:${m}:${sec}.${String(ms % 1000).padStart(3, "0")}`;
};

// Wrap words into at most MAX_LINES lines of MAX_LINE characters; null if they don't fit.
function wrap(words) {
  const lines = [""];
  for (const w of words) {
    const cur = lines[lines.length - 1];
    if (!cur) lines[lines.length - 1] = w;
    else if (cur.length + 1 + w.length <= MAX_LINE) lines[lines.length - 1] = `${cur} ${w}`;
    else if (lines.length < MAX_LINES) lines.push(w);
    else return null;
  }
  return lines.join("\n");
}

for (const file of fs.readdirSync(IN).filter((f) => f.endsWith(".words.json"))) {
  const name = file.replace(".words.json", "");
  const words = JSON.parse(fs.readFileSync(path.join(IN, file), "utf8"))
    .words.filter((w) => w.type === "word")
    .map((w) => ({ ...w, text: (FIXES[w.text] ?? w.text.replace(/’/g, "'")).replace(/PageScore/g, "Page-Score") }));

  const cues = [];
  let cur = [];
  const flush = () => {
    if (cur.length) cues.push({ start: cur[0].start, end: cur[cur.length - 1].end, text: wrap(cur.map((w) => w.text)) });
    cur = [];
  };
  for (const w of words) {
    const prev = cur[cur.length - 1];
    const tooLong = cur.length && (w.end - cur[0].start > MAX_SECONDS || !wrap([...cur, w].map((x) => x.text)));
    const paused = prev && w.start - prev.end >= PAUSE;
    if (paused) flush();
    else if (tooLong) {
      // Break at the last comma if there is one, so a phrase isn't split mid-way
      const at = cur.findLastIndex((x, i) => i >= 2 && /[,;:]$/.test(x.text));
      if (at >= 0 && at < cur.length - 1) {
        const rest = cur.slice(at + 1);
        cur = cur.slice(0, at + 1);
        flush();
        cur = rest;
      } else flush();
    }
    cur.push(w);
    // End a caption at a sentence end once it holds a few words
    if (/[.!?]$/.test(w.text) && cur.length >= 4) flush();
  }
  flush();

  // Keep each caption on screen at least 1.2 s, without overlapping the next one
  for (let i = 0; i < cues.length; i++) {
    const next = cues[i + 1];
    cues[i].end = Math.min(Math.max(cues[i].end + 0.3, cues[i].start + 1.2), next ? next.start - 0.05 : Infinity);
  }

  const vtt = "WEBVTT\n\n" + cues.map((c, i) => `${i + 1}\n${stamp(c.start)} --> ${stamp(c.end)}\n${c.text}\n`).join("\n");
  fs.writeFileSync(path.join(OUT, `${name}.vtt`), vtt);
  console.log(`${name}.vtt: ${cues.length} captions`);
}
