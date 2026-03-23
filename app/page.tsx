"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { localeMap, projectLinks } from "@/content";
import type { Language, LocaleContent } from "@/content/schema";
import { Navbar } from "@/components/Navbar";
import { Container } from "@/components/Container";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { SkillNeuralGraph } from "@/components/SkillNeuralGraph";
import { isConfiguredLink } from "@/lib/links";

type NoirPreset = "soft" | "balanced" | "intense";
const NOIR_PRESET: NoirPreset = "intense";

export default function HomePage() {
  const [language, setLanguage] = useState<Language>("es");
  const t = localeMap[language];

  const cvHref = language === "es" ? projectLinks.cvEs : projectLinks.cvEn;
  const cvReady = isConfiguredLink(cvHref);

  const aboutParagraphs = useMemo(() => t.about.body.split("\n\n").filter(Boolean), [t.about.body]);

  const primaryContactHref =
    [projectLinks.linkedin, projectLinks.github, projectLinks.email, projectLinks.whatsapp].find((link) =>
      isConfiguredLink(link)
    ) ?? "#contact";

  const contactCtaHrefs = [primaryContactHref, "#projects", cvReady ? cvHref : "#contact", primaryContactHref];

  const aiWorkflow =
    language === "es"
      ? [
          { title: "Analisis de riesgos", text: "Abro escenarios y priorizo por impacto real en negocio y usuario." },
          { title: "Cobertura inteligente", text: "Estructuro testing funcional y no funcional sin perder foco." },
          { title: "Documentacion clara", text: "Refino hallazgos y evidencia para decisiones rapidas del equipo." },
          { title: "Control de calidad", text: "Reviso consistencia final para cerrar ciclos con mayor confianza." }
        ]
      : [
          { title: "Risk analysis", text: "I expand scenarios and prioritize by real business and user impact." },
          { title: "Smart coverage", text: "I structure functional and non-functional testing with clear focus." },
          { title: "Clear documentation", text: "I refine findings and evidence for faster team decisions." },
          { title: "Quality control", text: "I review final consistency to close cycles with higher confidence." }
        ];

  return (
    <main className="relative overflow-hidden bg-aurora pb-10 md:pb-16">
      <SceneBackdrop preset={NOIR_PRESET} />

      <Navbar t={t} language={language} onLanguageChange={setLanguage} cvHref={cvHref} />

      <Hero t={t} cvHref={cvHref} />

      <Container id="about" className="pt-24">
        <SectionKicker
          label={language === "es" ? "Perfil" : "Profile"}
          title={t.about.title}
          subtitle={language === "es" ? "Enfoque analitico y preventivo para calidad real." : "Analytical and preventive mindset for real product quality."}
        />

        <div className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <article className="relative">
              <p className="max-w-2xl font-[var(--font-sora)] text-4xl leading-[1.08] text-text md:text-5xl">
                {language === "es" ? "Testing con criterio de negocio y foco en riesgo." : "Testing with business awareness and risk focus."}
              </p>
              <div className="mt-8 max-w-2xl space-y-6 text-base leading-relaxed text-mute md:text-lg">
                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative h-full min-h-[22rem] overflow-hidden rounded-[2rem] border border-white/15 bg-[#060b14]/80 p-7 shadow-[0_20px_70px_rgba(0,0,0,0.55)]">
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-cyan/20 blur-3xl" />
              <div className="space-y-5">
                <GlowItem
                  title={language === "es" ? "Deteccion temprana" : "Early detection"}
                  text={language === "es" ? "Fallas criticas detectadas antes de escalar." : "Critical failures detected before escalation."}
                />
                <GlowItem
                  title={language === "es" ? "Cobertura precisa" : "Precise coverage"}
                  text={language === "es" ? "Escenarios pensados por impacto y prioridad." : "Scenarios designed by impact and priority."}
                />
                <GlowItem
                  title={language === "es" ? "Entrega accionable" : "Actionable delivery"}
                  text={language === "es" ? "Hallazgos claros para negocio y desarrollo." : "Clear findings for business and engineering."}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>

      <Container id="projects" className="pt-28">
        <SectionKicker
          label={language === "es" ? "Showcase" : "Showcase"}
          title={t.projects.title}
          subtitle={language === "es" ? "Proyectos como evidencia visual del trabajo QA." : "Projects as visual proof of QA execution."}
        />

        <div className="space-y-14">
          {t.caseStudies.map((project, index) => (
            <section key={project.slug} id={`case-${project.slug}`}>
              <CaseStudyCard item={project} t={t} index={index} />
            </section>
          ))}
        </div>
      </Container>

      <Container id="ai-in-qa" className="pt-28">
        <SectionKicker label="AI" title={t.ai.title} subtitle={t.ai.body} />
        <Reveal>
          <section className="relative overflow-hidden rounded-[2.4rem] border border-white/15 bg-gradient-to-br from-cyan/12 via-[#070d1b]/95 to-amber-400/12 p-8 md:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.6)]">
            <div className="pointer-events-none absolute -left-24 top-0 h-56 w-56 rounded-full bg-amber-300/20 blur-3xl" />
            <div className="grid gap-4 md:grid-cols-2">
              {aiWorkflow.map((item, index) => (
                <article key={item.title} className="rounded-2xl border border-white/15 bg-black/35 p-5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-cyan">0{index + 1}</p>
                  <h3 className="mt-2 font-[var(--font-sora)] text-2xl text-text">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mute">{item.text}</p>
                </article>
              ))}
            </div>
            <p className="mt-7 max-w-3xl text-sm leading-relaxed text-text/90 md:text-base">{t.ai.statement}</p>
          </section>
        </Reveal>
      </Container>

      <Container id="skills-tools" className="pt-28">
        <SectionKicker
          label={language === "es" ? "Stack" : "Stack"}
          title={t.skills.title}
          subtitle={language === "es" ? "Herramientas integradas a una escena visual, no una lista plana." : "Tools integrated into a visual scene, not a flat list."}
        />
        <SkillNebula locale={t.locale} />
      </Container>

      <Container id="contact" className="pt-28">
        <section className="relative overflow-hidden rounded-[2.4rem] border border-white/15 bg-[#060b14]/80 p-8 md:p-11 shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
          <div className="pointer-events-none absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-amber-400/20 blur-3xl" />
          <SectionKicker
            label={language === "es" ? "Contacto" : "Contact"}
            title={language === "es" ? "Construyamos calidad real" : "Let us build real quality"}
            subtitle={language === "es" ? "Si buscas un QA con enfoque analitico y ejecucion clara, conversemos." : "If you are looking for an analytical QA profile with clear execution, let us connect."}
          />

          <div className="grid gap-4 md:grid-cols-2">
            <ContactCard label="LinkedIn" value={t.common.placeholders.linkedin} href={projectLinks.linkedin} />
            <ContactCard label="GitHub" value={t.common.placeholders.github} href={projectLinks.github} />
            <ContactCard label="Email" value={t.common.placeholders.email} href={projectLinks.email} />
            <ContactCard label="WhatsApp" value={t.common.placeholders.whatsapp} href={projectLinks.whatsapp} />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {t.contact.ctas.map((cta, index) => (
              <ActionLink key={cta} label={cta} href={contactCtaHrefs[index] ?? "#contact"} />
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}

function Hero({
  t,
  cvHref
}: {
  t: LocaleContent;
  cvHref: string;
}) {
  const cvReady = isConfiguredLink(cvHref);
  const reduceMotion = useReducedMotion();
  const headlineParts = t.hero.headline.split(". ");

  return (
    <Container id="hero" className="relative flex min-h-[68vh] items-center pt-16 md:min-h-[72vh] md:pt-28">
        <div className="relative max-w-[22rem] sm:max-w-3xl">
          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={reduceMotion ? undefined : { duration: 0.35 }}
            className="text-[11px] uppercase tracking-[0.24em] text-cyan sm:text-xs sm:tracking-[0.28em]"
          >
            QA ENGINEER
          </motion.p>

          <motion.h1
            initial={reduceMotion ? undefined : { opacity: 0, y: 18 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={reduceMotion ? undefined : { duration: 0.45, delay: 0.08 }}
            className="mt-5 font-[var(--font-sora)] text-[2.7rem] font-semibold leading-[0.9] text-white sm:text-6xl md:text-8xl"
          >
            {headlineParts[0]}
            <br />
            {headlineParts[1] ?? ""}
          </motion.h1>

          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={reduceMotion ? undefined : { duration: 0.4, delay: 0.18 }}
            className="mt-6 max-w-xl text-base text-white/95 sm:mt-7 sm:text-lg md:text-2xl"
          >
            {t.hero.subheadline}
          </motion.p>

          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={reduceMotion ? undefined : { duration: 0.45, delay: 0.26 }}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-mute sm:mt-5 md:text-base"
          >
            {t.hero.supportText}
          </motion.p>

          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={reduceMotion ? undefined : { duration: 0.45, delay: 0.34 }}
            className="mt-8 flex flex-wrap gap-2 sm:mt-10 sm:gap-3"
          >
            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center rounded-full bg-cyan px-5 py-3 text-sm font-semibold text-bg shadow-[0_10px_35px_rgba(34,211,238,0.22)] transition hover:scale-[1.02] hover:bg-cyan/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg sm:w-auto sm:px-6"
            >
              {t.hero.primaryCta}
            </a>
            {cvReady ? (
              <a
                href={cvHref}
                download
                className="inline-flex w-full items-center justify-center rounded-full border border-amber-300/30 px-5 py-3 text-sm font-semibold text-amber-100 transition hover:scale-[1.02] hover:border-amber-300/60 hover:bg-amber-300/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg sm:w-auto sm:px-6"
              >
                {t.hero.secondaryCta}
              </a>
            ) : (
              <span className="inline-flex w-full items-center justify-center cursor-not-allowed rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-mute sm:w-auto sm:px-6">
                {t.hero.secondaryCta}
              </span>
            )}
          </motion.div>
        </div>
    </Container>
  );
}

function SkillNebula({ locale }: { locale: Language }) {
  return <SkillNeuralGraph locale={locale} />;
}

function SectionKicker({ label, title, subtitle }: { label: string; title: string; subtitle: string }) {
  return (
    <header className="mb-10 space-y-3">
      <p className="text-xs uppercase tracking-[0.28em] text-cyan">{label}</p>
      <h2 className="font-[var(--font-sora)] text-4xl font-semibold leading-tight text-text md:text-6xl">{title}</h2>
      <p className="max-w-2xl text-sm leading-relaxed text-mute md:text-base">{subtitle}</p>
    </header>
  );
}

function GlowItem({ title, text }: { title: string; text: string }) {
  return (
    <article className="relative rounded-xl border border-white/10 bg-black/25 p-4">
      <p className="text-[11px] uppercase tracking-[0.18em] text-cyan">{title}</p>
      <p className="mt-2 text-sm text-mute">{text}</p>
    </article>
  );
}

function ContactCard({ label, value, href }: { label: string; value: string; href: string }) {
  const enabled = isConfiguredLink(href);
  const displayValue = enabled ? getContactDisplayValue(label, href, value) : value;
  const external = isExternalHref(href);

  if (!enabled) {
    return (
      <div className="cursor-not-allowed rounded-2xl border border-white/10 bg-black/20 p-5 opacity-80">
        <p className="text-xs uppercase tracking-[0.18em] text-cyan">{label}</p>
        <p className="mt-3 text-sm text-mute">{displayValue}</p>
      </div>
    );
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
      className="rounded-2xl border border-white/10 bg-black/20 p-5 transition hover:-translate-y-0.5 hover:border-cyan/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      <p className="text-xs uppercase tracking-[0.18em] text-cyan">{label}</p>
      <p className="mt-3 text-sm text-mute">{displayValue}</p>
    </a>
  );
}

function ActionLink({ label, href }: { label: string; href: string }) {
  const enabled = isConfiguredLink(href);
  const external = isExternalHref(href);
  const shouldDownload = isDownloadableFile(href);

  if (!enabled) {
    return <span className="cursor-not-allowed rounded-full border border-white/15 px-5 py-2 text-sm font-semibold text-mute">{label}</span>;
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
      download={shouldDownload}
      className="rounded-full border border-cyan/45 bg-cyan/10 px-5 py-2 text-sm font-semibold text-text transition hover:scale-[1.02] hover:bg-cyan/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      {label}
    </a>
  );
}

function SceneBackdrop({ preset }: { preset: NoirPreset }) {
  const presetMap: Record<NoirPreset, { gradient: string; starOpacity: string; vignetteOpacity: string }> = {
    soft: {
      gradient:
        "bg-[radial-gradient(circle_at_18%_12%,rgba(34,211,238,0.16),transparent_32%),radial-gradient(circle_at_82%_24%,rgba(251,191,36,0.12),transparent_32%),radial-gradient(circle_at_62%_78%,rgba(245,158,11,0.08),transparent_34%)]",
      starOpacity: "opacity-35",
      vignetteOpacity: "opacity-75"
    },
    balanced: {
      gradient:
        "bg-[radial-gradient(circle_at_18%_12%,rgba(34,211,238,0.22),transparent_30%),radial-gradient(circle_at_82%_24%,rgba(251,191,36,0.18),transparent_30%),radial-gradient(circle_at_62%_78%,rgba(245,158,11,0.1),transparent_32%)]",
      starOpacity: "opacity-45",
      vignetteOpacity: "opacity-100"
    },
    intense: {
      gradient:
        "bg-[radial-gradient(circle_at_18%_12%,rgba(34,211,238,0.24),transparent_30%),radial-gradient(circle_at_82%_24%,rgba(251,191,36,0.2),transparent_30%),radial-gradient(circle_at_62%_78%,rgba(245,158,11,0.12),transparent_32%)]",
      starOpacity: "opacity-38",
      vignetteOpacity: "opacity-100"
    }
  };

  const cfg = presetMap[preset];

  return (
    <>
      <div className={`pointer-events-none absolute inset-0 ${cfg.gradient}`} />
      <div className={`cinema-vignette pointer-events-none absolute inset-0 ${cfg.vignetteOpacity}`} />
      <div className={`starfield pointer-events-none absolute inset-0 ${cfg.starOpacity}`} />
    </>
  );
}

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={reduceMotion ? undefined : { duration: 0.45, delay }}
    >
      {children}
    </motion.div>
  );
}

function getContactDisplayValue(label: string, href: string, fallback: string) {
  if (label === "Email") {
    if (href.startsWith("mailto:")) {
      return href.replace("mailto:", "");
    }

    if (href.includes("mail.google.com")) {
      const match = href.match(/[?&]to=([^&]+)/i);
      if (match?.[1]) {
        return decodeURIComponent(match[1]);
      }
    }
  }

  if (label === "LinkedIn" || label === "GitHub") {
    return href.replace(/^https?:\/\//, "");
  }

  if (label === "WhatsApp") {
    return "+54 9 2216 68-1201";
  }

  return fallback;
}

function isExternalHref(href: string) {
  return /^(https?:\/\/|mailto:|tel:)/i.test(href);
}

function isDownloadableFile(href: string) {
  return /\.(pdf|doc|docx)$/i.test(href);
}
