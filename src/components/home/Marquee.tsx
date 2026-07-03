const items = ["Lead Generation", "Performance Ads", "Funnel Strategy", "CRM & Automation", "Marketing Audit", "Consulenza"];

const Marquee = () => {
  const sequence = Array.from({ length: 3 }).flatMap(() => items);
  return (
    <section className="py-10">
      <p className="text-center text-[12px] text-ink-muted mb-5 tracking-wide">Cosa facciamo, ogni giorno</p>
      <div className="overflow-hidden">
        <div className="marquee-track text-[15px] md:text-[16px] text-ink-soft font-medium">
          {sequence.map((label, i) => (
            <span key={i} className="inline-flex items-center gap-16">
              {label}
              <span className="text-ink-muted font-normal">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Marquee;