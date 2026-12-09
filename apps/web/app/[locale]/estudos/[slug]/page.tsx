import Link from "next/link";
import { notFound } from "next/navigation";
import { Tags } from "@/components/Tags";
import { formatDate, getLab, studies } from "@/lib/content";
import { alternates } from "@/lib/seo";
import { getDictionary, locales, type Locale } from "@/locales";

type Params = Promise<{ locale: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => studies.map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const l = locale as Locale;
  const s = studies.find((x) => x.slug === slug);
  const t = getDictionary(l);
  return s
    ? { title: `${s.title[l]} | ${t.meta.siteName}`, description: s.summary[l], alternates: alternates(l, `/estudos/${slug}`) }
    : {};
}

export default async function StudyPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const l = locale as Locale;
  const study = studies.find((s) => s.slug === slug);
  if (!study) notFound();
  const t = getDictionary(l);

  return (
    <article className="mx-auto max-w-3xl">
      <Link href={`/${l}/estudos`} className="font-mono text-xs text-[#1e4fa3] hover:underline">← {t.project.back}</Link>
      <p className="mt-6 font-mono text-xs text-[#9a3412]">{formatDate(study.date, l)}</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold leading-tight text-[#0A2540]">{study.title[l]}</h1>
      <div className="mt-4"><Tags locale={l} tags={study.tags[l]} /></div>
      <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-stone-800">
        {study.body[l].map((para) => <p key={para}>{para}</p>)}
      </div>
      {study.labs?.length ? (
        <aside className="mt-10 rounded-md border border-stone-200 bg-white p-5">
          <p className="font-mono text-xs uppercase tracking-wide text-[#9a3412]">{t.site.labs.forStudy}</p>
          <ul className="mt-3 space-y-3">
            {study.labs.map((slug) => getLab(slug)).filter((lab) => lab !== undefined).map((lab) => (
              <li key={lab.slug}>
                <a href={lab.url} target="_blank" rel="noopener noreferrer" className="font-serif text-lg text-[#1e4fa3] hover:underline">
                  {lab.title[l]}
                </a>
                <p className="text-[14px] text-stone-600">{lab.summary[l]}</p>
              </li>
            ))}
          </ul>
        </aside>
      ) : null}
    </article>
  );
}
