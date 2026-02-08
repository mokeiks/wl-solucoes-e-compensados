import "@/index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";

// Pages
import HomePage from "@/pages/HomePage";
import WhatIsPlywoodPage from "@/pages/WhatIsPlywoodPage";
import PlywoodUsesPage from "@/pages/PlywoodUsesPage";
import PlywoodTypesPage from "@/pages/PlywoodTypesPage";
import OurWorkPage from "@/pages/OurWorkPage";
import ConsultingPage from "@/pages/ConsultingPage";
import AboutPage from "@/pages/AboutPage";
import RepresentationsPage from "@/pages/RepresentationsPage";
import EducationalContentPage from "@/pages/EducationalContentPage";
import ContactPage from "@/pages/ContactPage";

// Components
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

function App() {
  return (
    <div className="App min-h-screen bg-stone-50">
      <BrowserRouter>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/o-que-e-compensado" element={<WhatIsPlywoodPage />} />
            <Route path="/usos-do-compensado" element={<PlywoodUsesPage />} />
            <Route path="/tipos-de-compensado" element={<PlywoodTypesPage />} />
            <Route path="/nosso-trabalho" element={<OurWorkPage />} />
            <Route path="/consultoria" element={<ConsultingPage />} />
            <Route path="/sobre" element={<AboutPage />} />
            <Route path="/representacoes" element={<RepresentationsPage />} />
            <Route path="/conteudo" element={<EducationalContentPage />} />
            <Route path="/contato" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <Toaster position="top-right" />
      </BrowserRouter>
    </div>
  );
}

export default App;
