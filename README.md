# NexStore — landing page

The public landing page for **NexStore**, a point-of-sale and online store system for shop owners.
Static site, hosted on GitHub Pages, Arabic first (RTL) with an English toggle. Every action on the
page opens a WhatsApp conversation.

## What is here

| File | What it is |
|---|---|
| `index.html` | the landing page: hero, the till, the online store, the books, a shop day, the one-number statement, getting started, the questions, the closing |
| `privacy.html` | privacy policy |
| `terms.html` | terms of service |
| `assets/page.css` | the page layer: ledger palette, plates, splits, footer, document pages |
| `assets/js/main.js` | the WhatsApp number and message, the AR/EN switch, the film autoplay |
| `assets/img/app/*.webp` | real screens from the demo store and the back office, Arabic and English, 1600x1200 |
| `assets/video/till-ar.mp4` | an 8 second recording of a till sale (silent, loops) |
| `assets/` (rest) | the design kit the page is built on: system CSS, layout, motion, icons, moments |

## Before you publish

**The WhatsApp number is a placeholder.** It is `+20 100 000 0000` and it is shown in the footer
note for that reason. Change it in one place, `assets/js/main.js`:

```js
const WHATSAPP_NUMBER = "201000000000";   // country code + number, digits only
```

Every `https://wa.me/…` link on the page, in the nav, the hero and the closing screen, is rewritten
from that constant. The `WA_TEXT` object right below it holds the prefilled Arabic and English
message. Remove the note in the footer (`.nx-note-legal` in each page) once the real number is in.

## Run it locally

Any static server works; open the folder over `http://`, never `file://`:

```sh
npx serve .
# or
python -m http.server 4321
```

Then open <http://localhost:4321/>.

## Editing

- **Copy** is bilingual in the markup: every string is a pair of `<span class="ar">…</span>` and
  `<span class="en" lang="en">…</span>`. Arabic is the default; the English one is shown when the
  page language switches. Screenshots work the same way (`<img class="ar">` / `<img class="en">`), so
  the app screens change language with the page.
- **Language** is remembered in `localStorage` (`nexstore-lang`); `?lang=en` in the URL forces one
  for a link.
- **A new page** starts from `privacy.html`: copy it, change the `<title>`, the `data-title-ar/en`
  and `data-desc-ar/en` attributes on `<html>`, the `<h1>`, then add a link to it in the footer of
  every page (`.nx-legal-links` on the landing page, the «قانوني» column on the documents).
- **Screenshots** come from the running app on a demo store, captured at 1440x1080 and converted to
  1600x1200 WebP. Keep the `width="1600" height="1200"` attributes: they reserve the box so the page
  does not jump while loading.

## Deploy

`.github/workflows/pages.yml` publishes the folder to GitHub Pages on every push to `main`:

1. Push to `main`.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions** (once).
3. The site appears at `https://<user>.github.io/nexstore-landing/` a minute later.

## Notes

- The numbers on the screens (28,049 EGP cart, 32,600 net revenue, 83 products) are the demo store's
  own data, shown as they are. Every shop runs on its own numbers.
- No prices, customer names, reviews or statistics are claimed anywhere on the page.
