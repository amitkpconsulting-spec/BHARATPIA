import React from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle2, OctagonX, Info, Gauge } from 'lucide-react';
import { RiskLevel } from '../types';

interface RiskMatrixGaugeProps {
  impactScore: number;
  likelihoodScore: number;
  totalRiskScore: number;
  overallRiskRating: RiskLevel;
  actionRequired: string;
  smeOverrideRating?: RiskLevel;
  smeRationale?: string;
}

export const RiskMatrixGauge: React.FC<RiskMatrixGaugeProps> = ({
  impactScore,
  likelihoodScore,
  totalRiskScore,
  overallRiskRating,
  actionRequired,
  smeOverrideRating,
  smeRationale
}) => {
  const activeRating = smeOverrideRating || overallRiskRating;

  // Rating badge color styles
  const ratingConfig = {
    LOW: {
      bg: 'bg-emerald-50 text-emerald-800 border-emerald-300',
      badgeBg: 'bg-emerald-600 text-white',
      icon: CheckCircle2,
      label: 'Low Risk (Score 1.0 - 4.0)',
      barColor: 'bg-emerald-500'
    },
    MEDIUM: {
      bg: 'bg-amber-50 text-amber-800 border-amber-300',
      badgeBg: 'bg-amber-600 text-white',
      icon: Info,
      label: 'Medium Risk (Score 5.0 - 9.0)',
      barColor: 'bg-amber-500'
    },
    HIGH: {
      bg: 'bg-orange-50 text-orange-900 border-orange-300',
      badgeBg: 'bg-orange-600 text-white',
      icon: AlertTriangle,
      label: 'High Risk (Score 10.0 - 16.0)',
      barColor: 'bg-orange-500'
    },
    CRITICAL: {
      bg: 'bg-rose-50 text-rose-900 border-rose-300',
      badgeBg: 'bg-rose-700 text-white',
      icon: OctagonX,
      label: 'Critical Risk (Score 17.0 - 25.0)',
      barColor: 'bg-rose-600'
    }
  }[activeRating];

  const IconComponent = ratingConfig.icon;

  // Calculate grid row/col index (1 to 5)
  const impactCell = Math.min(5, Math.max(1, Math.round(impactScore)));
  const likelihoodCell = Math.min(5, Math.max(1, Math.round(likelihoodScore)));

  // Generate 5x5 matrix cells
  const matrixRows = [5, 4, 3, 2, 1]; // Impact (Y-axis)
  const matrixCols = [1, 2, 3, 4, 5]; // Likelihood (X-axis)

  const getCellRiskLevel = (imp: number, lik: number): { level: RiskLevel; color: string } => {
    const score = imp * lik;
    if (score <= 4) return { level: 'LOW', color: 'bg-emerald-100 border-emerald-200 text-emerald-800' };
    if (score <= 9) return { level: 'MEDIUM', color: 'bg-amber-100 border-amber-200 text-amber-800' };
    if (score <= 16) return { level: 'HIGH', color: 'bg-orange-200 border-orange-300 text-orange-900' };
    return { level: 'CRITICAL', color: 'bg-rose-200 border-rose-300 text-rose-900' };
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white shadow-xl">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <Gauge className="w-5 h-5 text-indigo-400" />
          <h3 className="text-base font-bold text-white">DPDP Risk Matrix & Scoring Preview</h3>
        </div>
        {smeOverrideRating && (
          <span className="px-2.5 py-1 bg-cyan-950 text-cyan-300 border border-cyan-700 text-xs font-semibold rounded-full flex items-center space-x-1">
            <span>SME OVERRIDDEN</span>
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Score Summary Panel */}
        <div className="space-y-4">
          <div className={`p-4 rounded-xl border ${ratingConfig.bg} space-y-2`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Total Privacy Risk Score</span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${ratingConfig.badgeBg}`}>
                {activeRating}
              </span>
            </div>

            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-extrabold tracking-tight">
                {totalRiskScore.toFixed(1)}
              </span>
              <span className="text-xs text-slate-500 font-medium">/ 25.0</span>
            </div>

            <div className="flex items-center space-x-2 pt-1 text-xs font-semibold">
              <IconComponent className="w-4 h-4 shrink-0" />
              <span>{ratingConfig.label}</span>
            </div>
          </div>

          {/* Impact & Likelihood Breakdown */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 text-xs">
            
            {/* Impact */}
            <div>
              <div className="flex justify-between font-medium mb-1">
                <span className="text-slate-400">Impact Score (I) = Avg(Q1+Q2+Q3):</span>
                <span className="text-indigo-400 font-bold font-mono">{impactScore.toFixed(2)} / 5.0</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-500 h-full transition-all duration-300"
                  style={{ width: `${(impactScore / 5) * 100}%` }}
                />
              </div>
            </div>

            {/* Likelihood */}
            <div>
              <div className="flex justify-between font-medium mb-1">
                <span className="text-slate-400">Likelihood Score (L) = Avg(Q4+Q5+Q6+Q7):</span>
                <span className="text-cyan-400 font-bold font-mono">{likelihoodScore.toFixed(2)} / 5.0</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-cyan-500 h-full transition-all duration-300"
                  style={{ width: `${(likelihoodScore / 5) * 100}%` }}
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 leading-relaxed">
              <span className="font-semibold text-slate-300">Formula: </span>
              <code className="text-indigo-300 font-mono">Total Risk = Impact × Likelihood</code>
            </div>
          </div>
        </div>

        {/* Required Action Guidance */}
        <div className="space-y-3">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 h-full flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <ShieldAlert className="w-4 h-4 text-emerald-400" />
                <span>Required Action (Ref: Risk Appetite)</span>
              </h4>
              <p className="text-xs text-slate-200 leading-relaxed bg-slate-900 p-3 rounded-lg border border-slate-800 font-medium">
                {actionRequired}
              </p>
            </div>

            {smeRationale && (
              <div className="mt-3 pt-3 border-t border-slate-800 text-xs">
                <span className="text-cyan-400 font-semibold block mb-1">SME Auditor Rationale:</span>
                <p className="text-slate-300 italic text-[11px] bg-slate-900 p-2.5 rounded border border-slate-800">
                  "{smeRationale}"
                </p>
              </div>
            )}

            <div className="mt-4 grid grid-cols-2 gap-2 text-[10px] text-slate-400 pt-2 border-t border-slate-800/80">
              <div className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>1-4: Low (Accept)</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <span>5-9: Medium (Monitor)</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                <span>10-16: High (Mitigate)</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                <span>17-25: Critical (Refuse)</span>
              </div>
            </div>
          </div>
        </div>

        {/* 5x5 Heatmap Matrix Grid */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">5×5 Risk Matrix Heatmap</span>
            <span className="text-[10px] text-slate-400">Y: Impact | X: Likelihood</span>
          </div>

          <div className="relative pt-2">
            {/* Grid layout */}
            <div className="grid grid-cols-6 gap-1 text-[10px] text-center font-mono">
              {/* Header row */}
              <div className="text-slate-500 font-sans font-bold flex items-center justify-center">Imp \ Lik</div>
              {matrixCols.map(col => (
                <div key={col} className="text-slate-400 font-bold p-1">L{col}</div>
              ))}

              {/* Rows */}
              {matrixRows.map(imp => (
                <React.Fragment key={imp}>
                  <div className="text-slate-400 font-bold flex items-center justify-center p-1">
                    I{imp}
                  </div>
                  {matrixCols.map(lik => {
                    const isSelected = (imp === impactCell) && (lik === likelihoodCell);
                    const cellInfo = getCellRiskLevel(imp, lik);
                    const cellScore = imp * lik;

                    return (
                      <div
                        key={`${imp}-${lik}`}
                        className={`h-8 rounded flex items-center justify-center font-bold text-xs border transition-all ${cellInfo.color} ${
                          isSelected ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-950 scale-105 z-10 shadow-lg' : 'opacity-85'
                        }`}
                        title={`Impact ${imp} x Likelihood ${lik} = Score ${cellScore} (${cellInfo.level})`}
                      >
                        {cellScore}
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
