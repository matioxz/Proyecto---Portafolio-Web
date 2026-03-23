"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { CaseStudy, LocaleContent } from "@/content/schema";

interface CaseStudyCardProps {
  item: CaseStudy;
  t: LocaleContent;
  index?: number;
}

export function CaseStudyCard({ item, t, index = 0 }: CaseStudyCardProps) {
  const reduceMotion = useReducedMotion();
  const testedCases = item.metrics.testCasesPassed + item.metrics.testCasesFailed;
  const notRunCases = Math.max(item.metrics.testCasesTotal - testedCases, 0);
  const reverse = index % 2 === 1;
  const viewProjectLabel = t.locale === "es" ? "Ver proyecto" : "View project";
  const viewRepoLabel = t.locale === "es" ? "Ver en GitHub" : "View on GitHub";

  const metrics = [
    { label: t.metrics.labels.totalCases, value: item.metrics.testCasesTotal },
    { label: t.metrics.labels.tested, value: testedCases },
    { label: t.metrics.labels.failed, value: item.metrics.testCasesFailed },
    { label: t.metrics.labels.notRun, value: notRunCases },
    { label: t.metrics.labels.bugs, value: item.metrics.bugsTotal }
  ];

  return (
    <motion.article
      initial={reduceMotion ? undefined : { opacity: 0, y: 32 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={reduceMotion ? undefined : { duration: 0.55 }}
      className="relative overflow-hidden rounded-[2.4rem] border border-white/15 bg-gradient-to-br from-white/[0.08] to-white/[0.01] p-1 shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
    >
      <div className={`grid gap-0 overflow-hidden rounded-[2.2rem] bg-[#060B14]/95 ${reverse ? "lg:grid-cols-[0.82fr_1.18fr]" : "lg:grid-cols-[1.18fr_0.82fr]"}`}>
        <div className={`relative min-h-[24rem] ${reverse ? "lg:order-2" : ""}`}>
          <Image src={item.coverImage} alt={`${item.title} preview`} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080E1A] via-[#0B1427]/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
            <p className="text-xs uppercase tracking-[0.26em] text-cyan">{item.type}</p>
            <h3 className="mt-3 font-[var(--font-sora)] text-4xl font-semibold leading-tight text-white">
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B14]"
              >
                {item.title}
              </a>
            </h3>
            <p className="mt-3 max-w-xl text-sm text-text/90 md:text-base">{item.impactLine}</p>
          </div>
        </div>

        <div className={`p-6 md:p-9 ${reverse ? "lg:order-1" : ""}`}>
          <p className="max-w-xl text-sm leading-relaxed text-mute md:text-base">{item.summary}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {item.tools.map((tool) => (
              <span key={tool} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-mute">
                {tool}
              </span>
            ))}
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-white/15 bg-black/25">
            <div className="grid grid-cols-2 md:grid-cols-5">
              {metrics.map((metric) => (
                <div key={metric.label} className="border-b border-white/5 px-3 py-4 text-center odd:border-r odd:border-white/5 md:border-b-0 md:odd:border-r-0">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-mute">{metric.label}</p>
                  <p className="mt-2 font-[var(--font-sora)] text-2xl text-white">{metric.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-cyan/45 bg-cyan/12 px-5 py-2 text-xs font-semibold text-white transition hover:bg-cyan/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B14]"
            >
              {viewProjectLabel}
            </a>
            <a
              href={item.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 px-5 py-2 text-xs font-semibold text-white transition hover:border-amber-300/45 hover:bg-amber-300/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B14]"
            >
              {viewRepoLabel}
            </a>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute -left-24 top-10 h-44 w-44 rounded-full bg-cyan/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 right-10 h-40 w-40 rounded-full bg-amber-400/20 blur-3xl" />
    </motion.article>
  );
}
