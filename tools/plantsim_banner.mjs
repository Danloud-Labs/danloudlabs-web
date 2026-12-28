// Renders the 16:9 banner of My Plant Simulator (app card and link previews) from the page's own art:
//   node tools/plantsim_banner.mjs   (needs Playwright; run tools/plantsim_assets.py first)
import { createRequire } from 'node:module';
import { rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const art = (n) => pathToFileURL(join(root, 'assets/apps/plantsim', `${n}.webp`)).href;
// Two pots on each side, in cells of the same width; the art's width in px at the same scale (see WIDTH in worker/plantsim.js).
const pots = (list) => list.map(([n, w]) => `<span><img src="${art(`hero/${n}`)}" style="width:${w * .72}px"></span>`).join('');
const html = `<style>*{margin:0;box-sizing:border-box}body{width:1376px;height:768px;overflow:hidden;position:relative;background:linear-gradient(#7cc6f8,#b8e6fd 45%)}
.g{position:absolute;inset:auto 0 0;height:640px;background:url(${art('scene/garden')}) center bottom/auto 100% repeat-x;-webkit-mask:linear-gradient(transparent,#000 18%)}
.l{position:absolute;left:50%;top:44px;width:640px;transform:translateX(-50%);filter:drop-shadow(0 18px 22px rgba(30,40,10,.45))}
.r{position:absolute;inset:auto 40px 96px;display:flex;align-items:flex-end}.r span{width:190px;display:flex;justify-content:center}.r span:nth-child(3){margin-left:auto}.r img{flex:none;filter:drop-shadow(0 10px 7px rgba(40,50,10,.4))}</style>
<div class=g></div><img class=l src="${art('logo')}"><div class=r>${pots([['rose', 336], ['sunflower', 244], ['orchid', 315], ['lavender', 299]])}</div>`;
const page = join(root, '.banner.html'), png = join(root, '.banner.png');
await writeFile(page, html);
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1376, height: 768 } });
await tab.goto(pathToFileURL(page).href);
await tab.screenshot({ path: png });
// Chromium encodes the WebP too, so there is nothing else to install.
const webp = await tab.evaluate(async (src) => {
    const i = new Image(); i.src = src; await i.decode();
    const c = document.createElement('canvas'); c.width = 1376; c.height = 768; c.getContext('2d').drawImage(i, 0, 0);
    return c.toDataURL('image/webp', .86).split(',')[1];
}, `data:image/png;base64,${(await tab.screenshot()).toString('base64')}`);
await writeFile(join(root, 'assets/apps/plantsim-banner.webp'), Buffer.from(webp, 'base64'));
await browser.close();
await Promise.all([rm(page), rm(png)]);
