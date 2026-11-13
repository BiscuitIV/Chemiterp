# CHEM 135 Exam 3 Trainer

Open `chemiterp.html` in any browser. It is one self-contained file and needs no install.

## Editing

The single HTML file is built from three source files in `src/`:

- `src/data.js` holds the question bank: `SKILLS` (topic names and "rules to remember"), `EXAMS` (5 exams x 12 questions, with answers, mistake messages and worked steps) and `DRILLS` (5 topic-practice sets x 12 questions, used only by practice mode, so practice never repeats an exam question).
- `src/app.js` holds the app logic: rendering, grading, practice mode and saved progress.
- `src/head.html` holds the title and all CSS. Design tokens are in `:root` at the top.

Rebuild after editing (macOS/Linux):

```sh
{ echo '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'; \
  sed 's#</style>#</style></head><body>#' src/head.html; \
  echo '<div id="app" class="app"></div><script>'; cat src/data.js; echo; cat src/app.js; \
  echo '</script></body></html>'; } > chemiterp.html
```

Or skip the build and edit `chemiterp.html` directly.

## Writing questions

Chemical formulas go in braces. Digits after a letter become subscripts and `^` makes a charge: `{SO4^2-}` shows as SO₄²⁻.

Part types: `num` (with `signed`, `unit`, `tol` or `atol`, `traps`, `sf` or `dp` for the expected precision), `choice`, `order`, `formation`, `exponents`, `pair`.
The question's `slot` (1-12) links it to its topic in `SKILLS` and to practice mode.
