const industries = [
  { name: "B2B & SaaS", desc: "Demo qualificate, MQL veri, account-based marketing." },
  { name: "Healthcare & Cliniche", desc: "Pazienti qualificati per cataratta, estetica, dental, fertility." },
  { name: "Real Estate & Costruzioni", desc: "Lead per ville, residenziale di pregio, ristrutturazioni." },
  { name: "Professional Services", desc: "Avvocati, commercialisti, consulenti, studi tecnici." },
  { name: "E-commerce & DTC", desc: "ROAS scalabile su Meta, Google, TikTok. Nessun black box." },
  { name: "Education & Coaching", desc: "Lead generation per master, percorsi premium, programmi 1:1." },
];

const Industries = () => {
  return (
    <section id="settori" className="py-32 md:py-40 border-t border-ink/10 bg-paper-light scroll-mt-24">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-[280px_1fr] gap-12 md:gap-24 items-start mb-16">
          <div className="flex items-center gap-3 pt-2">
            <span className="font-display italic text-agency text-[15px]">05</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-ink-muted font-medium">Settori</span>
          </div>
          <h2
            className="font-display font-normal text-ink"
            style={{ fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 1.05, letterSpacing: "-0.025em" }}
          >
            Dove abbiamo già fatto <em className="editorial-italic">funzionare le cose.</em>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/12 border border-ink/12 rounded-sm overflow-hidden">
          {industries.map((i) => (
            <div key={i.name} className="bg-paper p-8 md:p-10 group hover:bg-paper-light transition-colors">
              <h3
                className="font-display font-normal text-[24px] text-ink mb-2"
                style={{ letterSpacing: "-0.02em" }}
              >
                {i.name}
              </h3>
              <p className="text-[14px] text-ink-soft leading-[1.55]">{i.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;