# G.R.I.D — Society Website

Built with Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide Icons.

## 1. Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## 2. Edit content (no code required)

Everything editable lives in two files:

- **`constants/config.ts`** — society name, tagline, description, images, social
  links, application (Google Form) link, contact email, location, department
  copy, "Why Join" cards, timeline steps, rules, and FAQ.
- **`constants/theme.ts`** — brand colors (also mirrored in `app/globals.css`
  CSS variables — keep both in sync if you change colors).

Images referenced in `constants/config.ts` (`images.logo`, `images.hero`, etc.)
point to files in `/public`. Replace the file at that path, or change the path
in the config, to swap any image site-wide.

## 3. Project structure

```
app/                  Routes, layout, metadata, robots.ts, sitemap.ts
components/
  sections/           One file per homepage section (Hero, About, Departments, ...)
  ui/                 Reusable primitives (buttons, cards, icons, animations)
  navbar.tsx, footer.tsx
constants/
  config.ts           Single source of truth for all site content/links
  theme.ts             Brand color reference
types/                Shared TypeScript types
public/               Static assets (logo, images, favicon)
```

## 4. Fonts

The build ships with a system-font stack (no external network call at build
time) so it always builds even offline or behind a firewall. To use a Google
Font like Inter instead, once you have normal internet access:

```tsx
// app/layout.tsx
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// add inter.variable to the <body> className
```

Then set `--font-sans: var(--font-inter);` in `app/globals.css`.

## 5. Deploy to Vercel

**Option A — Vercel dashboard (recommended, zero config)**
1. Push this project to a GitHub repository.
2. Go to https://vercel.com/new and import the repository.
3. Vercel auto-detects Next.js — leave all settings on default.
4. Click **Deploy**. Done in ~1 minute.

**Option B — Vercel CLI**
```bash
npm install -g vercel
vercel        # first deploy, follow the prompts
vercel --prod # promote to production
```

No environment variables are required — the site has no backend/database.

## 6. Before going live, replace the placeholders

- `public/logo.svg` — swap for the real G.R.I.D logo (SVG or PNG both work;
  just update the path in `constants/config.ts` if you rename the file).
- `public/og-image.svg` — social share preview image (ideally a real
  1200x630 PNG for best compatibility across platforms).
- `public/departments/*.svg` — optional department imagery.
- `siteConfig.url` in `constants/config.ts` — set to your real production
  domain once you have one (used for SEO metadata, sitemap, and Open Graph).
- `siteConfig.contactEmail`, `socialLinks` URLs — already point to
  placeholder handles; update to the real accounts.

## 7. Notes

- Dark mode is the default; the toggle in the navbar switches to light mode
  (persisted via `next-themes`, no flash on load).
- The Google Form is embedded responsively on the Apply section; if the
  iframe fails to load it falls back to a button that opens the form in a
  new tab.
- Reduced-motion is respected throughout (see `@media (prefers-reduced-motion)`
  in `globals.css` plus manual checks in cursor/background components).
