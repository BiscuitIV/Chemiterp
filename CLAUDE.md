# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

CHEM 135 Exam 3 Trainer: a single self-contained HTML page (`chemiterp.html`) with no dependencies, package manager, tests or linter. Open it in a browser to run it. Fonts load from Google Fonts; everything else is inline.

## Build

`chemiterp.html` is concatenated from `src/head.html` (title + all CSS), `src/data.js` (question bank) and `src/app.js` (logic). Rebuild with:

```sh
{ echo '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'; \
  sed 's#</style>#</style></head><body>#' src/head.html; \
  echo '<div id="app" class="app"></div>'; echo '<script>'; cat src/data.js; echo; cat src/app.js; \
  echo '</script>'; echo '</body></html>'; } > chemiterp.html
```

Run it in Git Bash. It reproduces the built file exactly, so edit `src/` only and rebuild.

Syntax check: `node --check src/app.js` (also `src/data.js`).

## Architecture (`src/app.js`)

- **Single global state `S`** (view, mode `exam`|`practice`, examId, queue, idx, drafts, graded, menu, formula, plus `blind` (exam answers hidden until Submit), `done` (run finished, sheet shows graded questions for review) and `t0`/`t1` (exam clock)). Results and summaries are derived from `queue` + `graded` (`sessionRows`). Every change mutates `S` and then calls `render()`. `render()` replaces `#app`'s `innerHTML` with one of `homeView` / `sheetView` / `resultsView` / `practiceDoneView` / `cardsView`. Views are template-string functions. There is no framework and no diffing.
- **Events are delegated.** One click listener on the root dispatches on `data-act` (with `data-v` as its argument). Form fields use `data-in` and are handled in `onField`. To add an action, add a `data-act` value and a `case` in the switch.
- **Question refs.** A queue entry is `{e: examId, s: slot, n?: practiceRun}`. `keyOf(ref)` keys `S.drafts`/`S.graded`. The `n` suffix keeps each practice run's answers separate from the same question answered in an exam.
- **Slots tie everything together.** Every exam has the same 12 question types in the same order. `slot` 1–12 links a question to `SKILLS[slot]` (topic name + rules). Practice (`startPractice`, `refsFor`) pulls the same slot from the topic-practice sets in `DRILLS`, never from an exam, so practice never repeats an exam question. `examById` looks up both `EXAMS` and `DRILLS`.
- **Grading.** `gradeQ` → `gradePart` per part type (`num`, `choice`, `order`, `formation`, `exponents`, `pair`). `num` supports `tol` (relative), `atol`, `signed`, `unit`, `traps` (known wrong answers with targeted mistake messages), and `sf` / `dp` (accepted sig figs or decimal places, a number or an array). A right answer with the wrong precision gets a note, not a deduction. Each part returns a `score` from 0 to 1 (`order`, `exponents` and a reversed `pair` give partial scores); `gradeQ` turns the weighted share into half points, and a partly right answer never rounds to full marks or to zero.
- **Before-you-start page.** Every practice start (`practice-topic`, `practice-missed`, `practice-weak`) calls `showBrief(slots, label)`, which opens `briefView`: per topic, `SKILLS[slot].rules` as "Things to know" and that slot's `CARDS` as tap-to-reveal "Check yourself" items. The `begin` action then calls `startPractice`. The run in progress is not touched until then. Exams skip this page.
- **Reviewing past exams.** `finish()` calls `addTry` to save each finished exam's drafts, grades, score, time and finish time in `S.store.tries[examId]`, newest first, up to `MAX_TRIES`. The home page shows "Review" for one attempt and a "Review (n)" menu to pick one when there are more (`reviewControl`). `reviewExam(id, i)` loads attempt `i` back into `S` with `done: true` and opens `resultsView`, so its per-question Review buttons and "Practice the types you missed" work as they do right after an exam. If a run is in progress, the first click turns the button into a "Discard run in progress?" confirm (`S.confirmReview`). The older one-attempt `last` store is migrated in `loadStore`, and `recoverTries()` at boot rebuilds an attempt for finished exams with none saved from the session's `drafts`/`graded`. Recovered attempts have `at`/`t` null, so the date shows "Earlier attempt" and the time is hidden.
- **Flashcards** are hidden for now: `SHOW_CARDS = false` in `app.js` removes every home-page entry point, and a restored session on the cards view goes home. The code and `CARDS` stay. `startCards(which)` builds a deck of card ids (`all`, `todo`, a slot, or `missed` / `again` from the run just finished). `S.deck[0]` is the current card. `rateCard(true)` marks it known and drops it; `rateCard(false)` sends it to the back, so a missed card repeats until it is right. A `document` keydown listener handles Space/Enter (show answer) and 1/2 (missed/got it).
- **Persistence.** `localStorage` key `exam3trainer.v1` holds `{best, weak, blind, stats, cards, tries}` (`tries` is the saved attempts per exam, see above; `best` and `tries` are dropped when `BANK` changes; best exam scores, miss counts per slot, the "show answers at the end" preference, per-slot `{n, r}` graded/fully-right counts for the home topic badges, and the ids of known flashcards). Key `exam3trainer.session.v1` holds the run in progress: `snapshot()` copies the `KEEP` fields of `S`, and `saveSession()` runs after every `render()`, on every field input and on `pagehide`. `start()` restores it at boot (or the `window.claude?.hot` data on a live update) and shifts `t0` so time away does not count on the exam clock. `S.pause` holds the clock reading while an unfinished exam sits behind the home page's Resume notice. To persist a new `S` field, add it to `KEEP`. Wrap storage access in try/catch.

## Question bank (`src/data.js`)

`SKILLS` maps slot → `{name, rules}`. `CARDS` is the flashcard deck, `{id, slot, q, a, why}` (`why` is a plain-words reason with a worked example, shown under the answer): only facts the exam's formula sheet does not give. Card ids are saved in `localStorage`, so never reuse one. `EXAMS` has 7 exams × 12 questions with answers, mistake messages and worked steps. 3A–3E match the course's practice exams; 3F and 3G are harder versions of the same 12 types (reverse problems, unit conversions, amphoteric ions, half-lives, extra parts). `steps` explain the reason behind each move, not only the arithmetic: each step states what to do and the chemistry that justifies it, in plain words at lecture level. Keep new questions in that style. A step is written `action || reason`: the part before ` || ` is what to do (the calculation or the result) and the part after is why it works. `stepHTML` in `app.js` shows the reason under the action in a quieter color, and `boldNums` bolds every number outside a formula in steps and rules. The reason is optional. An `order` part always has exactly 3 items (the sheet draws three selects). `DRILLS` has 5 topic-practice sets (P1–P5) in the same shape, used only by practice mode; its slot 10 questions restate their reaction because practice shows them alone. Helper constructors (`num`, `pH`, `ch`, …) build parts. In question text, formulas go in braces. Digits after a letter become subscripts and `^` makes a charge: `{SO4^2-}` renders as SO₄²⁻ (handled by `rich`/`plain`/`chem` in `app.js`). Outside braces, `rich` raises `^2`, `^word` and `^(...)`: `10^(−pKb)` shows as a power of ten.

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
