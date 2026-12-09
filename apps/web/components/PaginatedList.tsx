"use client";

import { Children, useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";

interface Labels {
  previous: string;
  next: string;
  page: string; // "Página {n} de {total}"
  nav: string;
}

interface Props {
  /** Ids dos itens, na mesma ordem dos filhos (o id do <li> de cada CVE). */
  ids: string[];
  pageSize: number;
  labels: Labels;
  children: ReactNode;
}

// O endereço (?pagina=N e #CVE-...) é o estado da paginação: o link pode ser compartilhado e o
// botão voltar do navegador funciona. Lido com useSyncExternalStore para não depender de Suspense.
const NAV_EVENT = "paginatedlist:navigate";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("hashchange", onChange);
  window.addEventListener(NAV_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener(NAV_EVENT, onChange);
  };
}

const getLocation = () => `${window.location.search}${window.location.hash}`;
const getServerLocation = () => "";

function pageFromLocation(loc: string, ids: string[], pageSize: number, total: number): number {
  const hash = decodeURIComponent(loc.split("#")[1] ?? "");
  const index = hash ? ids.indexOf(hash) : -1;
  if (index >= 0) return Math.floor(index / pageSize) + 1; // link direto para uma CVE (vindo da página inicial)
  const n = Number(new URLSearchParams(loc.split("#")[0]).get("pagina"));
  return Number.isInteger(n) && n >= 1 && n <= total ? n : 1;
}

export function PaginatedList({ ids, pageSize, labels, children }: Props) {
  const items = Children.toArray(children);
  const total = Math.max(1, Math.ceil(items.length / pageSize));
  const loc = useSyncExternalStore(subscribe, getLocation, getServerLocation);
  const page = pageFromLocation(loc, ids, pageSize, total);
  const top = useRef<HTMLDivElement>(null);

  // Ao chegar por um link #CVE-..., abre a mitigação daquela CVE e rola até ela.
  useEffect(() => {
    const hash = decodeURIComponent(loc.split("#")[1] ?? "");
    if (!hash) return;
    const el = document.getElementById(hash);
    el?.querySelector("details")?.setAttribute("open", "");
    el?.scrollIntoView({ block: "start" });
  }, [loc]);

  function go(n: number) {
    const url = new URL(window.location.href);
    url.hash = "";
    if (n === 1) url.searchParams.delete("pagina");
    else url.searchParams.set("pagina", String(n));
    window.history.pushState(null, "", url);
    window.dispatchEvent(new Event(NAV_EVENT));
    top.current?.scrollIntoView({ block: "start" });
  }

  const start = (page - 1) * pageSize;
  const pages = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <div ref={top} className="scroll-mt-6">
      <ul className="space-y-4">{items.slice(start, start + pageSize)}</ul>
      {total > 1 && (
        <nav aria-label={labels.nav} className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
          <button
            type="button"
            onClick={() => go(page - 1)}
            disabled={page === 1}
            className="rounded border border-stone-300 bg-white px-3 py-1.5 text-[#1e4fa3] hover:border-[#1e4fa3] disabled:cursor-default disabled:border-stone-200 disabled:text-stone-400"
          >
            ← {labels.previous}
          </button>
          <ol className="flex flex-wrap items-center gap-1 font-mono text-xs">
            {pages.map((n) => (
              <li key={n}>
                <button
                  type="button"
                  onClick={() => go(n)}
                  aria-current={n === page ? "page" : undefined}
                  aria-label={labels.page.replace("{n}", String(n)).replace("{total}", String(total))}
                  className={
                    n === page
                      ? "min-w-8 rounded bg-[#0A2540] px-2 py-1.5 text-white"
                      : "min-w-8 rounded px-2 py-1.5 text-stone-600 hover:bg-stone-200"
                  }
                >
                  {n}
                </button>
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={() => go(page + 1)}
            disabled={page === total}
            className="rounded border border-stone-300 bg-white px-3 py-1.5 text-[#1e4fa3] hover:border-[#1e4fa3] disabled:cursor-default disabled:border-stone-200 disabled:text-stone-400"
          >
            {labels.next} →
          </button>
        </nav>
      )}
    </div>
  );
}
