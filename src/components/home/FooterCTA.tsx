import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Inserisci il tuo nome").max(100),
  email: z.string().trim().email("Email non valida").max(255),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Scrivi almeno qualche riga").max(1500),
});

type FormState = z.infer<typeof contactSchema>;

const initial: FormState = { name: "", email: "", company: "", message: "" };

const FooterCTA = () => {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof FormState, string>> = {};
      parsed.error.issues.forEach((i) => {
        const k = i.path[0] as keyof FormState;
        if (!fieldErrors[k]) fieldErrors[k] = i.message;
      });
      setErrors(fieldErrors);
      return;
    }
    const { name, email, company, message } = parsed.data;
    const subject = encodeURIComponent(`Nuova richiesta — ${name}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nEmail: ${email}\nAzienda: ${company || "—"}\n\nMessaggio:\n${message}`
    );
    window.location.href = `mailto:info@alloccadigital.com?subject=${subject}&body=${body}`;
    setSent(true);
    toast({ title: "Apertura email…", description: "Si aprirà il tuo client di posta con il messaggio già compilato." });
    setForm(initial);
  };

  return (
    <section id="contatti" className="py-24 md:py-32 scroll-mt-24 bg-ink text-paper">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-16 lg:gap-24 items-start">
          <div>
            <p className="text-[11px] font-mono-ed tracking-[0.2em] uppercase text-paper/50 mb-6">Contatti</p>
            <h2
              className="font-display font-normal text-paper mb-8"
              style={{ fontSize: "clamp(44px, 5.5vw, 80px)", lineHeight: 1, letterSpacing: "-0.035em" }}
            >
              Vuoi più <em className="not-italic font-display italic text-accent">clienti?</em>
            </h2>
            <p className="font-display font-light text-[19px] text-paper/70 max-w-[520px] leading-[1.5] mb-10">
              Raccontaci la tua azienda in pochi minuti. Se siamo allineati, ti rispondiamo entro 48 ore con un piano concreto di lead generation.
            </p>
            <div className="space-y-4 text-[15px]">
              <div>
                <p className="text-[11px] font-mono-ed tracking-[0.15em] uppercase text-paper/50 mb-1">Email</p>
                <a href="mailto:info@alloccadigital.com" className="text-paper hover:text-accent transition-colors">
                  info@alloccadigital.com
                </a>
              </div>
              <div>
                <p className="text-[11px] font-mono-ed tracking-[0.15em] uppercase text-paper/50 mb-1">Risposta</p>
                <p className="text-paper/70">Entro 48 ore lavorative</p>
              </div>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            noValidate
            className="bg-paper text-ink rounded-3xl p-6 sm:p-8 space-y-5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.4)]"
          >
            <Field label="Nome e cognome" error={errors.name}>
              <input
                type="text"
                value={form.name}
                onChange={update("name")}
                maxLength={100}
                className="input-field"
                placeholder="Mario Rossi"
                autoComplete="name"
              />
            </Field>
            <Field label="Email" error={errors.email}>
              <input
                type="email"
                value={form.email}
                onChange={update("email")}
                maxLength={255}
                className="input-field"
                placeholder="mario@azienda.com"
                autoComplete="email"
              />
            </Field>
            <Field label="Azienda" optional error={errors.company}>
              <input
                type="text"
                value={form.company}
                onChange={update("company")}
                maxLength={120}
                className="input-field"
                placeholder="Nome azienda"
                autoComplete="organization"
              />
            </Field>
            <Field label="Come possiamo aiutarti?" error={errors.message}>
              <textarea
                value={form.message}
                onChange={update("message")}
                maxLength={1500}
                rows={5}
                className="input-field resize-none"
                placeholder="Obiettivi, settore, budget orientativo…"
              />
            </Field>
            <button type="submit" className="group pill-btn-dark w-full sm:w-auto justify-center">
              {sent ? (
                <>
                  <Check className="w-4 h-4" /> Inviato
                </>
              ) : (
                <>
                  Invia richiesta
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
            <p className="text-xs text-ink-muted">
              Inviando accetti la nostra <a href="/privacy-policy" className="underline hover:text-agency">Privacy Policy</a>.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

const Field = ({
  label,
  optional,
  error,
  children,
}: {
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) => (
  <label className="block">
    <span className="text-[11px] font-mono-ed tracking-[0.15em] uppercase text-ink-muted mb-2 flex items-center gap-2">
      {label}
      {optional && <span className="normal-case tracking-normal text-ink-muted/70">(facoltativo)</span>}
    </span>
    {children}
    {error && <span className="text-xs text-red-600 mt-1.5 block">{error}</span>}
  </label>
);

export default FooterCTA;