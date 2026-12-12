import Link from "next/link";
import { getTags } from "@/lib/content";
import { getDictionary, type Locale } from "@/locales";

export function Sidebar({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).site;
  return (
    <aside className="space-y-8 text-sm lg:sticky lg:top-6 lg:self-start">
      <div>
        <h3 className="font-serif text-lg font-semibold text-[#0A2540]">{t.sections.about}</h3>
        <p className="mt-2 leading-relaxed text-stone-700">{t.aboutShort}</p>
      </div>
      <div>
        <h3 className="font-serif text-lg font-semibold text-[#0A2540]">{t.sections.links}</h3>
        <ul className="mt-2 space-y-1 text-[#1e4fa3]">
          <li><a href="https://github.com/Heinric" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub ↗</a></li>
          <li><a href="https://www.linkedin.com/in/henrialbano" target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn ↗</a></li>
          <li>
            {/* A coluna é mais estreita que o e-mail: o <wbr> faz a quebra cair depois do @, sem mudar o texto copiado. */}
            <a href="mailto:noalabconsulting@protonmail.com" className="break-words hover:underline">
              noalabconsulting@<wbr />protonmail.com
            </a>
          </li>
        </ul>
      </div>
      <div>
        <h3 className="font-serif text-lg font-semibold text-[#0A2540]">{t.sections.tags}</h3>
        <ul className="mt-2 space-y-1 font-mono text-[13px]">
          {getTags(locale).map(([tag, n]) => (
            <li key={tag}>
              <Link href={`/${locale}/tags/${tag}`} className="text-stone-600 hover:text-[#1e4fa3]">
                #{tag} <span className="text-stone-400">({n})</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
