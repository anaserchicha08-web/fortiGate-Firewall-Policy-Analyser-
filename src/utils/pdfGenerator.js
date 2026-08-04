import jsPDF from 'jspdf';
import 'jspdf-autotable';

/**
 * Generates an executive PDF Audit Report for Enosis FortiGate Firewall Policy Analysis
 * @param {Array} policies Full list of policies analyzed
 * @param {Object} metadata Audit metadata (admin name, company, notes)
 */
export const generateAuditPdf = (policies, metadata = {}) => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const totalPolicies = policies.length;
  const toRemove = policies.filter(p => p.recommendation === 'REMOVE');
  const toKeep = policies.filter(p => p.recommendation === 'KEEP');
  const toArchive = policies.filter(p => p.recommendation === 'ARCHIVE');
  const unused90Days = policies.filter(p => p.lastUsedDays >= 90 || p.hitCount === 0);

  // --- BRAND HEADER ---
  // Forest Header Bar
  doc.setFillColor(6, 78, 59); // #064E3B
  doc.rect(0, 0, 210, 24, 'F');

  // Emerald Accent Line
  doc.setFillColor(16, 185, 129); // #10B981
  doc.rect(0, 24, 210, 2, 'F');

  // Title Text
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('ENOSIS', 14, 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('FortiGate Firewall AI Policy Audit Report', 45, 15);

  doc.setFontSize(9);
  doc.text(`Generated: ${currentDate}`, 155, 15);

  // --- DOCUMENT METADATA ---
  let currentY = 36;

  doc.setTextColor(15, 23, 42); // #0F172A
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('Executive Firewall Policy Remediation Plan', 14, currentY);

  currentY += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text(`Organization: ${metadata.company || 'Enterprise Security Operations'} | Target Firewall: FortiGate Cluster-01`, 14, currentY);

  currentY += 10;

  // --- AUDIT METRICS SUMMARY BOX ---
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(14, currentY, 182, 24, 2, 2, 'FD');

  // Stat 1: Total Scanned
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(6, 78, 59);
  doc.text(String(totalPolicies), 25, currentY + 12);
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('Total Policies Scanned', 25, currentY + 18);

  // Stat 2: 0 Traffic (90+ Days)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(239, 68, 68); // Red
  doc.text(String(unused90Days.length), 75, currentY + 12);
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('0 Traffic (90+ Days)', 75, currentY + 18);

  // Stat 3: Marked for Removal
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(239, 68, 68);
  doc.text(String(toRemove.length), 125, currentY + 12);
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('Scheduled for Removal', 125, currentY + 18);

  // Stat 4: Marked for Retention
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(16, 185, 129); // Emerald
  doc.text(String(toKeep.length), 170, currentY + 12);
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('Policies Retained', 170, currentY + 18);

  currentY += 32;

  // --- SECTION: POLICIES SCHEDULED FOR REMOVAL ---
  if (toRemove.length > 0) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(185, 28, 28);
    doc.text(`1. Policies Flagged for Removal (${toRemove.length} Rules)`, 14, currentY);

    currentY += 4;

    const removeTableData = toRemove.map(p => [
      p.id,
      p.name,
      `${p.srcIf} → ${p.dstIf}`,
      p.service,
      p.formattedBytes || (p.bytes > 0 ? `${p.bytes.toLocaleString()} B` : '0 B'),
      `${p.lastUsedDays} Days`,
      p.aiAssessment
    ]);

    doc.autoTable({
      startY: currentY,
      head: [['ID', 'Name', 'Traffic Route', 'Service', 'Bytes', 'Inactive', 'AI Risk Assessment']],
      body: removeTableData,
      theme: 'grid',
      headStyles: {
        fillColor: [239, 68, 68],
        textColor: 255,
        fontSize: 8,
        fontStyle: 'bold',
        halign: 'left'
      },
      bodyStyles: {
        fontSize: 8,
        textColor: [15, 23, 42]
      },
      columnStyles: {
        0: { cellWidth: 15 },
        1: { cellWidth: 32 },
        2: { cellWidth: 35 },
        3: { cellWidth: 20 },
        4: { cellWidth: 15 },
        5: { cellWidth: 18 },
        6: { cellWidth: 47 }
      },
      margin: { left: 14, right: 14 }
    });

    currentY = doc.lastAutoTable.finalY + 10;
  }

  // --- SECTION: POLICIES RETAINED (KEEP) ---
  if (toKeep.length > 0) {
    if (currentY > 230) {
      doc.addPage();
      currentY = 20;
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(6, 78, 59);
    doc.text(`2. Active Policies Retained (${toKeep.length} Rules)`, 14, currentY);

    currentY += 4;

    const keepTableData = toKeep.map(p => [
      p.id,
      p.name,
      `${p.srcIf} → ${p.dstIf}`,
      p.service,
      p.hitCount.toLocaleString(),
      `${p.lastUsedDays} Days`,
      'Active / Approved'
    ]);

    doc.autoTable({
      startY: currentY,
      head: [['ID', 'Name', 'Traffic Route', 'Service', 'Hits', 'Inactive', 'Status']],
      body: keepTableData,
      theme: 'grid',
      headStyles: {
        fillColor: [6, 78, 59],
        textColor: 255,
        fontSize: 8,
        fontStyle: 'bold',
        halign: 'left'
      },
      bodyStyles: {
        fontSize: 8,
        textColor: [15, 23, 42]
      },
      columnStyles: {
        0: { cellWidth: 15 },
        1: { cellWidth: 35 },
        2: { cellWidth: 40 },
        3: { cellWidth: 25 },
        4: { cellWidth: 20 },
        5: { cellWidth: 20 },
        6: { cellWidth: 27 }
      },
      margin: { left: 14, right: 14 }
    });

    currentY = doc.lastAutoTable.finalY + 12;
  }

  // --- COMPLIANCE SIGN-OFF FOOTER ---
  if (currentY > 240) {
    doc.addPage();
    currentY = 20;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text('Authorization & Audit Sign-off', 14, currentY);

  currentY += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('This report was generated using Enosis FortiGate Firewall AI Policy Agent. Policy modifications should be verified in staging before applying CLI removal script.', 14, currentY, { maxWidth: 180 });

  currentY += 14;

  // Signature boxes
  doc.setDrawColor(203, 213, 225);
  doc.line(14, currentY, 84, currentY);
  doc.line(110, currentY, 180, currentY);

  currentY += 4;
  doc.text('Lead Security Engineer Signature', 14, currentY);
  doc.text('CISO / IT Audit Approval', 110, currentY);

  // Save the PDF
  const filename = `Enosis_FortiGate_Audit_Report_${new Date().toISOString().slice(0, 10)}.pdf`;
  doc.save(filename);
};
