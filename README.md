# partbuddy-web

Public website of PartBuddy at <https://partbuddy.github.io>, built with Astro and deployed by
`.github/workflows/deploy.yml` (Pages source: GitHub Actions).

```sh
npm install
npm run build     # astro check + static build into dist/
npm run preview   # serve dist/ on http://localhost:4321
npm test          # release-notes parser
```

## How the site updates itself

Nothing here is edited by hand for a release. The app repository `PartBuddy/partbuddy` is the source
(its `docs/website.md` has the details):

1. **Product facts** (features, tour, standards, models, roadmap) are edited in the app repository in
   `site/site-content.json`. Its site-sync workflow opens the pull request `site-sync/content` here;
   the build check of that pull request fails if a field is missing. Merge it, and the site deploys.
2. **A release** of the app redeploys this site at once (`repository_dispatch: partbuddy-release`). The
   build reads the releases from the GitHub API: the hero shows the version and date, the buttons read
   "Download for Windows" and link the installer, `/changelog.html` lists every release. No release yet
   means "Coming soon". The same run updates the snapshot `src/data/releases.json` by pull request, so a
   build without network or token shows the last known state.
3. **Screenshots** are rendered after each release (`pnpm site:shots`) and arrive as the pull request
   `site-sync/media`. The hero film is still produced by hand.

Positioning copy that is not a product fact stays here: `src/data/compare.ts` (comparison),
`src/data/site.ts` (hero claim, channels, Ko-fi), FAQ in `src/pages/index.astro`.
Landing pages per search topic and the "alternative to …" pages are `src/data/landing.ts`
(one entry = one page `/<slug>.html`, linked from the footer and the sitemap; claims about other products
carry their sources, recheck them when those products change their plans).

**Every page exists in English and German** (Manuel, 12.12.2026). German pages live under `/de/`, the German
homepage is `/de.html`; `src/layouts/Base.astro` lists the pairs (header switch, footer, hreflang), a German
browser arriving at `/` from outside is sent to `/de.html`. Where the German words live:
- product facts: `src/data/site-content.de.json` and the "New in" card `src/data/whats-new.de.md`, both synced
  from the app repository like the English ones (its `tools/site-sync.mjs check` keeps them in step). The sync
  overwrites the card for each release: copy the old one to `src/data/whats-new.de/v<version>.md` first, or the
  German changelog shows that release in English;
- homepage, changelog and press page: the dicts in `src/components/Home.astro`, `Changelog.astro`,
  `PressKit.astro`; hero in `src/data/site.ts`, comparison in `src/data/compare.ts` (`compareDe`);
- landing pages: `src/data/landing.de.ts` (a new landing page needs its German entry there);
- legal pages: `src/pages/de/datenschutz.astro`, `src/pages/de/impressum.astro` next to the English ones.

Test a release locally:

```sh
PARTBUDDY_RELEASES_FIXTURE=test/fixtures/releases.json npm run build
```

Secrets: `PARTBUDDY_RELEASES_TOKEN` here (read access to the releases while the app repository is
private, optional); `SITE_REPO_TOKEN` in the app repository.

## Details

- **Screenshots:** `pnpm site:shots` in the app repository renders them at 1440 × 900 @2x into
  `src/assets/shots/`. `scripts/crop-shots.mjs` cuts each one to the region in `src/data/crops.ts`
  before every build. Missing files render as marked placeholders.
- **Hero films:** `hero-loop.webm`/`.mp4` (40 s, silent, seamless) plays in the hero stage, `hero.webm`/`.mp4` (the 1:32 overview, silent; German 1:33) opens in a dialog from "Watch the overview"; `hero-poster.jpg` is the poster of both. The German page and press kit take `hero-loop-de`, `hero-de` and `hero-poster-de.jpg` (German app and captions) when they exist. Recorded from release v0.3.18 with a scripted assistant (`werkzeuge/aufnahme/szenen/hero-0318.ts [--sprache de]` in the marketing repo), cut with `video/scripts/hero0318_daten.py` there.
- **Lighthouse on this server:** run Chrome with `--disable-gpu`. Without a GPU, headless Chrome
  waits up to 350 ms for its software GPU process, which shows up as about 1.5 s of blocking time.
- **Dark only:** the site uses the `<name>-dark.png` shots and falls back to `<name>.png`.
- **Logos:** `src/assets/logos/`, mapped by name in `src/components/Brand.astro`; a name in `worksWith`
  without a logo shows as text. Sources and licences in `THIRD-PARTY-NOTICES.md`.
- **Social image:** `public/og.png` (1200 × 630), built by `python scripts/make-og.py` (Pillow, NumPy) from
  `clarify-dark.png`; rerun it after new screenshots when the app looks different.
- No tracking, no cookies, no external requests, nothing stored in the browser.
