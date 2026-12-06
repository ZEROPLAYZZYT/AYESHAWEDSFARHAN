# Farhan & Ayesha — Wedding Invitation

A single-page wedding invitation: velvet curtain gate, Quran verse, couple intro,
"Our story", a scratch-to-reveal date card, live countdown, colour-coded events,
venue, RSVP, blessing, contact and a share button. One file, no build step,
no dependencies.

## Run it

```bash
cd wedding-invite
node server.js
```

Open **http://localhost:5173**. Or just double-click `index.html`.

## Personalise (all in `index.html`)

| What | Where |
|---|---|
| **Wedding date/time** | `<body data-date="2027-01-01T19:00:00+05:30">` — drives the gate, hero, scratch card, countdown and calendar |
| Names | Search `Farhan`, `Ayesha` |
| Parents | `Mr. & Mrs. Farooq Ahmed`, `Mr. & Mrs. Imran Khan` |
| Our story | The `<!-- STORY -->` block (3 milestones) |
| Events | The `<!-- EVENTS -->` block; each card has a colour class (`event--mehendi`, `--qawwali`, `--nikah`, `--walima`) |
| Venue + maps | `<!-- VENUE -->`; replace the `maps/search/?api=1&query=...` links |
| RSVP deadline | Search `20 December 2026` |
| Phone numbers | `<!-- CONTACT -->` |
| Footer line | `<footer>` |
| Page title / share text | `<title>`, `<meta name="description">`, `<meta property="og:*">` |

Changing `data-date` updates the gate date, hero date, weekday, scratch card,
countdown and "The date is …" message. Event cards and the RSVP deadline are
separate text — edit those directly.

### Music

Drop an `mp3` named `music.mp3` in this folder. The toggle appears on its own and
music starts when the gate opens (browsers need that first tap).

### Photos

No photos are included. Add them under the welcome section:

```html
<img src="couple.jpg" alt="Farhan and Ayesha" style="border-radius:18px;margin-top:32px">
```

## What works

- Curtain gate opens on tap, unlocks scroll, starts music, drops rose petals.
- Gold dust particles in the hero, shimmering gold names, animated aurora backdrop.
- Scratch card: canvas erase with mouse/finger/stylus, auto-reveals at ~50%,
  plus a **Reveal date** button for keyboard/screen-reader users.
- Countdown ticks with a small flip animation; shows a message on the day.
- **Add to calendar** downloads `.ics`; **Google Calendar** opens a prefilled event.
- **Copy address**, **Share invite** (native share sheet, else copies link).
- RSVP validates name + email, saves to `localStorage`, shows a thank-you.
- Scroll-reveal sections, scroll progress bar, reduced-motion support, mobile-first.

## Limits

- RSVP is stored **on the guest's device only**. For real replies, post the form
  to Formspree / Google Apps Script / Supabase in the submit handler.
- Original design and artwork (CSS/SVG). Not a copy of any purchased template.
- Fonts come from Google Fonts; offline it falls back to Georgia/system.

## Deploy

Drag the folder into Netlify, or `npx vercel deploy`, or push to GitHub Pages.
