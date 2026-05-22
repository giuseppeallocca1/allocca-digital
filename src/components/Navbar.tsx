import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Wordmark from "./Wordmark";

const navLinks = [
  { label: "Servizi", href: "/#servizi" },
  { label: "Metodo", href: "/#metodo" },
  { label: "Risultati", href: "/#risultati" },
  { label: "Settori", href: "/#settori" },
  { label: "Contatti", href: "/#contatti" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, hash]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-paper/85 backdrop-blur-md border-b border-ink/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
        <Link to="/" aria-label="Allocca Digital — homepage">
          <Wordmark size="sm" />
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className="text-sm font-medium tracking-tight text-ink-soft hover:text-agency transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/#contatti"
            className="text-sm font-medium px-5 py-2.5 rounded-full bg-ink text-paper border border-ink hover:bg-transparent hover:text-ink transition-colors"
          >
            Lavora con noi
          </Link>
        </nav>
        <button
          type="button"
          className="md:hidden p-2 -mr-2 text-ink"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Apri menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {/* Mobile sheet */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ${
          mobileOpen ? "max-h-[600px] border-t border-ink/10" : "max-h-0"
        }`}
      >
        <div className="px-6 py-6 space-y-1 bg-paper/95 backdrop-blur-md">
          {navLinks.map((l) => (
            <Link key={l.href} to={l.href} className="block px-2 py-2.5 text-[15px] text-ink hover:text-agency">
              {l.label}
            </Link>
          ))}
          <Link
            to="/#contatti"
            className="mt-5 inline-flex items-center justify-center w-full px-5 py-3 rounded-full bg-ink text-paper text-sm font-medium"
          >
            Lavora con noi
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
