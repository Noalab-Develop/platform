"use client";

import { Reveal } from "@/components/Reveal";
import {
  SiPython,
  SiNodedotjs,
  SiDotnet,
  SiCplusplus,
  SiSalesforce,
  SiApacheairflow,
  SiGo,
  SiHashicorp,
  SiOwasp,
} from "react-icons/si";
import type { IconType } from "react-icons";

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

const TECH_ICONS: Record<string, IconType> = {
  Python: SiPython,
  Go: SiGo,
  "Node.js": SiNodedotjs,
  ".NET": SiDotnet,
  "ASP.NET Web API": SiDotnet,
  "C++": SiCplusplus,
  Salesforce: SiSalesforce,
  "Apache Airflow": SiApacheairflow,
  "Cofre de Senhas": SiHashicorp,
  "Password Vault": SiHashicorp,
  "OWASP Top 10": SiOwasp,
};

function TechTag({ name }: { name: string }) {
  const Icon = TECH_ICONS[name];
  return (
    <span className="flex items-center gap-1.5 rounded-md border border-white/8 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-gray-300 transition hover:border-blue-500/30 hover:bg-blue-600/5">
      {Icon && <Icon size={11} className="shrink-0 text-blue-400/70" aria-hidden />}
      {name}
    </span>
  );
}

function CardHighlights({ highlights }: { highlights: string[] }) {
  return (
    <ul className="space-y-2.5">
      {highlights.map((h) => (
        <li key={h} className="flex items-start gap-2.5">
          <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500/70" />
          <span className="text-sm text-gray-400 leading-relaxed">{h}</span>
        </li>
      ))}
    </ul>
  );
}

function CardMeta({ project, index }: { project: ProjectItem; index: number }) {
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-[10px] uppercase tracking-widest text-blue-400/50 select-none">
          project.{String(index + 1).padStart(2, "0")}
        </span>
        <span className="rounded-full border border-blue-500/20 bg-blue-600/10 px-2.5 py-1 text-[11px] font-semibold text-blue-400 whitespace-nowrap">
          {project.role}
        </span>
      </div>

      <h3 className="font-[var(--font-sora)] text-base font-semibold text-white leading-snug">
        {project.title}
      </h3>

      <p className="text-sm text-gray-400 leading-relaxed">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <TechTag key={tech} name={tech} />
        ))}
      </div>
    </>
  );
}

export function ProjectsSection({ tag, heading, description, items }: Props) {
  const isOddTotal = items.length % 2 !== 0;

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
        {items.map((project, i) => {
          const isLastOdd = isOddTotal && i === items.length - 1;

          return (
            <Reveal
              key={project.title}
              direction="up"
              delay={isLastOdd ? 0 : i % 2 === 0 ? 0 : 120}
              className={isLastOdd ? "md:col-span-2" : ""}
            >
              <div className="project-card group relative h-full overflow-hidden rounded-2xl border border-white/8 bg-[#0b1f38] p-7">
                {/* Top accent line */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent transition-opacity duration-300 group-hover:via-blue-400/70" />

                {isLastOdd ? (
                  /* Full-width horizontal layout for the lone last card */
                  <div className="flex flex-col gap-5 md:flex-row md:gap-10">
                    <div className="flex flex-1 flex-col gap-4">
                      <CardMeta project={project} index={i} />
                    </div>
                    <div className="flex flex-1 flex-col justify-center gap-2.5 border-t border-white/8 pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-blue-400/40 mb-1">
                        highlights
                      </span>
                      <CardHighlights highlights={project.highlights} />
                    </div>
                  </div>
                ) : (
                  /* Standard vertical layout */
                  <div className="flex h-full flex-col gap-4">
                    <CardMeta project={project} index={i} />
                    <div className="mt-auto border-t border-white/8 pt-4">
                      <CardHighlights highlights={project.highlights} />
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
