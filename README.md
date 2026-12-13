# CHEM 135 Final Exam Trainer

Open `chemiterp.html` in any browser. It is one self-contained file and needs no install. It shows only the Final Exam trainer; the older Exam 3 trainer is hidden (its source stays in `src/data.js`, see below).

## Exam 3 (hidden)

Exam 3 covers Ch 9 Thermochemistry, Ch 10 Gases, Ch 11 Intermolecular forces and Ch 14 Kinetics. Every set has the same 12 question types, worth 100 points in total:

1. Formation reactions
2. Enthalpy for a given amount
3. ΔH°rxn from ΔH°f
4. Heat, work and Hess's law
5. Mass of a gas mixture
6. Gas density, molar mass and gases over water
7. Intermolecular forces and vapor pressure
8. IMF rankings
9. Order and k from a plot
10. Rate laws
11. Rates, half-life and Arrhenius
12. Energy diagrams

Equilibrium and acid–base questions were removed because this year's lectures do not cover them. See `CLAUDE.md`, "Exam scope".

## Final Exam trainer

`chemiterp.html` covers the cumulative final, modeled on the two old finals: 20 question types worth 200 points, from classifying substances and naming compounds through kinetics, acid–base, redox balancing, electrochemistry and organic names. It has nine practice finals: FA to FG, each harder than the one before, then FH and FI, two mock finals at the level of the real exam. There are also five topic-practice sets. The formula sheet includes a periodic table. Formulas, ion lists, products and equations are typed and checked; write charges after `^`, like `Fe^3+` or `SO4^2-`, electrons as `e^-` and the arrow as `->`. A "Reads as" line under each box shows how your answer will be read while you type, and "How to type it" lists examples. The switch in the top bar sets whether exams are graded at the end or after each question.

Practice draws on more than the fixed sets. Each of the 20 types also has a generator that makes fresh questions: new numbers for the calculations, and new picks from larger item pools for the knowledge types. The generators also vary each question the way the real final does: which way a conversion goes, which kind of compound or cell is asked about, the units given, and the extra data you have to ignore. A run gives the questions you missed before first, then ones you have not seen, then fresh ones (labeled "New"). If you miss a practice question, a fresh one of the same type is added to the end of the run (up to two per type). "Show a hint" gives the reasons from the solution one at a time before you check; a hinted answer counts half toward the topic score. Topic scores use your last 6 answers of each type, so they recover once you have learned a topic.

## Editing

The HTML file is built from the source files in `src/`:

- `src/data.js` holds the hidden Exam 3 bank (not built; uncomment the last line of `build.sh` to build it as `exam3.html`): `SKILLS` (topic names and "rules to remember"), `EXAMS` (10 exams x 12 questions, with answers, mistake messages and worked steps that explain the chemistry behind each move; 3F, 3G and 3H are harder, and 3I and 3J are the hardest) and `DRILLS` (5 topic-practice sets x 12 questions, used only by practice mode, so practice never repeats an exam question).
- `src/final-data.js` holds the Final bank in the same shape: 7 papers and 5 practice sets of 20 questions, with `BOOK` (page settings) and `PTABLE` (periodic table).
- `src/final-gen.js` holds the Final's question generators: `GEN[slot](rng)` returns a question in the same shape, and the same seed always gives the same question.
- `src/app.js` holds the app logic: rendering, grading, practice mode, the study cycle and saved progress (scores, recent scores per topic, past attempts and the run in progress).
- `src/head.html` holds the title and all CSS. Design tokens are in `:root` at the top.

Rebuild after editing:

```sh
sh build.sh
```

On Windows, run it in Git Bash.

Check the Final bank and its generators before shipping (every question's own answer must get full marks, equations must balance, and so on):

```sh
node tools/check-bank.js        # 300 seeds per generator
node tools/check-bank.js 50 17  # 50 seeds, slot 17 only
```

## Writing questions

Chemical formulas go in braces. Digits after a letter become subscripts and `^` makes a charge: `{SO4^2-}` shows as SO₄²⁻.

Part types: `grid`, `formula`, `species`, `equation` (Final), `num` (with `signed`, `unit`, `tol` or `atol`, `traps`, `sf` or `dp` for the expected precision), `choice`, `order`, `formation`, `exponents`.
Write each worked step as `action || reason`: what to do, then why it works. The reason shows under the action in a quieter color, and numbers are bolded automatically.
The question's `slot` (1-12, or 1-20 in the Final) links it to its topic in `SKILLS` and to practice mode.
