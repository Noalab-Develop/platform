import type { Metadata } from "next";
import { getDictionary, locales, type Locale } from "@/locales";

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

const ogLocale: Record<Locale, string> = { pt: "pt_BR", en: "en_US" };

interface PageMeta {
  locale: Locale;
  /** Caminho sem o idioma; vazio na página inicial. */
  path?: string;
  /** Título da página, sem o nome do site. */
  title: string;
  description: string;
  type?: "website" | "profile" | "article";
  /** AAAA-MM-DD, só para type "article". */
  publishedTime?: string;
}

/**
 * Metadados de uma página: título, descrição, canonical, hreflang, Open Graph e Twitter Card.
 * O Next não combina o openGraph da página com o do layout, por isso o objeto sai sempre completo.
 */
export function pageMetadata({ locale, path = "", title, description, type = "website", publishedTime }: PageMeta): Metadata {
  const t = getDictionary(locale);
  // Foto quadrada: pede o cartão "summary"; o "summary_large_image" cortaria a imagem.
  const image = { url: "/foto-perfil.jpg", width: 640, height: 640, alt: t.site.author };
  const common = {
    siteName: t.site.brand,
    locale: ogLocale[locale],
    alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    url: `/${locale}${path}`,
    title,
    description,
    images: [image],
  };
  return {
    title: title === t.meta.siteName ? title : `${title} | ${t.meta.siteName}`,
    description,
    alternates: alternates(locale, path),
    openGraph:
      type === "article" ? { ...common, type, publishedTime, authors: [`${SITE_URL}/${locale}/sobre`] } : { ...common, type },
    twitter: { card: "summary", title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}
