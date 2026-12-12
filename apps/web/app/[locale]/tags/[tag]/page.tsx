import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectList } from "@/components/ProjectList";
import { Tags } from "@/components/Tags";
import { formatDate, getProjects, getTags, sortedStudies } from "@/lib/content";
import { htmlLang, pageMetadata } from "@/lib/seo";
import { translateTag } from "@/lib/tags";
import { getDictionary, locales, type Locale } from "@/locales";

type Params = Promise<{ locale: string; tag: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  const params = locales.flatMap((locale) => getTags(locale).map(([tag]) => ({ locale, tag })));
  const pages = new Set(params.map((p) => `${p.locale}/${p.tag}`));
  for (const { locale, tag } of params) {
    for (const to of locales) {
      const other = `${to}/${translateTag(tag, locale, to)}`;
      if (!pages.has(other)) throw new Error(`A tag "${locale}/${tag}" não tem equivalente "${other}". Atualize lib/tags.ts.`);
    }
  }
  return params;
}

export async function generateMetadata({ params }: { params: Params }) {
  const { locale, tag } = await params;
  const l = locale as Locale;
  const path = `/tags/${tag}`;
  return {
    ...pageMetadata({ locale: l, path, title: `#${tag}`, description: getDictionary(l).meta.description }),
    // A tag pode ter outro nome em cada idioma, então o hreflang não é o mesmo caminho com o idioma trocado.
    alternates: {
      canonical: `/${l}${path}`,
      languages: {
        ...Object.fromEntries(locales.map((to) => [htmlLang[to], `/${to}/tags/${translateTag(tag, l, to)}`])),
        "x-default": `/pt/tags/${translateTag(tag, l, "pt")}`,
      },
    },
  };
}

export default async function TagPage({ params }: { params: Params }) {
  const { locale, tag } = await params;
  const l = locale as Locale;
  const t = getDictionary(l).site;
  const projects = getProjects(l).filter((p) => p.tags.includes(tag));
  const studies = sortedStudies().filter((s) => s.tags[l].includes(tag));
  if (projects.length === 0 && studies.length === 0) notFound();

  return (
    <div className="max-w-3xl space-y-12">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-stone-500">{t.tagTitle}</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-[#0A2540]">#{tag}</h1>
      </div>

      {studies.length > 0 && (
        <section>
          <h2 className="mb-4 border-b border-stone-200 pb-2 font-serif text-2xl font-semibold text-[#0A2540]">{t.nav.studies}</h2>
          <ul className="space-y-4">
            {studies.map((s) => (
              <li key={s.slug} className="rounded-md border border-stone-200 bg-white p-5">
                <p className="font-mono text-xs text-[#9a3412]">{formatDate(s.date, l)}</p>
                <h3 className="mt-1 font-serif text-xl">
                  <Link href={`/${l}/estudos/${s.slug}`} className="text-[#1e4fa3] hover:underline">{s.title[l]}</Link>
                </h3>
                <p className="mt-2 text-[15px] text-stone-700">{s.summary[l]}</p>
                <div className="mt-3"><Tags locale={l} tags={s.tags[l]} /></div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {projects.length > 0 && (
        <section>
          <h2 className="mb-6 border-b border-stone-200 pb-2 font-serif text-2xl font-semibold text-[#0A2540]">{t.nav.projects}</h2>
          <ProjectList locale={l} projects={projects} otherLabel={t.sections.other} count={t.count} />
        </section>
      )}
    </div>
  );
}
