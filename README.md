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

## QA record (2026-12-22)

_Filled after deployment verification._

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
