# ⚡ Startbook

The Startbook website, live at https://startbook.co.uk/.

[Web app](https://startbook.app/) · [Android](https://android.startbook.app) · [iOS](https://ios.startbook.app/)

## How it's built

Plain HTML, CSS and JavaScript. There's no build step: GitHub Pages publishes `main` as it is, a few minutes after each push. `CNAME` gives the site its address, startbook.co.uk; deleting it takes the site off that address.

Since December 2026 the site is one page, `index.html`. The old pages (`about/`, `platform/`, `team/` and the rest) are now tiny pages that send visitors on to the home page, so links from search engines, old emails and the app's About screen still land: don't delete them.

| What | Where |
| --- | --- |
| Styles (`css/fonts.css` loads the self-hosted fonts) | `css/` |
| Scripts | `js/` |
| Images, fonts and third-party code. Pages use the WebP copy next to each original image | `assets/` |
| The page for addresses that don't exist | `404.html` |
| For search engines | `sitemap.xml`, `robots.txt` |

[CLAUDE.md](CLAUDE.md) has more on how the site is put together.

## Previewing it

From this folder, start a local web server:

    python3 -m http.server 5501

then open http://localhost:5501/. In VS Code, the Live Server extension does the same: right-click `index.html` and choose Open with Live Server.
