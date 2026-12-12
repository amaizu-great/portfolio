# Great Amaizu: portfolio

Next.js 16 (App Router, Cache Components) · React 19.3 · Tailwind CSS 4 · TypeScript. No animation libraries: motion uses CSS and the View Transitions API, and every page is prerendered as static HTML.

```bash
pnpm dev      # http://localhost:3000
pnpm build    # production build
pnpm cv       # regenerate the CV (cv/cv.html → public/cv.pdf) from lib/content.ts
```

## Where things live

| What | File |
|---|---|
| All copy (profile, projects, experience, stack, about) | `lib/content.ts` |
| Home page | `app/page.tsx` |
| Case-study pages (`/work/<slug>`) | `app/work/[slug]/page.tsx` |
| CV generator | `scripts/build-cv.mjs` → `cv/cv.html` + `public/cv.pdf` |
| Link-preview image | `app/opengraph-image.tsx` |

After editing `lib/content.ts`, run `pnpm cv` so the CV stays in sync with the site.

## Assets still needed

Put screenshots in `public/work/<slug>/` and set each `src` in `lib/content.ts` (for example `src: "/work/pagia/home.png"`). Until then each slot shows a striped **"Screenshot needed"** placeholder.

Tips for sharp screenshots:
- Add `size: [width, height]` (the image's pixel size) so the frame matches the image exactly. Without it, desktop shots are cropped to 16:10 and phone shots to 9:19.5, and wide images get cut at the sides and blown up (blurry).
- Got a light and a dark version? Use `src` for light and `srcDark` for dark; the image follows the site theme.
- Crop off any browser-chrome strip at the top edge, and save PNG or high-quality WebP (not heavily compressed). Next.js resizes them and serves at quality 90.

**Go-Roadee** (`public/work/go-roadee/`)
- [x] Driver app: new trip request, pickup, trip in progress (light + dark, from the app's demo data in a browser)
- [ ] Rider app screens (phone, ~1170×2532). The rider app doesn't run in a browser as-is (expo-sqlite web), so these need a device capture.
- Admin dashboard is intentionally not shown.
- [ ] App Store / Google Play links (once published)
- [ ] Set `live: true` on the go-roadee.com link once the landing page is up

**Pagia** (`public/work/pagia/`)
- [x] pagia.io home / hero (desktop), `home.webp`
- [x] App: discover screen, `app-discover-light.webp` + `app-discover-dark.webp`
- [x] App: book detail (phone, light + dark)
- [x] App: reader (phone)
- [ ] Optional: demo video or Expo preview link for the app

**Integra Health** (`public/work/integra-health/`)
- [x] integrahealth.africa homepage (desktop + phone), taken from the live site
- [ ] Optional: patient portal screens, if you can share them

**Cubeberify** (`public/work/cubeberify/`)
- [x] cubeberify.com home / hero (desktop), `home-light.webp` + `home-dark.webp` (switches with the site theme via `srcDark`)
- [x] cubeberify.com on a phone, `phone-light.webp` + `phone-dark.webp`

**Profile**
- [ ] Portrait photo for the About section (4:5, plain background)
- [ ] Dates for Go-Roadee, HDX, Pagia and the Cubeberify project (they show on the site and the CV)
- [ ] Confirm email and social links
- [ ] Set `NEXT_PUBLIC_SITE_URL` on your host when deployed (used for SEO, the sitemap and the CV)
