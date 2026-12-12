import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Vision from './components/Vision';
import WhyAutomation from './components/WhyAutomation';
import BeforeAfter from './components/BeforeAfter';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Impact from './components/Impact';
import Quote from './components/Quote';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  const handleEnquire = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-black min-h-screen text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:text-xs focus:tracking-[0.2em] focus:uppercase"
        >
          Skip to main content
        </a>
        <Navigation />
        <main id="main-content">
          <Hero />
          <Vision />
          <WhyAutomation />
          <BeforeAfter />
          <Services onEnquire={handleEnquire} />
          <Portfolio onEnquire={handleEnquire} />
          <Impact onEnquire={handleEnquire} />
          <Quote />
          <Contact selectedService={selectedService} onClearService={() => setSelectedService('')} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
