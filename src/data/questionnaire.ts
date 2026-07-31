export interface QuestionOption {
  score: number;
  label: string;
  description: string;
}

export interface QuestionDefinition {
  id: string;
  part: 'IMPACT' | 'LIKELIHOOD' | 'CORE_MODULE';
  section: 'SENSITIVITY' | 'VOLUME' | 'CONSEQUENCE' | 'LOCATION' | 'ACCESS' | 'SECURITY' | 'RETENTION' | 'LAWFUL_BASIS' | 'RIGHTS' | 'DESTRUCTION' | 'THIRD_PARTY' | 'AI_USE_CASE';
  numberLabel: string;
  title: string;
  description: string;
  refTag: string;
  options: QuestionOption[];
}

export const CORE_RISK_QUESTIONS: QuestionDefinition[] = [
  // --- PART 1: IMPACT ASSESSMENT ---
  {
    id: 'Q1_PI_TYPE',
    part: 'IMPACT',
    section: 'SENSITIVITY',
    numberLabel: 'Q1',
    title: 'What type of Personal Information (PI) is being processed?',
    description: 'Ref: PI Definition Template & DPDP Act 2023 Data Categorization.',
    refTag: 'PI Definition Template',
    options: [
      { score: 1, label: '[1] Non-Sensitive / Public', description: 'Business contact info, publicly available registry data.' },
      { score: 2, label: '[2] Basic Identity', description: 'Name, standard email address, gender.' },
      { score: 3, label: '[3] Direct Identifiers', description: 'Home address, phone number, date of birth, employee ID.' },
      { score: 4, label: '[4] Financial / Govt ID', description: 'Credit card numbers, salary, Bank IBAN, Aadhaar/PAN, passport, driver license.' },
      { score: 5, label: '[5] Special Category / Sensitive', description: 'Health records, biometrics, criminal history, political views, genetic data, or data on minors (<18 yrs).' }
    ]
  },
  {
    id: 'Q2_VOLUME',
    part: 'IMPACT',
    section: 'VOLUME',
    numberLabel: 'Q2',
    title: 'What is the volume of data subjects affected?',
    description: 'Measures scale of potential impact across affected Data Principals.',
    refTag: 'Scale Assessment',
    options: [
      { score: 1, label: '[1] Incidental', description: 'Very few individuals (< 50 individuals).' },
      { score: 2, label: '[2] Small Scale', description: 'Limited specific group (50 – 500 individuals).' },
      { score: 3, label: '[3] Medium Scale', description: 'Specific department or customer segment (500 – 5,000 individuals).' },
      { score: 4, label: '[4] Large Scale', description: 'Entire enterprise customer base or workforce (5,000 – 50,000 individuals).' },
      { score: 5, label: '[5] Extensive', description: 'Regional or National population (> 50,000 individuals / Significant Data Fiduciary threshold).' }
    ]
  },
  {
    id: 'Q3_POTENTIAL_IMPACT',
    part: 'IMPACT',
    section: 'CONSEQUENCE',
    numberLabel: 'Q3',
    title: 'What is the potential impact on the individual if data is compromised?',
    description: 'Ref: DPIA Risk Catalog - Potential harm to Data Principal.',
    refTag: 'DPIA Risk Catalog',
    options: [
      { score: 1, label: '[1] Negligible', description: 'Minor inconvenience (e.g., occasional promotional email).' },
      { score: 2, label: '[2] Minor', description: 'Limited embarrassment or minor time lost to resolve.' },
      { score: 3, label: '[3] Moderate', description: 'Significant distress, loss of confidentiality, or reputational damage.' },
      { score: 4, label: '[4] Major', description: 'Financial loss, identity theft, loss of employment, or unauthorized profiling.' },
      { score: 5, label: '[5] Severe', description: 'Physical harm, threat to safety, or irreversible long-term discrimination.' }
    ]
  },

  // --- PART 2: LIKELIHOOD ASSESSMENT ---
  {
    id: 'Q4_LOCATION_STORAGE',
    part: 'LIKELIHOOD',
    section: 'LOCATION',
    numberLabel: 'Q4',
    title: 'Where will the data be stored and processed?',
    description: 'Ref: Transborder Data Flow & Localization rules under DPDP Act 2023.',
    refTag: 'Transborder Data Flow',
    options: [
      { score: 1, label: '[1] Local / Secure', description: 'On-premise secure servers or domestic cloud with ISO 27001 & SOC2 certifications.' },
      { score: 2, label: '[2] Domestic Cloud', description: 'Reputable cloud provider within the same country (e.g., AWS/Azure India region).' },
      { score: 3, label: '[3] Tier 1 Country', description: 'Transferred to a country with "Adequate" privacy laws (e.g., EU/UK/Canada).' },
      { score: 4, label: '[4] Tier 2 Country', description: 'Transferred to a country with moderate privacy laws (Standard Contractual Clauses required).' },
      { score: 5, label: '[5] High Risk Jurisdiction', description: 'Transferred to a country on restricted list or with weak/no data protection laws.' }
    ]
  },
  {
    id: 'Q5_ACCESS_CONTROL',
    part: 'LIKELIHOOD',
    section: 'ACCESS',
    numberLabel: 'Q5',
    title: 'Who has access to the data?',
    description: 'Ref: Use & Disclosure - Access granularity & exposure level.',
    refTag: 'Use & Disclosure',
    options: [
      { score: 1, label: '[1] Strictly Controlled', description: 'Automated engine only; zero human access.' },
      { score: 2, label: '[2] Need-to-Know (Internal)', description: 'Restricted internal team (e.g., HR/Finance only) with MFA and immutable access logs.' },
      { score: 3, label: '[3] Broad (Internal)', description: 'Accessible by all internal employees or large internal business units.' },
      { score: 4, label: '[4] Third Party (Verified)', description: 'Shared with external vendors who have passed a formal security & privacy audit.' },
      { score: 5, label: '[5] Third Party (Unverified) / Public', description: 'Shared with external partners without audit, or published publicly.' }
    ]
  },
  {
    id: 'Q6_TECHNICAL_SECURITY',
    part: 'LIKELIHOOD',
    section: 'SECURITY',
    numberLabel: 'Q6',
    title: 'What technical security measures are in place?',
    description: 'Ref: DPIA Measure Catalog - Defense in depth controls.',
    refTag: 'DPIA Measure Catalog',
    options: [
      { score: 1, label: '[1] State-of-the-Art', description: 'AES-256 Encryption (rest & transit), MFA, RBAC, WAF, and real-time SIEM monitoring.' },
      { score: 2, label: '[2] Strong', description: 'Encryption at rest/transit and strong password/auth policies.' },
      { score: 3, label: '[3] Standard', description: 'HTTPS in transit only, standard user login credentials.' },
      { score: 4, label: '[4] Weak', description: 'Unencrypted database storage, shared team credentials.' },
      { score: 5, label: '[5] None', description: 'Plain text storage, open network access without authentication.' }
    ]
  },
  {
    id: 'Q7_RETENTION_PERIOD',
    part: 'LIKELIHOOD',
    section: 'RETENTION',
    numberLabel: 'Q7',
    title: 'How long is personal data retained? (DPDP Rules 2025 Timelines)',
    description: 'Ref: DPDP Rules 2025 retention limits (3 yrs for E-commerce/gaming/social media; 1 yr for others; 1 yr breach log retention).',
    refTag: 'DPDP Rules 2025',
    options: [
      { score: 1, label: '[1] Real-time / Immediate Purge', description: 'Deleted immediately after real-time processing transaction completes.' },
      { score: 2, label: '[2] Standard Statutory Limit (1 Year)', description: 'Retained up to 1 year as permitted by standard DPDP Rules 2025 / sectoral law.' },
      { score: 3, label: '[3] Intermediary Cap (3 Years)', description: 'E-commerce / gaming / social media intermediary 3-year post-last approach limit.' },
      { score: 4, label: '[4] Extended Retention (> 3 Years)', description: 'Retained beyond 3 years without clear automated purge triggers.' },
      { score: 5, label: '[5] Indefinite / No Purge Policy', description: 'No retention schedule; kept indefinitely (High risk of INR 250 Cr safeguard violation penalty).' }
    ]
  }
];

export const EXTENDED_MODULE_QUESTIONS: QuestionDefinition[] = [
  {
    id: 'M1_DPDP_NOTICE_CONSENT',
    part: 'CORE_MODULE',
    section: 'LAWFUL_BASIS',
    numberLabel: 'DPDP-1',
    title: 'DPDP Lawful Bases & Consent Criteria (Freely Given, Informed, Unambiguous, Affirmative)',
    description: 'Under DPDP Act, lawful processing relies on Legitimate Use or Consent. Consent MUST be: Freely Given, Informed, Unambiguous, and via Affirmative Action in English + 22 scheduled languages.',
    refTag: 'Section 5 & 6, DPDP Act 2023',
    options: [
      { score: 1, label: '[1] 4-Criteria Consent + Itemized Notice', description: 'Itemized plain-language notice in 22 languages meeting all 4 criteria (Freely given, Informed, Unambiguous, Affirmative) with Consent Manager integration.' },
      { score: 3, label: '[3] Partial Legitimate Use / English Consent', description: 'Relying on English opt-in consent or basic legitimate use notice without multi-language / Consent Manager registration.' },
      { score: 5, label: '[5] Pre-Ticked Box / Bundled Terms', description: 'Pre-ticked checkboxes or forced consent bundled in general T&C (Violates affirmative action; liable for severe penalties).' }
    ]
  },
  {
    id: 'M2_RIGHTS_REDRESSAL',
    part: 'CORE_MODULE',
    section: 'RIGHTS',
    numberLabel: 'DPDP-2',
    title: 'Data Principal Rights & Grievance Redressal (90-Day Resolution SLA & 72-Hr Breach Intimation)',
    description: 'Rights of access, correction, updating, erasure & nomination. Grievances MUST be resolved within 90 days; data breaches reported to DPB within 72 hours.',
    refTag: 'DPDP Rules 2025 & Sec 11-14',
    options: [
      { score: 1, label: '[1] Automated Self-Service & 72-Hr Breach Workflow', description: 'Automated self-service rights portal (Access/Correction/Erasure/Nomination), DPO contact details, 90-day grievance tracking, and 72-hr DPB breach workflow.' },
      { score: 3, label: '[3] Manual Email Handling (30-90 Days)', description: 'Manual processing via privacy email handle with basic breach escalation plan.' },
      { score: 5, label: '[5] Unhandled / Breach Delay', description: 'No formal grievance channel or DPO contact (Exposes organization to up to INR 200 Crore breach notification failure penalty).' }
    ]
  },
  {
    id: 'M3_CHILD_DATA_PROTECTION',
    part: 'CORE_MODULE',
    section: 'LAWFUL_BASIS',
    numberLabel: 'DPDP-3',
    title: 'Protection of Children Data (<18 Yrs) & Persons with Disabilities',
    description: 'Requires verifiable consent & identity verification of parent/lawful guardian. Prohibits tracking or targeted ads.',
    refTag: 'Section 9, DPDP Act (Up to ₹200 Cr Penalty)',
    options: [
      { score: 1, label: '[1] Zero Child Data OR Verifiable Guardian Consent', description: 'No data on children/disabled persons processed OR verified parental identity consent with zero behavioral tracking or targeted ads.' },
      { score: 3, label: '[3] Self-Declared Age Gate', description: 'Age declaration checkbox without verifiable guardian identity check.' },
      { score: 5, label: '[5] Unverified Child Data / Targeted Ads', description: 'Processing children data with behavioral profiling (Direct violation liable for up to INR 200 Crore penalty).' }
    ]
  },
  {
    id: 'M4_AI_AUTOMATED_DECISION',
    part: 'CORE_MODULE',
    section: 'AI_USE_CASE',
    numberLabel: 'AI-1',
    title: 'AI Models & Automated Decision Making',
    description: 'Is personal data used to train AI models or drive automated credit/health/employment decisions?',
    refTag: 'ISO/IEC 42001 & NIST AI RMF',
    options: [
      { score: 1, label: '[1] No AI / Human-in-the-loop', description: 'No AI used, or AI output is purely advisory with mandatory human review before decision.' },
      { score: 3, label: '[3] Semi-Automated AI', description: 'Automated profiling used with periodic human sampling.' },
      { score: 5, label: '[5] Fully Autonomous AI', description: 'Autonomous AI processing with direct significant impact on individual without human oversight.' }
    ]
  }
];

export function calculatePiaRiskScores(
  answers: Record<string, number>,
  baseRiskOffset: number = 0
): {
  impactScore: number;
  likelihoodScore: number;
  totalRiskScore: number;
  overallRiskRating: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  actionRequired: string;
} {
  const q1 = answers['Q1_PI_TYPE'] || 3;
  const q2 = answers['Q2_VOLUME'] || 3;
  const q3 = answers['Q3_POTENTIAL_IMPACT'] || 3;

  const q4 = answers['Q4_LOCATION_STORAGE'] || 3;
  const q5 = answers['Q5_ACCESS_CONTROL'] || 3;
  const q6 = answers['Q6_TECHNICAL_SECURITY'] || 3;
  const q7 = answers['Q7_RETENTION_PERIOD'] || 3;

  // Step A: Calculate Raw Impact Score (I) = Average of (Q1 + Q2 + Q3)
  const rawImpact = (q1 + q2 + q3) / 3;
  
  // Step B: Apply Customizable Base Risk Offset to Impact Score (clamped between 1.0 and 5.0)
  const impactScore = parseFloat(Math.min(5.0, Math.max(1.0, rawImpact + (baseRiskOffset * 0.4))).toFixed(2));

  // Step C: Calculate Likelihood Score (L) = Average of (Q4 + Q5 + Q6 + Q7)
  const likelihoodScore = parseFloat(((q4 + q5 + q6 + q7) / 4).toFixed(2));

  // Step D: Determine Total Risk Rating = Impact x Likelihood
  const totalRiskScore = parseFloat((impactScore * likelihoodScore).toFixed(2));

  let overallRiskRating: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  let actionRequired: string;

  if (totalRiskScore <= 4.0) {
    overallRiskRating = 'LOW';
    actionRequired = 'Accept: Manage via routine procedures and standard operational privacy controls.';
  } else if (totalRiskScore <= 9.0) {
    overallRiskRating = 'MEDIUM';
    actionRequired = 'Monitor: Implement specific monitoring, review security logging annually, and maintain audit logs.';
  } else if (totalRiskScore <= 16.0) {
    overallRiskRating = 'HIGH';
    actionRequired = 'Mitigate: Action MUST be taken to reduce risk (e.g., field-level encryption, strict data minimization, RBAC, DPDP Consent Manager).';
  } else {
    overallRiskRating = 'CRITICAL';
    actionRequired = 'Refuse/Stop: The project CANNOT proceed until risk is lowered. Consult Legal / Data Protection Officer (DPO) immediately.';
  }

  return {
    impactScore,
    likelihoodScore,
    totalRiskScore,
    overallRiskRating,
    actionRequired
  };
}
