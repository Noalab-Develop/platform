import { getProjects, sortedStudies } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";
import { getDictionary } from "@/locales";

export const dynamic = "force-static";

/** Resumo em texto puro do perfil, para LLMs e ferramentas de triagem (llms.txt). */
export function GET() {
  const t = getDictionary("en");
  const s = t.site;
  const lines: string[] = [
    `# ${s.author}`,
    "",
    `> ${s.tagline}`,
    "",
    ...s.about,
    "",
    "## Profile",
    ...s.facts.map((f) => `- ${f.label}: ${f.value}`),
    "- LinkedIn: https://www.linkedin.com/in/henrialbano",
    "- GitHub: https://github.com/Heinric",
    "- Email: noalabconsulting@protonmail.com",
    `- About page: ${SITE_URL}/en/sobre (Portuguese: ${SITE_URL}/pt/sobre)`,
    "",
    "## Career",
    ...s.timeline.map((i) => `- ${i.period} | ${i.place} | ${i.role}: ${i.detail}`),
    "",
    "## Projects (professional work and personal labs)",
  ];
  for (const p of getProjects("en")) {
    lines.push(
      "",
      `### ${p.title} (${p.period})`,
      `URL: ${SITE_URL}/en/projetos/${p.slug}`,
      `Role: ${p.role}`,
      `Summary: ${p.description}`,
      `Problem: ${p.problem}`,
      `Solution: ${p.solution}`,
      `Stack: ${p.stack.join(", ")}`,
      "Results:",
      ...p.results.map((r) => `- ${r}`),
    );
  }
  lines.push(
    "",
    "## Currently studying (study notes, not claimed as professional experience)",
    ...sortedStudies().map((st) => `- ${st.title.en}: ${st.summary.en} (${SITE_URL}/en/estudos/${st.slug})`),
    "",
  );
  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
