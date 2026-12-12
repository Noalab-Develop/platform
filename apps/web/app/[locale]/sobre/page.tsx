import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { pageMetadata } from "@/lib/seo";
import { getDictionary, type Locale } from "@/locales";

const PHOTO = "/foto-perfil.jpg";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const l = (await params).locale as Locale;
  const t = getDictionary(l);
  return pageMetadata({
    locale: l,
    path: "/sobre",
    title: t.site.nav.about,
    description: `${t.site.author} · ${t.site.tagline}`,
    type: "profile",
  });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const l = (await params).locale as Locale;
  const t = getDictionary(l).site;
  const hasPhoto = fs.existsSync(path.join(process.cwd(), "public", PHOTO));

  return (
    <article className="mx-auto max-w-3xl">
      <PersonJsonLd locale={l} />
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        {hasPhoto && (
          <Image
            src={PHOTO}
            alt={t.author}
            width={320}
            height={320}
            priority
            className="h-44 w-44 shrink-0 rounded-xl border border-stone-200 object-cover"
          />
        )}
        <div>
          <h1 className="font-serif text-4xl font-semibold text-[#0A2540]">{t.author}</h1>
          <p className="mt-2 text-stone-600">{t.tagline}</p>
        </div>
      </div>

      <dl className="mt-8 grid grid-cols-1 gap-x-6 gap-y-3 rounded-md border border-stone-200 bg-white p-5 text-[15px] sm:grid-cols-[140px_1fr]">
        {t.facts.map((f) => (
          <div key={f.label} className="contents">
            <dt className="font-mono text-xs uppercase tracking-widest text-stone-500 sm:pt-0.5">{f.label}</dt>
            <dd className="text-stone-800">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 space-y-5 text-[17px] leading-relaxed text-stone-800">
        {t.about.map((p) => <p key={p}>{p}</p>)}
      </div>

      <h2 className="mt-12 font-serif text-2xl font-semibold text-[#0A2540]">{t.timelineTitle}</h2>
      <ol className="mt-5 space-y-5 border-l border-stone-300 pl-6">
        {t.timeline.map((item) => (
          <li key={item.place} className="relative">
            <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#9a3412]" />
            <p className="font-mono text-xs text-[#9a3412]">{item.period}</p>
            <p className="mt-0.5 font-semibold text-[#0A2540]">{item.place}</p>
            <p className="text-[15px] text-stone-600">{item.role}</p>
            <p className="mt-1 text-[15px] leading-relaxed text-stone-700">{item.detail}</p>
          </li>
        ))}
      </ol>

      <h2 className="mt-12 font-serif text-2xl font-semibold text-[#0A2540]">{t.contact}</h2>
      <ul className="mt-3 space-y-1 text-[#1e4fa3]">
        <li><a href="mailto:noalabconsulting@protonmail.com" className="hover:underline">noalabconsulting@protonmail.com</a></li>
        <li><a href="https://www.linkedin.com/in/henrialbano" target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn ↗</a></li>
        <li><a href="https://github.com/Heinric" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub ↗</a></li>
      </ul>
    </article>
  );
}
