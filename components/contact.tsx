import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon } from "./icons";
import { Section } from "./section";
import { Reveal } from "./reveal";
import { profile } from "@/lib/content";

export function Contact() {
  return (
    <Section id="contact" index="07" eyebrow="Contact" title="연락처">
      <Reveal>
        <div className="card relative overflow-hidden p-8 text-center sm:p-14">
          <div className="pointer-events-none absolute -top-20 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-accent/20 blur-[100px]" />
          <div className="relative">
            <h3 className="mx-auto max-w-xl text-2xl font-bold tracking-tight sm:text-3xl">
              함께 좋은 것을 만들고 싶습니다.
            </h3>
            <p className="mx-auto mt-4 max-w-lg leading-relaxed text-fg-muted">
              {profile.status}입니다. 채용·협업 제안이나 궁금한 점이 있다면 언제든 편하게
              연락해 주세요.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full grad-primary px-5 py-3 text-sm font-semibold text-bg transition-transform hover:scale-[1.03]"
              >
                <Mail size={16} />
                {profile.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm font-medium text-fg transition-colors hover:bg-white/5"
              >
                <GithubIcon size={16} />
                GitHub
                <ArrowUpRight size={15} className="text-fg-subtle" />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
