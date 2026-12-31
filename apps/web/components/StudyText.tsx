import { GlossaryTerm } from "@/components/GlossaryTerm";
import { getGlossaryEntry } from "@/lib/glossary";
import { getDictionary, type Locale } from "@/locales";

const TERM = /\[\[([^\]|]+)\|([^\]]+)\]\]/g;

/** Parágrafo de um estudo, com os termos [[id|texto]] ligados ao glossário. "## " no início vira subtítulo. */
export function StudyText({ locale, text }: { locale: Locale; text: string }) {
  if (text.startsWith("## ")) {
    return <h2 className="pt-4 font-serif text-2xl font-semibold leading-snug text-[#0A2540]">{text.slice(3)}</h2>;
  }
  const t = getDictionary(locale).site.glossary;
  const parts: React.ReactNode[] = [];
  let end = 0;
  for (const match of text.matchAll(TERM)) {
    const [raw, id, label] = match;
    const { text: explanation, url } = getGlossaryEntry(id);
    const englishOnly = typeof url === "string" && locale !== "en";
    parts.push(
      text.slice(end, match.index),
      <GlossaryTerm
        key={match.index}
        label={label}
        explanation={explanation[locale]}
        url={typeof url === "string" ? url : url?.[locale]}
        moreLabel={englishOnly ? t.moreInEnglish : t.more}
      />,
    );
    end = match.index + raw.length;
  }
  parts.push(text.slice(end));
  return <p>{parts}</p>;
}
