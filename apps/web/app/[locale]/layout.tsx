import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { PageViews } from "@/components/PageViews";
import { RegisterServiceWorker } from "@/components/Pwa";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL, htmlLang, pageMetadata } from "@/lib/seo";
import { getDictionary, locales, type Locale } from "@/locales";
import "../globals.css";

// A Inter (subset latin, variável) fica no repositório para o build não depender do Google Fonts.
const inter = localFont({
  src: "../fonts/inter-latin-variable.woff2",
  variable: "--font-inter",
  weight: "400 700",
  display: "swap",
});

export const dynamicParams = false;

export const viewport: Viewport = {
  themeColor: "#0A2540",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const l = (await params).locale as Locale;
  const t = getDictionary(l);
  return {
    metadataBase: new URL(SITE_URL),
    ...pageMetadata({ locale: l, title: t.meta.title, description: t.meta.description }),
    authors: [{ name: t.site.author, url: `${SITE_URL}/${l}/sobre` }],
    applicationName: "NoaLab",
    appleWebApp: { capable: true, title: "NoaLab", statusBarStyle: "default" },
    icons: { apple: "/icons/apple-touch-icon.png" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const l = (await params).locale as Locale;
  const t = getDictionary(l).site;

  return (
    // A variável da Inter fica no <html> porque o globals.css a usa em :root.
    <html lang={htmlLang[l]} className={inter.variable}>
      <body className="antialiased bg-[#faf8f3]">
        <div className="min-h-screen bg-[#faf8f3] text-stone-800">
          <SiteHeader locale={l} brand={t.brand} nav={t.nav} installLabel={t.installApp} />
          <RegisterServiceWorker />
          <PageViews />
          <main className="mx-auto max-w-6xl px-5 py-10">{children}</main>
          <footer className="border-t border-stone-200">
            <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-6 text-sm text-stone-500">
              <span>© {new Date().getFullYear()} {t.brand} · {t.author}</span>
              <a href="mailto:noalabconsulting@protonmail.com" className="hover:text-stone-800">
                noalabconsulting@protonmail.com
              </a>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
