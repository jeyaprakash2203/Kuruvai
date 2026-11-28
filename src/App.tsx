import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LocalSeoSection } from './components/LocalSeoSection';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ServicesBento } from './components/ServicesBento';
import { WhyChooseSection } from './components/WhyChooseSection';

export default function App() {
  const [selectedServiceTitle, setSelectedServiceTitle] = useState<string>('');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleContactService = (serviceTitle: string) => {
    setSelectedServiceTitle(serviceTitle);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <Navbar />
      <main>
        <Hero onConsultationClick={scrollToContact} />
        <AboutSection />
        <ServicesBento onContactService={handleContactService} />
        <WhyChooseSection />
        <ProcessSection />
        <LocalSeoSection />
        <ContactSection selectedServiceTitle={selectedServiceTitle} />
      </main>
      <Footer />
    </div>
  );
}
