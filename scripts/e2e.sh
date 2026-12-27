#!/usr/bin/env bash
# Runs the browser e2e suite. Works in CI (server already started by the workflow) and in agent sessions:
# installs Playwright if missing, builds and serves the site if nothing answers on BASE_URL, then runs the tests.
set -euo pipefail
BASE_URL="${BASE_URL:-http://localhost:4321}"
export BASE_URL

if ! node -e "require.resolve('playwright')" >/dev/null 2>&1; then
  echo "e2e: installing playwright (not a project dependency, see docs/DECISIONS.md)"
  npm install --no-save --no-package-lock playwright@1.49.1 >/dev/null
fi

PREVIEW_PID=""
if ! curl -s -o /dev/null "$BASE_URL/"; then
  [ -d dist ] || npm run build
  echo "e2e: starting astro preview on $BASE_URL"
  npx astro preview --host 127.0.0.1 --port "${BASE_URL##*:}" > /tmp/e2e-preview.log 2>&1 &
  PREVIEW_PID=$!
  trap '[ -n "$PREVIEW_PID" ] && kill "$PREVIEW_PID" 2>/dev/null || true' EXIT
  for _ in $(seq 1 60); do curl -s -o /dev/null "$BASE_URL/" && break; sleep 1; done
fi

node tests-e2e/placement.e2e.mjs
node tests-e2e/unit.e2e.mjs
node tests-e2e/recall.e2e.mjs
node tests-e2e/prequestion.e2e.mjs
node tests-e2e/dashboard.e2e.mjs
node tests-e2e/mastery-map.e2e.mjs
node tests-e2e/catalog.e2e.mjs
node tests-e2e/mobile.e2e.mjs
