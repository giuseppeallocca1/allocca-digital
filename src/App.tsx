import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Index from "./pages/Index";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import CookiePolicy from "./pages/CookiePolicy";
import ServicePage from "./pages/ServicePage";
import Settori from "./pages/Settori";
import Risorse from "./pages/Risorse";
import Recensioni from "./pages/Recensioni";
import Prezzi from "./pages/Prezzi";
import PagoLeTueAds from "./pages/PagoLeTueAds";
import TyPagoLeTueAds from "./pages/TyPagoLeTueAds";
import SitoWebGratis from "./pages/SitoWebGratis";
import TySitoWebGratis from "./pages/TySitoWebGratis";
import ConsulenzaGratuita from "./pages/ConsulenzaGratuita";
import NotFound from "./pages/NotFound";
import { ConsultDialogProvider } from "@/components/ConsultDialog";
import MobileStickyCta from "@/components/MobileStickyCta";
import TabAwayNotifier from "@/components/TabAwayNotifier";

const queryClient = new QueryClient();

const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace("#", ""));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
};

const AppRoutes = () => (
  <LanguageProvider>
    <ScrollManager />
    <ConsultDialogProvider />
    <MobileStickyCta />
    <TabAwayNotifier />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/servizi/:slug" element={<ServicePage />} />
      <Route path="/settori" element={<Settori />} />
      <Route path="/risorse" element={<Risorse />} />
      <Route path="/recensioni" element={<Recensioni />} />
      <Route path="/prezzi" element={<Prezzi />} />
      <Route path="/pago-le-tue-ads" element={<PagoLeTueAds />} />
      <Route path="/ty-pago-le-tue-ads" element={<TyPagoLeTueAds />} />
      <Route path="/sito-web-gratis" element={<SitoWebGratis />} />
      <Route path="/ty-sito-web-gratis" element={<TySitoWebGratis />} />
      <Route path="/consulenza-gratuita" element={<ConsulenzaGratuita />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/cookie-policy" element={<CookiePolicy />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </LanguageProvider>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
