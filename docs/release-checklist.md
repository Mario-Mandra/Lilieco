# Release checklist

Do this before publishing a version people will see. Takes about 30 minutes.
Note the date, version and any problem in `docs/plan.md`.

## 1. Automated (2 min)

- [ ] `npm run check` passes (0 problems).
- [ ] Chrome DevTools → Lighthouse → Accessibility, Best practices, SEO, Performance (mobile): note scores.
- [ ] Open the screenshots in `checks/`: nothing overlaps, nothing is cut off, both languages.

## 2. Keyboard and display (5 min, any computer)

- [ ] Tab through the whole page: skip link appears first, every stop has a clear focus ring, order makes sense.
- [ ] Language button switches everything, including the page title; the address shows `?lang=en`.
- [ ] Browser zoom 200% and 400%: no sideways scrolling, no overlapping text.
- [ ] Windows: Settings → Accessibility → Visual effects → Animation effects off: nothing moves.
- [ ] Dark mode (Windows: Settings → Personalization → Colors → Dark): readable, focus visible.

## 3. TalkBack, Android (10 min, Chrome)

Start the site with `npm run serve:phone` and open the printed address on the phone (same Wi-Fi),
or use the GitHub Pages address.
- [ ] Swipe right through the page: everything is read, in Romanian with a Romanian voice
      (set TalkBack / Text-to-speech to Romanian), nothing read twice.
- [ ] Switch to English: English text is read with an English voice.
- [ ] Reading controls → Headings: headings make sense on their own and are in order.
- [ ] Every button and link says what it does. Hero drawing is described once.
- [ ] The vibration rhythms are understandable without seeing the bars.

## 4. VoiceOver, iPhone (10 min, Safari), if someone has an iPhone

- [ ] Swipe through the page; Rotor → Headings and Links make sense.
- [ ] Romanian text is pronounced with a Romanian voice after switching language.

## 5. NVDA, Windows (10 min, Firefox or Chrome)

NVDA is free: nvaccess.org.
- [ ] `H` jumps between headings, `D` between landmarks, `Insert+F7` lists links and headings.
- [ ] Language switch: NVDA changes voice (NVDA settings → Speech → "Automatic language switching" on).
- [ ] Forms (when we have them): each field announces its label; errors are read.

## 6. Content

- [ ] Every claim follows `.claude/rules/claims.md`. No `TODO(team):` left on the page.
- [ ] Romanian uses ș ț (comma below), not ş ţ.
- [ ] Links work; the email address is correct.
