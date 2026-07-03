import { Star } from "lucide-react";

type Props = {
  variant?: "light" | "dark";
  className?: string;
  compact?: boolean;
};

const GOOGLE_URL = "https://share.google/PjYaTzbE36m1zsWzZ";

const GoogleReviewsBadge = ({ variant = "light", className = "", compact = false }: Props) => {
  const isDark = variant === "dark";
  const base = isDark
    ? "border-paper/15 bg-paper/5 text-paper hover:bg-paper/10"
    : "border-ink/10 bg-paper-light text-ink hover:bg-paper";
  const muted = isDark ? "text-paper/60" : "text-ink-muted";
  return (
    <a
      href={GOOGLE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 rounded-full border ${base} transition-colors ${
        compact ? "px-3 py-1.5" : "px-4 py-2"
      } ${className}`}
      aria-label="Recensioni Google verificate 5 su 5"
    >
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} className={compact ? "w-3 h-3" : "w-3.5 h-3.5"} fill="#FBBC04" stroke="#FBBC04" />
        ))}
      </span>
      <span className={`text-[13px] font-semibold leading-none`}>
        5.0/5
      </span>
      <span className={`text-[12px] ${muted} leading-none`}>
        Recensioni Google verificate
      </span>
    </a>
  );
};

export default GoogleReviewsBadge;