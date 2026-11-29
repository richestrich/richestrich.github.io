# FU Haijun — academic website

Source of <https://richestrich.github.io>, a static academic homepage for Haijun Fu
(PhD candidate, City University of Hong Kong). No build step, no framework and no
dependencies: every page is a standalone HTML file that also works when opened
from disk.

## Pages

| File | Page | Notes |
|---|---|---|
| `index.html` | Home | Bio, research index, four selected papers, news, contact |
| `research.html` | Research | Four themes, all 19 journal articles, manuscripts |
| `code.html` | Code & Data | Methods and repository plan |
| `cv.html` | CV | Print to A4 PDF from the browser |
| `about.html` | — | `noindex` redirect to `index.html` |
| `publications.html` | — | `noindex` redirect to `research.html#publications` |
| `talks.html` | — | Talks & Teaching; kept out of the nav until it has content, `noindex` |

Home lists only papers where H. Fu is one of the first three authors; Research
carries the complete record with full author lists and author position.

## Structure

```
index.html  research.html  code.html  cv.html
about.html  publications.html  talks.html
assets/
  css/style.css        all styles, light and dark palettes
  js/site.js           nav, theme toggle, photo dots, analytics
  js/config.js         email, social links, analytics token
  img/                 portrait, two personal photos, four research figures, favicon
  files/fu2025.bib     BibTeX for the Acta Materialia paper
.github/workflows/pages.yml   deploy to GitHub Pages
robots.txt   .nojekyll   README.md   .gitignore
```

Total size is under 1 MB, well inside the GitHub Pages limits.

## Preview locally

Double-click `index.html`, or run:

```powershell
Start-Process .\index.html
```

All links are relative, so the site also works from a project subpath such as
`https://<username>.github.io/<repo>/`.

## Publishing

The repository is a GitHub Pages **user site** (`richestrich.github.io`), so the
repository root is the site root.

Deployment uses GitHub Actions: `.github/workflows/pages.yml` uploads the
repository root on every push to `main`. Set **Settings → Pages → Source** to
**GitHub Actions** once. If you prefer **Deploy from a branch** (`main`, `/root`)
instead, delete the workflow file first — otherwise every push starts a run that
fails, because Pages is served from the branch rather than from the run.

Changes are live only after a commit and push; a push normally publishes in one
or two minutes.

Optional custom domain: add a `CNAME` file containing only the domain, point a
`www` CNAME record at `richestrich.github.io`, then enter the domain in the Pages
settings and enable HTTPS.

## Editing

- **Text** — each page is a standalone `.html` file; edit it directly.
- **Email** — `assets/js/config.js`; every `data-email` link follows it.
- **Social icons** — `config.js`; an empty string hides that icon.
- **Colours and type** — `assets/css/style.css`, variables in `:root` and
  `html[data-theme="dark"]`.
- **Images** — replace files in `assets/img/` keeping the filenames. The profile
  card uses `portrait.jpg`; the dot buttons switch to `photo-1.jpg` and
  `photo-2.jpg`.
- **CV PDF** — open `cv.html`, then Print / save as PDF, A4.
- **BibTeX** — `assets/files/fu2025.bib`.
- **Analytics** — `cloudflareAnalyticsToken` in `config.js`; the cookieless
  Cloudflare beacon loads only when a token is set.
- **Navigation** — repeated in each page; update every page when adding one.
- **Theme** — the toggle stores `theme` in `localStorage` and is applied before
  first paint by the inline script in each page's `<head>`.

## Content maintenance

- Publication metadata and citation counts on `research.html` were taken from
  OpenAlex in November 2026; refresh the numbers when they change.
- The two manuscripts on `research.html` and `cv.html` are working titles; update
  them when the papers are submitted or published.
- `README.md`, `.gitignore` and `.github/` are excluded from crawlers in
  `robots.txt`. The local review reports (`*审核*报告*.md/.pdf`) are matched by
  `.gitignore` and are never committed or deployed; other files are only
  published when they are tracked by git.

© 2026 FU Haijun.
