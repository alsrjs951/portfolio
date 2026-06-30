import { Section } from "./section";
import { Reveal } from "./reveal";
import { about } from "@/lib/content";

export function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title="소개">
      <div className="grid gap-10 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          {about.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p className="text-lg leading-relaxed text-fg-muted">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <ul className="card divide-y divide-line p-2">
            {about.facts.map((fact) => (
              <li
                key={fact.label}
                className="flex items-center justify-between gap-4 px-4 py-3.5"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-fg-subtle">
                  {fact.label}
                </span>
                <span className="text-right text-sm font-medium text-fg">
                  {fact.value}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
