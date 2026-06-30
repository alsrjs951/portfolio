import { Reveal } from "./reveal";
import { minecraft } from "@/lib/content";

export function Minecraft() {
  return (
    <section
      id="minecraft"
      className="scroll-mt-24 border-y border-line bg-emerald-500/[0.04] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal className="mb-12 sm:mb-16">
          <div className="flex items-center gap-3 font-mono text-xs sm:text-sm">
            <span className="text-emerald-400">04</span>
            <span className="h-px w-8 bg-emerald-400/40" />
            <span className="uppercase tracking-[0.25em] text-fg-subtle">
              Origin Story
            </span>
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            마인크래프트, <span className="text-emerald-400">나의 개발 원점</span>
          </h2>
          <div className="mt-5 flex gap-1.5" aria-hidden>
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="h-3 w-3 rounded-[3px] bg-emerald-400"
                style={{ opacity: 1 - i * 0.14 }}
              />
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-fg-muted">
            {minecraft.intro}
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {minecraft.cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.08}>
              <div className="card card-hover h-full p-7">
                <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  {card.tag}
                </span>
                <h3 className="mt-4 text-xl font-bold">{card.title}</h3>
                <p className="mt-3 leading-relaxed text-fg-muted">
                  {card.description}
                </p>

                {card.details.length > 0 ? (
                  <ul className="mt-5 space-y-2">
                    {card.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex gap-3 text-sm text-fg-muted"
                      >
                        <span className="mt-[0.5rem] h-1.5 w-1.5 flex-none rounded-[2px] bg-emerald-400" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-5 rounded-xl border border-dashed border-line-strong px-4 py-6 text-center">
                    <p className="text-sm text-fg-subtle">✍️ {card.status}</p>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 text-center font-mono text-xs text-fg-subtle">
            {minecraft.footnote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
