import { Link } from "react-router-dom";
import { ArrowRight, ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative pt-40 md:pt-48 pb-24 md:pb-32 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 relative">
        <div className="inline-flex items-center gap-3 mb-10 fade-in-up" style={{ animationDelay: "0.05s" }}>
          <span className="w-8 h-px bg-agency" />
          <span className="text-[11px] uppercase tracking-[0.18em] font-medium text-ink-soft">
            Agenzia marketing & lead generation
          </span>
        </div>

        <h1 className="font-display font-normal text-ink mb-12 max-w-[1100px]"
          style={{ fontSize: "clamp(56px, 9vw, 132px)", lineHeight: 0.96, letterSpacing: "-0.035em" }}>
          <span className="word-rise"><span style={{ animationDelay: "0.1s" }}>Più clienti.</span></span><br />
          <span className="word-rise"><span style={{ animationDelay: "0.22s" }}>Più <em className="editorial-italic">ricavi.</em></span></span><br />
          <span className="word-rise"><span style={{ animationDelay: "0.34s" }}>Meno rumore.</span></span>
        </h1>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-end border-t border-ink/12 pt-10 fade-in-up"
          style={{ animationDelay: "0.7s" }}>
          <p className="font-display font-light text-[20px] md:text-[22px] leading-[1.45] text-ink-soft max-w-[480px]" style={{ letterSpacing: "-0.01em" }}>
            Allocca Digital è l'agenzia di marketing e lead generation per aziende che vogliono crescere davvero. Costruiamo sistemi di acquisizione clienti misurabili, scalabili e accountabili al fatturato.
          </p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link to="/#contatti" className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-ink text-paper border border-ink hover:bg-agency hover:border-agency transition-all text-sm font-medium">
              Richiedi una call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="#servizi" className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-transparent text-ink border border-ink/30 hover:border-ink transition-all text-sm font-medium">
              I nostri servizi
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </a>
          </div>
        </div>


      </div>
    </section>
  );
};

export default Hero;