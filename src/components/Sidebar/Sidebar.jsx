import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  Sliders, 
  Layers, 
  HelpCircle, 
  Mail, 
  Menu, 
  X, 
  FileText,
  Activity
} from 'lucide-react';
import styles from './Sidebar.module.css';

import enosisLogo from '../../assets/enosis-logo.png';
import fortigateLogo from '../../assets/fortigate-logo.png';

const navItems = [
  { id: 'hero', label: 'Overview', icon: ShieldCheck },
  { id: 'analyzer', label: 'AI Policy Analyzer', icon: Cpu, highlight: true },
  { id: 'capabilities', label: 'Capabilities', icon: Sliders },
  { id: 'architecture', label: 'Security & Specs', icon: Layers },
  { id: 'faq', label: 'FAQ', icon: HelpCircle },
  { id: 'contact', label: 'Contact Us', icon: Mail }
];

export const Sidebar = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -20;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <header className={styles.mobileHeader}>
        <div className={styles.mobileBrand}>
          <img src={enosisLogo} alt="Enosis" className={styles.mobileLogo} />
          <span className={styles.mobileTitle}>Enosis FortiGate AI</span>
        </div>
        <button 
          className={styles.hamburgerBtn}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Navigation Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Backdrop overlay for mobile */}
      {mobileOpen && (
        <div 
          className={styles.backdrop} 
          onClick={() => setMobileOpen(false)} 
        />
      )}

      {/* Sidebar container */}
      <aside className={`${styles.sidebar} ${mobileOpen ? styles.sidebarOpen : ''}`}>
        <div>
          <div className={styles.brandHeader}>
            <div className={styles.logoWrapper}>
              <img src={enosisLogo} alt="Enosis Group" className={styles.logoImage} />
              <div>
                <div className={styles.brandTitle}>Enosis</div>
                <div className={styles.brandSubtitle}>FortiGate AI Agent</div>
              </div>
            </div>
            <div className={styles.statusPill}>
              <span className={styles.statusDot}></span>
              <span>AI Engine Active v2.4</span>
            </div>
          </div>

          <nav className={styles.navContainer}>
            <div className={styles.navSectionTitle}>Navigation</div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                >
                  <Icon className={styles.navIcon} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className={styles.sidebarFooter}>
          <div className={styles.partnerBadge}>
            <img src={fortigateLogo} alt="FortiGate" className={styles.partnerLogo} />
            <div>
              <div className={styles.partnerInfoTitle}>FortiGate Ready</div>
              <div className={styles.partnerInfoSubtitle}>FortiOS 6.4 - 7.4 CSV Compatible</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
