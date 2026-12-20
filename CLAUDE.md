# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # dev server at http://localhost:4321
npm run build     # production build to ./dist/
npm run preview   # preview the ./dist/ build locally
npx astro check   # TypeScript type-check all .astro files
```

No test runner or linter is configured yet.

## Environment Variables

Copy `.env.example` → `.env`:

```
PUBLIC_GA4_ID=G-XXXXXXXXXX        # Google Analytics 4
PUBLIC_CLARITY_ID=xxxxxxxxxx      # Microsoft Clarity
GITHUB_LANG_TOKEN=github_pat_...  # GitHub PAT for language stats (build-time only)
```

- Analytics run via **Partytown** (`type="text/partytown"`) in `src/layouts/layout.astro` — do not change this pattern.
- `GITHUB_LANG_TOKEN` is used only in Astro frontmatter at build time and never exposed to the browser. Fine-grained PAT with Metadata: Read-only + All repositories. Do NOT prefix with `PUBLIC_`.
- GitHub Actions Secrets must include all three: `PUBLIC_GA4_ID`, `PUBLIC_CLARITY_ID`, and `LANG_STATS_TOKEN` (the value of `GITHUB_LANG_TOKEN`; GitHub rejects secret names starting with `GITHUB_`, so `deploy.yml` maps it back to `GITHUB_LANG_TOKEN`).

## Deployment

GitHub Actions (`.github/workflows/deploy.yml`) builds and deploys to **GitHub Pages** on:
- Every push to `main`
- Weekly cron: every Sunday 00:00 UTC (09:00 JST) — keeps GitHub language stats fresh

The `develop` branch is used for active development; PRs merge into `main` to trigger deploy.

## Versioning

`package.json` `version` follows a self-defined SemVer (see issue #11). Bump once per `develop` → `main` PR, using the largest kind of change it contains:

- **major** — site-wide renewal (e.g. Phase 2 Three.js, full redesign)
- **minor** — new features or visible layout/structure changes (e.g. `/en/`, OGP, new SNS links, section order)
- **patch** — bug fixes and small style tweaks
- **no bump** — content-only updates (Works, articles, timeline entries, images)

Steps: `npm version X.Y.Z --no-git-tag-version` on `develop` and commit (message is just the version, e.g. `2.9.0`) → merge the PR → tag the merge commit on `main` as `vX.Y.Z` and push the tag → optionally `gh release create vX.Y.Z --generate-notes`.

The footer shows the last updated date from the latest commit date (`git log -1`), not the build time, so the weekly cron rebuild doesn't move it.

## Architecture

### Phase plan

The site is built in two phases. See `doc/design-spec.md` for the full spec.

- **Phase 1 (current target):** Static SPA — all sections, CSS/GSAP animations, Works via Content Collections with modal, GitHub API skill bars (build-time), Zenn API articles, i18n skeleton with `lang='ja'` hardcoded.
- **Phase 2:** Three.js camera object (Hero + Works transition), GSAP ScrollTrigger, i18n `/en/` route enabled.

### Key design decisions

**Single-page layout:** One `/` route with `#hero`, `#about`, `#works`, `#timeline`, `#articles` anchor sections. No detail pages — articles link out to Zenn/Qiita externally.

**Works — Content Collections:** Works content lives in `src/content/works/{id}/index.md`. The frontmatter holds card data (title, tags, github, demo, year); the markdown body is the modal article. Images go in `src/content/works/{id}/figures/`. The schema is defined with Zod in `src/content/config.ts`. There is no `src/data/works.ts`.

**Works modal:** Clicking a Works card opens a modal that renders the markdown body of that work's `index.md`. `Works.tsx` is a React Island that handles card display + modal open/close.

**About skill bars:** Language percentages are fetched from the GitHub API at build time inside `About.astro`'s frontmatter using `GITHUB_LANG_TOKEN`. Owner repos (forks excluded) are aggregated, sorted, and top N shown. Manual skills (Figma, AtCoder, etc.) are defined in `src/data/skills.ts` and merged with the API result.

**Content data flow:** `doc/timeline.json` is a planning document; actual data is written directly in `src/data/timeline.ts`. `doc/` files are never imported by the build.

**i18n skeleton:** `src/i18n/ui.ts` defines all text strings via `t(lang, key)`. Never hardcode display strings in components. In Phase 1, `lang` is always `'ja'`. Hero name is `'miruomo.com'`; role is `'STUDENT SOFTWARE ENGINEER'` (no PHOTOGRAPHER).

**Three.js placeholders:** `Hero.astro` contains `<div id="camera-mount" class="camera-placeholder">`. This must be preserved — Phase 2 replaces it with `<CameraScene client:only="react" />`.

**React Islands:** Only interactive components use `client:` directives. `Works.tsx` (card list + modal) is the main Island in Phase 1.

**Image locations:**
- `src/assets/about/` — avatar and other non-work images (Astro WebP optimization)
- `src/content/works/{id}/figures/` — work modal images (Astro WebP optimization)
- `public/icons/`, `public/favicon.*` — static files served as-is, no optimization

**Analytics:** GA4 and Microsoft Clarity use `type="text/partytown"` scripts in `src/layouts/layout.astro`.

### Directory structure (Phase 1)

```
src/
  content/
    config.ts              # Zod schema for Works collection
    works/
      {id}/
        index.md           # frontmatter (card data) + body (modal article)
        figures/           # images referenced in index.md
  components/
    sections/              # Hero.astro, About.astro, Works.tsx, Timeline.astro, Articles.astro
    ui/                    # NavBar.astro, LanguageSwitch.astro
    three/                 # Phase 2: CameraScene.tsx, camera.glb
  data/
    skills.ts              # manual skills (Figma, AtCoder, etc.)
    timeline.ts            # timeline events
  i18n/
    ui.ts                  # t() helper + ja strings
    en.ts                  # Phase 2
  styles/
    global.css             # all CSS custom properties
  pages/
    index.astro
    en/index.astro         # Phase 2 only
  assets/
    about/                 # avatar.jpg (500px+, square)
doc/
  design-spec.md
  timeline.json            # planning draft → transcribed to src/data/timeline.ts
public/
  icons/                   # SNS icons
  favicon.svg / favicon.ico
  CNAME
```

### Design tokens

All CSS custom properties are defined in `src/styles/global.css` (redesigned in v3.0.0). Key values:

- Dark brown surfaces (navbar, hero, footer, work modal) use the `.is-dark` class: `--color-dark: #1C1512`, text `--color-on-dark: #E3D7C9`
- Body sections sit on grey paper: `--color-paper: #DCD8D2`, text `--color-ink: #1C1512`
- `--color-accent: #FF301D` (Film Red) is used sparingly: the period in "miruomo.com", the red line beside a featured work's `impact`, text links (`--color-accent-text` on paper), and the dot under the current nav item
- Font: IBM Plex Sans JP only (400/500/700). No serif, no monospace labels; code in the modal uses `--font-code`
- Avoid: tracked all-caps labels above headings, `→` on links, per-section fade-in animations
- `--ease-smooth: cubic-bezier(0.25, 0.1, 0.25, 1)`
- `--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)`

**Works layout:** the top three works by Featured order (`order` desc, then newest) are shown as large rows with `role`, `impact` and `impactNote` from frontmatter (set them in both `index.md` and `index.en.md`). The rest are a compact list that the Featured / Newest buttons re-sort; the large three never move.

**Footer:** shows the last commit date, the `package.json` version, and the latest non-merge commit subject (gitmoji and version-only commits are skipped). CI checks out with `fetch-depth: 0` for this.
