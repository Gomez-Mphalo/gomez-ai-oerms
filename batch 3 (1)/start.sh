#!/bin/bash
set -e

export NODE_ENV=production

echo "==> Starting Gomez AI Quantum-OERMS production server..."
exec node --enable-source-maps artifacts/api-server/dist/index.mjs
