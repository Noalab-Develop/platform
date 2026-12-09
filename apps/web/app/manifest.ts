import type { MetadataRoute } from "next";

/** Manifesto do PWA: permite instalar o site como app (Android, Chrome, Edge e iOS pelo "Adicionar à Tela de Início"). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Noalab · José Henrique de Sousa Albano",
    short_name: "Noalab",
    description:
      "Diário de engenharia de José Henrique: projetos, estudos e um feed de vulnerabilidades críticas do NVD.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#faf8f3",
    theme_color: "#0A2540",
    lang: "pt-BR",
    dir: "ltr",
    categories: ["developer", "education", "security"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Vulnerabilidades", short_name: "CVEs", url: "/pt/vulnerabilidades", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Estudos", url: "/pt/estudos", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Projetos", url: "/pt/projetos", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
