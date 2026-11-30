#!/bin/bash
# ============================================================
# gar-feeders - Safe Deploy Script
# Usage: bash deploy.sh
# Pulls latest, installs deps, builds, restarts pm2 gar-feeders.
# Serves 11 GAR feeder hostnames (ammopopping.com, cartridge-brass.com,
# gunrangecleanup.com, etc.) on port 3020 via host-based middleware.
# ============================================================
set -e
set -o pipefail

cd /var/www/gar-feeders

echo ""
echo "╔══════════════════════════════════════════════════╗"
echo "║        GAR-FEEDERS DEPLOY v1.0                   ║"
echo "╚══════════════════════════════════════════════════╝"
echo ""

echo "▶ Step 1/5: Pulling latest from origin/main..."
git pull --ff-only origin main
echo "   ✅ Up to date with $(git rev-parse --short HEAD)"

echo ""
echo "▶ Step 2/5: Installing dependencies..."
npm install --no-audit --no-fund

echo ""
echo "▶ Step 3/5: Building (Next.js, standalone output)..."
# Clear stale .next to avoid serving old standalone artifacts
# (feedback_oldglory_deploy_stale_standalone).
rm -rf .next
npm run build
echo "   ✅ Build succeeded"

echo ""
echo "▶ Step 4/5: Smoke-checking the build..."
test -f .next/standalone/server.js || { echo "   ❌ standalone/server.js missing"; exit 1; }
test -d .next/standalone/.next/static || { echo "   ❌ standalone static missing"; exit 1; }
test -d .next/standalone/content || { echo "   ❌ standalone content/ missing"; exit 1; }
test -d .next/standalone/public || { echo "   ❌ standalone public/ missing"; exit 1; }
echo "   ✅ build artifacts present"

echo ""
echo "▶ Step 5/5: Restarting PM2 (gar-feeders on :3020)..."
# pm2 reads env from the shell at start time, not from --env flags.
# Export PORT/HOSTNAME so standalone/server.js picks them up.
export PORT=3020
export HOSTNAME=0.0.0.0
if pm2 describe gar-feeders > /dev/null 2>&1; then
  # Rebuild env fully — standalone/server.js reads PORT once at boot.
  pm2 delete gar-feeders || true
fi
pm2 start .next/standalone/server.js --name gar-feeders
pm2 save
echo "   ✅ gar-feeders is online"

echo ""
echo "╔══════════════════════════════════════════════════╗"
echo "║  ✅  DEPLOY COMPLETE                             ║"
echo "╚══════════════════════════════════════════════════╝"
