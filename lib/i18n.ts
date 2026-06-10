export type Locale = 'ja' | 'en';

export const LOCALE_STORAGE_KEY = 'mantle-ark-locale';

export function formatBilingualLabel(label: string, locale: Locale): string {
  if (!label.includes(' / ')) return label;
  const [en, ja] = label.split(' / ');
  return locale === 'ja' ? ja.trim() : en.trim();
}

const ja = {
  headerTagline: 'アドレスを貼るだけ',
  home: {
    badge: 'マニュアル不要 · 貼るだけおみくじ',
    titleLine1: 'ウォレットアドレスで',
    titleHighlight: 'AIおみくじ',
    titleLine2: 'を引く',
    intro1:
      'Mantle Ark Omikuji は、公開ウォレットの取引履歴を「オンチェーンの手相」とみなし、日本のおみくじ形式で運勢を表示する Web アプリです。やることは',
    intro1Bold: 'アドレスを1つ貼ってボタンを押す',
    intro1End: 'だけ。ログイン・ウォレット接続・ネットワーク切替は不要です。',
    intro2:
      '読み取るのは誰でも見られる公開データのみ。秘密鍵や署名は求めません。結果はエンタメと学習ヒントであり、売買や資産配分の助言ではありません。',
    addressHelpTitle: 'アドレスのコピー方法',
    addressHelpSubtitle: '初めてでも迷わないよう、よく使う場所からの取り方をまとめました',
    addressHelp: [
      { title: 'MetaMask', steps: '右上アイコン → アカウント詳細 → コピー' },
      { title: 'Etherscan / Explorer', steps: 'ウォレットページ上部のアドレス（0x...）をクリックしてコピー' },
      { title: '他のウォレット', steps: '受信画面や設定の「アドレスをコピー」で同じ 0x 形式が使えます' }
    ],
    steps: [
      {
        title: 'アドレスを貼る',
        body: 'MetaMask の「アカウント詳細 → コピー」や Etherscan のアドレス欄から 0x... をコピーして貼り付け。ウォレット接続・署名は一切不要です。'
      },
      {
        title: 'AIが手相を読む',
        body: 'SurfAI が公開オンチェーンデータ（送金履歴・保有トークン・DeFi 利用・リスクラベル）を読み取り、ウォレットの「癖」を手相のように解釈します。'
      },
      {
        title: 'おみくじが届く',
        body: '大吉〜大凶の御神籤、願望・商売などの全文、リスクの兆し、Mantle 学習ルートが1枚のカードに。PNG保存や X 共有もその場でできます。'
      }
    ],
    youGetTitle: 'おみくじに含まれるもの',
    youGetSubtitle: 'ボタンを押すと、次の内容がまとめて表示されます',
    youGet: [
      { title: '御神籤 / 吉凶', desc: '大吉〜大凶のランクと、願望・商売・旅行など日本式のおみくじ全文。' },
      { title: 'リスクの兆し', desc: 'スパムトークン・Bot-like などを「お告げ」として表示。断定や投資助言ではありません。' },
      { title: 'Mantle 学習ルート', desc: 'Merchant Moe・Agni・Lendle などのドキュメント学習のヒント。取引指示は出しません。' }
    ],
    faqTitle: 'よくある不安への回答',
    faq: [
      { q: 'ウォレット接続が必要？', a: 'いいえ。アドレス文字列のコピーだけで動きます。' },
      { q: '自分の資産が動く？', a: 'いいえ。読み取り専用の公開データのみ使います。' },
      { q: '投資アドバイス？', a: 'いいえ。おみくじと学習ヒントのエンタメです。' },
      { q: '何も入力しなくていい？', a: '空欄のまま「おみくじを引く」でデモ用アドレスが使われます。' },
      { q: '同じアドレスは毎回同じ結果？', a: 'はい。アドレスから決定的におみくじが引かれます（再現性あり）。' },
      { q: 'Mantle 以外のチェーンも？', a: 'Ethereum・Base・Arbitrum など複数チェーンの公開データを参照します。' }
    ],
    demoPrefix: '結果のイメージは',
    demoLink: 'デモおみくじを見る',
    demoSuffix: 'から確認できます'
  },
  walletInput: {
    stepLabel: 'Step 1 — ここだけ',
    title: 'ウォレットアドレスを貼り付け',
    subtitle: '接続不要 · 秘密鍵不要 · 公開アドレスだけでOK',
    placeholder: '0x... をここに貼り付け（空欄ならデモ）',
    submit: 'おみくじを引く',
    submitting: 'おみくじ抽選中…',
    error: '0x から始まる40文字のウォレットアドレスを入力してください。空欄のままならデモ用アドレスで占います。',
    tryDemo: 'まずはデモアドレスで試す →',
    enterHint: 'Enter キーでも抽選できます'
  },
  omikuji: {
    backLink: '← 別のアドレスでおみくじを引く',
    analyzed: '分析対象:'
  },
  card: {
    flowTitle: 'AIおみくじの流れ',
    flowSteps: ['SurfAI分析', 'リスクの兆し', 'Mantle学習ルート'],
    omikujiLabel: '御神籤',
    walletNumber: '番号',
    researchTitle: 'Mantle DeFi 学習ルート',
    researchNote: '学習プロンプトのみ — Explore, Learn, Observe, Review, Compare。取引指示ではありません。',
    monthlyTitle: '月運',
    thisMonth: '今月',
    nextMonth: '来月',
    blessing: '吉文',
    caution: '注意',
    paperTitle: 'おみくじ',
    palmTitle: '手相',
    pattern: 'タイプ',
    element: '五行',
    source: 'データ源',
    spirit: 'ウォレットの気',
    wealth: '財運線',
    defiWisdom: 'DeFi知恵線',
    misfortune: '凶線',
    riskTitle: '兆し',
    securityOmen: '守護のお告げ',
    riskOmen: 'リスクのお告げ',
    suspiciousToken: '不審トークン露出',
    hackExposure: 'ハック露出',
    botLike: 'Bot-like活動',
    footerNote: 'DeFiルートは学習プロンプトのみ。スワップ・LP・配分の推奨はありません。',
    shareX: 'Xで共有',
    savePng: 'おみくじカードを保存 (PNG)',
    savingPng: 'PNG保存中…',
    shareTweet: (rankJp: string, number: string) =>
      `御神籤：${rankJp} — Mantle Ark Omikuji ${number}。学習ルートのみ、取引助言ではありません。 #MantleAIHackathon`,
    why: '理由',
    learn: '学び方',
    research: '調べること',
    disclaimer:
      'このおみくじは公開オンチェーンデータのみを要約します。実在の所有者の特定、犯罪の断定、価格予測、金融助言は行いません。'
  },
  loading: {
    agentRunning: 'AIエージェント実行中',
    agentFlow: '分析 → リスクの兆し → 学習ルート',
    thinking: 'おみくじ抽選中…',
    pipeline: 'SURFAI → おみくじ → MANTLE DEFI',
    steps: [
      { label: 'SurfAI分析', detail: '送金・トークン・DeFiプロトコルを読み取り中…' },
      { label: 'リスク判定', detail: '不審トークン・承認・ハック露出をスコアリング中…' },
      { label: 'おみくじ抽選', detail: '手相ラインから吉凶とウォレット番号を算出中…' },
      { label: 'Mantle学習ルート', detail: 'Lendle・Merchant Moe・Agni・mETH の学習ヒントを準備中…' }
    ],
    footer: '公開ウォレットデータのみ。金融助言ではありません。'
  },
  agentGuide: {
    eyebrow: 'エージェントガイド',
    title: 'Mantle Ark Omikuji 機能',
    intro:
      'Mantle Ark Omikuji は、SurfAI で公開ウォレットを分析し、リスクの兆しを読み、日本式おみくじを引き、Mantle DeFi の学習ルート（ラッキーリサーチパス）を返す AI おみくじエージェントです。学習プロンプトのみで、取引指示は出しません。',
    flowTitle: 'おみくじの流れ',
    flowBody: 'SurfAI分析 → リスクの兆し → おみくじ抽選 → Mantle学習ルート',
    flowNote:
      'DeFi提案は学習プロンプトのみ。スワップ・LP・配分・売買の指示はありません。',
    capabilityTitle: '機能: ウォレットおみくじ読取',
    responseTitle: 'レスポンス形式',
    safetyTitle: '安全性',
    safetyItems: [
      '公開ウォレットシグナルのみ。',
      '実在の所有者の特定はしません。',
      'リスクの兆しはソフトな表現 — 断定ではありません。',
      'DeFiルートは Explore / Learn / Observe / Review / Compare のみ。',
      '金融助言や価格予測はしません。'
    ]
  }
};

const en: TranslationDict = {
  headerTagline: 'Paste address only',
  home: {
    badge: 'No manual needed · Paste & draw',
    titleLine1: 'Draw an',
    titleHighlight: 'AI omikuji',
    titleLine2: 'from your wallet address',
    intro1:
      'Mantle Ark Omikuji treats public wallet history as onchain palm lines and shows your fortune in Japanese omikuji style. All you do is',
    intro1Bold: 'paste one address and press the button',
    intro1End: '. No login, wallet connection, or network switch required.',
    intro2:
      'Only publicly visible data is read. No private keys or signatures. Results are entertainment and learning hints — not buy/sell or allocation advice.',
    addressHelpTitle: 'How to copy your address',
    addressHelpSubtitle: 'Quick paths from common wallets and explorers',
    addressHelp: [
      { title: 'MetaMask', steps: 'Account menu → Account details → Copy' },
      { title: 'Etherscan / Explorer', steps: 'Click the 0x... address at the top of the wallet page' },
      { title: 'Other wallets', steps: 'Use Receive or Settings → Copy address (same 0x format)' }
    ],
    steps: [
      {
        title: 'Paste address',
        body: 'Copy 0x... from MetaMask account details or a block explorer. No wallet connect or signature needed.'
      },
      {
        title: 'AI reads palm lines',
        body: 'SurfAI reads public onchain data (transfers, tokens, DeFi usage, risk labels) and interprets wallet habits like palm lines.'
      },
      {
        title: 'Get your omikuji',
        body: 'Great Blessing to Great Caution, full paper sections, risk omens, and Mantle learning paths on one card. Save PNG or share on X.'
      }
    ],
    youGetTitle: 'What your omikuji includes',
    youGetSubtitle: 'One click shows all of the following',
    youGet: [
      { title: 'Fortune rank', desc: 'Great Blessing through Great Caution plus full Japanese-style sections (wish, business, travel, etc.).' },
      { title: 'Risk omens', desc: 'Spam tokens, bot-like activity, and similar signals as soft warnings — not accusations or investment advice.' },
      { title: 'Mantle learning paths', desc: 'Doc-study hints for Merchant Moe, Agni, Lendle, and more. No trade instructions.' }
    ],
    faqTitle: 'Common questions',
    faq: [
      { q: 'Wallet connection required?', a: 'No. Copy-paste the address string only.' },
      { q: 'Will my assets move?', a: 'No. Read-only public data only.' },
      { q: 'Investment advice?', a: 'No. Entertainment and learning hints.' },
      { q: 'Can I leave the field empty?', a: 'Yes. Submit empty to use the demo address.' },
      { q: 'Same address, same result?', a: 'Yes. Omikuji is deterministic from the address.' },
      { q: 'Chains besides Mantle?', a: 'Ethereum, Base, Arbitrum, and other configured chains.' }
    ],
    demoPrefix: 'Preview a sample result:',
    demoLink: 'View demo omikuji',
    demoSuffix: ''
  },
  walletInput: {
    stepLabel: 'Step 1 — Only this',
    title: 'Paste your wallet address',
    subtitle: 'No connect · No private key · Public address only',
    placeholder: 'Paste 0x... here (empty = demo)',
    submit: 'Draw omikuji',
    submitting: 'Drawing omikuji…',
    error: 'Enter a 40-character wallet address starting with 0x. Leave empty to use the demo address.',
    tryDemo: 'Try the demo address first →',
    enterHint: 'Press Enter to draw'
  },
  omikuji: {
    backLink: '← Draw omikuji with another address',
    analyzed: 'Analyzing:'
  },
  card: {
    flowTitle: 'AI Omikuji Flow',
    flowSteps: ['SurfAI Analyze', 'Risk Omens', 'Mantle DeFi Research'],
    omikujiLabel: 'Omikuji',
    walletNumber: 'No.',
    researchTitle: 'Mantle DeFi Lucky Research Path',
    researchNote: 'Learning prompts only — Explore, Learn, Observe, Review, Compare. Not execution instructions.',
    monthlyTitle: 'Monthly Fortune',
    thisMonth: 'This month',
    nextMonth: 'Next month',
    blessing: 'Blessing',
    caution: 'Caution',
    paperTitle: 'Paper Fortune',
    palmTitle: 'Palm Reading',
    pattern: 'Pattern',
    element: 'Element',
    source: 'Source',
    spirit: 'Spirit',
    wealth: 'Wealth',
    defiWisdom: 'DeFi Wisdom',
    misfortune: 'Misfortune',
    riskTitle: 'Risk Omens',
    securityOmen: 'Security Omen',
    riskOmen: 'Risk Omen',
    suspiciousToken: 'Suspicious Token Exposure',
    hackExposure: 'Hack Exposure',
    botLike: 'Bot-like Activity',
    footerNote: 'DeFi paths are learning prompts only. No swaps, LP, or allocations recommended.',
    shareX: 'Share on X',
    savePng: 'Save Fortune Card (PNG)',
    savingPng: 'Saving PNG…',
    shareTweet: (rankJp: string, number: string) =>
      `Omikuji: ${rankJp} — Mantle Ark Omikuji ${number}. Lucky research, not trade advice. #MantleAIHackathon`,
    why: 'Why',
    learn: 'Learn',
    research: 'Research',
    disclaimer:
      'This omikuji summarizes public onchain signals only. It does not identify owners, accuse wallets, predict prices, or provide financial advice.'
  },
  loading: {
    agentRunning: 'AI Agent Running',
    agentFlow: 'Analyze → Risk Omens → Research',
    thinking: 'Agent Thinking…',
    pipeline: 'SURFAI → OMIKUJI → MANTLE DEFI',
    steps: [
      { label: 'SurfAI Analyze', detail: 'Reading wallet transfers, tokens, and DeFi protocols…' },
      { label: 'Risk Judge', detail: 'Scoring suspicious tokens, approvals, and hack exposure…' },
      { label: 'Omikuji Draw', detail: 'Mapping palm lines to fortune rank and wallet number…' },
      { label: 'Mantle DeFi Research', detail: 'Gathering Lendle, Merchant Moe, Agni, and mETH learning paths…' }
    ],
    footer: 'Public wallet signals only. Not financial advice.'
  },
  agentGuide: {
    eyebrow: 'Agent Guide',
    title: 'Mantle Ark Omikuji Capability',
    intro:
      'Mantle Ark Omikuji is an AI omikuji agent that analyzes a public wallet with SurfAI, reads risk omens, draws a Japanese fortune, and returns Mantle DeFi lucky research paths — learning prompts only, not trade instructions.',
    flowTitle: 'Omikuji flow',
    flowBody: 'SurfAI Analyze → Risk Omens → Omikuji Draw → Mantle DeFi Research',
    flowNote: 'DeFi suggestions are learning prompts, not execution instructions. No swaps, LP, allocations, buying, or selling.',
    capabilityTitle: 'Capability: read wallet omikuji',
    responseTitle: 'Response shape',
    safetyTitle: 'Safety',
    safetyItems: [
      'Public wallet signals only.',
      'No real-world owner identification.',
      'Risk omens use soft language — not accusations.',
      'DeFi paths are Explore / Learn / Observe / Review / Compare only.',
      'No financial advice or price prediction.'
    ]
  }
};

export type TranslationDict = typeof ja;

export const translations: Record<Locale, TranslationDict> = { ja, en };