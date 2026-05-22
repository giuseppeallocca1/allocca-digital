import { Helmet } from "react-helmet-async";
import LegalLayout from "@/components/LegalLayout";

const sections = [
  { id: "cosa-sono", label: "Cosa sono i cookie" },
  { id: "categorie", label: "Categorie" },
  { id: "specifici", label: "Cookie specifici" },
  { id: "gestione", label: "Gestione dei cookie" },
  { id: "terze-parti", label: "Cookie di terze parti" },
];

const CookiePolicy = () => {
  return (
    <>
      <Helmet>
        <title>Cookie Policy — Allocca Digital</title>
        <meta name="description" content="Cookie Policy di Allocca Digital: tipologie di cookie utilizzati, finalità, durata e come gestire le tue preferenze." />
        <link rel="canonical" href="https://alloccadigital.com/cookie-policy" />
        <meta name="robots" content="index,follow" />
        <meta property="og:title" content="Cookie Policy — Allocca Digital" />
        <meta property="og:description" content="Cookie utilizzati da Allocca Digital: categorie, finalità, durata e gestione delle preferenze." />
        <meta property="og:url" content="https://alloccadigital.com/cookie-policy" />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content="Cookie Policy — Allocca Digital" />
        <meta name="twitter:description" content="Cookie di Allocca Digital: categorie, finalità e gestione preferenze." />
      </Helmet>
      <LegalLayout title="Cookie Policy" updated="20 maggio 2026" active="cookie" sections={sections}>
        <p>
          <strong>Titolare:</strong> Allocca Digital — Italia.
          <br />
          <strong>Contatto:</strong> <a href="mailto:info@alloccadigital.com" className="text-agency hover:underline">info@alloccadigital.com</a>
        </p>

        <h2 id="cosa-sono">2.1. Cosa sono i cookie</h2>
        <p>
          I cookie sono piccoli file di testo memorizzati sul tuo dispositivo quando visiti un sito web. Permettono al sito di
          riconoscere il tuo dispositivo, ricordare le tue preferenze e raccogliere informazioni su come utilizzi il sito.
          Utilizziamo anche tecnologie simili come pixel, local storage e SDK.
        </p>

        <h2 id="categorie">2.2. Categorie di cookie che utilizziamo</h2>
        <p><strong>(a) Cookie strettamente necessari</strong> (sempre attivi)</p>
        <p>Necessari per il funzionamento del sito: sicurezza, invio dei moduli, bilanciamento del carico. Non richiedono consenso.</p>
        <p><strong>(b) Cookie di analytics</strong> (consenso richiesto)</p>
        <p>Ci aiutano a capire come gli utenti interagiscono con il sito. Fornitori possibili: Google Analytics, Plausible o simili.</p>
        <p><strong>(c) Cookie di marketing e advertising</strong> (consenso richiesto)</p>
        <p>Utilizzati per misurare l'efficacia delle campagne pubblicitarie e per mostrarti annunci pertinenti su altre piattaforme (Meta, Google, LinkedIn).</p>
        <p><strong>(d) Cookie funzionali</strong> (consenso richiesto)</p>
        <p>Abilitano funzionalità avanzate come chat widget, video embed o memorizzazione delle preferenze.</p>

        <h2 id="specifici">2.3. Cookie specifici in uso</h2>
        <p>
          L'elenco aggiornato dei cookie effettivamente attivi è mostrato nel banner cookie all'apertura del sito e nel pannello "Preferenze cookie".
        </p>

        <h2 id="gestione">2.4. Come gestire i cookie</h2>
        <p>
          Alla prima visita vedrai un banner che ti permette di accettare tutti i cookie, rifiutare quelli non strettamente necessari
          o personalizzare le tue preferenze. Puoi modificare le scelte in qualunque momento dal pannello dedicato.
        </p>
        <p>Puoi anche gestire i cookie dalle impostazioni del tuo browser:</p>
        <ul>
          <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-agency hover:underline">Google Chrome</a></li>
          <li><a href="https://support.apple.com/it-it/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-agency hover:underline">Safari</a></li>
          <li><a href="https://support.mozilla.org/it/kb/Gestione%20dei%20cookie" target="_blank" rel="noopener noreferrer" className="text-agency hover:underline">Firefox</a></li>
          <li><a href="https://support.microsoft.com/it-it/microsoft-edge" target="_blank" rel="noopener noreferrer" className="text-agency hover:underline">Edge</a></li>
        </ul>

        <h2 id="terze-parti">2.5. Cookie di terze parti e trasferimenti internazionali</h2>
        <p>
          Alcuni cookie sono impostati da terze parti (es. Google, Meta, LinkedIn) che possono trattare i tuoi dati al di fuori dell'UE.
          In questi casi ci affidiamo alle stesse garanzie di trasferimento descritte nella nostra <a href="/privacy-policy" className="text-agency hover:underline">Privacy Policy</a>.
        </p>
      </LegalLayout>
    </>
  );
};

export default CookiePolicy;