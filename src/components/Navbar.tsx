import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Wordmark from "./Wordmark";
import { openConsult } from "./ConsultDialog";

const serviceLinks = [
  { label: "Lead Generation", href: "/servizi/lead-generation", desc: "Sistema per acquisire clienti qualificati" },
  { label: "Facebook Ads", href: "/servizi/facebook-ads", desc: "Meta Ads in ottica direct response" },
  { label: "Google Ads", href: "/servizi/google-ads", desc: "Search, Shopping, Performance Max" },
  { label: "CRO", href: "/servizi/cro", desc: "Più clienti dallo stesso traffico" },
  { label: "Landing Page", href: "/servizi/landing-page", desc: "Pagine costruite per convertire" },
  { label: "SEO / GEO", href: "/servizi/seo-geo", desc: "Google + AI generative (ChatGPT, Perplexity)" },
];

const navLinks = [
  { label: "Settori", href: "/settori" },
  { label: "Prezzi", href: "/prezzi" },
  { label: "Blog", href: "/risorse" },
  { label: "Recensioni", href: "/recensioni" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname, hash]);

  const openServices = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeServicesSoon = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 150);
  };

  return (
    <>
    <button
      type="button"
      onClick={openConsult}
      className="fixed top-0 inset-x-0 z-[60] bg-ink text-paper text-center text-[13px] py-2 px-4 hover:bg-ink-soft transition-colors"
    >
      Richiedi gratis la tua consulenza marketing →
    </button>
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen || servicesOpen
          ? "bg-paper/85 backdrop-blur-md border-b border-ink/10"
          : "bg-transparent border-b border-transparent"
      }`}
      style={{ top: 36 }}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-5 flex items-center justify-between gap-6">
        <div className="flex items-center gap-10">
          <Link to="/" aria-label="Allocca Digital — homepage">
            <Wordmark size="sm" />
          </Link>
          <nav className="hidden md:flex items-center gap-7">
          <div
            className="relative"
            onMouseEnter={openServices}
            onMouseLeave={closeServicesSoon}
          >
            <button
              type="button"
              className="inline-flex items-center gap-1 text-sm font-medium tracking-tight text-ink-soft hover:text-agency transition-colors"
              aria-haspopup="true"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((v) => !v)}
            >
              Servizi
              <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            {servicesOpen && (
              <div className="absolute top-full left-0 pt-3 w-[360px]">
                <div className="rounded-2xl bg-paper border border-ink/10 shadow-xl p-2">
                  {serviceLinks.map((sl) => (
                    <Link
                      key={sl.href}
                      to={sl.href}
                      className="block px-4 py-3 rounded-xl hover:bg-ink/5 transition-colors"
                      onClick={() => setServicesOpen(false)}
                    >
                      <div className="text-[14.5px] font-medium text-ink">{sl.label}</div>
                      <div className="text-[12.5px] text-ink-muted mt-0.5">{sl.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className="text-sm font-medium tracking-tight text-ink-soft hover:text-agency transition-colors"
            >
              {l.label}
            </Link>
          ))}
          </nav>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://app.alloccadigital.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium px-4 py-2.5 rounded-full border border-ink/15 text-ink hover:bg-ink/5 transition-colors"
          >
            Area Clienti
          </a>
          <button
            type="button"
            onClick={openConsult}
            className="text-sm font-medium px-5 py-2.5 rounded-full bg-ink text-paper border border-ink hover:bg-transparent hover:text-ink transition-colors"
          >
            Richiedi consulenza gratuita
          </button>
        </div>
        <button
          type="button"
          className="md:hidden p-2 -mr-2 text-ink"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Apri menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ${
          mobileOpen ? "max-h-[900px] border-t border-ink/10" : "max-h-0"
        }`}
      >
        <div className="px-6 py-6 space-y-1 bg-paper/95 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setMobileServicesOpen((v) => !v)}
            className="w-full flex items-center justify-between px-2 py-2.5 text-[15px] text-ink"
            aria-expanded={mobileServicesOpen}
          >
            <span>Servizi</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
          </button>
          <div className={`overflow-hidden transition-[max-height] duration-300 ${mobileServicesOpen ? "max-h-[400px]" : "max-h-0"}`}>
            <div className="pl-2 pb-2 space-y-1">
              {serviceLinks.map((sl) => (
                <Link key={sl.href} to={sl.href} className="block px-2 py-2 text-[14px] text-ink-soft hover:text-agency">
                  {sl.label}
                </Link>
              ))}
            </div>
          </div>
          {navLinks.map((l) => (
            <Link key={l.href} to={l.href} className="block px-2 py-2.5 text-[15px] text-ink hover:text-agency">
              {l.label}
            </Link>
          ))}
          <a
            href="https://app.alloccadigital.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center w-full px-5 py-3 rounded-full border border-ink/15 text-ink text-sm font-medium"
          >
            Area Clienti
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openConsult();
            }}
            className="mt-2 inline-flex items-center justify-center w-full px-5 py-3 rounded-full bg-ink text-paper text-sm font-medium"
          >
            Richiedi consulenza gratuita
          </button>
        </div>
      </div>
    </header>
    </>
  );
};

export default Navbar;