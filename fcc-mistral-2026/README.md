# F.C.C. · Mistral AI | Interactive Playable Presentation

Standalone zero-dependency bilingual (`KR` / `EN`) playable presentation built for Youngjin Bak's Korea University Business School Friday Career Chat (F.C.C.) Mistral AI session, styled with Mistral Aura design tokens and restrained Korea University crimson seasoning.

## Run Locally or on GitHub Pages

No build step or external JS frameworks are required. Open `index.html` directly or serve via any static web server (GitHub Pages path: `/jin-vibe/fcc-mistral-2026/`).

```bash
python3 -m http.server 8080
```

## Editing Chapter 5 Personal Answers (`deep-answers.js`)

The 6 deep reflection cards in Act 2 Chapter 5 are stored in a standalone, human-editable file: `deep-answers.js`.

- Open `deep-answers.js` directly on GitHub to edit `answer.ko` and `answer.en` (use blank lines `\n\n` for multiple paragraphs).
- Each card starts with `"status": "personal_draft"`, which displays a subtle draft pill inside the expanded card. Change `"status"` to `"final"` to hide the pill cleanly.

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

- `#intro` : Editorial opening cover & 6-step speaker arc
- `#act1/1`, `#act1/2`, `#act1/3` : Three playable life forks (Live Room Vote Tally, alternate-timeline comparison, and Scenario 3 dark fourth-wall break)
- `#act2/1` .. `#act2/5` : 5-chapter interactive Field Guide Q&A (Role Map, Demo to Prod & PoC Go/No-Go Rubric, Open-Weights & Sovereignty Matrix, 6-Step Career Arc & Playbook, 6 Deep Reflections)
- `#curtain` : Spoiler-protected Act 3 Behind-the-Curtain reveal (hidden from top navigation prior to activation)

## Architecture

- `index.html` : Semantic HTML5 shell with relative paths only and thin 2px Mistral 5-band brand bar
- `styles.css` : Authentic Mistral Aura tokens (`--cream-50`, `--steel-950`, `--orange-500`), Korea University `#8c1d40` seasoning, 4px Aura corner-dots, tight 2px to 8px radii, zero box-shadows, Presenter Mode, `prefers-reduced-motion`, and responsive 375px to 1440px rules
- `data.js` : Complete bilingual session dataset (`window.FCC_DATA`)
- `deep-answers.js` : Standalone editable Chapter 5 reflections (`window.FCC_DEEP_ANSWERS`)
- `components.js` : Pure HTML/SVG renderers (`window.FCC_COMPONENTS`)
- `app.js` : Deterministic state reducer, hash router, keyboard controller, and DOM bindings (`window.FCC_APP`)
- `app.test.cjs` : Automated Node test suite

## Verification

```bash
node --check data.js && node --check deep-answers.js && node --check components.js && node --check app.js
node app.test.cjs
```
