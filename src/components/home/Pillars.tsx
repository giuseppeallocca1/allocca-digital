import Logo from "@/components/Logo";

const pillars = [
  {
    id: "lead-generation",
    n: "/ 01",
    name: "Lead Generation",
    suffix: "Lead Gen",
    color: "hsl(var(--agency))",
    tag: "Contatti qualificati, ogni giorno.",
    body: "Costruiamo macchine di acquisizione che portano richieste di preventivo, demo o appuntamenti reali. Landing, funnel, lead scoring e qualifica integrati con il tuo CRM. Paghi per risultati, non per impressions.",
  },
  {
    id: "performance-marketing",
    n: "/ 02",
    name: "Performance Marketing",
    suffix: "Performance",
    color: "hsl(var(--factory))",
    tag: "Ogni euro speso, tracciato.",
    body: "Campagne Meta, Google, TikTok e LinkedIn gestite con logica ROAS-first. Creatività testate ogni settimana, budget riallocati ogni giorno, reportistica trasparente sul costo per lead e per cliente acquisito.",
  },
  {
    id: "funnel-crm",
    n: "/ 03",
    name: "Funnel & CRM",
    suffix: "Funnel",
    color: "hsl(var(--venture))",
    tag: "Dal click al contratto.",
    body: "Disegniamo il percorso completo: pagine ad alta conversione, email e WhatsApp automation, integrazione con HubSpot/Pipedrive, nurturing fino alla firma. Il marketing parla con le vendite. Finalmente.",
  },
];

const Pillars = () => {
  return (
    <section id="servizi" className="pb-32 md:pb-40 scroll-mt-24">
      <h2 className="sr-only">I nostri servizi</h2>
      <div className="max-w-[1320px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink/12 border border-ink/12 rounded-sm overflow-hidden">
          {pillars.map((p) => (
            <div
              key={p.name}
              id={p.id}
              className="group bg-paper p-10 md:p-14 flex flex-col min-h-[460px] relative scroll-mt-24"
            >
              <div className="absolute top-10 right-10 opacity-25 group-hover:opacity-70 group-hover:rotate-6 transition-all duration-500">
                <Logo size={42} fill={p.color} cutout="hsl(var(--paper))" />
              </div>
              <div className="font-display italic text-ink-muted text-[13px] mb-8" style={{ letterSpacing: "-0.01em" }}>
                {p.n}
              </div>
              <h3 className="font-display font-normal text-[40px] leading-none mb-3 text-ink" style={{ letterSpacing: "-0.025em" }}>
                <span style={{ color: p.color }}>{p.name}</span>
              </h3>
              <p className="font-display italic font-light text-[18px] mb-7" style={{ color: p.color }}>
                {p.tag}
              </p>
              <p className="text-[15px] leading-[1.6] text-ink-soft flex-1">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pillars;