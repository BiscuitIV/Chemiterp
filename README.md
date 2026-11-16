# CHEM 135 Exam 3 Trainer

Open `chemiterp.html` in any browser. It is one self-contained file and needs no install.

## Editing

The single HTML file is built from three source files in `src/`:

- `src/data.js` holds the question bank: `SKILLS` (topic names and "rules to remember"), `EXAMS` (7 exams x 12 questions, with answers, mistake messages and worked steps that explain the chemistry behind each move; 3F and 3G are harder) and `DRILLS` (5 topic-practice sets x 12 questions, used only by practice mode, so practice never repeats an exam question).
- `src/app.js` holds the app logic: rendering, grading, practice mode, flashcards and saved progress (scores, topic stats, known cards and the run in progress).
- `src/head.html` holds the title and all CSS. Design tokens are in `:root` at the top.

Rebuild after editing (macOS/Linux):

```sh
{ echo '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'; \
  sed 's#</style>#</style></head><body>#' src/head.html; \
  echo '<div id="app" class="app"></div>'; echo '<script>'; cat src/data.js; echo; cat src/app.js; \
  echo '</script>'; echo '</body></html>'; } > chemiterp.html
```

On Windows, run it in Git Bash.

## Flashcards

`CARDS` in `src/data.js` is the Memorize deck: `{ id, slot, q, a, why }`. `a` is the short answer to memorize; `why` explains it in plain words with a worked example. Add only facts the exam's formula sheet does not give. Give each new card a new `id`; ids are saved in the browser to remember which cards a student knows.

## Writing questions

Chemical formulas go in braces. Digits after a letter become subscripts and `^` makes a charge: `{SO4^2-}` shows as SO₄²⁻.

Part types: `num` (with `signed`, `unit`, `tol` or `atol`, `traps`, `sf` or `dp` for the expected precision), `choice`, `order`, `formation`, `exponents`, `pair`.
Write each worked step as `action || reason`: what to do, then why it works. The reason shows under the action in a quieter color, and numbers are bolded automatically.
The question's `slot` (1-12) links it to its topic in `SKILLS` and to practice mode.
