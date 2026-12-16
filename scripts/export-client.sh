#!/usr/bin/env bash
set -euo pipefail

SLUG="${1:-}"
OUT="${2:-./export-$SLUG}"

if [[ -z "$SLUG" || ! -d "clients/$SLUG" ]]; then
  echo "Usage: $0 <client-slug> [output-dir]"
  exit 1
fi

rm -rf "$OUT"
mkdir -p "$OUT"
cp -R frontend backend scripts package.json AGENTS.md CLAUDE.md .env.example .gitignore "$OUT/"
mkdir -p "$OUT/clients"
cp -R "clients/$SLUG" "$OUT/clients/$SLUG"
CLIENT_SLUG="$SLUG" node "$OUT/scripts/sync-client.mjs"
echo "Exported standalone repo for $SLUG to $OUT"
