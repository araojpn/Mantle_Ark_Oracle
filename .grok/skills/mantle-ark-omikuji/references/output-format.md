# Mantle Ark Omikuji — Strict Output Format

When this skill completes a wallet diagnosis, **always** render the final answer in this exact structure.
Do not skip sections. Do not reorder sections. Use the user's language for prose (Japanese default if unclear).

---

## おみくじ結果 / Omikuji Result

| Field | Required | Rule |
|-------|----------|------|
| 吉凶 (JP) | Yes | Map from `omikuji.rank` (see rank table below) |
| Rank (EN) | Yes | `omikuji.rank_en` |
| 一言 | Yes | One sentence, max 80 chars. Prefer `omikuji.golden_words` or compress `omikuji.blessing` |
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
| Level | Yes | `security.level` (Low / Medium / High / Critical) |
| Diagnosis | Yes | `security.diagnosis_name` |
| Top symptoms | Yes | First 3 items from `security.symptoms` |
| Prescription | Yes | First 2 items from `security.prescription` |
| Omens | Optional | `omens.*` if space allows |

---

## Mantle DeFi アクション提案 / Mantle DeFi Action Plan

Provide **exactly 3** numbered actions. Each action MUST use this sub-structure:

```
N. [Protocol] Action title
   - Why: one sentence tied to observed wallet signals
   - Step: one concrete onchain step (swap, LP, stake, or hygiene)
   - Risk note: Low / Medium / High
```

### Allowed protocols (use these names exactly)

| Protocol | Typical use |
|----------|-------------|
| Merchant Moe | Mantle-native DEX entry (e.g. USDC → MNT swap) |
| Agni Finance | Stable or volatile LP on Mantle |
| mETH | Long-hold LST staking on Mantle |
| Mantle Bridge | Move assets from L2/L1 into Mantle ecosystem |

### Selection rules (apply in order, pick 3 distinct protocols where possible)

1. **security.level** is `High` or `Critical`
   → Action 1 MUST be wallet hygiene (revoke approvals, avoid unknown tokens)
   → DeFi actions must be conservative (observe only, or Mantle Bridge with small test amount)

2. **observed.defi_protocol_count < 2**
   → Include Merchant Moe: small USDC→MNT swap to enter Mantle ecosystem

3. **observed.stablecoin_ratio >= 0.5**
   → Include Agni Finance: USDC/USDT stable LP (low-volatility profile)

4. **observed.net_worth_usd >= 10000** AND **security.level** is `Low` or `Medium`
   → Include mETH: consider staking a portion of ETH holdings

5. **inferred.archetype** is `DeFi Owl` or `Diamond Dragon`
   → Prefer Agni Finance or mETH over Merchant Moe swap

6. **inferred.archetype** is `Airdrop Fox` or `Meme Ape`
   → Lead with security caution; Merchant Moe only as small exploratory swap

7. If Mantle chain data is unavailable in Surf (common), state:
   → "Mantle onchain activity not yet visible in Surf; actions are ecosystem-entry recommendations."

---

## エージェント証跡 / Agent Evidence

Bullet list, max 5 items, from `evidence` array in API response.

---

## 共有リンク / Share

- Card URL: `share_url` from API response
- Data source: `observed.source` (`surfai` or `mock-fallback`)

---

## Safety footer (always last line)

> この診断は公開オンチェーンデータのみを要約します。投資助言・価格予測・本人特定ではありません。
> This omikuji summarizes public onchain signals only. Not financial advice.