import { PaginatedList } from "@/components/PaginatedList";
import { explain } from "@/lib/vulns/explain";
import { getFeedOrKeepPrevious } from "@/lib/vulns/nvd";
import { formatDateTime, nvdUrl, vulnCopy } from "@/lib/vulns/copy";
import { alternates } from "@/lib/seo";
import { getDictionary, locales, type Locale } from "@/locales";

// Regenerada no máximo a cada hora (ISR); o agendamento força a atualização quando roda.
export const revalidate = 3600;
// As consultas ao NVD podem levar dezenas de segundos.
export const maxDuration = 60;

const PAGE_SIZE = 10;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const SEVERITY_STYLE: Record<string, string> = {
  CRITICAL: "bg-[#9a3412] text-white",
  HIGH: "bg-[#c2410c] text-white",
  MEDIUM: "bg-amber-200 text-stone-900",
  LOW: "bg-stone-200 text-stone-800",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const l = (await params).locale as Locale;
  const t = getDictionary(l);
  const c = vulnCopy[l];
  return {
    title: `${c.title} | ${t.meta.siteName}`,
    description: c.intro,
    alternates: {
      ...alternates(l, "/vulnerabilidades"),
      types: { "application/rss+xml": [{ url: `/${l}/vulnerabilidades/rss.xml`, title: c.rssTitle }] },
    },
  };
}

export default async function VulnerabilitiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const l = (await params).locale as Locale;
  const c = vulnCopy[l];
  const feed = await getFeedOrKeepPrevious();

  return (
    <div className="max-w-3xl">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="font-serif text-3xl font-semibold text-[#0A2540]">{c.title}</h1>
        <a href={`/${l}/vulnerabilidades/rss.xml`} className="font-mono text-xs text-[#9a3412] hover:underline">
          {c.rss}
        </a>
      </div>
      <p className="text-[15px] text-stone-700">{c.intro}</p>
      <p className="mt-2 text-sm text-stone-500">{c.criteria}</p>
      <p className="mt-2 font-mono text-xs text-stone-500">
        {c.updated} {formatDateTime(feed.generatedAt, l)}
      </p>
      {feed.partial && feed.items.length > 0 && <p className="mt-3 text-sm text-amber-800">{c.partial}</p>}

      {feed.items.length === 0 ? (
        <p className="mt-8 text-stone-500">{c.empty}</p>
      ) : (
        <div className="mt-8">
          <PaginatedList
            ids={feed.items.map((a) => a.id)}
            pageSize={PAGE_SIZE}
            labels={{ previous: c.previous, next: c.next, page: c.pageOf, nav: c.pagination }}
          >
            {feed.items.map((a) => {
              const e = explain(a, l);
              return (
                <li key={a.id} id={a.id} className="scroll-mt-6 rounded-md border border-stone-200 bg-white p-5 target:border-[#1e4fa3] target:ring-2 target:ring-[#1e4fa3]/20">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    {a.score !== undefined && (
                      <span className={`rounded px-1.5 py-0.5 ${SEVERITY_STYLE[a.severity ?? ""] ?? "bg-stone-200"}`}>
                        {a.score} {a.severity}
                      </span>
                    )}
                    {a.kev && <span className="rounded bg-[#0A2540] px-1.5 py-0.5 text-white">{c.kev}</span>}
                    <span className="text-stone-500">
                      {c.published} {formatDateTime(a.published, l)}
                    </span>
                  </div>
                  <h2 className="mt-2 font-serif text-xl">
                    <a href={nvdUrl(a.id)} className="text-[#1e4fa3] hover:underline" rel="noopener noreferrer" target="_blank">
                      {e.title}
                    </a>
                  </h2>
                  <p className="mt-2 text-[15px] text-stone-700">{e.summary}</p>
                  <details className="mt-3 text-[15px]">
                    <summary className="cursor-pointer font-medium text-[#0A2540]">{c.mitigation}</summary>
                    <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-stone-700">
                      {e.mitigation.map((m, i) => (
                        <li key={i}>
                          {m.text}
                          {m.links?.map((href) => (
                            <a
                              key={href}
                              href={href}
                              rel="noopener noreferrer nofollow"
                              target="_blank"
                              className="ml-1 break-all text-[#1e4fa3] hover:underline"
                            >
                              {href}
                            </a>
                          ))}
                        </li>
                      ))}
                    </ol>
                    <p className="mt-3 text-xs uppercase tracking-wide text-stone-500">{c.original}</p>
                    <p className="mt-1 text-sm text-stone-600">{a.description}</p>
                  </details>
                </li>
              );
            })}
          </PaginatedList>
        </div>
      )}
      <p className="mt-8 text-xs text-stone-500">{c.notice}</p>
    </div>
  );
}
