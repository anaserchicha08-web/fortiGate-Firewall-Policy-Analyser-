import React from 'react';
import './styles/global.css';

import { Sidebar } from './components/Sidebar/Sidebar';
import { HeroSection } from './components/Hero/HeroSection';
import { PolicyAnalyzer } from './components/Analyzer/PolicyAnalyzer';
import { CapabilitiesSection } from './components/Capabilities/CapabilitiesSection';
import { ArchitectureSection } from './components/Architecture/ArchitectureSection';
import { FaqSection } from './components/FAQ/FaqSection';
import { ContactSection } from './components/Contact/ContactSection';
import { Footer } from './components/Footer/Footer';
import { BackToTop } from './components/BackToTop/BackToTop';

export default function App() {
  const scrollToAnalyzer = () => {
    const el = document.getElementById('analyzer');
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 20;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="app-container">
      {/* Left Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Viewport */}
      <main className="main-content">
        <HeroSection 
          onLaunchAudit={scrollToAnalyzer}
          onLoadDemo={scrollToAnalyzer}
        />
        
        <PolicyAnalyzer />
        
        <CapabilitiesSection />
        
        <ArchitectureSection />
        
        <FaqSection />
        
        <ContactSection />
        
        <Footer />
      </main>

      {/* Back to Top Floating Button */}
      <BackToTop />
    </div>
  );
}
