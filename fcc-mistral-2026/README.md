# F.C.C. · Mistral AI — Interactive Playable Presentation

Standalone zero-dependency bilingual (`KR` / `EN`) playable presentation built for Youngjin Bak's Korea University Business School Friday Career Chat (F.C.C.) Mistral AI session.

## Run Locally or on GitHub Pages

No build step or external JS frameworks required. Open `index.html` directly or serve via any static web server (GitHub Pages path: `/jin-vibe/fcc-mistral-2026/`).

```bash
python3 -m http.server 8080
```

## Presenter Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `ArrowLeft` / `ArrowRight` | Navigate previous / next scenario or chapter |
| `Space` / `Enter` | Advance Fork 03 fourth-wall lines one by one |
| `L` | Toggle Korean (`KR`) / English (`EN`) instantly without losing state |
| `P` | Toggle Presenter (Zoom) Mode (enlarged typography & wider canvas) |
| `R` | Trigger Act 3 Curtain Call reveal directly |
| `?` | Toggle keyboard shortcuts cheat sheet |
| `Escape` | Close modal, collapse expanded prompt viewer, or exit Presenter Mode |

## URL Hash Routes

- `#intro` — Editorial opening cover & speaker arc
- `#act1/1`, `#act1/2`, `#act1/3` — Three playable life forks (with Live Room Vote Tally, alternate-timeline comparison, and Scenario 3 dark fourth-wall break)
- `#act2/1` .. `#act2/5` — 5-chapter interactive Field Guide Q&A (Role Map, Demo→Prod & PoC Go/No-Go Rubric, Open-Weights & Sovereignty Matrix, Career Playbook, 6 Deep Reflections)
- `#curtain` — Spoiler-protected Act 3 Behind-the-Curtain reveal (hidden from top navigation prior to activation)

## Architecture

- `index.html` — Semantic HTML5 shell with relative paths only
- `styles.css` — Light editorial (`#FBF9F5` / `#161616` / `#FA500F` / `#8C1D40`) and dark theatrical (`#0E0E10` / `#F7F3EB` / `#FF8205`) themes, Presenter Mode, `prefers-reduced-motion`, and responsive 375px–1440px rules
- `data.js` — Complete bilingual dataset (`window.FCC_DATA`)
- `components.js` — Pure HTML/SVG renderers (`window.FCC_COMPONENTS`)
- `app.js` — Deterministic state reducer, hash router, keyboard controller, and DOM bindings (`window.FCC_APP`)
- `app.test.cjs` — Automated Node test suite

## Verification

```bash
node --check data.js && node --check components.js && node --check app.js
node app.test.cjs
```
