# BrightSmile Dental

A landing page for a fictional dental clinic, built as a portfolio piece.
Dark editorial direction: photography-first, one typeface, one accent color,
copy written for anxious patients.

**Live:** https://bbrightsmiledental.netlify.app

## Stack

Plain HTML + CSS + vanilla JS. GSAP + ScrollTrigger + ScrollSmoother from CDN
for motion (inertial scroll on desktop pointers; native feel on touch).
No frameworks, no build step — the repo root deploys as-is (see `netlify.toml`).

## Run locally

Any static server works:

```
npx serve .
```

## Notes

- Design rules and hard constraints live in `CLAUDE.md`; reference screenshots in `reference/`.
- Type: Switzer (Fontshare), weight 300 for display.
- Photography: Unsplash. Founder portrait by Meysam Moghimzade; review avatars
  by Esther Masscheleyn, Pratik Prasad and Ronny Sison.
- The contact form is a placeholder — no backend yet.
- Patient reviews, names and review figures are invented for the demo, like the clinic itself.
- Every push to `main` auto-deploys via Netlify.
