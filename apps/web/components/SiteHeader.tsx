"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { InstallButton } from "@/components/Pwa";
import { localizedPath } from "@/lib/tags";
import type { Locale } from "@/locales";

interface Props {
  locale: Locale;
  brand: string;
  nav: { projects: string; studies: string; vulns: string; about: string };
  installLabel: string;
}

export function SiteHeader({ locale, brand, nav, installLabel }: Props) {
  const pathname = usePathname() ?? `/${locale}`;
  const links = [
    { href: `/${locale}/projetos`, label: nav.projects },
    { href: `/${locale}/estudos`, label: nav.studies },
    { href: `/${locale}/vulnerabilidades`, label: nav.vulns },
    { href: `/${locale}/sobre`, label: nav.about },
  ];

  return (
    <header className="border-b border-stone-200">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5">
        <Link href={`/${locale}`} className="font-serif text-2xl font-semibold text-[#0A2540]">
          {brand}
        </Link>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-stone-600">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={pathname.startsWith(l.href) ? "text-[#0A2540] underline underline-offset-4" : "hover:text-[#0A2540]"}>
              {l.label}
            </Link>
          ))}
          <span className="flex items-center gap-2 font-mono text-xs">
            {(["pt", "en"] as const).map((lng, i) => (
              <span key={lng} className="flex items-center gap-2">
                {i > 0 && <span className="text-stone-300">|</span>}
                <Link href={localizedPath(pathname, locale, lng)} className={lng === locale ? "font-semibold text-[#0A2540]" : "text-stone-500 hover:text-[#0A2540]"}>
                  {lng.toUpperCase()}
                </Link>
              </span>
            ))}
          </span>
          <InstallButton label={installLabel} />
        </nav>
      </div>
    </header>
  );
}
