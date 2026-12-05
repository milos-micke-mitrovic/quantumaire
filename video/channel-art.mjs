// YouTube channel art: banner 2560×1440 (text inside the 1546×423 safe area) and an 800×800 avatar.
//   node video/channel-art.mjs  → video/out/channel/{banner,avatar}.png
import { chromium } from "playwright";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const img = (p) => pathToFileURL(join(root, "public", p)).href;
const fonts = `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Space+Grotesk:wght@700&display=block" rel="stylesheet">`;
const banner = `<!doctype html><html><head><meta charset="utf-8">${fonts}<style>
*{margin:0;box-sizing:border-box}body{width:2560px;height:1440px;overflow:hidden;color:#e0f2fe;font-family:Inter,sans-serif;
background:#03030a url(${img("images/hero-deep-field.webp")}) center/cover}
.shade{position:absolute;inset:0;background:radial-gradient(ellipse 60% 45% at 50% 50%,rgba(3,3,10,.82),rgba(3,3,10,.35) 70%,rgba(3,3,10,.15))}
.safe{position:absolute;left:507px;top:508px;width:1546px;height:423px;display:flex;align-items:center;justify-content:center;gap:56px}
.safe img{width:230px;height:230px}h1{font-family:"Space Grotesk";font-size:124px;letter-spacing:-.02em;line-height:1}
p{margin-top:22px;font-size:44px;opacity:.88}em{font-style:normal;background:linear-gradient(135deg,#7c5cff,#c084fc,#f0abfc);-webkit-background-clip:text;color:transparent}
</style></head><body><div class="shade"></div><div class="safe"><img src="${img("logo.svg")}"><div>
<h1>Quantumaire</h1><p>From the Planck length to the <em>whole universe</em></p></div></div></body></html>`;
const avatar = `<!doctype html><html><head><meta charset="utf-8"><style>*{margin:0}body{width:800px;height:800px;display:grid;place-items:center;
background:radial-gradient(circle at 50% 40%,#1a1245,#0a0a1f 60%,#03030a)}img{width:560px;height:560px}</style></head>
<body><img src="${img("logo.svg")}"></body></html>`;

const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
for (const [name, html, w, h] of [["banner", banner, 2560, 1440], ["avatar", avatar, 800, 800]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto("file://" + join(root, "video/clip.html")); // file:// origin so local images load
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(root, `video/out/channel/${name}.png`) });
  await page.close();
}
await browser.close();
console.log("wrote video/out/channel/banner.png, avatar.png");
