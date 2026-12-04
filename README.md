# NOIRÉ CINEMA

*Every story deserves the big screen.*

A premium, cinematic website concept for a **fictional** picture house, with a working front-end ticket-booking prototype. Built by Compass Digital as a demo.

> **Demo only.** All films, venues, showtimes, prices and seat availability are invented. Bookings are stored only in your browser (localStorage). No seats are reserved, no payment is taken, and no ticket is issued.

## What's inside

- **Scrollytelling landing:** projector-lit hero with a shutter/letterbox close; Now Showing; Upcoming premieres with live countdowns (only for dated releases); *The House* pinned scenes; discovery with search, genre and status filters; a pinned big-screen scene; and a closing credits roll.
- **Booking journey** (8 steps): film → cinema & date → showtime (screen, format, demo prices) → tickets (adult/child, rating-aware) → interactive seat map → review → contact details → confirmation stub.
  - Seat map: lettered rows, screen at the top, Classic / Prime / Recliner zones, wheelchair spaces, taken seats, keyboard arrows, zoom/fit, "Best available", and a guard that stops you picking more seats than tickets.
  - Checkout collects name, email and an optional phone number only — never card details — with inline validation.
  - Confirmation shows a reference (`NC-XXXX-XX`), poster, decorative QR-style mark, a clear demo label, print and "Book another film". "My demo tickets" lists stubs saved in this browser.
- **Motion:** GSAP + ScrollTrigger + Flip, Lenis smooth scrolling, film grain and projector dust. With `prefers-reduced-motion`, or if the libraries fail to load, everything is shown statically.
- **Mobile:** its own layout — portrait hero crops, a bottom booking dock, a full-screen booking sheet with compact progress, and a swipeable seat map.

## Stack

Plain `index.html`, `style.css`, `script.js` and `assets/`. No build step, no framework.

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## What a real cinema would need

This is a front-end prototype. A production system needs a booking backend:

- live seat inventory with seat holds and timeouts, so two people cannot buy the same seat
- a real schedule and pricing feed from the cinema's ticketing system
- payment processing through a PCI-compliant provider
- ticket issuance with scannable, verifiable barcodes, plus email delivery
- accounts, refunds, accessibility bookings and a privacy policy

## Docs

- [CREDITS.md](CREDITS.md) — photo, font and library licences
- [ASSETS.md](ASSETS.md) — asset checklist with sizes and sections
