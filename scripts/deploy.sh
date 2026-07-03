#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

echo "→ Checking GitHub auth..."
gh auth status

echo "→ Creating repo if missing..."
if ! gh repo view Dhairyakuchhal/portfolio &>/dev/null; then
  gh repo create Dhairyakuchhal/portfolio --public \
    --description "Academic portfolio — Dhairya Kuchhal" \
    --source=. --remote=origin --push
else
  echo "→ Pushing to origin/main..."
  git push -u origin main
fi

echo "→ Deploying to Vercel..."
npx vercel --prod --yes

echo "✓ Done. Your site should be live at the URL above."
