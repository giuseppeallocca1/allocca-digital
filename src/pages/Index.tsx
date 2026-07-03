import { lazy, Suspense } from "react";
import Navbar from "@/components/Navbar";
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import Hero from "@/components/home/Hero";

const Marquee = lazy(() => import("@/components/home/Marquee"));
const Intro = lazy(() => import("@/components/home/Intro"));
const Pillars = lazy(() => import("@/components/home/Pillars"));
const Numbers = lazy(() => import("@/components/home/Numbers"));
const Clients = lazy(() => import("@/components/home/Clients"));
const Flywheel = lazy(() => import("@/components/home/Flywheel"));
const Industries = lazy(() => import("@/components/home/Industries"));
const Manifesto = lazy(() => import("@/components/home/Manifesto"));
const FooterCTA = lazy(() => import("@/components/home/FooterCTA"));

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
        <Suspense fallback={null}>
          <Marquee />
          <Pillars />
          <Intro />
          <Flywheel />
          <Numbers />
          <Clients />
          <Manifesto />
          <Industries />
          <FooterCTA />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
