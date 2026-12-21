/* Writes search-engine verification tags from seo.config.json into index.html
   (between the verification markers). Leave a value empty to skip that tag.
   build-pages.cjs adds the same tags to the generated pages. */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'seo.config.json'), 'utf8'));
const tags = verificationTags(cfg);
function verificationTags(c) {
  const out = [];
  const esc = (v) => String(v).replace(/"/g, '&quot;');
  if (c.googleSiteVerification) out.push(`<meta name="google-site-verification" content="${esc(c.googleSiteVerification)}">`);
  if (c.bingSiteAuth) out.push(`<meta name="msvalidate.01" content="${esc(c.bingSiteAuth)}">`);
  if (c.yandexVerification) out.push(`<meta name="yandex-verification" content="${esc(c.yandexVerification)}">`);
  return out.join('\n');
}
if (require.main === module) {
  const f = path.join(root, 'index.html');
  let s = fs.readFileSync(f, 'utf8');
  s = s.replace(/<!-- verification:start -->[\s\S]*?<!-- verification:end -->/, '<!-- verification:start -->' + (tags ? '\n' + tags + '\n' : '') + '<!-- verification:end -->');
  // Organization data: tools/organization.json is a copy of the block on getforce.org, so both sites describe one company.
  const org = JSON.stringify(require('./organization.json'), null, 2);
  s = s.replace(/(<script type="application\/ld\+json" id="getforce-org">)[\s\S]*?(<\/script>)/, (m, a, b) => a + '\n' + org + '\n' + b);
  fs.writeFileSync(f, s);
  console.log('verification tags:', tags ? tags.split('\n').length : 0);
}
module.exports = { verificationTags };
