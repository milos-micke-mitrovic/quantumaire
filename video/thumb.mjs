// Render a 1280×720 YouTube thumbnail: node video/thumb.mjs video/thumb-wide.html video/out/x.jpg
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
const [src, out] = process.argv.slice(2);
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto(pathToFileURL(src).href);
await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
await p.screenshot({ path: out, type: "jpeg", quality: 92 });
await b.close();
