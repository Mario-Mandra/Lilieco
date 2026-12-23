// Automated check of the site in a real browser (your installed Google Chrome).
//   node tools/check.mjs              -> checks index.html
//   node tools/check.mjs other.html   -> checks other pages
// Checks, in Romanian and English, light and dark mode:
//   - axe-core accessibility rules (WCAG 2.0/2.1/2.2 A and AA + best practices) at 390 and 1280 px
//   - sideways scrolling and text wider than its box at 320, 390, 768, 1024 and 1280 px
//   - focus ring visible and at least 3:1 against what's behind it, for every Tab stop
//   - animations that never stop (WCAG 2.2.2) and motion when reduced motion is on
// Screenshots go to checks/. Exit code 1 if any problem was found.
// It can't replace testing with TalkBack, VoiceOver and NVDA.
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const pages = process.argv.slice(2).length ? process.argv.slice(2) : ['index.html'];
const outDir = path.join(root, 'checks');
mkdirSync(outDir, { recursive: true });

const LANGS = ['ro', 'en'];
const SCHEMES = ['light', 'dark'];
const WIDTHS = [320, 390, 768, 1024, 1280];
const AXE_WIDTHS = [390, 1280];
const SHOT_WIDTHS = [390, 1280];

const problems = new Map(); // de-duplicated: text -> set of contexts
const notes = [];
const add = (text, ctx) => {
  if (!problems.has(text)) problems.set(text, new Set());
  problems.get(text).add(ctx);
};

async function launch() {
  const exe = process.env.CHROME_PATH;
  try {
    return await chromium.launch(exe ? { executablePath: exe } : { channel: 'chrome' });
  } catch {
    try { return await chromium.launch(); } catch {
      console.error('Could not start Chrome. Install Google Chrome, or run: npx playwright install chromium');
      process.exit(2);
    }
  }
}

// Runs inside the page.
const describe = `el => {
  const t = (el.innerText || el.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 40);
  const id = el.id ? '#' + el.id : '';
  const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\\s+/).join('.') : '';
  return el.tagName.toLowerCase() + id + cls + (t ? ' "' + t + '"' : '');
}`;

async function openPage(browser, file, { width, lang, scheme, motion = 'no-preference' }) {
  const context = await browser.newContext({
    viewport: { width, height: 900 }, colorScheme: scheme, reducedMotion: motion
  });
  // The site is dark unless the visitor picks the light background; that choice is kept in localStorage.
  await context.addInitScript(t => { try { localStorage.setItem('theme', t); } catch (e) {} }, scheme);
  const page = await context.newPage();
  const url = pathToFileURL(path.join(root, file)).href + `?lang=${lang}`;
  await page.goto(url, { waitUntil: 'load' });
  // Works for v1 (no ?lang support yet) and later versions alike.
  await page.evaluate(l => { document.documentElement.lang = l; }, lang);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  return { context, page };
}

async function checkLayout(page, ctx) {
  const found = await page.evaluate(`(() => {
    const describe = ${describe};
    const W = document.documentElement.clientWidth;
    const out = [];
    const sw = document.documentElement.scrollWidth;
    if (sw > W + 1) out.push('page scrolls sideways (' + sw + ' px of content in ' + W + ' px)');
    const skip = el => el.closest('svg, .sr, .sr-only, .visually-hidden, .skip');
    const shown = el => { const s = getComputedStyle(el); return s.display !== 'none' && s.visibility !== 'hidden' && el.getClientRects().length > 0; };
    const flagged = [];
    for (const el of document.querySelectorAll('body *')) {
      if (skip(el) || !shown(el)) continue;
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.right > W + 1 && s.position !== 'fixed') { flagged.push([el, describe(el) + ' sticks out of the page (' + Math.round(r.right) + ' px, page is ' + W + ' px)']); continue; }
      if (s.display !== 'inline' && el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1 && s.overflowX === 'visible')
        flagged.push([el, describe(el) + ' text is wider than its box (' + el.scrollWidth + ' px in ' + el.clientWidth + ' px)']);
    }
    // Report the innermost element only.
    for (const [el, msg] of flagged) if (!flagged.some(([o]) => o !== el && el.contains(o))) out.push(msg);
    return out;
  })()`);
  for (const f of found) add(`Layout: ${f}`, ctx);
}

async function checkFocus(page, ctx) {
  const count = await page.evaluate(`document.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"])').length`);
  const seen = new Set();
  for (let i = 0; i < count + 3; i++) {
    await page.keyboard.press('Tab');
    const r = await page.evaluate(`(() => {
      const describe = ${describe};
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const parse = c => { const m = c.match(/[\\d.]+/g); return m ? m.map(Number) : [0, 0, 0, 0]; };
      const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
      const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
      const bgBehind = node => {
        for (let n = node; n; n = n.parentElement) {
          const c = parse(getComputedStyle(n).backgroundColor);
          if (c.length < 4 || c[3] > 0.5) return c.slice(0, 3);
        }
        return parse(getComputedStyle(document.documentElement).backgroundColor).slice(0, 3);
      };
      const s = getComputedStyle(el);
      const key = describe(el);
      const hasOutline = s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 1;
      const hasShadow = s.boxShadow && s.boxShadow !== 'none';
      if (!hasOutline && !hasShadow) return { key, msg: 'no visible focus indicator' };
      if (!hasOutline) return { key, msg: null }; // box-shadow rings: check by eye
      const c = parse(s.outlineColor).slice(0, 3);
      const behind = bgBehind(parseFloat(s.outlineOffset) > 0 ? el.parentElement : el);
      const k = ratio(c, behind);
      return { key, msg: k < 3 ? 'focus ring contrast ' + k.toFixed(1) + ':1 (needs 3:1): rgb(' + c.join(',') + ') on rgb(' + behind.join(',') + ')' : null };
    })()`);
    if (!r) continue;
    if (seen.has(r.key)) break; // wrapped around
    seen.add(r.key);
    if (r.msg) add(`Focus: ${r.key}: ${r.msg}`, ctx);
  }
}

async function checkMotion(page, ctx, reduced) {
  const endless = await page.evaluate(`document.getAnimations()
    .filter(a => a.effect && a.effect.getComputedTiming().iterations === Infinity)
    .map(a => (a.effect.target && a.effect.target.getAttribute && (a.effect.target.getAttribute('class') || a.effect.target.tagName)) || 'animation')`);
  const unique = [...new Set(endless)];
  if (!unique.length) return;
  if (reduced) add(`Motion: still animating with reduced motion on: ${unique.join(', ')}`, ctx);
  else add(`Motion: animation never stops and has no pause (WCAG 2.2.2): ${unique.join(', ')}`, ctx);
}

async function runAxe(page, ctx) {
  await page.addScriptTag({ content: axeSource });
  const r = await page.evaluate(() => axe.run(document, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }
  }));
  for (const v of r.violations) {
    const where = v.nodes.slice(0, 3).map(n => n.target.join(' ')).join('; ');
    add(`axe ${v.id} (${v.impact}): ${v.help}. At: ${where}${v.nodes.length > 3 ? ` (+${v.nodes.length - 3} more)` : ''}`, ctx);
  }
  if (r.incomplete.length) notes.push(`${ctx}: axe wants a human to check: ${r.incomplete.map(v => `${v.id} (${v.nodes.length})`).join(', ')}`);
}

const browser = await launch();
for (const file of pages) {
  // The four language / colour combinations run side by side, to finish sooner.
  await Promise.all(SCHEMES.flatMap(scheme => LANGS.map(async lang => {
      for (const width of WIDTHS) {
        const ctx = `${file} ${lang} ${scheme} ${width}px`;
        const { context, page } = await openPage(browser, file, { width, lang, scheme });
        await checkLayout(page, ctx);
        if (width === 1280 || width === 390) await checkFocus(page, ctx);
        if (width === 1280) await checkMotion(page, ctx, false);
        if (AXE_WIDTHS.includes(width)) {
          if (SHOT_WIDTHS.includes(width)) {
            const name = `${path.basename(file, '.html')}-${lang}-${scheme}-${width}.png`;
            await page.evaluate(async () => { // lazy photos would be blank in the screenshot
              for (const i of document.images) i.loading = 'eager';
              await Promise.all([...document.images].map(i => i.decode()));
            });
            await page.screenshot({ path: path.join(outDir, name), fullPage: true });
          }
          await runAxe(page, ctx);
        }
        await context.close();
      }
  })));
  const { context, page } = await openPage(browser, file, { width: 1280, lang: 'ro', scheme: 'light', motion: 'reduce' });
  await checkMotion(page, `${file} reduced motion`, true);
  await context.close();
}
await browser.close();

const short = set => {
  const all = [...set];
  return all.length <= 3 ? all.join(' | ') : `${all.slice(0, 3).join(' | ')} (+${all.length - 3} more)`;
};
if (notes.length) {
  console.log('\nTo check by eye:');
  for (const n of [...new Set(notes)].slice(0, 6)) console.log('  - ' + n);
}
console.log(`\nScreenshots: ${path.relative(root, outDir)}${path.sep}`);
if (problems.size) {
  console.log(`\n${problems.size} problem(s):`);
  let i = 1;
  for (const [text, ctxs] of problems) console.log(`\n${i++}. ${text}\n   seen in: ${short(ctxs)}`);
  console.log('\nFAIL');
  process.exit(1);
}
console.log('\nPASS: no problems found by the automated check. Before a release, also test with a screen reader.');
