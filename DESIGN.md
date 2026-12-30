# Alrey Boutique — Visual World: "Black Gallery Walls"

## Concept

A high-fashion editorial site where each garment hangs on a dark wall like a gallery piece, lit by a single champagne spotlight. The atmosphere is nocturnal, curated, and confident — closer to a private viewing than a retail catalogue. Playfulness enters through micro-interactions and unexpected typographic moments, never through color noise.

## Palette

- **Ink** `#0e0d0b` — primary dark surface, hero, gallery walls
- **Bone** `#f2ede3` — primary light surface, text on dark
- **Paper** `#faf7f0` — secondary light surface, cards
- **Champagne** `#c9a96a` — single accent, used sparingly for CTAs, highlights, lines
- **Oxblood** `#5c1f1f` — announcement bar, sale badges only
- **Muted** `#6e675a` — secondary text on light
- **Muted Light** `#9a917f` — secondary text on dark

The palette is 95% ink + bone with champagne as punctuation. Oxblood appears once per page max.

## Typography

- **Display:** Cormorant Garamond (300–700, italic optional) — headlines, product names, hero title. Always large, often italic for editorial voice.
- **Body:** Inter (300–600) — navigation, buttons, descriptions, metadata. Tracked and quiet.

Hierarchy is achieved through weight contrast (300 vs 600) and generous whitespace, not through size inflation.

## Layout Grammar

- **Grid:** 12-column, max-width 1280px, generous side gutters (48px+).
- **Sections:** Alternating ink → bone → ink rhythm. Never two light sections adjacent.
- **Product cards:** Borderless, image-forward, metadata below. Hover reveals a champagne "View Piece" overlay.
- **Collections:** Numbered tiles (01, 02, 03) with ghost typography behind.
- **Services:** Horizontal blocks with Roman numerals, thin top borders, no card boxes.
- **Footer:** Four-column grid on ink, champagne logo, small caps headers.

## Motion Philosophy

Motion is **curatorial**, not decorative. Every animation either reveals content (scroll-triggered fade-up) or confirms interaction (button slide, image zoom). The authored moment is the hero: a slow parallax drift on the background garment silhouettes while the title and CTAs rise in with staggered exponential ease-out.

- **Ease-out:** `cubic-bezier(0.22, 1, 0.36, 1)` — the only easing curve
- **Duration:** 400–1200ms for entrances, 200–300ms for hovers
- **Scroll reveal:** IntersectionObserver, threshold 0.12, translateY(40px) → 0, opacity 0 → 1
- **Parallax:** rAF-throttled, translateY up to -60px on hero background only
- **Marquee:** CSS keyframes, -50% translate for seamless loop
- **No bounce, no spring, no elastic** — the boutique is composed, not playful in a childish way

## Imagery

Product imagery is **generated SVG illustration**, not photography. Each garment is drawn as a clean silhouette with a gradient fill matching its described color, on a textured dark or light background. The style is editorial line art with soft fills — closer to a fashion sketch than a product photo.

Collections and hero use wider compositions with multiple silhouettes. Page images (about, services) use the same illustration language.

## Micro-Interactions

- **Buttons:** champagne slide-up fill on hover, text inverts to ink
- **Product cards:** image scales 1.04, quick-view overlay slides up from bottom
- **Nav links:** thin champagne underline draws in from left
- **Size buttons:** champagne fill on selection, subtle lift on hover
- **Form inputs:** border color shifts to champagne on focus, label stays quiet

## What This World Rejects

- ❌ Eyebrow kickers as decoration ("NEW ARRIVALS" above everything)
- ❌ Gradient text
- ❌ Multiple accent colors (wine + gold is dead)
- ❌ Card boxes with borders and shadows
- ❌ Bounce/spring animations
- ❌ Sans-serif display type
- ❌ Stock photography
- ❌ Marquee text that shouts

## Page Rhythm

| Page | Rhythm |
|------|--------|
| Home | Ink hero → bone collections → bone featured → ink services → bone testimonials → ink Instagram → ink CTA |
| Shop | Bone sidebar + bone grid (quiet, utilitarian) |
| Product | Bone gallery + bone info (split, editorial) |
| Services | Ink hero → bone service blocks → ink CTA |
| About | Ink hero → bone story → bone values → ink visit CTA |
| Contact | Ink info panel + bone form (split screen) |
| Policies | Bone page, single column, readable measure |

The user always knows where they are by the background color.
