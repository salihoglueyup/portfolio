#!/usr/bin/env bash
# Canlı izleme işlerinin ortak adımı. Her iş kendi etiketini kullanır ve yalnızca kendi issue'sunu kapatır.
# Kullanım: scripts/izleme/issue.sh <etiket> "<başlık>" <sorun dosyası>
#   Dosya doluysa: o etiketli açık issue'ya yorum ekler (yoksa açar) ve 1 ile çıkar.
#   Dosya boşsa: o etiketli açık issue varsa "düzeldi" diyerek kapatır.
set -uo pipefail
etiket="$1"; baslik="$2"; dosya="$3"
acik=$(gh issue list --label "$etiket" --state open --json number --jq '.[0].number' 2>/dev/null || true)
if [ ! -s "$dosya" ]; then
  [ -n "$acik" ] && gh issue close "$acik" --comment "Son yoklamada bu sorun görülmedi, kapatıldı." || true
  exit 0
fi
gh label create "$etiket" --color D93F0B --description "Canlı izleme iş akışı" 2>/dev/null || true
govde=$(printf "%s (%s):\n\n%s\n\nİş akışı: %s/%s/actions/runs/%s" "$baslik" "$(date -u +%F)" "$(cat "$dosya")" "$GITHUB_SERVER_URL" "$GITHUB_REPOSITORY" "$GITHUB_RUN_ID")
if [ -n "$acik" ]; then gh issue comment "$acik" --body "$govde"; else gh issue create --title "$baslik" --label "$etiket" --body "$govde"; fi
exit 1
