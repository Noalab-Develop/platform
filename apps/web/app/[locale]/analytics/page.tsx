import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SESSION_COOKIE, authConfigured, sessionValid } from "@/lib/analytics/auth";
import { analyticsCopy } from "@/lib/analytics/copy";
import { pageLabel, splitPath } from "@/lib/analytics/pages";
import { readRequests, type RequestReport } from "@/lib/analytics/requests";
import { readViews, storeConfigured, type DayViews } from "@/lib/analytics/store";
import { readModeration, type Moderation } from "@/lib/posts/store";
import { locales, type Locale } from "@/locales";
import { signIn, signOut } from "./actions";
import { Comments } from "./Comments";
import { Requests } from "./Requests";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Analytics",
  robots: { index: false, follow: false },
  alternates: {},
};

const PERIODS = [7, 30, 90];
const CARD = "rounded-md border border-stone-200 bg-white p-5";
const H2 = "font-serif text-2xl font-semibold text-[#0A2540]";
const TH = "py-2 pr-4 font-normal";
const NUM = "py-2 pr-4 text-right font-mono tabular-nums";

interface PageRow {
  page: string;
  pt: number;
  en: number;
  total: number;
}

/** Soma os dias e junta as versões PT e EN da mesma página, da mais para a menos acessada. */
function rankPages(days: DayViews[]): PageRow[] {
  const rows = new Map<string, PageRow>();
  for (const { views } of days) {
    for (const [path, count] of Object.entries(views)) {
      const parts = splitPath(path);
      if (!parts) continue;
      const row = rows.get(parts.page) ?? { page: parts.page, pt: 0, en: 0, total: 0 };
      row[parts.locale] += count;
      row.total += count;
      rows.set(parts.page, row);
    }
  }
  return [...rows.values()].sort((a, b) => b.total - a.total || a.page.localeCompare(b.page));
}

const sum = (rows: PageRow[]) => rows.reduce((n, r) => n + r.total, 0);

function Bar({ value, max }: { value: number; max: number }) {
  return (
    <span className="block h-2.5 w-full" aria-hidden="true">
      {value > 0 && <span className="block h-full min-w-0.5 rounded-r bg-[#1e4fa3]" style={{ width: `${(value / max) * 100}%` }} />}
    </span>
  );
}

export default async function AnalyticsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const l = (await params).locale as Locale;
  // Página dinâmica: o dynamicParams = false do layout não barra idiomas desconhecidos aqui.
  if (!locales.includes(l)) notFound();
  const query = await searchParams;
  const c = analyticsCopy[l];
  const base = `/${l}/analytics`;
  const heading = <h1 className="font-serif text-3xl font-semibold text-[#0A2540]">{c.title}</h1>;

  if (!authConfigured() || !storeConfigured()) {
    return (
      <div className="max-w-3xl space-y-3">
        {heading}
        <p className="text-stone-700">{c.notConfigured}</p>
      </div>
    );
  }

  if (!sessionValid((await cookies()).get(SESSION_COOKIE)?.value)) {
    const error = typeof query.erro === "string" ? c.errors[query.erro] : undefined;
    return (
      <div className="mx-auto max-w-sm space-y-5">
        {heading}
        <form action={signIn} className={`${CARD} space-y-4`}>
          <input type="hidden" name="locale" value={l} />
          <label className="block text-sm text-stone-700">
            {c.password}
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              className="mt-1 block w-full rounded border border-stone-300 px-3 py-2 text-base text-stone-800"
            />
          </label>
          {error && <p role="alert" className="text-sm text-[#9a3412]">{error}</p>}
          <button type="submit" className="rounded bg-[#0A2540] px-4 py-2 text-sm text-white hover:bg-[#1e4fa3]">
            {c.signIn}
          </button>
        </form>
      </div>
    );
  }

  const period = PERIODS.find((p) => String(p) === query.dias) ?? 30;
  const failed = (e: unknown) => {
    console.error(e);
    return null;
  };
  const [days, requests, moderation]: [DayViews[] | null, RequestReport | null, Moderation | null] = await Promise.all([
    readViews(period).catch(failed),
    readRequests(period, 50).catch(failed),
    readModeration().catch(failed),
  ]);

  const header = (
    <div className="flex flex-wrap items-baseline justify-between gap-3">
      {heading}
      <form action={signOut}>
        <input type="hidden" name="locale" value={l} />
        <button type="submit" className="font-mono text-xs text-[#1e4fa3] hover:underline">{c.signOut}</button>
      </form>
    </div>
  );

  if (!days) {
    return (
      <div className="max-w-4xl space-y-3">
        {header}
        <p role="alert" className="text-[#9a3412]">{c.errors.indisponivel}</p>
      </div>
    );
  }

  const perDay = days.map((d) => {
    const ranking = rankPages([d]);
    return { day: d.day, total: sum(ranking), top: ranking[0] as PageRow | undefined };
  });
  // Os dias anteriores ao primeiro acesso do período ficam de fora da tabela e da média.
  const measured = perDay.slice(0, perDay.findLastIndex((d) => d.total > 0) + 1);
  const total = measured.reduce((n, d) => n + d.total, 0);
  const maxDay = Math.max(1, ...measured.map((d) => d.total));

  const selected = days.find((d) => d.day === query.dia);
  const ranking = rankPages(selected ? [selected] : days);

  const lang = l === "pt" ? "pt-BR" : "en-US";
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 });
  const date = new Intl.DateTimeFormat(lang, { weekday: "short", day: "2-digit", month: "short", timeZone: "UTC" });
  const formatDay = (day: string) => date.format(new Date(`${day}T00:00:00Z`));

  const stats = [
    { label: c.today, value: perDay[0].total },
    { label: c.total, value: total },
    { label: c.average, value: measured.length ? total / measured.length : 0 },
  ];

  return (
    <div className="max-w-4xl space-y-10">
      <div>
        {header}
        <p className="mt-2 text-[15px] text-stone-700">{c.intro}</p>
        <nav aria-label={c.period} className="mt-4 flex gap-2 font-mono text-xs">
          {PERIODS.map((p) => (
            <Link
              key={p}
              href={`${base}?dias=${p}`}
              prefetch={false}
              aria-current={p === period ? "page" : undefined}
              className={`rounded border px-2 py-1 ${p === period ? "border-[#0A2540] bg-[#0A2540] text-white" : "border-stone-300 bg-white text-stone-600 hover:border-[#1e4fa3]"}`}
            >
              {p} {c.days}
            </Link>
          ))}
        </nav>
      </div>

      <Comments moderation={moderation} locale={l} />

      <dl className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className={CARD}>
            <dt className="text-sm text-stone-500">{s.label}</dt>
            <dd className="mt-1 text-3xl font-semibold text-[#0A2540]">{number.format(s.value)}</dd>
          </div>
        ))}
      </dl>

      {total === 0 ? (
        <p className="text-stone-500">{c.empty}</p>
      ) : (
        <>
          <section id="ranking" className="scroll-mt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className={H2}>
                {c.topPages}
                {selected && <span className="text-stone-500"> · {formatDay(selected.day)}</span>}
              </h2>
              {selected && (
                <Link href={`${base}?dias=${period}#ranking`} prefetch={false} className="font-mono text-xs text-[#1e4fa3] hover:underline">
                  {c.clearDay}
                </Link>
              )}
            </div>
            {ranking.length === 0 ? (
              <p className="mt-3 text-stone-500">{c.empty}</p>
            ) : (
              <div className={`${CARD} mt-4 overflow-x-auto`}>
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-stone-200 text-stone-500">
                    <tr>
                      <th scope="col" className={TH}>{c.page}</th>
                      <th scope="col" className={`${TH} text-right`}>{c.views}</th>
                      <th scope="col" className={`${TH} text-right`}>PT</th>
                      <th scope="col" className={`${TH} text-right`}>EN</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {ranking.map((r) => (
                      <tr key={r.page}>
                        <td className="min-w-56 py-2 pr-4">
                          <Link href={`/${l}${r.page}`} prefetch={false} className="text-[#1e4fa3] hover:underline">{pageLabel(r.page, l)}</Link>
                          <span className="block break-all font-mono text-[11px] text-stone-500">{r.page || "/"}</span>
                        </td>
                        <td className={`${NUM} font-semibold`}>{number.format(r.total)}</td>
                        <td className={`${NUM} text-stone-500`}>{number.format(r.pt)}</td>
                        <td className={`${NUM} text-stone-500`}>{number.format(r.en)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section>
            <h2 className={H2}>{c.perDay}</h2>
            <p className="mt-1 text-sm text-stone-500">{c.perDayHint}</p>
            <div className={`${CARD} mt-4 overflow-x-auto`}>
              <table className="w-full text-left text-sm">
                <thead className="border-b border-stone-200 text-stone-500">
                  <tr>
                    <th scope="col" className={TH}>{c.day}</th>
                    <th scope="col" className={`${TH} text-right`} colSpan={2}>{c.views}</th>
                    <th scope="col" className={TH}>{c.topOfDay}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {measured.map((d) => (
                    <tr key={d.day} className={d.day === selected?.day ? "bg-stone-100" : "hover:bg-stone-50"}>
                      <th scope="row" className="whitespace-nowrap py-2 pr-4 font-normal">
                        <Link href={`${base}?dias=${period}&dia=${d.day}#ranking`} prefetch={false} className="text-[#1e4fa3] hover:underline">
                          {formatDay(d.day)}
                        </Link>
                      </th>
                      <td className="w-2/5 min-w-28 py-2 pr-3"><Bar value={d.total} max={maxDay} /></td>
                      <td className={NUM}>{number.format(d.total)}</td>
                      <td className="min-w-48 py-2 text-stone-700">
                        {d.top ? <>{pageLabel(d.top.page, l)} <span className="text-stone-500">({number.format(d.top.total)})</span></> : "–"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      <Requests report={requests} locale={l} />
    </div>
  );
}
