import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, Check } from "lucide-react";

export type Country = { name: string; code: string; dial: string; flag: string };

// Curated list (most common). Flags via emoji.
export const COUNTRIES: Country[] = [
  { name: "Italia", code: "IT", dial: "+39", flag: "🇮🇹" },
  { name: "United States", code: "US", dial: "+1", flag: "🇺🇸" },
  { name: "United Kingdom", code: "GB", dial: "+44", flag: "🇬🇧" },
  { name: "Canada", code: "CA", dial: "+1", flag: "🇨🇦" },
  { name: "Australia", code: "AU", dial: "+61", flag: "🇦🇺" },
  { name: "Svizzera", code: "CH", dial: "+41", flag: "🇨🇭" },
  { name: "Francia", code: "FR", dial: "+33", flag: "🇫🇷" },
  { name: "Germania", code: "DE", dial: "+49", flag: "🇩🇪" },
  { name: "Spagna", code: "ES", dial: "+34", flag: "🇪🇸" },
  { name: "Portogallo", code: "PT", dial: "+351", flag: "🇵🇹" },
  { name: "Paesi Bassi", code: "NL", dial: "+31", flag: "🇳🇱" },
  { name: "Belgio", code: "BE", dial: "+32", flag: "🇧🇪" },
  { name: "Austria", code: "AT", dial: "+43", flag: "🇦🇹" },
  { name: "Irlanda", code: "IE", dial: "+353", flag: "🇮🇪" },
  { name: "Danimarca", code: "DK", dial: "+45", flag: "🇩🇰" },
  { name: "Svezia", code: "SE", dial: "+46", flag: "🇸🇪" },
  { name: "Norvegia", code: "NO", dial: "+47", flag: "🇳🇴" },
  { name: "Finlandia", code: "FI", dial: "+358", flag: "🇫🇮" },
  { name: "Polonia", code: "PL", dial: "+48", flag: "🇵🇱" },
  { name: "Repubblica Ceca", code: "CZ", dial: "+420", flag: "🇨🇿" },
  { name: "Grecia", code: "GR", dial: "+30", flag: "🇬🇷" },
  { name: "Romania", code: "RO", dial: "+40", flag: "🇷🇴" },
  { name: "Ungheria", code: "HU", dial: "+36", flag: "🇭🇺" },
  { name: "Croazia", code: "HR", dial: "+385", flag: "🇭🇷" },
  { name: "Slovenia", code: "SI", dial: "+386", flag: "🇸🇮" },
  { name: "Slovacchia", code: "SK", dial: "+421", flag: "🇸🇰" },
  { name: "Bulgaria", code: "BG", dial: "+359", flag: "🇧🇬" },
  { name: "Malta", code: "MT", dial: "+356", flag: "🇲🇹" },
  { name: "Lussemburgo", code: "LU", dial: "+352", flag: "🇱🇺" },
  { name: "San Marino", code: "SM", dial: "+378", flag: "🇸🇲" },
  { name: "Città del Vaticano", code: "VA", dial: "+379", flag: "🇻🇦" },
  { name: "Albania", code: "AL", dial: "+355", flag: "🇦🇱" },
  { name: "Serbia", code: "RS", dial: "+381", flag: "🇷🇸" },
  { name: "Turchia", code: "TR", dial: "+90", flag: "🇹🇷" },
  { name: "Russia", code: "RU", dial: "+7", flag: "🇷🇺" },
  { name: "Ucraina", code: "UA", dial: "+380", flag: "🇺🇦" },
  { name: "Brasile", code: "BR", dial: "+55", flag: "🇧🇷" },
  { name: "Messico", code: "MX", dial: "+52", flag: "🇲🇽" },
  { name: "Argentina", code: "AR", dial: "+54", flag: "🇦🇷" },
  { name: "Cile", code: "CL", dial: "+56", flag: "🇨🇱" },
  { name: "Colombia", code: "CO", dial: "+57", flag: "🇨🇴" },
  { name: "Perù", code: "PE", dial: "+51", flag: "🇵🇪" },
  { name: "Uruguay", code: "UY", dial: "+598", flag: "🇺🇾" },
  { name: "Venezuela", code: "VE", dial: "+58", flag: "🇻🇪" },
  { name: "Emirati Arabi Uniti", code: "AE", dial: "+971", flag: "🇦🇪" },
  { name: "Arabia Saudita", code: "SA", dial: "+966", flag: "🇸🇦" },
  { name: "Israele", code: "IL", dial: "+972", flag: "🇮🇱" },
  { name: "Egitto", code: "EG", dial: "+20", flag: "🇪🇬" },
  { name: "Marocco", code: "MA", dial: "+212", flag: "🇲🇦" },
  { name: "Tunisia", code: "TN", dial: "+216", flag: "🇹🇳" },
  { name: "Sudafrica", code: "ZA", dial: "+27", flag: "🇿🇦" },
  { name: "India", code: "IN", dial: "+91", flag: "🇮🇳" },
  { name: "Cina", code: "CN", dial: "+86", flag: "🇨🇳" },
  { name: "Giappone", code: "JP", dial: "+81", flag: "🇯🇵" },
  { name: "Corea del Sud", code: "KR", dial: "+82", flag: "🇰🇷" },
  { name: "Singapore", code: "SG", dial: "+65", flag: "🇸🇬" },
  { name: "Hong Kong", code: "HK", dial: "+852", flag: "🇭🇰" },
  { name: "Thailandia", code: "TH", dial: "+66", flag: "🇹🇭" },
  { name: "Indonesia", code: "ID", dial: "+62", flag: "🇮🇩" },
  { name: "Filippine", code: "PH", dial: "+63", flag: "🇵🇭" },
  { name: "Vietnam", code: "VN", dial: "+84", flag: "🇻🇳" },
  { name: "Malesia", code: "MY", dial: "+60", flag: "🇲🇾" },
  { name: "Nuova Zelanda", code: "NZ", dial: "+64", flag: "🇳🇿" },
];

const SUGGESTED_CODES = ["IT", "US", "GB", "CA", "AU"];

type Props = {
  value: string; // country code
  onChange: (code: string) => void;
};

const PhonePrefixSelect = ({ value, onChange }: Props) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selected = COUNTRIES.find((c) => c.code === value) ?? COUNTRIES[0];

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dial.includes(q) ||
        c.code.toLowerCase().includes(q),
    );
  }, [query]);

  const suggested = COUNTRIES.filter((c) => SUGGESTED_CODES.includes(c.code)).sort(
    (a, b) => SUGGESTED_CODES.indexOf(a.code) - SUGGESTED_CODES.indexOf(b.code),
  );
  const others = COUNTRIES.filter((c) => !SUGGESTED_CODES.includes(c.code));

  const pick = (code: string) => {
    onChange(code);
    setOpen(false);
    setQuery("");
  };

  const Row = ({ c }: { c: Country }) => (
    <button
      type="button"
      onClick={() => pick(c.code)}
      className={`w-full flex items-center justify-between gap-3 px-3 py-2 text-left hover:bg-ink/5 transition-colors ${
        c.code === selected.code ? "bg-ink/[0.04]" : ""
      }`}
    >
      <span className="flex items-center gap-2.5 min-w-0">
        <span className="text-[18px] leading-none shrink-0">{c.flag}</span>
        <span className="text-[14.5px] text-ink truncate">{c.name}</span>
      </span>
      <span className="flex items-center gap-2 shrink-0">
        <span className="text-[13px] text-ink-muted">{c.dial}</span>
        {c.code === selected.code && <Check className="w-4 h-4 text-accent" />}
      </span>
    </button>
  );

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="h-full flex items-center gap-1.5 pl-3 pr-2 border-r border-ink/10 bg-paper-light hover:bg-ink/[0.03] transition-colors"
      >
        <span aria-hidden="true" className="text-[16px] leading-none">{selected.flag}</span>
        <ChevronDown className="w-3.5 h-3.5 text-ink-muted" />
        <span className="text-[14px] text-ink ml-0.5">{selected.dial}</span>
      </button>

      {open && (
        <div className="absolute z-50 left-0 top-[calc(100%+6px)] w-[300px] max-w-[90vw] bg-paper-light border border-ink/10 rounded-xl shadow-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-3 py-2.5 border-b border-ink/10">
            <Search className="w-4 h-4 text-ink-muted" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cerca paese..."
              className="flex-1 bg-transparent text-[14px] text-ink placeholder:text-ink-muted/70 focus:outline-none"
            />
          </div>
          <div className="max-h-[280px] overflow-y-auto py-1">
            {filtered ? (
              filtered.length === 0 ? (
                <p className="px-3 py-4 text-[13px] text-ink-muted text-center">Nessun risultato</p>
              ) : (
                filtered.map((c) => <Row key={c.code} c={c} />)
              )
            ) : (
              <>
                <div className="px-3 pt-1.5 pb-1 text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                  Suggeriti
                </div>
                {suggested.map((c) => <Row key={c.code} c={c} />)}
                <div className="my-1 border-t border-ink/10" />
                {others.map((c) => <Row key={c.code} c={c} />)}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PhonePrefixSelect;