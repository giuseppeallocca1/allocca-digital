import { openConsult } from "@/components/ConsultDialog";
import { ArrowRight } from "lucide-react";

const Numbers = () => {
  return (
    <section id="risultati" className="py-24 md:py-32 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="relative rounded-[2rem] overflow-hidden bg-ink text-paper p-10 md:p-16">
          <div className="absolute -top-32 -right-20 w-[400px] h-[400px] rounded-full opacity-25 blur-3xl" style={{ background: "hsl(var(--accent))" }} />

          <div className="relative grid md:grid-cols-[1.1fr_1fr] gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-paper/10 border border-paper/15 text-[12px] text-paper/80 mb-5">Risultati</span>
              <h2 className="font-display font-medium text-paper mb-6" style={{ fontSize: "clamp(34px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
                Crescita misurata, <span className="text-accent">non promessa.</span>
              </h2>
              <p className="text-[16px] text-paper/70 leading-[1.6] mb-8 max-w-[460px]">
                Numeri reali da 40+ aziende italiane ed europee scalate negli ultimi 24 mesi.
              </p>
              <button type="button" onClick={openConsult} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-paper text-ink text-sm font-medium hover:bg-paper/90 transition-colors">
                Prenota una call <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Tile big="212%" label="crescita media nei primi 12 mesi" accent />
              <Tile big="€18M+" label="budget gestiti per i clienti" />
              <Tile big="40+" label="aziende tra Italia ed Europa" />
              <Tile big="<48h" label="tempo medio di risposta" accent />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Tile = ({ big, label, accent }: { big: string; label: string; accent?: boolean }) => {
  return (
    <div className="rounded-2xl bg-paper/5 backdrop-blur border border-paper/10 p-5">
      <div className={`w-8 h-8 rounded-full mb-3 ${accent ? "bg-accent" : "bg-paper/20"}`} />
      <p className="font-display text-paper font-medium text-[32px] md:text-[36px] mb-1" style={{ letterSpacing: "-0.03em", lineHeight: 1 }}>{big}</p>
      <p className="text-[12.5px] text-paper/60 leading-snug">{label}</p>
    </div>
  );
};

export default Numbers;