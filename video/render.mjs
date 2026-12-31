// Render a vertical short (1080×1920, 30 fps) with its soundtrack — or any
// size a clip asks for via `viewport` (clip-wide.html is 1920×1080).
//   node video/render.mjs [clip] [en|sr]   → video/out/<out>.mp4 + <out>.txt
//   node video/render.mjs en               → the original scale clip (scale-en.mp4)
// Clips live in video/clips/<name>.mjs and return {template, out, data, images, meta}.
// Frames come from the template (clip.html or story.html) driven by
// window.setTime(t) in headless Chrome (Playwright); music.py writes a track
// whose hits follow window.__CUTS__; ffmpeg encodes and mixes to -14 LUFS.
// STILLS=0.5,3,10 renders only those times (as JPEGs) for a quick look.
import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

let [clipName = "scale", lang = "en"] = process.argv.slice(2);
if (clipName === "en" || clipName === "sr") [clipName, lang] = ["scale", clipName];

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const stops = JSON.parse(readFileSync(join(root, "content/stops.json"), "utf8")).stops;
const loc = JSON.parse(readFileSync(join(root, `locales/${lang}.json`), "utf8"));

const topic = (id) => {
  const s = stops.find((x) => x.id === id);
  if (!s) throw new Error(`missing topic ${id}`);
  const key = s.i18nKey.split(".")[1];
  const credit = (s.image.credit ?? "").replace(/\s+/g, " ");
  return {
    id, name: loc.stops[key].name, tagline: loc.stops[key].tagline, badge: s.badge, sizeMeters: s.sizeMeters,
    img: "../public" + s.image.src, credit,
    crop: !credit, // uncredited = AI illustration with a watermark corner: zoom past it
  };
};
const COMMON = {
  en: { outroSub: "140+ topics compared by size — with the honest answer to how sure we are.", imageWord: "Image", illustration: "Illustration" },
  sr: { outroSub: "140+ tema upoređenih po veličini — uz iskren odgovor koliko smo sigurni.", imageWord: "Slika", illustration: "Ilustracija" },
};
const badges = Object.fromEntries(
  ["FACT", "ESTABLISHED_THEORY", "PROBABLE_THEORY", "SPECULATIVE"].map((b) => [b, loc.badges[b]]),
);
const common = { ...COMMON[lang], badges };

const { default: build } = await import(pathToFileURL(join(root, `video/clips/${clipName}.mjs`)).href);
const clip = build({ lang, topic, common });

const FPS = 30;
const outDir = join(root, "video/out");
const framesDir = join(outDir, "frames-" + clip.out);
rmSync(framesDir, { recursive: true, force: true });
mkdirSync(framesDir, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
const page = await browser.newPage({ viewport: clip.viewport ?? { width: 1080, height: 1920 } });
await page.addInitScript((d) => { window.__DATA__ = d; }, clip.data);
await page.goto(pathToFileURL(join(root, "video", clip.template)).href);
await page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
});
const { duration, cuts, outroAt } = await page.evaluate(() => ({
  duration: window.__DURATION__, cuts: window.__CUTS__, outroAt: window.__OUTRO__,
}));
const stills = process.env.STILLS?.split(",").map(Number);
const times = stills ?? Array.from({ length: Math.round(duration * FPS) }, (_, f) => f / FPS);
for (let f = 0; f < times.length; f++) {
  await page.evaluate((t) => window.setTime(t), times[f]);
  await page.screenshot({ path: join(framesDir, String(f).padStart(5, "0") + ".jpg"), type: "jpeg", quality: 92 });
  if (f % 150 === 0) console.log(`frame ${f}/${times.length}`);
}
await browser.close();
if (stills) { console.log("stills in", framesDir); process.exit(0); }

const silent = join(outDir, `${clip.out}-silent.mp4`);
const wav = join(outDir, `${clip.out}-music.wav`);
const out = join(outDir, `${clip.out}.mp4`);
execFileSync("ffmpeg", [
  "-y", "-loglevel", "error", "-framerate", String(FPS), "-i", join(framesDir, "%05d.jpg"),
  "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "slow", silent,
]);
rmSync(framesDir, { recursive: true, force: true });
// Soundtrack (video/music.py), mixed to -14 LUFS — the level YouTube/Instagram/TikTok normalise to.
execFileSync("python3", [join(root, "video/music.py"), wav, String(duration), "--cuts", cuts.join(","), "--outro", String(outroAt)]);
execFileSync("ffmpeg", [
  "-y", "-loglevel", "error", "-i", silent, "-i", wav, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
  "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest", "-movflags", "+faststart", out,
]);
rmSync(silent);
rmSync(wav);

// Ready-to-paste title + description, with a credit for every image used.
if (clip.meta) {
  const seen = new Set();
  const credits = clip.images.filter((i) => !seen.has(i.id) && seen.add(i.id))
    .map((i) => `${i.name}: ${i.credit || "illustration"}`);
  const yt = [
    clip.meta.description, "",
    "Explore 140+ topics compared by size: https://quantumaire.space", "",
    "Image credits:", ...credits, "Music: original", "",
    clip.meta.tags,
  ].join("\n");
  let txt = [clip.meta.title, "", yt, ""].join("\n");
  if (clip.meta.short) {
    // Instagram / TikTok: shorter, no URL (Instagram links don't work in captions).
    const short = [
      clip.meta.short, "",
      "🔗 quantumaire.space (link in bio)", "",
      `Images: ${clip.meta.shortCredits}. Music: original.`, "",
      clip.meta.shortTags,
    ].join("\n");
    if (short.length > 600) console.warn(`! short caption is ${short.length} chars (> 600)`);
    txt = ["YOUTUBE TITLE", clip.meta.title, "", "YOUTUBE DESCRIPTION", yt, "",
      "INSTAGRAM / TIKTOK CAPTION", short, ""].join("\n");
  }
  writeFileSync(join(outDir, `${clip.out}.txt`), txt);
}
console.log("wrote", out, `(${duration.toFixed(1)} s)`);
