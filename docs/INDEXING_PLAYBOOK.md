# Indexing playbook for seo.getforce.org

What code cannot do: ask Google and Bing to crawl the site. Do these steps by hand. Nothing here guarantees indexing; search engines decide.

## 0. Before you start
- All 25 URLs are listed in `https://seo.getforce.org/sitemap.xml` (Russian, Kyrgyz and English versions, three service pages, the free scan page, four guides, the case study).
- `npm run validate -- https://seo.getforce.org` checks every sitemap URL (status 200, self canonical, no noindex, one H1, hreflang, schema). Run it first; it must print `FAILURES (0)`.
- If your Google property is a **Domain property for getforce.org** (DNS verified), it already covers `seo.getforce.org` and you can skip step 1. Otherwise do step 1.

## 1. Add the property to Google Search Console
1. Open <https://search.google.com/search-console> and click **Add property**.
2. Choose **URL prefix** and enter `https://seo.getforce.org/`.
3. Verify with the **HTML tag** method. Copy only the `content` value of the tag Google shows, put it in `seo.config.json` as `googleSiteVerification`, then run `npm run make:all`, commit and deploy. (Or verify by DNS TXT record at your DNS host: simplest and permanent.)
4. Click **Verify** in Search Console.

## 2. Submit the sitemap
Search Console → **Sitemaps** → enter `sitemap.xml` → **Submit**. Status should become "Success" with 25 discovered URLs.

## 3. Request indexing for every URL
Search Console → **URL Inspection** → paste each URL → wait for the test → **Request indexing**. Google limits how many you can submit per day; do the most important first:
1. `https://seo.getforce.org/`
2. `https://seo.getforce.org/scan/`
3. `https://seo.getforce.org/seo-bishkek/`
4. `https://seo.getforce.org/geo-chatgpt/`
5. `https://seo.getforce.org/site-audit/`
6. `https://seo.getforce.org/case-study/`
7. The four guides under `/guides/`
8. `/ky/`, `/en/` and the other language versions

## 4. Repeat in Bing Webmaster Tools
1. <https://www.bing.com/webmasters> → add `https://seo.getforce.org/` (or import from Google Search Console).
2. For a manual tag, put the value in `seo.config.json` as `bingSiteAuth` and run `npm run make:all`.
3. **Sitemaps** → submit `https://seo.getforce.org/sitemap.xml`.
4. **URL Submission** → submit the URLs from step 3.
5. IndexNow (already used on getforce.org) can ping Bing and Yandex for new pages.
6. Yandex Webmaster: add the site, submit the sitemap. Put the code in `seo.config.json` as `yandexVerification` if you use the meta tag.

## 5. Check after 3 to 7 days
Search Console → **Pages** (Page indexing). Read the reason for each URL that is not indexed:

| Status | Meaning | What to do |
|---|---|---|
| Discovered – currently not indexed | Google knows the address but has not crawled it yet | Be patient for a week. Add internal links from pages that are already indexed (the home page and getforce.org footer). Fewer, stronger pages get crawled sooner than many thin ones. |
| Crawled – currently not indexed | Google read the page and chose not to index it | Improve the page: answer the question first, add original facts, link to it from more pages, avoid near-duplicates. Then request indexing again. |
| Duplicate, Google chose a different canonical | Another URL looked like the same page | Check the canonical and the language alternates; make sure every language version has its own text. |
| Excluded by noindex / Blocked by robots.txt | A tag or rule blocks it | Should not happen: the validator checks this. Run it again. |
| Page with redirect | The URL redirects | Only slash-less URLs redirect to the slash version; those are not in the sitemap. |

## 6. Ongoing
- After each content change: `npm run make:all`, `npm run validate`, deploy, and re-request indexing of the changed pages.
- Weekly: look at Performance → Queries for impressions on "проверка сайта", "SEO Бишкек", "GEO". Record them next to the starting benchmark (see the teaching material).
- Link building is a separate job: see `docs/BACKLINK_OUTREACH_PLAN.md`.
