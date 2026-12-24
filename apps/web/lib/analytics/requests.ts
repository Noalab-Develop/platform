import { pipeline, recentDays, storeConfigured, today } from "./store";

/*
 * Pedidos a caminhos observados. Quais são fica na variável ANALYTICS_WATCH, uma expressão regular
 * testada contra o caminho em minúsculas; sem ela, nada é registrado.
 * Cada dia tem três chaves, que expiram sozinhas em 30 dias:
 *   req:total:DIA    pedidos vistos
 *   req:sources:DIA  hash com os pedidos de cada rede
 *   req:log:DIA      lista com os detalhes, limitada por dia e por rede
 *
 * O IP completo não é guardado, só a rede (/24 no IPv4, /48 no IPv6).
 * Caminho e user agent são escritos pelo cliente: são limpos e cortados antes de gravar.
 */
export const RETENTION_DAYS = 30;
const MAX_PER_DAY = 300;
const MAX_COUNTED_PER_DAY = 1000;
const MAX_PER_SOURCE = 30;
const TTL_SECONDS = RETENTION_DAYS * 24 * 60 * 60;

export interface WatchedRequest {
  /** Momento, em ISO 8601. */
  at: string;
  method: string;
  path: string;
  /** Rede de origem, como "203.0.113.0/24". */
  network: string;
  /** Código de país com duas letras, ou "". */
  country: string;
  /** Número do sistema autônomo (provedor ou nuvem), ou "". */
  asn: string;
  agent: string;
}

function watchPattern(): RegExp | null {
  const source = process.env.ANALYTICS_WATCH;
  if (!source) return null;
  try {
    return new RegExp(source);
  } catch (e) {
    // Uma expressão inválida não pode derrubar o site.
    console.error(e);
    return null;
  }
}

const pattern = watchPattern();

export function isWatched(pathname: string): boolean {
  // Prévias da Vercel não entram na conta, como nos acessos.
  const env = process.env.VERCEL_ENV;
  if (!pattern || !storeConfigured() || (env && env !== "production")) return false;
  let path = pathname.slice(0, 500);
  try {
    path = decodeURIComponent(path);
  } catch {
    // Caminho malformado: testa como veio.
  }
  return pattern.test(path.toLowerCase());
}

/** Reduz o IP à rede. Devolve "?" se não for um IP. */
export function networkOf(ip: string): string {
  const v4 = /^(?:::ffff:)?(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.\d{1,3}$/i.exec(ip);
  if (v4) return `${v4[1]}.${v4[2]}.${v4[3]}.0/24`;
  if (!/^[0-9a-f:]+$/i.test(ip) || !ip.includes(":")) return "?";
  // Expande o "::" para pegar os três primeiros grupos certos.
  const [head, tail] = ip.toLowerCase().split("::");
  const left = head ? head.split(":") : [];
  const right = tail ? tail.split(":") : [];
  const zeros = tail === undefined ? 0 : Math.max(0, 8 - left.length - right.length);
  const groups = [...left, ...Array<string>(zeros).fill("0"), ...right];
  return `${groups.slice(0, 3).map((g) => g.replace(/^0+(?=.)/, "")).join(":")}::/48`;
}

/** Só ASCII visível, para não gravar quebras de linha, controles nem caracteres que invertem o texto. */
function clean(value: string, max: number): string {
  return value.replace(/[^\x20-\x7e]/g, "?").slice(0, max);
}

export function describeRequest(req: { method: string; url: string; headers: Headers }): WatchedRequest {
  const { pathname, search } = new URL(req.url);
  const h = req.headers;
  // Na Vercel estes cabeçalhos são escritos pela própria plataforma, não pelo cliente.
  const country = h.get("x-vercel-ip-country") ?? "";
  const asn = h.get("x-vercel-ip-as-number") ?? "";
  return {
    at: new Date().toISOString(),
    method: clean(req.method, 10),
    path: clean(pathname + search, 200),
    network: networkOf(h.get("x-forwarded-for")?.split(",")[0].trim() ?? ""),
    country: /^[A-Z]{2}$/.test(country) ? country : "",
    asn: /^\d{1,10}$/.test(asn) ? asn : "",
    agent: clean(h.get("user-agent") ?? "", 160),
  };
}

// Depois que o limite do dia estoura, esta instância para de chamar o Redis, para não gastar a cota.
let fullDay = "";

export async function recordRequest(request: WatchedRequest): Promise<void> {
  const day = today();
  if (fullDay === day) return;
  const total = `req:total:${day}`;
  const sources = `req:sources:${day}`;
  const log = `req:log:${day}`;

  const [seen, fromSource] = await pipeline([
    ["INCR", total],
    ["HINCRBY", sources, request.network, 1],
    ["EXPIRE", total, TTL_SECONDS],
    ["EXPIRE", sources, TTL_SECONDS],
  ]);
  if (Number(seen) >= MAX_COUNTED_PER_DAY) fullDay = day;
  // Sem o limite por rede, uma única rede esconderia as outras origens do dia.
  if (Number(fromSource) > MAX_PER_SOURCE) return;
  await pipeline([
    ["LPUSH", log, JSON.stringify(request)],
    ["LTRIM", log, 0, MAX_PER_DAY - 1],
    ["EXPIRE", log, TTL_SECONDS],
  ]);
}

export interface WatchReport {
  total: number;
  /** Pedidos detalhados, do mais recente para o mais antigo. */
  requests: WatchedRequest[];
  /** Pedidos por rede, incluindo os que passaram do limite de detalhes. */
  sources: Map<string, number>;
}

export async function readRequests(days: number): Promise<WatchReport> {
  const keys = recentDays(Math.min(days, RETENTION_DAYS));
  const results = await pipeline(
    keys.flatMap((day) => [
      ["GET", `req:total:${day}`],
      ["HGETALL", `req:sources:${day}`],
      ["LRANGE", `req:log:${day}`, 0, -1],
    ]),
  );
  const report: WatchReport = { total: 0, requests: [], sources: new Map() };
  for (let i = 0; i < results.length; i += 3) {
    report.total += Number(results[i] ?? 0);
    const flat = (results[i + 1] ?? []) as string[];
    for (let j = 0; j < flat.length; j += 2) {
      report.sources.set(flat[j], (report.sources.get(flat[j]) ?? 0) + Number(flat[j + 1]));
    }
    for (const line of (results[i + 2] ?? []) as string[]) report.requests.push(JSON.parse(line) as WatchedRequest);
  }
  // Pedidos simultâneos podem chegar ao Redis fora de ordem.
  report.requests.sort((a, b) => b.at.localeCompare(a.at));
  return report;
}
