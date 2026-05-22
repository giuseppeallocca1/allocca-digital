import { Link } from "react-router-dom";
import Wordmark from "./Wordmark";

const Footer = () => {
  return (
    <footer className="border-t border-ink/10 bg-paper">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 pt-20 pb-10">
        <div className="grid md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-16">
          <div>
            <Wordmark size="md" />
            <p className="text-sm text-ink-muted mt-5 max-w-xs leading-relaxed">
              Agenzia di marketing e lead generation per aziende che vogliono più clienti, ricavi misurabili e meno rumore.
            </p>
          </div>
          <div>
            <h4 className="text-[11px] font-mono-ed tracking-[0.15em] uppercase text-ink-muted mb-4">Servizi</h4>
            <ul className="space-y-2.5 text-[15px]">
              <li><Link to="/#lead-generation" className="hover:text-agency transition-colors">Lead Generation</Link></li>
              <li><Link to="/#performance-marketing" className="hover:text-agency transition-colors">Performance Marketing</Link></li>
              <li><Link to="/#funnel-crm" className="hover:text-agency transition-colors">Funnel & CRM</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-mono-ed tracking-[0.15em] uppercase text-ink-muted mb-4">Settori</h4>
            <ul className="space-y-2.5 text-[15px]">
              <li><a href="/#settori" className="hover:text-agency transition-colors">B2B & SaaS</a></li>
              <li><a href="/#settori" className="hover:text-agency transition-colors">Healthcare & Cliniche</a></li>
              <li><a href="/#settori" className="hover:text-agency transition-colors">Real Estate & Costruzioni</a></li>
              <li><a href="/#settori" className="hover:text-agency transition-colors">Professional Services</a></li>
              <li><a href="/#settori" className="hover:text-agency transition-colors">E-commerce & DTC</a></li>
              <li><a href="/#settori" className="hover:text-agency transition-colors">Education & Coaching</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-mono-ed tracking-[0.15em] uppercase text-ink-muted mb-4">Contatti</h4>
            <ul className="space-y-2.5 text-[15px]">
              <li><a href="mailto:info@alloccadigital.com" className="hover:text-agency transition-colors">info@alloccadigital.com</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-ink/10 pt-6 flex flex-col md:flex-row justify-between text-xs text-ink-muted gap-2">
          <p>© {new Date().getFullYear()} Allocca Digital. Tutti i diritti riservati.</p>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-agency transition-colors">Privacy Policy</Link>
            <Link to="/cookie-policy" className="hover:text-agency transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;