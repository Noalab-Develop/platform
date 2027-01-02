import type { Locale } from "@/locales";

/**
 * Tags com nome diferente em cada idioma (português → inglês). As que têm o mesmo nome nos dois não
 * entram aqui. O build falha se uma tag ficar sem página equivalente (ver app/[locale]/tags/[tag]).
 */
const ptToEn: Record<string, string> = {
  agentes: "agents",
  automacao: "automation",
  "automacao-industrial": "industrial-automation",
  criptografia: "cryptography",
  desempenho: "performance",
  "extracao-de-dados": "data-extraction",
  ferramentas: "tools",
  ia: "ai",
  "industria-4-0": "industry-4-0",
  integracoes: "integrations",
  linguagens: "languages",
  observabilidade: "observability",
  pagamentos: "payments",
  "pipelines-de-dados": "data-pipelines",
  produtividade: "productivity",
  seguranca: "security",
  "sistemas-distribuidos": "distributed-systems",
};

const enToPt = Object.fromEntries(Object.entries(ptToEn).map(([pt, en]) => [en, pt]));

/** Nome da tag em outro idioma. */
export function translateTag(tag: string, from: Locale, to: Locale): string {
  if (from === to) return tag;
  return (from === "pt" ? ptToEn : enToPt)[tag] ?? tag;
}

/** Endereço da mesma página em outro idioma. */
export function localizedPath(pathname: string, from: Locale, to: Locale): string {
  const rest = pathname.replace(/^\/(pt|en)(?=\/|$)/, "");
  const tag = rest.match(/^\/tags\/([^/]+)$/)?.[1];
  return tag ? `/${to}/tags/${translateTag(tag, from, to)}` : `/${to}${rest}`;
}
