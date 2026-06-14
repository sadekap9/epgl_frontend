import { useEffect } from 'react';
import { Box } from '@mui/material';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ImpactTicker from './components/ImpactTicker';
import ExpertiseMatrix from './components/ExpertiseMatrix';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import TrustSection from './components/TrustSection';
import ConversionUtilities from './components/ConversionUtilities';
import ServiceRequest from './components/ServiceRequest';
import PartnershipPathways from './components/PartnershipPathways';
import Footer from './components/Footer';

function App() {
  // Scroll-reveal animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Re-observe after tab switches in Services (new reveal elements)
  useEffect(() => {
    const handleMutation = () => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
      );
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => observer.observe(el));
    };

    const mutationObserver = new MutationObserver(handleMutation);
    const root = document.getElementById('root');
    if (root) {
      mutationObserver.observe(root, { childList: true, subtree: true });
    }

    return () => mutationObserver.disconnect();
  }, []);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%' }}>
      <Navbar />
      <Box component="main" sx={{ flex: 1 }}>
        <Hero />
        <ImpactTicker />
        <ExpertiseMatrix />
        <div className="section-divider" />
        <AboutUs />
        <div className="section-divider" />
        <Services />
        <div className="section-divider" />
        <TrustSection />
        <ConversionUtilities />
        <div className="section-divider" />
        <ServiceRequest />
        <div className="section-divider" />
        <PartnershipPathways />
      </Box>
      <Footer />
    </Box>
  );
}

export default App;

