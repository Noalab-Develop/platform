import { explain } from "@/lib/vulns/explain";
import { getFeedOrKeepPrevious } from "@/lib/vulns/nvd";
import { nvdUrl, vulnCopy } from "@/lib/vulns/copy";
import { SITE_URL, htmlLang } from "@/lib/seo";
import { locales, type Locale } from "@/locales";

export const revalidate = 3600;
// As consultas ao NVD podem levar dezenas de segundos.
export const maxDuration = 60;
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/** O texto vem de terceiros (NVD), então tudo é escapado; nada vai em CDATA. */
function xml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "");
}

function utc(iso: string): string {
  return new Date(/[zZ]|[+-]\d\d:\d\d$/.test(iso) ? iso : `${iso}Z`).toUTCString();
}

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const l = (await params).locale as Locale;
  const c = vulnCopy[l];
  const feed = await getFeedOrKeepPrevious();
  const page = `${SITE_URL}/${l}/vulnerabilidades`;

  const items = feed.items.map((a) => {
    const e = explain(a, l);
    const html = [
      `<p>${xml(e.summary)}</p>`,
      `<p><strong>${xml(c.mitigation)}</strong></p>`,
      "<ol>",
      ...e.mitigation.map((m) => `<li>${xml(m.text)} ${(m.links ?? []).map((u) => xml(u)).join(" ")}</li>`),
      "</ol>",
      `<p>${xml(c.original)}: ${xml(a.description)}</p>`,
    ].join("");
    return [
      "<item>",
      `<title>${xml(e.title)}</title>`,
      `<link>${xml(`${page}#${a.id}`)}</link>`,
      `<guid isPermaLink="false">${xml(a.kev ? `${a.id}#kev` : a.id)}</guid>`,
      `<pubDate>${utc(a.kev?.added ?? a.published)}</pubDate>`,
      ...a.cwes.map((cwe) => `<category>${xml(cwe)}</category>`),
      `<source url="${xml(nvdUrl(a.id))}">NVD</source>`,
      `<description>${xml(html)}</description>`,
      "</item>",
    ].join("");
  });

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    `<title>${xml(c.rssTitle)}</title>`,
    `<link>${page}</link>`,
    `<atom:link href="${page}/rss.xml" rel="self" type="application/rss+xml"/>`,
    `<description>${xml(`${c.rssDescription} ${c.notice}`)}</description>`,
    `<language>${htmlLang[l]}</language>`,
    `<lastBuildDate>${new Date(feed.generatedAt).toUTCString()}</lastBuildDate>`,
    "<ttl>60</ttl>",
    ...items,
    "</channel>",
    "</rss>",
  ].join("\n");

  return new Response(body, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
