"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Avisa o servidor a cada página aberta, inclusive na navegação sem recarregar. Não usa cookies. */
export function PageViews() {
  const pathname = usePathname();
  useEffect(() => {
    let path = pathname;
    try {
      path = decodeURIComponent(pathname);
    } catch {
      // Caminho malformado: segue como veio e o servidor descarta.
    }
    navigator.sendBeacon?.("/api/analytics/view", path);
  }, [pathname]);
  return null;
}
