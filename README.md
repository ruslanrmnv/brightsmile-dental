# BrightSmile Dental

A landing page for a fictional dental clinic, built as a portfolio piece.
Dark editorial direction: photography-first, one typeface, one accent color,
copy written for anxious patients.

**Live:** https://brightsmile-dental-832.netlify.app

## Stack

Plain HTML + CSS + vanilla JS. GSAP + ScrollTrigger from CDN for motion.
No frameworks, no build step — the repo root deploys as-is (see `netlify.toml`).

## Run locally

Any static server works:

```
npx serve .
```

## Notes

- Design rules and hard constraints live in `CLAUDE.md`; reference screenshots in `reference/`.
- Type: Switzer (Fontshare), weight 300 for display.
- Photography: Unsplash. Portrait by Meysam Moghimzade.
- The contact form is a placeholder — no backend yet.
- Patient quote and review figures are invented for the demo, like the clinic itself.
- Every push to `main` auto-deploys via Netlify.
