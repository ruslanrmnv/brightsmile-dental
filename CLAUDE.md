# BrightSmile Dental — Design & Code Rules

Portfolio demo site for a fictional dental clinic. Target quality: a real studio-made site, NOT an AI-generated template. Every visual decision must follow this file. Reference screenshots: `reference/reference-site-1.png` … `reference-site-5.png` (study them BEFORE writing any CSS).

## 1. Hard bans — signs of "AI template" style (never do these)

- NO fonts: Inter, Poppins, Montserrat, Roboto, Open Sans, Lato, Raleway.
- NO purple/blue/violet gradients, no gradient blobs, no glassmorphism cards.
- NO emoji as icons. Only inline SVG (Lucide style, 1.5px stroke, one consistent set).
- NO 3-column "feature cards" grid with icon + title + paragraph.
- NO centered hero with a gradient background and two buttons side by side.
- NO uniform border-radius 12–16px on everything. Radius is 0 or full (pill/circle) only.
- NO box-shadow on every card. Depth comes from photography and contrast, not shadows.
- NO marketing clichés in copy: "Elevate", "Unlock", "Empower", "Seamless", "Transform your smile journey".
- NO stock 3D illustrations, no undraw-style flat illustrations. Real photography only.

## 2. Art direction (from reference)

Dark editorial style, like a high-end studio portfolio:

- **Background:** near-black `#0C0C0C` and `#111213` for sections; one light section `#F2F1EF` (warm off-white) for rhythm. Never pure #000/#fff.
- **Text:** off-white `#EDEDEA` on dark, `#161616` on light. Secondary text ~55% opacity.
- **Accent:** ONE accent only — muted teal `#2F9E8F` (dental, calm). Used rarely: links, form focus, small details. If in doubt — don't use it.
- **Photography:** full-bleed dark-toned photos (Unsplash: dental clinic, macro teeth, equipment). Apply `filter: brightness(.6) saturate(.8)` or dark overlay so text sits on top. Photos are the color of the site.

## 3. Typography

- **Display font:** "Switzer" or "General Sans" from Fontshare (https://www.fontshare.com), weight **300** for headlines. Fallback: system-ui.
- **Headlines:** huge and light — hero `clamp(3.5rem, 9vw, 8rem)`, line-height 1.05, letter-spacing -0.02em. Headlines may break into 2–3 stacked lines (like "More / Than / Dentistry").
- **Section labels:** small caps with a leading slash — `/ SERVICES`, `/ CONTACT` — 11px, letter-spacing 0.15em, uppercase, 50% opacity.
- **Body:** 15–16px, weight 400, line-height 1.7, max-width 60ch.
- **Numbers as design:** numbered list items `/1 /2 /3` in thin type (see reference page 5).

## 4. Layout

- Asymmetric editorial grid: text column left (~40%), media right, alternating. Never card-grid symmetry.
- Generous negative space: section padding 120–160px vertical on desktop.
- Thin hairline dividers `1px rgba(255,255,255,.12)` between list items.
- Buttons: pill outline (1px border, transparent bg, uppercase 11px letter-spaced text) or a text link with an arrow →. On hover: bg fills, color inverts, 250ms.
- Circular icon buttons for carousel arrows (see reference).
- Container max-width 1200px, but hero images/photo sections go full-bleed.
- Mobile-first, breakpoints 375/768/1024/1440, no horizontal scroll.

## 5. Motion (required, quality bar is high)

Use GSAP + ScrollTrigger from CDN (cdnjs). Vanilla JS, no build step.

- **Hero:** headline lines reveal one by one with a masked slide-up (overflow hidden wrapper, translateY 100% → 0), 80ms stagger, ease `power3.out`, ~900ms total. Hero photo scales 1.08 → 1 slowly.
- **Scroll reveals:** sections fade + translateY(40px) → 0 when 20% in viewport, staggered 60ms per element. Once, not on every scroll.
- **Parallax:** background photos move slightly slower than scroll (subtle, ≤10%).
- **Hover:** links get an underline that draws in from left; buttons fill; images scale 1.03 inside overflow-hidden wrappers.
- **Rules:** animate only transform/opacity; 150–400ms for micro-interactions; exits faster than entrances; everything wrapped in `@media (prefers-reduced-motion: reduce)` fallback (no motion, content visible).
- Content must be readable if JS fails: no permanently hidden elements without a no-js fallback.

## 6. Quality checklist (run before saying "done")

- Contrast: body text ≥ 4.5:1, secondary ≥ 3:1 (check on the dark bg).
- Focus states visible on all interactive elements (2px outline, accent color).
- Touch targets ≥ 44px, inputs ≥ 44px height, semantic input types.
- Labels visible on form fields (not placeholder-only), errors below fields.
- One h1, sequential headings, alt text on all images, `loading="lazy"` below fold.
- `width/height` or `aspect-ratio` on images — zero layout shift.
- Test at 375px and 1440px. No horizontal scroll.
- Final pass: review the page against https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md (fetch and check).

## 7. Stack & workflow

- Plain HTML + CSS + vanilla JS. GSAP via CDN is the only external script. No frameworks, no build step.
- Files: `index.html`, `styles.css`, `main.js` (not everything inline — this is a portfolio piece, code will be read).
- CSS: custom properties for all colors/spacing at `:root`. No raw hex inside rules.
- Copy in English. Tone: calm, confident, human. Short sentences. Write like the reference ("More Than Dentistry"), not like a sales page.
- Work in small steps: build one section, show it, then continue. Do not generate the whole page in one shot.
