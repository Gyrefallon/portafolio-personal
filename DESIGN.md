# Portfolio visual system

The selected direction is [Propuesta abierta](design/portfolio-freelance/01-propuesta-abierta.html): a text-first freelance proposal with a mint-colored page, an understated ruled header and inset editorial sheets. The implementation uses the palette and typography in [design/system.md](design/system.md), not the prototype's inline styles.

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

- An in-flow header carries the name, language switch and section links. Links remain at least 44px tall and switch to a grid at smaller widths with no swipe-only navigation.
- The opening pairs the offer and primary contact action with an illustrative workflow in a dark code-editor frame. Secondary links lead to the services and the real client case. The code is static, readable text, not a live editor or a claim about delivered work.
- Services, experience and project proof use inset sheets with ruled rows. The illustrative WhatsApp flow lives alongside the four services, distinct from the anonymous loyalty project and experience timeline.
- A static, wrapping technology list and a three-step engagement process lead to the contact closing and the ruled footer. The contact form's behavior is unchanged.
- The opening uses two columns at wide widths, while editorial rows keep their 1:2 grid at medium widths and up. Both stack in source order on narrow screens. The offer, code example, and actions do not depend on motion or hover. The editor has a one-time, transform-only entrance when reduced motion is not requested; the code remains visible throughout.
- No raster assets, fabricated screenshots, testimonials or metrics are used.
