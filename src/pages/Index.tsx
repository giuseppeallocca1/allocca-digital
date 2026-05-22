import Navbar from "@/components/Navbar";
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import Intro from "@/components/home/Intro";
import Pillars from "@/components/home/Pillars";
import Numbers from "@/components/home/Numbers";
import Flywheel from "@/components/home/Flywheel";
import Industries from "@/components/home/Industries";
import Manifesto from "@/components/home/Manifesto";
import FooterCTA from "@/components/home/FooterCTA";

const Index = () => {
  return (
    <div className="min-h-screen bg-paper">
      <Helmet>
        <title>Allocca Digital | Agenzia marketing e lead generation</title>
        <meta name="description" content="Allocca Digital è l'agenzia marketing e lead generation che costruisce sistemi di acquisizione clienti misurabili: performance ads, funnel e CRM integrati." />
        <link rel="canonical" href="https://alloccadigital.com/" />
        <meta property="og:title" content="Allocca Digital | Agenzia marketing e lead generation" />
        <meta property="og:description" content="Sistemi di acquisizione clienti misurabili: performance ads, funnel e CRM integrati per aziende che vogliono crescere." />
        <meta property="og:url" content="https://alloccadigital.com/" />
        <meta property="og:type" content="website" />
      </Helmet>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Intro />
        <Pillars />
        <Numbers />
        <Flywheel />
        <Industries />
        <Manifesto />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
