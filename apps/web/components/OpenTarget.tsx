"use client";

import { useEffect } from "react";

/** Abre o <details> do item indicado no endereço (#CVE-...), vindo do feed da página inicial. */
export function OpenTarget() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      el?.querySelector("details")?.setAttribute("open", "");
      el?.scrollIntoView({ block: "start" });
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
