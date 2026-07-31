import React from 'react';
import { AssessmentCampaign, SectorRegulatoryContext } from '../types';
import { SECTOR_PROFILES } from '../data/sectors';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  BarChart, 
  Bar, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  Cell 
} from 'recharts';
import { 
  ShieldCheck, 
  TrendingDown, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  Building2, 
  BarChart3, 
  PieChart as PieChartIcon, 
  ArrowRight,
  Cpu
} from 'lucide-react';

interface RegulatoryComplianceOverviewProps {
  campaigns: AssessmentCampaign[];
  onSelectCampaign: (campaign: AssessmentCampaign) => void;
}

export const RegulatoryComplianceOverview: React.FC<RegulatoryComplianceOverviewProps> = ({
  campaigns,
  onSelectCampaign
}) => {
  if (!campaigns || campaigns.length === 0) {
    return (
      <div className="bg-white border-2 border-[#141414] rounded-2xl p-8 text-center shadow-[4px_4px_0px_0px_#141414]">
        <p className="text-sm font-mono text-neutral-600">No active compliance campaigns found to generate overview charts.</p>
      </div>
    );
  }

  // Calculate overall metrics
  const totalCampaigns = campaigns.length;
  
  const avgCompliance = Math.round(
    campaigns.reduce((acc, c) => acc + (c.overallComplianceScore || 0), 0) / totalCampaigns
  );

  const avgInherent = (
    campaigns.reduce((acc, c) => acc + (c.inherentRiskScore || 0), 0) / totalCampaigns
  ).toFixed(1);

  const avgResidual = (
    campaigns.reduce((acc, c) => acc + (c.residualRiskScore || 0), 0) / totalCampaigns
  ).toFixed(1);

  // Completion rate calculation (controls filled out of 50 total statutory controls)
  const totalCompletionRate = Math.round(
    campaigns.reduce((acc, c) => {
      const controlsCount = Object.keys(c.scores || {}).length;
      const rate = Math.min(100, Math.round((controlsCount / 50) * 100));
      return acc + rate;
    }, 0) / totalCampaigns
  );

  // Risk reduction percentage
  const riskReduction = Number(avgInherent) > 0
    ? Math.round((1 - Number(avgResidual) / Number(avgInherent)) * 100)
    : 0;

  // Chart Data 1: Campaign-by-Campaign Compliance & Risk Scores
  const campaignChartData = campaigns.map((c) => {
    const controlsCount = Object.keys(c.scores || {}).length;
    const completionPct = Math.min(100, Math.round((controlsCount / 50) * 100));
    return {
      name: c.title.length > 20 ? c.title.substring(0, 18) + '…' : c.title,
      fullName: c.title,
      entityType: c.entityType,
      complianceScore: c.overallComplianceScore || 0,
      completionRate: completionPct,
      inherentRisk: c.inherentRiskScore || 0,
      residualRisk: c.residualRiskScore || 0,
      riskRating: c.residualRiskRating || 'LOW',
      campaign: c
    };
  });

  // Chart Data 2: Sector-wise Aggregation
  const sectorGroups: Record<string, { totalCompliance: number; totalResidual: number; totalInherent: number; count: number; name: string }> = {};

  campaigns.forEach((c) => {
    const sectorId = c.sectorId || 'SEC_TECH';
    const sectorProf = SECTOR_PROFILES.find((s) => s.id === sectorId);
    const sectorName = sectorProf ? sectorProf.name.split('(')[0].trim() : sectorId;

    if (!sectorGroups[sectorId]) {
      sectorGroups[sectorId] = {
        totalCompliance: 0,
        totalResidual: 0,
        totalInherent: 0,
        count: 0,
        name: sectorName
      };
    }

    sectorGroups[sectorId].totalCompliance += c.overallComplianceScore || 0;
    sectorGroups[sectorId].totalResidual += c.residualRiskScore || 0;
    sectorGroups[sectorId].totalInherent += c.inherentRiskScore || 0;
    sectorGroups[sectorId].count += 1;
  });

  const sectorChartData = Object.keys(sectorGroups).map((secId) => {
    const group = sectorGroups[secId];
    return {
      sectorId: secId,
      sectorName: group.name,
      avgCompliance: Math.round(group.totalCompliance / group.count),
      avgResidualRisk: Number((group.totalResidual / group.count).toFixed(1)),
      avgInherentRisk: Number((group.totalInherent / group.count).toFixed(1)),
      campaignsCount: group.count
    };
  });

  // Chart Data 3: Scope Taxonomy Breakdown
  const scopeTypesList = ['Project', 'Process', 'Application', 'POC', 'Pilot', 'AI_Launch'] as const;
  const scopeTypeData = scopeTypesList.map((type) => {
    const matching = campaigns.filter((c) => c.entityType === type);
    const count = matching.length;
    const avgScore = count > 0
      ? Math.round(matching.reduce((a, b) => a + (b.overallComplianceScore || 0), 0) / count)
      : 0;
    const avgResRisk = count > 0
      ? Number((matching.reduce((a, b) => a + (b.residualRiskScore || 0), 0) / count).toFixed(1))
      : 0;

    return {
      type: type === 'AI_Launch' ? 'AI Launch' : type,
      count,
      avgCompliance: avgScore,
      avgResidualRisk: avgResRisk
    };
  }).filter((item) => item.count > 0);

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border-2 border-[#141414] rounded-2xl p-5 shadow-[4px_4px_0px_0px_#141414]">
          <div className="flex items-center justify-between text-neutral-600 mb-2">
            <span className="text-xs font-mono font-bold uppercase">Avg Compliance Score</span>
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-3xl font-black font-mono text-[#141414]">{avgCompliance}%</div>
          <p className="text-[11px] font-mono text-emerald-700 font-bold mt-1">
            Across {totalCampaigns} Active Statutory Scopes
          </p>
        </div>

        <div className="bg-white border-2 border-[#141414] rounded-2xl p-5 shadow-[4px_4px_0px_0px_#141414]">
          <div className="flex items-center justify-between text-neutral-600 mb-2">
            <span className="text-xs font-mono font-bold uppercase">Audit Completion Rate</span>
            <CheckCircle2 className="w-5 h-5 text-indigo-600" />
          </div>
          <div className="text-3xl font-black font-mono text-[#141414]">{totalCompletionRate}%</div>
          <p className="text-[11px] font-mono text-indigo-700 font-bold mt-1">
            50-Control Evidence Evaluation Progress
          </p>
        </div>

        <div className="bg-white border-2 border-[#141414] rounded-2xl p-5 shadow-[4px_4px_0px_0px_#141414]">
          <div className="flex items-center justify-between text-neutral-600 mb-2">
            <span className="text-xs font-mono font-bold uppercase">Residual Risk Score</span>
            <TrendingDown className="w-5 h-5 text-amber-600" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-black font-mono text-[#141414]">{avgResidual}</span>
            <span className="text-xs font-mono text-neutral-500">/ 25 (Inherent: {avgInherent})</span>
          </div>
          <p className="text-[11px] font-mono text-amber-700 font-bold mt-1">
            {riskReduction}% Safeguard Risk Mitigation Delta
          </p>
        </div>

        <div className="bg-white border-2 border-[#141414] rounded-2xl p-5 shadow-[4px_4px_0px_0px_#141414]">
          <div className="flex items-center justify-between text-neutral-600 mb-2">
            <span className="text-xs font-mono font-bold uppercase">AI / Minors Risk Scopes</span>
            <Cpu className="w-5 h-5 text-cyan-600" />
          </div>
          <div className="text-3xl font-black font-mono text-[#141414]">
            {campaigns.filter(c => c.usesAiMlModels || c.processesChildData).length}
          </div>
          <p className="text-[11px] font-mono text-cyan-700 font-bold mt-1">
            Enhanced DPDPA Sec. 9 & ISO/IEC 42001 (AIMS) Audit
          </p>
        </div>
      </div>

      {/* Main Chart 1: Campaign Compliance & Risk Scores */}
      <div className="bg-white border-2 border-[#141414] rounded-2xl p-6 shadow-[5px_5px_0px_0px_#141414] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-neutral-200 pb-3">
          <div>
            <span className="text-xs font-mono font-bold uppercase text-amber-600 tracking-wider">
              01. SCOPE COMPARATIVE METRICS
            </span>
            <h3 className="text-xl font-black font-serif text-[#141414]">
              Active Scope Compliance Score & Residual Risk Comparison
            </h3>
          </div>
          <div className="flex items-center space-x-3 text-xs font-mono font-bold">
            <span className="flex items-center space-x-1">
              <span className="w-3 h-3 bg-emerald-500 border border-[#141414] rounded-sm inline-block" />
              <span>Compliance Score (%)</span>
            </span>
            <span className="flex items-center space-x-1">
              <span className="w-3 h-3 bg-indigo-500 border border-[#141414] rounded-sm inline-block" />
              <span>Completion Rate (%)</span>
            </span>
            <span className="flex items-center space-x-1">
              <span className="w-3 h-3 bg-rose-500 rounded-full inline-block" />
              <span>Residual Risk (1-25)</span>
            </span>
          </div>
        </div>

        <div className="h-80 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={campaignChartData} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 11, fontFamily: 'monospace', fill: '#141414', fontWeight: 'bold' }} 
              />
              <YAxis 
                yAxisId="left" 
                domain={[0, 100]} 
                tick={{ fontSize: 11, fontFamily: 'monospace', fill: '#141414' }} 
                label={{ value: 'Percentage (%)', angle: -90, position: 'insideLeft', style: { fontSize: 11, fontFamily: 'monospace' } }}
              />
              <YAxis 
                yAxisId="right" 
                orientation="right" 
                domain={[0, 25]} 
                tick={{ fontSize: 11, fontFamily: 'monospace', fill: '#141414' }} 
                label={{ value: 'Risk Score (1-25)', angle: 90, position: 'insideRight', style: { fontSize: 11, fontFamily: 'monospace' } }}
              />
              <Tooltip 
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-[#141414] text-white p-3 rounded-xl border-2 border-white shadow-xl text-xs font-mono space-y-1.5 max-w-xs">
                        <p className="font-bold text-amber-400 font-serif text-sm border-b border-neutral-700 pb-1">
                          {data.fullName}
                        </p>
                        <p>Type: <span className="font-bold text-white">{data.entityType}</span></p>
                        <p>Compliance Score: <span className="font-bold text-emerald-400">{data.complianceScore}%</span></p>
                        <p>Completion Rate: <span className="font-bold text-indigo-300">{data.completionRate}%</span></p>
                        <p>Inherent Risk: <span className="font-bold text-amber-300">{data.inherentRisk} / 25</span></p>
                        <p>Residual Risk: <span className="font-bold text-rose-400">{data.residualRisk} / 25 ({data.riskRating})</span></p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar yAxisId="left" dataKey="complianceScore" name="Compliance Score (%)" fill="#10b981" radius={[4, 4, 0, 0]} barSize={28} />
              <Bar yAxisId="left" dataKey="completionRate" name="Completion Rate (%)" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={20} />
              <Line yAxisId="right" type="monotone" dataKey="residualRisk" name="Residual Risk" stroke="#f43f5e" strokeWidth={3} dot={{ r: 6, fill: '#f43f5e', stroke: '#141414', strokeWidth: 2 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grid for Chart 2 & Chart 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sector Compliance & Risk Breakdown */}
        <div className="bg-white border-2 border-[#141414] rounded-2xl p-6 shadow-[5px_5px_0px_0px_#141414] space-y-4">
          <div className="border-b-2 border-neutral-200 pb-3">
            <span className="text-xs font-mono font-bold uppercase text-indigo-600 tracking-wider">
              02. SECTOR COMPLIANCE BREAKDOWN
            </span>
            <h3 className="text-lg font-black font-serif text-[#141414]">
              Sector-Wise Compliance vs. Residual Risk
            </h3>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectorChartData} margin={{ top: 10, right: 10, bottom: 20, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis dataKey="sectorName" tick={{ fontSize: 10, fontFamily: 'monospace', fill: '#141414' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fontFamily: 'monospace' }} />
                <Tooltip 
                  formatter={(value: any, name: string) => [
                    `${value}${name.includes('Compliance') ? '%' : ''}`, 
                    name
                  ]}
                />
                <Legend wrapperStyle={{ fontSize: 11, fontFamily: 'monospace' }} />
                <Bar dataKey="avgCompliance" name="Avg Compliance (%)" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="avgResidualRisk" name="Avg Residual Risk" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Scope Type Taxonomy Breakdown */}
        <div className="bg-white border-2 border-[#141414] rounded-2xl p-6 shadow-[5px_5px_0px_0px_#141414] space-y-4">
          <div className="border-b-2 border-neutral-200 pb-3">
            <span className="text-xs font-mono font-bold uppercase text-emerald-600 tracking-wider">
              03. SCOPE TAXONOMY DISTRIBUTION
            </span>
            <h3 className="text-lg font-black font-serif text-[#141414]">
              Assessment Scopes by Project Type
            </h3>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scopeTypeData} layout="vertical" margin={{ top: 10, right: 20, bottom: 10, left: 30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fontFamily: 'monospace' }} />
                <YAxis dataKey="type" type="category" tick={{ fontSize: 11, fontFamily: 'monospace', fontWeight: 'bold' }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11, fontFamily: 'monospace' }} />
                <Bar dataKey="avgCompliance" name="Avg Compliance (%)" fill="#06b6d4" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Aggregate Assessment Summary Table */}
      <div className="bg-white border-2 border-[#141414] rounded-2xl p-6 shadow-[5px_5px_0px_0px_#141414] space-y-4">
        <div className="flex items-center justify-between border-b-2 border-neutral-200 pb-3">
          <div>
            <span className="text-xs font-mono font-bold uppercase text-neutral-600 tracking-wider">
              04. STATUTORY SCOPE REGISTRY SUMMARY
            </span>
            <h3 className="text-xl font-black font-serif text-[#141414]">
              Active Scope Audit Overview
            </h3>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-xs">
            <thead>
              <tr className="bg-[#141414] text-white">
                <th className="p-3 font-bold border-b-2 border-[#141414]">Scope Title</th>
                <th className="p-3 font-bold border-b-2 border-[#141414]">Type</th>
                <th className="p-3 font-bold border-b-2 border-[#141414]">Sector</th>
                <th className="p-3 font-bold border-b-2 border-[#141414] text-center">Compliance</th>
                <th className="p-3 font-bold border-b-2 border-[#141414] text-center">Completion Rate</th>
                <th className="p-3 font-bold border-b-2 border-[#141414] text-center">Inherent Risk</th>
                <th className="p-3 font-bold border-b-2 border-[#141414] text-center">Residual Risk</th>
                <th className="p-3 font-bold border-b-2 border-[#141414] text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {campaigns.map((c) => {
                const controlsCount = Object.keys(c.scores || {}).length;
                const completionPct = Math.min(100, Math.round((controlsCount / 50) * 100));

                let ratingBadge = 'bg-emerald-100 text-emerald-800 border-emerald-600';
                if (c.residualRiskRating === 'CRITICAL') ratingBadge = 'bg-rose-100 text-rose-800 border-rose-600 font-bold';
                if (c.residualRiskRating === 'HIGH') ratingBadge = 'bg-orange-100 text-orange-800 border-orange-600 font-bold';
                if (c.residualRiskRating === 'MEDIUM') ratingBadge = 'bg-amber-100 text-amber-800 border-amber-600';

                return (
                  <tr key={c.assessmentId} className="hover:bg-neutral-50 transition">
                    <td className="p-3 font-bold text-[#141414] font-serif text-sm">
                      {c.title}
                      {c.contextScope && (
                        <p className="text-[10px] font-sans font-normal text-neutral-500 line-clamp-1 mt-0.5">
                          {c.contextScope}
                        </p>
                      )}
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 bg-[#141414] text-amber-300 text-[10px] rounded font-bold">
                        {c.entityType}
                      </span>
                    </td>
                    <td className="p-3 text-neutral-700 font-semibold">{c.sectorId}</td>
                    <td className="p-3 text-center">
                      <span className="font-extrabold text-emerald-700 text-sm">{c.overallComplianceScore}%</span>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-16 bg-neutral-200 h-2 rounded-full overflow-hidden border border-[#141414]">
                          <div className="bg-indigo-600 h-full" style={{ width: `${completionPct}%` }} />
                        </div>
                        <span className="font-bold text-xs">{completionPct}%</span>
                      </div>
                    </td>
                    <td className="p-3 text-center font-bold text-amber-800">{c.inherentRiskScore} / 25</td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded border text-[10px] font-bold ${ratingBadge}`}>
                        {c.residualRiskScore} / 25 ({c.residualRiskRating})
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => onSelectCampaign(c)}
                        className="px-3 py-1 bg-[#141414] hover:bg-neutral-800 text-white text-[11px] font-bold rounded-lg border border-[#141414] transition inline-flex items-center space-x-1"
                      >
                        <span>Inspect</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
