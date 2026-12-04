# Kahel website

Landing page for the Kahel app, built with React and Vite. Made by Andrei Portugal.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173 (counters run in memory)
npm run build     # type-check, build, and prerender the page to dist/
npm run preview   # serve the built site
npm run lint
```

## Deploy on Vercel

1. Import the repo in Vercel. `vercel.json` already sets the build, the security headers and caching.
2. Add a Redis store for the counters: **Storage > Upstash (Redis)** in the Vercel dashboard. It sets
   `KV_REST_API_URL` and `KV_REST_API_TOKEN` for you.
3. Add `STATS_SALT` under **Settings > Environment Variables**: any long random string.
4. Set `VITE_SITE_URL` in `.env` (or in Vercel) to your real domain. It's used for the canonical link,
   social previews, `robots.txt` and `sitemap.xml`.

Until the store is set up, the counter bar hides itself and the rest of the site works normally.

## Visits, downloads and likes

`api/stats.ts` is a Vercel Function. The browser only ever calls `/api/stats` on the same site:

- The Redis address and token stay in server environment variables. Nothing secret is in the page,
  and only `VITE_` variables are ever sent to the browser.
- No personal data is stored. Visitors are counted by a salted hash of their IP and browser, which
  can't be turned back into either.
- A visit or download counts once per visitor per day, and a like once per visitor.
- Only pages on the same site can record events, and the requests carry no body.

## Before you publish

- **APK.** The download button points to `/kahel.apk`. Put the APK from your EAS build in
  `public/kahel.apk`, or change `APK_URL` at the top of `src/App.tsx`.
- **Pricing** is an example only. Edit the two plans in `src/App.tsx` when prices are final.

## Where things are

| What | File |
| --- | --- |
| Page sections and copy | `src/App.tsx` |
| Sticky nav and counter bar | `src/Site.tsx`, `src/useStats.ts` |
| Screenshot carousel | `src/Carousel.tsx` |
| Logo, underline, phone frame, video | `src/components.tsx` |
| Styles | `src/index.css`, `src/fonts.css` |
| SEO tags and structured data | `index.html` |
| Counter API | `api/stats.ts` |
| Screenshots (WebP, 780 and 420 wide) | `public/screens/` |
| Demo video and social image | `public/media/`, `public/og.png` |

The screenshots and the demo video were captured from Kahel's web build with sample data for a
fictional user, so they contain no real personal information.
