#!/bin/bash
set -e

cd "$(dirname "$0")"

echo "Building..."
npm run build

echo "Deploying to Vercel..."
vercel --prod

echo "Done."
