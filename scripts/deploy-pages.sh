#!/usr/bin/env bash
# Build and deploy to GitHub Pages (gh-pages branch).
# Usage: ./scripts/deploy-pages.sh [base-href]
#   base-href defaults to /alrey-boutique/ — pass "/" for a user/org site repo.
set -euo pipefail

BASE_HREF="${1:-/alrey-boutique/}"
DIST="dist/alrey-boutique/browser"

echo "Building with base-href $BASE_HREF"
npx ng build --configuration production --base-href "$BASE_HREF"

cd "$DIST"
cp index.html 404.html

echo "Deploying to gh-pages branch..."
git init -b gh-pages
git add -A
git commit -m "Deploy to GitHub Pages" || echo "Nothing to commit"

read -r -p "Git remote URL (e.g. https://github.com/USER/REPO.git): " REMOTE
if [ -z "$REMOTE" ]; then
  echo "No remote given — commit created locally in $DIST. Add a remote and push manually."
  exit 0
fi

git remote remove origin 2>/dev/null || true
git remote add origin "$REMOTE"
git push -f origin gh-pages

echo "Done. Enable GitHub Pages: Settings → Pages → Source: gh-pages branch / root."
