/**
 * Renders public/og-image.svg to public/og-image.jpg at 1200x630.
 *
 * Rendered through Chromium rather than a raw SVG rasteriser so the Geist webfont
 * actually loads — librsvg would silently fall back to a system sans and the card
 * would not match the site.
 *
 * Usage: npm run og
 *
 * playwright and sharp are devDependencies. The Chromium binary is a separate
 * download, so on a fresh clone run `npx playwright install chromium` first —
 * the script says so explicitly rather than failing with a raw launch error.
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const sharp = require('sharp');

const ROOT = path.join(__dirname, '..');
const SVG = path.join(ROOT, 'public', 'og-image.svg');
const OUT = path.join(ROOT, 'public', 'og-image.jpg');
const LOGO_SRC = path.join(ROOT, 'public', 'RYX_Logo.png');
const LOGO_MARK = path.join(ROOT, 'public', 'ryx-logo-mark.png');

(async () => {
  // RYX_Logo.png carries transparent padding, which would inset the mark off the
  // card's 80px text margin. Derive a tight-cropped copy so the SVG can position it
  // by its true bounds. Regenerated every run so it cannot drift from the source.
  //
  // Capped at 320px wide: the card renders it into a 128x150 box at 2x DPR, so
  // anything beyond ~300px is dead weight shipped in public/.
  const info = await sharp(LOGO_SRC)
    .trim()
    .resize({ width: 320, withoutEnlargement: true })
    .png({ compressionLevel: 9, palette: true })
    .toFile(LOGO_MARK);
  console.log(`ryx-logo-mark.png — ${info.width}x${info.height}, ${(info.size / 1024).toFixed(0)}KB`);

  const svg = fs.readFileSync(SVG, 'utf-8');
  let browser;
  try {
    browser = await chromium.launch();
  } catch (err) {
    console.error(
      '\nCould not launch Chromium. Install the browser binary first:\n' +
      '  npx playwright install chromium\n'
    );
    throw err;
  }
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 2,
  });
  // Written into public/ and loaded over file:// so the SVG's relative asset paths
  // (RYX_Logo.png) resolve exactly as they would when served from the site root.
  const shell = path.join(ROOT, 'public', '.og-render.html');
  fs.writeFileSync(shell, `<!doctype html><html><head>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;600;800&display=block" rel="stylesheet">
    <style>html,body{margin:0;padding:0;background:#05080C}svg{display:block}</style>
  </head><body>${svg}</body></html>`);
  await page.goto(`file://${shell}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);

  const buf = await page.screenshot({ type: 'png' });
  await browser.close();
  fs.unlinkSync(shell);

  await sharp(buf).resize(1200, 630).jpeg({ quality: 90, chromaSubsampling: '4:4:4' }).toFile(OUT);
  const { size } = fs.statSync(OUT);
  console.log(`og-image.jpg written — ${(size / 1024).toFixed(0)}KB`);
})();
