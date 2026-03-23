interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export function SectionTitle({ eyebrow, title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-8 space-y-3 md:mb-10">
      {eyebrow ? <p className="text-xs uppercase tracking-[0.28em] text-cyan">{eyebrow}</p> : null}
      <h2 className="font-[var(--font-sora)] text-3xl font-semibold leading-tight text-text md:text-5xl">{title}</h2>
      {subtitle ? <p className="max-w-3xl text-sm leading-relaxed text-mute md:text-base">{subtitle}</p> : null}
    </div>
  );
}
