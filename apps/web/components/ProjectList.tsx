import Link from "next/link";
import { Tags } from "@/components/Tags";
import type { Dictionary, Locale } from "@/locales";

type Project = Dictionary["projects"][number];

interface Props {
  locale: Locale;
  projects: Project[];
  otherLabel: string;
  count: { one: string; many: string };
}

export function ProjectList({ locale, projects, otherLabel, count }: Props) {
  const groups = new Map<string, Project[]>();
  for (const p of projects) {
    const key = p.year ? String(p.year) : otherLabel;
    groups.set(key, [...(groups.get(key) ?? []), p]);
  }

  return (
    <div className="space-y-10">
      {[...groups.entries()].map(([group, items]) => (
        <section key={group}>
          <div className="mb-4 flex items-center gap-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-stone-700">{group}</h3>
            <span className="h-px flex-1 bg-stone-200" />
            <span className="font-mono text-xs text-stone-500">
              {items.length} {items.length === 1 ? count.one : count.many}
            </span>
          </div>
          <ul className="space-y-4">
            {items.map((p) => (
              <li key={p.slug} className="rounded-md border border-stone-200 bg-white p-5">
                {p.period && <p className="font-mono text-xs text-[#9a3412]">{p.period}</p>}
                <h4 className="mt-1 font-serif text-xl leading-snug">
                  <Link href={`/${locale}/projetos/${p.slug}`} className="text-[#1e4fa3] hover:underline">
                    {p.title}
                  </Link>
                </h4>
                <p className="mt-2 text-[15px] leading-relaxed text-stone-700">{p.description}</p>
                <div className="mt-3">
                  <Tags locale={locale} tags={p.tags} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
