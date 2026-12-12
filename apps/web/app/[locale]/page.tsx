import Link from "next/link";
import { ProjectList } from "@/components/ProjectList";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { Sidebar } from "@/components/Sidebar";
import { Tags } from "@/components/Tags";
import { VulnFeed } from "@/components/VulnFeed";
import { formatDate, getProjects, labs, sortedStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { getDictionary, locales, type Locale } from "@/locales";

// O feed de vulnerabilidades na lateral é atualizado de hora em hora (ISR).
export const revalidate = 3600;
// As consultas ao NVD podem levar dezenas de segundos.
export const maxDuration = 60;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDictionary(locale);
  return pageMetadata({ locale: locale as Locale, title: t.meta.title, description: t.meta.description });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const l = (await params).locale as Locale;
  const t = getDictionary(l).site;
  const studies = sortedStudies().slice(0, 5);

  return (
    <>
      <PersonJsonLd locale={l} />
      <h1 className="font-serif text-3xl font-semibold text-[#0A2540]">{t.author}</h1>
      <p className="mt-1 max-w-3xl text-[15px] text-stone-600">{t.tagline}</p>
      <p className="mt-6 max-w-3xl font-serif text-xl leading-relaxed whitespace-pre-line text-stone-700">{t.intro}</p>

      {/* No celular a lateral fica no fim da página, então o feed aparece aqui, mais curto. */}
      <div className="mt-8 lg:hidden">
        <VulnFeed locale={l} limit={3} />
      </div>

      {/* Computador: sobre e links à esquerda, conteúdo no meio, feed de vulnerabilidades à direita.
          Celular: o feed fica acima (bloco anterior) e o sobre e os links vão para o fim. */}
      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[200px_minmax(0,1fr)_260px] lg:gap-10">
        <div className="min-w-0 space-y-12">
          <section>
            <h2 className="border-b border-stone-200 pb-2 font-serif text-2xl font-semibold text-[#0A2540]">
              {t.sections.studies}
            </h2>
            {studies.length === 0 ? (
              <p className="mt-4 text-stone-500">{t.studiesEmpty}</p>
            ) : (
              <ul className="mt-4 space-y-4">
                {studies.map((s) => (
                  <li key={s.slug} className="rounded-md border border-stone-200 bg-white p-5">
                    <p className="font-mono text-xs text-[#9a3412]">{formatDate(s.date, l)}</p>
                    <h3 className="mt-1 font-serif text-xl">
                      <Link href={`/${l}/estudos/${s.slug}`} className="text-[#1e4fa3] hover:underline">
                        {s.title[l]}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[15px] text-stone-700">{s.summary[l]}</p>
                    <div className="mt-3"><Tags locale={l} tags={s.tags[l]} /></div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2 className="border-b border-stone-200 pb-2 font-serif text-2xl font-semibold text-[#0A2540]">
              {t.labs.title}
            </h2>
            <p className="mt-3 text-[15px] text-stone-600">{t.labs.intro}</p>
            <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {labs.map((lab) => (
                <li key={lab.slug} className="flex flex-col rounded-md border border-stone-200 bg-white p-5">
                  <h3 className="font-serif text-lg text-[#0A2540]">{lab.title[l]}</h3>
                  <p className="mt-2 flex-1 text-[14px] text-stone-700">{lab.summary[l]}</p>
                  <p className="mt-3 font-mono text-xs text-stone-500">{lab.stack.join(" · ")}</p>
                  <a href={lab.url} target="_blank" rel="noopener noreferrer"
                     className="mt-3 font-mono text-xs text-[#1e4fa3] hover:underline">
                    {t.labs.code} → github.com/Heinric/{lab.slug}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-6 border-b border-stone-200 pb-2 font-serif text-2xl font-semibold text-[#0A2540]">
              {t.sections.projects}
            </h2>
            <ProjectList locale={l} projects={getProjects(l)} otherLabel={t.sections.other} count={t.count} />
          </section>
        </div>

        <div className="lg:order-first">
          <Sidebar locale={l} />
        </div>

        <aside className="hidden lg:sticky lg:top-6 lg:block lg:self-start">
          <VulnFeed locale={l} limit={6} />
        </aside>
      </div>
    </>
  );
}
