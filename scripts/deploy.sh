#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

echo "→ Checking GitHub auth..."
gh auth status

echo "→ Ensuring GitHub repo exists..."
if ! gh repo view Dhairyakuchhal/portfolio &>/dev/null; then
  gh repo create Dhairyakuchhal/portfolio --public \
    --description "Academic portfolio — Dhairya Kuchhal"
fi

echo "→ Syncing remote origin..."
git remote set-url origin https://github.com/Dhairyakuchhal/portfolio.git

echo "→ Pushing to origin/main..."
git push -u origin main

echo "→ Deploying to Vercel..."
npx vercel --prod --yes

echo "✓ Done. Your site should be live at the URL above."
