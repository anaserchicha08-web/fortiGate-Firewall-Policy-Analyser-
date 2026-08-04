import React, { useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import { 
  Upload, 
  FileCheck, 
  Search, 
  Filter, 
  CheckSquare, 
  RefreshCw, 
  FileText, 
  Send, 
  AlertTriangle, 
  CheckCircle, 
  Info, 
  Trash2, 
  ShieldAlert, 
  X 
} from 'lucide-react';
import styles from './PolicyAnalyzer.module.css';

import { INITIAL_POLICIES, SAMPLE_FORTIGATE_CSV } from '../../data/mockPolicies';
import { parseFortiGateCSV } from '../../utils/csvParser';
import { generateAuditPdf } from '../../utils/pdfGenerator';

export const PolicyAnalyzer = () => {
  const [policies, setPolicies] = useState(INITIAL_POLICIES);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTab, setFilterTab] = useState('ALL'); // 'ALL', 'UNUSED', 'REMOVE', 'KEEP'
  const [isParsing, setIsParsing] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isDragOver, setIsDragOver] = useState(false);

  // Email Archive Modal state
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [archiveEmail, setArchiveEmail] = useState('security-archive@enosis.com');
  const [companyName, setCompanyName] = useState('Enosis Enterprise Systems');
  const [emailSuccessMessage, setEmailSuccessMessage] = useState(false);

  const fileInputRef = useRef(null);

  // Handle CSV file upload
  const handleFileUpload = async (file) => {
    if (!file) return;
    setIsParsing(true);
    try {
      const parsedData = await parseFortiGateCSV(file);
      setPolicies(parsedData);
      setSelectedIds([]);
    } catch (err) {
      alert(`Error parsing FortiGate CSV file: ${err.message}`);
    } finally {
      setIsParsing(false);
    }
  };

  // Load sample pre-configured CSV demo
  const handleLoadSampleCsv = async () => {
    setIsParsing(true);
    try {
      const parsedData = await parseFortiGateCSV(SAMPLE_FORTIGATE_CSV);
      setPolicies(parsedData);
      setSelectedIds([]);
    } catch (err) {
      alert(`Error loading sample CSV: ${err.message}`);
    } finally {
      setIsParsing(false);
    }
  };

  // Toggle individual recommendation toggle button
  const handleToggleRecommendation = (id, newRec) => {
    setPolicies(prev => prev.map(p => p.id === id ? { ...p, recommendation: newRec } : p));
  };

  // Select all 0-traffic 90+ days rules for removal
  const handleSelectAllUnusedForRemoval = () => {
    setPolicies(prev => prev.map(p => {
      if (p.lastUsedDays >= 90 || p.hitCount === 0) {
        return { ...p, recommendation: 'REMOVE' };
      }
      return p;
    }));
  };

  // Reset all recommendations to AI initial analysis
  const handleResetSelections = () => {
    setPolicies(prev => prev.map(p => ({
      ...p,
      recommendation: (p.lastUsedDays >= 90 || p.hitCount === 0) ? 'REMOVE' : 'KEEP'
    })));
  };

  // Handle PDF Export
  const handleExportPdf = () => {
    generateAuditPdf(policies, { company: companyName });
    // Trigger celebratory confetti effect
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  // Filtered policies based on search and tab selection
  const filteredPolicies = policies.filter(p => {
    const matchesSearch = 
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.srcAddr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.dstAddr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.service.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;

    if (filterTab === 'UNUSED') return p.lastUsedDays >= 90 || p.hitCount === 0;
    if (filterTab === 'REMOVE') return p.recommendation === 'REMOVE';
    if (filterTab === 'KEEP') return p.recommendation === 'KEEP';

    return true;
  });

  // Calculate statistics
  const totalCount = policies.length;
  const unusedCount = policies.filter(p => p.lastUsedDays >= 90 || p.hitCount === 0).length;
  const removeCount = policies.filter(p => p.recommendation === 'REMOVE').length;
  const keepCount = policies.filter(p => p.recommendation === 'KEEP').length;
  const attackSurfaceReduction = totalCount > 0 ? Math.round((removeCount / totalCount) * 100) : 0;

  return (
    <section id="analyzer" className={`${styles.analyzerSection} section-container`}>
      <div className="section-header-tag">
        <ShieldAlert size={14} /> Interactive Live AI Module
      </div>
      
      <h2 className="section-title">
        FortiGate Policy Analyzer & Report Generator
      </h2>
      
      <p className="section-subtitle">
        Upload your exported FortiGate Firewall policy CSV file below or load the pre-configured sample export to instantly diagnose 0-traffic policies in the last 90+ days.
      </p>

      {/* CSV Drag & Drop Uploader */}
      <div 
        className={`${styles.uploadContainer} ${isDragOver ? styles.uploadDragOver : ''}`}
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragOver(false);
          if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileUpload(e.dataTransfer.files[0]);
          }
        }}
        onClick={() => fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          accept=".csv"
          className={styles.fileInputHidden}
          onChange={(e) => e.target.files && handleFileUpload(e.target.files[0])}
        />
        
        <div className={styles.uploadIconCircle}>
          <Upload size={32} />
        </div>
        
        <div className={styles.uploadTitle}>
          {isParsing ? 'Parsing FortiGate Policy Export...' : 'Drop FortiGate Policy CSV File Here'}
        </div>
        
        <div className={styles.uploadDesc}>
          Export your firewall policy table directly from FortiGate (System → Policy & Objects → Firewall Policy → Export CSV). 
          100% processed client-side.
        </div>

        <div className={styles.uploadActions} onClick={(e) => e.stopPropagation()}>
          <button className={styles.uploadBtn} onClick={() => fileInputRef.current?.click()}>
            <FileText size={16} /> Choose CSV File
          </button>
          
          <button className={styles.demoBtn} onClick={handleLoadSampleCsv}>
            <FileCheck size={16} /> Load Demo FortiGate Export
          </button>
        </div>
      </div>

      {/* Audit Summary Diagnostic Bar */}
      <div className={styles.statsRow}>
        <div className={styles.statBox}>
          <div className={styles.statBoxTitle}>Total Scanned Rules</div>
          <div className={styles.statBoxVal}>{totalCount}</div>
        </div>

        <div className={`${styles.statBox} ${styles.statBoxDanger}`}>
          <div className={styles.statBoxTitle}>0 Traffic (90+ Days)</div>
          <div className={styles.statBoxVal}>{unusedCount}</div>
        </div>

        <div className={`${styles.statBox} ${styles.statBoxDanger}`}>
          <div className={styles.statBoxTitle}>Flagged for Removal</div>
          <div className={styles.statBoxVal}>{removeCount}</div>
        </div>

        <div className={`${styles.statBox} ${styles.statBoxSuccess}`}>
          <div className={styles.statBoxTitle}>Policies Retained</div>
          <div className={styles.statBoxVal}>{keepCount}</div>
        </div>

        <div className={`${styles.statBox} ${styles.statBoxForest}`}>
          <div className={styles.statBoxTitle}>Attack Surface Reduction</div>
          <div className={styles.statBoxVal}>{attackSurfaceReduction}%</div>
        </div>
      </div>

      {/* Controls & Filter Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={16} color="#64748B" />
          <input 
            type="text" 
            placeholder="Search Policy ID, Name, IP, Service..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.filterTabs}>
          <button 
            className={`${styles.tabBtn} ${filterTab === 'ALL' ? styles.tabBtnActive : ''}`}
            onClick={() => setFilterTab('ALL')}
          >
            All ({totalCount})
          </button>
          <button 
            className={`${styles.tabBtn} ${filterTab === 'UNUSED' ? styles.tabBtnActive : ''}`}
            onClick={() => setFilterTab('UNUSED')}
          >
            0 Traffic (90+ Days) ({unusedCount})
          </button>
          <button 
            className={`${styles.tabBtn} ${filterTab === 'REMOVE' ? styles.tabBtnActive : ''}`}
            onClick={() => setFilterTab('REMOVE')}
          >
            ToRemove ({removeCount})
          </button>
          <button 
            className={`${styles.tabBtn} ${filterTab === 'KEEP' ? styles.tabBtnActive : ''}`}
            onClick={() => setFilterTab('KEEP')}
          >
            Retained ({keepCount})
          </button>
        </div>

        <div className={styles.actionButtonGroup}>
          <button className={`${styles.btnSm} ${styles.btnDangerSm}`} onClick={handleSelectAllUnusedForRemoval}>
            <Trash2 size={14} /> Mark 0-Traffic for Removal
          </button>
          <button className={styles.btnSm} onClick={handleResetSelections}>
            <RefreshCw size={14} /> Reset
          </button>
        </div>
      </div>

      {/* Policy Data Table */}
      <div className={styles.tableWrapper}>
        <table className={styles.policyTable}>
          <thead>
            <tr>
              <th>Policy ID</th>
              <th>Policy Name</th>
              <th>Source → Destination</th>
              <th>Service</th>
              <th>Traffic / Bytes</th>
              <th>Days Inactive</th>
              <th>Status</th>
              <th>AI Diagnostic Rationale</th>
              <th>Admin Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredPolicies.length === 0 ? (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center', padding: '3rem', color: '#64748B' }}>
                  No firewall policies match the selected filter criteria.
                </td>
              </tr>
            ) : (
              filteredPolicies.map((p) => {
                const isRemove = p.recommendation === 'REMOVE';
                const isUnused = p.bytes === 0 || p.lastUsedDays >= 90 || p.hitCount === 0;

                return (
                  <tr key={p.id} className={isRemove ? styles.rowRemove : styles.rowKeep}>
                    <td>
                      <span className={styles.policyIdBadge}>#{p.id}</span>
                    </td>
                    <td>
                      <div className={styles.policyName}>{p.name}</div>
                      <span className={styles.interfaceTag}>{p.srcIf} → {p.dstIf}</span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', maxWidth: '200px', wordBreak: 'break-word' }}>
                      <div>Src: {p.srcAddr}</div>
                      <div>Dst: {p.dstAddr}</div>
                    </td>
                    <td>
                      <span style={{ fontWeight: 600 }}>{p.service}</span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                      {p.formattedBytes || (p.bytes > 0 ? (p.bytes.toLocaleString() + ' B') : '0 B')}
                    </td>
                    <td>
                      <span style={{ 
                        fontFamily: 'var(--font-mono)', 
                        color: isUnused ? '#EF4444' : '#10B981', 
                        fontWeight: 700 
                      }}>
                        {p.lastUsedDays}d
                      </span>
                    </td>
                    <td>
                      {isUnused ? (
                        <span className={styles.badgeUnused}>
                          <AlertTriangle size={12} /> 0 Traffic (90+ Days)
                        </span>
                      ) : (
                        <span className={styles.badgeActive}>
                          <CheckCircle size={12} /> Active Policy
                        </span>
                      )}
                    </td>
                    <td style={{ fontSize: '0.8rem', color: '#475569', maxWidth: '280px' }}>
                      {p.aiAssessment}
                    </td>
                    <td>
                      <div className={styles.actionToggleGroup}>
                        <button 
                          className={`${styles.toggleBtn} ${isRemove ? styles.toggleBtnRemoveActive : ''}`}
                          onClick={() => handleToggleRecommendation(p.id, 'REMOVE')}
                        >
                          REMOVE
                        </button>
                        <button 
                          className={`${styles.toggleBtn} ${!isRemove ? styles.toggleBtnKeepActive : ''}`}
                          onClick={() => handleToggleRecommendation(p.id, 'KEEP')}
                        >
                          KEEP
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Export & Archive Footer Bar */}
      <div className={styles.exportFooter}>
        <div className={styles.exportInfo}>
          <FileText size={28} className={styles.exportIcon} />
          <div>
            <div className={styles.exportTitle}>Generate Executive FortiGate Remediation Report</div>
            <div className={styles.exportSubtitle}>
              Export audit results as a signed PDF document or dispatch notification to your security archive repository.
            </div>
          </div>
        </div>

        <div className={styles.exportBtns}>
          <button className={styles.pdfBtn} onClick={handleExportPdf}>
            <FileText size={18} />
            <span>Generate Audit PDF Report</span>
          </button>

          <button className={styles.emailBtn} onClick={() => setIsEmailModalOpen(true)}>
            <Send size={16} />
            <span>Dispatch to Archive</span>
          </button>
        </div>
      </div>

      {/* Archive Modal */}
      {isEmailModalOpen && (
        <div className={styles.modalBackdrop} onClick={() => setIsEmailModalOpen(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalCloseBtn} onClick={() => setIsEmailModalOpen(false)}>
              <X size={20} />
            </button>

            <h3 className={styles.modalTitle}>Dispatch Audit Report to Security Archive</h3>
            <p className={styles.modalText}>
              Send the completed FortiGate Policy Remediation Audit directly to your compliance archiving inbox or SIEM logger.
            </p>

            {emailSuccessMessage ? (
              <div style={{ 
                background: '#ECFDF5', 
                border: '1px solid #A7F3D0', 
                padding: '1.25rem', 
                borderRadius: '8px', 
                color: '#064E3B',
                textAlign: 'center',
                marginBottom: '1rem'
              }}>
                <CheckCircle size={32} style={{ margin: '0 auto 0.5rem auto' }} />
                <div style={{ fontWeight: 700, fontSize: '1rem' }}>Report Dispatched Successfully!</div>
                <div style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>
                  Confirmation sent to <strong>{archiveEmail}</strong>.
                </div>
              </div>
            ) : (
              <>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Organization Name</label>
                  <input 
                    type="text" 
                    className={styles.formInput} 
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Archive / SecOps Email Address</label>
                  <input 
                    type="email" 
                    className={styles.formInput} 
                    value={archiveEmail}
                    onChange={(e) => setArchiveEmail(e.target.value)}
                  />
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                  <button 
                    className={styles.pdfBtn}
                    style={{ flex: 1, justifyContent: 'center' }}
                    onClick={() => {
                      setEmailSuccessMessage(true);
                      setTimeout(() => {
                        setEmailSuccessMessage(false);
                        setIsEmailModalOpen(false);
                      }, 2500);
                    }}
                  >
                    <Send size={16} /> Send Archive Dispatch
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
