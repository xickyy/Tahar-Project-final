# Tahar Garage Door Services — website

Static site built with [Astro](https://astro.build). Every page is pre-rendered
HTML, so search engines see the full content without running JavaScript.

## Run it

```bash
npm install
npm run dev      # live preview at http://localhost:4321
npm run build    # production build into dist/
```

## Where things live

| What | File |
|---|---|
| Name, address, phone, hours, rating, discounts | `src/data/business.ts` |
| Service pages | `src/data/services.ts` |
| Service-area (city) pages | `src/data/areas.ts` |
| FAQs | `src/data/faqs.ts` |
| Google reviews shown on the site | `src/data/reviews.json` |
| Photos | `src/assets/photos/` |
| Colors, fonts, layout | `src/styles/global.css` |

Keep `business.ts` identical to the Google Business Profile. URLs match the
previous WordPress site so existing rankings carry over.

## Deploying

Any static host works (Cloudflare Pages, Netlify, Render static site):
build command `npm run build`, publish directory `dist`, base directory `site`.
