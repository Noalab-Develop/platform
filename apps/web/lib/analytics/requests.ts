import { pipeline, recentDays, storeConfigured, today } from "./store";

/*
 * Log de páginas não encontradas: pedidos a endereços que não são páginas do site. O que entra no log é
 * filtrado pela variável NOT_FOUND_LOG_RULES, com uma regra por linha:
 *   expressão regular
 *   rótulo => expressão regular
 * A regra é testada contra o caminho e contra o caminho com a query string, em minúsculas, e vale a primeira
 * que casar. Sem a variável, nada é registrado. O rótulo é calculado na leitura: mudar as regras também
 * reclassifica o que já foi gravado.
 *
 * Cada dia (horário de Brasília) tem quatro chaves, que expiram sozinhas em 180 dias:
 *   req:total:DIA    pedidos vistos
 *   req:sources:DIA  hash com os pedidos de cada origem ("rede|país|provedor")
 *   req:paths:DIA    hash com os pedidos de cada caminho
 *   req:log:DIA      lista com os detalhes; quando enche, ficam os primeiros do dia
 *
 * O IP completo não é guardado, só a rede (/24 no IPv4, /48 no IPv6). Valores de parâmetros que parecem
 * senha, token ou e-mail são removidos. O corpo do pedido e os cookies nunca são lidos.
 * Quase tudo aqui é escrito pelo cliente: é limpo e cortado antes de gravar.
 */
export const RETENTION_DAYS = 180;
// No pior caso são 8 comandos por pedido: 2.000 por dia cabem na cota mensal gratuita da Upstash.
export const MAX_COUNTED_PER_DAY = 2000;
export const MAX_PER_DAY = 1000;
export const MAX_PER_SOURCE = 300;
const TTL_SECONDS = RETENTION_DAYS * 24 * 60 * 60;

export interface LoggedRequest {
  /** Momento, em ISO 8601 (UTC). */
  at: string;
  method: string;
  /** Domínio pedido. */
  host: string;
  path: string;
  /** Rede de origem, como "203.0.113.0/24". */
  network: string;
  /** Código de país com duas letras, ou "". */
  country: string;
  /** Número do sistema autônomo (provedor ou nuvem), ou "". */
  asn: string;
  agent: string;
  referer: string;
  contentType: string;
  /** Impressão digital TLS (JA4) do cliente, ou "". */
  ja4: string;
}

interface Rule {
  label: string;
  pattern: RegExp;
}

function parseRules(source: string): Rule[] {
  return source.split(/\r?\n/).flatMap((line) => {
    const text = line.trim();
    if (!text) return [];
    const cut = text.indexOf(" => ");
    try {
      return [{ label: cut < 0 ? "" : text.slice(0, cut).trim(), pattern: new RegExp(text.slice(cut < 0 ? 0 : cut + 4).trim()) }];
    } catch (e) {
      // Uma regra inválida não pode derrubar o site nem as outras regras.
      console.error(e);
      return [];
    }
  });
}

const rules = parseRules(process.env.NOT_FOUND_LOG_RULES ?? "");

/** Regra que casa com o caminho (com ou sem query string), se houver. */
function ruleFor(target: string): Rule | undefined {
  let full = target.slice(0, 1000).replace(/\+/g, " ");
  try {
    full = decodeURIComponent(full);
  } catch {
    // Codificação malformada: testa como veio.
  }
  full = full.toLowerCase();
  const path = full.split("?", 1)[0];
  return rules.find((r) => r.pattern.test(path) || r.pattern.test(full));
}

export function labelOf(path: string): string {
  return ruleFor(path)?.label ?? "";
}

export function shouldLog(target: string): boolean {
  // Prévias da Vercel não entram na conta, como nos acessos.
  const env = process.env.VERCEL_ENV;
  if (!rules.length || !storeConfigured() || (env && env !== "production")) return false;
  return ruleFor(target) !== undefined;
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

const SECRET_NAME = /pass|pwd|senha|token|secret|key|auth|session|sid$|jwt|mail|cpf/i;
const EMAIL = /[\w.+-]+(?:@|%40)[\w-]+(?:\.[\w-]+)+/gi;

/** Remove da query string os valores que podem ser segredo ou dado pessoal de alguém. */
function redact(target: string): string {
  const cut = target.indexOf("?");
  const path = cut < 0 ? target : target.slice(0, cut);
  const query = cut < 0 ? "" : target.slice(cut).replace(/([?&;])([^=&;]*)=([^&;]*)/g, (all, sep: string, name: string) =>
    SECRET_NAME.test(name) ? `${sep}${name}=[removido]` : all);
  return (path + query).replace(EMAIL, "[email]");
}

export function describeRequest(req: { method: string; url: string; headers: Headers }): LoggedRequest {
  const { pathname, search } = new URL(req.url);
  const get = (name: string) => req.headers.get(name) ?? "";
  // Na Vercel os cabeçalhos x-vercel-* e x-forwarded-for são escritos pela plataforma, não pelo cliente.
  const country = get("x-vercel-ip-country");
  const asn = get("x-vercel-ip-as-number");
  return {
    at: new Date().toISOString(),
    method: clean(req.method, 10),
    host: clean(get("host"), 100),
    path: clean(redact(pathname + search), 500),
    network: networkOf(get("x-forwarded-for").split(",")[0].trim()),
    country: /^[A-Z]{2}$/.test(country) ? country : "",
    asn: /^\d{1,10}$/.test(asn) ? asn : "",
    agent: clean(get("user-agent"), 250),
    referer: clean(redact(get("referer")), 200),
    contentType: clean(get("content-type"), 80),
    ja4: clean(get("x-vercel-ja4-digest"), 60),
  };
}

// Depois que o limite do dia estoura, esta instância para de chamar o Redis, para não gastar a cota.
let fullDay = "";

export async function recordRequest(request: LoggedRequest): Promise<void> {
  const day = today();
  if (fullDay === day) return;
  const keys = ["total", "sources", "paths", "log"].map((name) => `req:${name}:${day}`);
  const [total, sources, paths, log] = keys;

  const [seen, fromSource] = await pipeline([
    ["INCR", total],
    ["HINCRBY", sources, `${request.network}|${request.country}|${request.asn}`, 1],
    ["HINCRBY", paths, request.path.slice(0, 200), 1],
  ]);
  if (Number(seen) >= MAX_COUNTED_PER_DAY) fullDay = day;
  const commands: (string | number)[][] = [];
  // Sem o limite por rede, uma única rede esconderia as outras origens do dia.
  if (Number(fromSource) <= MAX_PER_SOURCE) {
    commands.push(["LPUSH", log, JSON.stringify(request)], ["LTRIM", log, -MAX_PER_DAY, -1]);
  }
  // Renova a validade de vez em quando, para gastar menos comandos.
  if (Number(seen) % 20 === 1) commands.push(...keys.map((key) => ["EXPIRE", key, TTL_SECONDS]));
  if (commands.length) await pipeline(commands);
}

export interface Source {
  network: string;
  country: string;
  asn: string;
  count: number;
}

export interface RequestReport {
  total: number;
  /** Pedidos mais recentes, do mais novo para o mais antigo. */
  recent: LoggedRequest[];
  sources: Source[];
  /** Pedidos por caminho e por rótulo, incluindo os que passaram do limite de detalhes. */
  paths: Map<string, number>;
  labels: Map<string, number>;
}

/** Lê uma lista de dias em partes, porque a Upstash limita o tamanho de cada resposta. */
async function* readDays(days: string[], commands: (day: string) => (string | number)[][], perCall: number) {
  for (let i = 0; i < days.length; i += perCall) {
    const batch = days.slice(i, i + perCall);
    const results = await pipeline(batch.flatMap(commands));
    const size = results.length / batch.length;
    for (let j = 0; j < batch.length; j++) yield { day: batch[j], results: results.slice(j * size, (j + 1) * size) };
  }
}

const parseLog = (lines: unknown) => ((lines ?? []) as string[]).map((line) => JSON.parse(line) as LoggedRequest);

function addAll(target: Map<string, number>, flat: unknown) {
  const list = (flat ?? []) as string[];
  for (let i = 0; i < list.length; i += 2) target.set(list[i], (target.get(list[i]) ?? 0) + Number(list[i + 1]));
}

export async function readRequests(days: number, recentLimit: number): Promise<RequestReport> {
  const sources = new Map<string, number>();
  const report: RequestReport = { total: 0, recent: [], sources: [], paths: new Map(), labels: new Map() };
  const read = readDays(
    recentDays(Math.min(days, RETENTION_DAYS)),
    (day) => [
      ["GET", `req:total:${day}`],
      ["HGETALL", `req:sources:${day}`],
      ["HGETALL", `req:paths:${day}`],
      ["LRANGE", `req:log:${day}`, 0, recentLimit - 1],
    ],
    15,
  );
  for await (const { results } of read) {
    report.total += Number(results[0] ?? 0);
    addAll(sources, results[1]);
    addAll(report.paths, results[2]);
    if (report.recent.length < recentLimit) report.recent.push(...parseLog(results[3]));
  }
  for (const [path, count] of report.paths) {
    const label = labelOf(path);
    report.labels.set(label, (report.labels.get(label) ?? 0) + count);
  }
  report.sources = [...sources].map(([key, count]) => {
    const [network, country = "", asn = ""] = key.split("|");
    return { network, country, asn, count };
  });
  // Pedidos simultâneos podem chegar ao Redis fora de ordem.
  report.recent = report.recent.sort((a, b) => b.at.localeCompare(a.at)).slice(0, recentLimit);
  return report;
}

export interface DayLog {
  day: string;
  total: number;
  requests: (LoggedRequest & { label: string })[];
}

/** Registro completo, do dia mais antigo para o mais novo, sem os dias vazios. */
export async function* readLog(): AsyncGenerator<DayLog> {
  const days = recentDays(RETENTION_DAYS).reverse();
  for await (const { day, results } of readDays(days, (d) => [["GET", `req:total:${d}`], ["LRANGE", `req:log:${d}`, 0, -1]], 5)) {
    const total = Number(results[0] ?? 0);
    if (!total) continue;
    const requests = parseLog(results[1]).map((r) => ({ ...r, label: labelOf(r.path) }));
    yield { day, total, requests: requests.sort((a, b) => a.at.localeCompare(b.at)) };
  }
}
