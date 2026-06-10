# Mantle Ark Omikuji — Strict Output Format

When this skill completes a wallet diagnosis, **always** render the final answer in this exact structure.
Do not skip sections. Do not reorder sections. Use the user's language for prose (Japanese default if unclear).

**Safety:** DeFi suggestions are learning prompts only. Never output swap, LP, allocation, buy, or sell instructions.

---

## おみくじ結果 / Omikuji Result

| Field | Required | Rule |
|-------|----------|------|
| 御神籤 (JP) | Yes | Map from `omikuji.rank` — display Japanese rank prominently |
| Rank (EN) | Yes | `omikuji.rank_en` as supplement |
| 一言 | Yes | `omikuji.golden_words` — full text, do not truncate |
| Omikuji No. | Yes | `omikuji.number` |
| Wallet Spirit | Yes | `omikuji.wallet_spirit` |

### Rank mapping (EN → JP)

| English | Japanese |
|---------|----------|
| Great Blessing | 大吉 |
| Blessing | 吉 |
| Middle Blessing | 中吉 |
| Small Blessing | 小吉 |
| Future Blessing | 末吉 |
| Caution | 凶 |
| Great Caution | 大凶 |

---

## リスク評価 / Risk Assessment

| Field | Required | Source |
|-------|----------|--------|
| Security Omen | Yes | `Security Omen: {security.level}` |
| Risk Omen | Yes | `Risk Omen: {security.diagnosis_name}` — never use "Infection" |
| Top symptoms | Yes | First 3 items from `security.symptoms` |
| Prescription | Yes | First 2 items from `security.prescription` |

Use soft omen language: Bot-like, Hack Exposure, Suspicious Token Exposure — never accuse.

---

## Mantle DeFi Lucky Research Path / 縁起研究ルート

Provide **exactly 3** numbered learning paths from `agent_plan.actions`. Each path MUST use:

```
N. [Protocol] Strategy — Title
   - Why: one sentence tied to wallet signals
   - Learn: observation / doc-review step (Explore, Learn, Observe, Review, Compare)
   - Research: what to read or compare
```

**Forbidden in output:** Allocation, Swap, hold, LPに入れる, %配分, stake now, bridge funds.

**Required footer on Learn line:** "Do not execute swaps from this omikuji."

### Allowed protocols

Merchant Moe · Agni Finance · Lendle · mETH · INIT Capital

---

## エージェント証跡 / Agent Evidence

Bullet list, max 5 items, from `evidence` array.

---

## 共有リンク / Share

- Card URL: `share_url` (`/omikuji?addr=...`)
- Data source: `observed.source`

---

## Safety footer (always last line)

> この診断は公開オンチェーンデータのみを要約します。DeFiは学習プロンプトであり、取引指示ではありません。
> DeFi suggestions are learning prompts, not execution instructions.