# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio site built with Remix 2 (Vite) + React 18, Three.js and Framer Motion, deployed to Cloudflare Pages. It is a fork of [HamishMW/portfolio](https://github.com/HamishMW/portfolio) (the `upstream` remote). Plain JavaScript/JSX, no TypeScript.

## Commands

```bash
npm install              # postinstall copies the Draco decoder from three into public/draco (gitignored)
npm run dev              # dev server at http://localhost:7777
npm run build            # production build into build/client and build/server
npm run start            # serve an existing build with wrangler; run build first
npm run dev:storybook    # component storybook at http://localhost:6006
npm run build:storybook
npm run deploy           # build + deploy to Cloudflare Pages (project "mateoandrioli")
npm run deploy:storybook # deploys ./storybook-static; run build:storybook first
```

There is no test suite and no lint/format script. ESLint is configured, so run `npx eslint app` directly; formatting follows `.prettierrc`, but Prettier is not a dependency.

Node must be `>=19.9.0` (`package.json` engines). `.node-version` pins `22.12.0`. Node 19 meets that range, but the locked Vite version rejects it. `.npmrc` sets `legacy-peer-deps=true`.

Env vars go in `.dev.vars` (copy `.dev.vars.example`) and are read in loaders/actions through `context.cloudflare.env`, not `process.env`. In production they are set in the Cloudflare dashboard. The contact form sends through Resend (`RESEND_API_KEY`, `EMAIL`, optional `FROM_EMAIL`) and is hidden behind `contactForm` in `app/config.json`; while that is `false` the contact page shows a LinkedIn button instead; the theme cookie uses `SESSION_SECRET`.

## Architecture

### Routing

Remix flat file routes in `app/routes`, except `/`, which is registered manually in `vite.config.js` and points to `routes/home/route.js`. Most route folders have a thin `route.js` that re-exports `default`, `meta`, `links` and `action` from the page component next to it (e.g. `contact/contact.jsx`). A new `loader`, `action` or `links` in a page file has no effect until `route.js` re-exports it.

`functions/[[path]].js` is the Cloudflare Pages entry that serves the Remix server build.

### Design

The site is a one-bit desktop, after early Macintosh software: pure black and white, 2px lines, and greys made only from dot patterns (the `--dither` and `--desktop` tokens). Content sits in `components/window` windows, and the dark theme swaps the two colors. Don't add greys, blurs, gradients or rounded cards. Artwork is original; don't copy Apple's icons or logo.

- The homepage opens with a working paint program: `routes/home/paint.jsx` handles input and `paint-engine.js` does the drawing on a one-bit picture. Its opening scenes are `assets/scene.png` and `scene-small.png`, lined up with the bottom right corner.
- `components/dither-image` turns photos into black and white dots in the browser, with a checkbox to show the original. Project screenshots use its `smooth` mode, which only removes the color so they stay readable; they are the one exception to the no greys rule. Set `color: false` on a project's image to hide the checkbox.
- Icons drawn as text live in `components/pixel-icon/bitmaps.js` (`<PixelIcon icon="bomb" />`).
- Canvas pixels are sized with `pixelSize()` from `~/utils/style`, so they cover whole device pixels on scaled displays.

### Projects

The homepage projects are driven by `app/projects.js`, which also fills the Projects menu; if it is empty the menu is hidden. Each entry has a `key` matching its text in `home.projects` in `app/i18n/translations.js`. `layouts/project`, `image`, `model`, `carousel`, `segmented-control`, `table` and `list` have no users at the moment; they are kept as building blocks for project pages and still have the look of the original design.

### Languages

English is served at the root and Spanish under `/es`; the language comes only from the URL. Text for the navbar, home, contact and error pages is in `app/i18n/translations.js`. Read it with `useI18n()` in components, or `getTranslations(pathname)` in `meta` and actions, and wrap internal links in `localize()`.

To translate another page, add its text to both languages, add a `routes/es.<page>.js` that re-exports the page module, and add its path to `translatedPaths` in `app/i18n/index.js` (this also drives the language toggle and `hreflang` tags).

### Theming and CSS

- Design tokens are defined in JS in `app/components/theme-provider/theme.js`. `theme-provider.jsx` turns them into CSS custom properties, which `root.jsx` injects inline as `themeStyles`. Use them in CSS as `var(--spaceM)`, `var(--textBody)`, etc., or import `tokens` when JS needs the values.
- Titles and controls use Jersey 15 (`--fontStackDisplay`) and body text uses Geist Pixel (`--fontStack`). Both have one weight and an Open Font License.
- The active theme is a `data-theme` attribute, light by default. It is stored in the `__session` cookie: read in the `root.jsx` loader, written by `routes/api.set-theme.js`. The cookie config is duplicated in both files and must match. A nested `ThemeProvider` renders a wrapper element to override the theme for a subtree.
- Cascade layers are ordered `theme, base, components, layout`. Shared components' CSS goes in `@layer components` and layouts' in `@layer layout`. Route CSS modules are unlayered, so they override both.
- Breakpoints exist twice: `media` in `app/utils/style.js` (JS) and the `@custom-media` rules in `app/global.module.css` (CSS, e.g. `@media (--mediaMobile)`). Keep them in sync.
- Dynamic styles are passed as custom properties with `cssProps({ delay: 300 })` from `~/utils/style`, which adds the units (`ms` for `delay`, otherwise `px`). State is exposed to CSS through `data-*` attributes; join class names with `classes()`.

### Animation

`components/transition` wraps Framer Motion's `AnimatePresence` with a `react-transition-group`-like API: a render function receives `{ visible, status, nodeRef }`, and CSS handles the animation, usually via `data-status` or `data-visible`. Respect reduced motion with `useReducedMotion` in JS and `--mediaUseMotion` / `--mediaReduceMotion` in CSS.

### 3D

- No page uses 3D at the moment. The WebGL components (`model`, `carousel`) use Three.js imperatively through refs, not react-three-fiber. Load them with `lazy()` inside `Suspense`, and only on the client with `useHydrated`.
- Load assets with the shared `modelLoader` / `textureLoader` in `app/utils/three.js`, and dispose with its `cleanScene` / `cleanRenderer` / `removeLights` helpers on unmount.
- Device mockups are configured in `components/model/device-models.js`, with screen textures passed as `srcSet` strings.

### Conventions

- Import from `~/`, which maps to `app/`.
- Components live in `components/<name>/` with `<name>.jsx`, `<name>.module.css`, an `index.js` re-export and usually a `<name>.stories.jsx`.
- Icons are symbols in the `components/icon/icons.svg` sprite, used as `<Icon icon="name" />`. `manifest.json` in the same folder only feeds the storybook, so update both when adding one.
- Site identity (name, URL, social links) comes from `app/config.json`, and roles from `app/i18n/translations.js`; social links with an empty URL are hidden. The name is also hardcoded in the profile text in `translations.js`, `public/` (`manifest.json`, `humans.txt`), `package.json` and `.storybook/`. The logo is drawn in `components/monogram/monogram-bitmap.js`, and duplicated in `public/favicon.svg`, `public/icon.svg` and the `public/` icons. `public/social-image.png` and `site-preview.png` are screenshots of the homepage.
- The site address (`https://mateoandrioli.com`) is set in `config.json`, `sitemap.xml`, `robots.txt`, `package.json`, `README.md`, `.storybook/` and `link.stories.jsx`. It is a custom domain on the Cloudflare Pages project, which also answers at `mateoandrioli.pages.dev`.
