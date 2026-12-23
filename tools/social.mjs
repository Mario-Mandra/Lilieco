// Makes the link-preview image and the phone icon from the site's own drawing, colours and font.
//   npm run social     -> assets/social-preview.png (1200 x 630), assets/icon-180.png
// Run it again after changing the name, the colours or the hero drawing.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const at = p => fileURLToPath(new URL('../' + p, import.meta.url));
const NAME = 'PathSense';
const LINES = ['Modul pentru bastonul alb', 'White cane module'];

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
await page.goto(new URL('../index.html', import.meta.url).href);
await page.evaluate(({ NAME, LINES }) => {
  const scene = document.getElementById('scene');
  scene.querySelectorAll('text, rect[rx="22"]').forEach(e => e.remove());
  scene.style.cssText = 'position:absolute;right:0;bottom:0;width:760px;height:auto;overflow:visible';
  const mark = document.querySelector('.brand svg');
  mark.style.cssText = 'width:52px;height:74px';
  const text = document.createElement('div');
  text.style.cssText = 'position:absolute;left:64px;top:64px;font-size:32px;line-height:1.35';
  text.innerHTML = `<h1 style="font-size:84px;margin:22px 0 20px">${NAME}</h1>${LINES.map(l => `<p style="margin:0">${l}</p>`).join('')}`;
  text.prepend(mark);
  document.body.replaceChildren(scene, text);
  document.body.style.cssText = 'position:relative;width:1200px;height:630px;overflow:hidden';
}, { NAME, LINES });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: at('assets/social-preview.png') });
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(`<body style="margin:0;background:#12303a">${readFileSync(at('assets/favicon.svg'), 'utf8').replace('<svg', '<svg width="180" height="180" style="display:block"')}`);
await page.screenshot({ path: at('assets/icon-180.png') });
await browser.close();
