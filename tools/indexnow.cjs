/* Tells Bing, Yandex and other IndexNow engines which pages exist. The key is public by design:
   it must be readable at https://www.geo.getforce.org/0157925bf65df6624a5ea4ead91c6c41.txt
   Run: node tools/indexnow.cjs   (the GitHub workflow runs it after every merge to main) */
const fs = require('fs');
const path = require('path');
const KEY = '0157925bf65df6624a5ea4ead91c6c41';
const HOST = 'www.geo.getforce.org';
const urlList = [...fs.readFileSync(path.join(__dirname, '..', 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

(async () => {
  // Vercel needs a moment after the merge: wait until the newest page and the key file are live.
  const last = urlList.map((u) => u.replace(/&amp;/g, '&'));
  for (let i = 0; ; i++) {
    const live = await fetch('https://' + HOST + '/sitemap.xml', { cache: 'no-store' }).then((r) => r.text()).catch(() => '');
    const key = await fetch(`https://${HOST}/${KEY}.txt`).then((r) => (r.ok ? r.text() : '')).catch(() => '');
    if (key.trim() === KEY && last.every((u) => live.includes('<loc>' + u + '</loc>'))) break;
    if (i === 20) { console.error('The new version is not live yet, nothing sent.'); process.exit(1); }
    await new Promise((r) => setTimeout(r, 15000));
  }
  const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: last }) });
  console.log('IndexNow', r.status, (await r.text()).slice(0, 200), '-', last.length, 'urls');
  if (!r.ok) process.exit(1);
})();
