import { openConsult } from "@/components/ConsultDialog";
import { ArrowRight, Check } from "lucide-react";

const Flywheel = () => {
  return (
    <section id="metodo" className="py-24 md:py-32 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-[1fr_1fr] gap-12 md:gap-16 items-center">
        {/* Mockup card */}
        <div className="relative">
          <div className="absolute -inset-8 rounded-[2.5rem] aurora-soft opacity-90 -z-10" />
          <div className="soft-card p-6 md:p-8">
            <div className="flex items-center gap-2 mb-5">
              <span className="text-[12px] font-mono-ed text-ink-muted">audit · build · scale</span>
              <span className="ml-auto text-[11px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-medium">In corso</span>
            </div>
            {[
              { phase: "01 — Audit", desc: "Funnel, offerta, competitor", days: "7g", done: true },
              { phase: "02 — Build", desc: "Landing, ads, automation", days: "14g", done: true },
              { phase: "03 — Launch", desc: "Prime campagne live", days: "21g", done: false },
              { phase: "04 — Scale", desc: "Ottimizzazione settimanale", days: "∞", done: false },
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-4 py-3.5 border-b border-ink/8 last:border-0">
                <span className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${step.done ? "bg-ink text-paper" : "bg-paper-light text-ink-muted border border-ink/10"}`}>
                  {step.done ? <Check className="w-4 h-4" /> : <span className="text-[12px] font-medium">{i+1}</span>}
                </span>
                <div className="flex-1">
                  <p className="text-[14px] font-medium text-ink">{step.phase}</p>
                  <p className="text-[12.5px] text-ink-muted">{step.desc}</p>
                </div>
                <span className="text-[12px] font-mono-ed text-ink-muted">{step.days}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-paper-light border border-ink/5 text-[12px] text-ink-soft mb-5">Metodo</span>
          <h2 className="font-display font-medium text-ink mb-6" style={{ fontSize: "clamp(34px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Quattro fasi. <em className="editorial-italic">Un solo obiettivo.</em>
          </h2>
          <p className="text-[17px] text-ink-soft leading-[1.6] mb-8 max-w-[480px]">
            Niente esperimenti infiniti. Un percorso disciplinato, misurabile e ripetibile per portare il tuo marketing dal click al contratto.
          </p>
          <button type="button" onClick={openConsult} className="pill-btn-dark">
            Prenota una call <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Flywheel;