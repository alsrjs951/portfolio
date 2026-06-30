import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type SectionProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function Section({
  id,
  index,
  eyebrow,
  title,
  description,
  children,
  className = "",
}: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal className="mb-12 sm:mb-16">
          <div className="flex items-center gap-3 font-mono text-xs sm:text-sm">
            <span className="text-accent">{index}</span>
            <span className="h-px w-8 bg-accent/40" />
            <span className="uppercase tracking-[0.25em] text-fg-subtle">
              {eyebrow}
            </span>
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 max-w-2xl text-fg-muted">{description}</p>
          ) : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
