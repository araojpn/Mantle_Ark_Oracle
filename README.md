# Mantle Ark Oracle

SurfAI-ready onchain personality and compatibility Capability for consumer AI.

Mantle Ark Oracle turns any public Mantle wallet into a safe, shareable AI personality card. Users only paste a wallet address. The app separates observed onchain-style signals from AI-style interpretation, then returns a viral card URL and compatibility profile.

## Core concept

Wallet address  
→ SurfAI-ready wallet behavior adapter  
→ observed signals  
→ personality inference  
→ shareable card  
→ optional Mantle diagnosis hash record

## MVP features

- Wallet address input only
- AI-style wallet personality card
- Two-wallet compatibility diagnosis
- Capability-style JSON API
- `/agent-guide` for other agents/Minds
- PNG card download
- X share intent
- Safe fallback mock data for stable demos
- Optional Mantle recorder contract stub

## Safety model

- Observed data and inferred interpretation are separated.
- The app does not identify a real person.
- The app does not provide financial advice.
- The output is entertainment based on public wallet behavior.

## Tech stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Vercel-ready
- SurfAI adapter boundary in `lib/surf.ts`
- Minimal Solidity recorder in `contracts/MantleArkRecorder.sol`

## Run locally

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Environment variables

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
SURF_API_KEY=
```

`SURF_API_KEY` is optional in the MVP. If it is missing, the app uses deterministic mock wallet signals so the demo never breaks.

## Main routes

```txt
/                         Home
/tarot?addr=0x...          Personality card
/compatibility             Wallet compatibility
/agent-guide               Agent/Capability guide
```

## Capability API

### Read one wallet

```bash
curl -X POST http://localhost:3000/api/capability/read-wallet \
  -H "Content-Type: application/json" \
  -d '{"wallet":"0x8ba1f109551bd432803012645ac136ddd64dba72"}'
```

### Check compatibility

```bash
curl -X POST http://localhost:3000/api/capability/compatibility \
  -H "Content-Type: application/json" \
  -d '{"wallet_a":"0x8ba1f109551bd432803012645ac136ddd64dba72","wallet_b":"0x742d35cc6634c0532925a3b844bc454e4438f44e"}'
```

### Record fate mock

```bash
curl -X POST http://localhost:3000/api/record-fate \
  -H "Content-Type: application/json" \
  -d '{"wallet":"0x8ba1f109551bd432803012645ac136ddd64dba72","archetype":"Airdrop Fox","score":81}'
```

## SurfAI integration point

Edit only this file later:

```txt
lib/surf.ts
```

Map the real SurfAI response into:

```ts
type WalletObserved = {
  tx_count: number;
  wallet_age_days: number;
  token_count: number;
  nft_count: number;
  stablecoin_ratio: number;
  volatile_token_ratio: number;
  defi_protocol_count: number;
  chain_count: number;
  days_since_last_tx: number;
  net_worth_usd: number;
};
```

## Demo pitch

Mantle Ark Oracle is not just a tarot website. It is a reusable SurfAI-ready Capability that turns public wallet behavior into a safe, viral, and verifiable consumer AI experience on Mantle.

## Hackathon track

Primary: Consumer & Viral DApps  
Secondary story: AI Capability / Agent-readable API / optional Mantle verification
