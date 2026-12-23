# Smart cane website

Public website of the smart white cane module (four Mechatronics students, UTCN Cluj-Napoca).
One static page in Romanian and English, built for screen readers first. Hosted on GitHub Pages
from the repository `mario-mandra/SmartCaneActseed`:

- Website: https://mario-mandra.github.io/SmartCaneActseed/
- Cane app (object detection, Bluetooth to the cane, dashboard): https://mario-mandra.github.io/SmartCaneActseed/app/
  Old app links such as `…/SmartCaneActseed/?baston=1&share=echipa5` still work: the website sends them to `app/`.

This folder is the source of truth for the site. Product facts and the rest of the project
(firmware, app, case, PCB) live in the claude.ai Project "ACTSEED Smart Cane – Team 05".

## One-time setup (Windows)

1. Install, if missing: [Git for Windows](https://git-scm.com/download/win),
   [Node.js LTS](https://nodejs.org), Google Chrome, VS Code.
2. VS Code → **File → Open Folder…** → this folder → **Yes, I trust the authors**.
3. Install the recommended extensions: accept the pop-up, or Extensions view → type `@recommended`
   → **Install** on each:
   - **Claude Code**: Claude in a panel beside your files; edits the files directly.
   - **Live Preview** (Microsoft): the site in a VS Code tab, refreshes as you type.
   - **axe Accessibility Linter** (Deque): underlines accessibility mistakes in the HTML.
   - **Code Spell Checker** + **Romanian dictionary**: typos in both languages.
4. Open a terminal (**Ctrl+`**) and run once:
   ```
   npm install
   ```
   If PowerShell says "running scripts is disabled", run
   `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, answer `Y`, and try again.

## Everyday use

| What | How |
|---|---|
| See the site while editing | Right-click `index.html` → **Show Preview** (Live Preview) |
| Open in your browser | `npm run serve` → http://localhost:8080 |
| Test on your phone with TalkBack | `npm run serve:phone` → open the printed address on the phone (same Wi-Fi) |
| Automated accessibility check | `npm run check` (or **Ctrl+Shift+P → Tasks: Run Test Task**) |
| Before a release | `docs/release-checklist.md` |

`npm run check` opens the page in your Chrome in Romanian and English, light and dark mode,
at 5 widths, and reports: axe accessibility errors, anything that scrolls sideways or overflows,
weak or missing focus rings, and animations that never stop. Screenshots land in `checks/`.
It fails on v1 today because of the known bugs in `docs/plan.md`; that's the to-do list.

## Working with Claude Code

Click the Claude icon (orange starburst, top right of the editor), sign in with your Claude
subscription, and ask in plain words, for example:

- "Do v1.1 fix 1 from docs/plan.md: the focus ring in the yellow nav in dark mode."
- "Add a FAQ section for blind users. Show me the text in both languages before you edit."
- "Run the check and fix what it reports."

Claude reads `CLAUDE.md` and `.claude/rules/` at the start of every conversation: the claims
rules, accessibility rules, design, the two-language pattern and how we work. Change those files
to change how Claude works on this site. Personal notes that shouldn't be shared go in
`CLAUDE.local.md` (ignored by Git).

Claude edits files directly. Review its changes in the panel, and commit often so you can go back.

## Git and GitHub

First time, in the terminal:
```
git init -b main
git add .
git commit -m "Website v1 as a VS Code project"
```
Then on github.com create an empty **public** repository (in the team's organization, e.g.
`<org>.github.io` for the address `https://<org>.github.io`) and run the two lines GitHub shows
under "push an existing repository" (`git remote add origin …` and `git push -u origin main`).

Turn on hosting: repository **Settings → Pages → Deploy from a branch → main → / (root) → Save**.
The site is live 1–2 minutes later. From then on, every push to `main` updates it.
GitHub Pages serves every file in the repository, so never commit passwords, keys or private notes.

Day to day you can use VS Code's **Source Control** panel (Ctrl+Shift+G): write a message,
**Commit**, then **Sync**. Teammates: `git clone <repo address>`, `npm install`, done.

## Files

```
index.html                  the website (HTML, CSS and JS in one file)
app/                        the cane app (don't change unless working on the app)
CLAUDE.md                   instructions Claude Code reads every time
.claude/rules/claims.md     what we may and may not claim about the product
.claude/rules/accessibility.md   accessibility rules for HTML/CSS/JS
docs/plan.md                known problems, plan, running list
docs/release-checklist.md   TalkBack / VoiceOver / NVDA checks before a release
tools/check.mjs             automated check
tools/serve.mjs             local server
.vscode/                    recommended extensions, settings, tasks
```
