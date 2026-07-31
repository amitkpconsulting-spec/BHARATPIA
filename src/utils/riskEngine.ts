import { AssessmentControlScore, RiskLevel } from '../types';
import { CONTROLS_MASTER } from '../data/controlsMaster';

export interface RiskCalculationResult {
  overallComplianceScore: number; // 0% - 100%
  totalActualScore: number;       // 0 - 100
  totalMaxScore: number;          // 100
  controlEffectivenessFactor: number; // 0.0 - 1.0
  categoryCefs: Record<number, number>; // categoryId -> CEF (0.0 to 1.0)
  inherentRiskScore: number;      // 1 - 25
  residualRiskScore: number;      // 0 - 25
  residualRiskRating: RiskLevel;
  riskColor: string;
  riskBgClass: string;
}

export function calculateEnterpriseRisk(
  scores: Record<number, AssessmentControlScore>,
  inherentLikelihood: number = 3,
  inherentImpact: number = 3,
  customBaseRiskOffset: number = 0
): RiskCalculationResult {
  // 1. Calculate overall score & CEF
  let totalActualScore = 0;
  const totalMaxScore = CONTROLS_MASTER.length * 2; // 50 * 2 = 100

  // Category tracking
  const categoryActuals: Record<number, number> = {};
  const categoryMaxes: Record<number, number> = {};

  CONTROLS_MASTER.forEach((ctrl) => {
    const catId = ctrl.categoryId;
    categoryMaxes[catId] = (categoryMaxes[catId] || 0) + ctrl.maxScore;

    const saved = scores[ctrl.controlId];
    // If auditor score is present, use auditor score; otherwise use self-assessment scoreValue
    const scoreVal = saved ? (saved.auditorScoreValue !== undefined ? saved.auditorScoreValue : saved.scoreValue) : 0;
    
    totalActualScore += scoreVal;
    categoryActuals[catId] = (categoryActuals[catId] || 0) + scoreVal;
  });

  const overallComplianceScore = parseFloat(((totalActualScore / totalMaxScore) * 100).toFixed(1));
  const controlEffectivenessFactor = parseFloat((totalActualScore / totalMaxScore).toFixed(3));

  // Category CEF map
  const categoryCefs: Record<number, number> = {};
  Object.keys(categoryMaxes).forEach((catIdStr) => {
    const catId = Number(catIdStr);
    const actual = categoryActuals[catId] || 0;
    const max = categoryMaxes[catId] || 1;
    categoryCefs[catId] = parseFloat((actual / max).toFixed(3));
  });

  // 2. Adjust Inherent Impact with Custom Base Risk Offset
  const adjustedImpact = Math.min(5, Math.max(1, inherentImpact + (customBaseRiskOffset * 0.4)));
  const inherentRiskScore = parseFloat((inherentLikelihood * adjustedImpact).toFixed(2));

  // 3. Residual Risk Score = Inherent Risk x (1 - CEF)
  const residualRiskScore = parseFloat((inherentRiskScore * (1 - controlEffectivenessFactor)).toFixed(2));

  // 4. Classification
  let residualRiskRating: RiskLevel = 'LOW';
  let riskColor = '#10B981';
  let riskBgClass = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';

  if (residualRiskScore > 15.0) {
    residualRiskRating = 'CRITICAL';
    riskColor = '#EF4444';
    riskBgClass = 'bg-rose-500/20 text-rose-300 border-rose-500/30 animate-pulse';
  } else if (residualRiskScore > 9.0) {
    residualRiskRating = 'HIGH';
    riskColor = '#F97316';
    riskBgClass = 'bg-orange-500/20 text-orange-300 border-orange-500/30';
  } else if (residualRiskScore > 4.0) {
    residualRiskRating = 'MEDIUM';
    riskColor = '#F59E0B';
    riskBgClass = 'bg-amber-500/20 text-amber-300 border-amber-500/30';
  }

  return {
    overallComplianceScore,
    totalActualScore,
    totalMaxScore,
    controlEffectivenessFactor,
    categoryCefs,
    inherentRiskScore,
    residualRiskScore,
    residualRiskRating,
    riskColor,
    riskBgClass
  };
}
