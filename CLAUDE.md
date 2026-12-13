# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

CHEM 135 Final Exam trainer: one self-contained HTML page (`chemiterp.html`) with no dependencies, package manager, tests or linter. Open it in a browser to run it. The site shows only the Final. The older Exam 3 trainer is hidden: its bank (`src/data.js`) and docs below are kept, but `build.sh` no longer builds it (uncomment its last line to get `exam3.html`). Fonts load from Google Fonts; everything else is inline.

## Build

The page is concatenated from `src/head.html` (title + all CSS), the bank files and `src/app.js` (logic): `src/final-data.js` + `src/final-gen.js` → `chemiterp.html`, with the `<title>` swapped to "Chemiterp · Final". Rebuild with:

```sh
sh build.sh
```

Run it in Git Bash. It reproduces the built file exactly, so edit `src/` only and rebuild.

Syntax check: `node --check src/app.js` (also `src/data.js`, `src/final-data.js` and `src/final-gen.js`).

Bank check: `node tools/check-bank.js [seeds] [slot]` (default 300 seeds, every slot). `tools/` is in `.vercelignore`.

**Bank config.** Each bank file defines `BOOK`, which `app.js` reads instead of hard-coding one exam: `mark` (brand line), `store` / `session` (localStorage keys), `formula` (the formula sheet's `<dt>/<dd>` HTML), `ptable` (Final only: draws `PTABLE`, `[symbol, molar mass]` by atomic number, as a periodic table in the formula drawer), `signMsg` / `posMsg` (per-slot messages for a right size with the wrong sign, or a negative value that cannot be) and `other` (an optional `{href, label}` link in the top bar; neither bank sets it now). Question counts, paper totals and topic counts are computed from the bank (`examTotal`), and score badges use the percentage.

## Architecture (`src/app.js`)

- **Single global state `S`** (view, mode `exam`|`practice`, examId, queue, idx, drafts, graded, menu, formula, plus `step` (`'learn'`|`'practice'` when the run is that step of the study cycle, else null), `attemptAt` (finish time of the attempt on the results page), `blind` (answers hidden until Submit; exams take it from `store.grading`, practice and Learn never set it), `done` (run finished, sheet shows graded questions for review) and `t0`/`t1` (exam clock)). Results and summaries are derived from `queue` + `graded` (`sessionRows`). Every change mutates `S` and then calls `render()`. `render()` replaces `#app`'s `innerHTML` with one of `homeView` / `briefView` / `sheetView` / `resultsView` / `practiceDoneView`. Views are template-string functions. There is no framework and no diffing.
- **Events are delegated.** One click listener on the root dispatches on `data-act` (with `data-v` as its argument). Form fields use `data-in` and are handled in `onField`. To add an action, add a `data-act` value and a `case` in the switch.
- **Question refs.** A queue entry is `{e: examId, s: slot, n?: practiceRun, w?: 1}`. `keyOf(ref)` keys `S.drafts`/`S.graded`. The `n` suffix keeps each practice run's answers separate from the same question answered in an exam. A generated question is `{e: 'G', s, g: seed, n?, retry?, of?}`: `getQ` builds it with `GEN[s](rngFrom(g))` and caches it, `keyOf` adds `:g<seed>`, and `examById('G')` returns `GEN_SET` (code "New") for labels. The seed is saved with the queue, so a reload or a review shows the same question. `GENS` is `{}` when the bank has no `GEN` (Exam 3), and everything falls back to the fixed sets. `w` marks a worked example: an exam question shown read-only with the student's graded answer (its key ends in `:w`); `sessionRows` leaves these out of scores.
- **Slots tie everything together.** Every exam in a bank has the same question types in the same order (12 for Exam 3, 20 for the Final). `slot` links a question to `SKILLS[slot]` (topic name + rules). Topic practice (`startPractice`) takes 6 questions for one type, or about 20 shared out for several (at least 2 each), interleaved. Every run picks with `pickRefs(slot, k, sets)`: drill questions missed before (oldest first, from `store.seen`), then unseen drill questions, then generated ones, and drill questions already answered right only as a last resort. Only the study cycle's practice step re-asks an exam question. `examById` looks up both `EXAMS` and `DRILLS`.
- **Grading.** `gradeQ` → `gradePart` per part type (`num`, `choice`, `order`, `formation`, `exponents`, and for the Final `grid`, `formula`, `species`, `equation`; see "Typed answers" below). `num` supports `tol` (relative), `atol`, `signed`, `unit`, `traps` (known wrong answers with targeted mistake messages), and `sf` / `dp` (accepted sig figs or decimal places, a number or an array). A right answer with the wrong precision gets a note, not a deduction. Each part returns a `score` from 0 to 1 (`order` and `exponents` give partial scores); `gradeQ` turns the weighted share into half points, and a partly right answer never rounds to full marks or to zero.
- **Study cycle.** The home page leads with one next-step card (`nextStep` / `nextCard`): 1 Exam → 2 Learn → 3 Practice → next exam. Every exam stays startable (a soft nudge, no locks). `store.cycle = {e, at, slots, step}` names the exam attempt (by finish time; `cycleAttempt()` finds it in `tries`), the slots not fully right, ordered by `byScore` (the lowest score on that attempt first, ties by `byLoss`: the largest share of points lost on that type so far), and the step (`learn` | `practice` | `done`). `finish()` on an exam calls `cycleFromResults()`, which starts a new cycle at `learn` (or `done` if nothing was missed); "Learn your mistakes" on a reviewed past attempt (`learn-attempt`) points the cycle at that attempt. `startLearn()` queues, per missed slot, a worked example of the exam question, then 2 of that slot from `LEARN_SETS` (DRILLS P1–P2) through `pickRefs`, checked as you go. `startLearn()` and `startCyclePractice()` both re-sort `cycle.slots` with `byScore` against the cycle's attempt (cycles saved before were in `byLoss` order). `startCyclePractice()` then queues the exact missed exam questions blank in that order, then 3 fresh ones per slot from `PRACTICE_SETS` (P3–P5) or the generators (`pickRefs`), interleaved with the worst type first in each round, capped at 20. Both go through `runPractice(refs, label, step)`; finishing a run whose `S.step` matches `cycle.step` moves the cycle on. `nextExam()` is the first untaken exam, else the lowest best score.
- **Before-you-start page.** Topic practice (`practice-topic`, `practice-weak`) calls `showBrief(slots, label)`, which opens `briefView`: per topic, `SKILLS[slot].rules` as "Things to know". The `begin` action then calls `startPractice`. The run in progress is not touched until then. Exams and the study cycle skip this page.
- **Reviewing past exams.** `finish()` calls `addTry` to save each finished exam's drafts, grades, score, time and finish time in `S.store.tries[examId]`, newest first, up to `MAX_TRIES`. The home page shows "Review" for one attempt and a "Review (n)" menu to pick one when there are more (`reviewControl`). `reviewExam(id, i)` loads attempt `i` back into `S` with `done: true` and opens `resultsView`, so its per-question Review buttons and "Learn your mistakes" work as they do right after an exam. If a run is in progress, the first click turns the button into a "Discard run in progress?" confirm (`S.confirmReview`). The older one-attempt `last` store is migrated in `loadStore`, and `recoverTries()` at boot rebuilds an attempt for finished exams with none saved from the session's `drafts`/`graded`. Recovered attempts have `at`/`t` null, so the date shows "Earlier attempt" and the time is hidden.
- **Persistence.** `localStorage` key `BOOK.store` (`exam3trainer.v1` or `finaltrainer.v1`) holds `{best, recent, seen, tries, cycle, grading}` (`tries` is the saved attempts per exam and `cycle` the study cycle, see above; `grading` is a setting, so `loadStore` keeps it across `BANK` changes and the `reset` action keeps it; everything else is dropped when `BANK` changes; best exam scores; `recent[slot]`, the last `RECENT_N` (6) scores of that type as a share of its points, from exams and practice, where an answer given after a hint counts half; and `seen['P3:7'] = {at, ok}`, the last result on each drill question, used by `pickRefs`). `mastery(slot)` is the mean of `recent[slot]` (null if none) and `lostShare(slot)` is 1 − mastery: `byLoss` sorts by it, `needWork()` (the home "Need more work" list and Drill all) is every type below 80 %, worst first, and the badges show "NN% · last k". `grade(r)` updates `recent` and `seen`. Older stores' `blind`, `cards`, `weak` and `stats` keys are ignored and dropped on the next save; when `recent` is missing, `loadStore` rebuilds it from the saved attempts in `tries`, oldest first (`recentFromTries`). **Renamed exams.** `BANK` is 4. A store or session saved at `PREV_BANK` (3) is kept, with every exam id in `BOOK.renamed` (old → new) moved to its new name: `best` and `tries` keys, attempt and session `drafts`/`graded` keys, `cycle.e`, `examId` and `queue[].e` (`renameStore`, `renameSession`). The Final uses this for FB→FC … FF→FG; the Exam 3 bank has no `renamed`, so its data carries over unchanged. Key `BOOK.session` holds the run in progress: `snapshot()` copies the `KEEP` fields of `S`, and `saveSession()` runs after every `render()`, on every field input and on `pagehide`. `start()` restores it at boot (or the `window.claude?.hot` data on a live update) and shifts `t0` so time away does not count on the exam clock. `S.pause` holds the clock reading while an unfinished exam sits behind the home page's Resume notice. To persist a new `S` field, add it to `KEEP`. Wrap storage access in try/catch.
- **Retry and hints (practice only).** `check()` in a practice run (not a worked example) that is not fully right calls `addRetry`: it appends a fresh generated question of that slot (`retry: 1`, `of` = the missed key) to `S.queue`, at most `MAX_RETRIES` (2) per slot per run, and the feedback says so. `restart()` drops retry refs. Before Check, a "Show a hint" ghost button (`data-act="hint"`) raises `S.hints[key]` (in `KEEP`); `hintsFor(q)` is `q.hints` if given, else the reason half of each step, in order, without repeats. The hints show in a `.notice` above the actions; `grade` records the count as `res.h`, and the feedback shows it.
- **Grading switch.** `gradingSwitch()` fills the top bar's middle column with a small radiogroup ("Grade exams: At the end / After each question", `.choice--sm`, `data-act="grading"`). It shows on home, results and an exam sheet in progress (`examInProgress()`), never in practice, Learn, the brief page or a finished review. The action saves `store.grading` ('end' default, or 'each'); mid-exam it also sets `S.blind`, so questions already checked keep their feedback, "end" lets Submit grade the rest, and "each" gives unchecked questions a Check button. `startExam` sets `S.blind = store.grading !== 'each'`. The top-bar Restart asks twice ("Click again to restart", `S.confirmRestart`, cleared by `go()` and by any other action) when an unfinished sheet has an answered or graded question.
- **Typing help.** Every `num`, `formula`, `species`, `equation` and `formation` input has a live "Reads as" line under it (`readsAs(p, d)`, `previewLine`; element id `<input id>-pv`). It shows what the grader will read, rendered with sub- and superscripts, or a plain hint (`hint`, `CAPS_HINT`, `LOOSE_HINT`) when it cannot parse the text. It never says right or wrong and hides once the part is graded. `onField` rewrites only that element's `innerHTML`, so focus and the caret stay. The first part of each type in a question also gets `typingHelp(p)`: one short line plus a "How to type it" fold with a You type / Reads as / Note table.
- **Feedback layout.** `feedbackView` heads with "Correct" / "Partly right" / "Incorrect". Each part row (`.rp__body`) shows its label, "Your answer:", "Correct answer:" and "What went wrong:" lines. Below are a "Step-by-step solution" fold and a "Key ideas for this question type" fold (open unless fully right). `stepHTML` prefixes the reason with a "Why:" tag. Results and practice-summary tables use "See solution" buttons, `ptsBadge` (ok / pen / bad) and the `LEGEND` line for the marks.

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

`app.js` never refers to slot numbers; the per-slot sign messages live in `BOOK.signMsg` / `BOOK.posMsg` (slots 3, 4 and 9 here). If slot numbers change again, bump `BANK`, because saved `weak` and `stats` are keyed by slot.

`SKILLS` maps slot → `{name, rules}`. `EXAMS` has 10 exams × 12 questions with answers, mistake messages and worked steps. 3A–3E are at exam level; 3F, 3G and 3H are harder versions of the same 12 types (reverse problems, unit conversions such as mmHg, torr, kPa, mL and °C, extra parts). 3I is the hardest: multi-step problems that combine ideas (a hydrate formation reaction, a limiting reactant with ΔH, ΔH°f from heat per gram, bomb-calorimeter calibration, two flasks mixing, an initial-rates table with non-doubling factors, a catalyst changing the rate-determining step). 3J is at the same level: reverse problems and plot reading (a mixture composition from its mass, a molecular formula from gas density, ΔE from ΔH and Δn(gas), a limiting reactant in a coffee cup, Clausius–Clapeyron read from a ln P vs 1000/T plot, a second-order 75 % time, a missing concentration from an initial-rates table, Arrhenius at a third temperature, an intermediate above the reactants plus the reverse barrier and a k ratio). Slot 12 of 3I and 3J is written out instead of using `energyQ`, because it adds numeric parts and gives the energies in the prompt. Initial-rates tables go in the prompt as a `table-wrap` / `datatable` HTML table, since `data` always renders as a ΔH°f table. `steps` explain the reason behind each move, not only the arithmetic: each step states what to do and the chemistry that justifies it, in plain words at lecture level. Keep new questions in that style. A step is written `action || reason`: the part before ` || ` is what to do (the calculation or the result) and the part after is why it works. `stepHTML` in `app.js` shows the reason under the action in a quieter color, and `boldNums` bolds every number outside a formula in steps and rules. The reason is optional. An `order` part always has exactly 3 items (the sheet draws three selects). `DRILLS` has 5 topic-practice sets (P1–P5) in the same shape, used only by practice mode; every drill question restates all its data because practice shows it alone. Helper constructors (`num`, `ch`, `ord`) and `energyQ` build parts and questions. In question text, formulas go in braces. Digits after a letter become subscripts and `^` makes a charge: `{SO4^2-}` renders as SO₄²⁻ (handled by `rich`/`plain`/`chem` in `app.js`). Outside braces, `rich` raises `^2`, `^word` and `^(...)`: `e^(−Ea/RT)` shows as a power.

## Final Exam trainer (`src/final-data.js` → `chemiterp.html`)

**Scope.** The cumulative final, modeled on the two old finals (`Old Final Exam A.pdf`, `Old Final Exam B.pdf`, kept in the repo root, git-ignored and excluded from deploys by `.vercelignore`): 20 question types, 200 pts.

**No old-final content on the site (copyright).** Only the question *types* come from the old finals. Do not reuse their wording (for example "most stable form", "monoatomic ions derived from", "list all products … second reactant is present in excess"), their substances or species lists for a task (e.g. ions from tin/iron, TiCl4, WF6, the Q8 element lists, the Q9 ranking sets), their data sets (masses, concentrations, Ka sets, half-lives, ΔH°f pairs) or their reactions (radical recombination 2X• → X₂, propene + HBr, Cr(III) → chromate, NaHCO₃ acid–base pairs, formic/lactic acid pH). The shipped code must not mention the old finals. The PDFs must never be committed or deployed. Before shipping, scan the built page for overlap with the papers. The data stays within the old finals' formula sheet (no Nernst, Faraday or Ksp). Reduction-potential tables go in the prompt through `etable(rows)`; ΔH°f tables use `data`. Molar masses come from `PTABLE` (the exam's periodic table; Ar corrected to 39.95).

**Slot layout** (each set, 200 pts, the old finals' order):

1. Classifying substances (8, `grid`)
2. Molar mass, moles and electrons (10)
3. Naming compounds (12: 2 `formula`, 2 `choice`)
4. Ions in compounds (8, `species`)
5. Empirical (or molecular) formula (10, `formula`)
6. Limiting reactant and yield (10)
7. Light: wavelength, frequency, energy (10)
8. Valence electrons and oxidation states (10)
9. Periodic and bond trends (10, 5 × `order`)
10. Lewis structures (6: bond pattern, lone pairs, formal charge)
11. Products of aqueous reactions (8, `species` with states)
12. Net ionic equations (10, `equation`)
13. ΔH°rxn and gas amounts (12)
14. Rate constants and radioactive decay (12)
15. Acid–base reactions and Ka (10)
16. pH of weak acids and strong bases (12)
17. Balancing redox in base (12, 3 × `equation`)
18. Cell potentials and spontaneity (10)
19. Electrolysis (10)
20. Organic names and reaction types (10)

**Papers.** FA → FG get harder, and `EXAMS` lists them easiest first: FA is old-final level; FB is FA's core moves plus one small twist per question (a solid reactant with a 2:1 ratio, °C to K, a polyatomic ion, a filled d shell that does not count, the O < N ionization exception, nitrate that cannot be oxidized); FC adds variation; FD adds unit conversions and reverse steps; FE adds knowledge (hydrates, peroxides, complexes, mercury(I), cations that can be oxidized); FF is multi-step (excess left over, molecular formulas, gases over water, half-life from two counts, amphiprotic Ka); FG is reverse problems and exceptions (Cr/Cu configurations, inert pairs, second ionization energies, bond orders, disproportionation). FB was added in December 2026: the old FB–FF became FC–FG (see "Renamed exams" above). FH and FI, listed after FG, are two mock finals at real-exam level, not harder: each question uses one of the exam-style variations the generators make (see "Exam-style variation" below), and the two papers cover different variations of each slot. `DRILLS` P1–P5 are at FA–FD level; P1–P2 feed the study cycle's Learn step and P3–P5 its Practice step.

**Conventions.** Valence electrons: main group = ns + np (filled d and f shells not counted, so Pb = 4); transition metals = ns + (n−1)d, with ions losing ns first. Group 12 counts the same way (Cd, Hg = 12) and lanthanides count ns + 4f (Sm = 8, Yb = 16). These two are in the slot 8 generator and in FH (Eu) and FI (Cd); the other fixed papers avoid them. Effective nuclear charge rankings follow Slater's rules (rises across a period and slowly down a group). In `grid` answers an element gets a bonding box and a metal/nonmetal/metalloid box; a compound gets one box. Noble gases and Se, As, Sb, Te are avoided there.

**Typed answers.** Charges go after `^` (`Fe^3+`, `SO4^2-`) or as superscripts, states at the end (`(aq)`), electrons as `e^-`. `speciesReadings` also reads `Cl-`, `NH4+`, `Fe+3`, and gives a loose reading of `Fe3+` / `SO42-` (last digit as charge), which is accepted with a note.
- `formula` compares element counts (`elementCounts`, with parentheses and `·`/`*` hydrates), so any order or grouping is accepted. `empirical: true` explains a whole-number multiple.
- `species` is an unordered list (commas or `+`) matched by `matchTerms`; `N/A` and `N/R` are tokens; `states: true` requires states. Score = (matched − extra) ÷ expected.
- `equation` (`lhs -> rhs`) checks species per side, coefficients and states (`states: false` to skip). A balanced multiple gets half credit; spectators, wrong-side electrons and missing states get targeted messages.
- `traps` on these types list a species or formula (`v`) with a message. `gradeSpecies` checks every typed term against the traps (so `PbCl2(aq)` for `PbCl2(s)` fires its message), and a trap message replaces the generic states message.

**Writing style (Final bank).** Steps, trap messages, rules and help are written for a student who is stuck. Keep new text in this style:
- One move per step. Split a packed step into several (in `steps`, consecutive strings).
- Keep `action || reason`. The action says what to do, with the numbers in order. The reason is one or two short plain sentences on why it works. Never put ` || ` inside the text itself.
- Sentences of about 20 words or fewer, everyday words. Define a term where it first appears ("the anode, where oxidation happens"). Write "Bi goes from +3 to 0: it gains 3 electrons", not "+3 → 0 (3 e⁻)".
- Redox in base: one step for each half-reaction, then "multiply so electrons match", "cancel", and "result" steps with a charge check.
- Keep the brace notation and every number exactly as computed.

The bank checker, `tools/check-bank.js` (it runs the bank, `final-gen.js` and `app.js` in `vm` with DOM stubs), must pass before shipping. It covers every fixed question and every generator over 300 seeds (determinism, points per slot, no `NaN`/`undefined` in text, at most one ` || ` per step, typed `show` values passing, choice and order shapes). It checks that every question's own answer gets full marks, every `equation` balances in atoms and charge, every `empirical` formula is in lowest terms, and every numeric trap returns its own message.

### Generated questions (`src/final-gen.js`)

`GEN = {slot: rng => question}` covers all 20 slots. `rngFrom(seed)` (mulberry32) gives `R.int/pick/sample/shuffle/real/chance`, so a seed always rebuilds the same question. Calculation slots (2, 5, 6, 7, 13, 14, 15, 16, 18, 19) pick random data and compute the answer, traps and steps from the rounded numbers shown, with the same tolerances as the fixed bank (`keepTraps` drops traps too close to the answer). Slots 11, 12 and 19 use a small ion engine (solubility rules, swap and balance, net ionic). Knowledge slots (1, 3, 4, 8, 9, 10, 17, 20) sample from hand-written pools: substances, names, ions, valence and oxidation-state items, trend sets (lowest first, shuffled on display), Lewis structures, redox-in-base reactions and organic names and mechanisms. `choose(R, label, opts)` shuffles a choice whose right answer is `opts[0]`. Every pool item follows the copyright rule and the writing style above. To add one, add it to its pool and run the checker.

**Exam-style variation.** Each generator follows the way the old finals vary that question type, not just its numbers: fixed part roles in the papers' order (slots 3, 4, 8, 9, 11, 12), both directions of a conversion (slot 7: frequency or wavelength from kJ/mol), compounds that change oxidation state (slot 2), minerals (slot 5), syntheses from two solutions with a reactant in excess (slot 6), a second reaction with a given ΔH°rxn and P in atm, mmHg or kPa (slot 13), radical recombination and rock dating (slot 14), amphiprotic ions with the Ka of every step listed (slot 15, `PAIRS15`), unfamiliar strong bases stated as fully dissociated (slot 16), halogen, hypochlorite and peroxide oxidants with OH⁻ shown (slot 17), battery cells in KOH, inert electrodes, ion/ion, halogen and insoluble-salt couples (slot 18, `COUPLE18`), and radical additions (slot 20). Every generator returns `form`, the variation tags it picked (`app.js` ignores it). `FORMS` in `tools/check-bank.js` lists the tags each slot must produce; the checker fails with `form X never generated` if a seed run misses one, and prints the form combinations and `n/n exam variations` per slot. When you add a variation, add its tag to both. A slot 13 reaction needs a gas, a slot 20 mechanism needs an RDS with one clear kind (one-step substitutions are left out: nucleophilic or concerted), and a slot 17 entry gives its multipliers so the steps can be built.

## Design system (`src/head.html`)

The styling copies the "Studio" theme of the portfolio site at `C:\Users\pavlo\Downloads\Portfolio Website` (see its `CLAUDE.md`, "Styling conventions"). Don't edit that site's files. The look is light gray paper, near-black ink, gray `--edge` hairlines, one cobalt accent (`--pen`), and Inter Tight for everything. Buttons use the label voice: 12px uppercase 600 with 0.06em tracking and 3px chip corners. The primary button is an ink fill that turns accent on hover. Red `--mark` and green `--ok` exist only for grading, and the hand-drawn pencil SVG strokes (`ICON`) still mark feedback. All tokens live in `:root`: color, type, spacing `--s1..--s8`, radii `--r1..--r3` at 2/3/4px, shadows and motion. `--font-display`, `--font-body` and `--font-mono` all point to Inter Tight. The names now just mark the voice, and `app.js` uses them inline. The page is light-only, like the portfolio.

Build UI from the existing primitives only:

- `.btn` with `--primary`, `--secondary`, `--ghost`, `--danger` and the `--sm` size modifier
- `.card`
- `.menu` / `.menu__panel` / `.menu__item` / `.menu__divider`
- `.badge`
- `.notice`
- `.input` / `.select`
- `.ptable` / `.pt__el` (the Final's periodic table only)

Use tokens, not hard-coded values. Don't add new radii above 6px, gradients, glows or colored side-border accents.
