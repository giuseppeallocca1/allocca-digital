import { Star } from "lucide-react";

const GOOGLE_URL = "https://share.google/PjYaTzbE36m1zsWzZ";

export type GoogleReview = {
  author: string;
  initials: string;
  date: string;
  text: string;
  rating?: number;
};

const DEFAULT_REVIEWS: GoogleReview[] = [
  {
    author: "Laura Bianchi",
    initials: "LB",
    date: "2 mesi fa",
    text: "Finalmente un'agenzia che parla di numeri e non di buzzword. In sei mesi siamo passati da campagne casuali a un sistema di acquisizione che funziona ogni giorno.",
  },
  {
    author: "Marco Rinaldi",
    initials: "MR",
    date: "3 mesi fa",
    text: "Hanno ricostruito il nostro funnel da zero: da 8 a 23 nuovi pazienti al mese con CPL dimezzato. Trasparenza totale su ogni euro investito.",
  },
  {
    author: "Giulia De Santis",
    initials: "GD",
    date: "5 mesi fa",
    text: "Quello che mi ha colpito di più è la metodicità. Ogni call vediamo dati, ipotesi e prossimi test. Lavorano come un vero partner di crescita.",
  },
  {
    author: "Andrea Conti",
    initials: "AC",
    date: "6 mesi fa",
    text: "Avevo bruciato 60K con due agenzie prima di loro. In quattro mesi abbiamo recuperato l'investimento e oggi il marketing genera la maggior parte del nostro pipeline.",
  },
];

type Props = {
  count?: 2 | 3 | 4;
  variant?: "light" | "dark";
  className?: string;
};

const GoogleReviewsList = ({ count = 3, variant = "light", className = "" }: Props) => {
  const dark = variant === "dark";
  const reviews = DEFAULT_REVIEWS.slice(0, count);
  const card = dark
    ? "border-paper/10 bg-paper/[0.04] text-paper"
    : "border-ink/10 bg-paper-light text-ink";
  const muted = dark ? "text-paper/60" : "text-ink-muted";
  const soft = dark ? "text-paper/85" : "text-ink-soft";

  return (
    <div className={className}>
      <div className={`grid gap-4 ${count >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {reviews.map((r) => (
          <a
            key={r.author}
            href={GOOGLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`group rounded-2xl border ${card} p-5 flex flex-col hover:opacity-95 transition-opacity`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center text-[12px] font-semibold ${
                  dark ? "bg-paper/15 text-paper" : "bg-ink text-paper"
                }`}
                aria-hidden="true"
              >
                {r.initials}
              </span>
              <div className="min-w-0">
                <div className="text-[13.5px] font-semibold leading-tight truncate">{r.author}</div>
                <div className={`text-[11.5px] ${muted}`}>{r.date} · Google</div>
              </div>
              <svg className="ml-auto" width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z" />
                <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
                <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.4-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.2-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
                <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.3-4.1 5.6l6.2 5.2c-.4.4 6.6-4.8 6.6-14.8 0-1.2-.1-2.3-.4-3.5z" />
              </svg>
            </div>
            <div className="mt-3 inline-flex items-center gap-0.5">
              {Array.from({ length: r.rating ?? 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5" fill="#FBBC04" stroke="#FBBC04" />
              ))}
            </div>
            <p className={`mt-3 text-[14px] leading-[1.55] ${soft}`}>"{r.text}"</p>
          </a>
        ))}
      </div>
    </div>
  );
};

export default GoogleReviewsList;