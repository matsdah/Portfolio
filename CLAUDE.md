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
npm run deploy           # build + deploy to Cloudflare Pages (project "portfolio")
npm run deploy:storybook # deploys ./storybook-static; run build:storybook first
```

There is no test suite and no lint/format script. ESLint is configured, so run `npx eslint app` directly; formatting follows `.prettierrc`, but Prettier is not a dependency.

Node must be `>=19.9.0` (`package.json` engines). `.node-version` pins `22.12.0`. Node 19 meets that range, but the locked Vite version rejects it. `.npmrc` sets `legacy-peer-deps=true`.

Env vars go in `.dev.vars` (copy `.dev.vars.example`) and are read in loaders/actions through `context.cloudflare.env`, not `process.env`. In production they are set in the Cloudflare dashboard. The contact form needs the AWS SES credentials; the theme cookie uses `SESSION_SECRET`.

## Architecture

### Routing

Remix flat file routes in `app/routes`, except `/`, which is registered manually in `vite.config.js` and points to `routes/home/route.js`. Most route folders have a thin `route.js` that re-exports `default`, `meta`, `links` and `action` from the page component next to it (e.g. `contact/contact.jsx`). A new `loader`, `action` or `links` in a page file has no effect until `route.js` re-exports it.

`functions/[[path]].js` is the Cloudflare Pages entry that serves the Remix server build.

### Articles (MDX)

An article is a single `app/routes/articles.<slug>.mdx` file with `title`, `abstract`, `date`, `banner` and optional `featured` frontmatter. Several pieces cooperate by naming convention:

- `routes/articles/route.jsx` is the parent layout. Its loader takes the slug from the URL, dynamically imports the matching MDX file for frontmatter, and imports it again with `?raw` to compute reading time.
- `routes/articles_._index` is the listing (the trailing `_` opts out of the article layout). `posts.server.js` globs the MDX files and resolves slugs through `virtual:remix/server-build`. The first post with `featured: true` is displayed separately.
- Images live in `public/static`. Each article expects `<slug>-og.jpg`, plus a `-placeholder.jpg` version of its banner.
- MDX elements are mapped to site components in `app/layouts/post/post-markdown.jsx`.

### Languages

English is served at the root and Spanish under `/es`; the language comes only from the URL. Text for the navbar, home, contact and error pages is in `app/i18n/translations.js`. Read it with `useI18n()` in components, or `getTranslations(pathname)` in `meta` and actions, and wrap internal links in `localize()`.

To translate another page, add its text to both languages, add a `routes/es.<page>.js` that re-exports the page module, and add its path to `translatedPaths` in `app/i18n/index.js` (this also drives the language toggle and `hreflang` tags). Articles, projects and the uses page are English only.

### Theming and CSS

- Design tokens are defined in JS in `app/components/theme-provider/theme.js`. `theme-provider.jsx` turns them into CSS custom properties, which `root.jsx` injects inline as `themeStyles`. Use them in CSS as `var(--spaceM)`, `var(--textBody)`, etc., or import `tokens` when JS needs the values.
- The active theme is a `data-theme` attribute. It is stored in the `__session` cookie: read in the `root.jsx` loader, written by `routes/api.set-theme.js`. The cookie config is duplicated in both files and must match. A nested `ThemeProvider` renders a wrapper element to override the theme for a subtree.
- Cascade layers are ordered `theme, base, components, layout`. Shared components' CSS goes in `@layer components` and layouts' in `@layer layout`. Route CSS modules are unlayered, so they override both.
- Breakpoints exist twice: `media` in `app/utils/style.js` (JS) and the `@custom-media` rules in `app/global.module.css` (CSS, e.g. `@media (--mediaMobile)`). Keep them in sync.
- Dynamic styles are passed as custom properties with `cssProps({ delay: 300 })` from `~/utils/style`, which adds the units (`ms` for `delay`, otherwise `px`). State is exposed to CSS through `data-*` attributes; join class names with `classes()`.

### Animation

`components/transition` wraps Framer Motion's `AnimatePresence` with a `react-transition-group`-like API: a render function receives `{ visible, status, nodeRef }`, and CSS handles the animation, usually via `data-status` or `data-visible`. Respect reduced motion with `useReducedMotion` in JS and `--mediaUseMotion` / `--mediaReduceMotion` in CSS.

### 3D

- WebGL components (`displacement-sphere`, `model`, `carousel`, `earth`, `armor`) use Three.js imperatively through refs, not react-three-fiber. Pages load them with `lazy()` inside `Suspense`; the home page also gates them on `useHydrated` so they render only on the client.
- Load assets with the shared `modelLoader` / `textureLoader` in `app/utils/three.js`, and dispose with its `cleanScene` / `cleanRenderer` / `removeLights` helpers on unmount.
- Device mockups on the home page are configured in `components/model/device-models.js`, with screen textures passed as `srcSet` strings.

### Conventions

- Import from `~/`, which maps to `app/`.
- Components live in `components/<name>/` with `<name>.jsx`, `<name>.module.css`, an `index.js` re-export and usually a `<name>.stories.jsx`.
- Icons are symbols in the `components/icon/icons.svg` sprite, used as `<Icon icon="name" />`. `manifest.json` in the same folder only feeds the storybook, so update both when adding one.
- Site identity (name, URL, social links) comes from `app/config.json`, and roles from `app/i18n/translations.js`; social links with an empty URL are hidden. The name is also hardcoded in the profile text in `translations.js`, `public/` (`manifest.json`, `humans.txt`), `package.json` and `.storybook/`. The logo path is duplicated in `components/monogram/monogram.jsx`, `public/favicon.svg` and `public/icon.svg`, and rasterised in the `public/` icons and `app/assets/profile*.jpg`.
- The projects, articles, uses page and `hamishw.com` URLs (`config.json`, `sitemap.xml`, `package.json`, `.storybook/`) still belong to the original author.
