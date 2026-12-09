import type { MetadataRoute } from "next";
import { studies } from "@/lib/content";
import { SITE_URL, alternates } from "@/lib/seo";
import { getDictionary, locales } from "@/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/sobre",
    "/projetos",
    "/estudos",
    "/vulnerabilidades",
    ...getDictionary("pt").projects.map((p) => `/projetos/${p.slug}`),
    ...studies.map((s) => `/estudos/${s.slug}`),
  ];
  return locales.flatMap((l) =>
    paths.map((path) => {
      const langs = alternates(l, path)?.languages as Record<string, string>;
      return {
        url: `${SITE_URL}/${l}${path}`,
        alternates: {
          languages: Object.fromEntries(Object.entries(langs).map(([k, v]) => [k, `${SITE_URL}${v}`])),
        },
      };
    }),
  );
}
