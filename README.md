# CHEM 135 Exam 3 Trainer

Open `chemiterp.html` in any browser. It is one self-contained file and needs no install.

## What it covers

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

## Editing

The single HTML file is built from three source files in `src/`:

- `src/data.js` holds the question bank: `SKILLS` (topic names and "rules to remember"), `EXAMS` (10 exams x 12 questions, with answers, mistake messages and worked steps that explain the chemistry behind each move; 3F, 3G and 3H are harder, and 3I and 3J are the hardest) and `DRILLS` (5 topic-practice sets x 12 questions, used only by practice mode, so practice never repeats an exam question).
- `src/app.js` holds the app logic: rendering, grading, practice mode, the study cycle and saved progress (scores, topic stats, past attempts and the run in progress).
- `src/head.html` holds the title and all CSS. Design tokens are in `:root` at the top.

Rebuild after editing (macOS/Linux):

```sh
{ echo '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'; \
  sed 's#</style>#</style></head><body>#' src/head.html; \
  echo '<div id="app" class="app"></div>'; echo '<script>'; cat src/data.js; echo; cat src/app.js; \
  echo '</script>'; echo '</body></html>'; } > chemiterp.html
```

On Windows, run it in Git Bash.

## Writing questions

Chemical formulas go in braces. Digits after a letter become subscripts and `^` makes a charge: `{SO4^2-}` shows as SO₄²⁻.

Part types: `num` (with `signed`, `unit`, `tol` or `atol`, `traps`, `sf` or `dp` for the expected precision), `choice`, `order`, `formation`, `exponents`.
Write each worked step as `action || reason`: what to do, then why it works. The reason shows under the action in a quieter color, and numbers are bolded automatically.
The question's `slot` (1-12) links it to its topic in `SKILLS` and to practice mode.
