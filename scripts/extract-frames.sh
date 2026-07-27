#!/usr/bin/env bash
# Split a cinematic clip into the JPEG sequence the canvas scrub paints from.
#
#   ./scripts/extract-frames.sh <clip.mp4> <name> [frameCount] [widthPx]
#   ./scripts/extract-frames.sh public/media/hero.mp4 hero 180 1600
#
# Frame count must match `cinematic.frameCount` in src/content/home.ts.
set -euo pipefail

SRC="${1:?usage: extract-frames.sh <clip.mp4> <name> [frameCount]}"
NAME="${2:?missing output name}"
COUNT="${3:-150}"
WIDTH="${4:-1600}"
OUT="public/media/frames/${NAME}"

command -v ffmpeg >/dev/null || { echo "ffmpeg not found"; exit 1; }

DURATION=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$SRC")
FPS=$(python3 -c "print(f'{${COUNT}/${DURATION}:.6f}')")

rm -rf "$OUT"; mkdir -p "$OUT"
ffmpeg -loglevel error -i "$SRC" \
  -vf "fps=${FPS},scale=${WIDTH}:-2:flags=lanczos" \
  -q:v 3 -frames:v "$COUNT" \
  "${OUT}/frame_%04d.jpg"

ACTUAL=$(find "$OUT" -name 'frame_*.jpg' | wc -l | tr -d ' ')
SIZE=$(du -sh "$OUT" | cut -f1)
echo "clip      : ${SRC} (${DURATION}s)"
echo "extracted : ${ACTUAL} frames at ${WIDTH}px -> ${OUT}"
echo "total size: ${SIZE}"
[ "$ACTUAL" -eq "$COUNT" ] || { echo "WARNING: expected ${COUNT} frames, got ${ACTUAL}"; exit 1; }
