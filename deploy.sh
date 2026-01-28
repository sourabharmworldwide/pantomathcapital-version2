#!/bin/bash

set -e  # Exit immediately if any command fails

PROJECT_ROOT="/var/www/webapps-preprod/wp-proj/pantomath/pantomath-frontend"
BUILD_DIR="$PROJECT_ROOT/build"
HTACCESS="$PROJECT_ROOT/.htaccess"
BACKUP_DIR="$PROJECT_ROOT/backups"

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="$BACKUP_DIR/build_backup_$TIMESTAMP.zip"

echo "▶ Starting deployment for pantomath-frontend..."

# 1. Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

# 2. Backup existing build folder (if it exists)
if [ -d "$BUILD_DIR" ]; then
    echo "▶ Creating build backup: $BACKUP_FILE"
    sudo zip -r "$BACKUP_FILE" "$BUILD_DIR" > /dev/null
else
    echo "⚠ No existing build directory found, skipping backup"
fi

# 3. Clean install dependencies (CI-safe)
echo "▶ Installing npm dependencies (npm ci)..."
npm ci

# 4. Run build
echo "▶ Running npm build..."
npm run build

# 5. Copy .htaccess into build folder
if [ -f "$HTACCESS" ]; then
    echo "▶ Copying .htaccess to build/"
    cp "$HTACCESS" "$BUILD_DIR/"
else
    echo "⚠ .htaccess not found!"
fi

echo "✅ Deployment completed successfully for pantomath-frontend"
