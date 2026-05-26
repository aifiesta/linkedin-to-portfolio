# Single-Page Portfolio — Free Template

A polished, editorial single-page portfolio site. Hand-coded **HTML + CSS +
vanilla JS** — no build step, no framework, no dependencies. Edit one file,
deploy anywhere static hosting works.

> **Want it live now?** → Follow **[`INSTRUCTION.md`](./INSTRUCTION.md)** to
> customize and deploy to Vercel in about 5 minutes.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/aifiesta/linkedin-to-portfolio)

---

## What's inside

```
portfolio-template/
├── index.html      ← the entire site (HTML + CSS + JS inlined)
├── images/         ← portrait, avatars, showcase & work photos (~1.5 MB)
├── INSTRUCTION.md  ← customize + deploy-to-Vercel walkthrough
├── README.md       ← you are here
├── vercel.json     ← optional: clean URLs + image caching
└── .gitignore
```

It ships with realistic demo content (a fictional founder profile) so you can
see the finished result and edit from there, rather than starting at a blank
page.

---

## The page, top to bottom

| # | Section | What it shows |
|---|---|---|
| 1 | Sticky nav | Glass pill with brand, anchor links, Get-in-touch CTA |
| 2 | Hero | Editorial split: name, tagline, CTAs, 3 stats / portrait card |
| 3 | Marquee | Auto-scrolling row of conferences |
| 4 | Showcase strip | 4 photo cards on a lime gradient |
| 5 | About | Skill chips around a central serif statement |
| 6 | Services | Bento grid — 2 feature cards + 4 standard |
| 7 | Career Journey | 3-step Discover / Design / Deliver pattern |
| 8 | Stats | Dark card, animated number counters + bar fills |
| 9 | Testimonials | 1 featured serif quote + 3 standard cards |
| 10 | Selected Initiatives | 6 work cards (2 full-width features) |
| 11 | Speaking | Conference grid |
| 12 | Journal | 1 feature article + 2 standard |
| 13 | FAQ | 5-question accordion |
| 14 | Big CTA | Lime gradient "Let's build together" |
| 15 | Footer | Brand, sitemap, services, contact, socials |

---

## Customizing

### 1. Change content

Open `index.html` and search-replace. The key hooks:

| Find | Where | Notes |
|---|---|---|
| `Vaibhav Vardhan` | Brand, headline, footer | Display name |
| `Vardhan.` | Headline italic | Last-name treatment |
| `Co-Founder & CEO · Inc42 Media · Delhi, India` | Hero eyebrow | Role line |
| `20`, `12`, `500`, `100` | Stats card `.stat .n` | Numbers animate from 0 on scroll |
| `--bar-w: 92%` | Stats card inline style | Bar fill widths |
| `vaibhav@inc42.com` | Footer + CTA | Contact email |
| `linkedin.com/in/vaibhav-vardhan-inc42` | LinkedIn links | LinkedIn URL |

### 2. Swap images

Drop replacements into `images/` keeping the existing filenames — the page
picks them up automatically. The **hero portrait** works best as a ~900×1200
(4:5) JPG.

### 3. Re-colour

All colour tokens live in `:root` near the top of the `<style>` block:

```css
--bg:        #fafaf9;                 /* page background */
--ink:       #0e0e0c;                 /* primary text / dark CTA */
--lime:      oklch(0.92 0.20 130);    /* hero gradient */
--lime-2:    oklch(0.86 0.22 132);
--lime-3:    oklch(0.78 0.22 134);    /* accent dots, bars */
--lime-soft: oklch(0.96 0.10 132);    /* feature card backgrounds */
```

To switch the accent from lime to a warm orange, change each `oklch(L C 130)`
hue (`130`) to `60` (orange) or `0` (red) — keep the lightness/chroma so
contrast and saturation hold.

### 4. Type

Three Google Fonts, imported via the `<link>` on line 9:

- **Instrument Serif** — display headlines & italic accents
- **Geist** — body text
- **Geist Mono** — small all-caps tags / labels

Swap the `<link>` URL to change fonts.

### 5. Animation

Four motion systems live in the inline `<script>` at the bottom of
`index.html`. Delete any one's `(function(){ … })();` block to disable it:

1. **Scroll reveal** — `.in` class on enter (`fade-left`, `fade-right`, `scale-in`, `blur-in`)
2. **3D card tilt** — perspective rotation on cards on mousemove
3. **Parallax** — hero portrait + side cards drift on scroll
4. **Stat counter + bar fill** — numbers count from 0, bars fill on reveal

---

## Browser support

Modern evergreen browsers (Chrome / Edge / Safari / Firefox, last 2 versions).
Uses CSS Grid, `oklch()` colours, `backdrop-filter`, `IntersectionObserver`,
and ES2017+ JS. Responsive down to ~360px. No IE11 fallback.

---

## Image credits & licence

The HTML/CSS/JS is yours to copy, fork, and adapt — **no attribution required**.

Stock imagery is from **[Unsplash](https://unsplash.com)** (free, commercial
use allowed). Before going to production, replace `portrait-vaibhav.jpg` with a
real photo and audit the rest against your brand's licence requirements.
