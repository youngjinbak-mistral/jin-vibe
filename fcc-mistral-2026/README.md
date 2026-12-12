# F.C.C. · Mistral AI | Interactive Playable Presentation

Standalone zero-dependency bilingual (`KR` / `EN`) playable presentation built for Youngjin Bak's Korea University Business School Friday Career Chat (F.C.C.) Mistral AI session, styled with Mistral-inspired warm editorial tokens and restrained Korea University crimson seasoning.

## Run Locally or on GitHub Pages

No build step or external JS frameworks are required. Open `index.html` directly or serve via any static web server (GitHub Pages path: `/jin-vibe/fcc-mistral-2026/`).

```bash
python3 -m http.server 8080
```

## Editing Chapter 5 Personal Answers (`deep-answers.js`)

The 6 deep reflection cards in Act 2 Chapter 5 are stored in a standalone, human-editable file: `deep-answers.js`.

- Open `deep-answers.js` directly on GitHub to edit `short_answer` and `answer` (`ko` / `en`, using blank lines `\n\n` for multiple paragraphs).
- All 6 cards use `"status": "final"` by default. Chapter 5 displays them as a 2x3 non-linear card grid with visited indicator dots and a focused modal viewer, plus an inline toggle for continuous reading.

## Presenter Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `1` / `2` | Select Choice A / B directly on Act 1 scenarios |
| `ArrowLeft` / `ArrowRight` | Navigate previous / next scenario, chapter, or deep question modal |
| `Space` / `Enter` | Advance Fork 03 fourth-wall lines one by one |
| `L` | Toggle Korean (`KR`) / English (`EN`) instantly without losing state |
| `P` | Toggle Presenter (Zoom) Mode (enlarged typography & wider canvas) |
| `R` | Trigger Act 3 Curtain Call reveal directly |
| `?` | Toggle keyboard shortcuts cheat sheet |
| `Escape` | Close open modal, collapse expanded prompt viewer, or exit Presenter Mode |

## URL Hash Routes

- `#intro` : Editorial opening cover & 6-step speaker arc
- `#act1/1`, `#act1/2`, `#act1/3` : Three playable life forks (Live Room Vote Tally, `1`/`2` shortcuts, verdict pull-quotes, alternate-timeline comparison, and Scenario 3 650ms quiet-pause dark fourth-wall break)
- `#act2/1` .. `#act2/5` : 5-chapter interactive Field Guide Q&A with visited indicator dots (Role Map, Demo to Prod & PoC Go/No-Go Rubric, Open-Weights & Sovereignty Matrix, 6-Step Career Arc & Playbook, 6-Card Non-Linear Reflections Grid & Modal)
- `#curtain` : Spoiler-protected Act 3 Behind-the-Curtain reveal (hidden from top navigation prior to activation)

## Architecture

- `index.html` : Semantic HTML5 shell with relative paths only and thin 2px Mistral 5-band brand bar
- `styles.css` : Warm cream and deep steel tokens (`--cream-50`, `--steel-950`, `--orange-500`), Korea University `#8c1d40` seasoning, 4px corner-dots, tight 2px to 8px radii, zero box-shadows, Zoom-friendly `--text-body` typography, Presenter Mode, `prefers-reduced-motion`, and responsive 375px to 1440px rules
- `data.js` : Complete bilingual session dataset (`window.FCC_DATA`)
- `deep-answers.js` : Standalone editable Chapter 5 reflections (`window.FCC_DEEP_ANSWERS`)
- `components.js` : Pure HTML/SVG renderers (`window.FCC_COMPONENTS`)
- `app.js` : Deterministic state reducer, hash router, resilient storage wrapper, keyboard controller, and DOM bindings (`window.FCC_APP`)
- `app.test.cjs` : Automated Node test suite

## Verification

```bash
node --check data.js && node --check deep-answers.js && node --check components.js && node --check app.js
node app.test.cjs
```
