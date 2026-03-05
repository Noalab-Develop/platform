import { Reveal } from "@/components/Reveal";

export interface ProjectItem {
  title: string;
  role: string;
  description: string;
  stack: string[];
  highlights: string[];
}

interface Props {
  tag: string;
  heading: string;
  description: string;
  items: ProjectItem[];
}

export function ProjectsSection({ tag, heading, description, items }: Props) {
  return (
    <section id="projetos" className="mx-auto max-w-7xl px-6 py-24">
      <Reveal direction="up">
        <div className="mb-14 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
            {tag}
          </span>
          <h2 className="mt-3 font-[var(--font-sora)] text-2xl font-semibold text-white">
            {heading}
          </h2>
          <p className="mt-3 text-sm text-gray-400 max-w-xl mx-auto leading-relaxed">
            {description}
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {items.map((project, i) => (
          <Reveal key={project.title} direction="up" delay={i % 2 === 0 ? 0 : 120}>
            <div className="flex flex-col gap-5 rounded-2xl border border-white/8 bg-[#0b1f38] p-7 h-full">

              <div className="flex items-start justify-between gap-4">
                <span className="font-[var(--font-sora)] text-4xl font-bold text-white/8 leading-none select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full border border-blue-500/20 bg-blue-600/10 px-2.5 py-1 text-[11px] font-semibold text-blue-400 whitespace-nowrap">
                  {project.role}
                </span>
              </div>

              <div>
                <h3 className="font-[var(--font-sora)] text-base font-semibold text-white leading-snug">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white/5 border border-white/8 px-2.5 py-1 text-[11px] font-medium text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="space-y-2.5 border-t border-white/8 pt-4 mt-auto">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    <span className="text-sm text-gray-400 leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>

            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
