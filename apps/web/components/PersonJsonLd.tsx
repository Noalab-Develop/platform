import { SITE_URL } from "@/lib/seo";
import { getDictionary, type Locale } from "@/locales";

/** Dados estruturados (schema.org) para buscadores, ATS e leitores de IA. */
export function PersonJsonLd({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).site;
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/${locale}/sobre`,
    inLanguage: locale === "pt" ? "pt-BR" : "en",
    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: t.author,
      alternateName: "José Henrique Albano",
      jobTitle: "Senior Software Engineer",
      description: t.tagline,
      url: SITE_URL,
      image: `${SITE_URL}/foto-perfil.jpg`,
      email: "mailto:noalabconsulting@protonmail.com",
      address: { "@type": "PostalAddress", addressLocality: "Florianópolis", addressRegion: "SC", addressCountry: "BR" },
      worksFor: [
        { "@type": "Organization", name: "Zallpy Digital" },
        { "@type": "Organization", name: "Noalab", url: SITE_URL },
      ],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "FATEC" },
        { "@type": "CollegeOrUniversity", name: "PUC Minas" },
      ],
      knowsLanguage: ["pt-BR", "en", "fr", "es"],
      knowsAbout: [
        "Software Engineering", "Distributed Systems", "Backend Development",
        "Python", "Go", "Node.js", "TypeScript",
        "Large Language Models", "Retrieval-Augmented Generation", "AI Agents", "AI Guardrails", "Amazon Bedrock",
        "AWS", "Kubernetes", "Apache Airflow", "PostgreSQL", "pgvector",
        "Information Security", "ISO 27001", "OWASP Top 10",
      ],
      sameAs: ["https://www.linkedin.com/in/henrialbano", "https://github.com/Heinric"],
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
