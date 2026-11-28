/* Builds the Kyrgyz and English home pages (/ky/ and /en/) from index.html.
   index.html is the Russian source. It translates itself in the browser from the URL,
   so we open it at each language URL and save the translated HTML for crawlers.
   Run: node tools/build-lang.cjs   (needs Playwright) */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let source = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

(async () => {
  const browser = await chromium.launch();
  // Keep the static Russian FAQ structured data identical to the FAQ visible on the page.
  {
    const page = await browser.newPage();
    await page.route('**/*', (route) => {
      const u = new URL(route.request().url());
      if (u.hostname === 'local.test' && u.pathname === '/') return route.fulfill({ status: 200, contentType: 'text/html', body: source });
      return route.abort();
    });
    await page.goto('http://local.test/', { waitUntil: 'load' });
    await page.waitForTimeout(500);
    const ld = await page.evaluate(() => document.getElementById('ld-faq').textContent);
    const f = path.join(root, 'index.html');
    let cur = fs.readFileSync(f, 'utf8');
    cur = cur.replace(/(<script type="application\/ld\+json" id="ld-faq">)[\s\S]*?(<\/script>)/, (m, a, b) => a + '\n' + ld + '\n' + b);
    fs.writeFileSync(f, cur);
    source = cur;
    await page.close();
  }
  for (const lang of ['ky', 'en']) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.addInitScript(() => { window.__prerender = true; });
    await page.route('**/*', (route) => {
      const u = new URL(route.request().url());
      if (u.hostname === 'local.test' && u.pathname === '/' + lang + '/') {
        return route.fulfill({ status: 200, contentType: 'text/html', body: source });
      }
      return route.abort();
    });
    await page.goto('http://local.test/' + lang + '/', { waitUntil: 'load' });
    await page.waitForTimeout(800);
    let html = await page.content();
    // Drop state that only exists because JavaScript ran in this browser.
    html = html.replace(/<html([^>]*)>/, (m, attrs) => '<html' + attrs.replace(/\s+data-theme="[^"]*"/, '') + '>');
    html = html.replace(/(<h1[^>]*id="hero-h1"[^>]*?)\s+style="[^"]*"/, '$1');
    fs.mkdirSync(path.join(root, lang), { recursive: true });
    fs.writeFileSync(path.join(root, lang, 'index.html'), html);
    console.log('wrote', lang + '/index.html', html.length, 'bytes');
    await page.close();
  }
  await browser.close();
})();
