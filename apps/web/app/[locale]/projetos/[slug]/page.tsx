import Link from "next/link";
import { notFound } from "next/navigation";
import { Tags } from "@/components/Tags";
import { getLab } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { getDictionary, locales, type Locale } from "@/locales";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return locales.flatMap((locale) => getDictionary(locale).projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const t = getDictionary(locale);
  const p = t.projects.find((x) => x.slug === slug);
  return p
    ? pageMetadata({ locale: locale as Locale, path: `/projetos/${slug}`, title: p.title, description: p.metaDescription, type: "article" })
    : {};
}

function Section({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="flex items-baseline gap-3 font-serif text-2xl font-semibold text-[#0A2540]">
        <span className="w-5 font-mono text-sm text-[#9a3412]">{label}</span>
        {title}
      </h2>
      <div className="mt-3 pl-8 text-[17px] leading-relaxed text-stone-800">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const l = locale as Locale;
  const dict = getDictionary(l);
  const p = dict.projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const s = dict.project;
  const lab = getLab(slug);

  return (
    <article className="mx-auto max-w-3xl">
      <Link href={`/${l}/projetos`} className="font-mono text-xs text-[#1e4fa3] hover:underline">
        ← {s.back}
      </Link>
      {p.period && <p className="mt-6 font-mono text-xs text-[#9a3412]">{p.period}</p>}
      <h1 className="mt-2 font-serif text-4xl font-semibold leading-tight text-[#0A2540]">{p.title}</h1>
      <p className="mt-3 text-sm text-stone-500">
        {s.role}: {p.role}
      </p>
      <div className="mt-4"><Tags locale={l} tags={p.tags} /></div>
      {lab && (
        <a href={lab.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-mono text-xs text-[#1e4fa3] hover:underline">
          {dict.site.labs.code} ↗
        </a>
      )}
      <p className="mt-8 font-serif text-xl leading-relaxed text-stone-700">{p.description}</p>

      <aside className="mt-8 rounded-md border border-stone-200 bg-white p-5">
        <p className="font-mono text-xs uppercase tracking-wide text-[#9a3412]">{s.highlights}</p>
        <ul className="mt-3 grid list-disc grid-cols-1 gap-x-8 gap-y-2 pl-5 text-[15px] text-stone-800 marker:text-[#9a3412] md:grid-cols-2">
          {p.highlights.map((x) => <li key={x}>{x}</li>)}
        </ul>
      </aside>

      <Section label="S" title={s.problem}><p>{p.problem}</p></Section>
      <Section label="T" title={s.solution}><p>{p.solution}</p></Section>
      <Section label="·" title={s.tech}>
        <div className="flex flex-wrap gap-1.5">
          {p.stack.map((x) => (
            <span key={x} className="rounded border border-stone-300 bg-white px-2 py-0.5 font-mono text-[13px] text-stone-700">{x}</span>
          ))}
        </div>
      </Section>
      <Section label="A" title={s.implementation}>
        <ol className="list-decimal space-y-3 pl-5 marker:font-mono marker:text-[#9a3412]">
          {p.implementation.map((x) => <li key={x}>{x}</li>)}
        </ol>
      </Section>
      <Section label="R" title={s.results}>
        <ul className="list-disc space-y-2 pl-5 marker:text-[#9a3412]">
          {p.results.map((x) => <li key={x}>{x}</li>)}
        </ul>
      </Section>
    </article>
  );
}
