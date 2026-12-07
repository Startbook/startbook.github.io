# CLAUDE.md — Startbook (startbook.github.io)

Hosts the Startbook marketing site (`startbook.co.uk`) / GitHub Pages presence. Related repos: `startbook-solito` (web/native app, `startbook.app`) and `startbook-backend` (Deno API on `:8080`).

> **Cross-repo:** one of three repos under `~/GitHub/startbook` (root index: `../CLAUDE.md`). This file is the durable knowledge base for this site; the **chronological** cross-repo maintenance history is in `../MAINTENANCE_LOG.md`.

## Site structure & conventions

- **Plain static HTML, no build step** — GitHub Pages serves the repo as-is. Domain `startbook.co.uk` via `CNAME`; `404.html` is the Pages fallback.
- **One page since 2026-12 (Maxx: "just have a one-pager website focusing on the app").** `index.html` is the whole site: the app, the "Trusted by" band (organisation logos that flip to their programme: `css/trusted-by.css`, `js/trusted-by.js`), features, book a demo, download. The old pages (`platform/`, `about/`, `services/`, `team/`, `partners/`, `events/`, `case-studies/` and its three studies, `saas/`, and the four competition pages) are now tiny pages that forward to the homepage (meta refresh + canonical), so links from Google, old emails and the app's About screen (`/team/`, `/platform/` in installed apps) still land. **Email signatures link here too:** Maxx's Gmail signature ("Startbook V2" on maxx@startbook.co.uk) loads `assets/img/team/avatar-256px.png`; it was deleted as unused in `e0a0f9f` (2026-12-05) and restored in `f61f6b3` (2026-12-07). A file no page, app, template or record uses can still be in someone's signature: ask before deleting images, and keep anything a signature uses. **Keep their asset folders:** the app loads `assets/img/team/` photos and `app/clients/` files from this site, and the competition pages' `assets/` may be linked from old emails. Services pages and app pages used different client logos on purpose (services clients differ from app clients).
- **Dir-per-page (before 2026-12).** Each page/section is a top-level directory with an `index.html` (`about/`, `partners/`, `platform/`, `team/`, `case-studies/`, `services/`, …). Shared static assets live in `assets/`, `css/`, `js/`. `events/` is the events index.
- **Client / event landing pages are top-level dirs** — e.g. `oxford-catalyst-grant/`, `cvc-skys-the-limit/`, `scaleup-bronx-business-pitch-challenge/`, `ucl-tech-for-good-competition/`. To add one, create `<name>/index.html`.
- **Renaming a page changes its URL path** — update internal links (and any redirect/reference) when you do. Example: `cvc-oxford-seed-fund` → `oxford-catalyst-grant` (commit `828523c`).
- **Keep HTML htmlhint-clean** — htmlhint warnings were tidied in `ae6abfc`; don't reintroduce them when editing pages.
- **No third-party requests for fonts or scripts (2026-12-01).** Fonts are self-hosted: `css/fonts.css` (latin + latin-ext from Google Fonts: Roboto, Newsreader, Mulish, Kanit) with the files in `assets/fonts/`. Bootstrap's JS and Bootstrap Icons are in `assets/vendor/`, byte-identical to the CDN files their `integrity` hashes name (the icons CSS is the full `bootstrap-icons.css`, not the `.min` one; a different file fails the hash and the icons vanish). Don't add `fonts.googleapis.com` or `cdn.jsdelivr.net` links back: each one sends every visitor's IP address to that host. Link them with paths relative to the page (`css/fonts.css`, `../assets/vendor/...`), not root paths: Live Server opened from the parent folder serves the site under `/startbook.github.io/`, where `/assets/...` 404s (some older images still use root paths and break there; open Live Server from this folder, as the README says, to see everything).
- **Images: use the WebP next to each original.** Pages point at `.webp` copies made with `cwebp -q 82` at the largest size the image is shown (2× for high-resolution screens; background photos up to 2560 px; carousel slides at natural size up to 1600 px, because a hidden slide measures 0 wide). The original PNG/JPG files stay, since emails, the app and social previews may link to them; `og:image`/`twitter:image` still use the PNG. New photos: add a WebP the same way, and keep pages under ~2 MB.
- **`loading="lazy"`** is on images more than 1.5 screens down; leave it off anything in the first screen, carousels and the nav.
- **`sitemap.xml` lists every page's canonical URL**; add new pages to it. `robots.txt` points to it.

## Git Workflow

- **Solo project — commit straight to `main`. No feature branches, no PRs.** If other contributors join, revert to the branch + PR flow.
- Never commit without explicit user request.
- Clean commit messages with purpose-driven descriptions.
