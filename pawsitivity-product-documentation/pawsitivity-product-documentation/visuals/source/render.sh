#!/usr/bin/env bash
# Rebuild every visual. Needs python3 + Pillow, mermaid-cli (mmdc), Google Chrome.
# Usage: ./render.sh [name ...]   (no names = everything)
set -u; cd "$(dirname "$0")"; OUT=../rendered; TMP=$(mktemp -d)
if [ $# -eq 0 ]; then
  python3 figures.py | grep -v '^ok' ; python3 flows.py | grep -v '^ok'; python3 wireframes.py | grep -v '^ok'
  ls *.mmd | xargs -P 4 -I{} sh -c 'mmdc -q -c mermaid.json -b white -I "$(basename {} .mmd)" -i {} -o '"$OUT"'/$(basename {} .mmd).svg'
  set -- $(ls $OUT/*.svg | xargs -n1 basename | sed 's/.svg$//')
fi
one(){ n=$1; read -r w h < <(python3 - "$OUT/$n.svg" <<'P'
import re,sys,math
t=open(sys.argv[1]).read(3000); v=re.search(r'viewBox="([^"]+)"',t)[1].split(); print(math.ceil(float(v[2])),math.ceil(float(v[3])))
P
); printf '<style>body{margin:0}svg{width:%spx!important;height:%spx!important;max-width:none!important;display:block}</style>' $w $h > $TMP/$n.html; cat "$OUT/$n.svg" >> $TMP/$n.html
 google-chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --user-data-dir=$TMP/p-$n --window-size=$w,$h --screenshot="$OUT/$n.png" "file://$TMP/$n.html" >/dev/null 2>&1; [ -s "$OUT/$n.png" ] || echo "FAIL $n"; }
export -f one; export OUT TMP; printf '%s\n' "$@" | xargs -P 4 -I{} bash -c 'one {}'
for f in $OUT/ux-wire-*.png; do cp "$f" ../../wireframes/; done; rm -rf "$TMP"
