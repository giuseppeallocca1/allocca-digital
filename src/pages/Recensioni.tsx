import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { openConsult } from "@/components/ConsultDialog";
import { ArrowRight, Star } from "lucide-react";
import avatar from "@/assets/testimonial-avatar.jpg";
import GoogleReviewsBadge from "@/components/GoogleReviewsBadge";
import GoogleReviewsList from "@/components/GoogleReviewsList";

const GOOGLE_REVIEWS_URL = "https://share.google/PjYaTzbE36m1zsWzZ";


const Recensioni = () => (
  <div className="min-h-screen bg-paper">
    <Helmet>
      <title>Recensioni | Allocca Digital — Cosa dicono i nostri clienti</title>
      <meta name="description" content="40+ aziende italiane ed europee scalate con Allocca Digital. Recensioni, testimonianze e risultati misurati dai nostri clienti reali." />
      <link rel="canonical" href="https://alloccadigital.com/recensioni" />
    </Helmet>
    <Navbar />
    <main>
      <section className="pt-36 md:pt-44 pb-20 bg-paper text-ink">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-ink-muted">Recensioni</span>
          <h1 className="mt-5 font-display font-medium text-ink max-w-[22ch]" style={{ fontSize: "clamp(40px, 6vw, 80px)", lineHeight: 1.03, letterSpacing: "-0.03em" }}>
            Le parole dei clienti <em className="not-italic font-display italic text-accent">contano più delle nostre.</em>
          </h1>
          <p className="mt-8 max-w-[640px] text-[17px] text-ink-soft leading-[1.6]">
            40+ aziende italiane ed europee. Settori diversi, dimensioni diverse, un filo comune: marketing che si misura.
          </p>
          <div className="mt-10">
            <GoogleReviewsBadge />
          </div>
          <div className="mt-12">
            <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-ink-muted mb-5">
              Ultime recensioni Google
            </div>
            <GoogleReviewsList count={3} />
          </div>
        </div>
      </section>


      <section className="pb-24 md:pb-32">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <div className="rounded-3xl border border-ink/10 bg-paper-light p-8 md:p-12 grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <div className="flex items-center gap-3">
                <svg width="28" height="28" viewBox="0 0 48 48" aria-hidden="true">
                  <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/>
                  <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
                  <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.4-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.2-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
                  <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.3-4.1 5.6l6.2 5.2c-.4.4 6.6-4.8 6.6-14.8 0-1.2-.1-2.3-.4-3.5z"/>
                </svg>
                <div>
                  <div className="text-[14px] font-medium text-ink">Recensioni Google verificate</div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-accent text-accent" />)}</div>
                    <span className="text-[12.5px] text-ink-muted">5.0 · profilo Google Business</span>
                  </div>
                </div>
              </div>
              <h3 className="mt-5 font-display font-medium text-ink" style={{ fontSize: "clamp(22px, 2.6vw, 30px)", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
                Leggi le recensioni reali su Google.
              </h3>
              <p className="mt-3 text-[14.5px] text-ink-soft leading-[1.55] max-w-[520px]">
                Le testimonianze che vedi qui sopra sono raccolte direttamente dal nostro profilo Google. Aprilo per leggerle tutte e, se vuoi, lasciarne una tu.
              </p>
            </div>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ink text-paper text-[14.5px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap self-start md:self-center"
            >
              Apri su Google <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-ink text-paper">
        <div className="max-w-[900px] mx-auto px-6 md:px-12 text-center">
          <img src={avatar} alt="" className="w-16 h-16 rounded-full object-cover mx-auto mb-8 ring-2 ring-paper/15" />
          <h2 className="font-display font-medium" style={{ fontSize: "clamp(32px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Vuoi essere <em className="not-italic font-display italic text-accent">la prossima storia?</em>
          </h2>
          <p className="mt-6 max-w-[600px] mx-auto text-[16.5px] text-paper/70 leading-[1.6]">
            Una call di 45 minuti per capire se possiamo davvero portare il tuo marketing a un altro livello.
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

export default Recensioni;