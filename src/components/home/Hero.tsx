import { ArrowRight } from "lucide-react";
import { TrendingUp, Users, Target, BarChart3 } from "lucide-react";
import { openConsult } from "@/components/ConsultDialog";
import GoogleReviewsBadge from "@/components/GoogleReviewsBadge";

const Hero = () => {
  return (
    <section className="relative pt-36 md:pt-44 pb-24 md:pb-32 overflow-hidden aurora-bg">
      <div className="max-w-[1100px] mx-auto px-6 text-center relative">
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-paper/70 backdrop-blur border border-ink/8 fade-in-up">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="text-[12px] tracking-tight font-medium text-ink-soft">
            Agenzia marketing & lead generation
          </span>
        </div>

        <h1 className="font-display font-medium text-ink mb-8 mx-auto max-w-[900px]"
          style={{ fontSize: "clamp(44px, 7vw, 92px)", lineHeight: 1.02, letterSpacing: "-0.04em" }}>
          <span className="word-rise"><span style={{ animationDelay: "0.1s" }}>Più clienti, </span></span>
          <span className="word-rise"><span style={{ animationDelay: "0.22s" }}>più <em className="editorial-italic">ricavi</em>,</span></span><br />
          <span className="word-rise"><span style={{ animationDelay: "0.34s" }}>meno rumore.</span></span>
        </h1>

        <p className="text-[17px] md:text-[19px] leading-[1.5] text-ink-soft max-w-[620px] mx-auto mb-10 fade-in-up" style={{ animationDelay: "0.15s" }}>
          Costruiamo sistemi di acquisizione clienti misurabili, scalabili e accountabili al fatturato.
        </p>

        <div className="flex flex-wrap gap-3 justify-center fade-in-up" style={{ animationDelay: "0.25s" }}>
          <button type="button" onClick={openConsult} className="group pill-btn-dark">
            Richiedi una call
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="flex justify-center mt-8 fade-in-up" style={{ animationDelay: "0.4s" }}>
          <GoogleReviewsBadge />
        </div>

        {/* Dashboard mockup card */}
        <div className="mt-16 md:mt-20 fade-in-up" style={{ animationDelay: "0.45s" }}>
          <div className="soft-card mx-auto max-w-[920px] p-5 md:p-7 text-left">
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-ink/8">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B6B]/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFD166]/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#06D6A0]/70" />
              </div>
              <span className="text-[11px] text-ink-muted font-mono-ed tracking-wider">allocca.dashboard</span>
            </div>
            <div className="grid md:grid-cols-3 gap-4 mb-5">
              <Stat icon={<Users className="w-4 h-4" />} label="Lead qualificati" value="1.847" delta="+24%" />
              <Stat icon={<Target className="w-4 h-4" />} label="Costo per cliente" value="€187" delta="-31%" />
              <Stat icon={<TrendingUp className="w-4 h-4" />} label="ROAS medio" value="4.7×" delta="+0.9" />
            </div>
            <div className="rounded-2xl bg-paper-light p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[13px] font-medium text-ink">Pipeline ultimi 30 giorni</span>
                <BarChart3 className="w-4 h-4 text-ink-muted" />
              </div>
              <div className="flex items-end gap-2 h-24">
                {[40,55,48,72,65,80,90,75,95,88,100,92].map((h,i)=>(
                  <div key={i} className="flex-1 rounded-t-md bg-ink" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Stat = ({ icon, label, value, delta }: { icon: React.ReactNode; label: string; value: string; delta: string }) => {
  return (
    <div className="rounded-2xl p-4 bg-paper-light border border-ink/5">
      <div className="flex items-center gap-2 text-ink-muted text-[12px] mb-3">
        <span className="w-7 h-7 rounded-full flex items-center justify-center bg-ink text-paper">{icon}</span>
        {label}
      </div>
      <div className="flex items-baseline justify-between">
        <span className="text-[26px] font-semibold text-ink tracking-tight">{value}</span>
        <span className="text-[12px] font-medium text-accent">{delta}</span>
      </div>
    </div>
  );
};

export default Hero;