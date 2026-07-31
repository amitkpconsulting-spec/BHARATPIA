// Enterprise DPDPA Data Privacy & AI Governance Assessment Engine Types

export type ScopeCategory = 
  | 'Project' 
  | 'Process' 
  | 'Application' 
  | 'POC' 
  | 'Pilot' 
  | 'AI_Launch';

export type SectorRegulatoryContext = 
  | 'SEC_FINTECH' 
  | 'SEC_HEALTH' 
  | 'SEC_TECH' 
  | 'SEC_EDTECH' 
  | 'SEC_RETAIL' 
  | 'SEC_TRAVEL';

export type UserGovernanceRole = 
  | 'Business_Owner'       // Line 1: Business / Product Lead
  | 'Compliance_Auditor'   // Line 2: Risk & Compliance Auditor
  | 'DPO_Admin'            // Line 3: Data Protection Officer / Board
  | 'Read_Only';           // Auditor Stakeholder

export type CampaignStatus = 
  | 'Draft' 
  | 'Submitted' 
  | 'Under_Review' 
  | 'Needs_Clarification' 
  | 'Approved';

export type FindingSeverity = 
  | 'Critical' 
  | 'High' 
  | 'Medium' 
  | 'Low' 
  | 'Observation';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface Organization {
  orgId: number;
  orgName: string;
  industrySector: SectorRegulatoryContext;
  countryJurisdiction: string;
  dpoName: string;
  dpoEmail: string;
  createdAt?: string;
}

export interface EntityRegistryItem {
  entityId: number;
  orgId: number;
  entityName: string;
  entityType: ScopeCategory;
  businessUnit: string;
  description: string;
  ownerEmail: string;
  usesAiMlModels: boolean;
  processesChildData?: boolean;
  createdAt?: string;
}

export interface PrioritizedRegulation {
  framework: string;
  priority: 'P1 - Critical Statutory' | 'P2 - Mandatory Sectoral' | 'P3 - Standards & Frameworks';
  description: string;
  keyMandate: string;
}

export interface PiiLossScenario {
  title: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  piiImpacted: string[];
  consequence: string;
  mitigation: string;
}

export interface SectorProfile {
  id: SectorRegulatoryContext;
  name: string;
  context: string;
  primaryFrameworks: string[];
  highRiskFocus: string;
  defaultInherentRisk: number; // 1 to 5
  baseRiskElevation: number;  // 0 to 4
  requiresParentalConsent: boolean;
  keyDataTypes: string[];
  dynamicRules: string[];
  prioritizedRegulations: PrioritizedRegulation[];
  piiLossScenarios: PiiLossScenario[];
}

export interface ControlMasterItem {
  controlId: number;
  categoryId: number;
  categoryName: string;
  title: string;
  description: string;
  statutoryRef: string; // e.g. 'DPDPA Sec. 6(1)', 'ISO/IEC 27701 Cl 6.1'
  maxScore: number;     // Always 2 (0 = Unimplemented, 1 = Partial, 2 = Fully Implemented)
  isoMapping?: string;
  gdprMapping?: string;
}

export interface AssessmentControlScore {
  controlId: number;
  scoreValue: number; // 0, 1, 2
  auditorScoreValue?: number; // Line 2 override
  notes?: string;
  evidenceUrl?: string;
}

export interface AuditorReviewItem {
  reviewId?: number;
  assessmentId: number;
  controlId: number;
  auditorScore: number; // 0, 1, 2
  findingSeverity: FindingSeverity;
  auditorComments: string;
  remediationDeadline?: string;
  reviewedAt?: string;
}

export interface EvidenceRegistryItem {
  evidenceId?: number;
  assessmentId: number;
  controlId: number;
  evidenceText: string;
  fileAttachmentUrl?: string;
  notes?: string;
  uploadedAt?: string;
}

export interface AssessmentCampaign {
  assessmentId: number;
  orgId: number;
  orgName?: string;
  entityId: number;
  entityName?: string;
  title: string;
  businessUnit: string;
  sectorId: SectorRegulatoryContext;
  entityType: ScopeCategory;
  contextScope?: string;
  description?: string;
  processesChildData: boolean;
  usesAiMlModels: boolean;
  businessOwnerEmail: string;
  assignedAuditorEmail: string;
  status: CampaignStatus;
  
  // Scoring
  scores: Record<number, AssessmentControlScore>; // controlId -> score
  auditorReviews?: Record<number, AuditorReviewItem>;
  evidenceItems?: Record<number, EvidenceRegistryItem>;

  // Risk Math
  inherentLikelihood: number; // 1 to 5
  inherentImpact: number;     // 1 to 5
  customBaseRiskOffset: number; // 0 to 4
  
  overallComplianceScore: number; // 0% - 100%
  inherentRiskScore: number;     // Likelihood x Impact (1-25)
  residualRiskScore: number;     // Inherent x (1 - CEF)
  residualRiskRating: RiskLevel;

  // Signoff & Lineage
  dpoApprovalNotes?: string;
  dpoSignedAt?: string;
  dpoSignerName?: string;
  fid?: string;
  bid?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LocalLlmConfig {
  baseUrl: string;
  model: string;
  isConnected: boolean;
  useFallbackEngine: boolean;
}
