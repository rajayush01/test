#!/bin/bash
# Downloads the original Brand Center files from the Vercel test build into images-source/.
# Run from anywhere: bash scripts/fetch-assets.sh
cd "$(dirname "$0")/.." || exit 1
BASE="https://test-alpha-ecru-88.vercel.app"
ok=0; fail=0
while IFS= read -r p; do
  [ -z "$p" ] && continue
  if [ "$p" = "/" ]; then out="images-source/_original-site/index.html"
  elif [[ "$p" == /assets/* ]]; then out="images-source/_original-site${p}"
  else out="images-source${p#/Homepage Images}"; fi
  mkdir -p "$(dirname "$out")"
  url="$BASE$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$p")"
  if curl -fsSL "$url" -o "$out"; then ok=$((ok+1)); printf '.'; else fail=$((fail+1)); echo; echo "FAILED: $p"; fi
done < scripts/asset-list.txt
echo; echo "Done: $ok downloaded, $fail failed."
du -sh images-source
