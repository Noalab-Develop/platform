import type { Locale } from "@/locales";

/** Textos do feed de vulnerabilidades. */
export const vulnCopy: Record<
  Locale,
  {
    title: string;
    intro: string;
    criteria: string;
    rss: string;
    updated: string;
    partial: string;
    empty: string;
    published: string;
    kev: string;
    original: string;
    mitigation: string;
    nvdLink: string;
    notice: string;
    rssTitle: string;
    rssDescription: string;
    previous: string;
    next: string;
    pageOf: string;
    pagination: string;
    widgetTitle: string;
    widgetSubtitle: string;
    widgetMore: string;
  }
> = {
  pt: {
    title: "Vulnerabilidades recentes",
    intro:
      "Feed automático com as vulnerabilidades mais graves publicadas no NVD (National Vulnerability Database, do NIST). Para cada CVE, uma descrição e os passos de mitigação montados a partir dos próprios dados da CVE: tipo de falha (CWE), vetor CVSS, produtos e versões afetadas, correções publicadas e, quando existe, a ação exigida pela CISA.",
    criteria:
      "Entram no feed as CVEs com severidade CVSS 3.x crítica publicadas nos últimos 7 dias e as CVEs adicionadas ao catálogo KEV da CISA (exploradas ativamente) nos últimos 30 dias. Atualizado a cada hora.",
    rss: "Assinar via RSS",
    updated: "Atualizado em",
    partial: "Uma das consultas ao NVD falhou nesta atualização; o feed pode estar incompleto.",
    empty: "O NVD não respondeu agora. O feed volta na próxima atualização.",
    published: "Publicada em",
    kev: "Explorada ativamente (CISA KEV)",
    original: "Descrição original do NVD (em inglês)",
    mitigation: "Como mitigar",
    nvdLink: "Página no NVD",
    notice: "Este produto usa dados da API do NVD, mas não é endossado nem certificado pelo NVD.",
    rssTitle: "Noalab · Vulnerabilidades recentes (NVD)",
    rssDescription: "CVEs críticas e exploradas ativamente, com descrição e mitigação.",
    previous: "Anterior",
    next: "Próxima",
    pageOf: "Página {n} de {total}",
    pagination: "Paginação das vulnerabilidades",
    widgetTitle: "Vulnerabilidades",
    widgetSubtitle: "CVEs críticas e exploradas ativamente, direto do NVD.",
    widgetMore: "Ver todas e como mitigar",
  },
  en: {
    title: "Recent vulnerabilities",
    intro:
      "An automatic feed of the most severe vulnerabilities published in the NVD (NIST's National Vulnerability Database). Each CVE comes with a description and mitigation steps built from the CVE's own data: weakness type (CWE), CVSS vector, affected products and versions, published fixes and, when there is one, the action required by CISA.",
    criteria:
      "The feed includes CVEs with a critical CVSS 3.x severity published in the last 7 days and CVEs added to the CISA KEV catalog (actively exploited) in the last 30 days. Updated every hour.",
    rss: "Subscribe via RSS",
    updated: "Updated on",
    partial: "One of the NVD queries failed in this update; the feed may be incomplete.",
    empty: "The NVD did not respond right now. The feed will be back on the next update.",
    published: "Published on",
    kev: "Actively exploited (CISA KEV)",
    original: "Original NVD description",
    mitigation: "How to mitigate",
    nvdLink: "NVD page",
    notice: "This product uses data from the NVD API but is not endorsed or certified by the NVD.",
    rssTitle: "Noalab · Recent vulnerabilities (NVD)",
    rssDescription: "Critical and actively exploited CVEs, with a description and mitigation.",
    previous: "Previous",
    next: "Next",
    pageOf: "Page {n} of {total}",
    pagination: "Vulnerability pages",
    widgetTitle: "Vulnerabilities",
    widgetSubtitle: "Critical and actively exploited CVEs, straight from the NVD.",
    widgetMore: "See all and how to mitigate",
  },
};

export function nvdUrl(id: string): string {
  return `https://nvd.nist.gov/vuln/detail/${encodeURIComponent(id)}`;
}

export function formatDateTime(iso: string, l: Locale): string {
  const d = new Date(iso.endsWith("Z") || /[+-]\d\d:\d\d$/.test(iso) ? iso : `${iso}Z`);
  const text = d.toLocaleString(l === "pt" ? "pt-BR" : "en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: l === "pt" ? "America/Sao_Paulo" : "UTC",
  });
  return l === "pt" ? text : `${text} UTC`;
}
