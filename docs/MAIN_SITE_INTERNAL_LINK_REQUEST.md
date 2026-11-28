# Link from getforce.org to seo.getforce.org

**Status: implemented.** The main site's code (`usmanovs/ai-accelerator`) was available, so the link was added to the footer (`src/components/Footer.tsx`).

- Anchor text: "SEO и GEO для бизнеса" (RU), "SEO & GEO for businesses" (EN), "Бизнес үчүн SEO жана GEO" (KY).
- Target: `https://seo.getforce.org/` (RU), `/en/` (EN), `/ky/` (KY).
- Why: gives the subdomain its first internal link from an indexed domain, with descriptive anchor text.

If the footer is ever rebuilt, keep this snippet:

```tsx
{ to: { en: "https://seo.getforce.org/en/", ru: "https://seo.getforce.org/", kg: "https://seo.getforce.org/ky/" }[language],
  label: { en: "SEO & GEO for businesses", ru: "SEO и GEO для бизнеса", kg: "Бизнес үчүн SEO жана GEO" }[language] }
```

A second useful placement, not yet done: a short mention with a link in the "Services" or "Projects" page, for example "Проверить свой сайт на SEO и GEO бесплатно".
