#!/usr/bin/env python3
from pathlib import Path
import re

ROOT = Path.cwd()

def read(path):
    p = ROOT / path
    if not p.exists():
        print(f"[SKIP] {path} not found")
        return None
    return p.read_text(encoding="utf-8")

def write(path, text):
    p = ROOT / path
    bak = p.with_suffix(p.suffix + ".bak")
    if not bak.exists():
        bak.write_text(p.read_text(encoding="utf-8"), encoding="utf-8")
    p.write_text(text, encoding="utf-8")
    print(f"[OK] {path}")

def sub(text, pattern, repl, label):
    new, n = re.subn(pattern, repl, text, flags=re.S)
    print(f"  - {label}: {n}")
    return new

# lib/types.ts
text = read("lib/types.ts")
if text:
    text = sub(
        text,
        r"export type FortuneRank\s*=\s*(?:\n\s*\| '[^']+')+\s*;",
        """export type FortuneRank =
  | 'Great Blessing'
  | 'Blessing'
  | 'Middle Blessing'
  | 'Small Blessing'
  | 'Future Blessing'
  | 'Caution'
  | 'Great Caution';""",
        "FortuneRank union"
    )
    write("lib/types.ts", text)

# lib/omikuji.ts
text = read("lib/omikuji.ts")
if text:
    text = sub(
        text,
        r"const RANK_EN: Record<FortuneRank, string> = \{.*?\};",
        """const RANK_EN: Record<FortuneRank, string> = {
  'Great Blessing': 'Great Blessing',
  'Blessing': 'Blessing',
  'Middle Blessing': 'Middle Blessing',
  'Small Blessing': 'Small Blessing',
  'Future Blessing': 'Future Blessing',
  'Caution': 'Caution',
  'Great Caution': 'Great Caution'
};""",
        "RANK_EN"
    )
    text = sub(
        text,
        r"export function rankFromScore\(score: number\): FortuneRank \{.*?\n\}",
        """export function rankFromScore(score: number): FortuneRank {
  if (score >= 86) return 'Great Blessing';
  if (score >= 71) return 'Blessing';
  if (score >= 56) return 'Middle Blessing';
  if (score >= 41) return 'Small Blessing';
  if (score >= 26) return 'Future Blessing';
  if (score >= 11) return 'Caution';
  return 'Great Caution';
}""",
        "rankFromScore"
    )
    text = text.replace("rank === 'Curse' || rank === 'Great Curse'", "rank === 'Caution' || rank === 'Great Caution'")
    text = text.replace("Profit can grow through patience, not display. Keep capital paths simple and avoid unnecessary contract touches.", "Steady fortune grows through patience, not display. Keep capital paths simple and avoid unnecessary contract touches.")
    text = text.replace(
        "const health = security.level === 'High' || security.level === 'Critical'\n    ? 'Wallet health needs attention. Treat suspicious exposure seriously and clean up risky permissions.'\n    : `Wallet health is stable enough for ${nextMonthRank} potential. Keep gratitude, patience, and careful signing.`;",
        "const protection = security.level === 'High' || security.level === 'Critical'\n    ? 'Protection luck needs attention. Treat suspicious exposure seriously and clean up risky permissions.'\n    : `Protection luck is stable enough for ${nextMonthRank} potential. Keep gratitude, patience, and careful signing.`;"
    )
    text = text.replace("{ label: 'Health', text: health }", "{ label: 'Protection', text: protection }")
    # last cleanup
    text = text.replace("Great Curse", "Great Caution").replace("Curse", "Caution").replace("Great Cautione", "Great Caution")
    write("lib/omikuji.ts", text)

# compatibility if present
for path in ["lib/compatibility.ts", "lib/diagnosis.ts"]:
    text = read(path)
    if text:
        text = text.replace("Great Curse", "Great Caution").replace("Curse", "Caution").replace("Great Cautione", "Great Caution")
        write(path, text)

# app/page.tsx
text = read("app/page.tsx")
if text:
    text = text.replace("Draw an AI omikuji from your wallet number.", "Draw an AI onchain omikuji from your wallet.")
    text = text.replace(
        "Paste a public wallet address. Mantle Ark Omikuji draws a paper-style AI fortune:\n          blessing rank, wallet number, short omikuji sections, risk omens, and monthly luck.",
        "Paste a public wallet address. Mantle Ark Omikuji reads wallet transactions like onchain palm lines and draws a Japanese-style AI fortune:\n          blessing rank, wallet number, omikuji sections, risk omens, and monthly luck."
    )
    write("app/page.tsx", text)

# app/components text cleanup
for base in ["app", "components"]:
    b = ROOT / base
    if b.exists():
        for p in b.rglob("*"):
            if p.suffix not in [".ts", ".tsx", ".mdx"]:
                continue
            old = p.read_text(encoding="utf-8")
            text = old
            for a, z in {
                "AI OMIKUJI RANK": "AI Onchain Omikuji Rank",
                "Wallet Reading": "Onchain Palm Reading",
                "Omens": "Risk Omens",
                "Notes": "Observed Onchain Signs",
                "[Health]": "[Protection]",
                "Wallet health needs attention.": "Protection luck needs attention.",
                "Profit can grow": "Steady fortune grows",
                "Great Curse": "Great Caution",
                "Curse": "Caution",
            }.items():
                text = text.replace(a, z)
            text = text.replace("Great Cautione", "Great Caution")
            if text != old:
                bak = p.with_suffix(p.suffix + ".bak")
                if not bak.exists():
                    bak.write_text(old, encoding="utf-8")
                p.write_text(text, encoding="utf-8")
                print(f"[OK] {p.relative_to(ROOT)}")

# README.md
text = read("README.md")
if text:
    block = """Fortune rank order:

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
| 大凶 | Great Caution | Rare strong warning |"""
    text = sub(text, r"Fortune ranks:\n\n\| Rank\s*\| Meaning\s*\|.*?\n---", block + "\n\n---", "README rank table")
    if "Fortune rank order:" not in text and "Fortune ranks:" in text:
        text = text.replace("Fortune ranks:", block)
    text = text.replace("Great Curse", "Great Caution").replace("Curse", "Caution").replace("Great Cautione", "Great Caution")
    text = text.replace('"rank": "Great Blessing"', '"rank": "大吉"')
    text = text.replace('"rank": "Middle Blessing"', '"rank": "中吉"')
    text = text.replace('"rank": "Small Blessing"', '"rank": "小吉"')
    text = text.replace('"rank": "Blessing"', '"rank": "吉"')
    text = text.replace('"rank": "Future Blessing"', '"rank": "末吉"')
    text = text.replace('"rank": "Caution"', '"rank": "凶"')
    text = text.replace('"rank": "Great Caution"', '"rank": "大凶"')
    text = text.replace("Pair Rank: Great Blessing", "Pair Rank: 大吉 / Great Blessing")
    text = text.replace("Pair Rank: Blessing", "Pair Rank: 吉 / Blessing")
    text = text.replace("Pair Rank: Middle Blessing", "Pair Rank: 中吉 / Middle Blessing")
    write("README.md", text)

print("\nNext:")
print("npm run build")
print("grep -R \"Great Curse\\|[^A-Za-z]Curse\\|Profit can grow\\|Wallet health\\|label: 'Health'\" -n lib app components README.md || true")
