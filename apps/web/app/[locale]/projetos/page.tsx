import { ProjectList } from "@/components/ProjectList";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { getDictionary, type Locale } from "@/locales";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const l = (await params).locale as Locale;
  const t = getDictionary(l);
  return pageMetadata({ locale: l, path: "/projetos", title: t.site.nav.projects, description: t.meta.description });
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const l = (await params).locale as Locale;
  const t = getDictionary(l).site;
  return (
    <div className="max-w-3xl">
      <h1 className="mb-8 font-serif text-3xl font-semibold text-[#0A2540]">{t.nav.projects}</h1>
      <ProjectList locale={l} projects={getProjects(l)} otherLabel={t.sections.other} count={t.count} />
    </div>
  );
}
