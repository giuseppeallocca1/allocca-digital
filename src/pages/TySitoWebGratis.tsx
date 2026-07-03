import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { CheckCircle2, Mail, Phone, Calendar, ArrowRight } from "lucide-react";
import Wordmark from "@/components/Wordmark";

const TySitoWebGratis = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white">
      <Helmet>
        <title>Candidatura ricevuta — Sito Web Gratis | Allocca Digital</title>
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://alloccadigital.com/ty-sito-web-gratis" />
      </Helmet>

      <header className="absolute top-0 inset-x-0 z-40 py-6">
        <div className="max-w-[1180px] mx-auto px-6">
          <Link to="/" aria-label="Allocca Digital — homepage" className="text-white">
            <Wordmark size="sm" inverted />
          </Link>
        </div>
      </header>

      <main className="pt-32 md:pt-40 pb-24">
        <section className="max-w-[760px] mx-auto px-6">
          <span className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.2em] uppercase text-[#FF5A1F]">
            <CheckCircle2 className="w-4 h-4" /> Candidatura ricevuta
          </span>
          <h1
            className="mt-5 font-display font-medium"
            style={{ fontSize: "clamp(34px, 5.2vw, 60px)", lineHeight: 1.04, letterSpacing: "-0.035em" }}
          >
            Grazie. <em className="not-italic text-[#FF5A1F]">Abbiamo ricevuto la tua candidatura.</em>
          </h1>
          <p className="mt-7 text-[17px] md:text-[19px] leading-[1.55] text-white/70">
            Il nostro team la sta già valutando. Ti ricontatteremo entro 24-48 ore lavorative per
            confermarti se sei tra i progetti selezionati questo mese.
          </p>

          <div className="mt-12 grid md:grid-cols-3 gap-4">
            {[
              { icon: Mail, t: "Controlla la mail", d: "Riceverai una conferma entro pochi minuti. Controlla anche spam e promozioni." },
              { icon: Phone, t: "Tieni il telefono libero", d: "Se sei un buon match, ti chiamiamo dal numero +39 della nostra sede." },
              { icon: Calendar, t: "Sito online in 2-3 settimane", d: "Dalla call di kick-off al sito pubblicato. Ti seguiamo passo passo." },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.t} className="p-6 rounded-2xl bg-white/[0.04] border border-white/10">
                  <span className="inline-flex w-10 h-10 rounded-full bg-[#FF5A1F]/15 text-[#FF5A1F] items-center justify-center">
                    <Icon className="w-4.5 h-4.5" />
                  </span>
                  <h3 className="mt-4 text-[16px] font-semibold tracking-tight text-white">{s.t}</h3>
                  <p className="mt-2 text-[13.5px] text-white/60 leading-[1.55]">{s.d}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 p-7 md:p-9 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#FF5A1F]">
              Mentre aspetti
            </span>
            <h2
              className="mt-3 font-display font-medium"
              style={{ fontSize: "clamp(22px, 2.6vw, 30px)", lineHeight: 1.15, letterSpacing: "-0.02em" }}
            >
              Scopri come lavoriamo con gli imprenditori italiani.
            </h2>
            <p className="mt-4 text-[15px] text-white/65 leading-[1.6]">
              Dai un'occhiata ai casi studio, alle recensioni reali e ai settori in cui costruiamo
              sistemi di acquisizione clienti misurabili.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/recensioni"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#0A0A0B] text-[14px] font-semibold hover:bg-white/90 transition-colors"
              >
                Leggi le recensioni <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/settori"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.06] border border-white/10 text-white text-[14px] hover:bg-white/[0.1] transition-colors"
              >
                I settori che seguiamo
              </Link>
            </div>
          </div>

          <p className="mt-12 text-[12.5px] text-white/40 text-center">
            Hai bisogno di assistenza? Scrivici a{" "}
            <a href="mailto:info@alloccadigital.com" className="underline hover:text-white/70">
              info@alloccadigital.com
            </a>
          </p>
        </section>
      </main>

      <footer className="border-t border-white/5 py-8">
        <div className="max-w-[1180px] mx-auto px-6 text-[12px] text-white/40 flex flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} Allocca Digital</span>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-white/70">Privacy</Link>
            <Link to="/cookie-policy" className="hover:text-white/70">Cookie</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TySitoWebGratis;