# Shubham Shiddh — Portfolio

An experimental one-page portfolio for **Shubham Shiddh**, built as an editorial, data-art take on a personal site. Oversized kinetic type, asymmetric project cards, custom SVG data visuals, grain, marquees and a photo rail — all running on React, Vite, Tailwind and Framer Motion.

**Live:** [https://shubham-shiddh.onrender.com/](https://shubham-shiddh.onrender.com/)

> **Status:** deployed and build-clean. Some personal content is still intentionally marked as a placeholder. See [What still needs your content](#what-still-needs-your-content).

---

## Run locally

Requirements: **Node.js 20+** and npm.

```bash
cd portfolio
npm install
npm run dev
```

Then open the URL Vite prints (by default `http://127.0.0.1:5190/`).

Production build and local preview:

```bash
npm run build
npm run preview
```

> **Windows note:** this project keeps the `rollup` → `@rollup/wasm-node` override in `package.json` so the build also works on machines where Application Control blocks Rollup's native binary. Do not remove it unless you know your machine allows the native module.

---

## Edit the content

Almost all words, links and images live in one file:

```
src/data/portfolio.js
```

That file controls:

| Export | What it changes |
| --- | --- |
| `site` | Name, email, city, GitHub/LinkedIn links, site URL |
| `navLinks` | Top navigation and the mobile menu |
| `hero` | Hero eyebrow, name lines, intro, CTA labels, photo frames |
| `about` | Bio paragraphs, facts, skills, rotating badge copy |
| `projects` | The four project cards, tags, links, accent colours |
| `work` | Work section heading and GitHub CTA |
| `archive` | Photo rail images, alt text and captions |
| `contact` | Contact heading, copy and closing line |
| `footer` | Small footer note |

Search for `TODO` in the project to find every placeholder:

```bash
grep -rn "TODO\|\[YEAR\]" src index.html public
```

### What still needs your content

These are deliberately **not invented** — replace them with real details:

1. **More of your photos.** The hero collage now uses three of your supplied photos (`shubham-main`, `shubham-alt`, `shubham-square`) and the archive opens with one of them. The other four archive frames are still temporary Unsplash stock. Replace them, update the `archive.images` entries, and keep the alts honest.
2. **Project years and links.** Each project currently shows `YEAR / [YEAR]` and points to your GitHub profile. Add the year and the exact repository URL for each project.
3. **Project outcomes (optional).** A metric, result or lesson per project would make the cards stronger. Only add what actually happened.
4. **A custom domain (optional).** The live site currently uses `https://shubham-shiddh.onrender.com/`. If you buy a domain later, follow [Set the real domain](#1-set-the-real-domain).
5. **Optional extras.** Resume link, X/Instagram, a longer bio, or a contact form.

### Replace the hero photos

The hero is a small photo collage with an auto-playing frame carousel. Edit `hero.frames` in `src/data/portfolio.js`:

```js
frames: [
  {
    src: "/images/shubham-main.jpg",
    webp: "/images/shubham-main.webp",
    alt: "Portrait of Shubham Shiddh, frame one.",
    width: 1000,
    height: 1250,
    caption: "FRAME 01",
    position: "50% 30%", // CSS object-position
  },
  // add or remove frames — the count, thumbnails and controls update automatically
]
```

The carousel pauses on hover/focus, has visible thumbnails and a pause button, and is disabled automatically under `prefers-reduced-motion`. If you keep fewer than three frames, update the two mini-photo references (`frames[1]`, `frames[2]`) in `src/components/Hero.jsx` or keep at least three.

### Replace a photo

1. Export a **JPG** and a **WebP** with the same base name, for example `studio.jpg` and `studio.webp`.
2. Put both in `public/images/`.
3. Update the entry in `src/data/portfolio.js`:

```js
{
  src: "/images/studio.jpg",
  webp: "/images/studio.webp",
  alt: "Describe the photo for someone who cannot see it.",
  caption: "STUDIO / 006",
  width: 1600,   // real pixel width
  height: 1200,  // real pixel height
}
```

The layout crops images with CSS (`object-fit: cover`), so the original aspect ratio does not need to match. Keep files under ~300 KB each where possible.

### Change fonts

The site self-hosts four WOFF2 files in `public/fonts/`:

- Bricolage Grotesque (display)
- Instrument Serif (regular + italic)
- Space Grotesk (body/UI)

They are loaded with `@font-face` at the top of `src/index.css`. If you swap them, update both the font files and the `@font-face` / `font-family` declarations.

---

## Domain & deployment

The site is currently live at:

```
https://shubham-shiddh.onrender.com/
```

That URL is already set in:

- `index.html` — canonical link, Open Graph/Twitter URLs, JSON-LD `url` and `image`
- `public/robots.txt` — sitemap URL
- `public/sitemap.xml` — page URL
- `src/data/portfolio.js` — `site.url`

### 1. Change the domain later (optional)

If you buy a custom domain, do a global find-and-replace of `https://shubham-shiddh.onrender.com` with the new URL in the files above, rebuild, and redeploy. Then add the custom domain in Render under **Settings → Custom Domains** and follow Render's DNS instructions.

The social preview image is `public/og-image.png` (1200 × 630). Regenerate or replace it if your positioning changes.

### 2. Check the basics

```bash
npm run build
npm run preview
```

- Open the site at desktop and phone widths.
- Click every project, social link and `mailto:` link.
- Tab through the page: skip link, nav, project cards, footer.
- Turn on your OS "reduce motion" setting and confirm the site still reads well without animation.

---

## Deploy

### Render (live setup)

The current service is:

- **Repository:** `shubham641-max/shubham-shiddh-portfolio`
- **Branch:** `main`
- **Build Command:** `npm ci && npm run build`
- **Publish Directory:** `dist`
- **Live URL:** `https://shubham-shiddh.onrender.com/`

Any push to `main` triggers a new deploy. To set up a fresh service:

1. In the [Render dashboard](https://dashboard.render.com/), choose **New → Static Site**.
2. Connect the repository and branch.
3. Set the build command and publish directory shown above.
4. Create the service. Render installs, builds and serves `dist`.
5. Add a custom domain in **Settings → Custom Domains** if you have one, then point your DNS records as Render instructs.

There is no client-side router, so no rewrite rules are needed.

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- Base directory: `portfolio` if the repo contains the parent folder.

### Vercel

- Framework preset: **Vite**
- Root directory: `portfolio`
- Build command: `npm run build`
- Output directory: `dist`

---

## Google Search Console

Already set up:

- **Property:** URL prefix `https://shubham-shiddh.onrender.com/`
- **Verification:** HTML file — `public/google0a57a4608d24e769.html`, which must stay on the site. Do not delete it, or verification will be lost.
- **Sitemap:** `https://shubham-shiddh.onrender.com/sitemap.xml` submitted, status **Success**.

If you ever need to redo this on a new domain:

1. Sign in to [Google Search Console](https://search.google.com/search-console/) with your Google account.
2. Add a **URL prefix** property using the exact live URL. Use **URL prefix**, not **Domain**, because `onrender.com` DNS is controlled by Render.
3. Verify ownership with either method Google offers:
   - **HTML tag:** copy the `<meta name="google-site-verification" ...>` tag into the `<head>` of `index.html`, push to GitHub, wait for Render to redeploy, then click **Verify**.
   - **HTML file:** put Google's verification file in `public/`, push, wait for the deploy, then verify.
4. Open **Sitemaps** and submit `https://<your-domain>/sitemap.xml`.
5. Use **URL Inspection** on the homepage and click **Request indexing** (this has a small daily quota, so retry the next day if Google says "Quota Exceeded").
6. Check **Pages** after a few days to see whether the homepage is indexed.

This makes the site *eligible* for Google Search. It does **not** guarantee a listing or ranking — Google decides what to crawl and index, and a new personal site can take days to weeks (sometimes longer) to appear.

To strengthen name searches, add the portfolio link to your **LinkedIn profile**, **GitHub profile/repo homepage**, and anywhere else your name appears. Also keep `robots.txt` open and the canonical URL matching the live domain exactly.

---

## Accessibility & motion

- Semantic landmarks (`header`, `main`, `footer`, `section`), one `h1`, ordered headings.
- Skip link, visible focus styles, keyboard-operable mobile menu with focus trapping and Escape to close.
- Custom cursor is an **additional** pointer accent only; native cursors and normal controls remain.
- Project information is never hover-only — everything is present in the card text.
- `prefers-reduced-motion: reduce` disables the marquee, grain animation, parallax, split-text entrances and decorative transitions.
- Decorative SVGs and oversized background type are `aria-hidden`.
- Images have alt text, explicit dimensions and `loading="lazy"` outside the hero.

## Performance notes

- Self-hosted WOFF2 fonts, preloaded for the two primary faces.
- Images served as WebP with JPG fallback, lazy-loaded below the fold.
- Framer Motion loaded through `LazyMotion`/`domAnimation` to keep the bundle smaller.
- Production build (gzip): roughly **85 KB JS + 8 KB CSS**, plus images/fonts.
- No analytics, cookies, tracking scripts or external requests at runtime.

---

## Project structure

```
portfolio/
├─ index.html              # metadata, OG/Twitter tags, JSON-LD, noscript fallback
├─ public/
│  ├─ favicon.svg
│  ├─ favicon-64.png
│  ├─ apple-touch-icon.png
│  ├─ og-image.png
│  ├─ robots.txt
│  ├─ sitemap.xml
│  ├─ fonts/               # self-hosted WOFF2
│  └─ images/              # personal hero frames + archive (JPG + WebP)
├─ src/
│  ├─ App.jsx
│  ├─ index.css            # design system, layout, motion, responsive rules
│  ├─ data/portfolio.js    # ← edit content here
│  └─ components/
│     ├─ Navbar.jsx  Hero.jsx  About.jsx  Work.jsx  Archive.jsx
│     ├─ Contact.jsx  Footer.jsx  ProjectArt.jsx
│     └─ ui/              # Reveal, SplitText, Marquee, Cursor, Grain, …
└─ vite.config.js
```

---

## Credits

- Photography: personal photos supplied by Shubham plus [Unsplash](https://unsplash.com/license) stock placeholders (some archive frames are not personal photos).
- Fonts: Bricolage Grotesque, Instrument Serif and Space Grotesk via [Google Fonts](https://fonts.google.com/) (SIL Open Font License).
- Icons: [Lucide](https://lucide.dev/).
- Motion: [Framer Motion](https://www.framer.com/motion/).
- Stack: React, Vite and Tailwind CSS.

All personal details on the site come from the supplied resume. Anything not backed by that source is either a placeholder or clearly labelled as temporary stock.
