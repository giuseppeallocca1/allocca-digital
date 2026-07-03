import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { openConsult } from "@/components/ConsultDialog";
import { ArrowRight, Check, Star } from "lucide-react";

type Plan = {
  key: "silver" | "gold" | "platinum";
  badge?: string;
  name: string;
  tag: string;
  pitch: string;
  sub: string;
  features: string[];
  highlighted?: boolean;
};

const plans: Plan[] = [
  {
    key: "silver",
    name: "SILVER",
    tag: "Avvio",
    pitch: "Per chi vuole partire con metodo e fermare l'improvvisazione.",
    sub: "Il primo sistema per raccogliere e gestire i tuoi contatti senza più perderne nemmeno uno.",
    features: [
      "CRM e gestione completa dei lead",
      "Campagne pubblicitarie per farti trovare",
      "Aggiornamento video ogni settimana sui risultati",
      "Un incontro al mese per fare il punto",
    ],
  },
  {
    key: "gold",
    name: "GOLD",
    tag: "Crescita",
    badge: "IL PIÙ SCELTO",
    pitch: "Il sistema completo: non solo contatti, ma la macchina che li trasforma in clienti.",
    sub: "Tutto ciò che ti serve per riempire l'agenda in modo prevedibile, mese dopo mese.",
    features: [
      "Tutto quello che c'è nell'Avvio",
      "Landing page dedicata che converte",
      "Email marketing e sequenze automatiche",
      "Follow-up automatici sui contatti (nessuno cade nel vuoto)",
      "Campagne su più zone e comuni",
    ],
    highlighted: true,
  },
  {
    key: "platinum",
    name: "PLATINUM",
    tag: "Dominio",
    pitch: "Marketing a 360°: acquisisci nuovi clienti e tieni stretti quelli che hai.",
    sub: "Per chi vuole presidiare il mercato e non lasciare spazio ai concorrenti.",
    features: [
      "Tutto quello che c'è nella Crescita",
      "Gestione social e montaggio video",
      "Canali extra: Google e TikTok",
      "Strategia di fidelizzazione per far tornare i clienti",
      "Eventi ed iniziative promozionali",
      "Confronto con il tuo Project Manager ogni due settimane",
    ],
  },
];

const Prezzi = () => (
  <div className="min-h-screen bg-paper">
    <Helmet>
      <title>Prezzi e piani | Allocca Digital — Tre modi per smettere di dipendere dal caso</title>
      <meta
        name="description"
        content="Silver, Gold, Platinum: tre percorsi per costruire un sistema di acquisizione clienti prevedibile. In call capiamo insieme qual è il sistema giusto per te."
      />
      <link rel="canonical" href="https://alloccadigital.com/prezzi" />
    </Helmet>
    <Navbar />
    <main>
      <section className="pt-36 md:pt-44 pb-12 bg-paper text-ink">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-ink-muted">Prezzi e piani</span>
          <h1
            className="mt-5 font-display font-medium text-ink max-w-[22ch]"
            style={{ fontSize: "clamp(38px, 5.8vw, 76px)", lineHeight: 1.04, letterSpacing: "-0.03em" }}
          >
            Tre modi per <em className="italic text-accent not-italic">smettere di dipendere dal caso.</em>
          </h1>
          <p className="mt-8 max-w-[680px] text-[17px] text-ink-soft leading-[1.6]">
            Ogni azienda parte da un punto diverso. In call capiamo insieme qual è il sistema giusto per te — e ti mostriamo cosa faremmo nel tuo settore, prima che tu decida qualsiasi cosa.
          </p>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((p) => (
            <article
              key={p.key}
              className={`relative rounded-3xl border p-8 md:p-9 flex flex-col ${
                p.highlighted
                  ? "bg-ink text-paper border-ink shadow-2xl lg:-translate-y-3"
                  : "bg-paper-light text-ink border-ink/10"
              }`}
            >
              {p.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-accent text-accent-foreground text-[11px] font-semibold tracking-[0.12em] uppercase">
                  <Star className="w-3.5 h-3.5 fill-accent-foreground" /> {p.badge}
                </span>
              )}
              <div className={`text-[11px] font-mono tracking-[0.2em] uppercase ${p.highlighted ? "text-accent" : "text-ink-muted"}`}>
                {p.name}
              </div>
              <h2
                className="mt-3 font-display font-medium"
                style={{ fontSize: "clamp(28px, 3.2vw, 38px)", lineHeight: 1.05, letterSpacing: "-0.025em" }}
              >
                "{p.tag}"
              </h2>
              <p className={`mt-4 text-[15px] leading-[1.55] ${p.highlighted ? "text-paper/85" : "text-ink-soft"}`}>
                {p.pitch}
              </p>
              <p className={`mt-3 text-[14px] leading-[1.55] ${p.highlighted ? "text-paper/65" : "text-ink-muted"}`}>
                {p.sub}
              </p>

              <ul className={`mt-7 space-y-3 ${p.highlighted ? "text-paper" : "text-ink"}`}>
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[14.5px] leading-[1.5]">
                    <Check className={`w-4 h-4 mt-1 shrink-0 ${p.highlighted ? "text-accent" : "text-accent"}`} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={openConsult}
                className={`mt-8 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-[14.5px] font-semibold transition-opacity hover:opacity-90 ${
                  p.highlighted ? "bg-accent text-accent-foreground" : "bg-ink text-paper"
                }`}
              >
                Richiedi una call <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>

        <div className="max-w-[820px] mx-auto px-6 md:px-12 mt-14 text-center">
          <p className="text-[14.5px] text-ink-muted leading-[1.65]">
            Ogni percorso parte da una fase di <span className="text-ink font-medium">avviamento dedicata</span>, in cui costruiamo e lanciamo il tuo sistema. Ti spieghiamo tutto in call, senza impegno.
          </p>
        </div>
      </section>

      <section className="py-24 md:py-28 bg-ink text-paper">
        <div className="max-w-[820px] mx-auto px-6 md:px-12 text-center">
          <h2
            className="font-display font-medium"
            style={{ fontSize: "clamp(28px, 4.2vw, 48px)", lineHeight: 1.08, letterSpacing: "-0.025em" }}
          >
            Non sai quale fa per te? <em className="italic text-accent not-italic">Te lo diciamo noi</em>, in base ai tuoi numeri.
          </h2>
          <button
            type="button"
            onClick={openConsult}
            className="mt-9 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-accent text-accent-foreground text-[15px] font-semibold hover:opacity-90 transition-opacity"
          >
            Richiedi una call <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Prezzi;