#!/usr/bin/env bash
# Build Smart Router VSIX and install into Cursor (macOS/Linux).
# Prerequisites: Node.js, npm; OpenRouter key: set in Cursor Settings → smartRouter.openrouterApiKey
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "==> npm install"
npm install

echo "==> compile (tsc)"
npm run compile

echo "==> vsce package"
npx vsce package

VSIX="$(ls -t "$ROOT"/*.vsix 2>/dev/null | head -1 || true)"
if [[ -z "${VSIX}" ]]; then
  echo "ERROR: No .vsix file produced in ${ROOT}"
  exit 1
fi

echo "==> VSIX: ${VSIX}"

if command -v cursor &>/dev/null; then
  echo "==> Installing with: cursor --install-extension"
  cursor --install-extension "${VSIX}" --force
  echo "Done. Reload Cursor: Cmd+Shift+P → Developer: Reload Window"
elif command -v code &>/dev/null; then
  echo "==> cursor CLI not found; trying code --install-extension"
  code --install-extension "${VSIX}" --force
else
  echo "Install manually in Cursor:"
  echo "  Cursor → Extensions → ... → Install from VSIX… → ${VSIX}"
fi
