# Mantle Ark Omikuji

AI Onchain Fortune & Wallet Palm Reading for public wallets.

Mantle Ark Omikuji turns any public wallet into a Japanese omikuji-style AI fortune card. SurfAI analyzes public wallet behavior such as token holdings, transfers, DeFi usage, NFT activity, and suspicious token exposure. The app reads wallet transactions like onchain palm lines and generates blessing rank, monthly fortune, onchain birthday, numerology, zodiac, five-element balance, risk omens, and compatibility.

## Core flow

```txt
wallet address
→ SurfAI-ready wallet behavior analysis
→ onchain birthday
→ numerology / zodiac / five elements
→ wallet palm lines
→ omikuji rank
→ this month / next month fortune
→ shareable card
```

## Pages

```txt
/                     Wallet input
/tarot?addr=0x...     Omikuji card
/compatibility        2-wallet compatibility omikuji
/agent-guide          Capability API guide
```

## API

```txt
POST /api/capability/read-wallet
POST /api/capability/compatibility
POST /api/record-fate
```

## SurfAI integration

The app is SurfAI-ready and uses server-side environment variables only. The API key is never exposed to the browser.

Required environment variables:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
SURF_API_KEY=
SURF_API_BASE_URL=https://api.asksurf.ai/gateway
SURF_CHAINS=ethereum,base,arbitrum
```

If SurfAI is unavailable or a chain is unsupported, the app falls back to deterministic mock signals so the demo remains stable.

## Safety

Mantle Ark Omikuji summarizes public onchain signals only. It does not identify real-world wallet owners, accuse wallets of crimes, predict asset prices, or provide financial advice. Bot-like, suspicious-token, and hack-exposure values are omens/risk signals, not accusations.

## Local development

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Production on Vercel

Recommended settings:

```txt
Node.js Version: 20.x
Install Command: npm ci --no-audit --no-fund --omit=optional
Build Command: npm run build
```

Set these in Vercel Environment Variables:

```env
NEXT_PUBLIC_APP_URL=https://your-vercel-domain.vercel.app
SURF_API_KEY=your_surf_api_key
SURF_API_BASE_URL=https://api.asksurf.ai/gateway
SURF_CHAINS=ethereum,base,arbitrum
```

Do not use `NEXT_PUBLIC_SURF_API_KEY`.

## Hackathon pitch

Mantle Ark Omikuji is a Consumer & Viral DApp that turns unreadable wallet behavior into a fun Japanese omikuji-style AI fortune. It combines SurfAI wallet intelligence with onchain palm reading, monthly fortune, risk omens, and pair compatibility.
