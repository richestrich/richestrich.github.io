# FU Haijun — personal academic website (demo)

A static, no-build academic homepage. The visual language borrows from
[thesfcnetwork.com/jobs](https://thesfcnetwork.com/jobs): warm paper, caramel
accent, thin rules, pill navigation and compact, data-like typography.

An earlier version in the style of
[kamsekar.github.io](https://kamsekar.github.io/) is kept next to this folder as
`../website-demo-v1-kamsekar/` for comparison.

## Preview

Double-click `index.html`, or run:

```powershell
Start-Process .\index.html
```

No server, no build step, no dependencies. All links are relative, so the site
also works when opened directly from disk.

## Pages

**Home · Research · Code & Data · CV**

- **Home** — name, tagline, photo gallery, icon-only contact row, two choice
  buttons, a four-theme research index, four selected papers with top-three
  author position and citation counts, news and contact.
- **Research** — four illustrated research themes with figure captions, all 19
  journal articles in one filterable table, two manuscripts in preparation, and
  method links into Code & Data.
- **Code & Data** — five method-tagged repositories, a “how a request works”
  strip, and a sixth guidance card, plus the repository plan.
- **CV** — education, research experience, awards, first-author and selected
  co-authored papers with DOIs; A4 print stylesheet that also works from dark mode.

About has been removed as a separate page because its unique content was either
already on Home or belongs in the CV. `about.html` is now a small redirect to
the home page.

`talks.html` is kept in the folder but deliberately **not** in the navigation,
because there is no content yet. Add it back when there is.

`publications.html` is a redirect to `research.html#publications`.

## Content architecture

| Page | Job |
|---|---|
| **Home** | Who you are, how to contact you, what you work on, four selected papers, what is new |
| **Research** | The full research narrative and the complete publication record |
| **Code & Data** | Reusable inputs, scripts and post-processing, grouped by method |
| **CV** | The formal record: education, experience, awards, selected papers |

This removes the old repetition: Home no longer carries the full publication
list, Research no longer carries education/awards, and About no longer repeats
the bio and CV.

## Name

The site displays **FU Haijun** (surname first, uppercase), as requested.
Publication author lists keep the published form — `Haijun Fu`, `H. Fu` or
`Fu, H.` — because that is how the papers are indexed.

## Design tokens

The stylesheet lives in `assets/css/style.css`. Light palette:

```css
--bg: #FAF9F6;        /* warm paper */
--surface: #FFFFFF;   /* cards, header */
--surface2: #F5F0EB;  /* nav pill, media wells */
--border: #E8E4DF;
--border2: #D5CDC3;
--text: #1A1A1A;
--text2: #5F5A54;
--text3: #6B655F;
--accent: #C4956A;    /* caramel fill */
--accent-ink: #7C4C26;/* accessible link and label ink */
--accent-bg: #F5EDE5;
--accent-hover: #EFE1D3;
--accent-contrast: #FFFAF5;
```

`--accent` is reserved for fills and borders. Text uses `--accent-ink`, which
was darkened to meet WCAG AA at small sizes. The top-right sun/moon button
switches a dark palette and stores the choice in `localStorage`; the inline
script in each page’s `<head>` applies it before paint. The dark palette uses
`#1F1B17` as the page background.

Type is set in Inter with a Segoe UI / system fallback. The container is
`1200px` wide, with `32px` side padding on desktop and `20px` on mobile.

## Buttons on the home page

- The hero has two choice buttons (**Explore the research** and **View academic
  CV**). Both preview the caramel fill on hover and keep the filled state for
  the session after a click. The icons under the portrait are the contact row:
  Google Scholar, GitHub, LinkedIn and email.
- The four items under **Research focus** are a research-theme index, not
  buttons competing with the hero choice buttons. Each jumps to
  `research.html#defect-kinetics`, `#recombination`, `#grain-boundaries` or
  `#long-term`.
- Selected-paper rows open the DOI. The single **All 19 publications** button
  goes to the complete, filterable record.
- The profile dots switch between the ID photo and two personal photos; they
  are real buttons with `aria-pressed`, not a hover-only effect. Hovering the
  portrait for five seconds starts an automatic five-second rotation, which
  stops when the pointer leaves.

## Research and citation counts

The research page lists all 19 journal articles in one table, ordered by year
(newest first) and then by author position. A filter switches between all 19,
the single first-author paper and the 18 co-authored papers. The four most-cited
papers are no longer a separate section; they sit in the same table, with the
citation count still shown in its own column. Author lists are shown in full so
that H. Fu’s position is visible even on multi-author papers. The two
first-author manuscripts are in a separate section because they are not
indexed yet.

Citation counts are from **OpenAlex** (November 2026), not Google Scholar.
They will differ from Scholar, so update the numbers in `research.html` if you
prefer another source.

## Code and GitHub plan

The Code & Data page is organised by method, not by paper:

| Repository | Methods | Contents |
|---|---|---|
| `md-lammps` | MD, LAMMPS | input decks, EAM potential notes, cascade/relaxation examples |
| `tfmc-lammps` | tfMC, LAMMPS | force-bias implementation, time stamping, example runs |
| `okmc-mmonca` | OKMC, MMonCa | input generation, parameter sweeps, cluster analysis |
| `defect-analysis` | Python, OVITO | Wigner–Seitz, residence time, event detection |
| `paper-figures` | Python | figure scripts for papers and this site |

Recommended GitHub habits:

1. One repository per method, with a README that states the paper DOI, the
   LAMMPS/MMonCa version and the input files.
2. Keep paper-specific inputs under `examples/` and tag a release when the
   paper is accepted.
3. Add a `CITATION.cff` so the repository is citable.
4. When the repositories are public, replace each “Request code” pill with a
   GitHub link using the same names; the research-page method links will keep
   working.

There is no personal public GitHub profile yet, so the page says “request by
email”. This is the biggest remaining gap relative to the SciLi examples.

## What was adjusted after the SciLi review

The [SciLi examples page](https://www.scilio.app/examples) and its PhD-student
notes emphasise: papers ship with artifacts, freshness is visible, the site
says who you are, curation beats completeness, and the profile plumbing
(Scholar, ORCID, GitHub) matters.

Changes made here:

- Removed the duplicated publication lists from the home page; there is now one
  Research & Publications page, with a three-paper teaser on Home.
- Put all 19 journal articles in one table, ordered by year and then author
  position; the high-cited papers are no longer a separate section.
- Removed the empty Talks & Teaching page from the navigation; the file stays
  for later.
- Merged About into Home and the CV, so education/experience/awards appear once.
- Kept the dated News items and the “Last updated” footer.
- Kept Scholar, ORCID and CityU Scholars; added a light/dark toggle.
- Added an open-access PDF for the Nature Communications paper.

Still to improve:

- **Personal GitHub and per-paper code/data badges** — see the repository plan.
- **Talks** — add real talks and teaching, then put `talks.html` back in the nav.

## Second design pass (November 2026)

This pass focused on hierarchy, button movement and cross-references rather
than adding pages:

- Home now has one research index, selected papers with author position and
  citation counts, then news and contact. The separate “Start here” pathway was
  removed because it duplicated the same three routes.
- The “At a glance” card was removed; the PhD/affiliation sentence now sits in
  the biography, and the portrait has an icon-only contact row underneath.
- Research has a sticky “On this page” bar, figure captions, a publication
  summary, author-position badges and a filter (all / first author /
  co-authored). Full author lists make H. Fu visible on every paper.
- Publication metadata was checked against OpenAlex; the table is now ordered
  by year and then author position, matching what the page says.
- The JPCA bithiophene paper was removed from Research and the CV: it belongs to
  a different author with the same name. The corrected count is 19 journal
  articles: 1 first-author and 18 co-authored.
- Code & Data has a six-card grid (five repositories plus a “not sure which
  one” card), a three-step request explanation and explicit private/request
  status. “Request by email” no longer uses an external-link arrow.
- CV includes the first-author Acta Materialia paper, DOIs and the most-cited
  co-authored paper; the final “References” section was removed.
- Removed the Joule “Code” badge: the linked `AGAT` repository returns 404.
  Do not restore it until a real public repository exists.
- Added a five-second hover photo rotation on top of the dot controls, icon-only
  social links, optional cookieless Cloudflare analytics, `.nojekyll` and a
  GitHub Actions Pages workflow.
- Added a skip link, visible focus rings, 40px header controls, 28px photo-dot
  targets, accessible form of the photo gallery, `prefers-reduced-motion`
  support and a print palette that resets dark-mode colours to black on white.
- Added `Person` structured data, `og:site_name`, `twitter:card`, theme-color
  and `noindex` on the two redirect pages.

## What is real, and what is a placeholder

| Item | Status |
|---|---|
| Name, affiliation, education | From the public CityU Scholars profile (Nov 2026) |
| Publications and DOIs | From OpenAlex / CityU Scholars / Google Scholar (Nov 2026) |
| Awards | Research Tuition Scholarship (2024, 2025); Outstanding Academic Performance Award (2025) |
| Photo | Default CityU headshot; the three dot buttons switch between `portrait.jpg`, `photo-1.jpg` and `photo-2.jpg` (converted from `personalphoto/`) |
| Email | Set once in `assets/js/config.js` (currently `haijunfu2-c@my.cityu.edu.hk`) |
| Analytics | Cloudflare Web Analytics; add a token in `config.js` to enable, empty disables it |
| Talks & Teaching | File kept, not in the nav |
| Code & Data | “Request by email” because no public repositories were found |
| Manuscripts | Working titles from the thesis publication list; update when submitted |

## Editing

- **Text**: each page is a standalone `.html` file. Edit it directly.
- **Email**: edit `assets/js/config.js`; all `data-email` links update.
- **Colours and fonts**: `assets/css/style.css`, variables in `:root` and
  `html[data-theme="dark"]`.
- **Images**: replace files in `assets/img/` and keep the same filenames.
  The profile card uses `portrait.jpg` by default; the three dot buttons switch
  to `photo-1.jpg` / `photo-2.jpg`, and five seconds of hover starts an
  automatic five-second rotation.
- **CV PDF**: open `cv.html`, click **Print / save as PDF**, choose A4.
- **BibTeX**: `assets/files/fu2025.bib` (Acta Materialia).
- **Social icons**: set `social.github` and `social.linkedin` in
  `assets/js/config.js`; empty values keep those icons hidden.
- **Analytics**: set `cloudflareAnalyticsToken` in `assets/js/config.js`. The
  Cloudflare beacon is cookieless and is not loaded when the token is empty.
- **Navigation**: repeated in each page; update all four pages if you add one.
- **Theme**: the toggle stores `theme` in `localStorage`; the head script
  applies it before the page paints.

## Publishing for free

The folder is already a GitHub Pages-ready static site: it includes `.nojekyll`
and a workflow at `.github/workflows/pages.yml`.

1. Create a GitHub account.
2. Create a repository named `<username>.github.io` (public), or any project
   repository if you prefer `https://<username>.github.io/<repo>/`.
3. Upload the **contents** of this folder to the repository root (or `git push`).
4. Repository **Settings → Pages → Build and deployment**:
   - easiest: source = *Deploy from a branch*, branch = `main`, folder = `/ (root)`;
   - or source = *GitHub Actions* and let the included workflow deploy on each push.
5. Wait a minute, then open `https://<username>.github.io`.

All links are relative, so the site also works from a project subpath such as
`https://<username>.github.io/academic-site/` without a build step.

Optional custom domain:

1. Buy a domain (Cloudflare Registrar, Porkbun, Namecheap, …).
2. Add a file named `CNAME` containing only your domain, e.g. `haijunfu.com`.
3. At your DNS provider, add a `CNAME` record for `www` pointing to
   `<username>.github.io` (and an `A`/`ALIAS` record for the apex if supported).
4. In GitHub Pages settings, enter the custom domain and enable HTTPS.

## Design notes

- The header is a three-column grid: name left, pill navigation centred, theme
  button right. Below `900px` it becomes a compact logo / theme / menu row.
- The home profile card shows the ID photo by default; three labelled dot
  buttons switch to the two personal photos. Inactive images are
  `aria-hidden`, so screen readers only announce the visible photo. Hovering
  for five seconds starts an automatic five-second rotation.
- Research figures are `<figure>`-like blocks with a short caption and an
  “Enlarge” affordance; the caption carries the takeaway so the chart is not
  the only explanation.
- Research publications are rows: year, title, full author list, venue, author
  position, citation count, DOI and (where available) BibTeX or PDF.
- Code repositories are cards with method tags, a private/request status and
  stable anchor IDs; a sixth card handles “not sure which repository”.
- The CV has a print stylesheet (`@page A4`) and hides the header, footer and
  button on paper. It also resets every colour variable to black on white, so
  printing from dark mode is safe.
- The site has no build step and no external JavaScript by default. The only
  optional external script is the cookieless Cloudflare analytics beacon, and
  it is loaded only when a token is set in `config.js`.
