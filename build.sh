#!/bin/sh
# Builds the self-contained site page from src/. Run in Git Bash (Windows) or any POSIX shell.
#   chemiterp.html  Final trainer  (src/final-data.js)
# The Exam 3 bank (src/data.js) is kept but hidden. To build it again, uncomment the last line.
cd "$(dirname "$0")" || exit 1
build() { # $1 = question bank, $2 = output, $3 = page title
  { echo '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'; \
    sed -e 's#</style>#</style></head><body>#' -e "s#<title>Chemiterp</title>#<title>$3</title>#" src/head.html; \
    echo '<div id="app" class="app"></div>'; echo '<script>'; cat "$1"; echo; cat src/app.js; \
    echo '</script>'; echo '</body></html>'; } > "$2"
}
build src/final-data.js chemiterp.html 'Chemiterp · Final'
# build src/data.js exam3.html 'Chemiterp · Exam 3'
