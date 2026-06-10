import { getMockObserved } from './mockWallet';
import { detectSpamName } from './security';
import type { WalletObserved } from './types';

type SurfOperation = {
  method: string;
  path: string;
  serverUrl?: string;
};

type OpenApiLike = {
  servers?: Array<{ url?: string }>;
  paths?: Record<string, Record<string, any>>;
};

type ChainPayload = {
  chain: string;
  detail: any;
  protocols: any;
  transfers: any;
  history: any;
};

const OPENAPI_URL = 'https://api.asksurf.ai/gateway/openapi.json';
const DEFAULT_SURF_SERVER = 'https://api.asksurf.ai/gateway';
// Include mantle for hackathon ecosystem fit; Surf may ignore unknown chains gracefully.
const DEFAULT_CHAINS = ['mantle', 'ethereum', 'base', 'arbitrum'] as const;
const STABLE_SYMBOLS = new Set(['USDC', 'USDT', 'DAI', 'FRAX', 'TUSD', 'USDE', 'USDS', 'PYUSD', 'USDP', 'LUSD']);
const OBSERVED_CACHE_TTL_MS = 60_000;
const DEFAULT_SURF_TIMEOUT_MS = 2800;

let cachedSpec: OpenApiLike | null = null;
let cachedSpecPromise: Promise<OpenApiLike> | null = null;
let operationCache: Record<string, SurfOperation | null> = {};
const observedCache = new Map<string, { expiresAt: number; observed: WalletObserved }>();
const observedInflight = new Map<string, Promise<WalletObserved>>();

function fallback(wallet: string): WalletObserved {
  return { ...getMockObserved(wallet), source: 'mock-fallback', chains: [] };
}

function getChains(): string[] {
  const raw = process.env.SURF_CHAINS;
  if (!raw) return [...DEFAULT_CHAINS];
  return raw.split(',').map((v) => v.trim()).filter(Boolean);
}

function headers(apiKey: string): HeadersInit {
  return {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`,
    'X-API-Key': apiKey
  };
}

function surfTimeoutMs(): number {
  const configured = Number(process.env.SURF_TIMEOUT_MS);
  return Number.isFinite(configured) && configured > 0 ? configured : DEFAULT_SURF_TIMEOUT_MS;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit & { next?: { revalidate?: number } },
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function loadOpenApi(apiKey: string): Promise<OpenApiLike> {
  if (cachedSpec) return cachedSpec;
  if (!cachedSpecPromise) {
    cachedSpecPromise = fetchWithTimeout(
      OPENAPI_URL,
      { headers: headers(apiKey), next: { revalidate: 3600 } },
      Math.max(surfTimeoutMs(), 3500)
    )
      .then(async (res) => {
        if (!res.ok) throw new Error(`Surf OpenAPI failed: ${res.status}`);
        const spec = (await res.json()) as OpenApiLike;
        cachedSpec = spec;
        return spec;
      })
      .catch((error) => {
        cachedSpecPromise = null;
        throw error;
      });
  }
  return cachedSpecPromise;
}

function kebab(value: string): string {
  return value
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase();
}

async function findOperation(apiKey: string, command: string): Promise<SurfOperation | null> {
  if (command in operationCache) return operationCache[command];

  const spec = await loadOpenApi(apiKey);
  const paths = spec.paths || {};
  const wanted = command.toLowerCase();

  const httpMethods = new Set(['get', 'post', 'put', 'patch', 'delete']);

  for (const [path, methods] of Object.entries(paths)) {
    for (const [method, op] of Object.entries(methods || {})) {
      if (!httpMethods.has(method.toLowerCase())) continue;
      const haystack = [
        path,
        op?.operationId,
        op?.summary,
        op?.description,
        ...(Array.isArray(op?.tags) ? op.tags : [])
      ]
        .filter(Boolean)
        .map((v) => kebab(String(v)))
        .join(' ');

      if (haystack.includes(wanted)) {
        operationCache[command] = {
          method: method.toUpperCase(),
          path,
          serverUrl: spec.servers?.[0]?.url
        };
        return operationCache[command];
      }
    }
  }

  operationCache[command] = null;
  return null;
}

function buildUrl(operation: SurfOperation, query: Record<string, string | number | undefined>): string {
  const configuredBase = process.env.SURF_API_BASE_URL ||
    (operation.serverUrl && operation.serverUrl !== '/' ? operation.serverUrl : DEFAULT_SURF_SERVER);
  const base = /^https?:\/\//.test(configuredBase) ? configuredBase : DEFAULT_SURF_SERVER;
  const baseUrl = new URL(base);
  const basePath = baseUrl.pathname.replace(/\/+$/, '');
  let operationPath = operation.path.startsWith('/') ? operation.path : `/${operation.path}`;

  if (basePath && operationPath === basePath) {
    operationPath = '/';
  } else if (basePath && operationPath.startsWith(`${basePath}/`)) {
    operationPath = operationPath.slice(basePath.length);
  }

  const url = new URL(`${baseUrl.origin}${basePath}${operationPath}`);
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== '') url.searchParams.set(key, String(value));
  }
  return url.toString();
}

async function surfGet(
  apiKey: string,
  command: string,
  query: Record<string, string | number | undefined>
): Promise<any | null> {
  try {
    const operation = await findOperation(apiKey, command);
    if (!operation) return null;
    const url = buildUrl(operation, query);
    const res = await fetchWithTimeout(
      url,
      { method: operation.method, headers: headers(apiKey), cache: 'no-store' },
      surfTimeoutMs()
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json?.body?.data ?? json?.data ?? json;
  } catch {
    return null;
  }
}

function toNumber(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const n = Number(value.replaceAll(',', ''));
    if (Number.isFinite(n)) return n;
  }
  return 0;
}

function findUsdValue(obj: Record<string, any>): number {
  const keys = [
    'usd_value', 'value_usd', 'amount_usd', 'balance_usd', 'net_worth_usd',
    'total_usd', 'total_value_usd', 'total_net_usd', 'price_usd'
  ];
  for (const key of keys) {
    const n = toNumber(obj[key]);
    if (n > 0) return n;
  }
  return 0;
}

function getTimestamp(obj: Record<string, any>): number | null {
  const keys = ['block_time', 'timestamp', 'time', 'created_at', 'datetime', 'date'];
  for (const key of keys) {
    const value = obj[key];
    if (!value) continue;
    if (typeof value === 'number') {
      const ms = value > 1e12 ? value : value * 1000;
      if (Number.isFinite(ms)) return ms;
    }
    if (typeof value === 'string') {
      const ms = Date.parse(value);
      if (Number.isFinite(ms)) return ms;
    }
  }
  return null;
}

function walk(value: any, visit: (obj: Record<string, any>) => void) {
  if (!value) return;
  if (Array.isArray(value)) {
    for (const item of value) walk(item, visit);
    return;
  }
  if (typeof value === 'object') {
    visit(value);
    for (const child of Object.values(value)) walk(child, visit);
  }
}

function uniqueKey(obj: Record<string, any>): string {
  return String(obj.contract_address || obj.token_address || obj.address || obj.symbol || obj.name || JSON.stringify(obj)).toLowerCase();
}

function signalsFromSurf(wallet: string, chainPayloads: ChainPayload[]): WalletObserved {
  const mock = getMockObserved(wallet);
  const tokens = new Map<string, { symbol: string; usd: number }>();
  const nfts = new Set<string>();
  const protocols = new Set<string>();
  const txs = new Set<string>();
  const timestamps: number[] = [];
  const inboundSenders = new Map<string, number>();
  let netWorth = 0;
  let unknownInboundCount = 0;
  let lowValueInboundCount = 0;
  let spamNameCount = 0;
  let noPriceTokenCount = 0;
  let riskyLabelCount = 0;
  let approvalRiskCount = 0;

  for (const payload of chainPayloads) {
    const roots = [payload.detail, payload.protocols, payload.transfers, payload.history];
    for (const root of roots) {
      walk(root, (obj) => {
        const symbol = String(obj.symbol || obj.token_symbol || obj.ticker || '').toUpperCase();
        const usd = findUsdValue(obj);

        const name = String(obj.name || obj.token_name || obj.collection_name || obj.symbol || '');
        const hasTokenLikeField = obj.token_address || obj.contract_address || obj.symbol || obj.token_symbol || obj.name || obj.token_name;
        const flow = String(obj.flow || obj.direction || obj.transfer_type || '').toLowerCase();
        const isInbound = ['in', 'incoming', 'receive', 'received'].some((v) => flow.includes(v)) || String(obj.to_address || obj.to || '').toLowerCase() === wallet.toLowerCase();

        if (symbol && (obj.balance !== undefined || obj.amount !== undefined || usd > 0)) {
          tokens.set(uniqueKey(obj), { symbol, usd });
        }

        if (hasTokenLikeField && !usd && !symbol) noPriceTokenCount += 1;
        if (name && detectSpamName(name)) spamNameCount += 1;

        if (isInbound && hasTokenLikeField) {
          if (!symbol || !usd) unknownInboundCount += 1;
          if (usd > 0 && usd < 1) lowValueInboundCount += 1;
          if (!usd) lowValueInboundCount += 1;
          const sender = String(obj.from_address || obj.from || obj.sender || obj.counterparty || '').toLowerCase();
          if (sender) inboundSenders.set(sender, (inboundSenders.get(sender) || 0) + 1);
        }

        const labelText = [obj.label, obj.entity_name, obj.entity_type, obj.counterparty_label, obj.from_label, obj.to_label]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (/(scam|phishing|drainer|hack|exploit|suspicious|malicious)/.test(labelText)) riskyLabelCount += 1;

        const action = String(obj.type || obj.action || obj.method || obj.event || '').toLowerCase();
        if (action.includes('approve') || obj.allowance || obj.approval || obj.spender) approvalRiskCount += 1;

        if (obj.collection_name || obj.token_id || obj.nft_id) {
          nfts.add(uniqueKey(obj));
        }

        if (obj.protocol || obj.protocol_name || obj.project || obj.project_name || obj.app_name) {
          protocols.add(String(obj.protocol || obj.protocol_name || obj.project || obj.project_name || obj.app_name));
        }

        const txHash = obj.tx_hash || obj.hash || obj.transaction_hash || obj.signature;
        if (txHash) txs.add(String(txHash));

        const ts = getTimestamp(obj);
        if (ts) timestamps.push(ts);
      });
    }

    const detailUsd = findUsdValue(payload.detail || {});
    if (detailUsd > 0) netWorth += detailUsd;
  }

  let stableUsd = 0;
  let tokenUsd = 0;
  for (const token of tokens.values()) {
    if (token.usd > 0) tokenUsd += token.usd;
    if (STABLE_SYMBOLS.has(token.symbol)) stableUsd += Math.max(0, token.usd);
  }

  const now = Date.now();
  const latest = timestamps.length ? Math.max(...timestamps) : now - mock.days_since_last_tx * 86400000;
  const daysSinceLastTx = Math.max(0, Math.round((now - latest) / 86400000));
  const stableRatio = tokenUsd > 0 ? Math.min(1, stableUsd / tokenUsd) : mock.stablecoin_ratio;
  const nonStableRatio = tokenUsd > 0 ? Math.min(1, Math.max(0, 1 - stableRatio)) : mock.volatile_token_ratio;

  const chains = chainPayloads.map((p) => p.chain);
  const repeatedUnknownSenderCount = Array.from(inboundSenders.values()).filter((count) => count >= 3).length;
  const repetitiveTxScore = Math.min(100, Math.max(0, txs.size > 0 ? (lowValueInboundCount / Math.max(1, txs.size)) * 180 + repeatedUnknownSenderCount * 12 : mock.repetitive_tx_score || 0));

  return {
    tx_count: Math.max(txs.size, mock.tx_count),
    token_count: Math.max(tokens.size, mock.token_count > 0 ? Math.min(mock.token_count, 8) : 0),
    nft_count: nfts.size,
    stablecoin_ratio: Number(stableRatio.toFixed(2)),
    volatile_token_ratio: Number(nonStableRatio.toFixed(2)),
    defi_protocol_count: protocols.size,
    chain_count: Math.max(chains.length, 1),
    days_since_last_tx: daysSinceLastTx,
    net_worth_usd: Math.round(netWorth > 0 ? netWorth : mock.net_worth_usd),
    source: 'surfai',
    chains,
    unknown_inbound_count: unknownInboundCount,
    low_value_inbound_count: lowValueInboundCount,
    spam_name_count: spamNameCount,
    no_price_token_count: noPriceTokenCount,
    repeated_unknown_sender_count: repeatedUnknownSenderCount,
    risky_label_count: riskyLabelCount,
    approval_risk_count: approvalRiskCount,
    repetitive_tx_score: Math.round(repetitiveTxScore)
  };
}

async function fetchWalletDetail(apiKey: string, wallet: string, chain: string): Promise<any | null> {
  return (
    (await surfGet(apiKey, 'wallet-detail', { address: wallet, chain, fields: 'balance,tokens,nfts,labels' })) ||
    (await surfGet(apiKey, 'wallet-detail', { address: wallet, chain }))
  );
}

async function fetchChainPayload(apiKey: string, wallet: string, chain: string): Promise<ChainPayload> {
  const [detail, transfers, history] = await Promise.all([
    fetchWalletDetail(apiKey, wallet, chain),
    surfGet(apiKey, 'wallet-transfers', {
      address: wallet,
      chain,
      limit: 40,
      offset: 0,
      include: 'labels'
    }),
    surfGet(apiKey, 'wallet-history', {
      address: wallet,
      chain,
      limit: 20,
      offset: 0,
      order: 'desc'
    })
  ]);

  return { chain, detail, protocols: null, transfers, history };
}

async function fetchWalletObservedUncached(wallet: string): Promise<WalletObserved> {
  const apiKey = process.env.SURF_API_KEY;
  if (!apiKey) return fallback(wallet);

  try {
    const chains = getChains();
    const [protocols, chainResults] = await Promise.all([
      surfGet(apiKey, 'wallet-protocols', { address: wallet, limit: 20, offset: 0 }),
      Promise.all(chains.map((chain) => fetchChainPayload(apiKey, wallet, chain)))
    ]);

    const payloads = chainResults.filter((payload) => payload.detail || payload.transfers || payload.history);
    if (protocols && payloads.length > 0) {
      payloads[0] = { ...payloads[0], protocols };
    } else if (protocols) {
      payloads.push({ chain: chains[0] || 'wallet', detail: null, protocols, transfers: null, history: null });
    }

    if (payloads.length === 0) return fallback(wallet);
    return signalsFromSurf(wallet, payloads);
  } catch {
    return fallback(wallet);
  }
}

export async function fetchWalletObserved(wallet: string): Promise<WalletObserved> {
  const apiKey = process.env.SURF_API_KEY;
  const normalized = wallet.toLowerCase();
  const cacheKey = `${apiKey ? 'surfai' : 'fallback'}:${getChains().join(',')}:${normalized}`;
  const now = Date.now();
  const cached = observedCache.get(cacheKey);
  if (cached && cached.expiresAt > now) return cached.observed;

  const inflight = observedInflight.get(cacheKey);
  if (inflight) return inflight;

  const request = fetchWalletObservedUncached(wallet)
    .then((observed) => {
      observedCache.set(cacheKey, { observed, expiresAt: Date.now() + OBSERVED_CACHE_TTL_MS });
      return observed;
    })
    .finally(() => {
      observedInflight.delete(cacheKey);
    });

  observedInflight.set(cacheKey, request);
  return request;
}
