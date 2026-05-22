import { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Section { id: string; label: string }

interface Props {
  title: string;
  updated: string;
  active: "privacy" | "cookie";
  sections: Section[];
  children: ReactNode;
}

const tabs = [
  { id: "privacy", label: "Privacy Policy", to: "/privacy-policy" },
  { id: "cookie", label: "Cookie Policy", to: "/cookie-policy" },
];

const LegalLayout = ({ title, updated, active, sections, children }: Props) => {
  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <Navbar />
      <main className="flex-1 pt-28 sm:pt-32 pb-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <header className="mb-10">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-normal leading-[1.05] tracking-tight mb-3">
              {title}
            </h1>
            <p className="text-sm text-ink-muted">Ultimo aggiornamento: {updated}</p>
          </header>

          <nav className="flex flex-wrap gap-2 mb-12 border-b border-ink/10 pb-4">
            {tabs.map((t) => (
              <NavLink
                key={t.id}
                to={t.to}
                className={({ isActive }) =>
                  `px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive || t.id === active
                      ? "bg-ink text-paper"
                      : "text-ink-muted hover:text-ink"
                  }`
                }
              >
                {t.label}
              </NavLink>
            ))}
          </nav>

          <div className="grid md:grid-cols-[220px_1fr] gap-12 md:gap-16">
            <aside className="hidden md:block">
              <div className="sticky top-32">
                <p className="text-[11px] uppercase tracking-[0.18em] text-ink-muted font-medium mb-4">Indice</p>
                <ul className="space-y-3 text-sm">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="text-ink-muted hover:text-agency transition-colors">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
            <article className="legal-prose max-w-3xl text-[15px] leading-relaxed text-ink/90">
              {children}
              <div className="mt-16 p-6 bg-ink/5 rounded-2xl">
                <p className="font-semibold mb-2">Contatto</p>
                <p className="text-sm text-ink-muted mb-1">Per domande su questi documenti o per esercitare i tuoi diritti, contattaci:</p>
                <a href="mailto:info@alloccadigital.com" className="text-ink font-medium hover:text-agency transition-colors">info@alloccadigital.com</a>
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LegalLayout;