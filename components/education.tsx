import { Award, GraduationCap } from "lucide-react";
import { Section } from "./section";
import { Reveal } from "./reveal";
import { credentials, education } from "@/lib/content";

export function Education() {
  return (
    <Section
      id="education"
      index="06"
      eyebrow="Education"
      title="학력 & 자격증"
      className="border-y border-line bg-white/[0.015]"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="card h-full p-7">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-accent/15 text-accent">
                <GraduationCap size={22} />
              </span>
              <div>
                <h3 className="text-xl font-bold">{education.school}</h3>
                <p className="mt-0.5 text-accent">{education.major}</p>
              </div>
            </div>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex gap-3">
                <dt className="w-12 flex-none pt-0.5 font-mono text-xs text-fg-subtle">
                  기간
                </dt>
                <dd className="text-fg-muted">{education.period}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-12 flex-none pt-0.5 font-mono text-xs text-fg-subtle">
                  위치
                </dt>
                <dd className="text-fg-muted">{education.location}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-12 flex-none pt-0.5 font-mono text-xs text-fg-subtle">
                  현황
                </dt>
                <dd className="text-fg-muted">{education.detail}</dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="space-y-4">
            {credentials.map((cred) => (
              <div key={cred.title} className="card card-hover p-5">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-accent-2/15 text-accent-2">
                    <Award size={20} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="text-base font-semibold">{cred.title}</h3>
                      {cred.highlight ? (
                        <span className="rounded-full bg-accent-2/10 px-2.5 py-0.5 font-mono text-xs text-accent-2">
                          {cred.highlight}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm text-fg-subtle">{cred.issuer}</p>
                    <p className="mt-1.5 text-sm text-fg-muted">{cred.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
