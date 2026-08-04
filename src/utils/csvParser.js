import Papa from 'papaparse';

/**
 * Converts human readable bytes strings (e.g. "0 B", "120.28 MB", "13.16 GB", "2.82 GB") to numeric bytes
 * @param {string} byteStr 
 * @returns {number}
 */
export const parseByteString = (byteStr) => {
  if (!byteStr || typeof byteStr !== 'string') return 0;
  const cleaned = byteStr.trim().toUpperCase();
  if (cleaned === '0 B' || cleaned === '0' || cleaned === '0B') return 0;

  const match = cleaned.match(/^([0-9.,]+)\s*([KMGTP]?B?)$/);
  if (!match) return parseFloat(cleaned.replace(/,/g, '')) || 0;

  const value = parseFloat(match[1].replace(/,/g, '')) || 0;
  const unit = match[2];

  switch (unit) {
    case 'TB': return Math.round(value * 1024 * 1024 * 1024 * 1024);
    case 'GB': return Math.round(value * 1024 * 1024 * 1024);
    case 'MB': return Math.round(value * 1024 * 1024);
    case 'KB': return Math.round(value * 1024);
    default: return Math.round(value);
  }
};

/**
 * Formats numeric bytes into clean human readable string
 * @param {number} bytes 
 * @returns {string}
 */
export const formatByteString = (bytes) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * Parses FortiGate Firewall Policy CSV exports (supports both standard exports and interface-pair sectioned exports)
 * @param {string|File} input 
 * @returns {Promise<Array>}
 */
export const parseFortiGateCSV = (input) => {
  return new Promise((resolve, reject) => {
    const processData = (results) => {
      if (!results.data || results.data.length === 0) {
        reject(new Error('CSV file appears to be empty or unreadable.'));
        return;
      }

      const rows = results.data;
      const parsed = [];

      let currentSrcIf = 'port1 (WAN)';
      let currentDstIf = 'port2 (LAN)';

      rows.forEach((row, idx) => {
        if (!row) return;

        // Check if this row is a section header row like ["Best profile,WAN"] or {"Policy": "Best profile,WAN"}
        const rowKeys = Object.keys(row);
        
        // Handle section header in first column or object
        const firstVal = (row[rowKeys[0]] || '').trim();
        
        // Pattern like "DMZ,lan" or "Best profile,WAN"
        if (firstVal.includes(',') && !firstVal.includes('(') && rowKeys.length <= 3 && !row['Action']) {
          const parts = firstVal.split(',').map(s => s.trim().replace(/^"|"$/g, ''));
          if (parts.length >= 2) {
            currentSrcIf = parts[0];
            currentDstIf = parts[1];
          }
          return;
        }

        // Flexible key matching helper
        const getVal = (possibleKeys, defaultVal = '') => {
          for (const k of possibleKeys) {
            const matchedKey = Object.keys(row).find(
              key => key.trim().toLowerCase() === k.toLowerCase()
            );
            if (matchedKey && row[matchedKey] !== undefined && row[matchedKey] !== null) {
              const val = String(row[matchedKey]).trim();
              if (val !== '') return val;
            }
          }
          return defaultVal;
        };

        // Extract policy field (e.g. "BEST PROFILE (188)" or "sap to eleder (144)" or separate Policy ID / Name)
        const policyRaw = getVal(['Policy', 'Policy Name', 'Name', 'policyid'], '');
        let id = getVal(['Policy ID', 'ID', 'policyid', '#'], '');
        let name = policyRaw;

        if (policyRaw) {
          const matchId = policyRaw.match(/^(.*?)\s*\((\d+)\)$/);
          if (matchId) {
            name = matchId[1].trim();
            id = matchId[2].trim();
          }
        }

        if (!id) id = `${idx + 100}`;
        if (!name) name = `Rule-${id}`;

        // Interfaces
        const srcIf = getVal(['Source Interface', 'srcintf', 'Incoming Interface'], currentSrcIf);
        const dstIf = getVal(['Destination Interface', 'dstintf', 'Outgoing Interface'], currentDstIf);

        // Clean up multi-line address/service text
        const cleanMultiLine = (text) => text.replace(/[\r\n]+/g, ', ').replace(/\s+/g, ' ').trim();

        const srcAddr = cleanMultiLine(getVal(['Source', 'Source Address', 'srcaddr'], 'all'));
        const dstAddr = cleanMultiLine(getVal(['Destination', 'Destination Address', 'dstaddr'], 'all'));
        const service = cleanMultiLine(getVal(['Service', 'service'], 'ALL'));
        const action = getVal(['Action', 'action'], 'ACCEPT').toUpperCase();

        // Traffic / Bytes parsing
        const rawBytes = getVal(['Bytes', 'bytes', 'Traffic', 'Traffic (Bytes)'], '0 B');
        const numericBytes = parseByteString(rawBytes);
        
        const rawHitCount = getVal(['Hit Count', 'hit_count', 'packets', 'Hits'], '');
        let hitCount = parseInt(rawHitCount.replace(/,/g, ''), 10);
        if (isNaN(hitCount)) {
          hitCount = numericBytes > 0 ? Math.round(numericBytes / 1200) : 0;
        }

        const rawDays = getVal(['Last Used (Days)', 'last_used_days', 'Inactive Days'], '');
        let lastUsedDays = parseInt(rawDays, 10);
        if (isNaN(lastUsedDays)) {
          lastUsedDays = (numericBytes === 0 && hitCount === 0) ? 120 : 2;
        }

        // 0-Traffic / Unused 90+ Days Detection Rule
        const isUnused = numericBytes === 0 || hitCount === 0 || lastUsedDays >= 90;
        const status = isUnused ? 'Unused (90+ Days)' : 'Active';

        let aiAssessment = getVal(['AI Assessment', 'ai_assessment'], '');
        if (!aiAssessment) {
          if (numericBytes === 0) {
            aiAssessment = `Zero traffic recorded (0 B). High priority policy cleanup candidate to eliminate unused firewall exposure.`;
          } else if (isUnused) {
            aiAssessment = `Zero traffic recorded in ${lastUsedDays} days. Recommended candidate for policy removal.`;
          } else {
            aiAssessment = `Active policy transmitting regular traffic (${formatByteString(numericBytes)}). Retention recommended.`;
          }
        }

        parsed.push({
          id,
          name,
          srcIf,
          dstIf,
          srcAddr,
          dstAddr,
          service,
          action,
          hitCount,
          bytes: numericBytes,
          formattedBytes: formatByteString(numericBytes),
          lastUsedDays,
          status,
          aiAssessment,
          recommendation: isUnused ? 'REMOVE' : 'KEEP'
        });
      });

      resolve(parsed);
    };

    const parseOptions = {
      header: true,
      skipEmptyLines: true,
      relaxColumnCount: true,
      complete: processData,
      error: (err) => reject(err)
    };

    if (typeof input === 'string') {
      Papa.parse(input, parseOptions);
    } else {
      Papa.parse(input, parseOptions);
    }
  });
};
