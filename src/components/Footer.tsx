import { Link } from "react-router-dom";
import Wordmark from "./Wordmark";
import GoogleReviewsBadge from "./GoogleReviewsBadge";

const Footer = () => {
  return (
    <footer className="border-t border-paper/10 bg-ink text-paper">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 pt-20 pb-10">
        <div className="grid md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-16">
          <div>
            <Wordmark size="md" inverted />
            <p className="text-sm text-paper/60 mt-5 max-w-xs leading-relaxed">
              Agenzia di marketing e lead generation per aziende che vogliono più clienti, ricavi misurabili e meno rumore.
            </p>
            <div className="mt-6">
              <GoogleReviewsBadge variant="dark" />
            </div>
          </div>
          <div>
            <h4 className="text-[11px] font-mono-ed tracking-[0.15em] uppercase text-paper/50 mb-4">Servizi</h4>
            <ul className="space-y-2.5 text-[15px] text-paper/80">
              <li><Link to="/servizi/lead-generation" className="hover:text-accent transition-colors">Lead Generation</Link></li>
              <li><Link to="/servizi/facebook-ads" className="hover:text-accent transition-colors">Facebook Ads</Link></li>
              <li><Link to="/servizi/google-ads" className="hover:text-accent transition-colors">Google Ads</Link></li>
              <li><Link to="/servizi/cro" className="hover:text-accent transition-colors">CRO</Link></li>
              <li><Link to="/servizi/landing-page" className="hover:text-accent transition-colors">Landing Page</Link></li>
              <li><Link to="/servizi/seo-geo" className="hover:text-accent transition-colors">SEO / GEO</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-mono-ed tracking-[0.15em] uppercase text-paper/50 mb-4">Settori</h4>
            <ul className="space-y-2.5 text-[15px] text-paper/80">
              <li><a href="/settori" className="hover:text-accent transition-colors">B2B & SaaS</a></li>
              <li><a href="/settori" className="hover:text-accent transition-colors">Healthcare & Cliniche</a></li>
              <li><a href="/settori" className="hover:text-accent transition-colors">Real Estate & Costruzioni</a></li>
              <li><a href="/settori" className="hover:text-accent transition-colors">Professional Services</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-mono-ed tracking-[0.15em] uppercase text-paper/50 mb-4">Contatti</h4>
            <ul className="space-y-2.5 text-[15px] text-paper/80">
              <li><a href="mailto:info@alloccadigital.com" className="hover:text-accent transition-colors">info@alloccadigital.com</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-paper/10 pt-6 flex flex-col md:flex-row justify-between text-xs text-paper/50 gap-2">
          <p>© {new Date().getFullYear()} Allocca Digital. Tutti i diritti riservati.</p>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link to="/cookie-policy" className="hover:text-accent transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;