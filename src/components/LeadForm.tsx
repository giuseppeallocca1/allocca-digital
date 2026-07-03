import { useState } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import PhonePrefixSelect, { COUNTRIES } from "./PhonePrefixSelect";

const LEAD_WEBHOOK_URL =
  "https://services.leadconnectorhq.com/hooks/H0Hg5S4XEUpmrDn55ycu/webhook-trigger/00f49d87-8c1d-4a34-a7cc-645601a2c902";

export type LeadFormValues = {
  nome: string;
  email: string;
  telefono: string;
  messaggio?: string;
};

type Props = {
  buttonLabel: string;
  showMessageField?: boolean;
  messagePlaceholder?: string;
  extraData?: Record<string, unknown>;
  onSubmit: (values: LeadFormValues) => void;
  compact?: boolean;
};

const LeadForm = ({
  buttonLabel,
  showMessageField = false,
  messagePlaceholder = "Es. cosa vendi, qual è la tua difficoltà principale nell'acquisire clienti, cosa hai già provato...",
  extraData,
  onSubmit,
  compact = false,
}: Props) => {
  const [form, setForm] = useState<LeadFormValues>({ nome: "", email: "", telefono: "", messaggio: "" });
  const [countryCode, setCountryCode] = useState("IT");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.nome.trim().length < 2) e.nome = "Inserisci nome e cognome";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = "Email non valida";
    if (!/^[0-9+\s().-]{6,}$/.test(form.telefono.trim())) e.telefono = "Numero di telefono non valido";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handle = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate() || submitting) return;
    const prefix = COUNTRIES.find((c) => c.code === countryCode)?.dial ?? "+39";
    const values: LeadFormValues = {
      ...form,
      nome: form.nome.trim(),
      email: form.email.trim(),
      telefono: `${prefix} ${form.telefono.trim()}`.trim(),
      messaggio: form.messaggio?.trim(),
    };
    setSubmitting(true);
    try {
      await fetch(LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          ...(extraData ?? {}),
          page: typeof window !== "undefined" ? window.location.pathname : "",
          submitted_at: new Date().toISOString(),
        }),
      });
    } catch (err) {
      // Non blocchiamo l'utente: il lead viene comunque inoltrato a chi gestisce la conversione
      console.error("Lead webhook failed", err);
    } finally {
      setSubmitting(false);
    }
    onSubmit(values);
  };

  return (
    <form onSubmit={handle} className={compact ? "space-y-3" : "space-y-4"}>
      <Field id="lf-nome" label="Nome e cognome" autoComplete="name" value={form.nome} error={errors.nome} onChange={(v) => setForm({ ...form, nome: v })} />
      <Field id="lf-email" label="Email" type="email" autoComplete="email" value={form.email} error={errors.email} onChange={(v) => setForm({ ...form, email: v })} />
      <div>
        <label htmlFor="lf-tel" className="block text-[13px] font-medium text-ink-soft mb-1.5">Telefono</label>
        <div className={`flex items-stretch w-full bg-paper-light border rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-ink/10 transition-colors ${errors.telefono ? "border-destructive" : "border-ink/10 focus-within:border-ink/40"}`}>
          <PhonePrefixSelect value={countryCode} onChange={setCountryCode} />
          <input
            id="lf-tel"
            type="tel"
            autoComplete="tel"
            value={form.telefono}
            onChange={(e) => setForm({ ...form, telefono: e.target.value })}
            className="flex-1 bg-paper-light px-4 py-3 text-[14.5px] text-ink placeholder:text-ink-muted/60 focus:outline-none"
          />
        </div>
        {errors.telefono && <p className="mt-1 text-[12px] text-destructive">{errors.telefono}</p>}
      </div>
      {showMessageField && (
        <div>
          <label htmlFor="lf-msg" className="block text-[13px] font-medium text-ink-soft mb-1.5">
            Raccontaci in breve la tua situazione <span className="text-ink-muted">(facoltativo)</span>
          </label>
          <textarea
            id="lf-msg"
            rows={3}
            value={form.messaggio}
            onChange={(e) => setForm({ ...form, messaggio: e.target.value })}
            placeholder={messagePlaceholder}
            className="w-full bg-paper-light border border-ink/10 rounded-xl px-4 py-3 text-[14.5px] text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-ink/10 focus:border-ink/40 transition-colors resize-none"
          />
        </div>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-accent text-accent-foreground text-[15px] font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? "Invio in corso…" : buttonLabel} {!submitting && <ArrowRight className="w-4 h-4" />}
      </button>
      <p className="text-[12px] text-ink-muted leading-[1.5] flex items-start gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 mt-0.5 shrink-0" />
        <span>
          Cliccando sul bottone, accetti di essere ricontattato e accetti l'
          <a href="/privacy-policy" className="underline hover:text-ink">informativa privacy</a>.
        </span>
      </p>
    </form>
  );
};

const Field = ({
  id, label, type = "text", autoComplete, value, error, onChange,
}: { id: string; label: string; type?: string; autoComplete?: string; value: string; error?: string; onChange: (v: string) => void }) => (
  <div>
    <label htmlFor={id} className="block text-[13px] font-medium text-ink-soft mb-1.5">{label}</label>
    <input
      id={id}
      type={type}
      autoComplete={autoComplete}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full bg-paper-light border rounded-xl px-4 py-3 text-[14.5px] text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-ink/10 transition-colors ${
        error ? "border-destructive" : "border-ink/10 focus:border-ink/40"
      }`}
    />
    {error && <p className="mt-1 text-[12px] text-destructive">{error}</p>}
  </div>
);

export default LeadForm;