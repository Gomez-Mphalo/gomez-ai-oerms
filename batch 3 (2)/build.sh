#!/bin/bash
set -e

echo "==> Installing dependencies..."
pnpm install --frozen-lockfile

echo "==> Building frontend (Gomez OERMS)..."
BASE_PATH="/" pnpm --filter @workspace/gomez-oerms run build

echo "==> Building API server..."
pnpm --filter @workspace/api-server run build

echo "==> Build complete."
