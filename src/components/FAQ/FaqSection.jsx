import React, { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import styles from './FaqSection.module.css';

const faqs = [
  {
    q: 'How do I export the policy CSV from my FortiGate Firewall?',
    a: 'In FortiOS Web GUI, navigate to Policy & Objects → Firewall Policy. In the top toolbar, click the "Export" or gear icon and select "Export CSV". Ensure hit counts and last-used telemetry columns are enabled in your table view before exporting.'
  },
  {
    q: 'Is my firewall policy data uploaded to any external server or cloud?',
    a: 'No. Enosis runs entirely client-side inside your web browser. Your CSV data is parsed locally using in-memory JavaScript Web Workers. No IP addresses, policy names, or firewall structures ever leave your computer.'
  },
  {
    q: 'How does Enosis identify 0-traffic policies in the last 90 days?',
    a: 'Enosis inspects the `Hit Count`, `Bytes`, and `Last Used (Days)` columns exported from FortiGate telemetry. Any policy with 0 bytes transmitted or an inactive timestamp exceeding 90 days is flagged automatically for admin review.'
  },
  {
    q: 'What report formats can I generate for change management sign-off?',
    a: 'You can generate an Auditor-Ready Executive PDF Report in one click. The PDF includes executive metrics, a list of policies scheduled for removal with AI rationale, retained policies, and formal authorization signature lines.'
  },
  {
    q: 'Does Enosis generate CLI scripts for quick FortiGate cleanup?',
    a: 'Yes. Once you confirm your selected policy decisions, Enosis provides ready-to-paste FortiOS CLI deletion commands (`config firewall policy` → `delete <id>`) so you can execute the cleanup safely.'
  },
  {
    q: 'Which versions of FortiOS are supported?',
    a: 'Enosis supports CSV exports from FortiOS 6.4, 7.0, 7.2, and 7.4 across all FortiGate physical appliances, Virtual Machines (VM), and cloud firewall instances.'
  }
];

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section id="faq" className="section-container">
      <div className="section-header-tag">
        <HelpCircle size={14} /> Frequently Asked Questions
      </div>

      <h2 className="section-title">
        Got Questions? We Have Answers
      </h2>

      <p className="section-subtitle">
        Everything you need to know about the Enosis FortiGate Firewall Policies AI Agent and security compliance.
      </p>

      <div className={styles.faqGrid}>
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}>
              <button 
                className={styles.faqQuestion} 
                onClick={() => toggleFaq(idx)}
                aria-expanded={isOpen}
              >
                <span>{faq.q}</span>
                <ChevronDown size={20} className={`${styles.faqIcon} ${isOpen ? styles.faqIconOpen : ''}`} />
              </button>
              {isOpen && (
                <div className={styles.faqAnswer}>
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
