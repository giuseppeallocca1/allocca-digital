const Flywheel = () => {
  return (
    <section id="metodo" className="py-32 md:py-40 bg-ink text-paper relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 md:gap-24 items-center">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="font-display italic text-venture text-[15px]">03</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-paper/50 font-medium">Metodo</span>
          </div>
          <h2 className="font-display font-normal text-paper mb-8" style={{ fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 1.05, letterSpacing: "-0.025em" }}>
            Tre fasi.<br />Un solo <span className="font-light italic text-venture">obiettivo.</span>
          </h2>
          <div className="text-[18px] leading-[1.65] text-paper/70 max-w-[560px] space-y-4">
            <p><span className="text-paper font-medium">Audit.</span> Analizziamo target, offerta, dati storici e competitor. Definiamo il costo per lead sostenibile e gli obiettivi di fatturato.</p>
            <p><span className="text-paper font-medium">Build.</span> Costruiamo funnel, creatività, landing e automation. Lanciamo le prime campagne entro 14 giorni.</p>
            <p><span className="text-paper font-medium">Scale.</span> Ottimizziamo settimanalmente. Quando il sistema funziona, scaliamo budget e canali con disciplina.</p>
          </div>
        </div>
        <div className="relative aspect-square max-w-[480px] mx-auto w-full">
          <svg viewBox="0 0 400 400" className="w-full h-full spin-slow">
            <circle cx="200" cy="200" r="180" fill="none" stroke="hsl(var(--paper) / 0.18)" strokeWidth="1" />
            <circle cx="200" cy="200" r="130" fill="none" stroke="hsl(var(--paper) / 0.10)" strokeWidth="1" strokeDasharray="2 6" />
            {/* Three pillar dots */}
            <g>
              <circle cx="200" cy="20" r="9" fill="hsl(var(--agency))" />
              <text x="200" y="55" textAnchor="middle" fill="hsl(var(--paper))" fontFamily="Fraunces, serif" fontSize="18" fontStyle="italic">Audit</text>
            </g>
            <g>
              <circle cx="356" cy="290" r="9" fill="hsl(var(--factory))" />
              <text x="356" y="320" textAnchor="middle" fill="hsl(var(--paper))" fontFamily="Fraunces, serif" fontSize="18" fontStyle="italic">Build</text>
            </g>
            <g>
              <circle cx="44" cy="290" r="9" fill="hsl(var(--venture))" />
              <text x="44" y="320" textAnchor="middle" fill="hsl(var(--paper))" fontFamily="Fraunces, serif" fontSize="18" fontStyle="italic">Scale</text>
            </g>
            <path d="M 210 32 Q 360 100 350 280" fill="none" stroke="hsl(var(--paper) / 0.4)" strokeWidth="1" markerEnd="url(#arr)" />
            <path d="M 340 300 Q 200 360 60 300" fill="none" stroke="hsl(var(--paper) / 0.4)" strokeWidth="1" markerEnd="url(#arr)" />
            <path d="M 50 280 Q 40 100 190 32" fill="none" stroke="hsl(var(--paper) / 0.4)" strokeWidth="1" markerEnd="url(#arr)" />
            <defs>
              <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="hsl(var(--paper) / 0.6)" />
              </marker>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-display italic text-venture text-[22px] text-center" style={{ letterSpacing: "-0.01em" }}>
              audit · build<br />scale · repeat
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Flywheel;