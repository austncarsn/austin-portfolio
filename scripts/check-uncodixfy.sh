#!/usr/bin/env sh
# Check the whole source tree by default, or the files/directories passed to npm.
set -eu
echo "Running Uncodixfy checks..."

if [ "$#" -eq 0 ]; then
  set -- .
fi

fail=0
for pattern in \
  "linear-gradient" \
  "border-radius: 20px" \
  "border-radius: 24px" \
  "border-radius: 32px" \
  "borderRadius: '999px'" \
  "borderRadius: 999px" \
  "box-shadow: 0 24px" \
  "backdrop-filter" \
  "glassmorphism"
do
  if grep -rInF --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist \
      --exclude-dir=test-results --exclude-dir=playwright-report --exclude=check-uncodixfy.sh \
      -- "$pattern" "$@" >&2; then
    echo "Forbidden pattern found: $pattern" >&2
    fail=1
  else
    status=$?
    # grep returns 1 for no matches, and a larger status on read errors.
    if [ "$status" -ne 1 ]; then exit "$status"; fi
  fi
done

if [ "$fail" -eq 1 ]; then
  echo "Uncodixfy checks failed." >&2
  exit 1
fi
echo "Uncodixfy checks passed."
