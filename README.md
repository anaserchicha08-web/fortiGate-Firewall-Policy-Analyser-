# Enosis - FortiGate Firewall Policies AI Agent

[![Swiss Style Design](https://img.shields.io/badge/Design-Swiss%20%2F%20International-064E3B.svg)](https://enosis.com)
[![React](https://img.shields.io/badge/Framework-React%20%2B%20Vite-10B981.svg)](https://reactjs.org/)
[![FortiGate Compatible](https://img.shields.io/badge/FortiGate-FortiOS%206.4--7.4-EF4444.svg)](https://fortinet.com)
[![Security](https://img.shields.io/badge/Security-100%25%20Air--Gapped%20Client--Side-0F172A.svg)](#security--privacy)
[![Netlify Ready](https://img.shields.io/badge/Deployment-Netlify%20Ready-00C7B7.svg)](https://netlify.com)

**Enosis FortiGate Firewall Policies AI Agent** is an enterprise single-page web application that automates zero-traffic firewall policy cleanup, attack surface reduction, and compliance report archiving for Fortinet FortiGate firewalls.

---

## 🌟 Key Features

- **Automated 90-Day Telemetry Pruning**: Intelligently identifies policies with **0 traffic / 0 bytes in the last 90+ days** to eliminate unmonitored attack vectors.
- **Universal FortiGate CSV Parser**: Supports standard FortiGate policy table exports and complex sectioned exports (e.g. `policyList-root-policy-standard-interface-pair_2026-07-21.csv`) with automatic interface-pair matching, multiline address cleanup, and human-readable byte unit parsing (`120.28 MB`, `13.16 GB`, `0 B`).
- **100% Client-Side Air-Gapped Security**: Zero policy data or IP addresses leave your browser. All parsing and report generation execute 100% locally.
- **Executive PDF Compliance Reports**: Generates formal, auditor-ready PDF reports with Enosis branding, summary statistics, policy remediation tables, and authorization signature lines for ISO27001, PCI-DSS v4.0, and SOC 2 compliance.
- **Swiss / International Style Aesthetic**: Clean grid-heavy layout, crisp Helvetica/Inter typography, Emerald (`#10B981`) and Forest (`#064E3B`) theme.
- **Interactive Navigation & Responsive Design**: Left sidebar navigation (collapsible drawer on mobile), smooth scroll, interactive policy remediation table, FAQ accordion, validated contact form, and Back-to-Top controls.

---

## 🛠️ Technology Stack

- **Core**: React 18 (JSX), Vite 8
- **Styling**: CSS Modules, Swiss International 12-Column Grid System
- **Icons**: Lucide React Icons
- **Data & PDF Parsing**: `papaparse` (CSV Parser), `jspdf` & `jspdf-autotable` (PDF Export)
- **Effects**: `canvas-confetti`

---

## 🚀 Quick Start

### 1. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/anaserchicha08-web/fortiGate-Firewall-Policy-Analyser-.git
cd fortiGate-Firewall-Policy-Analyser-
npm install
```

### 2. Development Server
Run the local dev server:
```bash
npm run dev
```
Open `http://localhost:5173` (or `http://localhost:5174`) in your browser.

### 3. Production Build
Build static assets for production:
```bash
npm run build
```

---

## 📊 Supported FortiGate Export Formats

Enosis parses exported CSVs directly from FortiGate GUI (`System → Policy & Objects → Firewall Policy → Export CSV`):
1. **Standard Flat CSVs**: Standard columns (`Policy ID`, `Name`, `Hit Count`, `Bytes`, `Last Used`).
2. **Interface-Pair Sectioned CSVs**: Complex exports with section headers like `"Best profile,WAN"`, `"DMZ,lan"`, `"DMZ,WAN"`, composite policy names like `BEST PROFILE (188)`, and unit strings like `120.28 MB`, `13.16 GB`, `0 B`.

---

## 🔒 Security & Privacy

Enosis operates under a strict **Zero Data Egress** model:
- **No Remote Telemetry**: Policy tables are processed strictly in-memory inside browser Web Workers.
- **No Cloud Database**: No firewall credentials, IP addresses, or rulesets are ever transmitted over the network.
- **Air-Gapped Ready**: Can be deployed on isolated enterprise networks without external internet dependency.

---

## 🌐 Netlify Deployment

This repository includes a pre-configured `netlify.toml` file.

To deploy on Netlify:
1. Connect this repository to your Netlify account.
2. Set Build Command: `npm run build`
3. Set Publish Directory: `dist`
4. Deploy site.

---

© Enosis Group. All rights reserved. FortiGate and FortiOS are registered trademarks of Fortinet, Inc.
