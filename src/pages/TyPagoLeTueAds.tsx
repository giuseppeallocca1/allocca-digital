import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { CheckCircle2, Phone, ClipboardCheck, Calendar } from "lucide-react";
import Wordmark from "@/components/Wordmark";
import GoogleReviewsBadge from "@/components/GoogleReviewsBadge";

const TyPagoLeTueAds = () => {
  return (
    <div className="min-h-screen bg-paper">
      <Helmet>
        <title>Candidatura ricevuta | Allocca Digital</title>
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://alloccadigital.com/ty-pago-le-tue-ads" />
      </Helmet>
      <header className="fixed top-0 inset-x-0 z-50 bg-paper/90 backdrop-blur-md border-b border-ink/10">
        <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-5 flex items-center">
          <Link to="/" aria-label="Allocca Digital — homepage"><Wordmark size="sm" /></Link>
        </div>
      </header>
      <main className="pt-32 md:pt-40 pb-24">
        <section className="max-w-[760px] mx-auto px-6 md:px-12">
          <span className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.18em] uppercase text-agency">
            <CheckCircle2 className="w-4 h-4 text-accent" /> Candidatura ricevuta
          </span>
          <h1
            className="mt-5 font-display font-medium text-ink"
            style={{ fontSize: "clamp(32px, 5vw, 56px)", lineHeight: 1.06, letterSpacing: "-0.03em" }}
          >
            Abbiamo ricevuto la tua candidatura. <em className="italic text-accent not-italic">Ora tocca a noi.</em>
          </h1>
          <p className="mt-6 text-[16.5px] text-ink-soft leading-[1.65]">
            Ti contatteremo entro 24 ore lavorative al numero che ci hai lasciato per capire la tua situazione e se siamo davvero i partner giusti per te. Tienilo a portata di mano.
          </p>

          <div className="mt-10 rounded-3xl border border-ink/10 bg-paper-light p-7 md:p-9">
            <h2 className="font-display text-ink text-[22px] md:text-[26px] mb-6" style={{ letterSpacing: "-0.02em" }}>
              Cosa succede ora
            </h2>
            <ol className="space-y-5">
              {[
                { icon: <ClipboardCheck className="w-5 h-5" />, t: "Valutiamo la tua candidatura e il tuo settore." },
                { icon: <Phone className="w-5 h-5" />, t: "Ti chiamiamo entro 24 ore lavorative per una prima call di qualifica." },
                { icon: <Calendar className="w-5 h-5" />, t: "Se siamo i partner giusti, fissiamo la call strategica con i 3 canali e il piano 90 giorni." },
              ].map((s, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-ink text-paper flex items-center justify-center shrink-0">{s.icon}</span>
                  <div>
                    <div className="text-[12px] font-mono tracking-[0.15em] uppercase text-ink-muted mb-1">Step {i + 1}</div>
                    <p className="text-[15.5px] text-ink leading-[1.5]">{s.t}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 rounded-2xl border border-ink/10 p-5 bg-paper">
            <p className="text-[14.5px] text-ink-soft leading-[1.6]">
              <strong className="text-ink">Suggerimento:</strong> prepara — se li hai — i numeri attuali (clienti/contatti al mese, ticket medio, budget pubblicitario). Ci aiutano a essere più precisi in call.
            </p>
          </div>

          <div className="mt-10 flex justify-center">
            <GoogleReviewsBadge />
          </div>
        </section>
      </main>
    </div>
  );
};

export default TyPagoLeTueAds;