import { getTags, studies } from "@/lib/content";
import { vulnCopy } from "@/lib/vulns/copy";
import { getDictionary, locales, type Locale } from "@/locales";

/** Páginas do site em um idioma: caminho sem o idioma ("" é a inicial) e o nome exibido no painel. */
function pagesOf(l: Locale): Map<string, string> {
  const t = getDictionary(l);
  return new Map([
    ["", l === "pt" ? "Página inicial" : "Home"],
    ["/projetos", t.site.nav.projects],
    ["/estudos", t.site.nav.studies],
    ["/vulnerabilidades", vulnCopy[l].title],
    ["/sobre", t.site.nav.about],
    ...t.projects.map((p): [string, string] => [`/projetos/${p.slug}`, p.title]),
    ...studies.map((s): [string, string] => [`/estudos/${s.slug}`, s.title[l]]),
    ...getTags(l).map(([tag]): [string, string] => [`/tags/${tag}`, `#${tag}`]),
  ]);
}

const pages: Record<Locale, Map<string, string>> = { pt: pagesOf("pt"), en: pagesOf("en") };

/** Separa "/pt/estudos/x" em idioma e caminho. */
export function splitPath(path: string): { locale: Locale; page: string } | null {
  const locale = locales.find((l) => path === `/${l}` || path.startsWith(`/${l}/`));
  return locale ? { locale, page: path.slice(locale.length + 1) } : null;
}

/** Só as páginas que existem são contadas, para ninguém encher o banco com caminhos inventados. */
export function isKnownPath(path: string): boolean {
  const parts = splitPath(path);
  return parts !== null && pages[parts.locale].has(parts.page);
}

/** Nome da página; se ela já saiu do site, o próprio caminho. */
export function pageLabel(page: string, l: Locale): string {
  return pages[l].get(page) ?? pages.pt.get(page) ?? pages.en.get(page) ?? page;
}
