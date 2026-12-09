import Link from "next/link";
import { explain } from "@/lib/vulns/explain";
import { getFeedOrKeepPrevious } from "@/lib/vulns/nvd";
import { vulnCopy } from "@/lib/vulns/copy";
import type { Locale } from "@/locales";

const DOT: Record<string, string> = {
  CRITICAL: "bg-[#9a3412]",
  HIGH: "bg-[#c2410c]",
  MEDIUM: "bg-amber-400",
  LOW: "bg-stone-400",
};

function shortDate(iso: string, l: Locale): string {
  const lang = l === "pt" ? "pt-BR" : "en-US";
  // A data de entrada no KEV vem sem horário (AAAA-MM-DD).
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    return new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang, { day: "2-digit", month: "short", timeZone: "UTC" });
  }
  const d = new Date(/[zZ]|[+-]\d\d:\d\d$/.test(iso) ? iso : `${iso}Z`);
  return d.toLocaleString(lang, {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: l === "pt" ? "America/Sao_Paulo" : "UTC",
  });
}

/** Feed de notícias de vulnerabilidades: as mais recentes, com link para o detalhe na página do feed. */
export async function VulnFeed({ locale: l, limit = 6 }: { locale: Locale; limit?: number }) {
  const c = vulnCopy[l];
  const feed = await getFeedOrKeepPrevious();
  const items = feed.items.slice(0, limit);

  return (
    <section aria-labelledby={`vuln-feed-${limit}`} className="rounded-md border border-stone-200 bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <h3 id={`vuln-feed-${limit}`} className="flex items-center gap-2 font-serif text-lg font-semibold text-[#0A2540]">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9a3412] opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9a3412]" />
          </span>
          {c.widgetTitle}
        </h3>
        <a href={`/${l}/vulnerabilidades/rss.xml`} className="font-mono text-[11px] text-[#9a3412] hover:underline">
          RSS
        </a>
      </div>
      <p className="mt-1 text-xs text-stone-500">{c.widgetSubtitle}</p>

      {items.length === 0 ? (
        <p className="mt-3 text-[13px] text-stone-500">{c.empty}</p>
      ) : (
        <ul className="mt-3 divide-y divide-stone-100">
          {items.map((a) => {
            const e = explain(a, l);
            return (
              <li key={a.id} className="py-2.5 first:pt-0 last:pb-0">
                <Link href={`/${l}/vulnerabilidades#${a.id}`} className="group block">
                  <span className="flex items-center gap-1.5 font-mono text-[11px] text-stone-500">
                    <span className={`h-1.5 w-1.5 rounded-full ${DOT[a.severity ?? ""] ?? "bg-stone-300"}`} aria-hidden="true" />
                    {a.score !== undefined && <span className="text-stone-700">{a.score}</span>}
                    {a.kev && <span className="rounded bg-[#0A2540] px-1 text-white">KEV</span>}
                    <span>{shortDate(a.kev?.added ?? a.published, l)}</span>
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-stone-800 group-hover:text-[#1e4fa3]">
                    <span className="font-mono text-[12px] text-[#1e4fa3]">{a.id}</span> {e.headline}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      <Link href={`/${l}/vulnerabilidades`} className="mt-3 block font-mono text-xs text-[#1e4fa3] hover:underline">
        {c.widgetMore} →
      </Link>
    </section>
  );
}
