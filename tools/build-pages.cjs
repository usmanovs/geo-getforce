/* Builds the three service pages in Russian, English and Kyrgyz, plus sitemap.xml.
   Styles are copied from index.html so the pages stay in step with the home page.
   Run: node tools/build-pages.cjs */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const C = require('./content-pages.cjs');
const X = require('./content-ky.cjs');
const { verificationTags } = require('./apply-config.cjs');
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const SITE = 'https://www.geo.getforce.org';
const TODAY = '2026-12-21';
const ORG = require('./organization.json');
const ORG_REF = { '@type': ORG['@type'], '@id': ORG['@id'], name: ORG.name, url: ORG.url };
const COURSE_START = '2027-01-09';
const COURSE_END = '2027-01-24'; // 3 weeks of weekends

const css = home.match(/<style>([\s\S]*?:root\{[\s\S]*?)<\/style>/)[1];
const themeInit = home.match(/<script>\(function\(\)\{var t;try\{t=localStorage\.getItem\('seo_getforce_theme'\)[\s\S]*?<\/script>/)[0];
const fav = home.match(/<link rel="icon"[\s\S]*?<link rel="apple-touch-icon"[^>]*>/)[0];
const header = home.match(/<header class="site">[\s\S]*?<\/header>/)[0];
const themeBtn = header.match(/<button type="button" class="theme-toggle"[\s\S]*?<\/button>/)[0];
const adminLink = header.match(/<a class="admin-link"[\s\S]*?<\/a>/)[0];

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const LANGS = ['ru', 'ky', 'en'];
// The other public GetForce websites; the home page footer in index.html has the same list.
const SITES = {
  ru: { title: 'Другие проекты GetForce', links: [
    ['https://getforce.org/', 'Курс вайб-кодинга в Кыргызстане'],
    ['https://courses.getforce.org/', 'Все курсы GetForce'],
    ['https://ios.getforce.org/', 'Курс по созданию iOS-приложений'],
    ['https://android.getforce.org/', 'Курс по созданию Android-приложений'],
    ['https://vip.getforce.org/', 'VIP-акселератор 1:1 для фаундеров'],
    ['https://aisatuu.getforce.org/', 'Satuu AI — ассистент для WhatsApp'],
    ['https://www.aimugalim.getforce.org/', 'AI Мугалим — курс ИИ для учителей'],
    ['https://www.games.getforce.dev/', 'Оюн менен билим — игры для уроков'],
  ] },
  ky: { title: 'GetForce башка долбоорлору', links: [
    ['https://getforce.org/kg', 'Кыргызстандагы Vibe Coding курсу'],
    ['https://courses.getforce.org/', 'GetForce курстарынын баары'],
    ['https://ios.getforce.org/', 'iOS тиркеме түзүү курсу'],
    ['https://android.getforce.org/', 'Android тиркеме түзүү курсу'],
    ['https://vip.getforce.org/', 'Фаундерлер үчүн 1:1 VIP-акселератор'],
    ['https://aisatuu.getforce.org/', 'Satuu AI — WhatsApp жардамчысы'],
    ['https://www.aimugalim.getforce.org/', 'AI Мугалим — мугалимдер үчүн AI курсу'],
    ['https://www.games.getforce.dev/', 'Оюн менен билим — сабак үчүн оюндар'],
  ] },
  en: { title: 'Other GetForce programs', links: [
    ['https://getforce.org/en', 'Vibe coding course in Kyrgyzstan'],
    ['https://courses.getforce.org/', 'All GetForce courses'],
    ['https://ios.getforce.org/', 'iOS app development course'],
    ['https://android.getforce.org/', 'Android app development course'],
    ['https://vip.getforce.org/', '1:1 VIP accelerator for founders'],
    ['https://aisatuu.getforce.org/', 'Satuu AI assistant for WhatsApp'],
    ['https://www.aimugalim.getforce.org/', 'AI Mugalim: AI course for teachers'],
    ['https://www.games.getforce.dev/', 'Oyun Menen Bilim: classroom games'],
  ] },
};
const PUB = '2026-11-28';

// ---- page registry -------------------------------------------------------
const PAGES = [];
for (const [slug, p] of Object.entries(C.pages)) {
  const langs = {};
  for (const l of LANGS) langs[l] = Object.assign({}, p[l], X.metaOverrides[slug] && X.metaOverrides[slug][l]);
  PAGES.push({ slug, kind: 'service', price: p.price, related: [], langs });
}
const svcSlugs = PAGES.map((p) => p.slug);
PAGES.forEach((p) => { p.related = svcSlugs.filter((x) => x !== p.slug); });
PAGES.push({ slug: X.scan.slug, kind: 'scan', price: X.scan.price, related: X.scan.related, langs: { ru: X.scan.ru, ky: X.scan.ky, en: X.scan.en } });
for (const [slug, g] of Object.entries(X.guides)) PAGES.push({ slug, kind: 'guide', price: null, related: g.related, published: g.published, langs: { ru: g.ru, ky: g.ky, en: g.en } });
for (const tl of X.tools) PAGES.push({ slug: tl.slug, kind: 'tool', price: tl.price, related: tl.related, checks: tl.checks, langs: { ru: tl.ru, en: tl.en } });
PAGES.push({ slug: X.toolsHub.slug, kind: 'hub', price: null, related: [], langs: { ru: X.toolsHub.ru, en: X.toolsHub.en } });
const checklist = require('./checklist.cjs');
PAGES.push(checklist.page);
PAGES.push({ slug: X.course.slug, kind: 'course', price: null, related: X.course.related, langs: { ru: X.course.ru, ky: X.course.ky, en: X.course.en } });
PAGES.push({ slug: X.hub.slug, kind: 'hub', price: null, related: [], langs: { ru: X.hub.ru, ky: X.hub.ky, en: X.hub.en } });
PAGES.push({ slug: X.caseStudy.slug, kind: 'case', price: null, related: X.caseStudy.related, langs: { ru: X.caseStudy.ru, en: X.caseStudy.en } });
const byslug = Object.fromEntries(PAGES.map((p) => [p.slug, p]));
const has = (slug, lang) => byslug[slug] && byslug[slug].langs[lang];

const pageUrl = (lang, slug) => SITE + C.ui[lang].prefix + '/' + slug + '/';
const homeUrl = (lang) => SITE + (C.ui[lang].prefix || '') + '/';
const wa = (text) => 'https://wa.me/996700264555?text=' + encodeURIComponent(text);
const resolve = (lang, href) => (href.startsWith('slug:') ? C.ui[lang].prefix + '/' + href.slice(5) + '/' : href);

// ---- scanner pieces copied from the home page ------------------------------
function sliceObject(src, marker) {
  const i = src.indexOf(marker); let j = src.indexOf('{', i); const start = j; let depth = 0, q = null;
  for (; j < src.length; j++) {
    const ch = src[j];
    if (q) { if (ch === '\\') j++; else if (ch === q) q = null; continue; }
    if (ch === '"' || ch === "'" || ch === '`') { q = ch; continue; }
    if (ch === '{') depth++; else if (ch === '}') { depth--; if (depth === 0) return src.slice(start, j + 1); }
  }
  throw new Error('unbalanced');
}
const I18N = new Function('return ' + sliceObject(home, 'var I18N = '))();
const scannerJs = home.match(/\/\*SCANNER:START\*\/([\s\S]*?)\/\*SCANNER:END\*\//)[1];
const faqJs = home.match(/\/\* FAQ: smooth open and close[\s\S]*?(?=\n  \/\*FAQ:END\*\/)/)[0];

const EXTRA_CSS = `
.pg-crumb{font-size:14px;color:var(--muted);margin-bottom:18px}.pg-crumb a{text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--line)}
.pg-hero{display:grid;grid-template-columns:1.15fr .85fr;gap:48px;align-items:start}
.pg-hero.single{grid-template-columns:1fr;max-width:860px}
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
.pg-links{display:flex;gap:10px 22px;flex-wrap:wrap;margin-top:16px;font-weight:700}.pg-links a{color:var(--brand);text-decoration:underline;text-underline-offset:5px}
.related{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
.rel-card{background:var(--surface);border-radius:18px;box-shadow:var(--shadow-sm);padding:22px 24px;display:block}
.rel-card:hover{box-shadow:var(--shadow)}.rel-card b{display:block;font-size:18px;margin-bottom:4px}.rel-card span{color:var(--muted);font-size:15px}
.faq-list{display:grid;gap:12px;max-width:860px}
.pg-sec p + .related{margin-top:22px}
pre.code{background:#0c1433;color:#e6ebff;border-radius:14px;padding:16px 20px;overflow:auto;font:14px/1.6 ui-monospace,Menlo,Consolas,monospace;max-width:46em;margin-top:14px}
pre.code code{white-space:pre}
.mod-n{margin-left:auto;font-size:12px;font-weight:800;background:var(--brand-soft);color:var(--brand);padding:3px 10px;border-radius:99px}
.faq-item summary .mod-n{margin-right:8px}
.mod-body{padding:0 24px 20px}
.mod-body ul{list-style:none;padding:0;display:grid;gap:8px;max-width:none}
.mod-body li{font-size:15.5px;padding-left:24px;position:relative}
.mod-body li::before{content:'';position:absolute;left:2px;top:.55em;width:9px;height:9px;border-radius:50%;background:var(--cta)}
main > section.scan{margin-block:8px 24px}
main{overflow-x:clip}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:0 0 26px;max-width:560px}
.stat{background:var(--surface);border-radius:16px;box-shadow:var(--shadow-sm);padding:14px 10px;text-align:center}
.stat b{display:block;font-family:var(--display,var(--body));font-size:26px;line-height:1.1;color:var(--brand)}
.stat span{display:block;margin-top:4px;font-size:12.5px;color:var(--muted);line-height:1.3}
.glance dd.price{font-size:22px;font-weight:800;line-height:1.3}
.glance dd.price small{display:block;font-size:14px;font-weight:600;color:var(--muted)}
.pg-hero.course-hero{position:relative}
.course-hero::before{content:"";position:absolute;inset:-130px -50vw auto -50vw;height:620px;background:radial-gradient(60% 70% at 15% 0%,var(--brand-soft),transparent 70%);z-index:-1;pointer-events:none}
.pg-sec.csec ul{grid-template-columns:repeat(2,1fr);max-width:none;gap:14px}
.pg-sec.csec li{background:var(--surface);border-radius:16px;box-shadow:var(--shadow-sm);padding:16px 18px 16px 56px;font-size:16px}
.pg-sec.csec li::before{left:16px;top:50%;width:26px;height:26px;margin-top:-13px;border:0;border-radius:50%;transform:none;background:var(--brand-soft) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%232b5cff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5'/%3E%3C/svg%3E") center/16px no-repeat}
.pg-sec.csec.alt{background:var(--surface-2);max-width:none;border-radius:0}
.pg-sec.csec h2{font-size:clamp(26px,3vw,36px)}
.cls-n{flex:none;display:inline-flex;width:34px;height:34px;border-radius:50%;background:var(--cta);color:var(--on-cta);font-weight:800;font-size:15px;align-items:center;justify-content:center;margin-right:12px}
.mods summary{display:flex;align-items:center}
.mods .faq-item{border-left:4px solid var(--cta)}
.cta-band{display:flex;gap:10px;flex-wrap:wrap;margin-top:6px}
.cta-band .chip{background:var(--brand-soft);color:var(--brand);font-weight:800;font-size:13.5px;padding:6px 12px;border-radius:99px}
@media (max-width:900px){.pg-sec.csec ul{grid-template-columns:1fr}.stats{grid-template-columns:repeat(2,1fr);max-width:none}}
@media (max-width:900px){.pg-hero{grid-template-columns:1fr;gap:28px}.steps,.related{grid-template-columns:1fr}}
`;

function headerHtml(lang, slug) {
  const u = C.ui[lang];
  const langLinks = LANGS.map((l) => {
    const target = slug ? (has(slug, l) ? pageUrl(l, slug) : homeUrl(l)) : homeUrl(l);
    return `<a href="${target.replace(SITE, '')}" hreflang="${l}"${l === lang ? ' class="active"' : ''}>${l.toUpperCase()}</a>`;
  }).join('\n        ');
  const nav = [[u.scanNav, '/scan/']].concat(u.nav).concat(has('guides', lang) ? [[byslug.guides.langs[lang].crumb, '/guides/']] : []).map(([t, h]) => { const href = h.startsWith('/') ? u.prefix + h : u.prefix + '/' + h; return `<a href="${href}"${slug && href === u.prefix + '/' + slug + '/' ? ' aria-current="page"' : ''}>${esc(t)}</a>`; }).join('\n      ');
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

function scanSection(lang, t) {
  const ui = t.scanUi;
  return `<section class="scan wrap" id="scan">
    <div class="scan-box">
      <h2>${esc(ui.h2)}</h2>
      <p class="sub">${esc(ui.sub)}</p>
      <form class="scan-form" id="scan-form">
        <input type="text" id="scan-url" placeholder="${esc(ui.placeholder)}" autocomplete="off" aria-label="${esc(ui.h2)}" />
        <button type="submit" id="scan-btn">${esc(ui.button)}</button>
      </form>
      <div class="scan-loading" id="scan-loading" role="status" aria-live="polite"><div class="scan-prog-top"><span id="scan-step">${esc(ui.loading)}</span><span id="scan-pct">0%</span></div><div class="scan-bar"><i id="scan-fill"></i></div></div>
      <p class="scan-error" id="scan-error"></p>
      <div class="scan-results" id="scan-results">
        <div class="scan-summary" id="scan-summary"></div>
        <div class="scan-list" id="scan-list"></div>
        <div class="scan-cta"><a class="btn primary" id="scan-cta-link" href="#" target="_blank" rel="noopener">${esc(ui.cta)}</a></div>
      </div>
    </div>
  </section>`;
}

function render(lang, page) {
  const u = C.ui[lang];
  const t = page.langs[lang];
  const slug = page.slug;
  const url = pageUrl(lang, slug);
  const avail = LANGS.filter((l) => page.langs[l]);
  const def = avail.includes('ru') ? 'ru' : avail[0];
  const alternates = avail.map((l) => `<link rel="alternate" hreflang="${l}" href="${pageUrl(l, slug)}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${pageUrl(def, slug)}">`;
  const layout = page.kind === 'course' ? require('./course-layout.cjs') : null;
  const isChecklist = page.kind === 'checklist';
  const isCourse = page.kind === 'course';
  const glance = t.glance ? t.glance.map(([k, v]) => { if (isCourse && /^(Price|Цена|Баасы)$/.test(k)) { const [a, b] = v.split(' · '); return `<dt>${esc(k)}</dt><dd class="price">${esc(a)}${b ? `<small>${esc(b)}</small>` : ''}</dd>`; } return `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`; }).join('') : '';
  const stats = isCourse ? (lang === 'ru' ? [['8', 'живых занятий'], ['63', 'урока'], ['$500', 'скидка 50% выпускникам'], ['9 янв', 'старт потока']] : lang === 'ky' ? [['8', 'түз сабак'], ['63', 'кыска сабак'], ['$500', 'бүтүрүүчүлөргө 50% арзандатуу'], ['9-янв', 'агымдын башталышы']] : [['8', 'live classes'], ['63', 'lessons'], ['$500', '50% off for alumni'], ['9 Jan', 'first cohort']]).map(([a, b]) => `<div class="stat"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('') : '';
  const sectionList = t.groups ? t.groups.map((g) => ({ h2: g.h2, p: g.p, cards: g.items })) : t.sections;
  const sections = sectionList.map((s) => {
    if (layout && s.links?.some(([,url]) => url.includes('/instructor/seyitbek-usmanov'))) return layout.instructor(lang, esc(s.h2));
    let body = '';
    if (s.p) body += `<p>${esc(s.p)}</p>`;
    if (s.modulesIntro) body += `<p>${esc(s.modulesIntro)}</p>`;
    if (s.modules) body += `<div class="faq-list mods">${s.modules.map(([h, ls]) => `<details class="faq-item"><summary>${(() => { const m = isCourse && (h.match(/^(?:Class|Класс) (\d+)\.\s*(.*)$/) || h.match(/^(\d+)-сабак\.\s*(.*)$/)); return m ? `<span class="cls-n">${m[1]}</span>${esc(m[2])}` : esc(h); })()} <span class="mod-n">${ls.length}</span></summary><div class="mod-body"><ul>${ls.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></div></details>`).join('')}</div>`;
    if (s.code) body += `<pre class="code"><code>${esc(s.code)}</code></pre>`;
    if (s.note) body += `<p class="note">${esc(s.note)}</p>`;
    if (s.schedule) body += `<div class="timetable">${s.schedule.map(([title, detail]) => `<div><strong>${esc(title)}</strong><span>${esc(detail)}</span></div>`).join('')}</div>`;
    if (s.ul) body += `<ul>${s.ul.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    if (s.steps) body += `<div class="steps">${s.steps.map(([h, p]) => `<div class="step"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>`;
    if (s.proof) body += `<div class="pg-links"><a href="${u.prefix}/#proof">${esc(u.proof)} →</a></div>`;
    if (s.scan) body += `<div class="pg-links"><a href="${u.prefix}/scan/">${esc(u.scan)} →</a><a href="${wa(u.miniText)}">${esc(u.mini)} →</a></div>`;
    if (s.cards) body += `<div class="related">${s.cards.filter((x) => has(x, lang)).map((x) => `<a class="rel-card" href="${u.prefix}/${x}/"><b>${esc(byslug[x].langs[lang].crumb)}</b><span>${esc(byslug[x].langs[lang].desc)}</span></a>`).join('')}</div>`;
    if (s.links) body += `<div class="pg-links">${s.links.map(([label, href]) => `<a href="${resolve(lang, href)}">${esc(label)} →</a>`).join('')}</div>`;
    return `<section class="wrap pg-sec${isCourse && !s.modules ? ' csec' : ''}"${s.modules ? ' id="program"' : ''}><h2>${esc(s.h2)}</h2>${body}</section>`;
  }).join('\n  ');
  const faq = t.faq ? t.faq.map(([q, a]) => `<details class="faq-item"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('') : '';
  const relSlugs = (page.related || []).filter((x) => has(x, lang));
  const related = relSlugs.map((s) => `<a class="rel-card" href="${u.prefix}/${s}/"><b>${esc(byslug[s].langs[lang].crumb)}</b><span>${esc(byslug[s].langs[lang].desc.split(/\.\s|:\s/)[0].replace(/\.$/, ''))}.</span></a>`).join('');
  const hubSlug = page.kind === 'guide' ? 'guides' : page.kind === 'tool' ? 'tools' : null;
  const hubCrumb = hubSlug && has(hubSlug, lang) ? byslug[hubSlug].langs[lang].crumb : null;
  const crumbs = [{ '@type': 'ListItem', position: 1, name: u.home, item: homeUrl(lang) }].concat(hubCrumb ? [{ '@type': 'ListItem', position: 2, name: hubCrumb, item: pageUrl(lang, hubSlug) }, { '@type': 'ListItem', position: 3, name: t.crumb, item: url }] : [{ '@type': 'ListItem', position: 2, name: t.crumb, item: url }]);
  const ldList = [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs }];
  if (page.kind === 'service') ldList.push({ '@context': 'https://schema.org', '@type': 'Service', name: t.crumb, description: t.desc, url, provider: { '@type': 'Organization', name: 'GetForce SEO', url: SITE + '/' }, areaServed: { '@type': 'Country', name: 'Kyrgyzstan' }, offers: { '@type': 'Offer', price: page.price.price, priceCurrency: 'USD', name: page.price.name } });
  if (page.kind === 'scan' || page.kind === 'tool') ldList.push({ '@context': 'https://schema.org', '@type': 'WebApplication', name: t.h1, description: t.desc, url, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: lang, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, provider: { '@type': 'Organization', name: 'GetForce SEO', url: SITE + '/' } });
  if (page.kind === 'course') ldList.push({ '@context': 'https://schema.org', '@type': 'Course', name: t.h1, description: t.desc, url, inLanguage: lang, offers: { '@type': 'Offer', category: 'Paid', price: '500', priceCurrency: 'USD', url }, provider: ORG_REF, availableLanguage: 'ky', hasCourseInstance: { '@type': 'CourseInstance', startDate: COURSE_START, endDate: COURSE_END, courseMode: 'Online', courseSchedule: [{ '@type': 'Schedule', repeatFrequency: 'P1W', byDay: ['https://schema.org/Saturday', 'https://schema.org/Sunday'], startTime: '08:00', scheduleTimezone: 'America/New_York', startDate: COURSE_START, endDate: COURSE_END }, { '@type': 'Schedule', name: 'Review class', repeatFrequency: 'P1W', byDay: 'https://schema.org/Wednesday', startTime: '08:00', scheduleTimezone: 'America/New_York', startDate: '2027-01-13', endDate: '2027-01-20' }], inLanguage: 'ky', instructor: { '@id': ORG.founder['@id'] } }, instructor: { '@type': 'Person', '@id': ORG.founder['@id'], name: 'Seyitbek Usmanov', url: 'https://getforce.org/instructor/seyitbek-usmanov' }, teaches: t.sections[0].ul });
  if (page.kind === 'guide' || page.kind === 'case') ldList.push({ '@context': 'https://schema.org', '@type': 'Article', headline: t.h1, description: t.desc, inLanguage: lang, mainEntityOfPage: url, datePublished: page.published || PUB, dateModified: TODAY, author: { '@type': 'Organization', name: 'GetForce SEO' }, publisher: ORG_REF });
  if (page.kind === 'hub') ldList.push({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: t.h1, description: t.desc, url, inLanguage: lang, mainEntity: { '@type': 'ItemList', itemListElement: t.groups.flatMap((g) => g.items).filter((x, i, a) => a.indexOf(x) === i && has(x, lang)).map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: pageUrl(lang, x), name: byslug[x].langs[lang].crumb })) } });
  if (t.faq) ldList.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  ldList.push(ORG);
  const ld = ldList.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  const allLinks = FOOTER_SLUGS.filter((s) => has(s, lang)).map((s) => `<a href="${u.prefix}/${s}/">${esc(byslug[s].langs[lang].crumb)}</a>`).join('');
  const scanBlock = page.kind === 'scan' || page.kind === 'tool' ? scanSection(lang, t) : '';
  const scanScripts = page.kind === 'scan' || page.kind === 'tool' ? `${page.kind === 'tool' ? `<script>window.__scanOnly=${JSON.stringify(page.checks)};window.__scanCta='${u.prefix}/scan/';</script>\n` : ''}<script>window.__getScanDict=function(){return ${JSON.stringify((I18N[lang] || I18N.ru).scan)}};</script>\n<script>${scannerJs}</script>` : '';
  const ctaPrimary = t.cta ? `<a class="btn primary" href="${wa(t.cta.wa)}">${esc(t.cta.label)}</a>` : page.kind === 'scan' || page.kind === 'tool' ? `<a class="btn primary" href="#scan">${esc(t.scanUi.button)} ↓</a>` : `<a class="btn primary" href="${wa(u.miniText)}">${esc(u.mini)}</a>`;
  const ctaSecondary = page.kind === 'course' ? `<a class="link-arrow" href="#program">${esc({ ru: 'Смотреть программу', ky: 'Программаны көрүү', en: 'See the programme' }[lang])} ↓</a>` : page.kind === 'tool' ? `<a class="link-arrow" href="${u.prefix}/scan/">${esc(t.scanUi.cta)} →</a>` : page.kind === 'scan' ? `<a class="link-arrow" href="${wa(u.miniText)}">${esc(u.mini)} →</a>` : (page.slug === 'scan' ? '' : `<a class="link-arrow" href="${u.prefix}/scan/">${esc(u.scan)} →</a>`);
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
${verificationTags(CFG)}
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:type" content="${page.kind === 'guide' || page.kind === 'case' ? 'article' : 'website'}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="https://www.geo.getforce.org/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="GetForce SEO: SEO, AEO, GEO">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(t.title)}">
<meta name="twitter:description" content="${esc(t.desc)}">
<meta name="twitter:image" content="https://www.geo.getforce.org/og-image.png">
${fav}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet"></noscript>
${ld}
${isChecklist ? themeInit.replace("t='light'", "t='dark'") : themeInit}
<script defer src="/_vercel/insights/script.js"></script>
<style>${css}${EXTRA_CSS}${layout ? layout.css : isChecklist ? checklist.css : ''}</style>
</head>
<body>
<div class="read-progress" id="read-progress" aria-hidden="true"></div>
${layout ? headerHtml(lang, slug).replace(/<a class="btn primary"[^>]*>[^<]*<\/a>/, ctaPrimary.replace(t.cta.label, {ru: 'Записаться', ky: 'Жазылуу', en: 'Sign up'}[lang])) : headerHtml(lang, slug)}
<main>
  <section class="wrap" style="padding-block:40px 24px">
    <nav class="pg-crumb" aria-label="Breadcrumb"><a href="${u.prefix}/">${esc(u.home)}</a> / ${hubCrumb ? `<a href="${u.prefix}/${hubSlug}/">${esc(hubCrumb)}</a> / ` : ''}${esc(t.crumb)}</nav>
    ${layout ? layout.hero(lang, ctaPrimary, ctaSecondary + `<a class="link-arrow" href="${u.prefix}/checklist/">${esc(checklist.page.langs[lang].crumb)} →</a>`) : `<div class="pg-hero${glance ? '' : ' single'}${isCourse ? ' course-hero' : ''}">
      <div>
        <span class="eyebrow">${esc(t.eyebrow)}</span>
        <h1>${esc(t.h1)}</h1>
        <p class="lead">${esc(t.lead)}</p>
        ${stats ? `<div class="stats">${stats}</div>` : ''}
        <div class="pg-cta">
          ${isChecklist ? `<a class="link-arrow" href="${u.prefix}/course/#program">← ${esc(t.back)}</a>` : ctaPrimary + '\n          ' + ctaSecondary}
        </div>
      </div>
      ${glance ? `<aside class="glance"><h2>${esc(u.glance)}</h2><dl>${glance}</dl></aside>` : ''}
    </div>`}
  </section>
  ${scanBlock}
  ${isChecklist ? checklist.render(t, u.prefix, esc) : sections}
  ${faq ? `<section class="wrap pg-sec"><h2>${esc(u.faq)}</h2><div class="faq-list">${faq}</div></section>` : ''}
  ${related ? `<section class="wrap pg-sec"><h2>${esc(u.related)}</h2><div class="related">${related}</div></section>` : ''}
  <section class="final wrap">
    <h2>${esc(t.final ? t.final.h : u.finalH)}</h2>
    <p>${esc(t.final ? t.final.p : u.finalP)}</p>
    <a class="btn primary" href="${wa(t.cta ? t.cta.wa : u.miniText)}">${esc(t.final ? t.final.btn : u.finalBtn)}</a>
  </section>
</main>
<footer>
  <div class="wrap footer-grid">
    <div>${esc(u.by)} <a href="https://getforce.org/">GetForce</a></div>
    <div><a href="mailto:info@getforce.org">info@getforce.org</a> · <a href="https://wa.me/996700264555">WhatsApp</a></div>
  </div>
  <div class="wrap foot-about"><p>${esc(C.ui[lang].about)}</p></div>
  <div class="wrap foot-links">${allLinks}</div>
  <div class="wrap foot-links foot-sites"><b>${esc(SITES[lang].title)}</b>${SITES[lang].links.map(([href, label]) => `<a href="${href}">${esc(label)}</a>`).join('')}</div>
</footer>
${scanScripts}
<script>(function(){var r=document.getElementById('read-progress');if(r){var u=function(){var h=document.documentElement.scrollHeight-innerHeight;r.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'};addEventListener('scroll',u,{passive:true});addEventListener('resize',u);u()}})();
(function(){var b=document.getElementById('theme-toggle');if(!b)return;function sync(){b.setAttribute('aria-pressed',document.documentElement.getAttribute('data-theme')==='dark')}sync();b.addEventListener('click',function(){var n=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem('seo_getforce_theme',n)}catch(e){}sync()})})();</script>
<script>${faqJs}})();</script>
</body>
</html>
`;
}

const CFG = JSON.parse(fs.readFileSync(path.join(root, 'seo.config.json'), 'utf8'));
const FOOTER_SLUGS = ['scan', 'tools', 'course', 'seo-bishkek', 'geo-chatgpt', 'site-audit', 'case-study', 'guides'].concat(PAGES.filter((p) => p.kind === 'guide').map((p) => p.slug));

for (const page of PAGES) for (const lang of LANGS) {
  if (!page.langs[lang]) continue;
  const dir = path.join(root, C.ui[lang].prefix.replace(/^\//, ''), page.slug);
  fs.mkdirSync(dir, { recursive: true });
  const html = render(lang, page);
  fs.writeFileSync(path.join(dir, 'index.html'), page.kind === 'checklist' ? html.replace(/ +$/gm, '') : html);
}

// 404 page (served by Vercel with a real 404 status)
fs.writeFileSync(path.join(root, '404.html'), `<!doctype html>
<html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Страница не найдена — GetForce SEO</title><meta name="robots" content="noindex">${themeInit}<style>${css}</style></head>
<body><main><section class="wrap" style="padding-block:96px"><span class="eyebrow">404</span><h1 style="margin:18px 0">Страница не найдена</h1><p class="lead" style="color:var(--muted);margin-bottom:24px">Такой страницы нет или она переехала. Перейдите на главную или проверьте свой сайт бесплатно.</p><a class="btn primary" href="/">На главную</a> <a class="link-arrow" style="margin-left:16px" href="/scan/">Бесплатная проверка сайта →</a></section></main></body></html>
`);

// sitemap with language alternates (only the languages a page really has)
const groups = [{ urls: LANGS.map((l) => homeUrl(l)), langs: LANGS }].concat(PAGES.map((p) => { const ls = LANGS.filter((l) => p.langs[l]); return { urls: ls.map((l) => pageUrl(l, p.slug)), langs: ls }; }));
let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
let count = 0;
for (const g of groups) g.urls.forEach((url) => {
  count++;
  xml += `  <url>\n    <loc>${url}</loc>\n    <lastmod>${TODAY}</lastmod>\n`;
  g.langs.forEach((l, i) => { xml += `    <xhtml:link rel="alternate" hreflang="${l}" href="${g.urls[i]}"/>\n`; });
  xml += `    <xhtml:link rel="alternate" hreflang="x-default" href="${g.urls[g.langs.includes('ru') ? g.langs.indexOf('ru') : 0]}"/>\n  </url>\n`;
});
xml += '</urlset>\n';
fs.writeFileSync(path.join(root, 'sitemap.xml'), xml);

// llms.txt: a plain list of every page by language
const metaOf = (l) => { const h = fs.readFileSync(path.join(root, C.ui[l].prefix.slice(1), 'index.html'), 'utf8'); const un = (s) => s.replace(/&quot;/g, '"').replace(/&amp;/g, '&'); return { title: un(h.match(/<title[^>]*>([^<]*)</)[1]), desc: un(h.match(/<meta id="m-desc"[^>]*content="([^"]*)"/)[1]) }; };
const llms = ['# GetForce SEO', '', '> ' + ORG.slogan + '. This site covers the SEO, AEO and GEO course (first cohort 9 January 2027, live classes in Kyrgyz, $500) and SEO and GEO services for businesses in Kyrgyzstan, with free checking tools. Main site: https://getforce.org/'];
for (const [l, name] of [['ru', 'Russian'], ['ky', 'Kyrgyz'], ['en', 'English']]) {
  const hm = metaOf(l);
  llms.push('', '## ' + name, `- [${hm.title}](${homeUrl(l)}): ${hm.desc}`);
  for (const p of PAGES) if (p.langs[l]) llms.push(`- [${p.langs[l].title}](${pageUrl(l, p.slug)}): ${p.langs[l].desc}`);
}
fs.writeFileSync(path.join(root, 'llms.txt'), llms.join('\n') + '\n');

// one canonical URL form: with a trailing slash
// old hosts -> main host (www.geo.getforce.org); /(.*) also matches / and paths ending in /
const redirects = ['seo.getforce.org', 'geo.getforce.org'].map((h) => ({ source: '/(.*)', has: [{ type: 'host', value: h }], destination: 'https://www.geo.getforce.org/$1', permanent: true }));
for (const g of groups) g.urls.forEach((url) => { const p = new URL(url).pathname; if (p !== '/') redirects.push({ source: p.replace(/\/$/, ''), destination: p, permanent: true }); });
fs.writeFileSync(path.join(root, 'vercel.json'), JSON.stringify({ redirects }, null, 2) + '\n');
console.log('built', count, 'pages (+404), sitemap, vercel.json redirects:', redirects.length);
