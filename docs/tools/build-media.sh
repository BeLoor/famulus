#!/usr/bin/env bash
# Baut GIF, Video und Vorschaubild neu, zum Beispiel nach einer Textänderung in demo.js.
# Braucht Node mit Playwright und ffmpeg.  Aufruf:  bash docs/tools/build-media.sh
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
assets="$here/../assets"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

node "$here/render.mjs" "$tmp/quer" landscape 25
node "$here/render.mjs" "$tmp/hoch" portrait 25

gif() { # Bildordner, Breite, Zieldatei
  ffmpeg -v error -y -framerate 25 -i "$1/f-%04d.png" \
    -vf "fps=12.5,scale=$2:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" \
    -loop 0 "$3"
}
mp4() { # Bildordner, Breite, Höhe, Zieldatei
  ffmpeg -v error -y -framerate 25 -i "$1/f-%04d.png" \
    -vf "scale=$2:$3:flags=lanczos,format=yuv420p" -c:v libx264 -crf 20 -preset slow -movflags +faststart "$4"
}
gif "$tmp/quer" 1200 "$assets/famulus-demo.gif"
gif "$tmp/hoch" 660 "$assets/famulus-demo-hochkant.gif"
mp4 "$tmp/quer" 1920 1080 "$assets/famulus-demo.mp4"
mp4 "$tmp/hoch" 880 1640 "$assets/famulus-demo-hochkant.mp4"

node "$here/render.mjs" "$tmp/vorschau" social
cp "$tmp/vorschau/social-preview.png" "$assets/social-preview.png"
ls -la "$assets"
