/**
 * Cliente da API de CVEs 2.0 do NVD (NIST) para o feed de vulnerabilidades.
 *
 * Critérios do feed:
 * - CVEs com severidade CVSS 3.x crítica publicadas nos últimos 7 dias;
 * - CVEs adicionadas ao catálogo KEV da CISA (exploradas ativamente) nos últimos 30 dias.
 *
 * As respostas ficam em cache por uma hora com a tag "nvd". O endpoint /api/vulnerabilidades/refresh
 * invalida a tag quando o agendamento do GitHub Actions chama, e a página é regenerada.
 */

const NVD_PROD = "https://services.nvd.nist.gov/rest/json/cves/2.0";
// NVD_API_URL só aponta para um mock em teste local; em produção o host real é sempre usado.
export const NVD_API = process.env.NODE_ENV === "production" ? NVD_PROD : (process.env.NVD_API_URL ?? NVD_PROD);
export const NVD_TAG = "nvd";
export const REVALIDATE_SECONDS = 3600;
const CRITICAL_WINDOW_DAYS = 7;
const KEV_WINDOW_DAYS = 30;
const MAX_ITEMS = 60;

// --- formato da resposta (só os campos usados) ------------------------------------------------

interface CvssMetric {
  source: string;
  type: "Primary" | "Secondary";
  cvssData: { version: string; vectorString: string; baseScore: number; baseSeverity: string };
}

interface CpeMatch {
  vulnerable: boolean;
  criteria: string;
  versionStartIncluding?: string;
  versionStartExcluding?: string;
  versionEndIncluding?: string;
  versionEndExcluding?: string;
}

export interface NvdCve {
  id: string;
  published: string;
  lastModified: string;
  vulnStatus: string;
  descriptions: { lang: string; value: string }[];
  metrics?: { cvssMetricV31?: CvssMetric[]; cvssMetricV30?: CvssMetric[]; cvssMetricV40?: CvssMetric[] };
  weaknesses?: { description: { lang: string; value: string }[] }[];
  configurations?: { nodes: { cpeMatch?: CpeMatch[] }[] }[];
  references?: { url: string; source?: string; tags?: string[] }[];
  cisaExploitAdd?: string;
  cisaActionDue?: string;
  cisaRequiredAction?: string;
  cisaVulnerabilityName?: string;
}

interface NvdResponse {
  vulnerabilities: { cve: NvdCve }[];
}

// --- modelo usado pela página e pelo RSS ------------------------------------------------------

export interface Affected {
  vendor: string;
  product: string;
  /** Versões que corrigem (versionEndExcluding), quando o NVD informa. */
  fixedIn: string[];
  /** Última versão afetada (versionEndIncluding), sem versão corrigida conhecida. */
  upTo: string[];
}

export interface Advisory {
  id: string;
  published: string;
  lastModified: string;
  status: string;
  description: string;
  score?: number;
  severity?: string;
  vector?: string;
  cwes: string[];
  affected: Affected[];
  kev?: { added?: string; due?: string; action?: string; name?: string };
  refs: { patch: string[]; advisory: string[]; mitigation: string[]; exploit: string[] };
}

export interface Feed {
  items: Advisory[];
  generatedAt: string;
  /** true quando alguma consulta ao NVD falhou e o feed pode estar incompleto. */
  partial: boolean;
}

// --- normalização -------------------------------------------------------------------------------

function pickMetric(m: NvdCve["metrics"]): CvssMetric | undefined {
  const all = [...(m?.cvssMetricV31 ?? []), ...(m?.cvssMetricV30 ?? []), ...(m?.cvssMetricV40 ?? [])];
  return all.find((x) => x.type === "Primary") ?? all[0];
}

/** "example_gateway" -> "Example Gateway" (nomes do CPE vêm em minúsculas). */
const pretty = (s: string) =>
  s
    .replace(/\\(.)/g, "$1")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

function affectedProducts(cve: NvdCve): Affected[] {
  const byKey = new Map<string, Affected>();
  for (const config of cve.configurations ?? []) {
    for (const node of config.nodes) {
      for (const m of node.cpeMatch ?? []) {
        if (!m.vulnerable) continue;
        const [, , , vendor, product, version] = m.criteria.split(":");
        if (!vendor || !product) continue;
        const key = `${vendor}:${product}`;
        const entry = byKey.get(key) ?? { vendor: pretty(vendor), product: pretty(product), fixedIn: [], upTo: [] };
        if (m.versionEndExcluding) entry.fixedIn.push(m.versionEndExcluding);
        else if (m.versionEndIncluding) entry.upTo.push(m.versionEndIncluding);
        else if (version && version !== "*" && version !== "-") entry.upTo.push(version);
        byKey.set(key, entry);
      }
    }
  }
  return [...byKey.values()].slice(0, 6).map((a) => ({
    ...a,
    fixedIn: [...new Set(a.fixedIn)].slice(0, 4),
    upTo: [...new Set(a.upTo)].slice(0, 4),
  }));
}

/** Só links http(s): o conteúdo vem de terceiros. */
const safeUrl = (u: string) => /^https?:\/\//i.test(u);

function references(cve: NvdCve): Advisory["refs"] {
  const refs: Advisory["refs"] = { patch: [], advisory: [], mitigation: [], exploit: [] };
  for (const r of cve.references ?? []) {
    if (!safeUrl(r.url)) continue;
    const tags = r.tags ?? [];
    if (tags.includes("Patch")) refs.patch.push(r.url);
    else if (tags.includes("Mitigation")) refs.mitigation.push(r.url);
    else if (tags.includes("Vendor Advisory")) refs.advisory.push(r.url);
    if (tags.includes("Exploit")) refs.exploit.push(r.url);
  }
  const uniq = (xs: string[]) => [...new Set(xs)].slice(0, 4);
  return { patch: uniq(refs.patch), advisory: uniq(refs.advisory), mitigation: uniq(refs.mitigation), exploit: uniq(refs.exploit) };
}

export function toAdvisory(cve: NvdCve): Advisory {
  const metric = pickMetric(cve.metrics);
  const cwes = [
    ...new Set(
      (cve.weaknesses ?? []).flatMap((w) => w.description.map((d) => d.value)).filter((v) => /^CWE-\d+$/.test(v)),
    ),
  ];
  const kev = cve.cisaExploitAdd
    ? { added: cve.cisaExploitAdd, due: cve.cisaActionDue, action: cve.cisaRequiredAction, name: cve.cisaVulnerabilityName }
    : undefined;
  return {
    id: cve.id,
    published: cve.published,
    lastModified: cve.lastModified,
    status: cve.vulnStatus,
    description: cve.descriptions.find((d) => d.lang === "en")?.value ?? "",
    score: metric?.cvssData.baseScore,
    severity: metric?.cvssData.baseSeverity,
    vector: metric?.cvssData.vectorString,
    cwes,
    affected: affectedProducts(cve),
    kev,
    refs: references(cve),
  };
}

// --- consultas ----------------------------------------------------------------------------------

/** O NVD aceita data ISO-8601 sem fuso (interpretada como UTC). */
function nvdDate(d: Date): string {
  return d.toISOString().replace("Z", "");
}

function daysAgo(days: number, now: Date): Date {
  return new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
}

/**
 * O NVD é lento (de 1 a 25 segundos por consulta, medido em dez/2026) e às vezes recusa por limite
 * de requisições. Cada tentativa espera até 25 s e há uma segunda tentativa, o que cabe nos 60 s
 * de duração máxima das funções.
 */
const TIMEOUT_MS = 25_000;
const RETRY_DELAY_MS = 5_000;

class NvdError extends Error {
  constructor(
    readonly status: number,
    readonly retryAfterMs: number,
  ) {
    super(`NVD respondeu ${status}`);
  }
}

/*
 * Uma consulta em andamento ou recente é compartilhada por todas as páginas do mesmo processo.
 * No build, a home, a página de vulnerabilidades e o RSS (em pt e en) eram gerados ao mesmo tempo
 * e cada um consultava o NVD, que respondia 503 e 429 (limite de requisições). Agora são só duas
 * consultas por processo a cada 15 minutos.
 */
const MEMO_MS = 15 * 60 * 1000;
const memo = new Map<string, { at: number; promise: Promise<NvdCve[]> }>();

function query(params: Record<string, string>, fresh: boolean): Promise<NvdCve[]> {
  if (fresh) return queryWithRetry(params, true);
  const key = JSON.stringify(params);
  const hit = memo.get(key);
  if (hit && Date.now() - hit.at < MEMO_MS) return hit.promise;
  const promise = queryWithRetry(params, false);
  memo.set(key, { at: Date.now(), promise });
  promise.catch(() => memo.delete(key)); // falha não fica guardada
  return promise;
}

async function queryWithRetry(params: Record<string, string>, fresh: boolean): Promise<NvdCve[]> {
  try {
    return await queryOnce(params, fresh);
  } catch (first) {
    console.error(`[nvd] primeira tentativa falhou: ${String(first)}`);
    // Em 429/503 respeita o Retry-After do NVD (limitado para caber no maxDuration).
    const wait = first instanceof NvdError && first.retryAfterMs ? Math.min(first.retryAfterMs, 10_000) : RETRY_DELAY_MS;
    await new Promise((r) => setTimeout(r, wait));
    return queryOnce(params, fresh).catch((second) => {
      console.error(`[nvd] segunda tentativa falhou: ${String(second)}`);
      throw second;
    });
  }
}

async function queryOnce(params: Record<string, string>, fresh: boolean): Promise<NvdCve[]> {
  // Parâmetros sem valor (hasKev, noRejected) vão só com o nome, como a documentação do NVD pede.
  const qs = Object.entries({ ...params, noRejected: "", resultsPerPage: "200" })
    .map(([k, v]) => (v === "" ? k : `${k}=${encodeURIComponent(v)}`))
    .join("&");
  const url = `${NVD_API}?${qs}`;
  const headers: HeadersInit = { accept: "application/json" };
  if (process.env.NVD_API_KEY) headers.apiKey = process.env.NVD_API_KEY;
  const res = await fetch(url, {
    headers,
    signal: AbortSignal.timeout(TIMEOUT_MS),
    ...(fresh ? { cache: "no-store" } : { next: { revalidate: REVALIDATE_SECONDS, tags: [NVD_TAG] } }),
  });
  if (!res.ok) {
    const retryAfter = Number(res.headers.get("retry-after"));
    throw new NvdError(res.status, Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 8_000);
  }
  const body = (await res.json()) as NvdResponse;
  return body.vulnerabilities.map((v) => v.cve);
}

/**
 * O horário é arredondado para baixo em 15 minutos: as renderizações do mesmo intervalo (pt, en,
 * página e RSS) geram a mesma URL e reaproveitam o cache, o que respeita o limite de requisições
 * do NVD (5 a cada 30 segundos sem chave de API).
 */
function window15(d: Date): Date {
  const step = 15 * 60 * 1000;
  return new Date(Math.floor(d.getTime() / step) * step);
}

export async function getFeed({ fresh = false, at = new Date() } = {}): Promise<Feed> {
  const now = window15(at);
  const critical = query(
    { cvssV3Severity: "CRITICAL", pubStartDate: nvdDate(daysAgo(CRITICAL_WINDOW_DAYS, now)), pubEndDate: nvdDate(now) },
    fresh,
  );
  // kevStartDate/kevEndDate filtram pela data de entrada no catálogo KEV: resposta pequena e rápida
  // (cerca de 1 s), ao contrário de hasKev com janela de modificação (quase 1 MB e até 25 s).
  const kev = query(
    { kevStartDate: nvdDate(daysAgo(KEV_WINDOW_DAYS, now)), kevEndDate: nvdDate(now) },
    fresh,
  );
  const results = await Promise.allSettled([critical, kev]);
  const kevSince = daysAgo(KEV_WINDOW_DAYS, now).toISOString().slice(0, 10);
  const byId = new Map<string, Advisory>();
  results.forEach((r, i) => {
    if (r.status !== "fulfilled") return;
    for (const cve of r.value) {
      if (i === 1 && !(cve.cisaExploitAdd && cve.cisaExploitAdd >= kevSince)) continue;
      byId.set(cve.id, toAdvisory(cve));
    }
  });
  const items = [...byId.values()]
    .sort((a, b) => (b.kev?.added ?? b.published).localeCompare(a.kev?.added ?? a.published))
    .slice(0, MAX_ITEMS);
  return { items, generatedAt: at.toISOString(), partial: results.some((r) => r.status === "rejected") };
}

/**
 * Para a página e o RSS: se o NVD falhou por completo durante uma regeneração, lança erro para o
 * Next manter a versão anterior em vez de publicar um feed vazio. No build, segue com o feed vazio.
 */
export async function getFeedOrKeepPrevious(): Promise<Feed> {
  const feed = await getFeed();
  if (feed.items.length === 0 && feed.partial && process.env.NEXT_PHASE !== "phase-production-build") {
    throw new Error("NVD indisponível; mantendo a versão anterior do feed");
  }
  return feed;
}
