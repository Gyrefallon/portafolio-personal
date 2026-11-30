# Portfolio design system

Source: `src/styles/global.css`. See `DESIGN.md` for the implemented visual direction.

## Colors

| Token | Value | Source |
| --- | --- | --- |
| `--color-ink` | `#0b1512` | `src/styles/global.css` |
| `--color-ink-soft` | `#16241f` | `src/styles/global.css` |
| `--color-muted` | `#56655f` | `src/styles/global.css` |
| `--color-line` | `#e3e9e5` | `src/styles/global.css` |
| `--color-canvas` | `#f5f8f6` | `src/styles/global.css` |
| `--color-accent` | `#0e7a6a` | `src/styles/global.css` |
| `--color-accent-strong` | `#0a5f52` | `src/styles/global.css` |
| `--color-accent-soft` | `#dff1ec` | `src/styles/global.css` |
| `--color-mint` | `#8fe3cd` | `src/styles/global.css` |
| `--color-alert` | `#b42318` | `src/styles/global.css` |

## Typography

| Token | Value | Source |
| --- | --- | --- |
| `--font-sans` | `"Inter Variable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | `src/styles/global.css` |
| `--font-mono` | `ui-monospace, SFMono-Regular, "Cascadia Mono", Menlo, Consolas, monospace` | `src/styles/global.css` |
| `--text-display` | `clamp(2.55rem, 6.2vw, 5.1rem)` | `src/styles/global.css` |
| `--text-display--line-height` | `0.99` | `src/styles/global.css` |
| `--text-display--letter-spacing` | `-0.045em` | `src/styles/global.css` |
| `--text-display--font-weight` | `600` | `src/styles/global.css` |
| `--text-h2` | `clamp(1.95rem, 3.6vw, 3.1rem)` | `src/styles/global.css` |
| `--text-h2--line-height` | `1.06` | `src/styles/global.css` |
| `--text-h2--letter-spacing` | `-0.035em` | `src/styles/global.css` |
| `--text-h2--font-weight` | `600` | `src/styles/global.css` |
| `--text-eyebrow` | `0.6875rem` | `src/styles/global.css` |
| `--text-eyebrow--line-height` | `1` | `src/styles/global.css` |
| `--text-eyebrow--letter-spacing` | `0.18em` | `src/styles/global.css` |
| `--text-eyebrow--font-weight` | `600` | `src/styles/global.css` |

## Shape and depth

| Token | Value | Source |
| --- | --- | --- |
| `--radius-4xl` | `2rem` | `src/styles/global.css` |
| `--shadow-card` | `0 1px 2px rgb(11 21 18 / 0.04), 0 18px 40px -24px rgb(11 21 18 / 0.25)` | `src/styles/global.css` |
| `--shadow-float` | `0 30px 60px -28px rgb(11 21 18 / 0.45)` | `src/styles/global.css` |

## Motion

| Token | Value | Source |
| --- | --- | --- |
| `--ease-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | `src/styles/global.css` |

## Layout and components

- Use `.container-page` for a centered, padded reading width and `.section` for vertical rhythm.
- Use one primary button and quieter secondary links; retain visible keyboard focus.
- Use `--color-canvas` for grouped content, `--color-ink` for text, and `--color-accent` for focus and emphasis.
- Match source order to reading and keyboard order; make content wrap and keep motion optional.
