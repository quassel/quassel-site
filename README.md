# Quassel IRC Website (`quassel-site`)

Sources for the static [Quassel IRC](https://quassel-irc.org) website, built with [Astro](https://astro.build/) and deployed automatically via GitHub Pages (currently staged at [https://quassel-irc.net](https://quassel-irc.net)).

## Local Development

Requires **Node.js** (LTS recommended):

```bash
npm install
npm run dev      # Starts local dev server at http://localhost:4321
```

To test a full production build locally:

```bash
npm run build    # Generates static site into ./dist and builds Pagefind index
npm run preview  # Serves ./dist locally
npm run format   # Rewraps and formats Markdown content files with Prettier
```

## Updating Content (via Pull Requests)

- **Adding a news / release post:** Create a new Markdown file in `src/content/news/YYYY-MM-DD-your-slug.md`:
  ```markdown
  ---
  title: "Quassel 0.14.1 Released"
  date: 2026-01-01
  author: Sputnick
  tags:
    - release
    - announcement
  ---

  Your announcement text here...
  ```
- **Publishing a new Quassel release:**
  - The "Latest stable release" badge, download links, SHA-256 checksums, and file sizes are fetched automatically from [GitHub Releases](https://github.com/quassel/quassel/releases) at build time (`src/data/releases.ts`). Drafts, GitHub Pre-releases, and `-rc`/`-alpha`/`-beta` tags are automatically ignored.
  - Simply publish the stable GitHub Release and add your release announcement post in `src/content/news/` tagged with `release` (use `prerelease` instead for RCs so they appear in Latest News without replacing the featured stable release banner).
  - If you publish a GitHub Release without a blog post change, you can also trigger a rebuild manually via the **Actions → Build and Deploy Quassel IRC Site → Run workflow** button.
  - `FALLBACK_RELEASE` in `src/data/releases.ts` serves as an offline fallback when GitHub's API is unreachable.
- **Adding screenshots:** Drop image files into `public/images/screenshots/` and register them in `src/data/screenshots.ts`.
- **Editing prose pages (`About`, `Privacy Policy`, `Impressum`):** Edit the Markdown files in `src/content/pages/`.
- **Editing structured pages (`Features`, `Downloads`, `Get Involved`):** Templates live in `src/pages/`.

## Deployment

Pushes to `master` trigger `.github/workflows/deploy.yml`, which builds `./dist` and deploys it using the official GitHub Pages Actions workflow (`actions/deploy-pages`).

> **Note:** In GitHub repository settings (**Settings → Pages**), ensure the Build and deployment source is set to **GitHub Actions**. When cutting over from `quassel-irc.net` to `quassel-irc.org`, update `public/CNAME`, `astro.config.mjs` (`site`), and `public/robots.txt`.
