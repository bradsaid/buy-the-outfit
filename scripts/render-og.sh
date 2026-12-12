#!/bin/sh
# Renders the default share image (src/assets/og-default.png) with headless Chrome, using the site name from site.config.json.
cd "$(dirname "$0")/.." || exit 1
NAME=$(node -p "encodeURIComponent(require('./site.config.json').site_name)")
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
  --window-size=1200,630 --screenshot="$PWD/src/assets/og-default.png" "file://$PWD/scripts/og/default.html?name=$NAME" 2>/dev/null
echo "Wrote src/assets/og-default.png"
