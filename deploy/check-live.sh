#!/usr/bin/env bash
set -euo pipefail

expected=${1:-}
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
hosts=(https://mbsok.ru https://www.mbsok.ru)
get() {
  curl --proto '=https' --proto-redir '=https' --fail --silent --show-error \
    --location --max-redirs 3 --connect-timeout 5 --max-time 12 \
    -H 'Cache-Control: no-cache' "$1" -o "$2"
}

check_domain() {
  local host=$1 js css query
  query="?deploy=${expected:-health}-${GITHUB_RUN_ID:-local}"
  get "$host/$query" "$work/index.html" || return 1
  grep -Fq 'MBSok LMS' "$work/index.html" || return 1
  js=$(grep -Eo '/assets/[A-Za-z0-9._-]+\.js' "$work/index.html" | head -1) || return 1
  css=$(grep -Eo '/assets/[A-Za-z0-9._-]+\.css' "$work/index.html" | head -1) || return 1
  get "$host$js" "$work/site.js" && get "$host$css" "$work/site.css" || return 1
  test -s "$work/site.js" && test -s "$work/site.css" || return 1
  get "$host/images/landing-paper.webp$query" "$work/hero.webp" || return 1
  test "$(head -c4 "$work/hero.webp")" = RIFF || return 1
  if [[ -n "$expected" ]]; then
    get "$host/release-id.txt$query" "$work/revision" || return 1
    test "$(tr -d '\r\n' < "$work/revision")" = "$expected" || return 1
    cmp -s "$work/index.html" dist/index.html || return 1
    cmp -s "$work/site.js" "dist$js" && cmp -s "$work/site.css" "dist$css" || return 1
    cmp -s "$work/hero.webp" dist/images/landing-paper.webp || return 1
  fi
}
for host in "${hosts[@]}"; do
  ok=0
  for attempt in 1 2 3; do
    if check_domain "$host"; then ok=1; break; fi
    echo "$host: attempt $attempt failed" >&2
    sleep 3
  done
  test "$ok" -eq 1
  echo "HTTPS OK: $host"
done
