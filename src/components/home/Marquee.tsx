const items = ["Lead Generation", "Performance Ads", "Funnel Strategy", "CRM & Automation"];

const Marquee = () => {
  const sequence = Array.from({ length: 4 }).flatMap(() => items);
  return (
    <div className="border-y border-ink/10 bg-paper-light overflow-hidden py-6">
      <div className="marquee-track font-display italic text-[18px] md:text-[20px] text-ink-soft">
        {sequence.map((label, i) => (
          <span key={i} className="inline-flex items-center gap-20">
            {label}
            <span className="text-agency not-italic font-normal">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;