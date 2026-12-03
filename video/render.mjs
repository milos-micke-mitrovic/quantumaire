// Prototype: render the "smallest → biggest" short (1080×1920, 30 fps).
//   node video/render.mjs [en|sr]   → video/out/scale-<lang>.mp4 (with music)
// Frames come from video/clip.html driven by window.setTime(t) in headless
// Chrome (Playwright), then ffmpeg encodes them.
import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const lang = process.argv[2] ?? "en";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const stops = JSON.parse(readFileSync(join(root, "content/stops.json"), "utf8")).stops;
const loc = JSON.parse(readFileSync(join(root, `locales/${lang}.json`), "utf8"));

const SIZES = {
  en: {
    planck_length: "1.6 × 10⁻³⁵ m", proton: "0.0000000000017 mm", atom: "0.1 nanometre",
    dna: "2 nanometres wide", virus: "100 nanometres", red_blood_cell: "7.5 micrometres",
    ant: "5 mm", human: "1.7 m", pyramid: "139 m tall", mount_everest: "8,849 m tall",
    earth: "12,742 km across", sun: "1.39 million km", solar_system: "9 billion km",
    milky_way: "100,000 light-years", observable_universe: "93 billion light-years",
  },
  sr: {
    planck_length: "1,6 × 10⁻³⁵ m", proton: "0,0000000000017 mm", atom: "0,1 nanometar",
    dna: "širine 2 nanometra", virus: "100 nanometara", red_blood_cell: "7,5 mikrometara",
    ant: "5 mm", human: "1,7 m", pyramid: "visine 139 m", mount_everest: "visine 8.849 m",
    earth: "prečnika 12.742 km", sun: "1,39 miliona km", solar_system: "9 milijardi km",
    milky_way: "100.000 svetlosnih godina", observable_universe: "93 milijarde svetlosnih godina",
  },
};
const TEXT = {
  en: {
    hook: "From the smallest thing<br>to the <em>whole universe</em>",
    outroSub: "140+ topics compared by size — with the honest answer to how sure we are.",
    imageWord: "Image", illustration: "Illustration",
  },
  sr: {
    hook: "Od najmanje stvari<br>do <em>celog svemira</em>",
    outroSub: "140+ tema upoređenih po veličini — uz iskren odgovor koliko smo sigurni.",
    imageWord: "Slika", illustration: "Ilustracija",
  },
};

const ids = Object.keys(SIZES.en);
const items = ids.map((id) => {
  const s = stops.find((x) => x.id === id);
  if (!s) throw new Error(`missing ${id}`);
  const key = s.i18nKey.split(".")[1];
  return {
    id,
    name: loc.stops[key].name,
    size: SIZES[lang][id],
    exp: Math.floor(Math.log10(s.sizeMeters)),
    badge: s.badge,
    img: "../public" + s.image.src,
    credit: (s.image.credit ?? "").replace(/\s+/g, " "),
  };
});
const badges = Object.fromEntries(
  ["FACT", "ESTABLISHED_THEORY", "PROBABLE_THEORY", "SPECULATIVE"].map((b) => [b, loc.badges[b]]),
);
const data = { ...TEXT[lang], items, badges, per: 1.9, outro: 3.2 };

const FPS = 30;
const framesDir = join(root, "video/out/frames-" + lang);
rmSync(framesDir, { recursive: true, force: true });
mkdirSync(framesDir, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.addInitScript((d) => { window.__DATA__ = d; }, data);
await page.goto(pathToFileURL(join(root, "video/clip.html")).href);
await page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
});
const duration = await page.evaluate(() => window.__DURATION__);
const stills = process.env.STILLS?.split(",").map(Number);
const times = stills ?? Array.from({ length: Math.round(duration * FPS) }, (_, f) => f / FPS);
const total = times.length;
for (let f = 0; f < total; f++) {
  await page.evaluate((t) => window.setTime(t), times[f]);
  await page.screenshot({ path: join(framesDir, String(f).padStart(5, "0") + ".jpg"), type: "jpeg", quality: 92 });
  if (f % 150 === 0) console.log(`frame ${f}/${total}`);
}
await browser.close();
if (stills) { console.log("stills in", framesDir); process.exit(0); }

const silent = join(root, `video/out/scale-${lang}-silent.mp4`);
const wav = join(root, "video/out/music.wav");
const out = join(root, `video/out/scale-${lang}.mp4`);
execFileSync("ffmpeg", [
  "-y", "-loglevel", "error", "-framerate", String(FPS), "-i", join(framesDir, "%05d.jpg"),
  "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "slow", silent,
]);
rmSync(framesDir, { recursive: true, force: true });
// Soundtrack (video/music.py), mixed to -14 LUFS — the level YouTube/Instagram/TikTok normalise to.
execFileSync("python3", [join(root, "video/music.py"), wav, String(duration)]);
execFileSync("ffmpeg", [
  "-y", "-loglevel", "error", "-i", silent, "-i", wav, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
  "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest", "-movflags", "+faststart", out,
]);
rmSync(silent);
rmSync(wav);
console.log("wrote", out, `(${duration.toFixed(1)} s)`);
