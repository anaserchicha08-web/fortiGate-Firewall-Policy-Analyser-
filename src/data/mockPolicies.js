// Pre-configured mock data representing authentic FortiGate firewall policy CSV export
export const SAMPLE_FORTIGATE_CSV = `Policy ID,Name,Source Interface,Destination Interface,Source Address,Destination Address,Service,Action,Hit Count,Bytes,Last Used (Days),Status,AI Assessment
101,Allow-HQ-Web,port1 (WAN),port2 (DMZ),10.100.0.0/16,192.168.10.50,HTTP/HTTPS,ACCEPT,852040,489201100,1,Active,Optimal
102,Legacy-VPN-Subnet,port1 (WAN),port3 (Internal),192.168.99.0/24,10.200.5.0/24,ANY,ACCEPT,0,0,124,Unused (90+ Days),0 Traffic in 124 days. High security risk.
103,Dev-Cluster-Testing,port4 (Dev),port2 (DMZ),10.40.12.0/24,192.168.10.90,SSH/TCP 8080,ACCEPT,0,0,180,Unused (90+ Days),Decommissioned dev environment rule.
104,Partner-SFTP-Bridge,port1 (WAN),port5 (Partner),203.0.113.45/32,172.16.4.12/32,SFTP,ACCEPT,1420,1240500,12,Active,Regular Traffic
105,Old-MailServer-Relay,port1 (WAN),port2 (DMZ),0.0.0.0/0,192.168.10.15,SMTP,ACCEPT,0,0,210,Unused (90+ Days),Server migrated to cloud. Policy abandoned.
106,Prod-Database-Access,port3 (Internal),port6 (DB),10.100.20.0/24,10.50.0.100/32,MySQL,ACCEPT,452109,2984011290,0,Active,Optimal
107,Temp-Vendor-Support,port1 (WAN),port3 (Internal),198.51.100.88/32,10.100.4.55/32,RDP,ACCEPT,0,0,95,Unused (90+ Days),Expired vendor access rule.
108,Branch-Office-Tunnel,ipsec-vpn,port3 (Internal),10.20.0.0/16,10.100.0.0/16,ALL,ACCEPT,9850,95104000,2,Active,Regular Traffic
109,Deprecated-IoT-Range,port7 (IoT),port1 (WAN),172.30.0.0/22,0.0.0.0/0,ANY,DENY,0,0,310,Unused (90+ Days),Redundant deny rule superseded by Rule 1.
110,DNS-Outbound-Resolver,port3 (Internal),port1 (WAN),10.100.0.0/16,8.8.8.8/32,DNS,ACCEPT,998502,48920194,0,Active,Optimal
111,Staging-K8s-Ingress,port1 (WAN),port4 (Dev),0.0.0.0/0,10.40.50.0/24,KUBE-API,ACCEPT,0,0,108,Unused (90+ Days),Inactive staging ingress endpoint.
112,SecOps-SIEM-Syslog,port3 (Internal),port2 (DMZ),10.100.0.0/16,192.168.10.200,SYSLOG,ACCEPT,1205934,849201884,0,Active,Critical System Rule`;

export const INITIAL_POLICIES = [
  {
    id: '101',
    name: 'Allow-HQ-Web',
    srcIf: 'port1 (WAN)',
    dstIf: 'port2 (DMZ)',
    srcAddr: '10.100.0.0/16',
    dstAddr: '192.168.10.50',
    service: 'HTTP/HTTPS',
    action: 'ACCEPT',
    hitCount: 852040,
    bytes: 489201100,
    lastUsedDays: 1,
    status: 'Active',
    aiAssessment: 'Optimal production policy with consistent traffic.',
    recommendation: 'KEEP'
  },
  {
    id: '102',
    name: 'Legacy-VPN-Subnet',
    srcIf: 'port1 (WAN)',
    dstIf: 'port3 (Internal)',
    srcAddr: '192.168.99.0/24',
    dstAddr: '10.200.5.0/24',
    service: 'ANY',
    action: 'ACCEPT',
    hitCount: 0,
    bytes: 0,
    lastUsedDays: 124,
    status: 'Unused (90+ Days)',
    aiAssessment: 'Zero traffic detected over 124 days. High risk exposure for unmonitored WAN access.',
    recommendation: 'REMOVE'
  },
  {
    id: '103',
    name: 'Dev-Cluster-Testing',
    srcIf: 'port4 (Dev)',
    dstIf: 'port2 (DMZ)',
    srcAddr: '10.40.12.0/24',
    dstAddr: '192.168.10.90',
    service: 'SSH/TCP 8080',
    action: 'ACCEPT',
    hitCount: 0,
    bytes: 0,
    lastUsedDays: 180,
    status: 'Unused (90+ Days)',
    aiAssessment: 'Decommissioned development testing rule. 0 traffic recorded for 180 days.',
    recommendation: 'REMOVE'
  },
  {
    id: '104',
    name: 'Partner-SFTP-Bridge',
    srcIf: 'port1 (WAN)',
    dstIf: 'port5 (Partner)',
    srcAddr: '203.0.113.45/32',
    dstAddr: '172.16.4.12/32',
    service: 'SFTP',
    action: 'ACCEPT',
    hitCount: 1420,
    bytes: 1240500,
    lastUsedDays: 12,
    status: 'Active',
    aiAssessment: 'Active partner integration endpoint with restricted IP pairing.',
    recommendation: 'KEEP'
  },
  {
    id: '105',
    name: 'Old-MailServer-Relay',
    srcIf: 'port1 (WAN)',
    dstIf: 'port2 (DMZ)',
    srcAddr: '0.0.0.0/0',
    dstAddr: '192.168.10.15',
    service: 'SMTP',
    action: 'ACCEPT',
    hitCount: 0,
    bytes: 0,
    lastUsedDays: 210,
    status: 'Unused (90+ Days)',
    aiAssessment: 'Server migrated to Microsoft 365 cloud relay. On-prem policy abandoned.',
    recommendation: 'REMOVE'
  },
  {
    id: '106',
    name: 'Prod-Database-Access',
    srcIf: 'port3 (Internal)',
    dstIf: 'port6 (DB)',
    srcAddr: '10.100.20.0/24',
    dstAddr: '10.50.0.100/32',
    service: 'MySQL',
    action: 'ACCEPT',
    hitCount: 452109,
    bytes: 2984011290,
    lastUsedDays: 0,
    status: 'Active',
    aiAssessment: 'Core production database connection. Critical business policy.',
    recommendation: 'KEEP'
  },
  {
    id: '107',
    name: 'Temp-Vendor-Support',
    srcIf: 'port1 (WAN)',
    dstIf: 'port3 (Internal)',
    srcAddr: '198.51.100.88/32',
    dstAddr: '10.100.4.55/32',
    service: 'RDP',
    action: 'ACCEPT',
    hitCount: 0,
    bytes: 0,
    lastUsedDays: 95,
    status: 'Unused (90+ Days)',
    aiAssessment: 'Temporary vendor access window closed. High priority candidate for deletion.',
    recommendation: 'REMOVE'
  },
  {
    id: '108',
    name: 'Branch-Office-Tunnel',
    srcIf: 'ipsec-vpn',
    dstIf: 'port3 (Internal)',
    srcAddr: '10.20.0.0/16',
    dstAddr: '10.100.0.0/16',
    service: 'ALL',
    action: 'ACCEPT',
    hitCount: 9850,
    bytes: 95104000,
    lastUsedDays: 2,
    status: 'Active',
    aiAssessment: 'Active site-to-site IPsec tunnel policy.',
    recommendation: 'KEEP'
  },
  {
    id: '109',
    name: 'Deprecated-IoT-Range',
    srcIf: 'port7 (IoT)',
    dstIf: 'port1 (WAN)',
    srcAddr: '172.30.0.0/22',
    dstAddr: '0.0.0.0/0',
    service: 'ANY',
    action: 'DENY',
    hitCount: 0,
    bytes: 0,
    lastUsedDays: 310,
    status: 'Unused (90+ Days)',
    aiAssessment: 'Redundant explicit deny rule superseded by FortiGate default implicit deny.',
    recommendation: 'REMOVE'
  },
  {
    id: '110',
    name: 'DNS-Outbound-Resolver',
    srcIf: 'port3 (Internal)',
    dstIf: 'port1 (WAN)',
    srcAddr: '10.100.0.0/16',
    dstAddr: '8.8.8.8/32',
    service: 'DNS',
    action: 'ACCEPT',
    hitCount: 998502,
    bytes: 48920194,
    lastUsedDays: 0,
    status: 'Active',
    aiAssessment: 'Active outbound DNS request handler.',
    recommendation: 'KEEP'
  },
  {
    id: '111',
    name: 'Staging-K8s-Ingress',
    srcIf: 'port1 (WAN)',
    dstIf: 'port4 (Dev)',
    srcAddr: '0.0.0.0/0',
    dstAddr: '10.40.50.0/24',
    service: 'KUBE-API',
    action: 'ACCEPT',
    hitCount: 0,
    bytes: 0,
    lastUsedDays: 108,
    status: 'Unused (90+ Days)',
    aiAssessment: 'Staging cluster endpoint decommissioned 3+ months ago.',
    recommendation: 'REMOVE'
  },
  {
    id: '112',
    name: 'SecOps-SIEM-Syslog',
    srcIf: 'port3 (Internal)',
    dstIf: 'port2 (DMZ)',
    srcAddr: '10.100.0.0/16',
    dstAddr: '192.168.10.200',
    service: 'SYSLOG',
    action: 'ACCEPT',
    hitCount: 1205934,
    bytes: 849201884,
    lastUsedDays: 0,
    status: 'Active',
    aiAssessment: 'High-volume SIEM security log telemetry connection.',
    recommendation: 'KEEP'
  }
];
