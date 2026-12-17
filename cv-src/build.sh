#!/usr/bin/env bash
# Gera os PDFs do CV (assets/cv/) a partir de cv-en.html e cv-pt.html.
# Usa o Chrome instalado e precisa de internet, por causa das fontes do Google.
# Uso: bash cv-src/build.sh
set -euo pipefail

src="$(cd "$(dirname "$0")" && pwd)"
out="$src/../assets/cv"
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$out"

# Um perfil temporário por língua: as duas rodam juntas e sem tocar no Chrome aberto
render() {
  "$chrome" --headless --disable-gpu --no-first-run --user-data-dir="$tmp/$1" \
    --virtual-time-budget=15000 --no-pdf-header-footer \
    --print-to-pdf="$tmp/$1.pdf" "file://$src/cv-$1.html" 2>"$tmp/$1.log" \
    || { cat "$tmp/$1.log" >&2; return 1; }
  mv "$tmp/$1.pdf" "$out/$2"
}

render en Yuri-Basilio-CV-EN.pdf & en=$!
render pt Yuri-Basilio-CV-PT.pdf & pt=$!
wait "$en"
wait "$pt"
ls -lh "$out"/*.pdf
