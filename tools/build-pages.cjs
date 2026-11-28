/* Builds the three service pages in Russian, English and Kyrgyz, plus sitemap.xml.
   Styles are copied from index.html so the pages stay in step with the home page.
   Run: node tools/build-pages.cjs */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const C = require('./content-pages.cjs');
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const SITE = 'https://seo.getforce.org';
const TODAY = '2026-11-28';

const css = home.match(/<style>([\s\S]*?:root\{[\s\S]*?)<\/style>/)[1];
const themeInit = home.match(/<script>\(function\(\)\{var t;try\{t=localStorage\.getItem\('seo_getforce_theme'\)[\s\S]*?<\/script>/)[0];
const fav = home.match(/<link rel="icon"[^>]*>/)[0];
const header = home.match(/<header class="site">[\s\S]*?<\/header>/)[0];
const themeBtn = header.match(/<button type="button" class="theme-toggle"[\s\S]*?<\/button>/)[0];
const adminLink = header.match(/<a class="admin-link"[\s\S]*?<\/a>/)[0];

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SLUGS = Object.keys(C.pages);
const LANGS = ['ru', 'ky', 'en'];
const pageUrl = (lang, slug) => SITE + C.ui[lang].prefix + '/' + slug + '/';
const homeUrl = (lang) => SITE + (C.ui[lang].prefix || '') + '/';
const wa = (text) => 'https://wa.me/996700264555?text=' + encodeURIComponent(text);

const EXTRA_CSS = `
.pg-crumb{font-size:14px;color:var(--muted);margin-bottom:18px}.pg-crumb a{text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--line)}
.pg-hero{display:grid;grid-template-columns:1.15fr .85fr;gap:48px;align-items:start}
.pg-hero h1{font-size:clamp(28px,3.4vw,44px);margin:18px 0 18px}
.pg-hero .lead{color:var(--muted);font-size:18.5px;line-height:1.65;margin-bottom:26px}
.pg-cta{display:flex;gap:14px;flex-wrap:wrap;align-items:center}
.glance{background:var(--surface);border-radius:20px;box-shadow:var(--shadow);padding:26px 28px}
.glance h2{font-size:15px;font-family:var(--body);text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin-bottom:12px}
.glance dl{display:grid;gap:14px;margin:0}
.glance dt{font-size:12.5px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--brand)}
.glance dd{margin:2px 0 0;font-size:15.5px;line-height:1.5}
.pg-sec h2{margin-bottom:16px}
.pg-sec p{color:var(--muted);font-size:17.5px;line-height:1.7;max-width:46em}
.pg-sec .note{margin-top:14px;font-size:15px;background:var(--surface-2);border-radius:12px;padding:12px 16px;max-width:46em}
.pg-sec ul{list-style:none;padding:0;display:grid;gap:12px;max-width:46em}
.pg-sec li{position:relative;padding-left:28px;font-size:17px;line-height:1.55}
.pg-sec li::before{content:"";position:absolute;left:2px;top:.45em;width:12px;height:7px;border-left:2.5px solid var(--brand);border-bottom:2.5px solid var(--brand);transform:rotate(-45deg)}
.steps{display:grid;grid-template-columns:repeat(2,1fr);gap:18px;counter-reset:s}
.step{background:var(--surface);border-radius:18px;box-shadow:var(--shadow-sm);padding:22px 24px;counter-increment:s}
.step h3{font-size:18px;margin-bottom:6px}.step h3::before{content:counter(s);display:inline-flex;width:28px;height:28px;border-radius:50%;background:var(--cta);color:var(--on-cta);font-weight:800;font-size:14px;align-items:center;justify-content:center;margin-right:10px}
.step p{font-size:15.5px;color:var(--muted);line-height:1.6;max-width:none}
.pg-links{display:flex;gap:18px;flex-wrap:wrap;margin-top:16px;font-weight:700}.pg-links a{color:var(--brand);text-decoration:underline;text-underline-offset:5px}
.related{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
.rel-card{background:var(--surface);border-radius:18px;box-shadow:var(--shadow-sm);padding:22px 24px;display:block}
.rel-card:hover{box-shadow:var(--shadow)}.rel-card b{display:block;font-size:18px;margin-bottom:4px}.rel-card span{color:var(--muted);font-size:15px}
.faq-list{display:grid;gap:10px;max-width:860px}
@media (max-width:900px){.pg-hero{grid-template-columns:1fr;gap:28px}.steps,.related{grid-template-columns:1fr}}
`;

function headerHtml(lang, slug) {
  const u = C.ui[lang];
  const langLinks = LANGS.map((l) => {
    const href = slug ? pageUrl(l, slug) : homeUrl(l);
    return `<a href="${href.replace(SITE, '')}" hreflang="${l}"${l === lang ? ' class="active"' : ''}>${l.toUpperCase()}</a>`;
  }).join('\n        ');
  const nav = u.nav.map(([t, h]) => `<a href="${u.prefix}/${h}">${esc(t)}</a>`).join('\n      ');
  return `<header class="site">
  <div class="wrap">
    <a href="${u.prefix}/" class="brand"><span class="dot">G</span>GetForce <small>SEO</small></a>
    <nav class="nav-links">
      ${nav}
    </nav>
    <div class="header-right">
      <div class="langs" role="group" aria-label="Language">
        ${langLinks}
      </div>
      ${themeBtn}
      ${adminLink}
      <a class="btn primary" href="${wa('Hi! I\'d like an SEO/GEO audit for my business.')}">${esc(u.cta)}</a>
    </div>
  </div>
</header>`;
}

function render(lang, slug) {
  const u = C.ui[lang];
  const pg = C.pages[slug];
  const t = pg[lang];
  const url = pageUrl(lang, slug);
  const alternates = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${pageUrl(l, slug)}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${pageUrl('ru', slug)}">`;
  const glance = t.glance.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
  const sections = t.sections.map((s) => {
    let body = '';
    if (s.p) body += `<p>${esc(s.p)}</p>`;
    if (s.note) body += `<p class="note">${esc(s.note)}</p>`;
    if (s.ul) body += `<ul>${s.ul.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    if (s.steps) body += `<div class="steps">${s.steps.map(([h, p]) => `<div class="step"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>`;
    if (s.proof) body += `<div class="pg-links"><a href="${u.prefix}/#proof">${esc(u.proof)} →</a></div>`;
    if (s.scan) body += `<div class="pg-links"><a href="${u.prefix}/#scan">${esc(u.scan)} →</a><a href="${wa(u.miniText)}">${esc(u.mini)} →</a></div>`;
    return `<section class="wrap pg-sec"><h2>${esc(s.h2)}</h2>${body}</section>`;
  }).join('\n  ');
  const faq = t.faq.map(([q, a]) => `<details class="faq-item"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
  const related = SLUGS.filter((s) => s !== slug).map((s) => {
    const idx = SLUGS.indexOf(s);
    return `<a class="rel-card" href="${C.ui[lang].prefix}/${s}/"><b>${esc(C.pages[s][lang].crumb)}</b><span>${esc(C.pages[s][lang].desc.split('. ')[0].replace(/\.$/, ''))}.</span></a>`;
  }).join('');
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: u.home, item: homeUrl(lang) },
      { '@type': 'ListItem', position: 2, name: t.crumb, item: url } ] },
    { '@context': 'https://schema.org', '@type': 'Service', name: t.crumb, description: t.desc, url,
      provider: { '@type': 'Organization', name: 'GetForce SEO', url: SITE + '/' },
      areaServed: { '@type': 'Country', name: 'Kyrgyzstan' },
      offers: { '@type': 'Offer', price: pg.price.price, priceCurrency: 'USD', name: pg.price.name } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  ].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  const footerLinks = SLUGS.map((s, i) => `<a href="${u.prefix}/${s}/">${esc(u.footerLinks[i])}</a>`).join('');
  return `<!doctype html>
<html lang="${u.lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${url}">
${alternates}
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="https://getforce.org/og-image.png">
<meta name="twitter:card" content="summary_large_image">
${fav}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
${ld}
${themeInit}
<style>${css}${EXTRA_CSS}</style>
</head>
<body>
<div class="read-progress" id="read-progress" aria-hidden="true"></div>
${headerHtml(lang, slug)}
<main>
  <section class="wrap" style="padding-block:40px 24px">
    <nav class="pg-crumb" aria-label="Breadcrumb"><a href="${u.prefix}/">${esc(u.home)}</a> / ${esc(t.crumb)}</nav>
    <div class="pg-hero">
      <div>
        <span class="eyebrow">${esc(t.eyebrow)}</span>
        <h1>${esc(t.h1)}</h1>
        <p class="lead">${esc(t.lead)}</p>
        <div class="pg-cta">
          <a class="btn primary" href="${wa(u.miniText)}">${esc(u.mini)}</a>
          <a class="link-arrow" href="${u.prefix}/#scan">${esc(u.scan)} →</a>
        </div>
      </div>
      <aside class="glance"><h2>${esc(u.glance)}</h2><dl>${glance}</dl></aside>
    </div>
  </section>
  ${sections}
  <section class="wrap pg-sec"><h2>${esc(u.faq)}</h2><div class="faq-list">${faq}</div></section>
  <section class="wrap pg-sec"><h2>${esc(u.related)}</h2><div class="related">${related}</div></section>
  <section class="final wrap">
    <h2>${esc(u.finalH)}</h2>
    <p>${esc(u.finalP)}</p>
    <a class="btn primary" href="${wa(u.miniText)}">${esc(u.finalBtn)}</a>
  </section>
</main>
<footer>
  <div class="wrap footer-grid">
    <div>${esc(u.by)} <a href="https://getforce.org/">GetForce</a></div>
    <div><a href="mailto:info@getforce.org">info@getforce.org</a> · <a href="https://wa.me/996700264555">WhatsApp</a></div>
  </div>
  <div class="wrap foot-links">${footerLinks}</div>
</footer>
<script>(function(){var r=document.getElementById('read-progress');if(r){var u=function(){var h=document.documentElement.scrollHeight-innerHeight;r.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'};addEventListener('scroll',u,{passive:true});addEventListener('resize',u);u()}})();
(function(){var b=document.getElementById('theme-toggle');if(!b)return;function sync(){b.setAttribute('aria-pressed',document.documentElement.getAttribute('data-theme')==='dark')}sync();b.addEventListener('click',function(){var n=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem('seo_getforce_theme',n)}catch(e){}sync()})})();</script>
</body>
</html>
`;
}

for (const slug of SLUGS) for (const lang of LANGS) {
  const dir = path.join(root, C.ui[lang].prefix.replace(/^\//, ''), slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), render(lang, slug));
}

// sitemap with language alternates
const groups = [{ urls: LANGS.map((l) => homeUrl(l)), x: 'ru' }].concat(SLUGS.map((s) => ({ urls: LANGS.map((l) => pageUrl(l, s)) })));
let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
for (const g of groups) for (const url of g.urls) {
  xml += `  <url>\n    <loc>${url}</loc>\n    <lastmod>${TODAY}</lastmod>\n`;
  LANGS.forEach((l, i) => { xml += `    <xhtml:link rel="alternate" hreflang="${l}" href="${g.urls[i]}"/>\n`; });
  xml += `    <xhtml:link rel="alternate" hreflang="x-default" href="${g.urls[0]}"/>\n  </url>\n`;
}
xml += '</urlset>\n';
fs.writeFileSync(path.join(root, 'sitemap.xml'), xml);
console.log('built', SLUGS.length * LANGS.length, 'pages and sitemap with', groups.length * 3, 'URLs');
