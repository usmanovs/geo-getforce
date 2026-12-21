/* Tells Bing, Yandex and other IndexNow engines which pages exist. The key is public by design:
   it must be readable at https://www.geo.getforce.org/90e9e31ab79f9c43ddc3f16e8724c0d8.txt
   Run: node tools/indexnow.cjs   (the GitHub workflow runs it after every merge to main)
   A refused or failed ping is only a warning: it must never fail the run, because GitHub emails about failed runs. */
const fs = require('fs');
const warn = (m) => console.log('::warning::IndexNow: ' + m);
const path = require('path');
const KEY = '90e9e31ab79f9c43ddc3f16e8724c0d8';
const HOST = 'www.geo.getforce.org';
const urlList = [...fs.readFileSync(path.join(__dirname, '..', 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

(async () => {
  // Vercel needs a moment after the merge: wait until the newest page and the key file are live.
  const last = urlList.map((u) => u.replace(/&amp;/g, '&'));
  for (let i = 0; ; i++) {
    const live = await fetch('https://' + HOST + '/sitemap.xml', { cache: 'no-store' }).then((r) => r.text()).catch(() => '');
    const key = await fetch(`https://${HOST}/${KEY}.txt`).then((r) => (r.ok ? r.text() : '')).catch(() => '');
    if (key.trim() === KEY && last.every((u) => live.includes('<loc>' + u + '</loc>'))) break;
    if (i === 20) { warn('the new version is not live yet, nothing sent.'); return; }
    await new Promise((r) => setTimeout(r, 15000));
  }
  const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: last }) });
  const body = (await r.text()).slice(0, 200);
  console.log('IndexNow', r.status, body, '-', last.length, 'urls');
  if (!r.ok) warn('refused with ' + r.status + ' ' + body);
})().catch((e) => warn(e.message));
