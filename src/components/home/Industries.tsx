import { openConsult } from "@/components/ConsultDialog";
import thumb1 from "@/assets/card-thumb-1.jpg";
import thumb2 from "@/assets/card-thumb-2.jpg";
import thumb3 from "@/assets/card-thumb-3.jpg";
import thumb4 from "@/assets/card-thumb-4.jpg";

const industries = [
  { name: "B2B & SaaS", desc: "Demo qualificate, MQL veri, account-based marketing per scale-up tech.", img: thumb1, tag: "Tech" },
  { name: "Healthcare & Cliniche", desc: "Pazienti qualificati per cataratta, estetica, dental e fertility.", img: thumb2, tag: "Health" },
  { name: "Real Estate & Pregio", desc: "Lead per ville, residenziale di pregio e grandi ristrutturazioni.", img: thumb3, tag: "Real Estate" },
  { name: "Professional Services", desc: "Avvocati, commercialisti, consulenti e studi tecnici premium.", img: thumb4, tag: "Services" },
];

const Industries = () => {
  return (
    <section id="settori" className="py-24 md:py-32 scroll-mt-24 bg-paper text-ink">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <span className="inline-block px-3 py-1 rounded-full bg-ink/5 border border-ink/10 text-[12px] text-ink-muted mb-5">Settori</span>
          <h2 className="font-display font-medium text-ink" style={{ fontSize: "clamp(34px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Dove abbiamo già fatto <em className="not-italic font-display italic text-accent">funzionare le cose</em>.
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industries.map((i) => (
            <button type="button" onClick={openConsult} key={i.name} className="group overflow-hidden flex flex-col text-left rounded-2xl bg-paper-light border border-ink/8 hover:border-ink/25 transition-colors">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={i.img} alt={i.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={800} height={600} />
              </div>
              <div className="p-5">
                <span className="text-[11px] font-mono-ed tracking-wider uppercase text-ink-muted">{i.tag}</span>
                <h3 className="font-display font-medium text-[18px] text-ink mt-1 mb-2" style={{ letterSpacing: "-0.02em" }}>
                  {i.name}
                </h3>
                <p className="text-[13.5px] text-ink-soft leading-[1.55]">{i.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;