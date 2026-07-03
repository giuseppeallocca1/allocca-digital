import { Helmet } from "react-helmet-async";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Calendar,
  Phone,
  TrendingUp,
  Users,
  Target,
} from "lucide-react";
import Wordmark from "@/components/Wordmark";
import ExternalLeadForm from "@/components/ExternalLeadForm";
import FormPrefetch from "@/components/FormPrefetch";
import GoogleReviewsList from "@/components/GoogleReviewsList";
import { currentMonthIt, todayIt } from "@/lib/dateIt";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import visualCrm from "@/assets/visual-crm.webp";
import visualCall from "@/assets/visual-call.png";
import visualPiano from "@/assets/visual-piano-mktg.webp";

const POSTI_RIMASTI = 2;
const MESE = currentMonthIt();
const OGGI = todayIt();

const PagoLeTueAds = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const openDialog = () => setOpen(true);
  const [showStickyCta, setShowStickyCta] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowStickyCta(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-paper">
      <FormPrefetch url="https://api.alloccadigital.com/widget/form/ILhq52tgcS1RX53LucUJ" />
      <Helmet>
        <title>Il primo mese di ads lo paghiamo noi | Allocca Digital</title>
        <meta
          name="description"
          content="Solo 3 nuove aziende al mese. Il primo mese di pubblicità lo paghiamo noi: costruiamo il sistema, lanciamo le campagne, ti fissiamo solo appuntamenti pronti a comprare."
        />
        <link rel="canonical" href="https://alloccadigital.com/pago-le-tue-ads" />
      </Helmet>

      {/* Barra scarsità */}
      <div className="fixed top-0 inset-x-0 z-[60] bg-accent text-accent-foreground text-center text-[13px] font-medium py-2 px-4">
        Solo 3 nuove aziende a {MESE} — {POSTI_RIMASTI} posti rimasti
      </div>

      <header className="fixed inset-x-0 z-50 bg-paper/90 backdrop-blur-md border-b border-ink/10" style={{ top: 36 }}>
        <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <Link to="/" aria-label="Allocca Digital — homepage">
            <Wordmark size="sm" />
          </Link>
          <button
            type="button"
            onClick={openDialog}
            className="text-[13px] md:text-sm font-semibold px-4 md:px-5 py-2.5 rounded-full bg-ink text-paper hover:opacity-90 transition-opacity"
          >
            Candidati ({POSTI_RIMASTI} posti)
          </button>
        </div>
      </header>

      <main className="pt-36 md:pt-44 pb-32 md:pb-24">
        {/* HERO */}
        <section className="max-w-[1120px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-center">
            <div className="text-left">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.18em] uppercase text-agency">
                Per imprenditori e professionisti
              </span>
              <h1
                className="mt-5 font-display font-medium text-ink text-balance"
                style={{ fontSize: "clamp(34px, 4.6vw, 60px)", lineHeight: 1.04, letterSpacing: "-0.035em" }}
              >
                Il primo mese di pubblicità{" "}
                <em className="italic text-accent not-italic whitespace-nowrap">lo&nbsp;paghiamo&nbsp;noi.</em>
              </h1>
              <p className="mt-6 max-w-[520px] text-[16.5px] text-ink-soft leading-[1.6]">
                Tu non rischi un euro in ads. Costruiamo il sistema, lanciamo le campagne, chiamiamo i contatti e ti
                mettiamo in agenda solo persone pronte a comprare.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={openDialog}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-accent text-accent-foreground text-[15px] font-semibold hover:opacity-90 transition-opacity shadow-[0_10px_30px_-10px_hsl(var(--accent)/0.5)]"
                >
                  Candidati ora — {POSTI_RIMASTI} posti rimasti <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#problema"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-ink/15 text-ink text-[14.5px] font-medium hover:bg-ink/5 transition-colors"
                >
                  Come funziona
                </a>
              </div>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-ink-muted">
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent" /> 2 minuti, zero impegno
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent" /> Ti richiamiamo entro 24h
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent" /> Budget ads primo mese a carico nostro
                </li>
              </ul>
            </div>

            {/* Hero visual */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden border border-ink/10 bg-ink shadow-[0_30px_80px_-30px_hsl(0_0%_0%/0.35)]">
                <img
                  src={visualCrm}
                  alt="CRM Allocca Digital — appuntamenti, pipeline contatti e andamento campagne in tempo reale"
                  className="w-full h-auto block"
                  width={1280}
                  height={960}
                />
              </div>
              <div className="hidden sm:flex absolute -bottom-6 -left-4 lg:-left-8 items-center gap-3 rounded-2xl bg-paper border border-ink/10 px-4 py-3 shadow-lg">
                <span className="w-9 h-9 rounded-full bg-accent/15 text-accent flex items-center justify-center">
                  <Calendar className="w-4 h-4" />
                </span>
                <div className="text-left">
                  <div className="text-[11px] uppercase tracking-[0.15em] text-ink-muted">Oggi</div>
                  <div className="text-[14px] text-ink font-semibold">3 nuovi appuntamenti</div>
                </div>
              </div>
              <div className="hidden sm:flex absolute -top-5 -right-3 lg:-right-6 items-center gap-3 rounded-2xl bg-paper border border-ink/10 px-4 py-3 shadow-lg">
                <span className="w-9 h-9 rounded-full bg-accent/15 text-accent flex items-center justify-center">
                  <TrendingUp className="w-4 h-4" />
                </span>
                <div className="text-left">
                  <div className="text-[11px] uppercase tracking-[0.15em] text-ink-muted">Pipeline</div>
                  <div className="text-[14px] text-ink font-semibold">+47 contatti / mese</div>
                </div>
              </div>
            </div>
          </div>

          {/* Logos / numeri inline */}
          <div className="mt-14 md:mt-16 grid grid-cols-3 gap-3 md:gap-4 max-w-[960px] mx-auto">
            {[
              { k: "3", v: "Posti al mese, mai di più", icon: <Users className="w-4 h-4" /> },
              { k: "2x", v: "Appuntamenti in media", icon: <TrendingUp className="w-4 h-4" /> },
              { k: "100%", v: "Misurabile, in CRM", icon: <Target className="w-4 h-4" /> },
            ].map((b) => (
              <div key={b.v} className="rounded-2xl border border-ink/10 bg-paper-light p-4 md:p-5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-ink text-paper">
                  {b.icon}
                </span>
                <div
                  className="mt-3 md:mt-4 font-display text-[24px] md:text-[28px] text-ink leading-none"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  {b.k}
                </div>
                <div className="mt-2 text-[12px] md:text-[12.5px] text-ink-muted leading-[1.4]">{b.v}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SEZIONE 1 — Il problema */}
        <section id="problema" className="max-w-[1120px] mx-auto px-6 md:px-12 mt-20 md:mt-28 scroll-mt-32">
          <div className="grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-ink-muted">Il problema</span>
              <h2
                className="mt-4 font-display font-medium text-ink"
                style={{ fontSize: "clamp(30px, 4.4vw, 48px)", lineHeight: 1.08, letterSpacing: "-0.025em" }}
              >
                Un mese sei pieno. Quello dopo, l'agenda è vuota.{" "}
                <em className="italic text-accent not-italic">E non sai perché.</em>
              </h2>
              <div className="mt-7 space-y-5 text-[16.5px] text-ink-soft leading-[1.7]">
                <p>
                  Non è sfortuna. È che la tua azienda non ha un sistema per acquisire clienti: dipende dal passaparola,
                  dai referral, da quello che capita.
                </p>
                <p>
                  E quando dipendi dal caso, non controlli niente. Non sai quanti clienti arriveranno il mese prossimo.
                  Non puoi programmare. Non puoi crescere con tranquillità. E intanto i tuoi concorrenti — quelli che un
                  sistema ce l'hanno — si prendono i clienti che potevano essere tuoi.
                </p>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden border border-ink/10 bg-paper-light">
              <img
                src={visualCall}
                alt="Imprenditore al telefono che riceve nuovi appuntamenti commerciali"
                className="w-full h-auto block"
                loading="lazy"
                width={1280}
                height={1280}
              />
            </div>
          </div>
        </section>

        {/* SEZIONE 2 — Obiezione ads */}
        <section className="max-w-[860px] mx-auto px-6 md:px-12 mt-20 md:mt-28">
          <span className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.18em] uppercase text-agency">
            <AlertTriangle className="w-3.5 h-3.5" /> Perché le ads non hanno funzionato
          </span>
          <h2
            className="mt-4 font-display font-medium text-ink"
            style={{ fontSize: "clamp(28px, 4.2vw, 44px)", lineHeight: 1.08, letterSpacing: "-0.025em" }}
          >
            Hai già provato la pubblicità e <em className="italic text-accent not-italic">non è arrivato niente?</em>
          </h2>
          <div className="mt-7 space-y-5 text-[16.5px] text-ink-soft leading-[1.7]">
            <p>
              Il problema non erano le ads. Era{" "}
              <span className="text-ink font-medium">l'assenza di un sistema dietro</span>.
            </p>
            <p>
              Lanciare campagne senza un percorso che trasforma il contatto in cliente è come aprire il rubinetto con il
              secchio bucato: i soldi entrano e se ne vanno, senza lasciare nulla.
            </p>
            <p>
              Noi costruiamo prima il sistema, poi accendiamo le ads. Ed è misurabile in ogni passaggio: sai quanti
              contatti entrano, quanti diventano appuntamenti, quanti diventano clienti.
            </p>
          </div>

          {/* Confronto secchio bucato vs sistema */}
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-ink/10 bg-paper-light p-6">
              <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-ink-muted">Senza sistema</div>
              <ul className="mt-4 space-y-2.5 text-[14.5px] text-ink-soft">
                {[
                  "Lead che non rispondono",
                  "Nessun follow-up strutturato",
                  "Budget bruciato in pochi giorni",
                  "Zero dati su cosa funziona",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-ink/30 shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-accent/30 bg-accent/5 p-6">
              <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-accent">Con il nostro sistema</div>
              <ul className="mt-4 space-y-2.5 text-[14.5px] text-ink">
                {[
                  "Lead chiamati e qualificati da noi",
                  "Appuntamenti fissati in agenda",
                  "Budget primo mese coperto da noi",
                  "Tutto tracciato nel CRM",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SEZIONE 3 — L'offerta */}
        <section className="mt-20 md:mt-28">
          <div className="max-w-[1120px] mx-auto px-6 md:px-12">
            <div className="rounded-3xl bg-ink text-paper p-8 md:p-14">
              <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-accent">L'offerta</span>
              <h2
                className="mt-4 font-display font-medium"
                style={{ fontSize: "clamp(30px, 4.4vw, 52px)", lineHeight: 1.05, letterSpacing: "-0.025em" }}
              >
                Ecco perché il primo mese di ads <em className="italic text-accent not-italic">lo mettiamo noi.</em>
              </h2>
              <p className="mt-6 max-w-[700px] text-[17px] text-paper/80 leading-[1.6]">
                Siamo così sicuri del sistema che il budget pubblicitario del primo mese lo paghiamo noi.
              </p>
              <p className="mt-4 max-w-[700px] text-[17px] text-paper/80 leading-[1.6]">
                Tu inizi a vedere appuntamenti nel calendario prima ancora di aver speso un euro in pubblicità. Il
                rischio iniziale ce lo prendiamo noi, non tu.
              </p>

              <div className="mt-10">
                <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-paper/55 mb-4">
                  Cosa facciamo, mentre tu pensi al tuo lavoro
                </div>
                <ul className="space-y-3">
                  {[
                    "Costruiamo il tuo sistema di acquisizione",
                    "Creiamo e lanciamo le campagne",
                    "Mettiamo noi il budget ads del primo mese",
                    "Chiamiamo i contatti e li qualifichiamo",
                    "Ti fissiamo in agenda solo le persone pronte a comprare",
                  ].map((f) => (
                    <li key={f} className="flex gap-3 text-[16px] text-paper">
                      <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-accent" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-10 text-[17px] text-paper/85 leading-[1.55]">
                Tu devi solo <span className="text-accent font-semibold">presentarti agli appuntamenti</span>.
              </p>

              <button
                type="button"
                onClick={openDialog}
                className="mt-9 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-accent text-accent-foreground text-[15px] font-semibold hover:opacity-90 transition-opacity"
              >
                Candidati ora ({POSTI_RIMASTI} posti rimasti) <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* SEZIONE 4 — Credibilità */}
        <section className="max-w-[1120px] mx-auto px-6 md:px-12 mt-20 md:mt-28">
          <div className="grid lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-16 items-center">
            <div className="rounded-3xl overflow-hidden border border-ink/10 bg-paper-light order-2 lg:order-1">
              <img
                src={visualPiano}
                alt="Esempio di piano marketing e sistema di acquisizione clienti costruito da Allocca Digital"
                className="w-full h-auto block"
                loading="lazy"
                width={1280}
                height={960}
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-ink-muted">Credibilità</span>
              <h2
                className="mt-4 font-display font-medium text-ink"
                style={{ fontSize: "clamp(28px, 4.2vw, 44px)", lineHeight: 1.08, letterSpacing: "-0.025em" }}
              >
                Non è teoria. <em className="italic text-accent not-italic">Lo facciamo da 3 anni.</em>
              </h2>
              <p className="mt-6 text-[16.5px] text-ink-soft leading-[1.7]">
                In 3 anni abbiamo costruito questo sistema per oltre 10 aziende. Oggi raddoppiano gli appuntamenti e
                vedono crescere il fatturato — non per fortuna, ma perché hanno smesso di dipendere dal caso.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { k: "+10", v: "Aziende attive" },
                  { k: "3 anni", v: "Sul mercato italiano" },
                  { k: "2x", v: "Appuntamenti in media" },
                ].map((b) => (
                  <div key={b.v} className="rounded-2xl border border-ink/10 bg-paper-light p-5">
                    <div
                      className="font-display text-[28px] md:text-[32px] text-accent leading-none"
                      style={{ letterSpacing: "-0.02em" }}
                    >
                      {b.k}
                    </div>
                    <div className="mt-2 text-[12.5px] text-ink-muted">{b.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SEZIONE 5 — Scarsità giustificata */}
        {/* Recensioni Google */}
        <section className="max-w-[1120px] mx-auto px-6 md:px-12 mt-20 md:mt-28">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
            <div>
              <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-ink-muted">
                Recensioni Google verificate
              </span>
              <h2
                className="mt-3 font-display font-medium text-ink"
                style={{ fontSize: "clamp(26px, 3.6vw, 40px)", lineHeight: 1.1, letterSpacing: "-0.025em" }}
              >
                Cosa dicono <em className="italic text-accent not-italic">i clienti reali.</em>
              </h2>
            </div>
          </div>
          <GoogleReviewsList count={3} />
        </section>

        <section className="max-w-[860px] mx-auto px-6 md:px-12 mt-20 md:mt-28">
          <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-ink-muted">Posti limitati</span>
          <h2
            className="mt-4 font-display font-medium text-ink"
            style={{ fontSize: "clamp(28px, 4.2vw, 44px)", lineHeight: 1.08, letterSpacing: "-0.025em" }}
          >
            Perché accettiamo solo <em className="italic text-accent not-italic">3 aziende al mese.</em>
          </h2>
          <div className="mt-7 space-y-5 text-[16.5px] text-ink-soft leading-[1.7]">
            <p>
              Ogni sistema richiede ore di lavoro reale sul tuo settore: ricerca, costruzione, gestione delle campagne,
              chiamate ai contatti. Non lo facciamo a metà.
            </p>
            <p>
              Per questo prendiamo solo 3 nuove aziende ogni mese — e quando i posti sono pieni, chi resta fuori aspetta
              il mese successivo. Oppure si rivolge al tuo concorrente.
            </p>
          </div>
        </section>

        {/* SEZIONE 6 — Come funziona la candidatura */}
        <section className="max-w-[1120px] mx-auto px-6 md:px-12 mt-20 md:mt-28">
          <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-ink-muted">Come funziona</span>
          <h2
            className="mt-4 font-display font-medium text-ink"
            style={{ fontSize: "clamp(28px, 4.2vw, 44px)", lineHeight: 1.08, letterSpacing: "-0.025em" }}
          >
            Tre passaggi, <em className="italic text-accent not-italic">senza impegno.</em>
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {[
              { i: <ShieldCheck className="w-5 h-5" />, t: "Ti candidi qui sotto (2 minuti)." },
              {
                i: <Phone className="w-5 h-5" />,
                t: "Ti chiamiamo per capire la tua situazione e se possiamo aiutarti davvero.",
              },
              {
                i: <Calendar className="w-5 h-5" />,
                t: "Se siamo i partner giusti, fissiamo una call e ti mostriamo i 3 canali giusti per il tuo settore + un piano per i prossimi 90 giorni.",
              },
            ].map((s, i) => (
              <div key={i} className="rounded-3xl border border-ink/10 bg-paper-light p-7">
                <span className="w-11 h-11 rounded-full bg-ink text-paper flex items-center justify-center">{s.i}</span>
                <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-ink-muted mt-5">
                  Step {i + 1}
                </div>
                <p className="mt-2 text-[15.5px] text-ink leading-[1.5]">{s.t}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[14.5px] text-ink-muted">Nessun impegno a candidarti. Ma i posti sono solo 3.</p>
        </section>

        {/* FAQ */}
        <section className="max-w-[860px] mx-auto px-6 md:px-12 mt-20 md:mt-28">
          <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-ink-muted">Domande frequenti</span>
          <h2
            className="mt-4 font-display font-medium text-ink"
            style={{ fontSize: "clamp(28px, 4.2vw, 44px)", lineHeight: 1.08, letterSpacing: "-0.025em" }}
          >
            Le domande che ci fanno <em className="italic text-accent not-italic">prima di candidarsi.</em>
          </h2>
          <div className="mt-8">
            <Accordion type="single" collapsible className="w-full">
              {[
                {
                  q: "Cosa significa esattamente che pagate voi il primo mese di ads?",
                  a: "Copriamo fino a 500€ di budget pubblicitario (Meta o Google) per il primo mese di attività. Tu non anticipi nulla per le ads del primo mese: il rischio iniziale ce lo prendiamo noi.",
                },
                {
                  q: "Cosa devo pagare, allora?",
                  a: "C'è un fee di servizio per il lavoro che facciamo: costruzione del sistema, creatività, gestione campagne, qualificazione dei contatti, CRM. Ne parliamo apertamente in call, sulla base del tuo settore e dei tuoi obiettivi. Niente sorprese.",
                },
                {
                  q: "Per quali settori funziona?",
                  a: "Lavoriamo soprattutto con PMI, studi professionali (medici, legali, consulenti), e-commerce e servizi B2B in Italia. In call valutiamo insieme se il tuo settore è adatto: se non lo è, te lo diciamo subito.",
                },
                {
                  q: "In quanto tempo vedo i primi appuntamenti?",
                  a: "Solitamente entro 2-3 settimane dal lancio delle campagne. Il primo mese serve a calibrare il sistema; dal secondo in poi i risultati diventano stabili e prevedibili.",
                },
                {
                  q: "Cosa succede dopo il primo mese?",
                  a: "Se i risultati ci sono — e quasi sempre ci sono — continuiamo insieme con un budget ads gestito da te. Se non ci sono, ne parliamo apertamente: non vogliamo trattenere nessuno con contratti capestro.",
                },
                {
                  q: "Devo già avere un sito o un CRM?",
                  a: "No. Costruiamo noi tutto ciò che serve: landing page, sequenze di follow-up e accesso al nostro CRM whitelabel. Tu pensi solo a presentarti agli appuntamenti.",
                },
                {
                  q: "Perché solo 3 aziende al mese?",
                  a: "Perché ogni sistema richiede ore reali di lavoro sul tuo settore. Prendere di più significherebbe farlo male. Preferiamo dire di no e mantenere la qualità.",
                },
                {
                  q: "La candidatura mi impegna a qualcosa?",
                  a: "No. È il primo passo per parlarci. Solo se troviamo insieme che siamo i partner giusti, decidi se partire.",
                },
              ].map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-ink/10">
                  <AccordionTrigger className="text-left text-[15.5px] md:text-[16.5px] font-medium text-ink hover:no-underline py-5">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[15px] text-ink-soft leading-[1.65] pb-5">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA FINALE */}
        <section id="candidatura" className="mt-20 md:mt-28">
          <div className="max-w-[860px] mx-auto px-6 md:px-12">
            <div className="rounded-3xl border border-ink/10 bg-paper-light p-7 md:p-12 text-center">
              <h2
                className="font-display font-medium text-ink max-w-[20ch] mx-auto"
                style={{ fontSize: "clamp(26px, 4vw, 40px)", lineHeight: 1.1, letterSpacing: "-0.025em" }}
              >
                Candidati ora — prima che lo{" "}
                <em className="italic text-accent not-italic">faccia un tuo concorrente.</em>
              </h2>
              <p className="mt-5 text-[15.5px] text-ink-soft leading-[1.6] max-w-[560px] mx-auto">
                La candidatura non è un acquisto. È il primo passo per scoprire se possiamo riempirti l'agenda — il
                primo mese di ads lo paghiamo noi, tu rischi solo 2 minuti del tuo tempo.
              </p>
              <button
                type="button"
                onClick={openDialog}
                className="mt-8 inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-4 rounded-full bg-accent text-accent-foreground text-[15px] font-semibold hover:opacity-90 transition-opacity shadow-[0_10px_30px_-10px_hsl(var(--accent)/0.5)]"
              >
                Richiedi il tuo posto ({POSTI_RIMASTI} rimasti) <ArrowRight className="w-4 h-4" />
              </button>
              <p className="mt-4 text-[12.5px] text-ink-muted">2 minuti · zero impegno · risposta entro 24h</p>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile sticky CTA */}
      <div
        className={`lg:hidden fixed inset-x-0 bottom-0 z-[55] bg-paper/95 backdrop-blur-md border-t border-ink/10 px-4 py-3 pb-[max(env(safe-area-inset-bottom),12px)] transition-transform duration-300 ${showStickyCta && !open ? "translate-y-0" : "translate-y-full"}`}
        aria-hidden={!showStickyCta || open}
      >
        <button
          type="button"
          onClick={openDialog}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-accent text-accent-foreground text-[14.5px] font-semibold hover:opacity-90 transition-opacity"
        >
          Candidati — {POSTI_RIMASTI} posti rimasti <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Dialog candidatura */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[560px] w-[calc(100vw-2rem)] bg-paper border-ink/10 max-h-[calc(100vh-7rem)] overflow-y-auto p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-[0_40px_120px_-20px_hsl(0_0%_0%/0.45)] top-[calc(50%+1.5rem)]">
          <div className="inline-flex w-fit items-center gap-2 text-[11px] font-mono tracking-[0.18em] uppercase text-accent bg-accent/10 px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            {POSTI_RIMASTI} posti rimasti a {MESE}
          </div>
          <DialogHeader className="mt-3 space-y-2 text-left">
            <DialogTitle
              className="font-display text-[24px] md:text-[30px] text-ink leading-[1.1]"
              style={{ letterSpacing: "-0.025em" }}
            >
              Candidati per il <em className="italic text-accent not-italic">primo mese di ads gratis</em>
            </DialogTitle>
            <DialogDescription className="text-[14px] text-ink-soft leading-[1.55]">
              Lasciaci i tuoi dati: ti chiamiamo entro 24h per capire se siamo i partner giusti per te.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <ExternalLeadForm url="https://api.alloccadigital.com/widget/form/ILhq52tgcS1RX53LucUJ" />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PagoLeTueAds;
