import { Section } from "./section";
import { Reveal } from "./reveal";
import { experiences } from "@/lib/content";

export function Experience() {
  return (
    <Section id="experience" index="05" eyebrow="Experience" title="경력 · 활동">
      <div className="relative">
        <div className="absolute top-2 bottom-2 left-2 w-px bg-line" />
        <div className="space-y-10">
          {experiences.map((exp, i) => (
            <Reveal key={exp.title} delay={i * 0.06}>
              <div className="relative pl-10">
                <span className="absolute top-1 left-0 grid h-4 w-4 place-items-center rounded-full border border-accent bg-bg">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-sm text-accent">
                    {exp.period}
                  </span>
                  {exp.tag ? (
                    <span className="rounded-full border border-line bg-white/5 px-2.5 py-0.5 text-xs text-fg-muted">
                      {exp.tag}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-2 text-lg font-semibold">{exp.title}</h3>
                <p className="mt-1 text-sm text-fg-subtle">{exp.org}</p>
                <p className="mt-3 max-w-2xl leading-relaxed text-fg-muted">
                  {exp.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
