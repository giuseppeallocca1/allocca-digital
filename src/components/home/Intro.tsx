const Intro = () => {
  return (
    <section id="filosofia" className="py-32 md:py-40">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-[280px_1fr] gap-12 md:gap-24 items-start">
          <div className="flex items-center gap-3 pt-2">
            <span className="font-display italic text-agency text-[15px]">01</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-ink-muted font-medium">Filosofia</span>
          </div>
          <div>
            <h2 className="font-display font-normal text-ink mb-8" style={{ fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 1.05, letterSpacing: "-0.025em" }}>
              Marketing che <em className="editorial-italic">produce clienti.</em><br />Non like.
            </h2>
            <div className="text-[19px] leading-[1.65] text-ink-soft max-w-[640px] space-y-4">
              <p>La maggior parte delle agenzie vende campagne, post e report colorati. Numeri che non muovono il fatturato.</p>
              <p>Noi lavoriamo su un solo KPI: lead qualificati che diventano clienti paganti. Tutto il resto è conseguenza.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;