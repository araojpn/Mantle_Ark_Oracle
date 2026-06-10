import { WalletInput } from '@/components/WalletInput';
import { Header } from '@/components/Header';

const STEPS = [
  {
    num: '1',
    title: 'アドレスを貼る',
    body: 'MetaMask の「アカウント詳細 → コピー」や Etherscan のアドレス欄から 0x... をコピーして貼り付け。ウォレット接続・署名は一切不要です。'
  },
  {
    num: '2',
    title: 'AIが手相を読む',
    body: 'SurfAI が公開オンチェーンデータ（送金履歴・保有トークン・DeFi 利用・リスクラベル）を読み取り、ウォレットの「癖」を手相のように解釈します。'
  },
  {
    num: '3',
    title: 'おみくじが届く',
    body: '大吉〜大凶の御神籤、願望・商売などの全文、リスクの兆し、Mantle 学習ルートが1枚のカードに。PNG保存や X 共有もその場でできます。'
  }
] as const;

const ADDRESS_HELP = [
  {
    title: 'MetaMask',
    steps: '右上アイコン → アカウント詳細 → コピー'
  },
  {
    title: 'Etherscan / Explorer',
    steps: 'ウォレットページ上部のアドレス（0x...）をクリックしてコピー'
  },
  {
    title: '他のウォレット',
    steps: '受信画面や設定の「アドレスをコピー」で同じ 0x 形式が使えます'
  }
] as const;

const YOU_GET = [
  {
    title: '御神籤 / 吉凶',
    desc: '大吉〜大凶のランクと、願望・商売・旅行など日本式のおみくじ全文。'
  },
  {
    title: 'リスクの兆し',
    desc: 'スパムトークン・Bot-like などを「お告げ」として表示。断定や投資助言ではありません。'
  },
  {
    title: 'Mantle 学習ルート',
    desc: 'Merchant Moe・Agni・Lendle などのドキュメント学習のヒント。取引指示は出しません。'
  }
] as const;

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="mx-auto w-full max-w-5xl px-5 pb-16 pt-10">
        <div className="text-center">
          <p className="inline-block rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-1.5 text-xs font-bold tracking-wide text-amber-100">
            マニュアル不要 · 貼るだけおみくじ
          </p>
          <h1 className="mt-6 text-4xl font-black leading-tight text-white sm:text-6xl">
            ウォレットアドレスで
            <br />
            <span className="text-[#ff6b6b]">AIおみくじ</span>を引く
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Mantle Ark Omikuji は、公開ウォレットの取引履歴を「オンチェーンの手相」とみなし、
            日本のおみくじ形式で運勢を表示する Web アプリです。
            やることは<strong className="font-bold text-white">アドレスを1つ貼ってボタンを押す</strong>だけ。
            ログイン・ウォレット接続・ネットワーク切替は不要です。
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            読み取るのは誰でも見られる公開データのみ。秘密鍵や署名は求めません。
            結果はエンタメと学習ヒントであり、売買や資産配分の助言ではありません。
          </p>
        </div>

        <div className="mt-10">
          <WalletInput />
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <h2 className="text-center text-xl font-black text-white sm:text-2xl">アドレスのコピー方法</h2>
          <p className="mt-2 text-center text-sm text-slate-400">
            初めてでも迷わないよう、よく使う場所からの取り方をまとめました
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {ADDRESS_HELP.map((item) => (
              <div key={item.title} className="rounded-xl border border-white/10 bg-black/20 p-4 text-center">
                <h3 className="font-black text-amber-100">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{item.steps}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d90000] text-sm font-black text-white">
                {step.num}
              </span>
              <h3 className="mt-3 text-lg font-black text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <h2 className="text-center text-xl font-black text-white sm:text-2xl">おみくじに含まれるもの</h2>
          <p className="mt-2 text-center text-sm text-slate-400">ボタンを押すと、次の内容がまとめて表示されます</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {YOU_GET.map((item) => (
              <div key={item.title} className="rounded-xl border border-[#d90000]/20 bg-[#fffdf7]/5 p-4">
                <h3 className="font-black text-amber-100">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-black/20 p-5 text-sm leading-7 text-slate-400">
          <p className="font-bold text-slate-200">よくある不安への回答</p>
          <ul className="mt-3 space-y-2">
            <li>・<strong className="text-slate-300">ウォレット接続が必要？</strong> → いいえ。アドレス文字列のコピーだけで動きます。</li>
            <li>・<strong className="text-slate-300">自分の資産が動く？</strong> → いいえ。読み取り専用の公開データのみ使います。</li>
            <li>・<strong className="text-slate-300">投資アドバイス？</strong> → いいえ。おみくじと学習ヒントのエンタメです。</li>
            <li>・<strong className="text-slate-300">何も入力しなくていい？</strong> → 空欄のまま「おみくじを引く」でデモ用アドレスが使われます。</li>
            <li>・<strong className="text-slate-300">同じアドレスは毎回同じ結果？</strong> → はい。アドレスから決定的におみくじが引かれます（再現性あり）。</li>
            <li>・<strong className="text-slate-300">Mantle 以外のチェーンも？</strong> → Ethereum・Base・Arbitrum など複数チェーンの公開データを参照します。</li>
          </ul>
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          結果のイメージは
          {' '}
          <a
            href="/omikuji?addr=0x8ba1f109551bd432803012645ac136ddd64dba72"
            className="font-bold text-amber-200 underline-offset-4 hover:text-amber-100 hover:underline"
          >
            デモおみくじを見る
          </a>
          {' '}
          から確認できます
        </p>
      </section>
    </main>
  );
}