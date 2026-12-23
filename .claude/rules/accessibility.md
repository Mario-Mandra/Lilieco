---
paths:
  - "**/*.html"
  - "**/*.css"
  - "**/*.js"
  - "**/*.mjs"
---

# Accessibility rules (target WCAG 2.2 AA)

- Semantic HTML first; ARIA only where HTML can't do it. One `h1`, headings in order,
  landmarks (`nav`, `main`, `footer`), skip link first in the page.
- Visible focus on everything focusable, at least 3:1 against what's behind it, in light
  and dark mode and on the yellow and black bands.
- Targets at least 44 × 44 px. No meaning carried by colour alone.
- Text contrast at least 4.5:1 (3:1 for large text). Never white text on yellow.
- Works at 320 px wide and at 200% and 400% zoom without sideways scrolling or overlapping text.
  Don't use `white-space: nowrap` on text that can be longer in the other language.
- Motion: anything that moves stops by itself within 5 seconds or has a pause control,
  and nothing moves when `prefers-reduced-motion: reduce`.
- Images: meaningful ones get `alt` in both languages; decorative ones `alt=""` or
  `aria-hidden="true"`. Inline SVG drawings: `aria-hidden="true"` plus a text description nearby.
- Anything shown visually (like the vibration rhythm bars) also exists as text for screen readers.
- Video: subtitles in both languages and audio description (or a described version).
- Forms: visible labels, errors in text next to the field, no CAPTCHA puzzles.
- When the language changes, update `<html lang>`, `<title>` and the URL (`?lang=en`).
- Don't trap focus; don't move focus unexpectedly; don't open new windows without saying so.
- After every change: `npm run check`. Before a release also follow `docs/release-checklist.md`.
