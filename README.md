# rishikgiri.github.io

Personal portfolio for Rishikesh Giri. It's built with Next.js 16 (App Router), Tailwind CSS 4 and Framer Motion, and exported as a fully static site for GitHub Pages.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static export → ./out
```

To preview the production build locally, run `npm run build` then `npm start` (serves `out/` on http://localhost:3000). `next start` does not work with a static export.

## Editing content

All text on the site lives in **[`src/data/profile.ts`](src/data/profile.ts)**. Search that file for `TODO` to find what's still missing.

- An empty string or empty array **hides** the related section, so nothing unfinished is ever shown to visitors.
- Adding entries to `projects` turns on the Projects page, its nav tab, the home page "Featured projects" section and the "View Projects" button. Set `featured: true` on up to 3 projects.
- Adding entries to `experience` shows the timeline on the About page.
- Setting `contact.email` adds email links across the site.
- Put any avatar or résumé PDF in `public/` and reference it as `/avatar.jpg` or `/resume.pdf`.

## Structure

```
src/
  app/          routes (/, /about, /skills, /projects, /contact), OG image, sitemap, robots
  components/   layout (header, editor tabs, footer), hero, sections, ui primitives, ⌘K palette
  data/         profile.ts — site content
  lib/          nav, SEO helpers, theme + palette helpers
```

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` lints, builds and publishes `out/` on every push to `main`.

1. Push this repo to GitHub as **`rishikgiri.github.io`**. A user site is served from the domain root, so no `basePath` is needed.
2. In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push to `main`.

If you use a different repo name (served at `/<repo>/`), set `basePath: "/<repo>"` in `next.config.ts` and update `site.url` in `profile.ts`. For a custom domain, add `public/CNAME` and update `site.url`.
