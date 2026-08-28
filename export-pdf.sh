#!/usr/bin/env bash
# ==========================================================================
# EKSPOR PORTOFOLIO KE PDF A4
# --------------------------------------------------------------------------
# Pemakaian:
#   ./export-pdf.sh                      -> nama & gugus dibaca dari data.js
#   ./export-pdf.sh "Nama Lengkap" "Gugus 07"
#
# Hasil: dist/TelUtizen StarterBook_<Nama>_<Gugus>.pdf
# ==========================================================================
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# --- 1. Cari browser headless -------------------------------------------------
CHROME="${CHROME:-}"
if [[ -z "$CHROME" ]]; then
  for c in "$HOME/.local/opt/chrome-headless-shell/chrome-headless-shell" \
           "$(command -v chromium || true)" \
           "$(command -v chromium-browser || true)" \
           "$(command -v google-chrome || true)"; do
    [[ -n "$c" && -x "$c" ]] && CHROME="$c" && break
  done
fi
if [[ -z "$CHROME" ]]; then
  echo "ERROR: browser headless tidak ditemukan." >&2
  echo "Set manual, contoh:  CHROME=/path/ke/chrome ./export-pdf.sh" >&2
  exit 1
fi

# --- 2. Ambil nama & gugus dari data.js (bisa ditimpa lewat argumen) ---------
read_field() {
  python3 - "$1" <<'PY'
import re, sys
key = sys.argv[1]
txt = open('assets/js/data.js', encoding='utf-8').read()
m = re.search(key + r'\s*:\s*"([^"]*)"', txt)
val = m.group(1) if m else ''
val = val.replace('[', '').replace(']', '')
val = re.sub(r'[\\/:*?"<>|]+', '-', val)
val = re.sub(r'\s+', ' ', val).strip(' -')
print(val)
PY
}

cd "$DIR"
NAMA="${1:-$(read_field namaLengkap)}"
GUGUS="${2:-$(read_field kelompok)}"
[[ -z "$NAMA"  ]] && NAMA="Nama"
[[ -z "$GUGUS" ]] && GUGUS="Gugus"

OUT="$DIR/dist/TelUtizen StarterBook_${NAMA}_${GUGUS}.pdf"
mkdir -p "$DIR/dist"

# --- 3. Cetak ----------------------------------------------------------------
echo "Browser : $CHROME"
echo "Keluaran: $OUT"

"$CHROME" \
  --headless \
  --disable-gpu \
  --no-sandbox \
  --hide-scrollbars \
  --force-color-profile=srgb \
  --font-render-hinting=none \
  --virtual-time-budget=10000 \
  --run-all-compositor-stages-before-draw \
  --no-pdf-header-footer \
  --print-to-pdf="$OUT" \
  "file://$DIR/index.html?print=1" 2>&1 | grep -vE "WARNING:|DEPRECATED" || true

if [[ -f "$OUT" ]]; then
  echo
  echo "SELESAI ✓"
  command -v pdfinfo >/dev/null && pdfinfo "$OUT" | grep -E "^Pages|^Page size" || true
  echo
  echo "Unggah berkas ini ke LMS sebelum batas akhir pengumpulan."
else
  echo "GAGAL: berkas PDF tidak terbentuk." >&2
  exit 1
fi
