#!/bin/bash
set -e

cd "$(dirname "$0")"

if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

if ! command -v vercel >/dev/null 2>&1; then
  echo "Vercel CLI is not installed."
  echo "Install it with: npm i -g vercel"
  exit 1
fi

echo "Building..."
npm run build

echo "Deploying Vite app to Vercel..."
vercel --prod

echo "Done."
