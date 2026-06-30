import { Section } from "./section";
import { Reveal } from "./reveal";
import { skillGroups } from "@/lib/content";

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Skills"
      title="기술 스택"
      className="border-y border-line bg-white/[0.015]"
      description="주력 언어는 Python·Java·C/C++이며, RAG·정보 검색 프로젝트를 진행하며 아래 AI 스택을 직접 다뤘습니다."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.05}>
            <div className="card card-hover h-full p-6">
              <h3 className="font-mono text-sm text-accent">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-line bg-bg-card px-3 py-1.5 text-sm text-fg-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
