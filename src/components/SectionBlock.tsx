import React from "react";

interface Props {
  num: string;
  label: string;
  accent?: string;
  title: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const SectionBlock = ({ num, label, accent = "hsl(var(--agency))", title, children, className = "" }: Props) => {
  return (
    <section className={`py-24 md:py-32 border-t border-ink/10 ${className}`}>
      <div className="max-w-[1320px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-[280px_1fr] gap-12 md:gap-24 items-start mb-12">
          <div className="flex items-center gap-3 pt-2">
            <span className="font-display italic text-[15px]" style={{ color: accent }}>{num}</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-ink-muted font-medium">{label}</span>
          </div>
          <h2 className="font-display font-normal text-ink" style={{ fontSize: "clamp(36px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.025em" }}>
            {title}
          </h2>
        </div>
        <div className="md:pl-[304px]">{children}</div>
      </div>
    </section>
  );
};

export default SectionBlock;