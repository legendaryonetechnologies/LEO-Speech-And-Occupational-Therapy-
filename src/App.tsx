import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PathwaySection } from './components/PathwaySection';
import { EnvironmentSection } from './components/EnvironmentSection';
import { FaqSection } from './components/FaqSection';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';
import { siteConfig } from './config/siteConfig';

export function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    siteConfig.services[0].id,
  );

  const handleSelectForEnquiry = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    const enquiryEl = document.getElementById('enquire');
    enquiryEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-surface text-ink">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="pb-20 md:pb-0">
        <HeroSection />
        <ServicesSection
          selectedServiceId={selectedServiceId}
          onSelectForEnquiry={handleSelectForEnquiry}
        />
        <PathwaySection />
        <EnvironmentSection />
        <FaqSection />
        <EnquirySection
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
        />
      </main>

      <Footer />

      {/* Sticky mobile CTA for quick appointment enquiry access */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 p-3 backdrop-blur-md md:hidden">
        <a
          href="#enquire"
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-lilac-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-lilac-700"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          Request an appointment
        </a>
      </div>
    </div>
  );
}

export default App;
