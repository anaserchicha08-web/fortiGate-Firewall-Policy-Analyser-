import React from 'react';
import { 
  ArrowRight, 
  FileSpreadsheet, 
  ShieldAlert, 
  Clock, 
  Lock, 
  CheckCircle2 
} from 'lucide-react';
import styles from './HeroSection.module.css';

export const HeroSection = ({ onLaunchAudit, onLoadDemo }) => {
  return (
    <section id="hero" className={`${styles.heroContainer} bg-grid-pattern`}>
      <div className={styles.topBadgeRow}>
        <span className={styles.swissTag}>
          <ShieldAlert size={14} /> Swiss Enterprise AI Security
        </span>
        <span className={styles.fortigateBadge}>
          <CheckCircle2 size={14} className={styles.badgeIcon} /> FortiGate Firewall Compatible
        </span>
      </div>

      <div className={styles.mainGrid}>
        <div>
          <h1 className={styles.heroTitle}>
            Automate FortiGate <span className={styles.highlightText}>Zero-Traffic Policy</span> Cleanup with AI
          </h1>
          
          <p className={styles.heroLead}>
            Upload exported CSV files directly from your FortiGate Firewall policy manager. 
            Enosis AI agent automatically identifies policies with <strong>0 traffic in the last 90+ days</strong>, 
            empowers admins to review & decide remediation, and archives executive compliance reports.
          </p>

          <div className={styles.ctaGroup}>
            <button className={styles.primaryCta} onClick={onLaunchAudit}>
              <span>Launch Policy Audit</span>
              <ArrowRight size={18} />
            </button>
            
            <button className={styles.secondaryCta} onClick={onLoadDemo}>
              <FileSpreadsheet size={18} />
              <span>Load Demo Sample CSV</span>
            </button>
          </div>
        </div>

        <div className={styles.metricsGrid}>
          <div className={styles.metricCard}>
            <div className={styles.metricIconBox}>
              <Clock size={24} />
            </div>
            <div>
              <div className={styles.metricValue}>90 Days</div>
              <div className={styles.metricLabel}>Automated Inactive Telemetry Analysis</div>
            </div>
          </div>

          <div className={styles.metricCard}>
            <div className={styles.metricIconBox}>
              <Lock size={24} />
            </div>
            <div>
              <div className={styles.metricValue}>100% Client-Side</div>
              <div className={styles.metricLabel}>Air-Gapped Zero Data Egress Safety</div>
            </div>
          </div>

          <div className={styles.metricCard}>
            <div className={styles.metricIconBox}>
              <ShieldAlert size={24} />
            </div>
            <div>
              <div className={styles.metricValue}>-40% Risk</div>
              <div className={styles.metricLabel}>Attack Surface Bloat Reduction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
