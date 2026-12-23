# Website plan

`index.html` is still **v1** (29 Nov 2026). The v1.1 fixes below are not done yet.
`npm run check` currently fails on v1 because of bugs 1–3; that's expected.

## Known problems in v1

1. Dark mode: the focus ring in the yellow nav is near-white on yellow (about 1.5:1).
2. "Why" figures (`.big`, `white-space: nowrap`) overflow their column at 721–1280 px in English.
3. The echo animation in the hero loops forever with no pause (WCAG 2.2.2).
4. Vibration rhythm bars are `aria-hidden` with no text equivalent.
5. Language button: "Română" sits inside a `lang="en"` span. Nav `aria-label="Principal"` isn't translated.
6. Below 600 px the nav links are hidden and there's no menu.
7. No contact: `EMAIL` is empty; both buttons lead to a dead end.
8. One URL for both languages: no `?lang=en` link to send to investors, no `hreflang`.
9. Font loaded from Google Fonts (sends visitors' IP to Google). Self-host it in `assets/fonts/`.
10. No Open Graph tags or favicon: blank link previews on WhatsApp / LinkedIn.

## Claims to fix

- "TalkBack or VoiceOver": say Android / TalkBack only until iPhone is tested.
- "6.990 lei … plus a monthly subscription": add source and date (eAccesibil, Nov 2026), reword so
  it doesn't attack the retailer, check whether the subscription is required.
- "Every version is tested by blind users": confirm, or word it as a commitment.
- Timeline "rain-resistant case": word it as a goal.

## Plan, in order

1. **v1.1 fixes**: problems 1–10 and the claims above; contact by mailto + optional phone number.
2. **For blind users and families**: rhythms in words, "Feel it on this phone" button
   (Vibration API, Android Chrome only, labelled as an approximation), plain-language FAQ,
   how a test session works, tester sign-up.
3. **For partners and investors**: differentiators, a fair dated comparison, real numbers only,
   roadmap (PCB, sensor study), roles, the ask, photos, deck link once it exists.

Later: product page with photos and video, "for testers" page, press kit, progress updates.

## Running list

**Done**
- v1 published as a Claude artifact (29 Nov).
- Audit of v1 (29 Nov).
- Moved into a VS Code project with Claude Code rules, local server and automated check (21 Dec).
- Decided (23 Dec): website at the root of `SmartCaneActseed`, cane app moved to `app/`; old app
  links and home-screen installs forwarded to `app/` (tested in Chrome, except the home-screen case).

**Next**
- Connect this folder to `mario-mandra/SmartCaneActseed`, commit, push.
- On a phone: old tester link and the home-screen app both open the app; Bluetooth to the cane still works.
- v1.1 fixes.

**Waiting on us**
- Product name and domain; GitHub organization name.
- Team email; optional phone number for testers.
- Roles of Mario P., Sebastian, Darius.
- Real numbers: testers, test sessions.
- Photos of the prototype (and of people only with their consent).
- Permission to name the association and its president.
- Module weight and battery life (measured).
