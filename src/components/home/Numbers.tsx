const numbers = [
  { v: "€18", sup: "M+", l: "media gestiti per i nostri clienti" },
  { v: "+212", sup: "%", l: "crescita media dei clienti nei primi 12 mesi" },
  { v: "40", sup: "+", l: "aziende seguite tra Italia ed Europa" },
  { v: "<48", sup: "h", l: "tempo medio di risposta alle nuove richieste" },
];

const Numbers = () => {
  return (
    <section id="risultati" className="py-32 md:py-40 border-t border-ink/10">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-[280px_1fr] gap-12 md:gap-24 items-start mb-16">
          <div className="flex items-center gap-3 pt-2">
            <span className="font-display italic text-agency text-[15px]">02</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-ink-muted font-medium">Numeri</span>
          </div>
          <h2 className="font-display font-normal text-ink" style={{ fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 1.05, letterSpacing: "-0.025em" }}>
            I numeri parlano <em className="editorial-italic">prima di noi.</em>
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-ink/12 border-y border-ink/12">
          {numbers.map((n) => (
            <div key={n.l} className="bg-paper p-10 md:p-12">
              <div className="font-display font-normal text-ink mb-5" style={{ fontSize: "clamp(48px, 5vw, 72px)", lineHeight: 1, letterSpacing: "-0.035em" }}>
                {n.v}<sup className="text-[28px] text-agency font-light italic ml-0.5">{n.sup}</sup>
              </div>
              <p className="text-[14px] text-ink-muted leading-snug max-w-[200px]">{n.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Numbers;