# Mantle Ark Omikuji

**SurfAI Wallet Agent — Omikuji Fortune + Mantle DeFi Actions**

> Built for **Mantle Turing Test Hackathon 2026**

Mantle Ark Omikuji is an AI agent that turns any public wallet into a Japanese omikuji fortune **and** three concrete Mantle DeFi action proposals.

```txt
Wallet address
→ SurfAI analyze (tokens, transfers, DeFi, risk)
→ Risk judge (security level + omens)
→ Omikuji draw (rank, palm lines, wallet number)
→ Mantle DeFi propose (Merchant Moe, Agni Finance, mETH, Mantle Bridge)
→ Shareable fortune card + PNG export
```

Users only paste a wallet address. When `SURF_API_KEY` is configured, the server-side SurfAI adapter reads public wallet behavior. If SurfAI is unavailable, deterministic mock signals keep the demo working.

---

## Hackathon Demo (start here)

| What | URL / command |
|------|---------------|
| Live app | https://mantle-ark-oracle.vercel.app |
| Example card | https://mantle-ark-oracle.vercel.app/omikuji?addr=0x3ea2c9bad429589c94cc4ee3786fb04f0391c3f2 |
| Agent API | `POST /api/capability/read-wallet` |
| Agent guide | https://mantle-ark-oracle.vercel.app/agent-guide |
| Surf Skill | `.grok/skills/mantle-ark-omikuji/SKILL.md` — `/mantle-ark-omikuji` |

**30-second agent demo (terminal):**

```bash
.grok/skills/mantle-ark-omikuji/scripts/diagnose.sh 0x8ba1f109551bd432803012645ac136ddd64dba72
```

**Why this is an agent (not just a fortune toy):**

1. **Analyze** — SurfAI reads wallet transfers, tokens, DeFi protocols, and risk labels
2. **Judge** — Security checkup scores suspicious tokens, approvals, and hack exposure
3. **Research** — `agent_plan` returns exactly 3 Mantle DeFi **learning prompts** (Explore, Learn, Observe, Review, Compare)

**Safety (important for judges):**

* DeFi suggestions are learning prompts, not execution instructions.
* This app does not recommend swaps, LP positions, allocations, buying, or selling.

**Mantle ecosystem fit:** Merchant Moe, Agni Finance, Lendle, mETH, and INIT Capital appear as **doc-study paths only**.

**Research postures:** Curious DeFi Reader · Stable Flow Observer · Ecosystem Explorer · Deep Wallet Scholar · Careful Risk Observer

---

## Demo

Live App:

```txt
https://mantle-ark-oracle.vercel.app
```

Example Fortune Card:

```txt
https://mantle-ark-oracle.vercel.app/omikuji?addr=0x3ea2c9bad429589c94cc4ee3786fb04f0391c3f2
```

Compatibility Omikuji:

```txt
https://mantle-ark-oracle.vercel.app/compatibility
```

Agent Guide:

```txt
https://mantle-ark-oracle.vercel.app/agent-guide
```

---

## What is Mantle Ark Omikuji?

Mantle Ark Omikuji is a consumer AI DApp that reads wallet transactions like **onchain palm lines**.

Instead of showing raw blockchain data, it converts a wallet’s public activity into a fun Japanese-style fortune report.

Core idea:

```txt
Wallet address
→ SurfAI wallet behavior analysis or deterministic fallback
→ Wallet number from address hex
→ Omikuji fortune
→ Omikuji type
→ Five elements
→ Wallet palm reading
→ Risk omens
→ Compatibility fortune
→ Shareable card
```

The goal is to make onchain data understandable, memorable, and shareable.

---

## Why Omikuji?

Traditional omikuji is simple, emotional, and easy to share.

Wallet history also has patterns:

```txt
Transaction frequency = Activity line
Token holdings        = Desire line
DeFi usage            = Wisdom line
NFT activity          = Sensibility line
Suspicious tokens     = Misfortune line
Recent usage rhythm   = Activity line
Large holdings        = Wealth line
```

Mantle Ark Omikuji treats wallet transactions as an **onchain palm reading** and generates an AI fortune card.

---

## Main Features

### 1. AI Omikuji

Input one wallet address and receive a Japanese-style fortune card.

The card includes:

* Omikuji rank
* Fortune title
* Wallet spirit
* This month’s fortune
* Next month’s fortune
* Overall fortune
* Blessing and caution
* Paper-style fortune sections
* Trading luck
* DeFi luck
* Growth luck
* Protection luck
* Misfortune luck
* Lucky action
* 3-step ritual
* Deep reading layers
* Golden words
* Omikuji number

Fortune rank order:

```txt
大吉 > 吉 > 中吉 > 小吉 > 末吉 > 凶 > 大凶
```

Some shrines and temples use different ordering, especially for the position of 吉. This app uses one common shrine-style order. 吉 is treated as a strong positive fortune, while 末吉 means fortune may open later.

| Japanese | Rank | Meaning |
| -------- | ---- | ------- |
| 大吉 | Great Blessing | Very strong fortune |
| 吉 | Blessing | Good fortune |
| 中吉 | Middle Blessing | Moderate-good fortune |
| 小吉 | Small Blessing | Small but positive fortune |
| 末吉 | Future Blessing | Fortune opens later |
| 凶 | Caution | Caution period |
| 大凶 | Great Caution | Rare strong warning |

---

### 2. Wallet Number

Mantle Ark Omikuji derives a wallet number from the wallet address hex value.

It does not use birthdate, owner identity, or first transaction age. This keeps the reading deterministic, privacy-friendly, and simple to explain.

Wallet numbers:

| Number | Type      | Meaning        |
| -----: | --------- | -------------- |
|      1 | Pioneer   | First mover    |
|      2 | Connector | Bridge builder |
|      3 | Creator   | Creative actor |
|      4 | Builder   | Steady builder |
|      5 | Explorer  | Adventurer     |
|      6 | Guardian  | Protector      |
|      7 | Analyst   | Researcher     |
|      8 | Whale     | Power holder   |
|      9 | Oracle    | Visionary      |

Example:

```txt
Wallet Number: 5
Type: Explorer
Source: wallet_address_hex
```

---

### 3. Omikuji Type

The app combines the wallet number with observed SurfAI behavior to create an omikuji type.

This is the main personality-style layer:

```txt
Wallet Number + public onchain behavior
→ Omikuji Type
→ Wallet Spirit
→ Blessing / Caution / Lucky Action
```

---

### 4. Onchain Five Elements

Mantle Ark Omikuji includes a five-element balance inspired by East Asian fortune systems.

This is not a strict traditional fortune-telling system. It is an onchain interpretation layer.

| Element | Onchain Meaning      | Source Signals                   |
| ------- | -------------------- | -------------------------------- |
| Wood    | Growth / exploration | token count, chain count         |
| Fire    | Risk / speculation   | volatile token ratio, risk score |
| Earth   | Stability / defense  | stablecoin ratio, recent activity |
| Metal   | Wealth / assets      | net worth, whale-like score      |
| Water   | Liquidity / DeFi     | DeFi protocol count, transfers   |

Example:

```txt
Wood: Strong
Fire: Medium
Earth: Weak
Metal: Medium
Water: Strong
```

---

### 6. Wallet Palm Reading

Wallet transactions are interpreted as palm lines.

| Palm Line        | Meaning            | Source Signals                     |
| ---------------- | ------------------ | ---------------------------------- |
| Wealth Line      | Asset strength     | net worth, whale-like score        |
| Adventure Line   | Exploration power  | tx count, token count, chain count |
| Protection Line  | Wallet safety      | inverse of suspicious exposure     |
| DeFi Wisdom Line | DeFi understanding | DeFi protocol count                |
| NFT Sense Line   | Collector tendency | NFT count                          |
| Misfortune Line  | Risk exposure      | suspicious token score             |

Example:

```txt
Wealth Line: 42
Adventure Line: 81
Protection Line: 36
DeFi Wisdom Line: 68
NFT Sense Line: 55
Misfortune Line: 72
```

---

### 7. Risk Omens

Mantle Ark Omikuji adds practical but lightweight risk signals.

These are shown as **omens**, not accusations.

Risk omens include:

* Suspicious Token Exposure
* Dust Attack Symptoms
* Bot-like Activity
* Hack Exposure Risk
* Targeted-like Exposure

Safe wording is important.

The app does not say:

```txt
This wallet is a scammer.
This wallet is hacked.
This wallet is a bot.
This wallet owner is dangerous.
```

Instead, it says:

```txt
Suspicious Token Exposure: High
Bot-like Activity: Medium
Hack Exposure Risk: Medium
Targeted-like Exposure: Possible
```

These are public onchain behavior signals only.

---

### 8. Monthly Fortune

The app generates both this month’s and next month’s fortune.

This creates a reason to come back later.

The monthly fortune is deterministic but changes by month.

Concept:

```txt
This month fortune = wallet score + monthly seed
Next month fortune = wallet score + next month seed
```

Seed format:

```txt
wallet address + YYYY-MM
```

The app does not predict token prices or investment returns.

It does not say:

```txt
MNT will go up next month.
Buy this token.
You will make money.
```

Instead, it says:

```txt
Next month, your protection luck may improve if you avoid unknown approvals and suspicious token links.
```

---

### 9. Compatibility Omikuji

Users can enter two wallet addresses and receive a compatibility fortune.

The compatibility card includes:

* Pair fortune rank
* Compatibility score
* Pair type
* Resonance line
* Conflict line
* This month pair fortune
* Next month pair fortune
* Golden words

Example:

```txt
Pair Rank: 大吉 / Great Blessing
Pair Type: Explorer x Guardian

Resonance Line:
Wallet A has strong adventure lines.
Wallet B has strong protection lines.
This pair has a healthy balance between exploration and caution.

Conflict Line:
If Wallet A touches too many unknown protocols, Wallet B’s protection luck may be disturbed.

Golden Words:
When adventure and protection meet, fortune grows.
```

---

## Product Flow

```txt
1. User opens the app
2. User pastes a public wallet address
3. The app fetches SurfAI wallet signals or uses deterministic fallback signals
4. Signals are converted into normalized features
5. Rule-based logic generates omikuji rank, wallet number, omikuji type, five elements, and palm lines
6. The app displays a shareable fortune card
7. Optional: users compare two wallets with compatibility omikuji
8. Optional: diagnosis hash can be prepared for Mantle verification
```

---

## SurfAI Integration

Mantle Ark Omikuji has a server-side SurfAI adapter.

When `SURF_API_KEY` is configured, the app uses SurfAI wallet intelligence to read public wallet behavior across configured chains such as Ethereum, Base, and Arbitrum. The API response exposes the active data path in `observed.source`:

```txt
surfai        = live SurfAI data was used
mock-fallback = SurfAI was unavailable, misconfigured, or returned no usable wallet data
```

SurfAI-related wallet operations:

* `wallet-detail`
* `wallet-history`
* `wallet-transfers`
* `wallet-protocols`

These are used or prepared for:

| SurfAI Data                 | App Interpretation                   |
| --------------------------- | ------------------------------------ |
| Token holdings              | Wealth line, growth luck             |
| Transfers                   | Trading luck, activity pattern       |
| Wallet history              | activity rhythm and behavior context |
| DeFi positions              | DeFi luck, water element             |
| NFT holdings                | NFT sense line                       |
| Unknown or low-value tokens | Misfortune line, suspicious exposure |

If SurfAI is unavailable, misconfigured, or the API key is missing, the app falls back to deterministic mock data so that the demo remains stable.

The fallback is deterministic by wallet address. The same address returns the same style of result.

---

## Mantle Integration

The current app includes a mock recorder endpoint and a Solidity recorder contract skeleton for Mantle verification.

The live MVP does not submit transactions from the API yet. It prepares the same minimal payload that can be sent to the Mantle contract after deployment.

The app includes an optional record endpoint:

```txt
POST /api/record-fate
```

Current MVP flow:

```txt
Omikuji result
→ hash generated
→ mock recorder response
→ return omikuji number and hash
```

Target Mantle flow:

```txt
Omikuji result
→ hash generated
→ record hash on Mantle
→ return explorer URL
```

The app does not store full wallet details or sensitive interpretations onchain.

Only minimal verification data should be prepared or recorded:

* wallet address
* omikuji hash
* omikuji number
* timestamp
* rank
* archetype
* score

This keeps the experience lightweight and privacy-conscious.

---

## API

### `POST /api/capability/read-wallet`

Generate an omikuji report for one wallet.

Request:

```json
{
  "wallet": "0x3ea2c9bad429589c94cc4ee3786fb04f0391c3f2"
}
```

Trimmed response example:

```json
{
  "wallet": "0x3ea2c9bad429589c94cc4ee3786fb04f0391c3f2",
  "observed": {
    "tx_count": 248,
    "token_count": 36,
    "nft_count": 12,
    "defi_protocol_count": 4,
    "chain_count": 3,
    "source": "surfai"
  },
  "omikuji": {
    "rank": "中吉",
    "rank_en": "Middle Blessing",
    "number": "OMI-4821",
    "fortune_title": "Middle Blessing of the Adventure Line",
    "wallet_spirit": "A growing active Explorer with a balanced and exploratory posture.",
    "this_month": "Adventure Line is strong, and the Explorer pattern is active this month.",
    "next_month": "Next month favors better protection habits.",
    "overall": "This wallet has active onchain momentum. Pause before every signature.",
    "blessing": "The blessing comes from movement: this wallet can discover new paths before they become obvious.",
    "caution": "The caution is moderation. Over-chasing every new token can weaken the protection line.",
    "trading_luck": 5,
    "defi_luck": 4,
    "growth_luck": 3,
    "protection_luck": 2,
    "misfortune_luck": 4,
    "lucky_action": "Avoid unknown token and NFT links. Watch Mantle DeFi flows from a distance.",
    "golden_words": "Good fortune follows active wallets, but every signature reshapes the palm lines.",
    "sections": [
      {
        "label": "Wish",
        "text": "The wish can move forward if you keep the Explorer pattern simple and avoid rushed signatures."
      },
      {
        "label": "Business",
        "text": "Do not expect easy profit today. Improve the setup first, then let the opportunity return on better terms."
      },
      {
        "label": "Health",
        "text": "Protection luck is stable enough for Middle Blessing potential. Keep gratitude, patience, and careful signing."
      }
    ],
    "ritual_steps": [
      "Before signing, read the domain, contract prompt, and wallet simulation one more time.",
      "Keep a small watchlist of Mantle DeFi and mETH-related flows instead of reacting to every token.",
      "End each session by ignoring unexpected token or NFT links unless they come from a trusted source."
    ],
    "deep_reading": [
      "Data layer: this reading uses live SurfAI wallet signals...",
      "Personality layer: the wallet behaves like a growing active Explorer..."
    ]
  },
  "numerology": {
    "wallet_number": 5,
    "type": "Explorer",
    "source": "wallet_address_hex"
  },
  "five_elements": {
    "wood": "Strong",
    "fire": "Medium",
    "earth": "Weak",
    "metal": "Medium",
    "water": "Strong"
  },
  "palm": {
    "wealth_line": 42,
    "adventure_line": 81,
    "protection_line": 36,
    "defi_wisdom_line": 68,
    "nft_sense_line": 55,
    "misfortune_line": 72
  },
  "omens": {
    "suspicious_token_exposure": "High",
    "dust_attack_symptoms": "Detected",
    "bot_like_activity": "Medium",
    "hack_exposure_risk": "Medium"
  },
  "agent_plan": {
    "agent_posture": "Curious DeFi Reader",
    "mantle_note": "Lucky research path: Curious DeFi Reader. Learning prompts only.",
    "actions": [
      {
        "protocol": "Agni Finance",
        "strategy": "Explore",
        "title": "Explore how Agni Finance explains Mantle liquidity pools",
        "why": "defi_protocol_count=4 suggests doc reading fits this wallet",
        "step": "Read Agni Finance docs on pool types and risk labels. Do not execute swaps, LP, allocations, or trades from this omikuji.",
        "research_prompt": "Compare pool docs, fee flow diagrams, and official FAQ pages"
      }
    ]
  },
  "share_url": "https://mantle-ark-oracle.vercel.app/omikuji?addr=0x3ea2c9bad429589c94cc4ee3786fb04f0391c3f2"
}
```

---

### `POST /api/capability/compatibility`

Generate compatibility omikuji for two wallets.

Request:

```json
{
  "walletA": "0x1111111111111111111111111111111111111111",
  "walletB": "0x2222222222222222222222222222222222222222"
}
```

Alternative keys are also supported:

```json
{
  "wallet_a": "0x1111111111111111111111111111111111111111",
  "wallet_b": "0x2222222222222222222222222222222222222222"
}
```

Trimmed response example:

```json
{
  "wallet_a": {
    "wallet": "0x1111111111111111111111111111111111111111",
    "observed": { "source": "surfai" },
    "omikuji": { "rank": "中吉" },
    "inferred": { "archetype": "Airdrop Fox" }
  },
  "wallet_b": {
    "wallet": "0x2222222222222222222222222222222222222222",
    "observed": { "source": "surfai" },
    "omikuji": { "rank": "吉" },
    "inferred": { "archetype": "Stable Turtle" }
  },
  "score": 84,
  "rank": "大吉",
  "rank_en": "Great Blessing",
  "relationship": "Adventurer x Guardian",
  "pair_diagnosis": "Great Blessing Pair Omikuji",
  "summary": "Great Blessing Pair Omikuji: Adventurer x Guardian...",
  "resonance_line": "Wallet A has the stronger adventure line...",
  "conflict_line": "If both wallets touch unknown contracts or suspicious tokens at the same time...",
  "this_month": "Pair luck is strong this month. Clear role sharing improves the reading.",
  "next_month": "The resonance line should remain next month if both wallets keep clean protection habits.",
  "golden_words": "When exploration and protection meet, good fortune has room to grow.",
  "evidence": ["Risk rhythm match: 82%"],
  "safety": { "disclaimer": "..." }
}
```

---

### `POST /api/record-fate`

Mock or future Mantle verification endpoint.

Request:

```json
{
  "wallet": "0x3ea2c9bad429589c94cc4ee3786fb04f0391c3f2",
  "omikujiNumber": "OMI-4821",
  "rank": "中吉",
  "archetype": "DeFi Owl",
  "score": 72
}
```

Response example:

```json
{
  "ok": true,
  "mode": "mock-recorder",
  "message": "Fate record prepared. Replace mock-recorder with a Mantle contract call after deployment.",
  "diagnosis_hash": "0x...",
  "explorer_url": null,
  "record": {
    "wallet": "0x3ea2c9bad429589c94cc4ee3786fb04f0391c3f2",
    "omikujiNumber": "OMI-4821",
    "rank": "中吉",
    "archetype": "DeFi Owl",
    "score": 72,
    "hash": "0x...",
    "timestamp": 1781098277847,
    "explorer_url": null
  }
}
```

---

## Pages

```txt
/
```

Home page. Enter wallet address.

```txt
/omikuji?addr=0x...
```

Main omikuji card page.

```txt
/compatibility
```

Two-wallet compatibility omikuji.

```txt
/agent-guide
```

Capability guide for agents, Minds, or developers.

---

## Tech Stack

* Next.js
* TypeScript
* Tailwind CSS
* Vercel
* Server-side SurfAI API adapter
* Deterministic mock fallback
* Mock recorder endpoint
* Mantle recorder contract skeleton

---

## Environment Variables

Create `.env.local` for local development.

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
SURF_API_KEY=
SURF_API_BASE_URL=https://api.asksurf.ai/gateway
SURF_CHAINS=ethereum,base,arbitrum
```

For production on Vercel:

```env
NEXT_PUBLIC_APP_URL=https://mantle-ark-oracle.vercel.app
SURF_API_KEY=your_surf_api_key
SURF_API_BASE_URL=https://api.asksurf.ai/gateway
SURF_CHAINS=ethereum,base,arbitrum
```

Important:

```txt
Do not use NEXT_PUBLIC_SURF_API_KEY.
```

`NEXT_PUBLIC_` variables are exposed to the browser. The SurfAI API key must stay server-side only.

---

## Local Development

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

Build:

```bash
npm run build
```

---

## Vercel Deployment

Recommended Vercel settings:

```txt
Framework Preset: Next.js
Install Command: npm ci --no-audit --no-fund
Build Command: npm run build
Output Directory: empty
Node.js Version: 20.x
```

Do not use:

```bash
npm ci --no-audit --no-fund --omit=optional
```

Next.js may require optional SWC packages during build.

---

## Safety and Privacy

Mantle Ark Omikuji only summarizes public onchain signals.

**DeFi suggestions are learning prompts, not execution instructions.**

**This app does not recommend swaps, LP positions, allocations, buying, or selling.**

It does not:

* identify the real-world wallet owner
* accuse wallets of crimes
* claim a wallet is hacked
* claim a wallet is a bot
* provide financial advice
* predict token prices
* recommend buying or selling assets

Safe interpretation examples:

```txt
Bot-like Activity: Medium
Suspicious Token Exposure: High
Hack Exposure Risk: Medium
Targeted-like Exposure: Possible
```

Unsafe interpretations are avoided:

```txt
This wallet is a scammer.
This wallet is hacked.
This person owns this address.
Buy this token.
```

---

## Hackathon Positioning

Mantle Ark Omikuji is designed for:

```txt
Consumer & Viral DApps
```

Why it fits:

* simple wallet-address input
* instantly understandable output
* shareable fortune card
* Japanese omikuji theme
* monthly replay loop
* compatibility feature
* server-side SurfAI wallet adapter with deterministic fallback
* Mantle-ready verification hash and recorder contract skeleton

Judging alignment:

| Criterion | Fit |
| --------- | --- |
| Technical | Next.js app, typed API routes, SurfAI adapter, deterministic fallback, recorder contract skeleton |
| Ecosystem fit | Built around Mantle hackathon positioning, Mantle DeFi language, and future Mantle verification |
| Business potential | Consumer-friendly wallet identity and share loop without requiring trading execution |
| Innovation | Japanese omikuji + onchain palm reading turns wallet data into a memorable social object |
| User experience | One wallet address input, no wallet connection required, downloadable PNG, X share text |

Core pitch:

```txt
Mantle Ark Omikuji reads wallet transactions like onchain palm lines and turns public wallet behavior into a Japanese omikuji-style AI fortune card.
```

---

## Future Improvements

Already implemented in the MVP:

* Wallet omikuji card
* Pair compatibility omikuji
* Server-side SurfAI adapter
* Deterministic mock fallback
* Shareable PNG card download
* X share text generator
* Mock fate recorder response
* Mantle recorder contract skeleton

Planned features:

* Real Mantle onchain hash recording
* Better SurfAI field mapping
* Improved suspicious token detection
* Monthly fortune history
* More omikuji text variations
* More Japanese-style visual design
* Compatibility card sharing

---

## Disclaimer

Mantle Ark Omikuji is an entertainment and educational consumer AI application.

The fortune card is based on public onchain behavior signals and deterministic interpretation rules. It is not financial, legal, security, or medical advice. It does not identify real-world wallet owners or prove malicious activity.
