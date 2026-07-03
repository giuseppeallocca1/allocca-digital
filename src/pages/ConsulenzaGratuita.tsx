import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const FORM_ID = "bbe9da-af7a48-6e8db6";
const CONTAINER_ID = `roasform-${FORM_ID}`;

const ConsulenzaGratuita = () => {
  useEffect(() => {
    const w = window as any;
    w.ROASForm = w.ROASForm || { q: [] };
    w.ROASForm.q.push({
      formId: FORM_ID,
      mode: "inline",
      inheritBackground: true,
      container: `#${CONTAINER_ID}`,
    });
    if (!w.ROASForm._l) {
      w.ROASForm._l = 1;
      const s = document.createElement("script");
      s.src = "https://my.roasform.com/roasform-embed.js";
      s.async = true;
      document.head.appendChild(s);
    }
  }, []);

  return (
    <div className="min-h-screen bg-paper">
      <Helmet>
        <title>Consulenza Gratuita | Allocca Digital</title>
        <meta
          name="description"
          content="Richiedi una consulenza marketing gratuita con Allocca Digital. Costruiamo insieme un piano di acquisizione clienti personalizzato."
        />
        <link rel="canonical" href="https://alloccadigital.com/consulenza-gratuita" />
      </Helmet>
      <Navbar />
      <main className="pt-36 md:pt-44 pb-24">
        <div className="max-w-[820px] mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-ink/5 border border-ink/10 text-[12px] text-ink-muted mb-5">
              Consulenza gratuita
            </span>
            <h1
              className="font-display font-medium text-ink mb-6"
              style={{ fontSize: "clamp(38px, 5.5vw, 64px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}
            >
              Richiedi la tua <em className="editorial-italic text-accent">consulenza gratuita.</em>
            </h1>
            <p className="text-[17px] md:text-[19px] text-ink-soft leading-[1.55] max-w-[620px] mx-auto">
              Un nostro consulente marketing costruisce con te un piano personalizzato (valore oltre 1.000€). Gratis e senza impegno.
            </p>
          </div>
          <div className="soft-card p-5 md:p-8">
            <div id={CONTAINER_ID} style={{ width: "100%", minHeight: 600 }} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ConsulenzaGratuita;