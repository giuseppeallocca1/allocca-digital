import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Smartphone, Sparkles, Search, Zap, Shield, Settings2, Star } from "lucide-react";
import Wordmark from "@/components/Wordmark";
import { openConsult } from "@/components/ConsultDialog";
import heroAsset from "@/assets/sito-web-hero.webp";
import devicesAsset from "@/assets/sito-web-devices.webp";
import teamAsset from "@/assets/sito-web-team.webp";
const heroImg = heroAsset;
const devicesImg = devicesAsset;
const teamImg = teamAsset;

const features = [
  { icon: Smartphone, t: "Mobile optimized", d: "Oltre il 50% del traffico arriva da smartphone. Il tuo sito sarà perfetto su ogni schermo." },
  { icon: Sparkles, t: "Design di livello", d: "Layout curati dai nostri designer, ispirati ai migliori siti del settore." },
  { icon: Search, t: "Pronto per la SEO", d: "Struttura ottimizzata per posizionarsi su Google fin dal primo giorno." },
  { icon: Zap, t: "Velocità massima", d: "Caricamento istantaneo. Nessun visitatore aspetta un millisecondo in più del necessario." },
  { icon: Shield, t: "Sicurezza inclusa", d: "Backup automatici giornalieri e protezione di livello enterprise." },
  { icon: Settings2, t: "Facile da gestire", d: "Ti mostriamo come modificarlo da solo. Mai più sviluppatori per cambiare una virgola." },
];

const stats = [
  { v: "300+", l: "siti realizzati" },
  { v: "€ 3.500", l: "costo medio agenzia" },
  { v: "€ 0", l: "quello che paghi tu" },
];

const reviews = [
  { n: "Marco T.", t: "Pensavo ci fosse una fregatura. Invece ho ricevuto un sito incredibile, gratis. Il team è stato impeccabile dall’inizio alla fine." },
  { n: "Giulia R.", t: "Da zero a sito online in due settimane. Mi hanno guidato passo passo, anche se di tecnologia non capisco nulla." },
  { n: "Andrea M.", t: "La differenza l’ho vista subito: più richieste, più fiducia dai clienti. Lo consiglierei a chiunque abbia una piccola attività." },
];

const SitoWebGratis = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white">
      <Helmet>
        <title>Sito Web Gratis per la tua attività | Allocca Digital</title>
        <meta
          name="description"
          content="Ricevi un sito web professionale per la tua attività — gratis. Mobile optimized, SEO ready, pronto in poche settimane. Candidati ora."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://alloccadigital.com/sito-web-gratis" />
      </Helmet>

      {/* Header minimale: solo logo, nessun menu */}
      <header className="absolute top-0 inset-x-0 z-40 py-6">
        <div className="max-w-[1180px] mx-auto px-6 flex items-center justify-between">
          <Link to="/" aria-label="Allocca Digital — homepage" className="text-white">
            <Wordmark size="sm" inverted />
          </Link>
          <button
            type="button"
            onClick={openConsult}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#0A0A0B] text-[13px] font-semibold hover:bg-white/90 transition-colors"
          >
            Candidati ora <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 -z-0 opacity-40"
            style={{
              background:
                "radial-gradient(60% 50% at 50% 0%, rgba(255,90,31,0.35) 0%, rgba(255,90,31,0) 60%), radial-gradient(40% 40% at 20% 80%, rgba(56,189,248,0.18) 0%, rgba(56,189,248,0) 60%)",
            }}
          />
          <div className="relative max-w-[1080px] mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur">
              <span className="flex items-center gap-0.5 text-[#FFB020]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </span>
              <span className="text-[12px] tracking-tight text-white/80">
                Valutazione 5.0 su 5 — clienti italiani
              </span>
            </div>

            <h1
              className="mt-8 font-display font-medium max-w-[16ch] mx-auto"
              style={{ fontSize: "clamp(40px, 6.5vw, 84px)", lineHeight: 1.02, letterSpacing: "-0.035em" }}
            >
              Un sito web professionale per la tua attività.{" "}
              <em className="not-italic text-[#FF5A1F]">Gratis.</em>
            </h1>

            <p className="mt-7 max-w-[640px] mx-auto text-[17px] md:text-[19px] leading-[1.55] text-white/70">
              Lo costruiamo noi per te. Design curato, mobile optimized, pronto a generare clienti.
              Senza costi, senza sorprese.
            </p>

            <div className="mt-10 flex flex-wrap gap-3 justify-center">
              <button
                type="button"
                onClick={openConsult}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#FF5A1F] hover:bg-[#ff6a36] text-white font-semibold text-[15px] transition-colors"
              >
                Candidati al programma <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#come-funziona"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white/[0.06] border border-white/10 text-white text-[15px] hover:bg-white/[0.1] transition-colors"
              >
                Come funziona
              </a>
            </div>

            <p className="mt-5 text-[12.5px] text-white/40">
              Risposta entro 24-48 ore. Accettiamo circa il 30% delle candidature.
            </p>
          </div>

          {/* Hero visual */}
          <div className="relative mt-16 md:mt-20 max-w-[1180px] mx-auto px-6">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_30px_80px_-20px_rgba(255,90,31,0.3)]">
              <img
                src={heroImg}
                alt="Mockup di un sito web professionale realizzato da Allocca Digital"
                width={1280}
                height={960}
                className="w-full h-auto block"
                fetchPriority="high"
                decoding="async"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none"
                style={{ background: "linear-gradient(to top, rgba(10,10,11,0.85), transparent)" }}
              />
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="border-y border-white/5 bg-white/[0.02]">
          <div className="max-w-[1080px] mx-auto px-6 py-14 grid md:grid-cols-3 gap-8 md:gap-4 text-center">
            {stats.map((s) => (
              <div key={s.l}>
                <div
                  className="font-display text-white"
                  style={{ fontSize: "clamp(36px, 4.5vw, 56px)", letterSpacing: "-0.03em", lineHeight: 1 }}
                >
                  {s.v}
                </div>
                <div className="mt-3 text-[12.5px] uppercase tracking-[0.18em] text-white/45">{s.l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* PROBLEMA */}
        <section className="py-24 md:py-32">
          <div className="max-w-[860px] mx-auto px-6">
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#FF5A1F]">Perché un sito</span>
            <h2
              className="mt-4 font-display font-medium"
              style={{ fontSize: "clamp(30px, 4.5vw, 52px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}
            >
              Senza un sito professionale, la tua attività è {" "}
              <em className="not-italic text-[#FF5A1F]">invisibile.</em>
            </h2>
            <div className="mt-8 space-y-5 text-[16.5px] leading-[1.65] text-white/70">
              <p>
                I tuoi potenziali clienti hanno il <strong className="text-white">76% di probabilità in più</strong> di
                acquistare da te se hai un sito web curato e affidabile.
              </p>
              <p>
                Una pagina Facebook o Instagram non basta più. Le attività senza un sito proprio falliscono in media
                con frequenza <strong className="text-white">8 volte superiore</strong>.
              </p>
              <p>
                Far costruire un sito a un’agenzia costa tra i <strong className="text-white">2.000€ e i 15.000€</strong>.
                Per questo abbiamo creato un programma che lo offre gratis ai progetti che riteniamo più meritevoli.
              </p>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="py-24 md:py-32 border-t border-white/5 bg-white/[0.02]">
          <div className="max-w-[1180px] mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
              <div className="max-w-[520px]">
                <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#FF5A1F]">Cosa includiamo</span>
                <h2
                  className="mt-4 font-display font-medium"
                  style={{ fontSize: "clamp(30px, 4.2vw, 48px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}
                >
                  Un sito che ti farà <em className="not-italic text-[#FF5A1F]">innamorare.</em>
                </h2>
                <p className="mt-5 text-[16px] text-white/65 leading-[1.6]">
                  Veloce, ottimizzato per Google e perfetto su ogni dispositivo. Tutto incluso.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden border border-white/10">
                <img
                  src={devicesImg}
                  alt="Sito web responsive visualizzato su desktop, tablet e smartphone"
                  loading="lazy"
                  width={1280}
                  height={800}
                  className="w-full h-auto block"
                />
              </div>
            </div>
            <div className="mt-14 grid md:grid-cols-3 gap-5">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.t}
                    className="p-7 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.05] transition-colors"
                  >
                    <span className="inline-flex w-11 h-11 rounded-full bg-[#FF5A1F]/15 text-[#FF5A1F] items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="mt-5 text-[19px] font-semibold tracking-tight text-white">{f.t}</h3>
                    <p className="mt-2 text-[14.5px] text-white/60 leading-[1.6]">{f.d}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* PERCHÉ GRATIS */}
        <section className="py-24 md:py-32 border-t border-white/5">
          <div className="max-w-[1180px] mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="order-2 md:order-1 rounded-2xl overflow-hidden border border-white/10">
              <img
                src={teamImg}
                alt="Il team Allocca Digital al lavoro su un nuovo progetto web"
                loading="lazy"
                width={1280}
                height={912}
                className="w-full h-auto block"
              />
            </div>
            <div className="order-1 md:order-2 max-w-[520px]">
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#FF5A1F]">Perché gratis</span>
              <h2
                className="mt-4 font-display font-medium"
                style={{ fontSize: "clamp(30px, 4.2vw, 48px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}
              >
                Non ti chiediamo un euro. <em className="not-italic text-[#FF5A1F]">Davvero.</em>
              </h2>
              <div className="mt-8 space-y-5 text-[15.5px] leading-[1.65] text-white/70">
              <p>
                Costruiamo siti professionali — di quelli che le agenzie fanno pagare migliaia di euro — gratuitamente.
              </p>
              <p>
                Il motivo è semplice: è il modo migliore per conoscere imprenditori che, quando la loro attività cresce,
                potrebbero scegliere noi per progetti più grandi (ads, lead generation, brand).
              </p>
              <p>
                Oltre il 95% delle persone con cui lavoriamo resta soddisfatto. Circa 1 su 5 ci sceglie di nuovo o ci
                presenta amici e colleghi.
              </p>
            </div>
            </div>
          </div>
        </section>

        {/* COME FUNZIONA */}
        <section id="come-funziona" className="py-24 md:py-32 border-t border-white/5 bg-white/[0.02]">
          <div className="max-w-[1080px] mx-auto px-6">
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#FF5A1F]">Come funziona</span>
            <h2
              className="mt-4 font-display font-medium max-w-[20ch]"
              style={{ fontSize: "clamp(30px, 4.2vw, 48px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}
            >
              Tre passi. Nessun tecnicismo. <em className="not-italic text-[#FF5A1F]">Ti guidiamo noi.</em>
            </h2>

            <ol className="mt-14 grid md:grid-cols-3 gap-5">
              {[
                { n: "01", t: "Candidati", d: "Compila il modulo in 2 minuti. Il nostro team valuta la tua attività." },
                { n: "02", t: "Conferma in 24-48 ore", d: "Se sei un buon match, ti assegniamo un Senior Developer dedicato." },
                { n: "03", t: "Sito online", d: "Ti seguiamo passo passo. Ricevi il tuo sito pronto e configurato." },
              ].map((s) => (
                <li key={s.n} className="p-7 rounded-2xl bg-white/[0.03] border border-white/10">
                  <span className="font-mono text-[12px] tracking-[0.18em] text-[#FF5A1F]">{s.n}</span>
                  <h3 className="mt-3 text-[20px] font-semibold tracking-tight text-white">{s.t}</h3>
                  <p className="mt-2 text-[14.5px] text-white/60 leading-[1.6]">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* RECENSIONI */}
        <section className="py-24 md:py-32 border-t border-white/5">
          <div className="max-w-[1180px] mx-auto px-6">
            <div className="max-w-[700px]">
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#FF5A1F]">Cosa dicono di noi</span>
              <h2
                className="mt-4 font-display font-medium"
                style={{ fontSize: "clamp(30px, 4.2vw, 48px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}
              >
                Più di 300 imprenditori italiani <em className="not-italic text-[#FF5A1F]">ci hanno scelto.</em>
              </h2>
            </div>
            <div className="mt-14 grid md:grid-cols-3 gap-5">
              {reviews.map((r) => (
                <div key={r.n} className="p-7 rounded-2xl bg-white/[0.03] border border-white/10">
                  <span className="flex items-center gap-0.5 text-[#FFB020]">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </span>
                  <p className="mt-5 text-[15px] text-white/80 leading-[1.6]">"{r.t}"</p>
                  <p className="mt-5 text-[13px] text-white/45 font-mono tracking-tight">— {r.n}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* QUOTA / SELEZIONE */}
        <section className="py-24 md:py-32 border-t border-white/5 bg-white/[0.02]">
          <div className="max-w-[860px] mx-auto px-6 text-center">
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#FF5A1F]">Posti limitati</span>
            <h2
              className="mt-4 font-display font-medium"
              style={{ fontSize: "clamp(30px, 4.5vw, 52px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}
            >
              Accettiamo solo <em className="not-italic text-[#FF5A1F]">circa il 30%</em> delle candidature.
            </h2>
            <p className="mt-7 max-w-[620px] mx-auto text-[16.5px] text-white/65 leading-[1.65]">
              Possiamo seguire solo un numero limitato di progetti per mantenere la qualità che ci ha reso una delle
              agenzie più recensite d’Italia. Candidati ora: la tua richiesta verrà valutata entro 48 ore.
            </p>
          </div>
        </section>

        {/* CTA FINALE */}
        <section className="py-24 md:py-32 border-t border-white/5">
          <div className="max-w-[860px] mx-auto px-6 text-center">
            <h2
              className="font-display font-medium"
              style={{ fontSize: "clamp(34px, 5vw, 60px)", lineHeight: 1.04, letterSpacing: "-0.03em" }}
            >
              Pronto a ricevere il tuo sito? <em className="not-italic text-[#FF5A1F]">Candidati ora.</em>
            </h2>
            <p className="mt-6 text-[16.5px] text-white/65 leading-[1.6]">
              Compila il modulo in meno di 2 minuti. Ti rispondiamo entro 24-48 ore.
            </p>
            <button
              type="button"
              onClick={openConsult}
              className="mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#FF5A1F] hover:bg-[#ff6a36] text-white font-bold text-[15px] transition-colors"
            >
              Candidati gratis <ArrowRight className="w-4 h-4" />
            </button>
            <div className="mt-8 flex items-center justify-center gap-2 text-[13px] text-white/50">
              <CheckCircle2 className="w-4 h-4 text-[#FF5A1F]" />
              Nessun costo. Nessun impegno.
            </div>
          </div>
        </section>
      </main>

      {/* Footer minimale: solo copyright + legal, nessun menu */}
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

export default SitoWebGratis;