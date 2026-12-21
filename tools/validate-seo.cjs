/* SEO validator for www.geo.getforce.org.
   Usage: node tools/validate-seo.cjs [baseUrl]
   Default base is the live site. Use a local static server URL to check before deploying.
   Checks every URL in sitemap.xml: HTTP 200, no redirect, self canonical, no noindex, one H1,
   title and description length, hreflang reciprocity and x-default, Open Graph and Twitter tags,
   JSON-LD validity, FAQ schema matching visible text, image dimensions. Exit code 1 on any failure. */
const base = (process.argv[2] || 'https://www.geo.getforce.org').replace(/\/$/, '');
const SITE = 'https://www.geo.getforce.org';
const fails = [], warns = [];
const fail = (u, m) => fails.push(u + ' — ' + m);
const warn = (u, m) => warns.push(u + ' — ' + m);
const toBase = (u) => base + new URL(u).pathname;
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'");
const text = (h) => decode(h.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));

(async () => {
  const get = (u, opts = {}) => fetch(u, { redirect: 'manual', headers: { 'User-Agent': 'Googlebot-validate' }, ...opts });
  // robots.txt
  const robots = await (await get(base + '/robots.txt')).text();
  if (!/^Sitemap:\s*https:\/\/www\.geo\.getforce\.org\/sitemap\.xml\s*$/mi.test(robots)) fail('robots.txt', 'missing absolute Sitemap line');
  if (/^User-agent:\s*(\*|Googlebot|Bingbot)\s*\n(?:(?!User-agent)[^\n]*\n)*?Disallow:\s*\/\s*$/mi.test(robots)) fail('robots.txt', 'blocks the whole site for a main crawler');
  if (/Disallow:\s*\/.*\.(css|js)/i.test(robots)) fail('robots.txt', 'blocks css or js');

  const xml = await (await get(base + '/sitemap.xml')).text();
  const blocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  const pages = new Map();
  for (const b of blocks) {
    const loc = b.match(/<loc>(.*?)<\/loc>/)[1];
    const alts = [...b.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]);
    pages.set(loc, alts);
  }
  console.log('sitemap URLs:', pages.size);

  const info = {};
  for (const [loc, alts] of pages) {
    const u = toBase(loc);
    const res = await get(u);
    if (res.status !== 200) { fail(loc, 'HTTP ' + res.status + (res.headers.get('location') ? ' -> ' + res.headers.get('location') : '')); continue; }
    const xr = res.headers.get('x-robots-tag') || '';
    if (/noindex/i.test(xr)) fail(loc, 'X-Robots-Tag noindex');
    const html = await res.text();
    const rm = html.match(/<meta[^>]+name=["']robots["'][^>]*content=["']([^"']*)["']/i);
    if (rm && /noindex/i.test(rm[1])) fail(loc, 'meta robots noindex');
    const canon = (html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) || [])[1];
    if (canon !== loc) fail(loc, 'canonical is ' + canon);
    const h1 = (html.match(/<h1[\s>]/gi) || []).length;
    if (h1 !== 1) fail(loc, h1 + ' <h1> elements');
    const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').trim();
    const desc = decode((html.match(/<meta[^>]+name=["']description["'][^>]*content=["']([^"']*)["']/i) || [])[1] || '');
    if (!title) fail(loc, 'no title'); else if (title.length < 45 || title.length > 65) warn(loc, 'title length ' + title.length + ': ' + title);
    if (!desc) fail(loc, 'no meta description'); else if (desc.length < 130 || desc.length > 165) warn(loc, 'description length ' + desc.length);
    for (const p of ['og:title', 'og:description', 'og:image', 'og:url']) if (!new RegExp('property=["\']' + p + '["\']', 'i').test(html)) fail(loc, 'missing ' + p);
    for (const p of ['twitter:card', 'twitter:title', 'twitter:description']) if (!new RegExp('name=["\']' + p + '["\']', 'i').test(html)) warn(loc, 'missing ' + p);
    const lang = (html.match(/<html[^>]*lang=["']([^"']+)["']/i) || [])[1];
    // hreflang on page
    const hl = [...html.matchAll(/<link[^>]+rel=["']alternate["'][^>]*hreflang=["']([^"']+)["'][^>]*href=["']([^"']+)["']/gi)].map((m) => [m[1], m[2]]);
    const hlMap = Object.fromEntries(hl);
    const self = alts.find(([, h]) => h === loc);
    if (!self) fail(loc, 'not in its own hreflang set');
    else if (hlMap[self[0]] !== loc) fail(loc, 'page hreflang for ' + self[0] + ' is not self');
    if (!hlMap['x-default']) fail(loc, 'no x-default');
    for (const [l, h] of alts) if (l !== 'x-default' && hlMap[l] !== h) fail(loc, 'hreflang ' + l + ' differs from sitemap');
    // JSON-LD
    const lds = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    const vis = text(html);
    for (const raw of lds) {
      let d; try { d = JSON.parse(raw); } catch { fail(loc, 'invalid JSON-LD'); continue; }
      const arr = Array.isArray(d) ? d : [d];
      for (const o of arr) if (o['@type'] === 'FAQPage') for (const q of o.mainEntity || []) {
        const name = q.name; const ans = (q.acceptedAnswer || {}).text || '';
        if (!vis.includes(name.slice(0, 40))) fail(loc, 'FAQ schema question not visible: ' + name.slice(0, 40));
        if (!vis.includes(ans.slice(0, 40))) fail(loc, 'FAQ schema answer not visible: ' + name.slice(0, 30));
      }
    }
    // images
    const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
    for (const t of imgs) { if (!/\bwidth=/.test(t) || !/\bheight=/.test(t)) warn(loc, 'img without width/height: ' + t.slice(0, 70)); if (!/\balt=/.test(t)) warn(loc, 'img without alt'); }
    info[loc] = { lang, title: title.length, desc: desc.length, h1, hl: hl.length };
  }
  // reciprocity
  for (const [loc, alts] of pages) for (const [l, h] of alts) {
    if (h === loc || !pages.has(h)) continue;
    const back = pages.get(h).some(([, x]) => x === loc);
    if (!back) fail(loc, 'hreflang ' + l + ' -> ' + h + ' is not reciprocal');
  }
  console.log(JSON.stringify(info, null, 1).slice(0, 0));
  console.log('\nFAILURES (' + fails.length + ')'); fails.forEach((f) => console.log('  ✕ ' + f));
  console.log('\nWARNINGS (' + warns.length + ')'); warns.forEach((w) => console.log('  ! ' + w));
  process.exit(fails.length ? 1 : 0);
})();
