# Smart cane website

Public website of our startup: a module that clips onto a blind person's own white cane.
Four Mechatronics students at UTCN Cluj-Napoca: Mario Mandra (team lead, hardware, CAD),
Mario Puica, Sebastian Lera, Darius Valeanu.

Audiences: blind users and their families, the Cluj association of blind people, partners,
the Cluj startup ecosystem (Founders Hive / Cluj Startups) and investors.

Accessibility is the site's main feature. Product claims must stay true.
Both rule sets live in `.claude/rules/` and are part of these instructions.

## Files

This repository is `mario-mandra/SmartCaneActseed` on GitHub Pages:
`https://mario-mandra.github.io/SmartCaneActseed/` is the website, `…/app/` is the cane app.

- `index.html`: the whole website, one file (HTML + CSS + JS inline). Romanian and English.
  Its first script forwards old app links (`?baston=1`, `?view=`, `?share=`, `?debug=1` …) and the
  app installed on a phone's home screen to `app/`. Never remove it; if the app gets a new URL
  setting, add it to `appKeys` there too.
- `app/`: the cane app testers use with the cane (object detection, Bluetooth to the cane,
  dashboard). Live and in use: **don't change anything in `app/` unless I ask for an app change.**
  App notes: `app/web-app.md`. The website rules below and in `.claude/rules/` are for the website,
  not the app.
- `assets/`: fonts, photos, favicon, social preview image (when we add them).
- `docs/plan.md`: audit, plan, running list (Done / Next / Waiting on us). Keep it current.
- `docs/release-checklist.md`: manual screen-reader checks before each release.
- `tools/check.mjs`: automated check (axe, sideways overflow, focus rings, endless animations).
- `tools/serve.mjs`: local server, no dependencies.

## Commands

- `npm run serve`: site at http://localhost:8080 (this computer only).
- `npm run serve:phone`: same, open to the Wi-Fi so a phone can test with TalkBack. Prints the address.
- `npm run check`: runs the automated check on `index.html`. Exit code 1 means problems.
  Screenshots go to `checks/` (gitignored).

## How we work

- Small steps. For each change: say what you'll change, make it, run `npm run check`,
  look at the screenshots in `checks/` at 390 px and 1280 px, then summarise.
- Never mark a change done while `npm run check` reports a problem the change caused.
- When there are options, give 2–3 with effort and risk, then recommend one.
- After each change, update the running list at the end of `docs/plan.md`.
- Don't commit or push unless I ask. Commit messages in English, short, imperative.

## Technical rules

- Static site: plain HTML/CSS/JS, no framework, no build step, unless a real need appears
  and I agree. Hosted on GitHub Pages.
- No trackers, no third-party scripts, no third-party fonts at runtime (self-host in `assets/`).
  If analytics are ever added: cookie-less and privacy-friendly only, and I decide.
- Forms collect the minimum (name, email, role) with consent text. Explain options before adding one.
- Fast: no heavy images; compress photos, set width and height, `loading="lazy"` below the fold.

## Two languages

- Every visible string exists in both languages as a pair:
  `<span lang="ro">…</span><span lang="en">…</span>`. CSS hides the inactive one.
  Never add text in one language only. This includes `alt`, `aria-label`, `<title>`, captions.
- Text that is always in one language (e.g. the word "Română" on the language button)
  must carry its own `lang` attribute so screen readers pronounce it correctly.
- Romanian: use comma-below letters ș ț Ș Ț (U+0219, U+021B), never cedilla ş ţ.
  Romanian quotes „…”. Formal "dumneavoastră" register ("Scrieți-ne", "vă rugăm").
- Plain language: short sentences, no jargon on user-facing parts. Technical detail goes in the
  partners/investors part.

## Design (keep unless I ask for a redesign)

- Idea: tactile paving, the yellow warning strip with raised domes that blind pedestrians
  read underfoot. Voice: a small hardware team introducing itself, calm and direct.
- Colours: tactile yellow `#f6c500`, black `#111`, white. Red `#d61f1f` only for the cane band
  and the beam. Never white text on yellow. Dark mode supported via `light-dark()`.
- Font: Atkinson Hyperlegible 400/700 (Braille Institute, OFL licence).
- Hero: side view of a walker; the cane tip covers the ground, the module's beam covers
  waist to head and finds a branch.
- Touch targets at least 44 × 44 px. Bands stack below 600 px.
