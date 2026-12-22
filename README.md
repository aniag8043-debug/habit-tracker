# Naengsu Studio · Micro Web Tool 02 — 2027 Habit & Goal Tracker (A4 PDF)

**Live:** https://aniag8043-debug.github.io/habit-tracker/ (GitHub Pages, verified 2026-12-22)
**Hub:** https://aniag8043-debug.github.io/ (untouched by this deploy — separate repository)
**Repo:** `aniag8043-debug/habit-tracker` (public, standalone — the hub repo is not modified)

A zero-cost, zero-server micro web tool: everything is client-side JavaScript (no API keys, no accounts, no cookies, no analytics, no network calls after the page loads). English + Korean live toggle (EN · 한) with automatic browser-language detection and `?lang=ko` / `?lang=en` override.

## What's inside

### 1. Tracker builder
- **3 goals** (70 chars each) with a done checkbox
- **5–8 habits** — starts at 6; `+ Add habit` up to 8, remove down to 5
- **Theme colour** — Sage (default) · Navy · Rose · Charcoal (recolours accents, tick boxes and the printed sheet)
- **Sheet type** — Week (7-day grid) · Month (28–31 day grid) · 12 weeks (one tick per week)
- **Date** — week of (Monday, auto-snapped), month picker, or week-1 Monday for the 12-week spread, with `This week` / `This month` / `Start this week` jumps
- `Fill example` (language-aware sample with ticks) and `Reset sheet` (asks for confirmation)

### 2. Real-time A4 sheet preview + one-click Print / Save as PDF
- The paper sheet on the right updates as you type: top 3 goals, habit grid with dated columns, one-line review note, footer.
- Tick boxes are editable straight on the sheet; ticks are stored by date (`checks[habitId][YYYY-MM-DD]`) so the weekly and monthly views share the same daily log. The 12-week view uses its own weekly ticks (`weekChecks[habitId][Monday ISO]`).
- **Print / Save as PDF** → `window.print()` with `@media print` that hides the site chrome and lays the current sheet out on exactly **one A4 portrait page** (`@page { size: A4 portrait; margin: 9mm; }`, `print-color-adjust: exact` so theme colours print).
- Autosaves to `localStorage` on every change (with a `Saved · HH:MM` indicator) and shows live stats: Goals, Checks, Done %.

### 3. Export — 100% in-browser
- **JSON** — full state (`goals`, `habits`, `checks`, `weekChecks`, `notes`, dates, theme, view), pretty-printed
- **CSV** — current sheet as a table: `Habit × dates (+ Total)`, then the 3 goals and the note. UTF-8 with BOM so Excel opens Korean text correctly.
- Both use `Blob` + `URL.createObjectURL` — no server, no upload.

### 4. Monetisation & traffic
- **AdSense slots reserved (3, hidden while empty):** `#ad-slot-top` (after hero), `#ad-slot-side` (below the sheet cards), `#ad-slot-inline` (before resources). `.ad-slot:empty { display: none; }` — paste a responsive AdSense unit inside the div and it appears without touching the layout. No AdSense script is loaded yet (0원 지출).
- **Every outbound link carries `utm_source=webtool2&utm_medium=organic`** (YouTube channel link excluded).
- **Live products only:**
  - Free: Notion Korean Lite (`2027-1-OS-AI-3-Lite-…`), Gumroad Free Starter Kit ($0+), Micro tool 01 (`prompt-builder`)
  - Gumroad, 50% off with `LAUNCH50` (code attached to every link): All-in-One Master Bundle ($39 → **$19.50**) · 2027 Second Brain & Life OS ($12 → **$6.00**) · 2027 Minimalist Daily & Weekly Planner ($9 → **$4.50**) · store link
  - Amazon (live 2): Executive AI Prompt Bible — Kindle $7.99 (`B0HX4DQXVJ`) · 2027 Minimalist Daily & Weekly Planner — Paperback $14.99 (`B0HX4LBDPH`)
  - Etsy: 2027 Minimalist Daily and Weekly Planner — printable PDF $8.90 (listing `4645923815`) · `NaengsuStudio` shop
  - Hub: https://aniag8043-debug.github.io/
  - **The paid Korean Notion product URL appears 0 times** — enforced by the publish script (it refuses to publish if the product page id fragment shows up in any file).
- Done-CTA ribbon after the tracker + full resources section + footer AI disclosure.

## Files

```
index.html                  single page (inline CSS, local fonts, semantic landmarks; loads app.js?v=1)
app.js                      all logic + EN/KO dictionary + sample data (no dependencies)
assets/favicon.svg          brand mark (same as the hub)
assets/og-image-1200x630.jpg  social preview (built by build_og.py)
assets/cover-*.jpg          three product covers (800×450, copied from the hub assets)
assets/fonts/*.ttf          EB Garamond, Inter, JetBrains Mono (SIL OFL)
README.md                   this file
publish_habit_tracker.py    creates the standalone repo, uploads, enables Pages, verifies live (local only)
build_og.py                 regenerates the OG image (local only)
screenshots/                desktop + mobile + print QA captures (local only)
```

## Storage keys & privacy

- `naengsu-ht-02-tracker-v1` — language, theme, view, dates, goals, habits, checks, weekChecks, notes
- Nothing is sent to a server. Clearing site data removes everything.

## QA record (2026-12-22, KST)

- **Deployed from:** `aniag8043-debug/habit-tracker` (public, standalone repo — the root hub repo `aniag8043-debug.github.io` was never touched).
  Commits: `40e93f4049` seed (README via Contents API) → `aa0ce44c30` first publish → `33e87f5ec8` Korean keep-all, compact theme swatches, calmer sample ticks, aria labels → `bbf5347f55` active view tab sync on reload (`app.js?v=3`) → `2aa0bb1959` Executive AI Prompt Bible card (`app.js?v=4`) → `66a76a9c8d` 12-week mobile header fix.
- **GitHub Pages:** status `built`, HTTPS enforced, source `main` / root; `http://` → 301 → `https://`; live page, `app.js`, OG image and favicon all HTTP 200.
- **Behaviour tested live (browser, 1920×945):** Fill example → week 29/42 (69%); view switch Week → Month (126/186 · 68%) → 12-Week (30/72 · 42%); theme buttons Sage / Navy / Rose / Charcoal recolour the sheet and the print; goal checkbox 0/3 → 1/3; `+ Add habit` up to 8/8 (button disabled at 8), remove back down (disabled at 5); month input → February shows 28 days and updates the title, `This month` returns; EN / 한 toggle switches all copy, placeholders, aria labels and date formats; localStorage state (language, theme, view, 7 habits, ticks, goal) survived a page reload; Reset asks for confirmation and clears everything.
- **Exports:** `Export JSON` → `2027-habit-tracker-2026-12-22.json` (state + checks + weekChecks + notes) verified; `Export CSV` → `2027-habit-tracker-12week-2026-12-21.csv` with UTF-8 BOM, quoted headers, `1`/blank ticks and a Total column verified.
- **Print / Save as PDF** (real `window.print()` → PDF in downloads): weekly KO, weekly EN, monthly KO and 12-week navy KO each produced exactly **1 page at 594.96 × 841.92 pt (A4 portrait)**; rendered previews inspected (`ht-print-*.png`).
- **Layout checks:** no horizontal page overflow at 1920 or 390 px; on phones the month grid scrolls inside its own `.hscroll` container (client 301 / scroll 560 px); the 12-week header shows W1–W12 cleanly on phones (the tiny start-date row is kept for print).
- **Link audit (DOM):** 35 links; 30 external `https://` (no non-HTTPS); 29 carry `utm_source=webtool2&utm_medium=organic` (only the YouTube channel link has no UTM, same as tool 01). External product links: Etsy planner & shop, Amazon ×2, Notion Korean Lite, Gumroad store + bundle/Second Brain/Minimalist Planner/Executive AI Prompt Bible + free starter kit, hub, prompt-builder, Substack, Velog, Pinterest, GitHub. **The paid Korean Notion product page id fragment appears 0 times** in live HTML/JS/README (enforced by the publish script). 12 same-origin resources loaded; no third-party requests.
- **Mobile captures** used a temporary 390 px same-origin iframe wrapper injected into the live page for the screenshots, then removed and the page reloaded — no wrapper file was ever published.
- **Screenshots (`screenshots/`, local only):**
  - Desktop: `ht-desktop-top-ko.png` · `ht-desktop-top-en.png` · `ht-desktop-week-ko-filled.png` · `ht-desktop-week-ko-sheet-bottom.png` · `ht-desktop-month-ko-filled.png` · `ht-desktop-12week-ko-filled.png` · `ht-desktop-12week-ko-navy.png` · `ht-desktop-week-en-filled.png` · `ht-desktop-resources-ko.png` · `ht-desktop-resources-ko-2.png` · `ht-desktop-resources-ko-3.png` · `ht-desktop-footer-ko.png`
  - Mobile (390×945): `ht-mobile-top-ko.png` · `ht-mobile-tracker-ko.png` · `ht-mobile-week-ko-sheet.png` · `ht-mobile-month-ko.png` · `ht-mobile-12week-ko.png` · `ht-mobile-resources-ko.png`
  - Print: `ht-print-week-A4-ko.pdf/.png` · `ht-print-week-A4-en.pdf/.png` · `ht-print-month-A4-ko.pdf` + `-p1.png` · `ht-print-12week-A4-ko-navy.pdf/.png`

## Deploy

Served by GitHub Pages from the `main` branch (root) of `aniag8043-debug/habit-tracker`.

```bash
cd projects/zero-base-income/webtool-habit-tracker
python3 publish_habit_tracker.py        # reads $GITHUB_NAENGSUSTUDIO_PAT from the vault
```

The script creates the repo if missing, pushes changed blobs through the Git Data API, enables Pages, sets topics, waits for `built`, and verifies HTTP 200 on the live URL and its assets. It refuses to publish if the paid Korean Notion product page id fragment appears in any file.

## AI disclosure

This tool's code, copy and design were drafted and edited with the help of an AI assistant (Pickle AI assistant), and directed and reviewed by the publisher. The footer of the page states this as well.

## License

Site copy, code and artwork © 2026 Naengsu Studio. Bundled fonts are licensed under the SIL Open Font License.
