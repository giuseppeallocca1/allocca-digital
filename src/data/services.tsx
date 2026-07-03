import { ReactNode } from "react";

export type Stat = { value: string; label: string };
export type Step = { n: string; title: string; body: string };
export type Feature = { title: string; body: string };
export type ResultCard = { client: string; quote: string; result: string };
export type FAQ = { q: string; a: string };

export type Service = {
  slug: string;
  eyebrow: string;
  navLabel: string;
  shortLabel: string;
  shortDescription: string;
  plainTitle: string;
  metaDescription: string;
  h1: ReactNode;
  subtitle: string;
  stats: Stat[];
  problem: { label: string; h2: ReactNode; body: string[] };
  solution: { label: string; h2: ReactNode; body: string[] };
  steps: { label: string; h2: ReactNode; items: Step[] };
  includes?: { label: string; h2: ReactNode; items: Feature[] };
  fit?: { label: string; h2: ReactNode; items: string[]; warning: string };
  comparison?: {
    label: string;
    h2: ReactNode;
    leftTitle: string;
    left: string[];
    rightTitle: string;
    right: string[];
    closing: string;
  };
  results: { label: string; h2: ReactNode; cards: ResultCard[] };
  ctaBand: { h2: ReactNode; body: string; cta: string; note: string };
  faqs: { h2: ReactNode; items: FAQ[] };
};

const accent = (s: string) => <em className="editorial-italic text-accent">{s}</em>;

export const services: Service[] = [
  {
    slug: "lead-generation",
    eyebrow: "Lead Generation",
    navLabel: "Lead Generation",
    shortLabel: "Lead Generation",
    shortDescription: "Contatti qualificati, ogni giorno. Un sistema per acquisire clienti pronti a parlare con te.",
    plainTitle: "Lead Generation — Contatti qualificati ogni giorno",
    metaDescription:
      "Costruiamo sistemi di lead generation che portano contatti qualificati ogni giorno. CPL €18–45, ROAS 3–6× entro 90 giorni. Prenota una call gratuita.",
    h1: (
      <>
        Contatti qualificati,<br />
        ogni {accent("giorno.")}
      </>
    ),
    subtitle:
      "La maggior parte delle aziende ha un problema di vendita. In realtà ha un problema di contatti. Costruiamo il sistema che porta ogni giorno persone già interessate al tuo servizio — pronte a parlare con te.",
    stats: [
      { value: "€18–45", label: "Costo medio per lead qualificato" },
      { value: "3–6×", label: "ROAS medio entro i primi 90 giorni" },
      { value: "<48h", label: "Tempo per i primi contatti" },
    ],
    problem: {
      label: "Il problema",
      h2: (
        <>
          Stai spendendo in marketing,<br />
          ma i clienti non {accent("arrivano.")}
        </>
      ),
      body: [
        "Hai provato le ads. Forse hai anche un'agenzia. I contatti arrivano, ma non comprano — oppure non arrivano affatto. Il problema non è il budget. È il sistema.",
        "Senza un funnel progettato per convertire, stai pagando per traffico che va e viene senza lasciare niente.",
      ],
    },
    solution: {
      label: "Come lavoriamo",
      h2: (
        <>
          Un sistema che {accent("funziona,")}<br />
          non un servizio che speriamo.
        </>
      ),
      body: [
        "Non vendiamo campagne. Costruiamo un sistema di acquisizione clienti: dall'annuncio alla chiamata, tutto tracciato, tutto ottimizzato. Sappiamo esattamente quant'è il costo per lead, il tasso di chiusura, il ritorno sull'investimento.",
        "Ogni settimana. Ogni euro.",
      ],
    },
    steps: {
      label: "Come funziona",
      h2: (
        <>
          Tre passi.<br />
          {accent("Un sistema.")}
        </>
      ),
      items: [
        {
          n: "01",
          title: "Definiamo il cliente ideale",
          body: "Analizziamo chi compra davvero da te — settore, dimensione aziendale, problema specifico. Costruiamo il profilo preciso da intercettare, non una audience generica.",
        },
        {
          n: "02",
          title: "Costruiamo il sistema di acquisizione",
          body: "Landing page ottimizzata per convertire. Annunci testati su copy e creatività. Funnel di qualifica che filtra i perditempo prima che arrivino al tuo team commerciale.",
        },
        {
          n: "03",
          title: "Ottimizziamo e scaliamo",
          body: "Monitoriamo ogni metrica rilevante: CPL, tasso di qualifica, show-up rate, tasso di chiusura. Tagliamo ciò che non funziona. Scaliamo ciò che porta clienti.",
        },
      ],
    },
    fit: {
      label: "Fa per te se…",
      h2: (
        <>
          Non per tutti.<br />
          {accent("Solo per chi vuole crescere.")}
        </>
      ),
      items: [
        "Hai un'offerta che funziona, ma non abbastanza clienti per testarla ad alto volume",
        "Hai già provato le ads ma non hai mai avuto un sistema strutturato intorno",
        "Vuoi prevedere quanti clienti arriveranno il mese prossimo, non sperare",
        "Il tuo ciclo di vendita passa per una chiamata o una consulenza",
        "Sei disposto a investire almeno €800/mese in advertising",
      ],
      warning:
        "Se cerchi followers, engagement o “più visibilità” — non siamo l'agenzia giusta. Lavoriamo solo su metriche di business reale.",
    },
    results: {
      label: "Risultati",
      h2: (
        <>
          Numeri reali,<br />
          {accent("clienti reali.")}
        </>
      ),
      cards: [
        {
          client: "Studio dentistico, Napoli",
          quote:
            "In 6 settimane abbiamo riempito l'agenda per 3 mesi. Prima non sapevo nemmeno quanto mi costasse acquisire un paziente.",
          result: "87 lead qualificati · 42 prenotazioni · CPL €22",
        },
        {
          client: "Studio legale, Milano",
          quote:
            "Avevo paura di ‘fare pubblicità’. Poi ho visto i numeri e ho capito che era solo matematica.",
          result: "34 consulenze prenotate nel primo mese · CPL €38",
        },
        {
          client: "Agenzia immobiliare, Roma",
          quote:
            "Finalmente un sistema che porta persone che hanno già deciso di vendere casa, non curiosi.",
          result: "61 lead mandati · 18 mandati firmati · ROI 4.2×",
        },
      ],
    },
    ctaBand: {
      h2: (
        <>
          Vuoi più {accent("clienti")}<br />
          anche tu?
        </>
      ),
      body:
        "Prenota una call gratuita di 30 minuti. Analizziamo il tuo mercato, il tuo funnel attuale e ti diciamo esattamente cosa manca — senza impegno.",
      cta: "Prenota la call gratuita",
      note: "Nessun impegno. Nessuna proposta aggressiva. Solo una conversazione onesta.",
    },
    faqs: {
      h2: (
        <>
          Tutto quello che<br />
          {accent("vuoi sapere.")}
        </>
      ),
      items: [
        {
          q: "Quanti lead posso aspettarmi al mese?",
          a: "Dipende dal budget, dal settore e dalla tua area geografica. Con €1.000–1.500/mese di advertising, la maggior parte dei nostri clienti riceve tra 40 e 120 lead qualificati mensili. Ti diamo una stima realistica nella call iniziale.",
        },
        {
          q: "Cosa si intende per “lead qualificato”?",
          a: "Un contatto che ha superato il nostro processo di qualifica: ha un bisogno reale, un budget adeguato e una tempistica concreta. Non raccogliamo indirizzi email — consegniamo persone pronte a parlare.",
        },
        {
          q: "Ho bisogno di un team commerciale?",
          a: "Non necessariamente. Lavoriamo anche con imprenditori che gestiscono le vendite in prima persona. In quel caso ottimizziamo il processo di qualifica per ridurre al minimo il tempo che spendi su ogni lead.",
        },
        {
          q: "Quanto tempo prima di vedere i risultati?",
          a: "I primi lead arrivano entro 24–48 ore dal lancio della campagna. I risultati stabili e ottimizzati arrivano tra la seconda e la quarta settimana, quando il sistema ha abbastanza dati per girare al meglio.",
        },
        {
          q: "Come funziona il pagamento?",
          a: "Fee mensile di gestione + budget advertising separato (pagato direttamente alle piattaforme). Zero percentuali sul budget, zero sorprese.",
        },
        {
          q: "Funziona anche per la mia città?",
          a: "Sì. Operiamo in tutta Italia con campagne geolocalizzate. Conosciamo le differenze di mercato tra nord, centro e sud e adattiamo la strategia di conseguenza.",
        },
      ],
    },
  },
  {
    slug: "facebook-ads",
    eyebrow: "Facebook & Instagram Ads",
    navLabel: "Facebook Ads",
    shortLabel: "Facebook Ads",
    shortDescription: "Annunci Meta che portano clienti, non like. Direct response, non branding.",
    plainTitle: "Facebook & Instagram Ads — Annunci che portano clienti",
    metaDescription:
      "Gestione Meta Ads in ottica direct response: ROAS medio 212%, oltre €8M di budget gestito in Italia. Audit gratuito del tuo account.",
    h1: (
      <>
        Annunci che<br />
        portano {accent("clienti,")}<br />
        non like.
      </>
    ),
    subtitle:
      "Su Meta ci sono 36 milioni di italiani. Il problema non è la piattaforma — è che il 90% delle agenzie la usa per fare branding. Noi la usiamo per vendere.",
    stats: [
      { value: "212%", label: "ROAS medio clienti attivi" },
      { value: "€8M+", label: "Budget ads gestito in Italia" },
      { value: "40+", label: "Aziende scalate con Meta Ads" },
    ],
    problem: {
      label: "Il problema",
      h2: (
        <>
          Hai già provato Facebook Ads.<br />
          {accent("Non ha funzionato.")}
        </>
      ),
      body: [
        "Non è colpa tua. Né della piattaforma. Il problema è quasi sempre lo stesso: campagne costruite per impressionare, non per convertire. Copy generico. Creatività “carine”. Target troppo largo. E zero sistema di follow-up sui lead raccolti.",
        "Meta Ads è una macchina potente. Ma senza il giusto sistema intorno, è solo un modo veloce per bruciare budget.",
      ],
    },
    solution: {
      label: "Il nostro approccio",
      h2: (
        <>
          Direct response,<br />
          non {accent("branding.")}
        </>
      ),
      body: [
        "Ogni annuncio che creiamo ha un solo obiettivo: generare un'azione misurabile. Un lead. Una prenotazione. Una vendita. Niente campagne di “awareness” che non si traducono mai in fatturato.",
        "Testiamo copy, creatività e audience in parallelo. I dati decidono cosa scala — non le opinioni, non le mode, non l'algoritmo del momento.",
      ],
    },
    steps: {
      label: "Come lavoriamo",
      h2: (
        <>
          Dalla strategia<br />
          al {accent("cliente.")}
        </>
      ),
      items: [
        {
          n: "01",
          title: "Audit e strategia",
          body: "Analizziamo il tuo account esistente (se c'è), i tuoi competitor e il tuo mercato. Costruiamo una strategia creativa e di targeting basata sui dati — non sulle intuizioni.",
        },
        {
          n: "02",
          title: "Produzione e lancio",
          body: "Creiamo le creatività, scriviamo il copy, costruiamo le landing page. Lanciamo più varianti in contemporanea per trovare il winner il più velocemente possibile.",
        },
        {
          n: "03",
          title: "Ottimizzazione continua",
          body: "Ogni settimana analizziamo le performance. Tagliamo i perdenti, scaliamo i vincenti. Il costo di acquisizione scende. Il volume di clienti sale.",
        },
      ],
    },
    includes: {
      label: "Il servizio completo",
      h2: (
        <>
          Non solo le ads.<br />
          {accent("Il sistema.")}
        </>
      ),
      items: [
        {
          title: "Strategia creativa",
          body: "Sviluppo del concept, angolo di comunicazione, offerta irresistibile. Prima ancora di creare un annuncio, costruiamo il messaggio giusto per il pubblico giusto.",
        },
        {
          title: "Copy e creatività",
          body: "Testi, visual, video script. Testiamo almeno 3–5 varianti per ogni campagna. Il copy è scritto da marketer, non da copywriter generici.",
        },
        {
          title: "Targeting e audience",
          body: "Lookalike, interesse, retargeting, custom audience da CRM. Sappiamo come usare ogni strumento che Meta mette a disposizione — e quando NON usarlo.",
        },
        {
          title: "Landing page ottimizzata",
          body: "L'annuncio porta traffico. La landing page converte. Le progettiamo o ottimizziamo insieme, allineate al messaggio dell'annuncio.",
        },
        {
          title: "Reporting trasparente",
          body: "Report settimanale con le metriche che contano: CPL, CPA, ROAS, tasso di conversione. Nessun numero gonfiato. Solo la realtà.",
        },
        {
          title: "Integrazione CRM",
          body: "I lead raccolti entrano direttamente nel tuo CRM con notifica immediata al team commerciale. Zero lead persi per tempi di risposta lenti.",
        },
      ],
    },
    results: {
      label: "Risultati",
      h2: (
        <>
          Numeri che<br />
          {accent("parlano da soli.")}
        </>
      ),
      cards: [
        {
          client: "E-commerce moda, Milano",
          quote:
            "Eravamo a ROAS 1.4. In tre mesi siamo arrivati a 4.8. Hanno completamente ridisegnato la nostra strategia creativa.",
          result: "Da ROAS 1.4 a 4.8 in 90 giorni · Budget €3.200/mese",
        },
        {
          client: "Centro estetico, Roma",
          quote:
            "Riempivamo l'agenda con passaparola. Ora abbiamo un sistema prevedibile che ci porta nuovi clienti ogni settimana.",
          result: "140 lead/mese · 68 nuovi clienti acquisiti · CPL €14",
        },
        {
          client: "Software B2B, Torino",
          quote:
            "Non pensavo che Facebook funzionasse per il B2B. Mi sbagliavo. I lead sono più qualificati di quelli che arrivavano da LinkedIn.",
          result: "28 demo prenotate/mese · CPL €67 · Close rate 31%",
        },
      ],
    },
    ctaBand: {
      h2: (
        <>
          Pronto a smettere<br />
          di {accent("bruciare budget?")}
        </>
      ),
      body:
        "Prenota una call gratuita. Guardiamo insieme le tue campagne attuali, identifichiamo dove stanno i problemi e ti mostriamo cosa faremmo diversamente.",
      cta: "Prenota la call gratuita",
      note: "Analizziamo gratuitamente il tuo account Meta. Senza impegno.",
    },
    faqs: {
      h2: (
        <>
          Le domande<br />
          che fanno {accent("tutti.")}
        </>
      ),
      items: [
        {
          q: "Qual è il budget minimo consigliato?",
          a: "Consigliamo almeno €800–1.000/mese di adv. Sotto quella soglia, l'algoritmo di Meta non raccoglie abbastanza dati per ottimizzare in tempi ragionevoli. Puoi iniziare con meno, ma i tempi di ottimizzazione si allungano.",
        },
        {
          q: "Gestite anche Instagram?",
          a: "Sì. Meta Ads gestisce sia Facebook che Instagram da un'unica piattaforma. Le creative vengono adattate per ogni placement: feed, stories, reels.",
        },
        {
          q: "Quanto ci vuole per vedere i risultati?",
          a: "La fase di apprendimento dell'algoritmo dura 7–14 giorni. I risultati stabili arrivano tra la terza e la quinta settimana. I risultati scalati, tra il secondo e il terzo mese.",
        },
        {
          q: "Lavorate con tutti i settori?",
          a: "Lavoriamo bene con: servizi locali (medici, dentisti, avvocati, centri estetici), formazione e corsi, immobiliare, e-commerce, software e SaaS. Non lavoriamo con settori che Meta limita fortemente (alcol, gioco d'azzardo, armi).",
        },
        {
          q: "Cosa succede se i risultati non arrivano?",
          a: "Siamo completamente trasparenti: se una campagna non funziona, lo diciamo chiaramente. Testiamo nuovi angoli, nuove creatività, nuovi targeting. Se dopo un periodo congruo il mercato non risponde, te lo diciamo — non teniamo clienti che non possiamo portare al risultato.",
        },
        {
          q: "Posso gestire io stesso il budget?",
          a: "Sì. Il budget advertising va direttamente a Meta tramite il tuo account pubblicitario. Noi gestiamo le campagne, ma il denaro è sempre tuo.",
        },
      ],
    },
  },
  {
    slug: "google-ads",
    eyebrow: "Google Ads",
    navLabel: "Google Ads",
    shortLabel: "Google Ads",
    shortDescription: "Trovati quando le persone sono pronte a comprare. Search, Shopping, Performance Max.",
    plainTitle: "Google Ads — Trovati quando i clienti sono pronti a comprare",
    metaDescription:
      "Gestione Google Ads: Search, Performance Max, Shopping, Remarketing. ROAS medio 4.2×, riduzione CPC del 38% in 60 giorni. Audit gratuito.",
    h1: (
      <>
        Trovati quando<br />
        le persone sono<br />
        {accent("pronte a comprare.")}
      </>
    ),
    subtitle:
      "Su Google le persone cercano già quello che offri. Il nostro lavoro è fare in modo che trovino te — non i tuoi competitor — nel momento esatto in cui hanno la carta di credito in mano.",
    stats: [
      { value: "4.2×", label: "ROAS medio campagne Search" },
      { value: "−38%", label: "Riduzione CPC media dopo 60 giorni" },
      { value: "Top 3", label: "Posizione media annunci clienti attivi" },
    ],
    problem: {
      label: "Il problema",
      h2: (
        <>
          Google Ads funziona.<br />
          Ma solo se {accent("sai usarlo.")}
        </>
      ),
      body: [
        "Google è la piattaforma con il più alto intento d'acquisto del mondo. Quando qualcuno cerca “agenzia google ads milano”, ha già deciso di comprare — sta solo scegliendo da chi.",
        "Il problema: la maggior parte degli account che vediamo sono costruiti male. Keyword troppo generiche. Match type sbagliati. Landing page non allineate all'annuncio. Quality Score basso. Risultato: paghi il doppio per essere in posizione 4.",
      ],
    },
    solution: {
      label: "Il nostro approccio",
      h2: (
        <>
          Meno click inutili,<br />
          {accent("più clienti reali.")}
        </>
      ),
      body: [
        "Ottimizziamo per conversioni, non per click. La differenza sembra ovvia — eppure la maggior parte degli account è ancora ottimizzata per CTR e impressioni.",
        "Costruiamo una struttura dell'account pulita, scriviamo annunci con copy testato, allineiamo le landing page al messaggio dell'annuncio. Il Quality Score sale, il CPC scende, le conversioni aumentano.",
      ],
    },
    steps: {
      label: "Come lavoriamo",
      h2: (
        <>
          Dalla keyword<br />
          al {accent("cliente.")}
        </>
      ),
      items: [
        {
          n: "01",
          title: "Audit e ricerca keyword",
          body: "Analizziamo il tuo account (o partiamo da zero), studiamo i competitor e costruiamo la mappa di keyword con reale intento d'acquisto. Separiamo chi vuole comprare da chi vuole solo informarsi.",
        },
        {
          n: "02",
          title: "Struttura, copy e landing",
          body: "Costruiamo la struttura dell'account per campagna e gruppo di annunci. Scriviamo headline e description testati. Allineiamo ogni annuncio alla landing page specifica. Il Quality Score alto abbassa i CPC.",
        },
        {
          n: "03",
          title: "Ottimizzazione e scaling",
          body: "Ogni settimana analizziamo search term report, Quality Score, CPC, conversioni. Aggiungiamo keyword negative, espandiamo quelle che convertono, tagliamo lo spreco. Il costo di acquisizione scende nel tempo.",
        },
      ],
    },
    includes: {
      label: "Il servizio completo",
      h2: (
        <>
          Tutto quello che<br />
          {accent("serve davvero.")}
        </>
      ),
      items: [
        {
          title: "Google Search",
          body: "Le campagne Search catturano chi sta cercando attivamente il tuo prodotto o servizio. Alta intenzione d'acquisto, risultati immediati.",
        },
        {
          title: "Performance Max",
          body: "Campagne automatizzate che coprono Search, Display, YouTube, Discover e Shopping con un unico budget. Ideale per scale dopo la fase di validazione.",
        },
        {
          title: "Google Shopping",
          body: "Feed ottimizzato, struttura campagne per margine, bidding intelligente. Massimizza il ROAS su ogni categoria di prodotto.",
        },
        {
          title: "Remarketing",
          body: "Chi ha visitato il tuo sito senza convertire è il pubblico più caldo che esiste. Lo raggiungiamo su Display e YouTube con messaggi mirati finché non torna.",
        },
        {
          title: "Tracking preciso",
          body: "Configurazione Google Tag Manager + GA4 con eventi di conversione corretti. Senza tracking preciso, stai ottimizzando alla cieca. Lo facciamo prima di lanciare qualsiasi campagna.",
        },
        {
          title: "Reporting chiaro",
          body: "Report mensile con le metriche che contano: CPC medio, CTR, tasso di conversione, CPL/CPA, ROAS. Tradotto in italiano normale — non in gergo tecnico.",
        },
      ],
    },
    comparison: {
      label: "Quale piattaforma fa per te?",
      h2: (
        <>
          Google o Facebook?<br />
          {accent("La risposta onesta.")}
        </>
      ),
      leftTitle: "Google è la scelta giusta se:",
      left: [
        "I tuoi clienti cercano attivamente il tuo servizio",
        "Il ciclo di vendita è breve (meno di 7 giorni)",
        "Operi in un settore con alta domanda esistente",
        "Vuoi risultati rapidi con budget contenuto",
      ],
      rightTitle: "Meta è la scelta giusta se:",
      right: [
        "Il tuo prodotto richiede educazione del mercato",
        "Vuoi scalare su volumi alti",
        "Il tuo pubblico si definisce per interessi, non per ricerche",
        "Vuoi costruire un sistema di lead generation nel tempo",
      ],
      closing:
        "La combinazione delle due piattaforme è spesso la scelta migliore. Google porta chi è pronto a comprare oggi. Meta costruisce il funnel per chi comprerà domani.",
    },
    results: {
      label: "Risultati",
      h2: (
        <>
          I numeri<br />
          dei nostri {accent("clienti.")}
        </>
      ),
      cards: [
        {
          client: "Studio medico, Bologna",
          quote:
            "Eravamo invisibili su Google. In 45 giorni eravamo in top 3 per tutte le keyword che contavano. Il telefono non smette di suonare.",
          result: "Da posizione 8 a top 3 · +340% conversioni · CPA −52%",
        },
        {
          client: "E-commerce arredamento, Firenze",
          quote:
            "Avevamo un ROAS di 1.8 con l'agenzia precedente. In due mesi siamo arrivati a 4.1 senza aumentare il budget.",
          result: "ROAS da 1.8 a 4.1 · Budget invariato · +128% revenue",
        },
        {
          client: "Servizio B2B, Genova",
          quote:
            "Non sapevo nemmeno che stavo sprecando il 60% del budget su keyword irrilevanti. L'audit iniziale mi ha aperto gli occhi.",
          result: "−60% budget sprecato · +180% lead qualificati · CPL −44%",
        },
      ],
    },
    ctaBand: {
      h2: (
        <>
          Stai pagando troppo<br />
          per ogni {accent("cliente?")}
        </>
      ),
      body:
        "Facciamo un audit gratuito del tuo account Google Ads. In 30 minuti ti mostriamo esattamente dove stai sprecando budget e quanto potresti guadagnare con le stesse campagne ottimizzate.",
      cta: "Prenota l'audit gratuito",
      note: "Analisi gratuita del tuo account. Risultati concreti, non promesse vaghe.",
    },
    faqs: {
      h2: (
        <>
          Domande su<br />
          {accent("Google Ads.")}
        </>
      ),
      items: [
        {
          q: "Quanto budget serve per iniziare?",
          a: "Per campagne Search locali o di nicchia, si può partire da €500/mese. Per campagne nazionali su settori competitivi, consigliamo €1.500+/mese. Il budget minimo dipende dal CPC medio del tuo settore — te lo diciamo nella call iniziale.",
        },
        {
          q: "Meglio Google o Facebook per il mio business?",
          a: "Dipende dal tuo mercato. Google cattura domanda esistente (chi cerca già). Meta crea domanda (mostra il tuo prodotto a chi non cercava). Spesso la combinazione dà i migliori risultati. Te lo diciamo dopo aver capito il tuo business.",
        },
        {
          q: "Quanto tempo per vedere i risultati?",
          a: "I click arrivano dal primo giorno. I risultati ottimizzati arrivano in 30–45 giorni, quando abbiamo abbastanza dati sulle keyword e sulle conversioni per ottimizzare con precisione.",
        },
        {
          q: "Gestite anche Google Shopping?",
          a: "Sì. Gestiamo campagne Shopping standard e Performance Max per e-commerce. Includiamo l'ottimizzazione del feed prodotti per massimizzare il Quality Score e abbassare i CPC.",
        },
        {
          q: "Come è strutturato il costo del servizio?",
          a: "Fee mensile di gestione + budget advertising separato (pagato direttamente a Google tramite il tuo account). Nessuna percentuale sul budget, nessun markup nascosto.",
        },
        {
          q: "Posso portarmi il mio account Google Ads esistente?",
          a: "Sì, e ti consigliamo di farlo. Lavoriamo sempre sull'account del cliente — così i dati storici, i punteggi di qualità e le conversioni accumulate restano tuoi, non nostri.",
        },
      ],
    },
  },
  ,
  {
    slug: "cro",
    eyebrow: "CRO — Conversion Rate Optimization",
    navLabel: "CRO",
    shortLabel: "CRO",
    shortDescription: "Trasforma il traffico che hai già in clienti. Ottimizzazione conversioni basata sui dati.",
    plainTitle: "CRO — Conversion Rate Optimization",
    metaDescription:
      "Ottimizzazione del tasso di conversione: analisi dati, A/B test, UX. +40% conversioni medie in 90 giorni senza aumentare il budget ads.",
    h1: (
      <>
        Stesso traffico.<br />
        Il doppio dei {accent("clienti.")}
      </>
    ),
    subtitle:
      "Non serve più budget in advertising. Serve trasformare in clienti chi già visita il tuo sito. Con analisi dati, A/B test e ottimizzazione UX aumentiamo il tasso di conversione — senza spendere un euro in più.",
    stats: [
      { value: "+40%", label: "Aumento medio conversioni in 90 giorni" },
      { value: "−28%", label: "Riduzione media del costo per acquisizione" },
      { value: "2–4×", label: "ROI medio dell'attività di CRO" },
    ],
    problem: {
      label: "Il problema",
      h2: (
        <>
          Il 97% del traffico<br />
          {accent("se ne va senza comprare.")}
        </>
      ),
      body: [
        "Investi in ads, SEO, contenuti. Le persone arrivano sul sito. Poi spariscono. La verità che nessuno ti dice: il tasso di conversione medio in Italia è tra l'1% e il 3%. Il resto è budget bruciato.",
        "Non è un problema di traffico. È un problema di sistema: pagine lente, offerta poco chiara, form troppo lunghi, prove di credibilità mancanti nei punti giusti.",
      ],
    },
    solution: {
      label: "Come lavoriamo",
      h2: (
        <>
          I dati decidono,<br />
          non le {accent("opinioni.")}
        </>
      ),
      body: [
        "Non ridisegniamo il sito perché “ci piace di più”. Analizziamo heatmap, session recording, funnel di conversione. Identifichiamo i punti dove le persone abbandonano. Testiamo una variabile alla volta.",
        "Ogni modifica è un'ipotesi misurata. Se il test vince, resta. Se perde, si torna indietro. Zero rifacimenti alla cieca.",
      ],
    },
    steps: {
      label: "Come funziona",
      h2: (
        <>
          Analisi.<br />
          Test. {accent("Scala.")}
        </>
      ),
      items: [
        {
          n: "01",
          title: "Audit conversion & tracking",
          body: "Installiamo heatmap e session recording, verifichiamo il tracking degli eventi, mappiamo l'intero funnel. Sappiamo esattamente dove e perché perdi clienti.",
        },
        {
          n: "02",
          title: "Roadmap di test prioritizzata",
          body: "Prioritizziamo le ipotesi per impatto potenziale e facilità di implementazione (framework ICE). Partiamo dai test con il rapporto rischio/ricompensa più alto.",
        },
        {
          n: "03",
          title: "A/B test e rollout",
          body: "Lanciamo test statisticamente significativi. Le varianti vincenti diventano permanenti, quelle perdenti insegnano cosa non fare. Il tasso di conversione sale mese dopo mese.",
        },
      ],
    },
    fit: {
      label: "Fa per te se…",
      h2: (
        <>
          Serve traffico<br />
          {accent("prima di ottimizzarlo.")}
        </>
      ),
      items: [
        "Ricevi almeno 3.000 visitatori/mese sulle pagine chiave",
        "Hai già un flusso di conversioni misurabile (lead o vendite)",
        "Vuoi crescere senza aumentare il budget advertising",
        "Hai un e-commerce, una landing di lead gen o un sito con checkout/prenotazione",
      ],
      warning:
        "Se hai meno di 3.000 visite mensili, il CRO non fa per te ancora: servono più dati per test statisticamente affidabili. In quel caso partiamo da acquisizione traffico.",
    },
    results: {
      label: "Risultati",
      h2: (
        <>
          Piccoli cambi,<br />
          {accent("grande impatto.")}
        </>
      ),
      cards: [
        {
          client: "E-commerce fashion, Milano",
          quote:
            "Non abbiamo cambiato prodotto né budget. Solo il checkout. Le vendite sono cresciute del 47% in due mesi.",
          result: "Checkout ottimizzato · +47% conversioni · +€180k revenue trimestrali",
        },
        {
          client: "SaaS B2B, Milano",
          quote:
            "Ci concentravamo sul traffico. Il vero collo di bottiglia era la landing. Adesso convertiamo il triplo con lo stesso budget ads.",
          result: "CVR da 1.8% a 5.4% · CPA −62% · stesso budget",
        },
        {
          client: "Servizio locale, Napoli",
          quote:
            "Bastavano tre modifiche al form di contatto per raddoppiare le richieste. Non me lo aspettavo.",
          result: "Form da 7 a 3 campi · +112% lead · CPL invariato",
        },
      ],
    },
    ctaBand: {
      h2: (
        <>
          Quanto vale il {accent("+30%")}<br />
          di conversioni per te?
        </>
      ),
      body:
        "Facciamo un audit gratuito del tuo funnel. Ti mostriamo dove stai perdendo clienti e quali test farebbero la differenza — con proiezioni concrete di impatto.",
      cta: "Prenota l'audit gratuito",
      note: "Analisi gratuita basata sui dati del tuo sito. Zero impegno.",
    },
    faqs: {
      h2: (
        <>
          Le domande<br />
          {accent("più frequenti.")}
        </>
      ),
      items: [
        {
          q: "In quanto tempo vedo i risultati?",
          a: "I primi test partono entro 2–3 settimane. I risultati significativi arrivano tra il secondo e il terzo mese, quando i test raggiungono la significatività statistica.",
        },
        {
          q: "Serve rifare il sito da zero?",
          a: "Quasi mai. Il 90% dei miglioramenti si ottiene modificando pagine esistenti: headline, offerta, form, prove sociali, velocità.",
        },
        {
          q: "Come misurate se un test vince?",
          a: "Usiamo strumenti di A/B testing con calcolo di significatività statistica (95%+). Nessuna decisione basata su una settimana buona o una cattiva.",
        },
        {
          q: "Va bene anche per un e-commerce?",
          a: "Sì, è uno dei casi d'uso più forti. Lavoriamo su pagine prodotto, checkout, upsell, abbandono carrello e email post-acquisto.",
        },
        {
          q: "Serve un designer o sviluppatore mio?",
          a: "No. Ci occupiamo noi di implementazione dei test, sia lato copy sia lato codice/UX, sulla maggior parte delle piattaforme (Shopify, WordPress, Webflow, custom).",
        },
      ],
    },
  },
  {
    slug: "landing-page",
    eyebrow: "Landing Page",
    navLabel: "Landing Page",
    shortLabel: "Landing Page",
    shortDescription: "Pagine progettate per convertire, non per essere “belle”. Copy, design e struttura testati.",
    plainTitle: "Landing Page ad alta conversione",
    metaDescription:
      "Progettazione landing page ad alta conversione: copy direct response, design UX, tracking e A/B test. CVR medio 8–18% per lead generation.",
    h1: (
      <>
        Pagine costruite<br />
        per {accent("convertire.")}
      </>
    ),
    subtitle:
      "Il tuo annuncio può essere perfetto. Se la landing page non converte, hai buttato via i soldi. Progettiamo pagine con un solo obiettivo: trasformare visitatori in clienti.",
    stats: [
      { value: "8–18%", label: "Tasso di conversione medio per lead gen" },
      { value: "7–14gg", label: "Tempo medio di consegna e messa online" },
      { value: "3–4×", label: "Uplift medio vs landing precedente" },
    ],
    problem: {
      label: "Il problema",
      h2: (
        <>
          La tua landing<br />
          {accent("non converte.")}
        </>
      ),
      body: [
        "Sito bello. Design pulito. Fatta da un professionista. Eppure convertono il 2%. Perché? Perché è stata progettata come una brochure, non come uno strumento di vendita.",
        "La grafica non vende. Vende il messaggio giusto, al pubblico giusto, con l'offerta giusta e le prove al punto giusto. Tutto il resto è decorazione.",
      ],
    },
    solution: {
      label: "Il nostro approccio",
      h2: (
        <>
          Copy prima.<br />
          Design {accent("dopo.")}
        </>
      ),
      body: [
        "Non partiamo dal design. Partiamo dalla ricerca: chi è il cliente, cosa cerca, cosa lo blocca, quali obiezioni ha. Poi scriviamo il copy. Poi lo mettiamo in pagina.",
        "Il design serve il messaggio, non lo contrario. Ogni sezione, headline e bottone risponde a una domanda specifica del visitatore.",
      ],
    },
    steps: {
      label: "Come lavoriamo",
      h2: (
        <>
          Dalla ricerca<br />
          alla {accent("conversione.")}
        </>
      ),
      items: [
        {
          n: "01",
          title: "Ricerca e strategia",
          body: "Intervista al cliente, analisi competitor, mappatura delle obiezioni. Definiamo angolo, offerta e struttura prima ancora di scrivere una parola.",
        },
        {
          n: "02",
          title: "Copy, design e sviluppo",
          body: "Copywriting direct response, layout ottimizzato per conversione, sviluppo veloce e responsive. Tracking eventi configurato in Google Tag Manager.",
        },
        {
          n: "03",
          title: "Lancio, A/B test e ottimizzazione",
          body: "Pubblicazione, test dell'headline, delle CTA e dell'offerta. Iterazioni basate sui dati reali di comportamento e conversione.",
        },
      ],
    },
    includes: {
      label: "Cosa include",
      h2: (
        <>
          Un pacchetto<br />
          {accent("completo.")}
        </>
      ),
      items: [
        {
          title: "Copy direct response",
          body: "Headline, sub, sezioni, CTA. Ogni riga ha uno scopo. Ogni scopo è misurabile.",
        },
        {
          title: "Design ottimizzato",
          body: "Layout, gerarchia visiva, tipografia. Costruito per guidare l'occhio verso la conversione — non per premi di grafica.",
        },
        {
          title: "Sviluppo veloce e responsive",
          body: "Pagine leggere, performanti, ottimizzate per Core Web Vitals. Perfette su mobile, dove sta l'80% del traffico ads.",
        },
        {
          title: "Tracking e analytics",
          body: "GA4, Google Tag Manager, Meta Pixel, eventi di conversione. Sai esattamente cosa succede a ogni click.",
        },
        {
          title: "A/B test integrato",
          body: "Struttura pronta per test su headline, offerta, CTA. Il primo mese testiamo insieme per stabilire il vincitore.",
        },
        {
          title: "Integrazione CRM / email",
          body: "Form connesso a CRM, email marketing, Slack o webhook. I lead entrano già nel sistema commerciale senza perdite.",
        },
      ],
    },
    results: {
      label: "Risultati",
      h2: (
        <>
          Landing che<br />
          {accent("cambiano il business.")}
        </>
      ),
      cards: [
        {
          client: "Coach business, Roma",
          quote:
            "Convertivo il 2%. La nuova landing è al 14%. Stesso traffico, sette volte i clienti.",
          result: "CVR da 2% a 14% · CPL €22 · 60 lead/mese",
        },
        {
          client: "Studio odontoiatrico, Torino",
          quote:
            "In due settimane la landing era online e portava già prenotazioni. Zero attese, zero riunioni infinite.",
          result: "Consegna in 10 giorni · 38 prenotazioni primo mese",
        },
        {
          client: "E-commerce nicchia, Milano",
          quote:
            "Sapevo che il sito era il problema. Non sapevo quanto. Abbiamo triplicato le vendite dello stesso prodotto.",
          result: "Revenue ×3 · AOV +18% · Bounce rate −41%",
        },
      ],
    },
    ctaBand: {
      h2: (
        <>
          La tua prossima landing<br />
          può {accent("cambiare tutto.")}
        </>
      ),
      body:
        "Prenota una call gratuita. Analizziamo il tuo funnel attuale e ti diciamo esattamente cosa cambieremmo — e cosa ti aspetteresti di guadagnare.",
      cta: "Prenota la call gratuita",
      note: "30 minuti. Zero impegno. Consigli concreti anche se non lavoreremo insieme.",
    },
    faqs: {
      h2: (
        <>
          Domande<br />
          {accent("frequenti.")}
        </>
      ),
      items: [
        {
          q: "In quanti giorni consegnate una landing?",
          a: "Tra 7 e 14 giorni lavorativi da quando riceviamo brief e materiali. Progetti più complessi (multi-step, integrazioni custom) possono richiedere fino a 3 settimane.",
        },
        {
          q: "Su quali piattaforme sviluppate?",
          a: "Preferiamo stack veloci e leggeri (custom React, Webflow, Framer) per massimizzare le performance. Se hai già WordPress o Shopify, lavoriamo lì.",
        },
        {
          q: "Scrivete voi il copy?",
          a: "Sì. Il copy è il 70% di una landing che converte. Non lo deleghiamo mai. Fatto internamente da chi fa marketing, non da copywriter generici.",
        },
        {
          q: "Serve anche il servizio ads?",
          a: "No, la landing funziona anche da sola con traffico organico o email. Ma è più efficace se collegata a un flusso di traffico costante.",
        },
        {
          q: "Posso modificarla in autonomia dopo?",
          a: "Sì. Consegniamo con CMS o accessi per modifiche testuali. Per test o restyling più profondi, siamo disponibili con un piano di mantenimento.",
        },
      ],
    },
  },
  {
    slug: "seo-geo",
    eyebrow: "SEO / GEO",
    navLabel: "SEO / GEO",
    shortLabel: "SEO / GEO",
    shortDescription: "Trovato su Google e sulle AI: SEO classica + Generative Engine Optimization per ChatGPT, Gemini, Perplexity.",
    plainTitle: "SEO & GEO — Trovato su Google e sulle AI",
    metaDescription:
      "SEO tecnica e content marketing + GEO (Generative Engine Optimization) per essere citati da ChatGPT, Perplexity, Google AI Overviews. Traffico organico che dura.",
    h1: (
      <>
        Trovato su Google.<br />
        Citato dalle {accent("AI.")}
      </>
    ),
    subtitle:
      "Le persone cercano ancora su Google. Ma sempre di più chiedono a ChatGPT, Gemini, Perplexity. Se il tuo brand non compare nelle risposte generate dalle AI, nel 2026 non esisti. Facciamo SEO classica e GEO — il posizionamento sui motori generativi.",
    stats: [
      { value: "+180%", label: "Crescita traffico organico medio a 12 mesi" },
      { value: "Top 3", label: "Posizionamento medio keyword strategiche" },
      { value: "3–5×", label: "Menzioni brand su ChatGPT & Perplexity" },
    ],
    problem: {
      label: "Il problema",
      h2: (
        <>
          Google cambia.<br />
          Le {accent("regole anche.")}
        </>
      ),
      body: [
        "AI Overviews di Google, ChatGPT Search, Perplexity: il modo in cui le persone trovano informazioni sta cambiando più velocemente che negli ultimi 20 anni. Chi non si adatta perde traffico ogni mese.",
        "Le vecchie tattiche SEO (keyword stuffing, link building spammoso, contenuti sottili) non funzionano più. Servono contenuti autorevoli, entità ben strutturate e citabilità dalle AI.",
      ],
    },
    solution: {
      label: "Il nostro approccio",
      h2: (
        <>
          SEO tecnica<br />
          + {accent("GEO strategica.")}
        </>
      ),
      body: [
        "Lavoriamo su tre livelli: SEO tecnica (velocità, indicizzazione, dati strutturati), contenuti (topical authority, cluster tematici, E-E-A-T) e GEO (ottimizzazione per essere citati da AI generative).",
        "Non pubblichiamo articoli a caso. Costruiamo cluster completi che rendono il tuo dominio l'autorità sul tuo tema — sia per Google sia per le AI.",
      ],
    },
    steps: {
      label: "Come lavoriamo",
      h2: (
        <>
          Audit.<br />
          Contenuti. {accent("Autorità.")}
        </>
      ),
      items: [
        {
          n: "01",
          title: "Audit tecnico e keyword research",
          body: "Analisi Core Web Vitals, crawl budget, dati strutturati. Keyword research completa con clusterizzazione per intent e priorità.",
        },
        {
          n: "02",
          title: "Contenuti e ottimizzazione on-page",
          body: "Piano editoriale, produzione contenuti long-form, ottimizzazione entità e schema markup. Contenuti costruiti per essere citati dalle AI, non solo indicizzati.",
        },
        {
          n: "03",
          title: "Digital PR e monitoring GEO",
          body: "Link building di qualità, digital PR su testate rilevanti, monitoraggio delle citazioni su ChatGPT, Perplexity e Google AI Overviews. Ci ottimizziamo mese dopo mese.",
        },
      ],
    },
    includes: {
      label: "Cosa include",
      h2: (
        <>
          Un servizio<br />
          {accent("completo.")}
        </>
      ),
      items: [
        {
          title: "SEO tecnica",
          body: "Audit tecnico, Core Web Vitals, sitemap, robots, canonical, hreflang, migrazioni. Le basi che tanti trascurano.",
        },
        {
          title: "Keyword & topical research",
          body: "Mappa completa delle keyword del tuo settore per intent (informazionali, commerciali, transazionali) e cluster tematici.",
        },
        {
          title: "Contenuti E-E-A-T",
          body: "Contenuti long-form scritti con Experience, Expertise, Authoritativeness, Trust. Firmati da autori reali, con fonti verificabili.",
        },
        {
          title: "Schema & entità",
          body: "Dati strutturati completi (Organization, Article, FAQ, Product, LocalBusiness). Google e le AI capiscono meglio chi sei e cosa offri.",
        },
        {
          title: "Generative Engine Optimization",
          body: "Ottimizzazione per essere citati da ChatGPT, Perplexity, Gemini e Google AI Overviews. Monitoring delle citazioni e iterazioni continue.",
        },
        {
          title: "Digital PR & link building",
          body: "Link acquisiti su testate reali del tuo settore. Zero PBN, zero schemi. Autorità che dura nel tempo.",
        },
      ],
    },
    results: {
      label: "Risultati",
      h2: (
        <>
          Traffico organico<br />
          {accent("che dura.")}
        </>
      ),
      cards: [
        {
          client: "SaaS verticale, Milano",
          quote:
            "In un anno il traffico organico è passato da 3k a 42k visite/mese. Il canale SEO è oggi il più profittevole dell'azienda.",
          result: "Traffico ×14 · 40+ keyword in top 3 · CAC organico −71%",
        },
        {
          client: "E-commerce nicchia, Firenze",
          quote:
            "Adesso ChatGPT ci consiglia direttamente quando qualcuno chiede prodotti del nostro settore. È un vantaggio enorme sui competitor.",
          result: "Citati da ChatGPT · +120% brand search · +65% revenue organico",
        },
        {
          client: "Servizi professionali, Napoli",
          quote:
            "Ci trovano su Google prima ancora di aver visto un annuncio. Il costo per lead organico è quasi zero.",
          result: "Top 3 per 22 keyword locali · 90 lead/mese da organico",
        },
      ],
    },
    ctaBand: {
      h2: (
        <>
          Il traffico che paghi finisce.<br />
          Quello {accent("organico dura.")}
        </>
      ),
      body:
        "Prenota un audit SEO & GEO gratuito. Analizziamo posizionamento, contenuti, autorità e citabilità dalle AI. Ti diciamo dove stai e cosa manca.",
      cta: "Prenota l'audit gratuito",
      note: "Audit completo SEO + GEO. Zero impegno.",
    },
    faqs: {
      h2: (
        <>
          Domande su<br />
          {accent("SEO e GEO.")}
        </>
      ),
      items: [
        {
          q: "Cos'è la GEO (Generative Engine Optimization)?",
          a: "È l'ottimizzazione per essere citati e raccomandati dalle AI generative come ChatGPT, Perplexity, Gemini e Google AI Overviews. Richiede autorevolezza, entità ben strutturate e contenuti citabili — parte dagli stessi pilastri della SEO ma con tecniche specifiche.",
        },
        {
          q: "In quanto tempo vedo i risultati SEO?",
          a: "Le prime salite si vedono in 60–90 giorni su keyword a bassa competizione. I risultati significativi arrivano tra il 6° e il 12° mese. La SEO è un investimento, non una campagna.",
        },
        {
          q: "La SEO ha ancora senso con le AI?",
          a: "Sì, più di prima. Le AI generative si nutrono dei contenuti indicizzati sul web. Chi è forte nella SEO tradizionale è forte anche nelle citazioni delle AI. Ma serve un livello in più: la GEO.",
        },
        {
          q: "Scrivete voi i contenuti?",
          a: "Sì. Team editoriale interno, con revisione da esperti di settore quando serve (medico, legale, finanziario). Nessun contenuto AI grezzo pubblicato.",
        },
        {
          q: "Fate anche SEO locale?",
          a: "Sì. Google Business Profile, citations, recensioni, local landing page. Fondamentale per studi professionali, ristoranti, cliniche, negozi fisici.",
        },
        {
          q: "Come misurate i risultati?",
          a: "Search Console, GA4, tool professionali (Semrush, Ahrefs) + monitoring citazioni AI. Report mensile con keyword, traffico, conversioni e presenza sui motori generativi.",
        },
      ],
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);