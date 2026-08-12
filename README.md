# Աղաս & Մարիամ — 12.09.2026

Հարսանիքի հրավեր / wedding invitation site.

**Live:** https://thegalstian.github.io/wedding-invitation/

## Structure

Single static page, no build step, no dependencies.

```
index.html   the whole site (HTML + CSS + JS inline)
og.png       link-preview image for WhatsApp / Telegram / Facebook
.nojekyll    tells GitHub Pages to serve files as-is
```

## Editing

Everything lives in `index.html`.

| What | Where |
|---|---|
| Names, texts, addresses | in the HTML body, section by section |
| Colours | `:root { --cream, --sage, --blush, ... }` at the top of `<style>` |
| Countdown target | `new Date("2026-09-12T15:30:00+04:00")` in the script at the bottom |
| RSVP destination | `FORMSPREE_ID` in the script at the bottom |
| Botanical artwork | `<g id="corner">` — hand-built SVG, no image files |

Commit and push to `main`; GitHub Pages redeploys in ~1 minute.

## RSVP

The form posts to [Formspree](https://formspree.io). Responses arrive by email
and are listed in the Formspree dashboard. Free tier: 50 submissions/month.

To change where answers go, replace `FORMSPREE_ID` with the id from a new
Formspree form endpoint (`https://formspree.io/f/<id>`).
