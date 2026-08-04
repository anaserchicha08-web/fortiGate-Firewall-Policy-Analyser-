import React from 'react';
import { 
  Zap, 
  ShieldCheck, 
  Terminal, 
  FileCheck, 
  Layers, 
  Server 
} from 'lucide-react';
import styles from './CapabilitiesSection.module.css';

const capabilitiesList = [
  {
    index: '01',
    icon: Zap,
    title: 'Automated 90-Day Telemetry Pruning',
    desc: 'Intelligently cross-references firewall hit counts and packet bytes to isolate stale policies that have transmitted zero traffic in the last 90 to 365 days.'
  },
  {
    index: '02',
    icon: ShieldCheck,
    title: 'Air-Gapped Client-Side Parsing',
    desc: 'Your sensitive FortiGate firewall configurations never leave your web browser. All CSV processing and PDF audit report generation execute 100% locally.'
  },
  {
    index: '03',
    icon: Terminal,
    title: 'Automated CLI CLI Script Export',
    desc: 'Generate ready-to-run FortiOS CLI configuration scripts (`config firewall policy` → `delete <id>`) for approved removals with zero manual syntax editing.'
  },
  {
    index: '04',
    icon: FileCheck,
    title: 'Executive PDF Compliance Reports',
    desc: 'Export formal auditor-ready PDF reports complete with authorization signatures, policy metadata, and attack surface reduction metrics for ISO27001 & SOC2 audits.'
  },
  {
    index: '05',
    icon: Layers,
    title: 'Shadow & Overlap Rule Diagnostics',
    desc: 'Highlight redundant permissive rules that duplicate lower-indexed policies, ensuring clean rule ordering and reduced CPU overhead on FortiGate appliances.'
  },
  {
    index: '06',
    icon: Server,
    title: 'Universal FortiOS Compatibility',
    desc: 'Native support for FortiOS 6.4, 7.0, 7.2, and 7.4 policy table CSV exports across FortiGate physical hardware, VMX, and cloud instances.'
  }
];

export const CapabilitiesSection = () => {
  return (
    <section id="capabilities" className="section-container">
      <div className="section-header-tag">
        <Zap size={14} /> AI Agent Core Capabilities
      </div>

      <h2 className="section-title">
        Enterprise FortiGate Optimization Features
      </h2>

      <p className="section-subtitle">
        Enosis combines advanced telemetry heuristics with Swiss precision layout engineering to streamline firewall rule lifecycle management.
      </p>

      <div className={styles.grid}>
        {capabilitiesList.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.index} className={styles.card}>
              <div className={styles.cardIndex}>{item.index}</div>
              <div className={styles.iconBox}>
                <Icon size={26} />
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
