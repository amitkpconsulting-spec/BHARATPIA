import { ControlMasterItem } from '../types';

export const RISK_DOMAINS = [
  { id: 1, name: 'DPO & Organizational Governance', ref: 'DPDPA Sec. 10', icon: 'ShieldCheck' },
  { id: 2, name: 'Notice & Consent Architecture', ref: 'DPDPA Sec. 5 & 6', icon: 'FileText' },
  { id: 3, name: 'Data Principal Rights Management', ref: 'DPDPA Sec. 11-14', icon: 'Users' },
  { id: 4, name: 'Data Protection Impact Assessment (DPIA)', ref: 'DPDPA Sec. 10(1)', icon: 'Scale' },
  { id: 5, name: "Children's Data & Minors Safeguards", ref: 'DPDPA Sec. 9', icon: 'UserCheck' },
  { id: 6, name: 'Data Retention, Archival & Purging', ref: 'DPDPA Sec. 8(7)', icon: 'Database' },
  { id: 7, name: 'Cloud Security, KMS Encryption & Storage', ref: 'DPDPA Sec. 8(5)', icon: 'Lock' },
  { id: 8, name: 'Data Breach Incident Management (DPBI)', ref: 'DPDPA Sec. 8(6)', icon: 'AlertTriangle' },
  { id: 9, name: 'Processor & Vendor Risk Management', ref: 'DPDPA Sec. 8(2)', icon: 'Network' },
  { id: 10, name: 'ISO/IEC 42001 AI Governance & Risk Controls', ref: 'ISO/IEC 42001:2023 & DPDPA', icon: 'Cpu' }
];

export const CONTROLS_MASTER: ControlMasterItem[] = [
  // Category 1: DPO & Organizational Governance (Sec. 10 & ISO 27701 PIMS)
  {
    controlId: 1,
    categoryId: 1,
    categoryName: 'DPO & Organizational Governance',
    title: 'Formal Data Protection Officer (DPO) Appointment',
    description: 'Designation of a qualified DPO based in India with published contact details for Data Principal communications under DPDPA & ISO 27701.',
    statutoryRef: 'DPDPA Sec. 10(2)(a)',
    maxScore: 2,
    isoMapping: 'ISO 27701 5.2.1 / ISO 27001 A.5.2',
    gdprMapping: 'GDPR Art. 37'
  },
  {
    controlId: 2,
    categoryId: 1,
    categoryName: 'DPO & Organizational Governance',
    title: 'Independent Privacy Office Budget & Reporting Line',
    description: 'Direct reporting line to the Board of Directors and independent budget for privacy audits and toolings.',
    statutoryRef: 'DPDPA Sec. 10(2)(b)',
    maxScore: 2,
    isoMapping: 'ISO 27701 5.2.4 / ISO 27001 A.5.4',
    gdprMapping: 'GDPR Art. 38'
  },
  {
    controlId: 3,
    categoryId: 1,
    categoryName: 'DPO & Organizational Governance',
    title: 'Data Inventory & RoPA (Record of Processing Activities)',
    description: 'Maintained enterprise catalog of personal data elements, data flows, legal bases, and system owners.',
    statutoryRef: 'DPDPA Sec. 10 Rule 3',
    maxScore: 2,
    isoMapping: 'ISO 27701 5.3.1 PIMS RoPA',
    gdprMapping: 'GDPR Art. 30'
  },
  {
    controlId: 4,
    categoryId: 1,
    categoryName: 'DPO & Organizational Governance',
    title: 'Mandatory Privacy Training for All Operations Staff',
    description: 'Annual verifiable training on DPDPA and ISO 27701 obligations for employees handling personal data.',
    statutoryRef: 'DPDPA Sec. 8(1)',
    maxScore: 2,
    isoMapping: 'ISO 27701 5.2.2 PIMS Training',
    gdprMapping: 'GDPR Art. 39'
  },
  {
    controlId: 5,
    categoryId: 1,
    categoryName: 'DPO & Organizational Governance',
    title: 'Independent Periodic Privacy & PIMS Audits',
    description: 'Annual independent privacy audit conducted by an accredited third-party data auditor.',
    statutoryRef: 'DPDPA Sec. 10(2)(c)',
    maxScore: 2,
    isoMapping: 'ISO 27701 5.8.1 PIMS Audit',
    gdprMapping: 'GDPR Art. 58'
  },

  // Category 2: Notice & Consent Architecture (Sec. 5 & 6 & ISO 27701)
  {
    controlId: 6,
    categoryId: 2,
    categoryName: 'Notice & Consent Architecture',
    title: 'Itemized Notice in 22 Official Scheduled Languages',
    description: 'Clear itemized notice presented to Data Principals before or at the time of collecting personal data in Eighth Schedule languages.',
    statutoryRef: 'DPDPA Sec. 5(1) & 5(3)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.1 PIMS Notice',
    gdprMapping: 'GDPR Art. 13/14'
  },
  {
    controlId: 7,
    categoryId: 2,
    categoryName: 'Notice & Consent Architecture',
    title: 'Unbundled Affirmative Consent Mechanism',
    description: 'Explicit, unbundled opt-in checkboxes; prohibition of pre-ticked boxes or bundled terms & conditions.',
    statutoryRef: 'DPDPA Sec. 6(1)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.2 PIMS Consent',
    gdprMapping: 'GDPR Art. 7(1)'
  },
  {
    controlId: 8,
    categoryId: 2,
    categoryName: 'Notice & Consent Architecture',
    title: 'Frictionless Consent Withdrawal Workflow',
    description: 'Data Principals can withdraw consent as easily as it was given, triggering immediate processing halt.',
    statutoryRef: 'DPDPA Sec. 6(4)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.3 Withdrawal',
    gdprMapping: 'GDPR Art. 7(3)'
  },
  {
    controlId: 9,
    categoryId: 2,
    categoryName: 'Notice & Consent Architecture',
    title: 'Consent Manager (CM) API Integration',
    description: 'Interoperability with registered Consent Managers for centralized consent lifecycle management.',
    statutoryRef: 'DPDPA Sec. 6(7) & 6(8)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.4 CM Integration',
    gdprMapping: 'GDPR Art. 12'
  },
  {
    controlId: 10,
    categoryId: 2,
    categoryName: 'Notice & Consent Architecture',
    title: 'Cryptographic Consent Audit Logging',
    description: 'Immutable, timestamped logs capturing consent artifacts, notice versions, and withdrawal events.',
    statutoryRef: 'DPDPA Sec. 6(10)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.8 Consent Logs',
    gdprMapping: 'GDPR Art. 7(1)'
  },

  // Category 3: Data Principal Rights Management (Sec. 11–14 & ISO 27701)
  {
    controlId: 11,
    categoryId: 3,
    categoryName: 'Data Principal Rights Management',
    title: 'Right to Access Summary & Processing Entities',
    description: 'Automated portal enabling Data Principals to view processed data and identities of all shared third parties.',
    statutoryRef: 'DPDPA Sec. 11(1)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.3.1 Access Right',
    gdprMapping: 'GDPR Art. 15'
  },
  {
    controlId: 12,
    categoryId: 3,
    categoryName: 'Data Principal Rights Management',
    title: 'Right to Correction, Completion & Updating',
    description: 'Self-service interface allowing Data Principals to correct or complete inaccurate personal data.',
    statutoryRef: 'DPDPA Sec. 12(1)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.3.2 Correction Right',
    gdprMapping: 'GDPR Art. 16'
  },
  {
    controlId: 13,
    categoryId: 3,
    categoryName: 'Data Principal Rights Management',
    title: 'Right to Erasure & Purpose-Expiry Purging',
    description: 'Automated workflow executing data deletion upon consent withdrawal or fulfillment of specified purpose.',
    statutoryRef: 'DPDPA Sec. 12(2)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.3.3 Erasure Right',
    gdprMapping: 'GDPR Art. 17'
  },
  {
    controlId: 14,
    categoryId: 3,
    categoryName: 'Data Principal Rights Management',
    title: '72-Hour Grievance Redressal SLA Mechanism',
    description: 'Published grievance portal with SLA tracking to resolve Data Principal complaints within 72 hours.',
    statutoryRef: 'DPDPA Sec. 13(1)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.3.4 Grievance SLA',
    gdprMapping: 'GDPR Art. 12(3)'
  },
  {
    controlId: 15,
    categoryId: 3,
    categoryName: 'Data Principal Rights Management',
    title: 'Nomination Rights Management for Deceased/Incapacitated Principals',
    description: 'Provision enabling Data Principals to nominate a proxy to exercise privacy rights in case of death or incapacity.',
    statutoryRef: 'DPDPA Sec. 14(1)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.3.5 Nomination',
    gdprMapping: 'National Member State Rules'
  },

  // Category 4: DPIA & ISO 27701 PIA (Sec. 10(1))
  {
    controlId: 16,
    categoryId: 4,
    categoryName: 'Data Protection Impact Assessment (DPIA)',
    title: 'Mandatory DPIA Execution for Significant Fiduciaries',
    description: 'Formal DPIA completed prior to launching high-risk applications, processes, or new processing activities.',
    statutoryRef: 'DPDPA Sec. 10(1)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.5 PIA Execution',
    gdprMapping: 'GDPR Art. 35'
  },
  {
    controlId: 17,
    categoryId: 4,
    categoryName: 'Data Protection Impact Assessment (DPIA)',
    title: 'Contextual Inherent & Residual Risk Scoring',
    description: 'Quantitative 5x5 matrix scoring evaluating likelihood and severity of harm to Data Principals.',
    statutoryRef: 'DPDPA Sec. 10(1)(a)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.5 / ISO 31000',
    gdprMapping: 'GDPR Art. 35(7)'
  },
  {
    controlId: 18,
    categoryId: 4,
    categoryName: 'Data Protection Impact Assessment (DPIA)',
    title: 'Mitigation Controls Sign-off & Action Plan Tracking',
    description: 'Assigned risk owners and enforceable 30-day remediation plans for all High/Critical findings.',
    statutoryRef: 'DPDPA Sec. 10(1)(b)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.5 Action Plan',
    gdprMapping: 'GDPR Art. 35(11)'
  },
  {
    controlId: 19,
    categoryId: 4,
    categoryName: 'Data Protection Impact Assessment (DPIA)',
    title: 'Public Summary Publishing & Statutory Alignment',
    description: 'Published non-confidential DPIA summaries for public accountability where mandated by rules.',
    statutoryRef: 'DPDPA Sec. 10 Rules',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.5 Transparency',
    gdprMapping: 'GDPR Art. 35(12)'
  },
  {
    controlId: 20,
    categoryId: 4,
    categoryName: 'Data Protection Impact Assessment (DPIA)',
    title: 'Re-Assessment Trigger on System Architecture Change',
    description: 'Automated policy re-triggering DPIA whenever data schemas, cloud vendors, or process flows are updated.',
    statutoryRef: 'DPDPA Sec. 10 Lifecycle',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.5 Lifecycle Re-Eval',
    gdprMapping: 'GDPR Art. 35(11)'
  },

  // Category 5: Children's Data & Minors Safeguards (Sec. 9 & ISO 27701)
  {
    controlId: 21,
    categoryId: 5,
    categoryName: "Children's Data & Minors Safeguards",
    title: 'Verifiable Parental Consent (VPC) Verification',
    description: 'Aadhaar e-KYC or parent identification mechanism before processing data of individuals under 18.',
    statutoryRef: 'DPDPA Sec. 9(1)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.6 Minors Consent',
    gdprMapping: 'GDPR Art. 8'
  },
  {
    controlId: 22,
    categoryId: 5,
    categoryName: "Children's Data & Minors Safeguards",
    title: 'Prohibition of Behavioral Tracking & Targeted Ads for Minors',
    description: 'Technical blocks preventing behavioral profiling, targeted advertising, or tracking of minor accounts.',
    statutoryRef: 'DPDPA Sec. 9(2)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.4.1 Anti-Profiling',
    gdprMapping: 'GDPR Recital 38 / COPPA'
  },
  {
    controlId: 23,
    categoryId: 5,
    categoryName: "Children's Data & Minors Safeguards",
    title: 'Prevention of Well-being Harm & Detrimental Processing',
    description: 'Safeguards ensuring processing does not cause physical, psychological, or emotional harm to children.',
    statutoryRef: 'DPDPA Sec. 9(3)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.4.1 Child Safeguards',
    gdprMapping: 'COPPA Sec. 312'
  },
  {
    controlId: 24,
    categoryId: 5,
    categoryName: "Children's Data & Minors Safeguards",
    title: 'Age Gate Isolation & Age Verification Proof Storage',
    description: 'Isolated storage of age verification tokens without retaining raw parent identity documents.',
    statutoryRef: 'DPDPA Sec. 9 Rule 4',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.6 Verification Token',
    gdprMapping: 'GDPR Art. 8(2)'
  },
  {
    controlId: 25,
    categoryId: 5,
    categoryName: "Children's Data & Minors Safeguards",
    title: 'Simplified Children-Friendly Privacy Notice Interface',
    description: 'Age-appropriate notice presented in plain, child-understandable language or visual illustrations.',
    statutoryRef: 'DPDPA Sec. 9 Guidance',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.1 Child Notice',
    gdprMapping: 'GDPR Art. 12(1)'
  },

  // Category 6: Data Retention, Archival & Purging (Sec. 8(7) & ISO 27701)
  {
    controlId: 26,
    categoryId: 6,
    categoryName: 'Data Retention, Archival & Purging',
    title: 'Automated Purpose-Expiry Purging Engine',
    description: 'Cron tasks executing permanent hard deletion of records when original purpose is completed.',
    statutoryRef: 'DPDPA Sec. 8(7)(a)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.4.7 Purpose Purge',
    gdprMapping: 'GDPR Art. 5(1)(e)'
  },
  {
    controlId: 27,
    categoryId: 6,
    categoryName: 'Data Retention, Archival & Purging',
    title: 'Backup System Scrubbing & Discarding Protocols',
    description: 'Cascade purge routines removing personal data from cold storage, tape backups, and disaster recovery sites.',
    statutoryRef: 'DPDPA Sec. 8(7)(b)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.4.7 Backup Scrubbing',
    gdprMapping: 'GDPR Art. 17(2)'
  },
  {
    controlId: 28,
    categoryId: 6,
    categoryName: 'Data Retention, Archival & Purging',
    title: 'Statutory Retention Override Management (Tax/RBI/Legal)',
    description: 'Segregated legal hold tables overriding automatic purge for data required by specific statutory laws.',
    statutoryRef: 'DPDPA Sec. 8(8)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.4.7 Legal Hold',
    gdprMapping: 'GDPR Art. 17(3)(b)'
  },
  {
    controlId: 29,
    categoryId: 6,
    categoryName: 'Data Retention, Archival & Purging',
    title: 'Cryptographic Erasure & Key Destruction Verification',
    description: 'Crypto-shredding key destruction for encrypted storage blocks upon account termination.',
    statutoryRef: 'DPDPA Sec. 8 Technical',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.4.7 Crypto Shredding',
    gdprMapping: 'ISO/IEC 27040'
  },
  {
    controlId: 30,
    categoryId: 6,
    categoryName: 'Data Retention, Archival & Purging',
    title: 'Data Minimization Audit & Unnecessary Field Elimination',
    description: 'Automated database schema audits removing non-essential fields prior to production deployment.',
    statutoryRef: 'DPDPA Sec. 6(1) Scope',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.4.2 Data Minimization',
    gdprMapping: 'GDPR Art. 5(1)(c)'
  },

  // Category 7: Cloud Security, KMS Encryption & Storage (Sec. 8(5) & ISO 27701)
  {
    controlId: 31,
    categoryId: 7,
    categoryName: 'Cloud Security, KMS Encryption & Storage',
    title: 'AES-256 Field-Level Encryption at Rest',
    description: 'Strong column-level or field-level encryption for PII using AES-256-GCM or KMS envelope encryption.',
    statutoryRef: 'DPDPA Sec. 8(5)(a)',
    maxScore: 2,
    isoMapping: 'ISO 27701 6.8.2 / ISO 27001 A.8.24',
    gdprMapping: 'GDPR Art. 32(1)(a)'
  },
  {
    controlId: 32,
    categoryId: 7,
    categoryName: 'Cloud Security, KMS Encryption & Storage',
    title: 'TLS 1.3 Encryption in Transit & Perfect Forward Secrecy',
    description: 'Mandatory TLS 1.3 for all web API endpoints and internal microservice service-to-service calls.',
    statutoryRef: 'DPDPA Sec. 8(5)(b)',
    maxScore: 2,
    isoMapping: 'ISO 27701 6.8.2 / TLS 1.3',
    gdprMapping: 'GDPR Art. 32(1)(a)'
  },
  {
    controlId: 33,
    categoryId: 7,
    categoryName: 'Cloud Security, KMS Encryption & Storage',
    title: 'KMS Key Rotation & HSM Secret Management',
    description: 'Automated 90-day KMS master key rotation and Hardware Security Module (HSM) key isolation.',
    statutoryRef: 'DPDPA Sec. 8 Safeguards',
    maxScore: 2,
    isoMapping: 'ISO 27701 6.8.2 KMS Key Rotation',
    gdprMapping: 'NIST SP 800-57'
  },
  {
    controlId: 34,
    categoryId: 7,
    categoryName: 'Cloud Security, KMS Encryption & Storage',
    title: 'RBI Data Localisation & Onshore Indian Storage Verification',
    description: 'Physical storage of financial payment logs, health data, and core PII exclusively on Indian soil datacenters.',
    statutoryRef: 'DPDPA Sec. 16 & RBI Rules',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.5.1 Data Localisation',
    gdprMapping: 'GDPR Art. 44'
  },
  {
    controlId: 35,
    categoryId: 7,
    categoryName: 'Cloud Security, KMS Encryption & Storage',
    title: 'Role-Based Access Control (RBAC) & MFA Enforcement',
    description: 'Least-privilege RBAC with hardware/app-based MFA required for all DB admins and cloud engineers.',
    statutoryRef: 'DPDPA Sec. 8 Access',
    maxScore: 2,
    isoMapping: 'ISO 27701 6.8.1 RBAC & MFA',
    gdprMapping: 'GDPR Art. 32(1)(b)'
  },

  // Category 8: Data Breach Incident Management (DPBI) (Sec. 8(6) & ISO 27701)
  {
    controlId: 36,
    categoryId: 8,
    categoryName: 'Data Breach Incident Management (DPBI)',
    title: 'Mandatory Data Protection Board (DPB) Breach Reporting',
    description: 'Automated notification workflow to inform the Data Protection Board of India immediately upon breach detection.',
    statutoryRef: 'DPDPA Sec. 8(6)',
    maxScore: 2,
    isoMapping: 'ISO 27701 6.9.1 Breach Board Notice',
    gdprMapping: 'GDPR Art. 33'
  },
  {
    controlId: 37,
    categoryId: 8,
    categoryName: 'Data Breach Incident Management (DPBI)',
    title: 'Direct Data Principal Breach Notification Protocol',
    description: 'Multi-channel notification (SMS, Email, App) informing impacted Data Principals of breach nature and remediation.',
    statutoryRef: 'DPDPA Sec. 8(6) Notice',
    maxScore: 2,
    isoMapping: 'ISO 27701 6.9.2 Principal Breach Notice',
    gdprMapping: 'GDPR Art. 34'
  },
  {
    controlId: 38,
    categoryId: 8,
    categoryName: 'Data Breach Incident Management (DPBI)',
    title: '6-Hour CERT-In Incident Notification SLA',
    description: 'Operational SIEM integration triggering automated CERT-In incident filing within 6 hours of discovery.',
    statutoryRef: 'CERT-In Cyber Rules 2022',
    maxScore: 2,
    isoMapping: 'ISO 27701 6.9.1 CERT-In Notice',
    gdprMapping: 'National Incident Rules'
  },
  {
    controlId: 39,
    categoryId: 8,
    categoryName: 'Data Breach Incident Management (DPBI)',
    title: 'SIEM Immutable Audit Trail & Forensics Retention',
    description: 'Centralized SIEM log retention for 180+ days with write-once-read-many (WORM) storage protection.',
    statutoryRef: 'DPDPA Sec. 8 Audit',
    maxScore: 2,
    isoMapping: 'ISO 27701 6.9.3 Forensics Retention',
    gdprMapping: 'GDPR Art. 30'
  },
  {
    controlId: 40,
    categoryId: 8,
    categoryName: 'Data Breach Incident Management (DPBI)',
    title: 'Annual Breach Response Simulation & Mock Drills',
    description: 'Semi-annual table-top exercise testing DPO escalation, forensic response, and PR communication plans.',
    statutoryRef: 'DPDPA Governance Best Practice',
    maxScore: 2,
    isoMapping: 'ISO 27701 6.9.4 Response Simulation',
    gdprMapping: 'GDPR Art. 32(1)(d)'
  },

  // Category 9: Processor & Vendor Risk Management (Sec. 8(2) & ISO 27701)
  {
    controlId: 41,
    categoryId: 9,
    categoryName: 'Processor & Vendor Risk Management',
    title: 'Mandatory Data Processing Agreement (DPA) Execution',
    description: 'Formal legally binding DPAs signed with all third-party cloud vendors, SaaS providers, and processing partners under ISO 27701.',
    statutoryRef: 'DPDPA Sec. 8(2)',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.7 DPA Execution',
    gdprMapping: 'GDPR Art. 28(3)'
  },
  {
    controlId: 42,
    categoryId: 9,
    categoryName: 'Processor & Vendor Risk Management',
    title: 'Sub-Processor Prior Notice & Consent Approval',
    description: 'Requirement for vendors to obtain prior written authorization before engaging downstream sub-processors.',
    statutoryRef: 'DPDPA Sec. 8(2) Clauses',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.7 Sub-Processors',
    gdprMapping: 'GDPR Art. 28(2)'
  },
  {
    controlId: 43,
    categoryId: 9,
    categoryName: 'Processor & Vendor Risk Management',
    title: 'Vendor Security & Privacy Due Diligence Audits',
    description: 'Pre-procurement security assessment and annual SOC 2 Type II / ISO 27701 verification for third parties.',
    statutoryRef: 'DPDPA Sec. 8 Vendor Audit',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.7 Vendor Due Diligence',
    gdprMapping: 'GDPR Art. 28(1)'
  },
  {
    controlId: 44,
    categoryId: 9,
    categoryName: 'Processor & Vendor Risk Management',
    title: 'Cross-Border Blacklisted Country Transfer Blockers',
    description: 'Geofencing technical controls enforcing prohibition of data transfers to restricted jurisdictions.',
    statutoryRef: 'DPDPA Sec. 16',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.5.1 Transfer Blockers',
    gdprMapping: 'GDPR Art. 45/46'
  },
  {
    controlId: 45,
    categoryId: 9,
    categoryName: 'Processor & Vendor Risk Management',
    title: 'Immediate Post-Termination Data Return/Purge Mandate',
    description: 'Contractual and technical audit verifying vendor erases all mirrored data within 30 days of contract end.',
    statutoryRef: 'DPDPA Sec. 8(7) Vendor',
    maxScore: 2,
    isoMapping: 'ISO 27701 7.2.7 Post-Term Purge',
    gdprMapping: 'GDPR Art. 28(3)(g)'
  },

  // Category 10: ISO/IEC 42001 AI Governance & Risk Controls (AI Initiatives & GenAI Cases)
  {
    controlId: 46,
    categoryId: 10,
    categoryName: 'ISO/IEC 42001 AI Governance & Risk Controls',
    title: 'AI Model Training Data Lineage & Provenance Tracking',
    description: 'Verifiable audit history proving all AI/LLM training datasets were collected with valid DPDPA consent and compliant with ISO/IEC 42001 Annex A.10.',
    statutoryRef: 'ISO/IEC 42001 Cl 8.2 & Annex A.10',
    maxScore: 2,
    isoMapping: 'ISO/IEC 42001 A.10.1 (Data for AI Systems)',
    gdprMapping: 'EU AI Act Art. 10'
  },
  {
    controlId: 47,
    categoryId: 10,
    categoryName: 'ISO/IEC 42001 AI Governance & Risk Controls',
    title: 'ISO 42001 AI Risk & Impact Assessment (Algorithmic Bias Testing)',
    description: 'Pre-deployment quantitative risk and impact assessment evaluating algorithmic bias, toxicity, drift, and discrimination in AI systems under ISO 42001 Clause 6.1.',
    statutoryRef: 'ISO/IEC 42001 Cl 6.1 & Annex A.8',
    maxScore: 2,
    isoMapping: 'ISO/IEC 42001 A.8.1 (AI System Impact)',
    gdprMapping: 'EU AI Act Art. 9 & GDPR Art. 22'
  },
  {
    controlId: 48,
    categoryId: 10,
    categoryName: 'ISO/IEC 42001 AI Governance & Risk Controls',
    title: 'LLM Prompt Sanitization & PII Guardrails Pipeline',
    description: 'Automated regex and NER guardrails redacting personal names, phone numbers, and Aadhaar prior to sending prompts to LLMs, enforcing ISO 42001 operational control.',
    statutoryRef: 'ISO/IEC 42001 Cl 8.1 & Annex A.7',
    maxScore: 2,
    isoMapping: 'ISO/IEC 42001 A.7.2 (AI System Security)',
    gdprMapping: 'GDPR Art. 25'
  },
  {
    controlId: 49,
    categoryId: 10,
    categoryName: 'ISO/IEC 42001 AI Governance & Risk Controls',
    title: 'Human-in-the-Loop Override & AI Accountability',
    description: 'Mandatory human oversight mechanism permitting Data Principals and DPOs to review, override, and correct automated AI profiling decisions under ISO 42001 Annex A.9.',
    statutoryRef: 'ISO/IEC 42001 Cl 8.4 & Annex A.9',
    maxScore: 2,
    isoMapping: 'ISO/IEC 42001 A.9.2 (Human Oversight)',
    gdprMapping: 'EU AI Act Art. 14'
  },
  {
    controlId: 50,
    categoryId: 10,
    categoryName: 'ISO/IEC 42001 AI Governance & Risk Controls',
    title: 'ISO 42001 AI Policy, Transparency & System Card Publication',
    description: 'Published AI Policy and technical system card detailing AI model architecture, training scope, limitations, risk mitigation, and safety guardrails under ISO 42001 Clause 5.2.',
    statutoryRef: 'ISO/IEC 42001 Cl 5.2 & Annex A.5',
    maxScore: 2,
    isoMapping: 'ISO/IEC 42001 A.5.1 (AI Policy & System Cards)',
    gdprMapping: 'EU AI Act Art. 13'
  }
];
