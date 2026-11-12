# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

CHEM 135 Exam 3 Trainer: a single self-contained HTML page (`chemiterp.html`) with no dependencies, package manager, tests or linter. Open it in a browser to run it. Fonts load from Google Fonts; everything else is inline.

## Build

`chemiterp.html` is concatenated from `src/head.html` (title + all CSS), `src/data.js` (question bank) and `src/app.js` (logic). Rebuild with:

```sh
{ echo '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'; \
  sed 's#</style>#</style></head><body>#' src/head.html; \
  echo '<div id="app" class="app"></div><script>'; cat src/data.js; echo; cat src/app.js; \
  echo '</script></body></html>'; } > chemiterp.html
```

The built file has drifted slightly from this script: its viewport meta has `,viewport-fit=cover` and the `<script>`/`</script>` tags sit on their own lines. Running the build loses those changes. So either restore them after building, or make the same edit in both `src/` and `chemiterp.html`. Keep the two in sync either way.

Syntax check: `node --check src/app.js` (also `src/data.js`).

## Architecture (`src/app.js`)

- **Single global state `S`** (view, mode `exam`|`practice`, examId, queue, idx, drafts, graded, menu, formula, plus `blind` (exam answers hidden until Submit), `done` (run finished, sheet shows graded questions for review) and `t0`/`t1` (exam clock)). Results and summaries are derived from `queue` + `graded` (`sessionRows`). Every change mutates `S` and then calls `render()`. `render()` replaces `#app`'s `innerHTML` with one of `homeView` / `sheetView` / `resultsView` / `practiceDoneView`. Views are template-string functions. There is no framework and no diffing.
- **Events are delegated.** One click listener on the root dispatches on `data-act` (with `data-v` as its argument). Form fields use `data-in` and are handled in `onField`. To add an action, add a `data-act` value and a `case` in the switch.
- **Question refs.** A queue entry is `{e: examId, s: slot, n?: practiceRun}`. `keyOf(ref)` keys `S.drafts`/`S.graded`. The `n` suffix keeps each practice run's answers separate from the same question answered in an exam.
- **Slots tie everything together.** Every exam has the same 12 question types in the same order. `slot` 1–12 links a question to `SKILLS[slot]` (topic name + rules). Practice (`startPractice`, `refsFor`) pulls the same slot from the topic-practice sets in `DRILLS`, never from an exam, so practice never repeats an exam question. `examById` looks up both `EXAMS` and `DRILLS`.
- **Grading.** `gradeQ` → `gradePart` per part type (`num`, `choice`, `order`, `formation`, `exponents`, `pair`). `num` supports `tol` (relative), `atol`, `signed`, `unit`, `traps` (known wrong answers with targeted mistake messages), and `sf` / `dp` (accepted sig figs or decimal places, a number or an array). A right answer with the wrong precision gets a note, not a deduction. Each part returns a `score` from 0 to 1 (`order`, `exponents` and a reversed `pair` give partial scores); `gradeQ` turns the weighted share into half points, and a partly right answer never rounds to full marks or to zero.
- **Persistence.** `localStorage` key `exam3trainer.v1` holds `{best, weak, blind}` only (best exam scores, miss counts per slot, and the "show answers at the end" preference). Wrap access in try/catch. In-progress session state survives live reloads via the `window.claude?.hot` snapshot/ready hooks at the bottom of `app.js`.

## Question bank (`src/data.js`)

`SKILLS` maps slot → `{name, rules}`. `EXAMS` has 5 exams × 12 questions with answers, mistake messages and worked steps. `DRILLS` has 3 topic-practice sets (P1–P3) in the same shape, used only by practice mode; its slot 10 questions restate their reaction because practice shows them alone. Helper constructors (`num`, `pH`, `ch`, …) build parts. In question text, formulas go in braces. Digits after a letter become subscripts and `^` makes a charge: `{SO4^2-}` renders as SO₄²⁻ (handled by `rich`/`plain`/`chem` in `app.js`).

## Design system (`src/head.html`)

The styling copies the "Studio" theme of the portfolio site at `C:\Users\pavlo\Downloads\Portfolio Website` (see its `CLAUDE.md`, "Styling conventions"). Don't edit that site's files. The look is light gray paper, near-black ink, gray `--edge` hairlines, one cobalt accent (`--pen`), and Inter Tight for everything. Buttons use the label voice: 12px uppercase 600 with 0.06em tracking and 3px chip corners. The primary button is an ink fill that turns accent on hover. Red `--mark` and green `--ok` exist only for grading, and the hand-drawn pencil SVG strokes (`ICON`) still mark feedback. All tokens live in `:root`: color, type, spacing `--s1..--s8`, radii `--r1..--r3` at 2/3/4px, shadows and motion. `--font-display`, `--font-body` and `--font-mono` all point to Inter Tight. The names now just mark the voice, and `app.js` uses them inline. The page is light-only, like the portfolio.

Build UI from the existing primitives only:

- `.btn` with `--primary`, `--secondary`, `--ghost`, `--danger` and the `--sm` size modifier
- `.card`
- `.menu` / `.menu__panel` / `.menu__item` / `.menu__divider`
- `.badge`
- `.notice`
- `.input` / `.select`

Use tokens, not hard-coded values. Don't add new radii above 6px, gradients, glows or colored side-border accents.
