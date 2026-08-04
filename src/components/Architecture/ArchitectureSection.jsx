import React from 'react';
import { 
  Layers, 
  Lock, 
  ShieldCheck, 
  CheckCircle2, 
  FileCheck, 
  Cpu 
} from 'lucide-react';
import styles from './ArchitectureSection.module.css';

export const ArchitectureSection = () => {
  return (
    <section id="architecture" className={`${styles.architectureSection} section-container`}>
      <div className="section-header-tag">
        <Layers size={14} /> Zero-Trust Security Architecture
      </div>

      <h2 className="section-title">
        Air-Gapped Client-Side Execution Standard
      </h2>

      <p className="section-subtitle">
        Enosis AI agent architecture is engineered specifically for sensitive enterprise firewall environments where policy secrecy is paramount.
      </p>

      {/* Workflow Step Grid */}
      <div className={styles.workflowGrid}>
        <div className={styles.stepBox}>
          <span className={styles.stepNumber}>STAGE 01</span>
          <h3 className={styles.stepTitle}>FortiGate CSV Export</h3>
          <p className={styles.stepDesc}>
            Export your policy table directly from FortiGate GUI. Standard columns like Policy ID, Hits, Bytes, and Service are preserved.
          </p>
        </div>

        <div className={styles.stepBox}>
          <span className={styles.stepNumber}>STAGE 02</span>
          <h3 className={styles.stepTitle}>In-Browser Parse</h3>
          <p className={styles.stepDesc}>
            The CSV file is parsed directly inside your browser's Web Worker memory. Zero data packets or policy names are transmitted over the web.
          </p>
        </div>

        <div className={styles.stepBox}>
          <span className={styles.stepNumber}>STAGE 03</span>
          <h3 className={styles.stepTitle}>90-Day Telemetry AI</h3>
          <p className={styles.stepDesc}>
            Enosis AI agent identifies 0-traffic rules in 90+ days, ranks security exposure, and generates interactive remediation recommendations.
          </p>
        </div>

        <div className={styles.stepBox}>
          <span className={styles.stepNumber}>STAGE 04</span>
          <h3 className={styles.stepTitle}>PDF & Archive Export</h3>
          <p className={styles.stepDesc}>
            Download an executive PDF remediation report for change control approval or dispatch notification directly to your archiving team.
          </p>
        </div>
      </div>

      {/* Security Compliance Matrix */}
      <div className={styles.securityMatrix}>
        <div>
          <div className={styles.matrixColumnTitle}>
            <Lock size={18} className={styles.matrixIconCheck} /> Data Confidentiality & Isolation
          </div>
          <div className={styles.matrixList}>
            <div className={styles.matrixItem}>
              <CheckCircle2 size={16} className={styles.matrixIconCheck} />
              <span>Zero server-side database storage or policy telemetry tracking.</span>
            </div>
            <div className={styles.matrixItem}>
              <CheckCircle2 size={16} className={styles.matrixIconCheck} />
              <span>Local WebAssembly / JavaScript execution environment.</span>
            </div>
            <div className={styles.matrixItem}>
              <CheckCircle2 size={16} className={styles.matrixIconCheck} />
              <span>Air-gapped deployment compatible for high-security isolated networks.</span>
            </div>
          </div>
        </div>

        <div>
          <div className={styles.matrixColumnTitle}>
            <ShieldCheck size={18} className={styles.matrixIconCheck} /> Regulatory & Audit Readiness
          </div>
          <div className={styles.matrixList}>
            <div className={styles.matrixItem}>
              <CheckCircle2 size={16} className={styles.matrixIconCheck} />
              <span>ISO/IEC 27001 Annex A.13 Network Security Management compliance.</span>
            </div>
            <div className={styles.matrixItem}>
              <CheckCircle2 size={16} className={styles.matrixIconCheck} />
              <span>PCI-DSS v4.0 Requirement 1 Firewall Configuration quarterly audit proof.</span>
            </div>
            <div className={styles.matrixItem}>
              <CheckCircle2 size={16} className={styles.matrixIconCheck} />
              <span>SOC 2 Type II Change Control documentation exportable in 1 click.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
