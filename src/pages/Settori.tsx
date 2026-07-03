import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { openConsult } from "@/components/ConsultDialog";
import { ArrowRight } from "lucide-react";
import thumb1 from "@/assets/card-thumb-1.jpg";
import thumb2 from "@/assets/card-thumb-2.jpg";
import thumb3 from "@/assets/card-thumb-3.jpg";
import thumb4 from "@/assets/card-thumb-4.jpg";

const sectors = [
  { name: "B2B & SaaS", tag: "Tech", img: thumb1, desc: "Demo qualificate, MQL veri e account-based marketing per scale-up tech. Funnel costruiti per cicli di vendita lunghi e decision-maker multipli.", bullets: ["Outbound + paid sincronizzati", "Attribution multi-touch", "Sales enablement integrato"] },
  { name: "Healthcare & Cliniche", tag: "Health", img: thumb2, desc: "Pazienti qualificati per cataratta, estetica, dental e fertility. Comunicazione conforme alle linee guida del settore, focus su trust e prossimità.", bullets: ["Lead per singola prestazione", "Funnel locali per città", "CRM con prenotazioni"] },
  { name: "Real Estate & Pregio", tag: "Real Estate", img: thumb3, desc: "Lead per ville, residenziale di pregio e grandi ristrutturazioni. Acquisizione di buyer ad alto budget con qualifica preventiva.", bullets: ["Geo-targeting per zona", "Form di pre-qualifica", "Lead scoring automatico"] },
  { name: "Professional Services", tag: "Services", img: thumb4, desc: "Avvocati, commercialisti, consulenti e studi tecnici premium. Posizionamento autorevole + sistema di lead nurturing a lungo termine.", bullets: ["Personal branding founder", "Content authority", "Funnel multi-step"] },
];

const Settori = () => (
  <div className="min-h-screen bg-paper">
    <Helmet>
      <title>Settori | Allocca Digital — Marketing verticali e specializzati</title>
      <meta name="description" content="Costruiamo sistemi di acquisizione clienti per B2B, Healthcare, Real Estate e Professional Services. Strategie verticali, non template generici." />
      <link rel="canonical" href="https://alloccadigital.com/settori" />
    </Helmet>
    <Navbar />
    <main>
      <section className="pt-36 md:pt-44 pb-20 bg-paper text-ink">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-ink-muted">Settori</span>
          <h1 className="mt-5 font-display font-medium text-ink max-w-[20ch]" style={{ fontSize: "clamp(40px, 6vw, 80px)", lineHeight: 1.03, letterSpacing: "-0.03em" }}>
            Verticali in cui sappiamo <em className="not-italic font-display italic text-accent">davvero come si vince.</em>
          </h1>
          <p className="mt-8 max-w-[640px] text-[17px] text-ink-soft leading-[1.6]">
            Non lavoriamo con chiunque. Ci concentriamo sui settori dove abbiamo già costruito playbook funzionanti — e dove sappiamo come muovere il mercato.
          </p>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-6">
          {sectors.map((s) => (
            <article key={s.name} className="rounded-3xl border border-ink/10 overflow-hidden bg-paper-light flex flex-col">
              <div className="aspect-[16/9] overflow-hidden">
                <img src={s.img} alt={s.name} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-8 md:p-10 flex-1 flex flex-col">
                <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-ink-muted">{s.tag}</span>
                <h2 className="mt-3 font-display text-[28px] md:text-[32px] font-medium text-ink" style={{ letterSpacing: "-0.02em" }}>{s.name}</h2>
                <p className="mt-4 text-[15px] text-ink-soft leading-[1.6]">{s.desc}</p>
                <ul className="mt-6 space-y-2 text-[14.5px] text-ink-soft">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-2"><span className="text-accent">→</span>{b}</li>
                  ))}
                </ul>
                <button type="button" onClick={openConsult} className="mt-8 self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-paper text-sm font-medium hover:bg-ink/85 transition-colors">
                  Parla con noi <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-24 md:py-32 bg-ink text-paper">
        <div className="max-w-[900px] mx-auto px-6 md:px-12 text-center">
          <h2 className="font-display font-medium" style={{ fontSize: "clamp(32px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Il tuo settore non è in lista? <em className="not-italic font-display italic text-accent">Chiediamoci se ha senso.</em>
          </h2>
          <p className="mt-6 max-w-[620px] mx-auto text-[16.5px] text-paper/70 leading-[1.6]">
            Lavoriamo solo dove possiamo davvero portare risultati. Una call di 45 minuti basta per capirlo insieme.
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

export default Settori;