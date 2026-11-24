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

- **Single global state `S`** (view, mode `exam`|`practice`, examId, queue, idx, drafts, graded, menu, formula, plus `step` (`'learn'`|`'practice'` when the run is that step of the study cycle, else null), `attemptAt` (finish time of the attempt on the results page), `blind` (answers hidden until Submit, always on for exams), `done` (run finished, sheet shows graded questions for review) and `t0`/`t1` (exam clock)). Results and summaries are derived from `queue` + `graded` (`sessionRows`). Every change mutates `S` and then calls `render()`. `render()` replaces `#app`'s `innerHTML` with one of `homeView` / `briefView` / `sheetView` / `resultsView` / `practiceDoneView`. Views are template-string functions. There is no framework and no diffing.
- **Events are delegated.** One click listener on the root dispatches on `data-act` (with `data-v` as its argument). Form fields use `data-in` and are handled in `onField`. To add an action, add a `data-act` value and a `case` in the switch.
- **Question refs.** A queue entry is `{e: examId, s: slot, n?: practiceRun, w?: 1}`. `keyOf(ref)` keys `S.drafts`/`S.graded`. The `n` suffix keeps each practice run's answers separate from the same question answered in an exam. `w` marks a worked example: an exam question shown read-only with the student's graded answer (its key ends in `:w`); `sessionRows` leaves these out of scores.
- **Slots tie everything together.** Every exam has the same 12 question types in the same order. `slot` 1–12 links a question to `SKILLS[slot]` (topic name + rules). Topic practice (`startPractice`, `refsFor`) pulls the same slot from the topic-practice sets in `DRILLS`. Only the study cycle's practice step re-asks an exam question. `examById` looks up both `EXAMS` and `DRILLS`.
- **Grading.** `gradeQ` → `gradePart` per part type (`num`, `choice`, `order`, `formation`, `exponents`). `num` supports `tol` (relative), `atol`, `signed`, `unit`, `traps` (known wrong answers with targeted mistake messages), and `sf` / `dp` (accepted sig figs or decimal places, a number or an array). A right answer with the wrong precision gets a note, not a deduction. Each part returns a `score` from 0 to 1 (`order` and `exponents` give partial scores); `gradeQ` turns the weighted share into half points, and a partly right answer never rounds to full marks or to zero.
- **Study cycle.** The home page leads with one next-step card (`nextStep` / `nextCard`): 1 Exam → 2 Learn → 3 Practice → next exam. Every exam stays startable (a soft nudge, no locks). `store.cycle = {e, at, slots, step}` names the exam attempt (by finish time; `cycleAttempt()` finds it in `tries`), the slots not fully right, and the step (`learn` | `practice` | `done`). `finish()` on an exam calls `cycleFromResults()`, which starts a new cycle at `learn` (or `done` if nothing was missed); "Learn your mistakes" on a reviewed past attempt (`learn-attempt`) points the cycle at that attempt. `startLearn()` queues, per missed slot, a worked example of the exam question, then that slot from `LEARN_SETS` (DRILLS P1–P2), checked as you go. `startCyclePractice()` queues the exact missed exam questions blank, then fresh ones from `PRACTICE_SETS` (P3–P5), interleaved, capped at 20. Both go through `runPractice(refs, label, step)`; finishing a run whose `S.step` matches `cycle.step` moves the cycle on. `nextExam()` is the first untaken exam, else the lowest best score.
- **Before-you-start page.** Topic practice (`practice-topic`, `practice-weak`) calls `showBrief(slots, label)`, which opens `briefView`: per topic, `SKILLS[slot].rules` as "Things to know". The `begin` action then calls `startPractice`. The run in progress is not touched until then. Exams and the study cycle skip this page.
- **Reviewing past exams.** `finish()` calls `addTry` to save each finished exam's drafts, grades, score, time and finish time in `S.store.tries[examId]`, newest first, up to `MAX_TRIES`. The home page shows "Review" for one attempt and a "Review (n)" menu to pick one when there are more (`reviewControl`). `reviewExam(id, i)` loads attempt `i` back into `S` with `done: true` and opens `resultsView`, so its per-question Review buttons and "Learn your mistakes" work as they do right after an exam. If a run is in progress, the first click turns the button into a "Discard run in progress?" confirm (`S.confirmReview`). The older one-attempt `last` store is migrated in `loadStore`, and `recoverTries()` at boot rebuilds an attempt for finished exams with none saved from the session's `drafts`/`graded`. Recovered attempts have `at`/`t` null, so the date shows "Earlier attempt" and the time is hidden.
- **Persistence.** `localStorage` key `exam3trainer.v1` holds `{best, weak, stats, tries, cycle}` (`tries` is the saved attempts per exam and `cycle` the study cycle, see above; everything is dropped when `BANK` changes; best exam scores, miss counts per slot, and per-slot `{n, r}` graded/fully-right counts for the home topic badges). Older stores' `blind` and `cards` keys are ignored and dropped on the next save. Key `exam3trainer.session.v1` holds the run in progress: `snapshot()` copies the `KEEP` fields of `S`, and `saveSession()` runs after every `render()`, on every field input and on `pagehide`. `start()` restores it at boot (or the `window.claude?.hot` data on a live update) and shifts `t0` so time away does not count on the exam clock. `S.pause` holds the clock reading while an unfinished exam sits behind the home page's Resume notice. To persist a new `S` field, add it to `KEEP`. Wrap storage access in try/catch.

## Exam scope

The exam covers **Ch 9 Thermochemistry, Ch 10 Gases, Ch 11 Intermolecular forces and Ch 14 Kinetics**: lectures 15–19 and the Week 9–11 slides. This section is the record of scope. The course folder it was built from (`Chem Exam`) was deleted after the rescope, so check every new question against this section before adding it.

### Source files the scope came from (folder since deleted)

| File | Covers | Use it for |
|---|---|---|
| `Lecture-2026-135-15-thermochemistry.pdf` | Ch 9 | Scope and wording |
| `Lecture-2026-135-16-Gas Laws - Calculations.pdf` | Ch 10 | Scope and wording |
| `Lecture-2026-135-17-intermolecular interactions.pdf` | Ch 11 | Scope and wording |
| `Lecture-2026-135-18-Reaction Kinetics-1.pdf`, `…-19-Reaction Kinetics-2.pdf` | Ch 14 | Scope and wording |
| `Week09_Ch 9-10.pptx`, `Week10_Ch11.pptx`, `Week11_Ch14.pptx` | Worked "For Practice" problems | Question style and difficulty |
| `Old Midterm 3a.pdf`, `Old Midterm 3b.pdf` | An earlier year's Exam 3 (also equilibrium and acid–base) | Question format and point values only, not topics |
| `Chem practice questions.pdf` | Textbook end-of-chapter pages for Ch 9, 10, 11, 13, 14 | Extra problem ideas, but only on the in-scope topics below |

No question copies a question or worked example from these files. Reactions may repeat (they are standard chemistry), but the data and the task must differ. Keep it that way if the folder is ever restored.

### In scope

- **Ch 9 Thermochemistry (L15, Week 9):** energy and work, system and surroundings, ΔE = q + w and its sign convention, w = −PΔV, state functions, enthalpy, calorimetry (q = m·Cs·ΔT, coffee-cup and bomb), thermochemical equations and stoichiometry, Hess's law, standard states, formation reactions, ΔH°rxn from ΔH°f.
- **Ch 10 Gases (L16, Week 9):** Boyle, Charles, Avogadro, ideal gas law, gas stoichiometry, gas density and molar mass, Dalton's law and mole fractions, gases collected over water, real gases and van der Waals (concepts and one-step calculations).
- **Ch 11 Intermolecular forces (L17, Week 10):** dipole moment and polarity, dispersion, dipole–dipole, hydrogen bonding, ion–dipole, ΔHvap, vapor pressure, Clausius–Clapeyron (plot and two-point forms), boiling point, surface tension, viscosity, capillary action. Rankings by these properties.
- **Ch 14 Kinetics (L18–19, Week 11):** average and instantaneous rates, relative rates from coefficients, rate laws and orders, the initial-rates method, integrated rate laws (0, 1st, 2nd order), half-life, order and k from linear plots, temperature and the Arrhenius equation (two-point and ln k vs 1/T), collision theory, elementary steps and molecularity, mechanisms and the rate-determining step, energy profiles, catalysis.

### Out of scope (removed November 2026)

These topics are only in the old midterms. They are not in lectures 15–19 or the slides, so they were removed from every exam and practice set:

| Old slot | Topic | Chapter |
|---|---|---|
| 8 | Q and Le Châtelier | Ch 15 Equilibrium |
| 9 | Net ionic equations and conjugate acid–base pairs | Ch 16 Acids and bases |
| 10 | Reactant- or product-favored from Ka values | Ch 16 |
| 11 a–b | pKa and pKb rankings (the IMF parts were kept as the new slot 8) | Ch 16 |
| 12 | pH of strong and weak acids and bases | Ch 16 |

Also leave out these, because they appear only in the textbook pages of `Chem practice questions.pdf` and no lecture covers them:

- Ch 13 Solutions
- bond-energy ΔH
- lattice energy and Born–Haber cycles
- kinetic molecular theory, effusion and diffusion
- phase diagrams

If a later lecture adds one of these topics, restore it on purpose: add a `SKILLS` slot and questions in every set, then update this section.

## Question bank (`src/data.js`)

**Slot layout** (each set, 100 pts, chapter order):

1. Formation reactions (8)
2. Enthalpy for a given amount (8)
3. ΔH°rxn from formation enthalpies (8)
4. Heat, work and Hess's law (10)
5. Mass of a gas mixture (8)
6. Gas density, molar mass and gases over water (8)
7. Intermolecular forces and vapor pressure (8)
8. Intermolecular-force rankings (8)
9. Order and k from a plot (8)
10. Rate laws and rate changes (8)
11. Rates, half-life and Arrhenius (10)
12. Reading energy diagrams (8)

`app.js` refers to slot numbers in only two places: the sign messages in `gradePart` (slots 3, 4 and 9). If slot numbers change again, bump `BANK`, because saved `weak` and `stats` are keyed by slot.

`SKILLS` maps slot → `{name, rules}`. `EXAMS` has 10 exams × 12 questions with answers, mistake messages and worked steps. 3A–3E are at exam level; 3F, 3G and 3H are harder versions of the same 12 types (reverse problems, unit conversions such as mmHg, torr, kPa, mL and °C, extra parts). 3I is the hardest: multi-step problems that combine ideas (a hydrate formation reaction, a limiting reactant with ΔH, ΔH°f from heat per gram, bomb-calorimeter calibration, two flasks mixing, an initial-rates table with non-doubling factors, a catalyst changing the rate-determining step). 3J is at the same level: reverse problems and plot reading (a mixture composition from its mass, a molecular formula from gas density, ΔE from ΔH and Δn(gas), a limiting reactant in a coffee cup, Clausius–Clapeyron read from a ln P vs 1000/T plot, a second-order 75 % time, a missing concentration from an initial-rates table, Arrhenius at a third temperature, an intermediate above the reactants plus the reverse barrier and a k ratio). Slot 12 of 3I and 3J is written out instead of using `energyQ`, because it adds numeric parts and gives the energies in the prompt. Initial-rates tables go in the prompt as a `table-wrap` / `datatable` HTML table, since `data` always renders as a ΔH°f table. `steps` explain the reason behind each move, not only the arithmetic: each step states what to do and the chemistry that justifies it, in plain words at lecture level. Keep new questions in that style. A step is written `action || reason`: the part before ` || ` is what to do (the calculation or the result) and the part after is why it works. `stepHTML` in `app.js` shows the reason under the action in a quieter color, and `boldNums` bolds every number outside a formula in steps and rules. The reason is optional. An `order` part always has exactly 3 items (the sheet draws three selects). `DRILLS` has 5 topic-practice sets (P1–P5) in the same shape, used only by practice mode; every drill question restates all its data because practice shows it alone. Helper constructors (`num`, `ch`, `ord`) and `energyQ` build parts and questions. In question text, formulas go in braces. Digits after a letter become subscripts and `^` makes a charge: `{SO4^2-}` renders as SO₄²⁻ (handled by `rich`/`plain`/`chem` in `app.js`). Outside braces, `rich` raises `^2`, `^word` and `^(...)`: `e^(−Ea/RT)` shows as a power.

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
