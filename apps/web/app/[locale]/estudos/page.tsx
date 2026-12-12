import Link from "next/link";
import { Tags } from "@/components/Tags";
import { formatDate, sortedStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { getDictionary, type Locale } from "@/locales";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const l = (await params).locale as Locale;
  const t = getDictionary(l);
  return pageMetadata({ locale: l, path: "/estudos", title: t.site.nav.studies, description: t.meta.description });
}

export default async function StudiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const l = (await params).locale as Locale;
  const t = getDictionary(l).site;
  const items = sortedStudies();
  return (
    <div className="max-w-3xl">
      <h1 className="mb-8 font-serif text-3xl font-semibold text-[#0A2540]">{t.nav.studies}</h1>
      {items.length === 0 ? (
        <p className="text-stone-500">{t.studiesEmpty}</p>
      ) : (
        <ul className="space-y-4">
          {items.map((s) => (
            <li key={s.slug} className="rounded-md border border-stone-200 bg-white p-5">
              <p className="font-mono text-xs text-[#9a3412]">{formatDate(s.date, l)}</p>
              <h2 className="mt-1 font-serif text-xl">
                <Link href={`/${l}/estudos/${s.slug}`} className="text-[#1e4fa3] hover:underline">{s.title[l]}</Link>
              </h2>
              <p className="mt-2 text-[15px] text-stone-700">{s.summary[l]}</p>
              <div className="mt-3"><Tags locale={l} tags={s.tags[l]} /></div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
