"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

const MARGIN = 12;

interface Props {
  label: string;
  explanation: string;
  url?: string;
  moreLabel: string;
}

/**
 * Termo com explicação. Com o mouse, abre ao passar por cima; no toque e no teclado, ao acionar o
 * botão. Um clique fixa a explicação aberta. Fecha com Esc, clique fora ou ao sair com o foco.
 */
export function GlossaryTerm({ label, explanation, url, moreLabel }: Props) {
  const id = useId();
  const root = useRef<HTMLSpanElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const popup = useRef<HTMLSpanElement>(null);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [state, setState] = useState<"closed" | "hover" | "pinned">("closed");
  const open = state !== "closed";

  // Mantém a caixa dentro da tela: desloca na horizontal e sobe quando não cabe embaixo.
  useLayoutEffect(() => {
    const box = popup.current;
    const anchor = button.current;
    if (!open || !box || !anchor) return;
    const place = () => {
      const a = anchor.getBoundingClientRect();
      const width = box.offsetWidth;
      const max = document.documentElement.clientWidth - MARGIN - width;
      const left = Math.max(MARGIN, Math.min(a.left, max));
      const above = a.bottom + box.offsetHeight + MARGIN > window.innerHeight && a.top > box.offsetHeight + MARGIN;
      box.style.left = `${left - a.left}px`;
      box.style.top = above ? "auto" : "100%";
      box.style.bottom = above ? "100%" : "auto";
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (popup.current?.contains(document.activeElement)) button.current?.focus();
      setState("closed");
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setState("closed");
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(closing.current), []);

  return (
    <span
      ref={root}
      className="relative inline-block"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(closing.current);
        setState((s) => (s === "closed" ? "hover" : s));
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        closing.current = setTimeout(() => setState((s) => (s === "hover" ? "closed" : s)), 150);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setState("closed");
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-describedby={open ? id : undefined}
        onClick={() => setState((s) => (s === "pinned" ? "closed" : "pinned"))}
        className="cursor-help rounded-sm text-left underline decoration-[#1e4fa3] decoration-dotted decoration-2 underline-offset-4 hover:text-[#1e4fa3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e4fa3]"
      >
        {label}
      </button>
      {open ? (
        <span ref={popup} className="absolute z-20 block w-80 max-w-[calc(100vw-24px)] py-1.5">
          <span className="block rounded-md border border-stone-300 bg-white p-3 text-left text-sm leading-relaxed text-stone-700 shadow-lg">
            <span id={id}>{explanation}</span>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" className="mt-2 block text-[#1e4fa3] underline">
                {moreLabel}
              </a>
            ) : null}
          </span>
        </span>
      ) : null}
    </span>
  );
}
