import type { Metadata } from "next";
import { locales, type Locale } from "@/locales";

export const SITE_URL = "https://noalab.vercel.app";

export const htmlLang: Record<Locale, string> = { pt: "pt-BR", en: "en" };

/** Canonical + hreflang para uma página que existe em todos os idiomas. */
export function alternates(locale: Locale, path = ""): Metadata["alternates"] {
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [htmlLang[l], `/${l}${path}`]),
  );
  languages["x-default"] = `/pt${path}`;
  return { canonical: `/${locale}${path}`, languages };
}
