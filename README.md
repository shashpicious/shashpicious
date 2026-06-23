# shashikumar.com

A minimal, fast, text-first personal site. Next.js (App Router) + Tailwind CSS v4.
Inspired by benji.org / paulgraham.com — typography does the work, monochrome
palette, no unnecessary animation. Light/dark follows the system preference.

## Editing the site

**Everything lives in one file: [`content.json`](./content.json).**

Change copy, links, projects, experience, writing, philosophy, and the "Now"
list there — no component edits needed. A few notes:

- `meta.url` is used for canonical URL, sitemap, robots, and the social card.
  Set it to your real domain.
- A project or writing entry with an empty `"url": ""` renders as plain text
  (writing entries also get a "Soon" tag). Add a URL to make it a link.
- `links` drives both the hero and footer link rows, plus the SEO `sameAs`.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build && npm start
```

## Deploy to Vercel

Push to GitHub and import the repo at [vercel.com/new](https://vercel.com/new),
or:

```bash
npm i -g vercel
vercel        # preview
vercel --prod # production
```

Framework preset, build command, and output are auto-detected — no config
needed. Set your domain in `content.json` (`meta.url`) before going live.

## SEO

- Per-page metadata, Open Graph + Twitter card (`app/layout.tsx`)
- Auto-generated `sitemap.xml` and `robots.txt`
- `Person` JSON-LD structured data
- Dynamically rendered Open Graph image (`app/opengraph-image.tsx`)

## A note on the placeholders to verify

- `links.linkedin` is a best guess — confirm the handle.
- `links.email` is the Amber work address — swap for a personal one if you'd
  rather not use it publicly.
- Writing entries are placeholders with no URLs yet.
