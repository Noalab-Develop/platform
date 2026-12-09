"use client";

import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

/** Registra o service worker (só em produção, para não atrapalhar o desenvolvimento). */
export function RegisterServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(() => {
      // Sem service worker o site continua funcionando normalmente; só não fica disponível offline.
    });
  }, []);
  return null;
}

/**
 * Botão "Instalar app". Aparece só quando o navegador avisa que o site pode ser instalado
 * (Chrome, Edge e Android). No iPhone a instalação é pelo "Compartilhar → Adicionar à Tela de Início".
 */
export function InstallButton({ label }: { label: string }) {
  const [prompt, setPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setPrompt(null);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!prompt) return null;
  return (
    <button
      type="button"
      onClick={async () => {
        await prompt.prompt();
        await prompt.userChoice;
        setPrompt(null);
      }}
      className="rounded border border-[#0A2540] px-2 py-0.5 font-mono text-xs text-[#0A2540] hover:bg-[#0A2540] hover:text-white"
    >
      {label}
    </button>
  );
}
