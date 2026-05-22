import { Helmet } from "react-helmet-async";
import LegalLayout from "@/components/LegalLayout";

const sections = [
  { id: "chi-siamo", label: "Chi siamo" },
  { id: "titolare", label: "Titolare del trattamento" },
  { id: "dati-raccolti", label: "Dati che raccogliamo" },
  { id: "finalita", label: "Perché trattiamo i dati" },
  { id: "condivisione", label: "Con chi condividiamo i dati" },
  { id: "trasferimenti", label: "Trasferimenti internazionali" },
  { id: "conservazione", label: "Conservazione" },
  { id: "diritti", label: "I tuoi diritti" },
  { id: "sicurezza", label: "Sicurezza" },
  { id: "modifiche", label: "Modifiche" },
];

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy — Allocca Digital</title>
        <meta name="description" content="Informativa sulla privacy di Allocca Digital: quali dati raccogliamo, perché, con chi li condividiamo e quali sono i tuoi diritti ai sensi del GDPR." />
        <link rel="canonical" href="https://alloccadigital.com/privacy-policy" />
        <meta name="robots" content="index,follow" />
        <meta property="og:title" content="Privacy Policy — Allocca Digital" />
        <meta property="og:description" content="Informativa privacy GDPR di Allocca Digital: dati raccolti, finalità, diritti dell'interessato." />
        <meta property="og:url" content="https://alloccadigital.com/privacy-policy" />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content="Privacy Policy — Allocca Digital" />
        <meta name="twitter:description" content="Informativa privacy GDPR di Allocca Digital." />
      </Helmet>
      <LegalLayout title="Privacy Policy" updated="20 maggio 2026" active="privacy" sections={sections}>
        <p>
          <strong>Titolare:</strong> Allocca Digital — Italia.
          <br />
          <strong>Contatto:</strong> <a href="mailto:info@alloccadigital.com" className="text-agency hover:underline">info@alloccadigital.com</a>
        </p>

        <h2 id="chi-siamo">1.1. Chi siamo e cosa copre questa policy</h2>
        <p>
          Allocca Digital è un'agenzia di marketing e lead generation. Questa informativa descrive quali dati personali raccogliamo
          quando utilizzi il nostro sito o richiedi i nostri servizi, come li trattiamo, con chi li condividiamo e i diritti che puoi
          esercitare ai sensi del Regolamento (UE) 2016/679 (GDPR) e del D.lgs. 196/2003 (Codice Privacy).
        </p>

        <h2 id="titolare">1.2. Titolare del trattamento</h2>
        <p>
          Il Titolare del trattamento dei dati personali raccolti tramite alloccadigital.com è <strong>Allocca Digital</strong>.
          Per qualunque richiesta scrivi a <a href="mailto:info@alloccadigital.com" className="text-agency hover:underline">info@alloccadigital.com</a>.
        </p>

        <h2 id="dati-raccolti">1.3. Quali dati personali raccogliamo</h2>
        <p><strong>(a) Dati che ci fornisci direttamente</strong> (modulo contatti, questionario, email):</p>
        <ul>
          <li>Nome e cognome</li>
          <li>Indirizzo email</li>
          <li>Numero di telefono (facoltativo)</li>
          <li>Nome dell'azienda, settore, sito web</li>
          <li>Informazioni sul progetto, obiettivi commerciali e budget indicativo</li>
          <li>Qualsiasi contenuto libero che scegli di condividere nei messaggi</li>
        </ul>
        <p><strong>(b) Dati raccolti automaticamente</strong> quando navighi sul sito:</p>
        <ul>
          <li>Indirizzo IP e dati di geolocalizzazione approssimativa</li>
          <li>Tipo di browser, sistema operativo, identificatori del dispositivo</li>
          <li>URL di provenienza, pagine visitate, tempo di permanenza, interazioni</li>
          <li>Identificatori dei cookie (vedi Cookie Policy)</li>
        </ul>
        <p><strong>(c) Dati ricevuti da terze parti</strong>: piattaforme pubblicitarie (es. Meta, Google), strumenti di analytics e fornitori di servizi che integriamo nelle campagne.</p>

        <h2 id="finalita">1.4. Perché trattiamo i dati e su quale base giuridica</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-ink/10">
            <thead className="bg-ink/5">
              <tr>
                <th className="text-left p-3 font-semibold">Finalità</th>
                <th className="text-left p-3 font-semibold">Base giuridica (GDPR)</th>
              </tr>
            </thead>
            <tbody className="[&_td]:p-3 [&_td]:border-t [&_td]:border-ink/10 [&_td]:align-top">
              <tr><td>Rispondere alle tue richieste di contatto</td><td>Misure precontrattuali (art. 6(1)(b))</td></tr>
              <tr><td>Erogare i servizi di consulenza e marketing</td><td>Esecuzione di un contratto (art. 6(1)(b))</td></tr>
              <tr><td>Inviare comunicazioni commerciali (solo con consenso)</td><td>Consenso (art. 6(1)(a))</td></tr>
              <tr><td>Migliorare il sito, i servizi e le campagne</td><td>Legittimo interesse (art. 6(1)(f))</td></tr>
              <tr><td>Adempiere a obblighi di legge (fiscali, contabili)</td><td>Obbligo legale (art. 6(1)(c))</td></tr>
              <tr><td>Analizzare l'uso del sito tramite cookie</td><td>Consenso (art. 6(1)(a)) per i cookie non strettamente necessari</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="condivisione">1.5. Con chi condividiamo i tuoi dati</h2>
        <ul>
          <li><strong>Fornitori di servizi</strong> (Responsabili del trattamento): hosting, email, CRM, piattaforme di marketing automation, strumenti di analytics.</li>
          <li><strong>Piattaforme pubblicitarie</strong>: Meta, Google, LinkedIn e simili, per le campagne attivate.</li>
          <li><strong>Consulenti professionali</strong>: commercialisti, avvocati e revisori, sotto vincolo di riservatezza.</li>
          <li><strong>Autorità competenti</strong>: quando richiesto dalla legge.</li>
        </ul>
        <p>Non vendiamo i tuoi dati personali.</p>

        <h2 id="trasferimenti">1.6. Trasferimenti internazionali</h2>
        <p>
          Alcuni fornitori (es. piattaforme pubblicitarie e di analytics) possono trattare dati al di fuori dello Spazio Economico Europeo.
          In tali casi ci affidiamo a strumenti di trasferimento riconosciuti dal GDPR, come le <em>Standard Contractual Clauses</em> della Commissione Europea
          e, dove applicabile, l'<em>EU-U.S. Data Privacy Framework</em>.
        </p>

        <h2 id="conservazione">1.7. Per quanto tempo conserviamo i dati</h2>
        <ul>
          <li><strong>Dati dei moduli di contatto</strong>: fino a 24 mesi dall'ultima interazione.</li>
          <li><strong>Dati per comunicazioni marketing</strong>: fino a revoca del consenso.</li>
          <li><strong>Dati dei cookie</strong>: vedi Cookie Policy.</li>
          <li><strong>Dati contabili e fiscali</strong>: per il tempo richiesto dalla legge (fino a 10 anni).</li>
          <li><strong>Dati dei clienti attivi</strong>: per la durata del contratto e nei termini di prescrizione successivi.</li>
        </ul>

        <h2 id="diritti">1.8. I tuoi diritti</h2>
        <p>Ai sensi degli artt. 15-22 GDPR puoi esercitare in qualunque momento i seguenti diritti:</p>
        <ul>
          <li>Diritto di accesso ai tuoi dati</li>
          <li>Diritto di rettifica dei dati inesatti</li>
          <li>Diritto alla cancellazione ("diritto all'oblio")</li>
          <li>Diritto di limitazione del trattamento</li>
          <li>Diritto alla portabilità dei dati</li>
          <li>Diritto di opposizione al trattamento</li>
          <li>Diritto di revocare il consenso in qualsiasi momento</li>
          <li>Diritto di proporre reclamo al Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer" className="text-agency hover:underline">garanteprivacy.it</a>)</li>
        </ul>
        <p>
          Per esercitare i tuoi diritti scrivi a <a href="mailto:info@alloccadigital.com" className="text-agency hover:underline">info@alloccadigital.com</a>.
          Risponderemo entro 30 giorni (proroga di 60 giorni in casi complessi).
        </p>

        <h2 id="sicurezza">1.9. Sicurezza</h2>
        <p>
          Adottiamo misure tecniche e organizzative adeguate per proteggere i tuoi dati, tra cui crittografia in transito (HTTPS/TLS),
          controlli di accesso, logging e selezione di fornitori conformi al GDPR.
        </p>

        <h2 id="modifiche">1.10. Modifiche a questa Privacy Policy</h2>
        <p>
          Possiamo aggiornare periodicamente questa Privacy Policy. La data di "Ultimo aggiornamento" in alto riflette la versione corrente.
          In caso di modifiche sostanziali ti informeremo tramite il sito o via email.
        </p>
      </LegalLayout>
    </>
  );
};

export default PrivacyPolicy;