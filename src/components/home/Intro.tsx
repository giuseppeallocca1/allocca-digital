import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import featureImg from "@/assets/feature-team.jpg";

const faq = [
  { q: "Lead qualificati al posto di vanity metrics", a: "Misuriamo costo per lead qualificato e costo per cliente, non like o impressions. Ogni report parte da revenue, non da reach." },
  { q: "Strategia + esecuzione, sotto lo stesso tetto", a: "Niente palleggi tra agenzia, freelance e consulente. Strategist, media buyer, copy, designer e dev lavorano sullo stesso file." },
  { q: "Tracking server-side e CRM integrato", a: "Implementiamo Conversions API, GA4 server-side e attribuzione end-to-end direttamente nel tuo CRM." },
  { q: "Iterazione settimanale, non trimestrale", a: "Creatività e copy testati ogni settimana, budget riallocato ogni giorno. Niente piani editoriali che invecchiano in un mese." },
  { q: "Trasparenza totale su numeri e budget", a: "Dashboard condivisa 24/7. Vedi cosa spendiamo, cosa converte e perché — senza dover chiedere." },
];

const Intro = () => {
  const [open, setOpen] = useState(0);
  return (
    <section id="filosofia" className="py-24 md:py-32 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <span className="inline-block px-3 py-1 rounded-full bg-paper-light border border-ink/5 text-[12px] text-ink-soft mb-5">Filosofia</span>
          <h2 className="font-display font-medium text-ink" style={{ fontSize: "clamp(34px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Marketing che <em className="editorial-italic">produce clienti</em>, non like.
          </h2>
        </div>
        <div className="grid md:grid-cols-[1fr_1.1fr] gap-8 md:gap-14 items-stretch">
          <div className="rounded-3xl overflow-hidden bg-paper-light min-h-[420px] relative">
            <img src={featureImg} alt="Team Allocca al lavoro" className="absolute inset-0 w-full h-full object-cover" loading="lazy" width={1024} height={768} />
          </div>
          <div className="flex flex-col justify-center">
            {faq.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={i} className="border-b border-ink/10">
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between gap-6 py-5 text-left group"
                  >
                    <span className={`font-display font-medium text-[17px] md:text-[19px] transition-colors ${isOpen ? "text-ink" : "text-ink-soft group-hover:text-ink"}`} style={{ letterSpacing: "-0.015em" }}>
                      {item.q}
                    </span>
                    <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? "bg-ink text-paper" : "bg-paper-light text-ink"}`}>
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100 pb-5" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <p className="text-[15px] text-ink-soft leading-[1.6] pr-12">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;