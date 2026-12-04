# Kahel website

Landing page for the Kahel app, built with React and Vite.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check and build to dist/
npm run preview   # serve the built site
npm run lint
```

## Before you publish

- **APK link.** The download button points to `/kahel.apk`. Put the APK from your EAS build in `public/kahel.apk`,
  or change `APK_URL` at the top of `src/App.tsx` to the EAS download link.
- **Pricing.** The pricing section is an example only. Edit the two plans in `src/App.tsx` when prices are final.

## Where things are

| What | File |
| --- | --- |
| Page sections and copy | `src/App.tsx` |
| Logo, underline, phone frame, video | `src/components.tsx` |
| All styles | `src/index.css` |
| App screenshots (780×1688) | `public/screens/` |
| Demo video and poster | `public/media/` |

The screenshots and the demo video were captured from Kahel's web build with sample data for a fictional user, so
they contain no real personal information. The recording starts with a blank lead-in; `VIDEO_START` in
`src/components.tsx` skips it.
