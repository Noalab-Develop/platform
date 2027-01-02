/*
 * Contagem de acessos no Redis (Upstash), pela API REST.
 * Cada dia é um hash "views:AAAA-MM-DD", com um campo por caminho ("/pt/estudos/x") e o total de acessos.
 * Nada que identifique o visitante é guardado. Os dias não expiram.
 * O log de páginas não encontradas fica em chaves separadas (requests.ts).
 */
const TIME_ZONE = "America/Sao_Paulo";
const LOGIN_WINDOW_SECONDS = 15 * 60;

export interface DayViews {
  day: string;
  views: Record<string, number>;
}

function credentials() {
  // A integração da Vercel cria KV_REST_API_*; direto na Upstash os nomes são UPSTASH_REDIS_REST_*.
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

export function storeConfigured(): boolean {
  return credentials() !== null;
}

export async function pipeline(commands: (string | number)[][]): Promise<unknown[]> {
  const c = credentials();
  if (!c) throw new Error("Analytics: Redis não configurado");
  const res = await fetch(`${c.url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${c.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`Analytics: Redis respondeu ${res.status}`);
  const results = (await res.json()) as { result?: unknown; error?: string }[];
  return results.map((r) => {
    if (r.error) throw new Error(`Analytics: ${r.error}`);
    return r.result;
  });
}

/** Dia atual (AAAA-MM-DD) no horário de Brasília. */
export function today(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

export async function recordView(path: string): Promise<void> {
  await pipeline([["HINCRBY", `views:${today()}`, path, 1]]);
}

/** Os últimos dias (AAAA-MM-DD), de hoje para trás. */
export function recentDays(days: number): string[] {
  const last = Date.parse(`${today()}T00:00:00Z`);
  return Array.from({ length: days }, (_, i) => new Date(last - i * 86_400_000).toISOString().slice(0, 10));
}

/** Acessos dos últimos dias, do mais recente para o mais antigo, incluindo os dias sem acesso. */
export async function readViews(days: number): Promise<DayViews[]> {
  const keys = recentDays(days);
  const results = await pipeline(keys.map((day) => ["HGETALL", `views:${day}`]));
  return keys.map((day, i) => {
    // A API REST devolve o hash como lista plana: [campo, valor, campo, valor, ...].
    const flat = (results[i] ?? []) as string[];
    const views: Record<string, number> = {};
    for (let j = 0; j < flat.length; j += 2) views[flat[j]] = Number(flat[j + 1]);
    return { day, views };
  });
}

/** Soma um à chave e devolve o total na janela, que começa no primeiro uso e expira sozinha. */
export async function countInWindow(key: string, seconds: number): Promise<number> {
  const [count] = await pipeline([
    ["INCR", key],
    ["EXPIRE", key, seconds, "NX"],
  ]);
  return Number(count);
}

/** Conta uma tentativa de login e devolve quantas houve na janela de 15 minutos. */
export function countLoginAttempt(client: string): Promise<number> {
  return countInWindow(`login:${client}`, LOGIN_WINDOW_SECONDS);
}
