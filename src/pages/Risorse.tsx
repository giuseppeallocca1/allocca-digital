import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { openConsult } from "@/components/ConsultDialog";
import { ArrowRight, BookOpen, FileText, Headphones } from "lucide-react";

const resources: { icon: any; tag: string; title: string; desc: string; time: string; href?: string }[] = [
  { icon: BookOpen, tag: "Guida", title: "Lead Generation B2B nel 2026", desc: "Come strutturare un sistema di acquisizione che porta 30-50 lead qualificati al mese, anche senza un funnel esistente.", time: "12 min di lettura" },
  { icon: FileText, tag: "Framework", title: "Il modello Flywheel di Allocca", desc: "I 4 motori che alimentano una crescita prevedibile: traffico, conversione, retention, referral. Con esempi reali.", time: "8 min di lettura" },
  { icon: Headphones, tag: "Podcast", title: "Conversazioni con founder", desc: "Interviste con imprenditori che hanno scalato da 6 a 7 cifre. Cosa hanno cambiato nel marketing, e cosa rifarebbero.", time: "Stagione 1 in arrivo" },
];

const Risorse = () => (
  <div className="min-h-screen bg-paper">
    <Helmet>
      <title>Risorse | Allocca Digital — Guide e framework di marketing</title>
      <meta name="description" content="Guide, framework e strumenti per costruire un sistema di acquisizione clienti misurabile. Niente fuffa: solo cose che usiamo ogni giorno con i clienti." />
      <link rel="canonical" href="https://alloccadigital.com/risorse" />
    </Helmet>
    <Navbar />
    <main>
      <section className="pt-36 md:pt-44 pb-20 bg-paper text-ink">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-ink-muted">Risorse</span>
          <h1 className="mt-5 font-display font-medium text-ink max-w-[22ch]" style={{ fontSize: "clamp(40px, 6vw, 80px)", lineHeight: 1.03, letterSpacing: "-0.03em" }}>
            Quello che abbiamo imparato, <em className="not-italic font-display italic text-accent">condiviso senza filtri.</em>
          </h1>
          <p className="mt-8 max-w-[640px] text-[17px] text-ink-soft leading-[1.6]">
            Guide, framework e strumenti che usiamo ogni giorno con i nostri clienti. Niente teoria da blog: solo cose testate sul campo.
          </p>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-6">
          {resources.map((r) => {
            const Icon = r.icon;
            const Wrapper: any = r.href ? "a" : "button";
            const wrapperProps = r.href ? { href: r.href } : { type: "button", onClick: openConsult };
            return (
              <Wrapper key={r.title} {...wrapperProps} className="text-left group rounded-3xl border border-ink/10 bg-paper-light p-8 md:p-10 hover:border-ink/30 transition-colors block">
                <div className="flex items-start justify-between gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-ink text-paper flex items-center justify-center"><Icon className="w-5 h-5" /></div>
                  <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-ink-muted">{r.tag}</span>
                </div>
                <h3 className="mt-7 font-display text-[26px] md:text-[30px] font-medium text-ink" style={{ letterSpacing: "-0.02em", lineHeight: 1.15 }}>{r.title}</h3>
                <p className="mt-4 text-[15px] text-ink-soft leading-[1.6]">{r.desc}</p>
                <div className="mt-7 flex items-center justify-between">
                  <span className="text-[12.5px] text-ink-muted">{r.time}</span>
                  <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink group-hover:text-agency transition-colors">Scopri <ArrowRight className="w-4 h-4" /></span>
                </div>
              </Wrapper>
            );
          })}
        </div>
      </section>

      <section className="py-24 md:py-32 bg-ink text-paper">
        <div className="max-w-[900px] mx-auto px-6 md:px-12 text-center">
          <h2 className="font-display font-medium" style={{ fontSize: "clamp(32px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Vuoi una strategia <em className="not-italic font-display italic text-accent">costruita sul tuo business?</em>
          </h2>
          <p className="mt-6 max-w-[600px] mx-auto text-[16.5px] text-paper/70 leading-[1.6]">
            Le risorse aiutano, ma niente sostituisce una conversazione su misura. 45 minuti, zero pitch.
          </p>
          <button type="button" onClick={openConsult} className="mt-10 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-ink text-sm font-medium hover:bg-accent/90 transition-colors">
            Richiedi consulenza gratuita <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Risorse;