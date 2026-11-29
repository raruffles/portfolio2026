#!/usr/bin/env bash
set -euo pipefail

BASE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SELLU_ASSETS="$BASE_DIR/Sellu/assets"
SHARED_DIR="$BASE_DIR/_shared"

if [ ! -d "$SELLU_ASSETS" ] || [ ! -d "$SHARED_DIR" ]; then
  echo "[ERRO] Pastas Sellu/assets ou _shared nao encontradas em: $BASE_DIR"
  exit 1
fi

SITES=(
  "pallin-moveis"
  "della-moveis"
  "desigual-design"
  "movelaria-portes"
  "pindalar-moveis"
  "gs-multisservicos"
  "decora-new-moveis"
)

for site in "${SITES[@]}"; do
  site_dir="$BASE_DIR/$site"
  index_file="$site_dir/index.html"
  if [ ! -f "$index_file" ]; then
    echo "[AVISO] Ignorando $site (index.html nao encontrado)."
    continue
  fi

  ref_dir="$site_dir/referencia"
  mkdir -p "$ref_dir"

  cp -f "$SELLU_ASSETS/"* "$ref_dir/"
  cp -f "$SHARED_DIR/"* "$ref_dir/"

  all_ok=1
  for f in "$SELLU_ASSETS/"* "$SHARED_DIR/"*; do
    base_name="$(basename "$f")"
    if [ ! -s "$ref_dir/$base_name" ]; then
      echo "[ERRO] Falha ao copiar $base_name para $ref_dir"
      all_ok=0
    fi
  done

  if [ "$all_ok" -eq 0 ]; then
    echo "[AVISO] index.html de $site mantido sem alteracao devido a erro de copia."
    continue
  fi

  if command -v node >/dev/null 2>&1; then
    node -e '
      const fs = require("fs");
      const file = process.argv[1];
      const orig = fs.readFileSync(file, "utf8");
      const next = orig.split("../Sellu/assets/").join("./referencia/").split("../_shared/").join("./referencia/");
      if (next !== orig) fs.writeFileSync(file, next, "utf8");
    ' "$index_file"
  elif command -v python3 >/dev/null 2>&1; then
    python3 -c '
import pathlib, sys
p = pathlib.Path(sys.argv[1])
orig = p.read_text(encoding="utf-8")
next_txt = orig.replace("../Sellu/assets/", "./referencia/").replace("../_shared/", "./referencia/")
if next_txt != orig:
    p.write_text(next_txt, encoding="utf-8")
' "$index_file"
  else
    sed -i 's|\.\./Sellu/assets/|./referencia/|g; s|\.\./_shared/|./referencia/|g' "$index_file"
  fi

  cat > "$site_dir/package.json" <<EOF
{
  "name": "$site-previa",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "node ./referencia/static-server.cjs 3004",
    "start": "node ./referencia/static-server.cjs 3004"
  }
}
EOF

  echo "[OK] $site -> referencia/ populada e pronta."
done

echo ""
echo "Iniciando servidor local em http://localhost:3004/ ..."
cd "$BASE_DIR"

if command -v node >/dev/null 2>&1; then
  exec node "$BASE_DIR/_shared/static-server.cjs" 3004
elif command -v python3 >/dev/null 2>&1; then
  exec python3 -m http.server 3004
elif command -v python >/dev/null 2>&1; then
  exec python -m http.server 3004
else
  echo "[ERRO] Node.js ou Python nao encontrado no PATH."
  exit 1
fi
