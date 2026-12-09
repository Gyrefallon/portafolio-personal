# Portfolio visual system

The page is a printed technical proposal: white paper, hairline rules, one dark panel and one mint band, with an index that reads like a document rather than a stack of cards. Rules from [Hallmark](https://github.com/Nutlope/hallmark) (Floor and gates) and Impeccable's [slop catalog](https://impeccable.style/slop/) hold the design.

## Stack and token layer

- Tailwind CSS v4 through `@tailwindcss/vite`; every colour, type step, radius and easing is a `@theme` token in `src/styles/global.css`. Components compose utilities and a small `@layer components` set (`container-page`, `section`, `proposal-*`, `btn*`, `field*`, `link`) instead of raw hex values.
- Self-hosted **IBM Plex Sans** (400/500/600, latin) carries prose and headings; **IBM Plex Mono** (400/500) carries machine values only: dates, stack, code, the demo transcript. Inter and every other face on Impeccable's overused list is out.
- Progressive reveal uses CSS `animation-timeline: view()` behind `@supports` and `prefers-reduced-motion`; no JavaScript animation layer. Nothing animates `all`, `width`, `height`, `top` or `left`.

## Palette and type

- Paper white page, canvas `#f5f8f6` retired to the faintest tint, ink `#0b1512` for text and the single dark panel, accent teal `#0e7a6a` with `#0a5f52` for pressed states. Mint `#8fe3cd` appears only inside the dark panel.
- Body 16px/1.6 `muted #56655f` above WCAG AA; lead paragraphs step to 17–19px; captions 14px. No text renders below 14px.
- Heading roles: `text-h3` 21px, `text-h2` clamp(29.6–40.8px), `text-display` clamp(40.8–65.6px). Every adjacent step is at least 1.25×. Tracking stops at −0.021em, never crushed.
- **No eyebrow and no label in tracked capitals.** A section heading goes straight to its title: heading left, intro right on the same baseline grid. Labels are body copy a step down, sentence case.

## Composition

- Sections are ruled sheets: a hairline `border-t` on the container, padding above it, never a rounded card on a tinted background. One dark panel holds the two project cases; the contact block is the only mint band.
- `proposal-row` is the workhorse: a 1 : 2.2 grid at `md` and up, hairline rule above, stacking in source order below it.
- The opening pairs the offer and its two actions with a transcript of the WhatsApp automation: mono gutter for the pipeline steps, prose for the messages, a caption naming it as an example. No app chrome, no shadow, no nested card.
- Services lead with one offer at full width; the other three are ruled rows with their description and example. Order and `<h3>` titles are unchanged, so the JSON-LD `serviceType` list still matches.
- The header is a single ruled row: name, language pair, four section links, all at least 44px tall, wrapping instead of scrolling on narrow screens.
- There is exactly one radius, 0.125rem, on controls. No shadow token exists: depth comes from rules and from the dark panel.
- No raster assets, fabricated screenshots, testimonials or metrics are used.
