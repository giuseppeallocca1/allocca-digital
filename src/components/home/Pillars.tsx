import { openConsult } from "@/components/ConsultDialog";
import { useState } from "react";
import { ArrowRight, Sparkles, Zap, Repeat, Target } from "lucide-react";

const tabs = [
  {
    id: "lead-generation",
    name: "Lead Generation",
    icon: <Target className="w-4 h-4" />,
    title: "Contatti qualificati, ogni giorno.",
    body: "Macchine di acquisizione che portano demo, preventivi o appuntamenti reali. Landing, funnel e scoring integrati con il tuo CRM.",
    bullets: ["Form & landing ad alta conversione", "Qualifica automatica dei lead", "Integrazione HubSpot / Pipedrive"],
    tone: "peach",
  },
  {
    id: "performance-marketing",
    name: "Performance Ads",
    icon: <Zap className="w-4 h-4" />,
    title: "Ogni euro speso, tracciato.",
    body: "Campagne Meta, Google, TikTok e LinkedIn gestite con logica ROAS-first. Creatività testate ogni settimana, budget riallocati ogni giorno.",
    bullets: ["Tracking server-side end-to-end", "Iterazione creativa settimanale", "Report trasparente su CPL e CAC"],
    tone: "pink",
  },
  {
    id: "funnel-crm",
    name: "Funnel & CRM",
    icon: <Repeat className="w-4 h-4" />,
    title: "Dal click al contratto.",
    body: "Email e WhatsApp automation, nurturing personalizzato, dashboard unificate. Il marketing finalmente parla con le vendite.",
    bullets: ["Sequenze multi-canale automatizzate", "Dashboard vendite & marketing", "Lead scoring predittivo"],
    tone: "lavender",
  },
  {
    id: "consulenza",
    name: "Consulenza",
    icon: <Sparkles className="w-4 h-4" />,
    title: "Strategia che muove i numeri.",
    body: "Audit, posizionamento, pricing, offerta. Sediamo accanto al tuo team per disegnare la macchina prima di costruirla.",
    bullets: ["Audit completo del funnel attuale", "Roadmap a 90 giorni misurabile", "Workshop con team marketing & sales"],
    tone: "mint",
  },
];

const Pillars = () => {
  const [active, setActive] = useState(0);
  const t = tabs[active];
  const bg = ({
    peach: "hsl(var(--pastel-peach))",
    pink: "hsl(var(--pastel-pink))",
    lavender: "hsl(var(--pastel-lavender))",
    mint: "hsl(var(--pastel-mint))",
  } as const)[t.tone as "peach" | "pink" | "lavender" | "mint"];

  return (
    <section id="servizi" className="py-24 md:py-32 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <span className="inline-block px-3 py-1 rounded-full bg-paper-light border border-ink/5 text-[12px] text-ink-soft mb-5">Servizi</span>
          <h2 className="font-display font-medium text-ink" style={{ fontSize: "clamp(34px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Tutto ciò che serve per <em className="editorial-italic">crescere</em>.
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              onClick={() => setActive(i)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[14px] font-medium transition-all border ${
                active === i ? "bg-ink text-paper border-ink" : "bg-paper text-ink-soft border-ink/10 hover:border-ink/30"
              }`}
            >
              {tab.icon}
              {tab.name}
            </button>
          ))}
        </div>

        <div id={t.id} className="soft-card overflow-hidden grid md:grid-cols-[1.05fr_1fr]">
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <h3 className="font-display font-medium text-ink text-[28px] md:text-[34px] mb-4" style={{ letterSpacing: "-0.025em", lineHeight: 1.15 }}>
              {t.title}
            </h3>
            <p className="text-[16px] text-ink-soft leading-[1.6] mb-6">{t.body}</p>
            <ul className="space-y-2.5 mb-8">
              {t.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[14.5px] text-ink-soft">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-ink shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
            <button type="button" onClick={openConsult} className="pill-btn-dark self-start">
              Parliamone <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="relative p-6 md:p-10 flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${bg} 0%, hsl(var(--paper-light)) 100%)` }}>
            <div className="w-full rounded-2xl bg-paper shadow-[0_10px_40px_-12px_rgba(0,0,0,0.15)] p-5">
              <div className="flex items-center gap-2 pb-3 mb-4 border-b border-ink/8">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[12px] font-medium text-ink">{t.name}</span>
                <span className="ml-auto text-[10px] text-ink-muted font-mono-ed">LIVE</span>
              </div>
              <div className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg" style={{ background: bg }} />
                    <div className="flex-1">
                      <div className="h-2 rounded-full bg-ink/8 mb-1.5" style={{ width: `${80 - i * 8}%` }} />
                      <div className="h-2 rounded-full bg-ink/4" style={{ width: `${55 - i * 6}%` }} />
                    </div>
                    <span className="text-[11px] font-mono-ed text-ink-muted">+{(20 - i * 2)}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pillars;