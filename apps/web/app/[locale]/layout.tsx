import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { PageViews } from "@/components/PageViews";
import { RegisterServiceWorker } from "@/components/Pwa";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL, alternates, htmlLang } from "@/lib/seo";
import { getDictionary, locales, type Locale } from "@/locales";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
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
    title: t.meta.title,
    description: t.meta.description,
    authors: [{ name: t.site.author, url: `${SITE_URL}/${l}/sobre` }],
    alternates: alternates(l),
    applicationName: "Noalab",
    appleWebApp: { capable: true, title: "Noalab", statusBarStyle: "default" },
    icons: { apple: "/icons/apple-touch-icon.png" },
    openGraph: {
      type: "profile",
      siteName: t.site.brand,
      locale: l === "pt" ? "pt_BR" : "en_US",
      title: t.meta.title,
      description: t.meta.description,
      images: ["/foto-perfil.jpg"],
    },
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
    <html lang={htmlLang[l]}>
      <body className={`${inter.variable} antialiased bg-[#faf8f3]`}>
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
