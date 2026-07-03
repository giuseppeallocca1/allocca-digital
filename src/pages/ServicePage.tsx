import { Link, useParams, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, Check, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { services, getService } from "@/data/services";
import { openConsult } from "@/components/ConsultDialog";

const ServicePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const s = slug ? getService(slug) : undefined;
  if (!s) return <Navigate to="/404" replace />;

  const others = services.filter((x) => x.slug !== s.slug);
  const url = `https://alloccadigital.com/servizi/${s.slug}`;

  return (
    <div className="min-h-screen bg-paper">
      <Helmet>
        <title>{`${s.plainTitle} | Allocca Digital`}</title>
        <meta name="description" content={s.metaDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={`${s.plainTitle} | Allocca Digital`} />
        <meta property="og:description" content={s.metaDescription} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.eyebrow,
          provider: { "@type": "Organization", name: "Allocca Digital" },
          areaServed: "IT",
          description: s.metaDescription,
          url,
        })}</script>
      </Helmet>

      <Navbar />

      <main className="pt-28 md:pt-36">
        {/* HERO */}
        <section className="max-w-[1180px] mx-auto px-6 md:px-12">
          <span className="text-[11px] font-mono-ed tracking-[0.18em] uppercase text-ink-muted">
            {s.eyebrow}
          </span>
          <h1
            className="mt-5 font-display font-medium text-ink"
            style={{ fontSize: "clamp(40px, 6.5vw, 88px)", lineHeight: 1, letterSpacing: "-0.035em" }}
          >
            {s.h1}
          </h1>
          <p className="mt-7 max-w-[660px] text-[16.5px] md:text-[18px] text-ink-soft leading-[1.55]">
            {s.subtitle}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button type="button" onClick={openConsult} className="pill-btn-dark">
              Prenota una call gratuita <ArrowRight className="w-4 h-4" />
            </button>
            <a href="#come-funziona" className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-ink/15 text-[14px] font-medium text-ink hover:bg-ink/5 transition-colors">
              Come funziona →
            </a>
          </div>
        </section>

        {/* STATS BAR */}
        <section className="mt-20 md:mt-28">
          <div className="max-w-[1180px] mx-auto px-6 md:px-12">
            <div className="rounded-3xl bg-ink text-paper px-8 md:px-14 py-10 md:py-14 grid md:grid-cols-3 gap-8 md:gap-4">
              {s.stats.map((st) => (
                <div key={st.label} className="md:px-4 md:border-r md:border-paper/15 last:border-r-0">
                  <p className="font-display font-medium text-[40px] md:text-[52px]" style={{ letterSpacing: "-0.035em", lineHeight: 1 }}>
                    {st.value}
                  </p>
                  <p className="mt-3 text-[13.5px] text-paper/65 leading-snug max-w-[260px]">{st.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROBLEM / SOLUTION */}
        <section className="mt-24 md:mt-32 max-w-[1180px] mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 md:gap-16">
          <Block label={s.problem.label} h2={s.problem.h2} body={s.problem.body} />
          <Block label={s.solution.label} h2={s.solution.h2} body={s.solution.body} />
        </section>

        {/* STEPS */}
        <section id="come-funziona" className="mt-24 md:mt-32 max-w-[1180px] mx-auto px-6 md:px-12">
          <SectionHeader label={s.steps.label} h2={s.steps.h2} />
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {s.steps.items.map((st) => (
              <div key={st.n} className="soft-card p-7 md:p-8 flex flex-col h-full">
                <span className="font-mono-ed text-[12px] text-ink-muted">{st.n}</span>
                <h3 className="mt-5 font-display font-medium text-ink text-[22px]" style={{ letterSpacing: "-0.02em", lineHeight: 1.2 }}>
                  {st.title}
                </h3>
                <p className="mt-4 text-[14.5px] text-ink-soft leading-[1.6]">{st.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* INCLUDES */}
        {s.includes && (
          <section className="mt-24 md:mt-32 max-w-[1180px] mx-auto px-6 md:px-12">
            <SectionHeader label={s.includes.label} h2={s.includes.h2} />
            <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {s.includes.items.map((f, i) => (
                <div key={f.title} className="rounded-3xl border border-ink/10 bg-paper-light p-7">
                  <span className="font-mono-ed text-[12px] text-ink-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display font-medium text-ink text-[19px]" style={{ letterSpacing: "-0.02em" }}>
                    {f.title}
                  </h3>
                  <p className="mt-3 text-[14px] text-ink-soft leading-[1.6]">{f.body}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FIT */}
        {s.fit && (
          <section className="mt-24 md:mt-32 max-w-[1180px] mx-auto px-6 md:px-12">
            <SectionHeader label={s.fit.label} h2={s.fit.h2} />
            <div className="mt-12 grid md:grid-cols-[1.4fr_1fr] gap-8">
              <ul className="space-y-3">
                {s.fit.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 p-5 rounded-2xl bg-paper-light border border-ink/8">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-[15px] text-ink leading-[1.5]">{it}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-3xl bg-ink text-paper p-7">
                <div className="flex items-center gap-2 text-[11px] font-mono-ed tracking-[0.18em] uppercase text-paper/60">
                  <X className="w-4 h-4" /> Onestà
                </div>
                <p className="mt-5 text-[15px] leading-[1.65] text-paper/85">{s.fit.warning}</p>
              </div>
            </div>
          </section>
        )}

        {/* COMPARISON */}
        {s.comparison && (
          <section className="mt-24 md:mt-32 max-w-[1180px] mx-auto px-6 md:px-12">
            <SectionHeader label={s.comparison.label} h2={s.comparison.h2} />
            <div className="mt-12 grid md:grid-cols-2 gap-5">
              <ComparisonCol title={s.comparison.leftTitle} items={s.comparison.left} />
              <ComparisonCol title={s.comparison.rightTitle} items={s.comparison.right} muted />
            </div>
            <p className="mt-8 max-w-[760px] text-[15px] text-ink-soft leading-[1.65]">
              {s.comparison.closing}
            </p>
          </section>
        )}

        {/* RESULTS */}
        <section className="mt-24 md:mt-32 max-w-[1180px] mx-auto px-6 md:px-12">
          <SectionHeader label={s.results.label} h2={s.results.h2} />
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {s.results.cards.map((c) => (
              <div key={c.client} className="soft-card p-7 flex flex-col h-full">
                <span className="text-[11px] font-mono-ed uppercase tracking-wider text-ink-muted">
                  {c.client}
                </span>
                <p className="mt-5 text-[15px] text-ink leading-[1.6] italic">“{c.quote}”</p>
                <div className="mt-6 pt-5 border-t border-ink/10 text-[13.5px] font-medium text-ink-soft">
                  → {c.result}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA BAND */}
        <section className="mt-24 md:mt-32 max-w-[1180px] mx-auto px-6 md:px-12">
          <div className="rounded-[2rem] aurora-bg px-8 md:px-16 py-14 md:py-20 text-center">
            <h2 className="font-display font-medium text-ink mx-auto max-w-[820px]" style={{ fontSize: "clamp(32px, 5vw, 56px)", letterSpacing: "-0.03em", lineHeight: 1.05 }}>
              {s.ctaBand.h2}
            </h2>
            <p className="mt-6 mx-auto max-w-[620px] text-[16px] text-ink-soft leading-[1.6]">{s.ctaBand.body}</p>
            <div className="mt-9 flex flex-col items-center gap-3">
              <button type="button" onClick={openConsult} className="pill-btn-dark">
                {s.ctaBand.cta} <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[12.5px] text-ink-muted">{s.ctaBand.note}</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-24 md:mt-32 max-w-[900px] mx-auto px-6 md:px-12">
          <SectionHeader label="FAQ" h2={s.faqs.h2} />
          <Accordion type="single" collapsible className="mt-10">
            {s.faqs.items.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-ink/10">
                <AccordionTrigger className="text-left text-[16px] md:text-[17px] font-medium text-ink py-5 hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[14.5px] text-ink-soft leading-[1.65] pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* OTHER SERVICES */}
        <section className="mt-24 md:mt-32 mb-24 max-w-[1180px] mx-auto px-6 md:px-12">
          <h2 className="font-display font-medium text-ink text-[24px] md:text-[28px]" style={{ letterSpacing: "-0.025em" }}>
            Altri servizi
          </h2>
          <div className="mt-6 grid md:grid-cols-2 gap-5">
            {others.map((o) => (
              <Link
                key={o.slug}
                to={`/servizi/${o.slug}`}
                className="group soft-card p-7 md:p-8 flex flex-col"
              >
                <span className="text-[11px] font-mono-ed uppercase tracking-wider text-ink-muted">
                  {o.eyebrow}
                </span>
                <h3 className="mt-3 font-display font-medium text-ink text-[22px]" style={{ letterSpacing: "-0.02em" }}>
                  {o.shortLabel}
                </h3>
                <p className="mt-3 text-[14.5px] text-ink-soft leading-[1.6]">{o.shortDescription}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[13.5px] font-medium text-ink group-hover:gap-3 transition-all">
                  Scopri di più <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

const SectionHeader = ({ label, h2 }: { label: string; h2: React.ReactNode }) => (
  <div>
    <span className="text-[11px] font-mono-ed tracking-[0.18em] uppercase text-ink-muted">
      {label}
    </span>
    <h2
      className="mt-5 font-display font-medium text-ink max-w-[800px]"
      style={{ fontSize: "clamp(30px, 4.5vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}
    >
      {h2}
    </h2>
  </div>
);

const Block = ({ label, h2, body }: { label: string; h2: React.ReactNode; body: string[] }) => (
  <div>
    <SectionHeader label={label} h2={h2} />
    <div className="mt-7 space-y-4 text-[15.5px] text-ink-soft leading-[1.7] max-w-[520px]">
      {body.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  </div>
);

const ComparisonCol = ({ title, items, muted }: { title: string; items: string[]; muted?: boolean }) => (
  <div className={`rounded-3xl p-8 ${muted ? "bg-paper-light border border-ink/10" : "bg-ink text-paper"}`}>
    <h3 className={`font-display font-medium text-[20px] ${muted ? "text-ink" : "text-paper"}`} style={{ letterSpacing: "-0.02em" }}>
      {title}
    </h3>
    <ul className="mt-5 space-y-3">
      {items.map((it) => (
        <li key={it} className={`flex items-start gap-3 text-[14.5px] leading-[1.55] ${muted ? "text-ink-soft" : "text-paper/85"}`}>
          <span className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${muted ? "bg-ink/40" : "bg-paper/60"}`} />
          {it}
        </li>
      ))}
    </ul>
  </div>
);

export default ServicePage;