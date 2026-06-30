"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { focusAreas, pipeline, profile } from "@/lib/content";
import { GithubIcon } from "./icons";
import { EASE } from "@/lib/motion";

const fade: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: EASE },
  }),
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* background */}
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="animate-float-slow pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-accent/20 blur-[120px]" />
      <div
        className="animate-float-slow pointer-events-none absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-accent-2/15 blur-[130px]"
        style={{ animationDelay: "3s" }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* left */}
        <div>
          <motion.div
            custom={0}
            variants={fade}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-3.5 py-1.5 text-sm text-fg-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.status}
          </motion.div>

          <motion.p
            custom={1}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-7 font-mono text-sm tracking-wide text-fg-subtle"
          >
            {profile.nameEn} · {profile.university}
          </motion.p>

          <motion.h1
            custom={2}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-3 text-5xl font-bold tracking-tight sm:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            custom={3}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-6 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl"
          >
            외부 서버 없이 현장에서 동작하는{" "}
            <span className="gradient-text">LLM·RAG 시스템</span>을<br />
            만드는 AI 개발자입니다.
          </motion.p>

          <motion.p
            custom={4}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-5 max-w-xl text-base leading-relaxed text-fg-muted"
          >
            {profile.intro}
          </motion.p>

          <motion.ul
            custom={5}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-7 flex flex-wrap gap-2"
          >
            {focusAreas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-line bg-bg-card px-3 py-1.5 font-mono text-xs text-fg-muted"
              >
                {area}
              </li>
            ))}
          </motion.ul>

          <motion.div
            custom={6}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full grad-primary px-5 py-3 text-sm font-semibold text-bg transition-transform hover:scale-[1.03]"
            >
              프로젝트 보기
              <ArrowDown
                size={16}
                className="transition-transform group-hover:translate-y-0.5"
              />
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
          </motion.div>
        </div>

        {/* right — retrieval pipeline visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
          className="card relative mx-auto w-full max-w-md p-5 sm:p-6"
        >
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-2 font-mono text-xs text-fg-subtle">
              retrieval_pipeline.py
            </span>
          </div>

          <p className="mt-5 font-mono text-xs text-fg-subtle">
            # {pipeline.caption}
          </p>

          <div className="mt-4 space-y-0">
            {pipeline.steps.map((step, i) => (
              <div key={step.label}>
                <div className="flex items-center gap-3 rounded-xl border border-line bg-bg-card/80 px-4 py-3">
                  <span className="font-mono text-xs text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-fg">
                      {step.label}
                    </p>
                    <p className="truncate text-xs text-fg-subtle">
                      {step.sub}
                    </p>
                  </div>
                </div>
                {i < pipeline.steps.length - 1 ? (
                  <div className="ml-[1.45rem] h-4 w-px grad-primary opacity-70" />
                ) : null}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
