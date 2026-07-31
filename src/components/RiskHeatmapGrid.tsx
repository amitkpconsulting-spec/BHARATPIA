import React from 'react';
import { AssessmentCampaign } from '../types';
import { Sparkles, ShieldAlert, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';

interface RiskHeatmapGridProps {
  campaigns: AssessmentCampaign[];
  onSelectCampaign?: (campaign: AssessmentCampaign) => void;
  viewType?: 'RESIDUAL' | 'INHERENT';
}

export const RiskHeatmapGrid: React.FC<RiskHeatmapGridProps> = ({
  campaigns,
  onSelectCampaign,
  viewType = 'RESIDUAL'
}) => {
  const impacts = [5, 4, 3, 2, 1]; // Y-axis
  const likelihoods = [1, 2, 3, 4, 5]; // X-axis

  const impactLabels: Record<number, string> = {
    5: '5 - Catastrophic',
    4: '4 - Major',
    3: '3 - Serious',
    2: '2 - Moderate',
    1: '1 - Minor'
  };

  const likelihoodLabels: Record<number, string> = {
    1: '1 - Rare',
    2: '2 - Unlikely',
    3: '3 - Moderate',
    4: '4 - Likely',
    5: '5 - Almost Certain'
  };

  return (
    <div className="bg-[#141414] text-[#F9F8F6] border-2 border-[#141414] rounded-2xl p-5 shadow-[4px_4px_0px_0px_#141414] space-y-4">
      {/* Title & Legend */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-3">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 bg-amber-500 text-[#141414] font-mono font-bold text-[10px] uppercase rounded">
              STATUTORY MATRIX
            </span>
            <span className="text-xs text-neutral-400 font-serif italic">5x5 Risk Matrix Evaluation</span>
          </div>
          <h3 className="text-lg font-black font-serif text-white mt-1">
            {viewType === 'RESIDUAL' ? 'Enterprise Residual Risk Heatmap' : 'Inherent Risk Heatmap'}
          </h3>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
          <span className="flex items-center space-x-1 px-2 py-1 bg-emerald-950 text-emerald-300 border border-emerald-800 rounded">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Low (1-4)</span>
          </span>
          <span className="flex items-center space-x-1 px-2 py-1 bg-amber-950 text-amber-300 border border-amber-800 rounded">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span>Medium (5-9)</span>
          </span>
          <span className="flex items-center space-x-1 px-2 py-1 bg-orange-950 text-orange-300 border border-orange-800 rounded">
            <span className="w-2 h-2 rounded-full bg-orange-500" />
            <span>High (10-15)</span>
          </span>
          <span className="flex items-center space-x-1 px-2 py-1 bg-rose-950 text-rose-300 border border-rose-800 rounded">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            <span>Critical (16-25)</span>
          </span>
        </div>
      </div>

      {/* 5x5 Matrix Layout */}
      <div className="overflow-x-auto">
        <div className="min-w-[600px] space-y-2">
          {/* Y-axis Label Header */}
          <div className="text-[11px] font-mono uppercase text-amber-400 font-bold tracking-wider mb-1 flex items-center justify-between">
            <span>Y-AXIS: INHERENT IMPACT →</span>
            <span>X-AXIS: LIKELIHOOD →</span>
          </div>

          {/* Matrix Rows */}
          {impacts.map((imp) => (
            <div key={imp} className="flex items-stretch gap-2">
              {/* Row Label */}
              <div className="w-28 shrink-0 bg-neutral-900 border border-neutral-800 rounded-xl p-2 text-[11px] font-mono font-bold text-neutral-300 flex items-center justify-end text-right">
                {impactLabels[imp]}
              </div>

              {/* Columns for this row */}
              <div className="grid grid-cols-5 gap-2 flex-1">
                {likelihoods.map((lik) => {
                  const rawScore = imp * lik;

                  // Determine Cell Base Color
                  let cellBg = 'bg-emerald-950/40 border-emerald-800/60 text-emerald-300 hover:bg-emerald-900/60';
                  if (rawScore > 16.0) {
                    cellBg = 'bg-rose-950/50 border-rose-800/80 text-rose-300 hover:bg-rose-900/70';
                  } else if (rawScore > 9.0) {
                    cellBg = 'bg-orange-950/50 border-orange-800/80 text-orange-300 hover:bg-orange-900/70';
                  } else if (rawScore > 4.0) {
                    cellBg = 'bg-amber-950/50 border-amber-800/80 text-amber-300 hover:bg-amber-900/70';
                  }

                  // Find campaigns that match cell
                  const matchingCampaigns = campaigns.filter((c) => {
                    if (viewType === 'INHERENT') {
                      return Math.round(c.inherentImpact) === imp && Math.round(c.inherentLikelihood) === lik;
                    } else {
                      // Residual Risk Coordinate mapping
                      const resScore = c.residualRiskScore;
                      if (rawScore > 16) return resScore > 16;
                      if (rawScore > 9 && rawScore <= 16) return resScore > 9 && resScore <= 16;
                      if (rawScore > 4 && rawScore <= 9) return resScore > 4 && resScore <= 9;
                      return resScore <= 4;
                    }
                  });

                  return (
                    <div
                      key={lik}
                      className={`min-h-[70px] p-2 rounded-xl border transition flex flex-col justify-between ${cellBg}`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono opacity-60">
                        <span>Score: {rawScore}</span>
                        <span>{lik}x{imp}</span>
                      </div>

                      {/* Display Badges for Campaigns in Cell */}
                      <div className="flex flex-wrap gap-1 mt-1">
                        {matchingCampaigns.map((camp) => (
                          <button
                            key={camp.assessmentId}
                            onClick={() => onSelectCampaign && onSelectCampaign(camp)}
                            className="px-2 py-0.5 bg-neutral-900 border border-neutral-700 text-white rounded text-[10px] font-bold truncate max-w-full hover:bg-amber-500 hover:text-[#141414] hover:border-amber-400 transition shadow"
                            title={`${camp.entityName} (${camp.sectorId}) - Score: ${camp.residualRiskScore}`}
                          >
                            {camp.entityType === 'AI_Launch' && '🤖 '}
                            {camp.entityName}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* X-axis Footer Row */}
          <div className="flex items-center gap-2 pt-1">
            <div className="w-28 shrink-0" />
            <div className="grid grid-cols-5 gap-2 flex-1 text-center text-[10px] font-mono font-bold text-neutral-400">
              {likelihoods.map((lik) => (
                <div key={lik} className="bg-neutral-900 py-1 rounded border border-neutral-800">
                  {likelihoodLabels[lik]}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
