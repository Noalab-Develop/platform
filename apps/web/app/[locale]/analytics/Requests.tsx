import { analyticsCopy } from "@/lib/analytics/copy";
import type { WatchedRequest, WatchReport } from "@/lib/analytics/requests";
import type { Locale } from "@/locales";

const CARD = "rounded-md border border-stone-200 bg-white p-5";
const H3 = "font-serif text-xl font-semibold text-[#0A2540]";
const TH = "py-2 pr-4 font-normal";
const NUM = "py-2 pr-4 text-right font-mono tabular-nums";
// Caminho e user agent são escritos pelo cliente: aparecem só como texto, nunca como link.
const CLIENT_TEXT = "break-all font-mono text-xs text-stone-700";
const TOP = 15;
const RECENT = 50;

/** Seção do painel com os pedidos a caminhos observados e a origem deles. */
export function Requests({ report, locale }: { report: WatchReport | null; locale: Locale }) {
  const c = analyticsCopy[locale];
  const t = c.requests;
  const lang = locale === "pt" ? "pt-BR" : "en-US";
  const number = new Intl.NumberFormat(lang);
  const countries = new Intl.DisplayNames(lang, { type: "region", fallback: "code" });
  const time = new Intl.DateTimeFormat(lang, { dateStyle: "short", timeStyle: "medium", timeZone: "America/Sao_Paulo" });

  const heading = (
    <div>
      <h2 className="font-serif text-2xl font-semibold text-[#0A2540]">{t.title}</h2>
      <p className="mt-1 text-sm text-stone-500">{t.intro}</p>
    </div>
  );
  if (!report || report.total === 0) {
    return (
      <section className="space-y-4">
        {heading}
        {report ? <p className="text-stone-500">{t.empty}</p> : <p role="alert" className="text-[#9a3412]">{c.errors.indisponivel}</p>}
      </section>
    );
  }

  const byPath = new Map<string, number>();
  const details = new Map<string, WatchedRequest>();
  for (const a of report.requests) {
    byPath.set(a.path, (byPath.get(a.path) ?? 0) + 1);
    if (!details.has(a.network)) details.set(a.network, a);
  }
  const top = (m: Map<string, number>) => [...m].sort((a, b) => b[1] - a[1]).slice(0, TOP);
  const place = (a: WatchedRequest | undefined) =>
    [a?.country && countries.of(a.country), a?.asn && `AS${a.asn}`].filter(Boolean).join(" · ") || t.unknown;

  const ranking = (title: string, column: string, rows: { key: string; note?: string; count: number }[]) => (
    <div>
      <h3 className={H3}>{title}</h3>
      <div className={`${CARD} mt-3 overflow-x-auto`}>
        <table className="w-full text-left text-sm">
          <thead className="border-b border-stone-200 text-stone-500">
            <tr>
              <th scope="col" className={TH}>{column}</th>
              <th scope="col" className={`${TH} text-right`}>{t.total}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {rows.map((r) => (
              <tr key={r.key}>
                <td className="py-2 pr-4">
                  <span className={CLIENT_TEXT}>{r.key}</span>
                  {r.note && <span className="block text-xs text-stone-500">{r.note}</span>}
                </td>
                <td className={NUM}>{number.format(r.count)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <section className="space-y-6">
      {heading}
      <dl className="grid gap-4 sm:grid-cols-2">
        {[[t.total, report.total] as const, [t.sources, report.sources.size] as const].map(([label, value]) => (
          <div key={label} className={CARD}>
            <dt className="text-sm text-stone-500">{label}</dt>
            <dd className="mt-1 text-3xl font-semibold text-[#0A2540]">{number.format(value)}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-6 md:grid-cols-2">
        {ranking(t.paths, t.path, top(byPath).map(([key, count]) => ({ key, count })))}
        {ranking(t.sources, t.origin, top(report.sources).map(([key, count]) => ({ key, count, note: place(details.get(key)) })))}
      </div>

      <div>
        <h3 className={H3}>{t.recent}</h3>
        <div className={`${CARD} mt-3 overflow-x-auto`}>
          <table className="w-full text-left text-sm">
            <thead className="border-b border-stone-200 text-stone-500">
              <tr>
                <th scope="col" className={TH}>{t.when}</th>
                <th scope="col" className={TH}>{t.path}</th>
                <th scope="col" className={TH}>{t.origin}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {report.requests.slice(0, RECENT).map((a, i) => (
                <tr key={i} className="align-top">
                  <td className="whitespace-nowrap py-2 pr-4 text-stone-500">{time.format(new Date(a.at))}</td>
                  <td className="min-w-56 py-2 pr-4">
                    <span className={CLIENT_TEXT}>{a.method} {a.path}</span>
                    <span className="block break-all text-[11px] text-stone-500">{a.agent || "–"}</span>
                  </td>
                  <td className="min-w-40 py-2 pr-4">
                    <span className="font-mono text-xs">{a.network}</span>
                    <span className="block text-xs text-stone-500">{place(a)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-stone-500">{t.limits}</p>
      </div>
    </section>
  );
}
