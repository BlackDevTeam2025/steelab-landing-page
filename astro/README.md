# Steelab landing page (Astro)

Static site: no backend and almost no JS (only filters, dialogs, menu and the marquee button).

## Commands

```bash
npm install
npm run dev       # http://localhost:4321, hot reload
npm run build     # outputs to dist/
npm run preview   # serves dist/ (Astro 7 runs it in the background; stop with `npx astro preview stop`)
```

## Editing content

**All content lives in `src/data/site.ts`**: nav, hero, services, clients, map pins, steps, the three offers, contact, footer.
Look for `TODO` comments to find content that still needs to be filled in.

- **Clients**: replace "Customer N" in `clients`. For logos, put files in `src/assets/clients/`, import them in `site.ts` and set `logo`; set `url` to show a website link in the dialog.
- **Logo marquee**: hidden for now. Uncomment the two `Marquee` lines in `src/pages/index.astro` once real logos are in.
- **Map**: `src/assets/world-dots.svg` is generated from Natural Earth data by `node scripts/build-map.mjs`, which also prints pin positions. Add a pin to `mapPins` for each new client country.
- **Images**: hero slideshow = every image in `src/assets/hero/` (file-name order; drop new files in to replace the placeholders), method portrait is a crop of `team.png` (replace with a real team photo), pilot card `pilot.png` (Astro converts to WebP and resizes).
- **Colours and sizes**: `src/styles/global.css`, one block per section.

## Deploying to Cloudflare Pages

```bash
npm run build
npx wrangler pages deploy dist --project-name steelab-landing-page --branch main
```
Or set up Git integration with root directory `astro`, build command `npm run build`, output `dist`.
