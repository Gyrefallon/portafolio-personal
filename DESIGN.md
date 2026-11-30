# Portfolio visual system

The selected direction is a light, editorial portfolio in the spirit of current Tailwind portfolio and résumé templates: oversized tight headlines, generous whitespace, rounded media and content cards, numbered sections and a slim sticky header.

## Stack and token layer

- Tailwind CSS v4 through `@tailwindcss/vite`; shared colours, type scales, radii, shadows and motion easing live as `@theme` tokens in `src/styles/global.css`.
- Components compose utilities and a small `@layer components` set (`container-page`, `section`, `btn*`, `field*`) instead of scattering raw hex values.
- Self-hosted Inter Variable (`@fontsource-variable/inter`) for text and display; the system monospace stack carries technical labels, dates and code.
- Progressive reveal uses CSS `animation-timeline: view()` behind `@supports` and `prefers-reduced-motion`; no JavaScript animation layer.

## Palette and type

- Surface: white; canvas bands: `#f5f8f6`; ink and dark panels: `#0b1512`; accent: teal `#0e7a6a` with soft mint `#dff1ec` for tints.
- Body and secondary text use `muted #56655f` on white and canvas, above WCAG AA contrast.
- Display type uses a fluid `clamp()` scale with tight tracking (`text-display`, `text-h2`); eyebrows are monospaced, uppercase and tracked.

## Composition

- On wide screens the sticky header carries the monogram, language switch, section navigation and a short contact CTA. At narrower widths it stays in the page flow, with equally sized section links in a grid. Section and language links have 44px minimum height; there is no swipe-only navigation.
- The hero pairs a direct offer and a primary contact action with a dark, explicitly illustrative WhatsApp automation flow. It links to both the services and the real client case.
- Four offer cards share a structure: service, what it does, and one possible application. The verified experience timeline and anonymous loyalty project remain distinct from illustrative examples.
- A static, wrapping technology list follows the proof sections. A three-step engagement process leads into the two-column contact section without changing form mechanics.
- Layouts are mobile-first and stack in source order; anchor targets carry scroll margins for the sticky header. The core offer and actions are visible without motion or hover.
- No raster assets, fabricated screenshots, testimonials or metrics are used.
