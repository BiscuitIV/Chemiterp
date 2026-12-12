#!/bin/sh
# Builds the self-contained site page from src/. Run in Git Bash (Windows) or any POSIX shell.
#   chemiterp.html  Final trainer  (src/final-data.js + its question generators, src/final-gen.js)
# The Exam 3 bank (src/data.js) is kept but hidden. To build it again, uncomment the last line.
cd "$(dirname "$0")" || exit 1
build() { # $1 = output, $2 = page title, then the bank files in order
  out=$1 title=$2; shift 2
  { echo '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'; \
    sed -e 's#</style>#</style></head><body>#' -e "s#<title>Chemiterp</title>#<title>$title</title>#" src/head.html; \
    echo '<div id="app" class="app"></div>'; echo '<script>'; for f in "$@"; do cat "$f"; echo; done; cat src/app.js; \
    echo '</script>'; echo '</body></html>'; } > "$out"
}
build chemiterp.html 'Chemiterp · Final' src/final-data.js src/final-gen.js
# build exam3.html 'Chemiterp · Exam 3' src/data.js
