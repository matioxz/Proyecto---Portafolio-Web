"use client";

import type { Language } from "@/content/schema";

interface LanguageToggleProps {
  value: Language;
  onChange: (next: Language) => void;
}

export function LanguageToggle({ value, onChange }: LanguageToggleProps) {
  return (
    <div className="inline-flex rounded-full border border-line bg-panel/60 p-1 text-xs font-medium text-mute backdrop-blur">
      <button
        type="button"
        onClick={() => onChange("es")}
        className={`rounded-full px-3 py-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${value === "es" ? "bg-cyan/20 text-text" : "hover:text-text"}`}
      >
        ES
      </button>
      <button
        type="button"
        onClick={() => onChange("en")}
        className={`rounded-full px-3 py-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${value === "en" ? "bg-cyan/20 text-text" : "hover:text-text"}`}
      >
        EN
      </button>
    </div>
  );
}
