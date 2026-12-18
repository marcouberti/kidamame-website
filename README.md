# Kidamame website

A static, multilingual site for Kidamame's calm, offline apps for kids.

## Tech stack

| Area | Choice |
| --- | --- |
| Templates | [EJS](https://ejs.co/) rendered by a small Node script (`build.js`), no framework or bundler |
| Styles | One plain-CSS file: `src/partials/site-styles.ejs` (design tokens `--k-*`, classes `k-*`) |
| Fonts & icons | Nunito and Instrument Serif (Google Fonts, SIL OFL), Font Awesome 6 (CDN) |
| Languages | English, Italian, French, German, Spanish, Portuguese |
| Hosting | GitHub Pages, serving the generated HTML from the repository root (custom domain in `CNAME`) |
| Dependencies | `ejs` and `fs-extra` (dev only) |

## Useful commands

Install dependencies (first time, or after pulling changes to `package.json`):

```bash
npm install
```

Build the whole site (regenerates every `index.html` and `sitemap.xml`):

```bash
npm run build
```

Start the local server at <http://localhost:3456>:

```bash
npm start
```

Stop the local server: press `Ctrl+C` in the terminal where it runs. If it was started elsewhere (another tab, an editor, a background task), free the port with:

```bash
lsof -ti tcp:3456 | xargs kill
```

Check whether something is already listening on the port:

```bash
lsof -i tcp:3456
```

There is no watch mode: after editing anything in `src/`, run `npm run build` again and reload the browser.

## Project structure

```text
build.js                 Build script: renders every page and writes sitemap.xml
src/
  templates/             One template per page type, rendered once per language
    home.ejs
    discovery.ejs
    press-kit.ejs
    guides-hub.ejs
    guide.ejs            Shared by all 19 guides
  pages/                 English-only legal pages, compiled as they are
    privacy.ejs, terms.ejs, cookie.ejs
  partials/              Head, nav, footer, reusable cards and the stylesheet
  data/                  All copy and configuration (no text lives in the templates)
    i18n.js              Languages, URL prefixes, translation groups, hreflang
    ui-strings.js        Shared UI labels (nav, footer, buttons), all languages
    pages/               Home, Discovery and Press Kit copy (EN + IT inline, other languages in *-locales/)
    guides-hub.js        Guides index page copy
    guides/              The 19 guides: situation.js, pillar.js, alternatives.js (EN + IT),
                         locales/{fr,de,es,pt}.js for the other languages
    apps-catalog.js      Third-party apps reviewed in the guides (+ apps-catalog-locales/)
images/                  All images (prefer .webp)
index.html, it/, fr/ …   GENERATED output: do not edit by hand
sitemap.xml              GENERATED
robots.txt, llms.txt     Hand-written, served as they are
```

## How the build works

`build.js` does three things:

1. **Static pages**: every `.ejs` file in `src/pages/` is compiled to `<name>/index.html`, which gives clean URLs (`/privacy/` instead of `/privacy.html`). The privacy, terms and cookie pages are kept out of the sitemap.
2. **Localized pages**: for each language it renders Home, Discovery, the Press Kit, the Guides index and every guide from the shared templates in `src/templates/`, feeding them the copy from `src/data/`.
3. **Sitemap**: writes `sitemap.xml` with every public URL and its `hreflang` alternates.

Each page receives the same base data: `lang`, `langConfig`, `ui` (shared labels), `alternates` (for `hreflang`), `switchUrls` (for the language menu) and `currentPath`.

## Localization

All language settings live in `src/data/i18n.js`:

- **`LANG_CONFIG`**: for each language, its URL prefix and its localized paths. English has no prefix; the guide and press kit folders are translated (e.g. `/de/ratgeber/`, `/fr/kit-presse/`, `/es/kit-de-prensa/`).
- **`TRANSLATION_GROUPS`**: link the versions of the same page across languages. From these the build generates the `hreflang` tags (plus `x-default`, pointing to English) and the language-menu links. Guide groups are generated automatically from the guide slugs.
- Pages that are not in a translation group (the English-only pages in `src/pages/`) get no `hreflang` tags and no language menu.

Where the copy lives:

| Content | English and Italian | French, German, Spanish, Portuguese |
| --- | --- | --- |
| Shared UI labels | `data/ui-strings.js` | same file |
| Home | `data/pages/home.js` | `data/pages/home-locales/<lang>.js` |
| Discovery | `data/pages/discovery.js` | `data/pages/discovery-locales/<lang>.js` |
| Press Kit | `data/pages/press-kit.js` | `data/pages/press-kit-locales/<lang>.js` |
| Guides index | `data/guides-hub.js` | same file |
| Guides | `data/guides/{situation,pillar,alternatives}.js` | `data/guides/locales/<lang>.js` (keyed by guide id) |
| Reviewed apps | `data/apps-catalog.js` | `data/apps-catalog-locales/<lang>.js` |

The build **fails on purpose** if a guide has no entry in one of the locale files, so a missing translation cannot reach production unnoticed.

### Adding a language

1. Add the language to `LANG_CONFIG` and to every group in `TRANSLATION_GROUPS` (`src/data/i18n.js`).
2. Add it to `SUPPORTED_LANGS` and `GUIDE_BASE_PATHS` in `src/data/guides/index.js`.
3. Add its block to `src/data/ui-strings.js` and to `src/data/guides-hub.js`.
4. Create `home-locales/<lang>.js`, `discovery-locales/<lang>.js`, `press-kit-locales/<lang>.js`, `guides/locales/<lang>.js` and `apps-catalog-locales/<lang>.js`, then register each one next to the existing `require('./…/fr')` lines.
5. Run `npm run build` and check the new pages, the language menu and `sitemap.xml`.

### Adding a guide

1. Add the guide (with a unique `id`, `en` and `it` copy) to the right file in `src/data/guides/`.
2. Add its translation, keyed by the same `id`, to each file in `src/data/guides/locales/`.
3. Any new app it mentions goes in `apps-catalog.js` (and its locale files).
4. Run `npm run build`: the guide appears in every language, in the Guides index and in the sitemap.

## Workflow and deploy

1. Edit the sources in `src/` (never the generated HTML).
2. Run `npm run build` and check the result on the local server.
3. Commit **both** the sources and the generated files (`index.html` files, `sitemap.xml`): GitHub Pages publishes the repository as it is, so skipping the build means the live site does not change.

Before a release, update `lastmod` in `generateSitemap()` (`build.js`), which is set by hand.

## Conventions

- **Copy**: no em dashes in the guides (use commas, colons, parentheses or hyphens). Translations should be reviewed by a native speaker.
- **Desktop line breaks** in headings use `<br class="k-br">`: they show only on wide screens, so smaller screens wrap naturally.
- **Store badges**: official SVG artwork in `images/stores_badges/`, mapped per language in `src/data/store-badges.js` and rendered by `src/partials/store-badges.ejs`. Do not edit, recolour or animate it; keep it at least 40px high with clear space of 1/4 of its height. A new language needs its own pair of badges.
- **Images**: keep them in `images/`, prefer `.webp`, give every content image an `alt` text in all languages, and avoid screenshots that show the game's interface (buttons, logo) where a clean illustration is wanted.
- **Licensing**: only use assets we own or that are under a permissive license (the fonts are SIL OFL).
- **Secrets**: never commit API keys, tokens, private IDs or `.env` files (they are listed in `.gitignore`).
