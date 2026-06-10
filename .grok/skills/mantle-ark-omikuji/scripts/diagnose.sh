#!/usr/bin/env bash
# Mantle Ark Omikuji — diagnosis runner for Surf Skill demos
# Usage: ./scripts/diagnose.sh 0xYourWallet [APP_URL]
set -euo pipefail

WALLET="${1:-}"
APP_URL="${2:-${MANTLE_ARK_APP_URL:-https://mantle-ark-oracle.vercel.app}}"

if [[ -z "$WALLET" ]]; then
  echo "Usage: $0 <wallet_address> [app_url]" >&2
  exit 1
fi

if ! command -v jq >/dev/null 2>&1; then
  echo "jq is required. Install with: brew install jq" >&2
  exit 1
fi

# --- Step 1: Refresh Surf spec (best-effort) ---
if command -v surf >/dev/null 2>&1; then
  surf sync --quiet 2>/dev/null || true
fi

# --- Step 2: Optional Surf context (enriches agent evidence, not required for API) ---
SURF_CTX="{}"
if command -v surf >/dev/null 2>&1; then
  PROTOCOLS=$(surf wallet-protocols --address "$WALLET" --json 2>/dev/null || echo '{}')
  DETAIL=$(surf wallet-detail --address "$WALLET" --chain base --fields balance,tokens --json 2>/dev/null || echo '{}')
  SURF_CTX=$(jq -n \
    --argjson protocols "$PROTOCOLS" \
    --argjson detail "$DETAIL" \
    '{protocols: $protocols, base_detail: $detail}')
fi

# --- Step 3: Call Mantle Ark diagnosis API (includes agent_plan) ---
DIAGNOSIS=$(curl -sf -X POST "${APP_URL}/api/capability/read-wallet" \
  -H "Content-Type: application/json" \
  -d "{\"wallet\":\"${WALLET}\"}")

# --- Step 4: Rank JP mapping ---
rank_jp() {
  case "$1" in
    "Great Blessing") echo "大吉" ;;
    "Blessing") echo "吉" ;;
    "Middle Blessing") echo "中吉" ;;
    "Small Blessing") echo "小吉" ;;
    "Future Blessing") echo "末吉" ;;
    "Caution") echo "凶" ;;
    "Great Caution") echo "大凶" ;;
    *) echo "$1" ;;
  esac
}

RANK=$(echo "$DIAGNOSIS" | jq -r '.omikuji.rank')
RANK_JP=$(rank_jp "$RANK")
SOURCE=$(echo "$DIAGNOSIS" | jq -r '.observed.source')
MANTLE_NOTE=$(echo "$DIAGNOSIS" | jq -r '.agent_plan.mantle_note // empty')

# --- Step 5: Render strict output ---
echo "## おみくじ結果 / Omikuji Result"
echo "- 吉凶: ${RANK_JP} (${RANK})"
echo "- 一言: $(echo "$DIAGNOSIS" | jq -r '.omikuji.golden_words')"
echo "- Omikuji No.: $(echo "$DIAGNOSIS" | jq -r '.omikuji.number')"
echo "- Wallet Spirit: $(echo "$DIAGNOSIS" | jq -r '.omikuji.wallet_spirit')"
echo ""
echo "## リスク評価 / Risk Assessment"
echo "- Level: $(echo "$DIAGNOSIS" | jq -r '.security.level')"
echo "- Diagnosis: $(echo "$DIAGNOSIS" | jq -r '.security.diagnosis_name')"
echo "- Symptoms:"
echo "$DIAGNOSIS" | jq -r '.security.symptoms[:3][]' | sed 's/^/  - /'
echo "- Prescription:"
echo "$DIAGNOSIS" | jq -r '.security.prescription[:2][]' | sed 's/^/  - /'
echo ""
echo "## Mantle DeFi アクション提案 / Mantle DeFi Action Plan"
if [[ -n "$MANTLE_NOTE" ]]; then
  echo "_${MANTLE_NOTE}_"
  echo ""
fi
echo "- Posture: $(echo "$DIAGNOSIS" | jq -r '.agent_plan.agent_posture')"
echo ""
echo "$DIAGNOSIS" | jq -r '
  .agent_plan.actions
  | to_entries[]
  | "\(.key + 1). [\(.value.protocol)] \(.value.strategy) — \(.value.title)\n   - Why: \(.value.why)\n   - Allocation: \(.value.allocation_hint)\n   - Step: \(.value.step)\n   - Risk: \(.value.risk_note)\n"
'
echo "## エージェント証跡 / Agent Evidence"
echo "$DIAGNOSIS" | jq -r '.evidence[:5][]' | sed 's/^/- /'
echo ""
echo "## 共有リンク / Share"
echo "- Card: $(echo "$DIAGNOSIS" | jq -r '.share_url')"
echo "- Data source: ${SOURCE}"
echo ""
echo "> この診断は公開オンチェーンデータのみを要約します。投資助言・価格予測・本人特定ではありません。"

# Raw JSON for agent chaining (stderr so stdout stays human-readable)
echo "$DIAGNOSIS" | jq --argjson surf "$SURF_CTX" '. + {surf_context: $surf}' >&2