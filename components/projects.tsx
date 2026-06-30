import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./icons";
import { Section } from "./section";
import { Reveal } from "./reveal";
import { projects } from "@/lib/content";

export function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title="프로젝트"
      description="RAG와 온디바이스 AI를 중심으로 진행한 프로젝트입니다. 두 프로젝트 모두 현재 활발히 개발 중입니다."
    >
      <div className="space-y-8">
        {projects.map((project) => (
          <Reveal key={project.title} delay={0.04}>
            <article className="card card-hover overflow-hidden">
              <div className="grid gap-8 p-7 sm:p-9 lg:grid-cols-2">
                {/* meta */}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                      {project.type}
                    </span>
                    <span className="rounded-full border border-line bg-white/5 px-3 py-1 text-xs text-fg-muted">
                      {project.status}
                      {project.period ? ` · ${project.period}` : ""}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-bold tracking-tight">
                    {project.title}
                  </h3>
                  {project.titleEn ? (
                    <p className="mt-1 font-mono text-sm text-fg-subtle">
                      {project.titleEn}
                    </p>
                  ) : null}

                  <p className="mt-4 leading-relaxed text-fg-muted">
                    {project.description}
                  </p>

                  {project.role ? (
                    <div className="mt-5 rounded-xl border border-line border-l-2 border-l-accent bg-white/[0.03] px-4 py-3">
                      <p className="font-mono text-xs uppercase tracking-wider text-accent">
                        My Role
                      </p>
                      <p className="mt-1 text-sm font-medium text-fg">
                        {project.role}
                      </p>
                    </div>
                  ) : null}

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-line bg-bg-card px-2.5 py-1 font-mono text-xs text-fg-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-white/5"
                    >
                      <GithubIcon size={16} />
                      <span className="font-mono text-xs">{project.repo}</span>
                      <ArrowUpRight size={15} className="text-fg-subtle" />
                    </a>
                  ) : null}
                </div>

                {/* highlights */}
                <div className="lg:border-l lg:border-line lg:pl-8">
                  <p className="font-mono text-xs uppercase tracking-wider text-fg-subtle">
                    주요 기여 · 핵심 기능
                  </p>
                  <ul className="mt-4 space-y-3">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-sm leading-relaxed text-fg-muted"
                      >
                        <span className="mt-[0.45rem] h-1.5 w-1.5 flex-none rounded-full grad-primary" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  {project.note ? (
                    <p className="mt-5 rounded-lg bg-white/[0.03] px-3 py-2 text-xs leading-relaxed text-fg-subtle">
                      ※ {project.note}
                    </p>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
