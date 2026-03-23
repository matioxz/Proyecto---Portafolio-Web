"use client";

import type { LocaleContent } from "@/content/schema";
import { LanguageToggle } from "./LanguageToggle";
import type { Language } from "@/content/schema";
import { isConfiguredLink } from "@/lib/links";

interface NavbarProps {
  t: LocaleContent;
  language: Language;
  onLanguageChange: (next: Language) => void;
  cvHref: string;
}

export function Navbar({ t, language, onLanguageChange, cvHref }: NavbarProps) {
  const isCvReady = isConfiguredLink(cvHref);

  const links = [
    { id: "hero", label: t.nav.home },
    { id: "about", label: t.nav.about },
    { id: "projects", label: t.nav.projects },
    { id: "ai-in-qa", label: t.nav.ai },
    { id: "skills-tools", label: t.nav.skills },
    { id: "contact", label: t.nav.contact }
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-bg/75 shadow-[0_8px_26px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
      <nav className="mx-auto w-full max-w-6xl px-4 py-3 sm:px-5 md:px-8 md:py-4">
        <div className="flex items-center justify-between gap-3">
          <a href="#hero" className="min-w-0 text-sm font-semibold text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg">
            <span className="truncate">Matias Almeida</span>
            <span className="hidden text-mute sm:inline"> | QA Engineer</span>
          </a>

          <div className="flex items-center gap-2">
            <div className="origin-right scale-95 sm:scale-100">
              <LanguageToggle value={language} onChange={onLanguageChange} />
            </div>
            {isCvReady ? (
              <a
                href={cvHref}
                download
                className="hidden rounded-full border border-cyan/40 bg-cyan/10 px-4 py-2 text-xs font-semibold text-text transition hover:bg-cyan/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:inline-flex"
              >
                {t.nav.downloadCv}
              </a>
            ) : (
              <span className="hidden cursor-not-allowed rounded-full border border-line px-4 py-2 text-xs font-semibold text-mute md:inline-flex">
                {t.nav.downloadCv}
              </span>
            )}
          </div>
        </div>

        <div className="mt-3 border-t border-white/10 pt-3 lg:hidden">
          <div className="flex gap-2 overflow-x-auto whitespace-nowrap pb-1">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-xs text-mute transition hover:border-cyan/35 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="hidden items-center gap-4 pt-3 lg:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm text-mute transition hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
