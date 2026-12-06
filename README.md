# Ayesha Sayyed & Farhan Sayyed — Nikah Invitation

A single-page Nikah invitation plus a printable/shareable invitation card.

- `index.html` — the animated invite (curtain gate, Qur'an verse, couple intro,
  "Our story", scratch-to-reveal date, countdown, Haldi/Mehndi/Nikah, venue,
  RSVP, du'a, contact, share).
- `card.html` — the formal invitation card layout (print-ready, 1080×1350).
- `invitation-card.png` — the card rendered as an image for WhatsApp.

## Run it

```bash
cd wedding-invite
node server.js
```

Open **http://localhost:5173** · card at **http://localhost:5173/card.html**

## The details currently in the invite

| | |
|---|---|
| Hosts | Mr. & Mrs. Irfan Sayyed |
| Bride | Ayesha Sayyed — Grand-d/o. Late Mrs. Niyazbee & Late Mr. Jafar Sayyed |
| Groom | Farhan Sayyed — S/o. Mr. Ayaz Abbas Sayyed |
| Nikah | Friday, 1 January 2027 · 22nd Rajjab 1448 · After Namaz-e-Maghrib |
| Venue | Malhar Lawn, Wedding & Party Hall, Near Baiganwadi Signal, Opp. Manish Company, Govandi Station Road, Govandi, Mumbai – 400043 |
| Compliments | Sayyed Family, Relatives & Friends |
| Events | Haldi, Mehendi, Nikah |

## Personalise

| What | Where |
|---|---|
| Date/time | `<body data-date="2027-01-01T18:30:00+05:30">` in `index.html` |
| Names / parents | `index.html` and `card.html` |
| Events | `<!-- EVENTS -->` in `index.html` |
| Venue + maps | `<!-- VENUE -->` in `index.html` |
| Phone numbers | `<!-- CONTACT -->` in `index.html` |
| Printable card | `card.html` |
| Music | drop `music.mp3` next to `index.html` |

Re-render the card image after editing `card.html`:

```bash
node make-card.js
```

(needs Playwright + Chrome; run once with `npm i playwright-core`)

## Still to fill in

- Phone numbers for RSVP/queries (currently placeholders).
- Haldi and Mehendi dates, times and venue (currently 30/31 Dec 2026, Sayyed Residence).

## Limits

- RSVP is saved on the guest's device only. Hook the form to Formspree /
  Google Apps Script / Supabase for real replies.
- Original design and artwork (CSS + SVG). Not copied from any paid template.
