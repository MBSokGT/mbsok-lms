#!/usr/bin/env bash
set -euo pipefail

latest="$(gh api "repos/$GITHUB_REPOSITORY/git/ref/heads/main" --jq .object.sha)"
if [[ "$latest" != "$GITHUB_SHA" ]]; then
  echo "A newer main commit exists; skipping stale deploy."
  exit 0
fi
test -n "$LMS_VPS_HOST" && test -n "$LMS_DEPLOY_KEY" && test -n "$LMS_KNOWN_HOSTS"
test "$(tr -d '\r\n' < dist/release-id.txt)" = "$GITHUB_SHA"

work="$(mktemp -d)"
pending=0
ssh_to_vps() {
  ssh -F /dev/null -i "$work/key" -o BatchMode=yes -o IdentitiesOnly=yes \
    -o StrictHostKeyChecking=yes -o UserKnownHostsFile="$work/known_hosts" \
    -o ConnectTimeout=8 -o ServerAliveInterval=8 -o ServerAliveCountMax=2 \
    "mbsok-deploy@$LMS_VPS_HOST" "$@"
}
clean() {
  rc=$?
  trap - EXIT INT TERM
  if [[ "$pending" = 1 ]]; then
    ssh_to_vps rollback "$GITHUB_SHA" </dev/null || echo "VPS watchdog will retry rollback" >&2
  fi
  rm -rf "$work"
  exit "$rc"
}
trap clean EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
umask 077
printf '%s\n' "$LMS_DEPLOY_KEY" > "$work/key"
printf '%s\n' "$LMS_KNOWN_HOSTS" > "$work/known_hosts"
unset LMS_DEPLOY_KEY LMS_KNOWN_HOSTS
chmod 600 "$work/key"
pending=1
tar -C dist -czf - . | ssh_to_vps deploy "$GITHUB_SHA"
bash deploy/check-live.sh "$GITHUB_SHA"
ssh_to_vps confirm "$GITHUB_SHA" </dev/null
pending=0
