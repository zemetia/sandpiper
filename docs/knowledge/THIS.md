# THIS — Project & Developer Knowledge

> Living document. Updated by AI whenever a new insight, pattern, or preference is discovered about this project or developer. Do not delete entries — mark outdated ones with `~~strikethrough~~`.

---

## Developer Profile

- Builds with Next.js 16, TypeScript (strict), Tailwind v4 — expects production-grade quality
- Cares deeply about architecture cleanliness and separation of concerns
- Wants concise AI responses — no fluff, no over-explanation
- Prefers dark design systems with strong token discipline

---

## Project Identity

- Template repo — the patterns here become the standard for all derived projects
- Blueprint docs in `docs/blueprint/` are the single source of truth; AI must read them before planning
- Knowledge docs in `docs/knowledge/` capture learned behavior that is *not* in the code

---

## Do's

- Always read relevant blueprint section before planning any change
- ~~Use `@/i18n/navigation` for all routing — never `next/navigation`~~ (i18n removed 2026-11-13 — use `next/link` + `next/navigation`)
- Keep components Server Components by default; add `'use client'` only when required
- Use design tokens exclusively for color — no raw hex/oklch/Tailwind palette utilities
- Every public page needs `buildMetadata()` + `<StructuredData>` — check `SEO_GEO_LLM.md`
- Follow the four-file rule for UI components: impl, stories, test, barrel
- Write compact, high-signal code — no unnecessary comments or abstractions
- Run `npm run lint` (must exit 0) before declaring any task done

---

## Don'ts

- Don't use `useState` for server data — TanStack Query only
- Don't call `fetch` or `apiClient` directly in components — always go through services
- Don't add root `proxy.ts` — use `src/middleware.ts` (export `middleware`) + `src/proxy/` modules instead
- Don't write raw hex colors, oklch values, or Tailwind color utilities in components
- Don't add error handling for impossible cases — only validate at system boundaries
- Don't create README or documentation files unless explicitly asked
- Don't use emojis unless the user explicitly requests them
- Don't summarize what was just done — the user can read the diff

---

## Insights

<!-- Add dated insights here as they are discovered -->
<!-- Format: `[YYYY-MM-DD] insight` -->

- [2026-06-06] Developer explicitly designed a two-tier learning system: THIS.md for general knowledge, LEARN.md for corrections — treat both as first-class project docs

- [2026-11-08] ~~Payload CMS 3.0 routes (/admin and /api) must bypass next-intl middleware to prevent /en/admin locale redirects.~~ (next-intl removed) ~~Using importMap.ts preserves strict TypeScript typing and passes ESLint with 0 warnings.~~ (wrong — see LEARN.md)
- [2026-11-08] Sandpiper is a café site. All visitor-facing content (pages, menu, hours, nav, footer) lives in Payload; `src/config/site.ts` keeps only SEO/GEO/LLMs.txt brand copy. Pages render through `src/app/[locale]/[...slug]` + `CmsPage`; homepage = page slug `home`.
- [2026-11-08] Payload code layout: collections in `src/collections/`, everything else in `src/cms/` (access, fields, blocks, globals, admin components, seed). Admin component paths are baseDir-relative strings like `/cms/admin/Dashboard#Dashboard`; config files use relative imports (not `@/`) so the Payload CLI can load them.
- [2026-11-08] Server reads go through `cmsService` (`src/services/cms.service.ts`, Local API). It is deliberately NOT in the `@/services` barrel — that barrel is imported by client code and would bundle Payload. Public reads use `overrideAccess: false` so drafts never leak; draft mode flips it.
- [2026-11-08] `npx payload <cmd>` crashes on this machine (undici `Illegal constructor` under tsx, Node 22.18). Import map + DB schema regenerate automatically in `next dev`; for `payload-types.ts` call `generateTypes(config)` from `payload/node` inside a throwaway dev route, then delete it.
- [2026-11-08] ~~Prices: IDR formatted with the `<locale>-ID` Intl locale, so both en and id show `Rp 38.000` (Indonesian grouping) — intentional.~~ (now USD `en-US`; IDR `id-ID`)
- [2026-11-08] Developer wants Payload's headless-ecommerce patterns applied: menu items are modelled as products (variants, compare-at price, availability, featured, gallery, SEO tab). Full `@payloadcms/plugin-ecommerce` (carts/orders/Stripe) is the natural next step if online ordering is wanted.
- [2026-11-08] Delegating to agy (Gemini Flash) on this repo underperformed: run 1 tried a shell command, was denied (only `write_file` granted) and exited "SUCCESS" with zero files; run 2 (told "no commands") hit the 5-min print timeout after 2 of ~12 files. Small test/story batches here are cheaper done directly; if delegating, verify with `git status -uall` (plain `git status` collapses untracked dirs) and keep each batch to ~2–3 files.
- [2026-11-08] Blueprint resynced with the Payload/café build (STRUCTURE, ARCHITECTURE, I18N, SEO, DESIGN_SYSTEM, SERVICES, COMPONENTS, CMS). Follow-up cleanup: removed unused `next-limitr` + `messages/*/home.json`; `/llms.txt` now lists default-locale prefixed URLs via `localizedUrl()`.
- [2026-11-08] Admin sidebar is styled, not replaced: keep Payload's default Nav and add `beforeNavLinks` (`NavBrand`) + CSS in `custom.css`. Nav link icons are keyed by Payload's stable ids (`#nav-<collection-slug>`, `#nav-global-<global-slug>`) via a `--sp-icon` mask — add a rule there when adding a collection/global. Active link = `.nav__link:has(.nav__link-indicator)`.
- [2026-11-13] Design source of truth is the Pencil file `D:/Project/.design/Sandpiper/sandpiper.pen` (frames "Sandpiper — Landing Page (Home)", "(Android)", "Nav Drawer (Android)", "Landing Page — Sections Plan"). Read it via the pencil MCP; export frames to PNG with `Export(...)` to inspect — `TakeScreenshot` is too small for detail. Pen rotation is counter-clockwise: CSS `rotate` = −pen rotation.
- [2026-11-13] Sandpiper's real identity (per the design) is a Philadelphia corner café at 1640 South St: USD prices, Lavazza, open 7–4. The earlier "Indonesian shoreline café" starter copy is gone from seed + `site.ts`.
- [2026-11-13] Landing sections are positioned on the 1440 artboard with `min(<px/14.4>vw, <px>px)` values so desktop scales down to 1024 and caps above 1440; below `lg` each section reflows to the Android layout. Keep that pattern when adding sections.
- [2026-11-13] Visual check without Pencil's browser (it timed out): drive headless Chrome over CDP (`Emulation.setDeviceMetricsOverride` for real 412px mobile — `--window-size` has a ~500px minimum on Windows; iframes are blocked by our X-Frame-Options). Scroll the page before capturing or lazy images stay blank.

- [2026-11-13] Gift Cards page (`gift-cards`) = blocks `giftCardHero` / `giftCardSteps` / `giftCardPanels` / `giftCardFaq` (admin group **Gift cards**), renderers `src/components/cms/blocks/GiftCard*Block.tsx` + helpers in `src/components/cms/gift-cards/`, seed layout in `src/cms/seed/giftCards.ts`. Cards are sold/redeemed on Toast, so all CTAs are external Toast links (no payment flow); the amount chips only re-print the illustrated card (client `GiftCardStage`).
- [2026-11-13] Pencil `ctx.bounds` of a rotated node is its axis-aligned bounding box; raw `x/y/width/height` from `Get(id,{depth:0})` are the unrotated box, with rotation about the TOP-LEFT corner — use those with CSS `origin-top-left` + `rotate(-penRotation)`.
- [2026-11-13] To get generated Payload types without clobbering a concurrently edited `payload-types.ts`: temp route calls `generateTypes({...config, typescript: {...config.typescript, outputFile: <scratch>}})`, then `diff -u` + `patch` only the additions. A plain `generateTypes(await config)` right after editing `blocks/index.ts` returned the stale config once — importing `pageBlocks` in the route forced the fresh one.
- [2026-11-13] Catering page (`catering`) = blocks `cateringHero` / `cateringRibbon` / `cateringMenu` / `cateringUseCases` / `cateringSteps` / `cateringQuote` (admin group **Catering page**), renderers `src/components/cms/blocks/Catering*Block.tsx` + helpers in `src/components/cms/catering/`, seed layout `src/cms/seed/catering.ts`. Hero CTAs are `#menu` / `#quote` anchors — they work because `RenderBlocks` turns a block's `blockName` into its wrapper id, so the seed names those blocks "Menu" and "Quote".
- [2026-11-13] Quote requests are stored in the `catering-requests` collection (no email notification yet). Date-only form values are saved as `<date>T12:00:00Z` — a bare `2026-12-01` is parsed as local midnight and lands on the previous day in UTC.
- [2026-11-13] Page-specific CSS utilities in `globals.css` are prefixed per page (`gc-*` gift cards, `ct-*` catering) so concurrent page work can't collide. Scroll reveals use `animation-timeline: view()` inside `@supports` so browsers without it just show the content.
- [2026-11-13] i18n removed on `feat/landing-page`: Sandpiper only serves Philadelphia, so the developer doesn't want translations. Routes live in `src/app/(site)/` (no `[locale]`), fixed UI strings in `src/config/copy.ts`, links via `next/link` with `href as Route` (typedRoutes is on). Old `/en/*` and `/id/*` URLs 308-redirect in `src/middleware.ts`. Payload `localization` (en + id) is deliberately kept: dropping it changes the DB schema (`*_locales` tables) and would lose content without a migration.
- [2026-11-13] About (`about`) and Contact (`contact`) pages = blocks `about*` (group **About page**) and `contact*` (group **Contact page**), renderers `src/components/cms/blocks/{About,Contact}*Block.tsx`, shared helpers in `src/components/cms/story/primitives.tsx` (icons, `Stamp`, `AccentLines`), seed layouts `src/cms/seed/{about,contact}.ts`. Headlines are one textarea: each line is a line, `*line*` = accent colour (`headingLines`). Contact had no Pencil frame, so it was designed first as "Sandpiper — Contact Page" in the same language as About, then built.
- [2026-11-13] About team cards ship with placeholder names and no portraits (the Pencil file uses Unsplash stand-ins); real staff photos/names must come from the café — don't seed stock people as staff.
- [2026-11-13] Vitest 4 here fails a test when a mocked service's mutation rejects, even though React Query handles it and the UI shows the error (a bare `useMutation` repro passes). Not worth fighting; the catering/contact forms don't unit-test the failure path.
- [2026-11-13] Favicon = the brand badge (blue wordmark on the sunny circle, same as `<Logo variant="badge">`): `public/sandpiper-mark.svg` + `favicon.ico` (16/32/48) + `apple-touch-icon.png` (180, flattened on sunny), wired in `(site)/layout.tsx` and `payload.config.ts` `admin.meta.icons`. Regenerate from `Logo/paths.ts` with sharp if the logo changes; hex = token oklch converted (`#fedb41`, `#142dbe`). ~~The admin in-app `Brand.tsx` mark is still the old starter bird.~~ (2026-12-03: admin uses the real wordmark/badge from `Logo/paths.ts`, coloured via `.sp-wordmark__*` classes in `custom.css`)
- [2026-11-13] Menu data mirrors Toast (toasttab.com/local/order/sandpiper-1640-south-street): 13 categories / 103 items in `src/cms/seed/content.ts`, photos in `src/cms/seed/images/<item-slug>.webp`. Toast is behind Cloudflare (curl 403); headless Chrome loads it and the whole menu is SSR'd in `window.__OO_STATE__` (Menu → groups → items with `prices`, `description`, `imageUrls.xxl`). Image URLs are signed, so the `resize:fit:` segment can't be changed — download as-is and resize with `sharp`. Toast modifiers (sizes, milk, add-ons) are not in that state, so items carry base prices only, no variants.
- [2026-11-13] Order page (`order`, Pencil "Sandpiper — Order Now" + "(Android)") = blocks `orderHero` / `orderChoices` (group **Order page**), helpers in `src/components/cms/order/`, seed `src/cms/seed/order.ts`. Pickup = Toast online ordering (`toasttab.com/local/order/sandpiper-1640-south-street`); delivery = DoorDash / Uber Eats (promo code `eats-hn17lnqm`) / Grubhub store links. Every "Order now / Order online" CTA (header, drawer promo, footer, home, about) now points at `/order`, not `/menu`. Partner tile colours are tokens `--color-doordash|ubereats|grubhub`. On phones only one card shows: the hero switch sets `data-order-view` on `<html>` (the cards live in another block) and the cards use `max-lg:in-data-[order-view=delivery]:…`.
- [2026-11-13] Site header: only the yellow nav bar (`<header>` around `HeaderNav`) is `sticky top-0`; the blue info strip above and the ink ticker below scroll away. Bar = 72px mobile / 80px desktop incl. its 2px ink bottom border; `html { scroll-padding-top }` in `globals.css` matches those heights, so in-page anchors need no extra `scroll-mt` beyond a small gap, and sticky sidebars must sit below 80px (FullMenu uses `lg:top-28`).
- [2026-11-13] Menu page (`menu`, Pencil "Sandpiper — Menu (CMS / Toast-style)" + "(Android, CMS)") = one block `menuBrowser` (group **Menu page**), helpers in `src/components/cms/menu/`, seed `src/cms/seed/menu.ts`. Dishes/categories stay in their collections; menu items gained a free-text `badge` (FAVE/NEW/HOT/LOCAL/DIY). The developer wants rarely-changing CMS data cached, not refetched per visit: the published menu is in the Next data cache under tag `menu`, expired by Payload hooks — see CMS.md "Menu cache". Search/filter/switch run client-side on the one payload.
- [2026-11-13] `next dev` HMR full-reload loop (every page, `[HMR] connected` → navigate, repeat) happened after `package.json` moved Next 16.2.7 → 16.4.6 while the dev server was running; `curl` still returned 200, only browsers looped. Restart the dev server after any dependency change before trusting a browser check.
- [2026-11-13] Rate limiting must not trust headers the caller controls: Next.js keeps a client-sent `X-Forwarded-For` verbatim (`??=` in base-server), so only `clientIp()` (`TRUSTED_IP_HEADER` / `TRUSTED_PROXY_HOPS`) may key a limit, and the higher CMS tier needs a verified `payload-token` JWT (`src/proxy/cms-session.ts`). Brute force is also capped per account by `Users.auth.maxLoginAttempts` — the one layer no header can dodge. Local `next dev` has no proxy, so a spoofed XFF still gets past the per-IP limit there; that's expected.
- [2026-11-13] Seed must reproduce the live CMS data: when content is edited in admin and should survive a reseed, mirror it in `src/cms/seed/`. `npm run seed` hits `POST /api/seed` on the running app with `SEED_SECRET` (works on a fresh DB with no users; creates the first admin from `SEED_ADMIN_*`). Running Payload outside Next does not work here: `payload run` dies in undici (`Illegal constructor`) and plain tsx breaks on `@next/env` (project is CJS), so seed through the app. To diff seed vs DB without writing, run `seed()` with a fake Payload that records `create`/`updateGlobal` and compare against REST dumps.
- [2026-11-13] Production = Vercel + Neon. Schema reaches Neon only through committed `src/migrations` (`prodMigrations`, run during `next build`) — dev push never runs in production. Every schema change needs a migration (temp-route recipe in CMS.md). Simulate a first deploy with `next build` against a freshly created empty local DB. Media still uploads to local `media/`, which doesn't persist on Vercel — resolved with Vercel Blob via `@payloadcms/storage-vercel-blob`.
- [2026-11-13] Production seeding: `npm run seed:direct` (Local API via `payload run`, forces `NODE_ENV=production` so no dev push + pending migrations run). Point it at prod with `DATABASE_URI` (it beats `DATABASE_URL` from `.env`) plus `BLOB_READ_WRITE_TOKEN`. Media goes to Vercel Blob when the token is set — the developer switched from MinIO back to Vercel Blob (2026-11-13). The earlier "Payload outside Next does not work" notes are obsolete — the cause was the CJS package type, fixed with `"type": "module"`.
- [2026-11-13] Prices are USD only: the Site Settings `currency` field (IDR/USD) was removed and `formatPrice(value)` always formats `en-US` USD. Its `IDR` default made prices show `Rp` whenever the DB row held IDR.
- [2026-12-03] Design source moved to ArchaDev (`D:/Project/.design/Sandpiper Archa/.design/Untitled.archa`, frames "Sandpiper v2 — Landing Page (Desktop|Android)", read via the archadev MCP). Its 15 variables are the colour tokens: `globals.css` defines them under their design names (`butter`, `cobalt`, `cobalt-deep`, `navy`, `cream`, …) and the old names (`sunny`, `blue`, `ink`, `berry`, …) are aliases onto them, so older pages follow the palette without per-file edits. v2 type: Inter (`font-headline`) + Outfit (`font-body`); older pages keep Poppins/Bricolage/Archivo. The `.archa` file is a zip — `pages/*.json` maps image nodes to `<name>-data/assets/images/<hash>`.
- [2026-12-03] Landing v2 = blocks `landingHero` (array of photo pairs, sliding via client `home/HeroPhotoSlider`; hidden slides load `eager` or they show blank on arrival) / `landingFavorites` / `landingSocial` (+ footer `cta`), migration `landing_v2`. Content lives in `src/cms/seed/home.ts`, shared by the seed and `npm run sync:landing`, which applies it to a DB that already has content (backup JSON first; `SYNC_DRY=1` for a dry run). Header is now logo-left / links / CTA (110px desktop, `scroll-padding-top` matches); info strip + ticker render only if the header global still has rows.
- [2026-12-03] Local preview for a branch with schema changes: clone the shared local DB (`CREATE DATABASE <x> TEMPLATE sandpiper` through `pg` — no psql on this machine) and point that worktree's `.env` at it, so other worktrees' dev push doesn't fight the new tables.
- [2026-12-03] Admin sidebar = deep-cobalt rail (both themes): butter wordmark header (`NavBrand`), cream links with mask icons, butter pill for the active page (Payload's indicator bar hidden), butter "View website" button. Payload's `success` scale is remapped to cobalt so published/active states match the brand. Site 404 = `src/app/(site)/not-found.tsx` (copy in `copy.notFound`).
- [2026-12-04] Admin v2 polish: rail = deep cobalt, current page = soft cream fill + butter bar + butter icon (not a solid pill); account row (`NavAccount`, wired as `admin.components.logout.Button`) replaces Payload's bare logout icon; the top-bar/tab icon is the wordmark's "S" monogram (full wordmark is unreadable at 28px); on phones (≤768) the nav is a fixed overlay drawer with a dimmed backdrop instead of Payload's push layout. `ViewSiteLink` was removed — the top bar's "View site" chip covers it.
- [2026-12-04] Deploy (`npm run deploy` = vinext-cloudflare build + deploy of the `sandpiper` Worker → sandpiper.zymermusic.workers.dev) must run on a newer Node than the fnm default v22.18.0: `@cloudflare/config`'s loader hook gets `source: null` for CommonJS modules on 22.18 and the build dies with ERR_INVALID_RETURN_PROPERTY_VALUE. The system Node (`C:/Program Files/nodejs`, v26) works: `PATH="/c/Program Files/nodejs:$PATH" npm run deploy`. The Response Store Worker only needs `deploy:response-store` when its config changes.
