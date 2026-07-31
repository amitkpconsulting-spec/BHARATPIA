import { SectorProfile } from '../types';

export const SECTOR_PROFILES: SectorProfile[] = [
  {
    id: 'SEC_FINTECH',
    name: 'Banking, Payments & Credit Scoring (FinTech)',
    context: 'RBI Data Localisation Mandates, PCI DSS v4.0, Account Aggregator Framework, and DPDPA Financial Data Fiduciary Rules.',
    primaryFrameworks: ['DPDP Act 2023', 'RBI Cyber Framework', 'PCI DSS v4.0', 'Account Aggregator Norms'],
    highRiskFocus: 'Financial Account Numbers, Payment Credentials, CIBIL Credit Logs, Transaction Analytics',
    defaultInherentRisk: 4,
    baseRiskElevation: 2,
    requiresParentalConsent: false,
    keyDataTypes: ['Bank Account Numbers', 'UPI IDs', 'PAN / Aadhaar Vault', 'Credit Score Logs', 'Payment History'],
    dynamicRules: [
      'Strict RBI onshore storage mandate for core payment transaction logs',
      'Explicit unbundled consent required for Account Aggregator data pulling',
      'Mandatory AES-256 field encryption for PAN, Aadhaar, and credit card numbers',
      'Automated 72-hour grievance SLA for credit score dispute escalation'
    ],
    prioritizedRegulations: [
      {
        framework: 'RBI Payment Data Localisation Directive 2018',
        priority: 'P1 - Critical Statutory',
        description: 'End-to-end payment system data must be stored exclusively in databases physically located in India.',
        keyMandate: 'Onshore Indian Datacenter Storage & 24hr Incident Escalation'
      },
      {
        framework: 'DPDP Act 2023 Sec. 6 (Financial Consent Manager)',
        priority: 'P1 - Critical Statutory',
        description: 'Itemized consent notice for credit evaluation and account aggregation.',
        keyMandate: 'Granular Opt-in for Credit Scoring & Financial Profiling'
      },
      {
        framework: 'PCI DSS v4.0 Requirement 3 & 4',
        priority: 'P2 - Mandatory Sectoral',
        description: 'Protect stored cardholder data and encrypt cardholder data across open, public networks.',
        keyMandate: 'HSM Key Rotation & TLS 1.3 Transport Encryption'
      }
    ],
    piiLossScenarios: [
      {
        title: 'UPI Payment Log Leak & Unauthorized Profiling',
        severity: 'CRITICAL',
        piiImpacted: ['UPI VPA', 'Account Balance', 'Transaction History', 'Mobile Number'],
        consequence: 'Financial Fraud, Phishing Attacks, Heavy Regulatory Fines (up to ₹250 Cr under DPDPA Sec. 33).',
        mitigation: 'Implement field-level AES-256-GCM encryption and zero-trust API gateway authentication.'
      },
      {
        title: 'Credit Bureau Score Pull Without Express Notice',
        severity: 'HIGH',
        piiImpacted: ['PAN Card Number', 'CIBIL Score', 'Borrowing Capacity'],
        consequence: 'Reputational loss and immediate Data Protection Board grievance proceedings.',
        mitigation: 'Enforce real-time OTP consent verification before invoking Credit Bureau APIs.'
      }
    ]
  },
  {
    id: 'SEC_HEALTH',
    name: 'Telemedicine, EHR & Radiomics AI (Healthcare)',
    context: 'Ayushman Bharat Digital Mission (ABDM), ISO 27799 Health Privacy, HIPAA Alignment, and Radiomics AI Diagnostic Safeguards.',
    primaryFrameworks: ['DPDP Act 2023', 'ABDM Health Data Management Policy', 'ISO 27799', 'HIPAA Security Rule'],
    highRiskFocus: 'Protected Health Information (PHI), Genomic Sequences, Medical Imaging, Diagnostic AI Telemetry',
    defaultInherentRisk: 5,
    baseRiskElevation: 3,
    requiresParentalConsent: true,
    keyDataTypes: ['Electronic Health Records (EHR)', 'ABHA Health ID', 'Medical Diagnostic Scans', 'Genomic Markers'],
    dynamicRules: [
      'Explicit explicit consent required for sharing EHR data across hospital networks via ABHA',
      'Mandatory de-identification and pseudonymization before training diagnostic AI models',
      'Strict prohibition of using patient diagnostic data for commercial marketing or insurance underwriting',
      'Mandatory Human-in-the-Loop review for GenAI radiomics diagnostic recommendations'
    ],
    prioritizedRegulations: [
      {
        framework: 'ABDM Health Data Management Policy 2022',
        priority: 'P1 - Critical Statutory',
        description: 'Governs processing of electronic health records and ABHA digital health IDs.',
        keyMandate: 'Patient-directed Health Information Exchange & Consent Architecture'
      },
      {
        framework: 'DPDP Act 2023 Sec. 9 & Sec. 10 (Special Category PHI)',
        priority: 'P1 - Critical Statutory',
        description: 'Heightened safeguards for sensitive health parameters and minor patient records.',
        keyMandate: 'Verifiable Parental Consent for Pediatric Health Records'
      },
      {
        framework: 'ISO 27799 Security Management in Health',
        priority: 'P2 - Mandatory Sectoral',
        description: 'Information security management standards tailored for healthcare organizations.',
        keyMandate: 'DICOM Imaging Masking & Medical Device Audit Logging'
      }
    ],
    piiLossScenarios: [
      {
        title: 'Unsanitized EHR Scan Leak in AI Training Dataset',
        severity: 'CRITICAL',
        piiImpacted: ['Patient Name', 'Diagnostic Scans', 'Biometric Identifiers', 'ABHA ID'],
        consequence: 'Severe breach of medical confidentiality, loss of trust, and statutory litigation.',
        mitigation: 'Automated DICOM header scrubbing and NER PII redaction pipeline prior to model ingestion.'
      }
    ]
  },
  {
    id: 'SEC_TECH',
    name: 'Cloud SaaS, Enterprise GenAI & Dev Tools (Technology)',
    context: 'ISO/IEC 42001 AI Management System (AIMS), ISO/IEC 27701 Privacy Management System, Cross-Border Transfer Rules, SOC 2 Type II, and Multi-Tenant SaaS Security.',
    primaryFrameworks: ['DPDP Act 2023', 'ISO/IEC 42001:2023 AIMS', 'ISO/IEC 27701:2019', 'ISO 27001:2022', 'SOC 2 Type II'],
    highRiskFocus: 'Multi-Tenant Customer DBs, LLM Prompt Data, API Credentials, User Telemetry',
    defaultInherentRisk: 3,
    baseRiskElevation: 1,
    requiresParentalConsent: false,
    keyDataTypes: ['User Account Credentials', 'LLM Chat History', 'SaaS Usage Logs', 'Customer API Keys'],
    dynamicRules: [
      'Multi-tenant data isolation verification for cloud database instances',
      'ISO/IEC 42001 Cl 6.1 AI Risk Assessment & Annex A.10 training data lineage verification',
      'Zero training retention agreements with upstream GenAI model providers',
      'Cross-border transfer risk assessments for cloud datacenters in non-restricted zones',
      'ISO/IEC 42001 System Card publication and human oversight (Annex A.9) for AI agent deployments'
    ],
    prioritizedRegulations: [
      {
        framework: 'ISO/IEC 42001:2023 (Artificial Intelligence Management System)',
        priority: 'P1 - Critical Statutory',
        description: 'Global standard for AI governance, AI risk management, dataset provenance, and algorithmic transparency.',
        keyMandate: 'ISO 42001 AI Policy, Risk Impact Assessment, Data Lineage & System Cards'
      },
      {
        framework: 'ISO/IEC 27701:2019 (Privacy Information Management)',
        priority: 'P1 - Critical Statutory',
        description: 'Global standard for privacy information management, personal data protection, and risk assessment.',
        keyMandate: 'Privacy Impact Assessment & Continuous PII Guardrail Auditing'
      },
      {
        framework: 'DPDP Act 2023 Sec. 16 (Cross-Border Data Flows)',
        priority: 'P1 - Critical Statutory',
        description: 'Transfer of personal data outside India permitted except to blacklisted countries.',
        keyMandate: 'Geofenced Cloud Infrastructure & Blacklist Destination Verification'
      }
    ],
    piiLossScenarios: [
      {
        title: 'LLM Prompt Injection Leading to Customer PII Leakage',
        severity: 'HIGH',
        piiImpacted: ['User Email Addresses', 'Private LLM Chat Snippets', 'API Keys'],
        consequence: 'Data leakage across multi-tenant boundaries and compromise of customer IP.',
        mitigation: 'Implement prompt sanitization, input token validation, and strict output regex guardrails.'
      }
    ]
  },
  {
    id: 'SEC_EDTECH',
    name: 'K-12 E-Learning & Student Portals (EdTech)',
    context: 'DPDP Act Sec. 9 Minors Data Mandatory Safeguards, Verifiable Parental Consent, and Anti-Targeting Rules.',
    primaryFrameworks: ['DPDP Act 2023 Sec. 9', 'COPPA Alignment', 'National Education Policy 2020 Privacy'],
    highRiskFocus: 'Minor Student Profiles, Parental Identity Proofs, Academic Performance Logs, Micro-Tracking',
    defaultInherentRisk: 5,
    baseRiskElevation: 3,
    requiresParentalConsent: true,
    keyDataTypes: ['Student Names & Ages', 'Parent Aadhaar KYC', 'School Roll Numbers', 'Behavioral Tracking Logs'],
    dynamicRules: [
      'Mandatory Verifiable Parental Consent (VPC) before creating student accounts (<18 yrs)',
      'Total prohibition of behavioral tracking, targeted advertisements, or engagement profiling',
      'Automated purging of student performance metrics upon graduation or course withdrawal',
      'Child-appropriate simplified privacy notices in visual and regional languages'
    ],
    prioritizedRegulations: [
      {
        framework: 'DPDP Act 2023 Section 9 (Processing Child Data)',
        priority: 'P1 - Critical Statutory',
        description: 'Strict prohibition on processing child data without verifiable parental consent.',
        keyMandate: 'Parental Age Gate & Zero Behavioral Ads / Anti-Tracking Enforcement'
      }
    ],
    piiLossScenarios: [
      {
        title: 'Unauthorized Profiling of K-12 Student Activity',
        severity: 'CRITICAL',
        piiImpacted: ['Child Name', 'Location Data', 'Learning Speed', 'Parent Phone'],
        consequence: 'Direct violation of DPDPA Sec. 9(2) carrying penalties up to ₹200 Cr.',
        mitigation: 'Hardcode complete telemetry block on minor accounts and purge tracking cookies.'
      }
    ]
  },
  {
    id: 'SEC_RETAIL',
    name: 'E-Commerce, Omni-Channel & Loyalty (Retail)',
    context: 'Consumer Protection (E-Commerce) Rules, DPDPA Purpose-Expiry Purging, and Dark Pattern Prohibitions.',
    primaryFrameworks: ['DPDP Act 2023', 'Consumer Protection E-Commerce Rules', 'ISO 27701'],
    highRiskFocus: 'Delivery Addresses, Saved Payment Cards, Shopping History, Customer Loyalty Telemetry',
    defaultInherentRisk: 3,
    baseRiskElevation: 1,
    requiresParentalConsent: false,
    keyDataTypes: ['Physical Addresses', 'Order History', 'Saved Credit Card Tokens', 'Phone Numbers'],
    dynamicRules: [
      'Explicit opt-in required for promotional marketing SMS / WhatsApp messages',
      'Purpose-expiry purging of abandoned cart and guest checkout delivery addresses',
      'Prohibition of dark patterns in consent revocation and account deletion screens',
      'Granular consent selection for third-party logistics (3PL) delivery sharing'
    ],
    prioritizedRegulations: [
      {
        framework: 'DPDP Act 2023 Sec. 8(7) (Purpose Expiry Deletion)',
        priority: 'P1 - Critical Statutory',
        description: 'Mandatory erasure of customer data when the delivery or return window expires.',
        keyMandate: 'Automated 90-Day Post-Delivery Delivery Address Purging'
      }
    ],
    piiLossScenarios: [
      {
        title: '3PL Partner Delivery Address Database Exposure',
        severity: 'HIGH',
        piiImpacted: ['Customer Name', 'Home Address', 'Phone Number', 'Purchase Value'],
        consequence: 'Customer harassment, stalking risks, and vendor contract breach liability.',
        mitigation: 'Issue single-use obfuscated delivery tokens and tokenized phone numbers to courier partners.'
      }
    ]
  },
  {
    id: 'SEC_TRAVEL',
    name: 'Aviation, Mobility & Hotel Booking (Travel)',
    context: 'Bureau of Immigration Data Protocols, PNR / Passport Safeguards, Cross-Border Guest Profiling.',
    primaryFrameworks: ['DPDP Act 2023', 'IATA Passenger Data Standards', 'Bureau of Immigration Rules'],
    highRiskFocus: 'Passport Details, Flight PNR Records, Biometric Airport Kiosk Logs, Hotel Check-ins',
    defaultInherentRisk: 4,
    baseRiskElevation: 2,
    requiresParentalConsent: false,
    keyDataTypes: ['Passport Numbers', 'PNR Booking Codes', 'Travel Itineraries', 'Frequent Flyer Credentials'],
    dynamicRules: [
      'Encrypted storage of passport and visa records with restricted staff access',
      'Clear notice for biometric airport boarding kiosk processing under Digiyatra framework',
      'Purging of travel itinerary telemetry post-trip unless legal retention applies',
      'Cross-border data transfer compliance for international airline codeshare bookings'
    ],
    prioritizedRegulations: [
      {
        framework: 'DPDP Act 2023 Sec. 5 & 8 (Travel Notice & Security)',
        priority: 'P1 - Critical Statutory',
        description: 'Notice and secure processing for passport and traveler identity documents.',
        keyMandate: 'AES-256 Passport Vaulting & Biometric Discarding Post-Boarding'
      }
    ],
    piiLossScenarios: [
      {
        title: 'Global PNR Database Unencrypted Expose',
        severity: 'CRITICAL',
        piiImpacted: ['Passport Number', 'Travel Schedule', 'Payment Card', 'Co-Traveler Details'],
        consequence: 'Executive safety risk, international privacy regulator actions, and loss of operating license.',
        mitigation: 'Implement field-level encryption for PNR passenger manifest records.'
      }
    ]
  }
];
