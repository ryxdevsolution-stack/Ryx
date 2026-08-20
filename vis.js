const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:3000/portfolio', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2500);
  for (let y = 0; y < 9000; y += 400) {
    await p.evaluate(v => window.scrollTo(0, v), y);
    await p.waitForTimeout(220);
  }
  await p.waitForTimeout(1200);
  const r = await p.evaluate(() =>
    [...document.querySelectorAll('article')].map(a => {
      const h = a.querySelector('h3');
      const box = a.getBoundingClientRect();
      let op = 1, n = a;
      while (n && n !== document.body) {
        const o = parseFloat(getComputedStyle(n).opacity);
        if (!isNaN(o)) op = Math.min(op, o);
        n = n.parentElement;
      }
      return {
        name: h ? h.textContent.replace(/—.*/, '').trim() : '?',
        w: Math.round(box.width), h: Math.round(box.height),
        opacity: +op.toFixed(2),
        visible: op > 0.05 && box.width > 0 && box.height > 0,
      };
    })
  );
  console.log('after scrolling the full page:');
  r.forEach((c, i) => console.log(
    '  ' + String(i + 1).padStart(2) + '. ' + c.name.padEnd(22) +
    c.w + 'x' + c.h + '  opacity ' + c.opacity + '  ' + (c.visible ? 'VISIBLE' : '*** HIDDEN ***')));
  console.log('  page height:', await p.evaluate(() => document.body.scrollHeight));
  await b.close();
})();
