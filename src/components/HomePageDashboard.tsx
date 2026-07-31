import React, { useState } from 'react';
import { AssessmentCampaign, ScopeCategory, SectorRegulatoryContext, UserGovernanceRole } from '../types';
import { RiskHeatmapGrid } from './RiskHeatmapGrid';
import { RegulatoryComplianceOverview } from './RegulatoryComplianceOverview';
import { SECTOR_PROFILES } from '../data/sectors';
import { 
  ShieldCheck, 
  Plus, 
  Cpu, 
  Search, 
  Filter, 
  Layers, 
  Building, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Award, 
  ArrowRight, 
  ExternalLink,
  Clock,
  Lock,
  UserCheck,
  BarChart3,
  Grid
} from 'lucide-react';

interface HomePageDashboardProps {
  campaigns: AssessmentCampaign[];
  onNewCampaign: () => void;
  onSelectCampaign: (campaign: AssessmentCampaign) => void;
  onOpenCertificate: (campaign: AssessmentCampaign) => void;
  currentRole: UserGovernanceRole;
}

export const HomePageDashboard: React.FC<HomePageDashboardProps> = ({
  campaigns,
  onNewCampaign,
  onSelectCampaign,
  onOpenCertificate,
  currentRole
}) => {
  const [activeTab, setActiveTab] = useState<'REGISTRY' | 'COMPLIANCE_OVERVIEW'>('REGISTRY');
  const [selectedCategory, setSelectedCategory] = useState<ScopeCategory | 'ALL'>('ALL');
  const [selectedSector, setSelectedSector] = useState<SectorRegulatoryContext | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [heatmapView, setHeatmapView] = useState<'RESIDUAL' | 'INHERENT'>('RESIDUAL');

  // Compute executive metrics
  const totalCampaigns = campaigns.length;
  const avgCompliance = totalCampaigns > 0
    ? (campaigns.reduce((sum, c) => sum + c.overallComplianceScore, 0) / totalCampaigns).toFixed(1)
    : '0.0';
  const aiLaunchesCount = campaigns.filter(c => c.usesAiMlModels).length;
  const criticalRisksCount = campaigns.filter(c => c.residualRiskRating === 'CRITICAL' || c.residualRiskRating === 'HIGH').length;
  const pendingApprovalsCount = campaigns.filter(c => c.status !== 'Approved').length;

  // Filtered campaigns
  const filteredCampaigns = campaigns.filter((c) => {
    if (selectedCategory !== 'ALL' && c.entityType !== selectedCategory) return false;
    if (selectedSector !== 'ALL' && c.sectorId !== selectedSector) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        c.title.toLowerCase().includes(q) ||
        c.entityName?.toLowerCase().includes(q) ||
        c.orgName?.toLowerCase().includes(q) ||
        c.sectorId.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner Section */}
      <div className="bg-[#141414] text-[#F9F8F6] border-2 border-[#141414] rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0px_0px_#141414] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 bg-amber-500 text-[#141414] font-extrabold rounded uppercase tracking-wider">
                DPDPA 2026, ISO/IEC 42001 & ISO/IEC 27701 COMPLIANCE
              </span>
              <span className="px-2.5 py-1 bg-neutral-800 text-amber-300 border border-neutral-700 rounded font-bold">
                THREE LINES OF DEFENSE ACTIVE
              </span>
              <span className="text-neutral-400">Multi-Level Organizational Scope</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black font-serif tracking-tight text-white leading-tight">
              PIA under DPDPA
            </h2>

            <p className="text-neutral-300 text-sm sm:text-base font-serif italic leading-relaxed">
              Scope, evaluate, and audit statutory compliance campaigns across Projects, Business Processes, Production Applications, POCs, Pilots, and Production AI Launches. Normal use cases adhere to ISO/IEC 27701:2019 Privacy Information Management System (PIMS); AI & GenAI initiatives mandate ISO/IEC 42001:2023 Artificial Intelligence Management System (AIMS) clauses and risk controls.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3">
            <button
              onClick={onNewCampaign}
              className="px-6 py-3.5 bg-amber-500 hover:bg-amber-400 text-[#141414] font-black text-sm border-2 border-white rounded-xl shadow-[4px_4px_0px_0px_#ffffff] transition flex items-center justify-center space-x-2 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Plus className="w-5 h-5 stroke-[3]" />
              <span>Launch New Audit Campaign</span>
            </button>
          </div>
        </div>
      </div>

      {/* Executive Metrics Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-[#141414] text-[#F9F8F6] p-4 rounded-xl border-2 border-[#141414] shadow-[3px_3px_0px_0px_#141414]">
          <span className="text-[10px] font-mono text-neutral-400 uppercase font-bold block">Active Audit Scope</span>
          <div className="text-2xl font-black font-mono text-white mt-1">{totalCampaigns}</div>
          <span className="text-[10px] text-amber-400 font-serif italic">Across 3 Enterprise Entities</span>
        </div>

        <div className="bg-[#141414] text-[#F9F8F6] p-4 rounded-xl border-2 border-[#141414] shadow-[3px_3px_0px_0px_#141414]">
          <span className="text-[10px] font-mono text-neutral-400 uppercase font-bold block">Compliance Score</span>
          <div className="text-2xl font-black font-mono text-emerald-400 mt-1">{avgCompliance}%</div>
          <span className="text-[10px] text-emerald-300 font-serif italic">50 Statutory Controls</span>
        </div>

        <div className="bg-[#141414] text-[#F9F8F6] p-4 rounded-xl border-2 border-[#141414] shadow-[3px_3px_0px_0px_#141414]">
          <span className="text-[10px] font-mono text-neutral-400 uppercase font-bold block">AI / GenAI Launches</span>
          <div className="text-2xl font-black font-mono text-cyan-300 mt-1">{aiLaunchesCount}</div>
          <span className="text-[10px] text-cyan-400 font-serif italic">ISO/IEC 42001 AIMS Audit</span>
        </div>

        <div className="bg-[#141414] text-[#F9F8F6] p-4 rounded-xl border-2 border-[#141414] shadow-[3px_3px_0px_0px_#141414]">
          <span className="text-[10px] font-mono text-neutral-400 uppercase font-bold block">High/Critical Risks</span>
          <div className="text-2xl font-black font-mono text-rose-400 mt-1">{criticalRisksCount}</div>
          <span className="text-[10px] text-rose-300 font-serif italic">30-Day Remediation Plan</span>
        </div>

        <div className="bg-[#141414] text-[#F9F8F6] p-4 rounded-xl border-2 border-[#141414] shadow-[3px_3px_0px_0px_#141414]">
          <span className="text-[10px] font-mono text-neutral-400 uppercase font-bold block">Pending DPO Reviews</span>
          <div className="text-2xl font-black font-mono text-amber-300 mt-1">{pendingApprovalsCount}</div>
          <span className="text-[10px] text-amber-400 font-serif italic">Line 2 / Line 3 Defense</span>
        </div>
      </div>

      {/* Primary Dashboard Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-3 border-b-4 border-[#141414] pb-2 font-mono text-xs font-bold">
        <button
          onClick={() => setActiveTab('REGISTRY')}
          className={`px-5 py-2.5 rounded-xl border-2 border-[#141414] transition flex items-center space-x-2 ${
            activeTab === 'REGISTRY'
              ? 'bg-[#141414] text-amber-400 shadow-[3px_3px_0px_0px_#f59e0b]'
              : 'bg-white text-[#141414] hover:bg-neutral-100 shadow-[3px_3px_0px_0px_#141414]'
          }`}
        >
          <Grid className="w-4 h-4" />
          <span>Active Scope Registry & Risk Matrix</span>
        </button>

        <button
          onClick={() => setActiveTab('COMPLIANCE_OVERVIEW')}
          className={`px-5 py-2.5 rounded-xl border-2 border-[#141414] transition flex items-center space-x-2 ${
            activeTab === 'COMPLIANCE_OVERVIEW'
              ? 'bg-[#141414] text-amber-400 shadow-[3px_3px_0px_0px_#f59e0b]'
              : 'bg-white text-[#141414] hover:bg-neutral-100 shadow-[3px_3px_0px_0px_#141414]'
          }`}
        >
          <BarChart3 className="w-4 h-4 text-emerald-400" />
          <span>Regulatory Compliance Overview</span>
          <span className="px-2 py-0.5 bg-emerald-500 text-[#141414] text-[10px] rounded uppercase font-extrabold ml-1">
            Charts
          </span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'COMPLIANCE_OVERVIEW' ? (
        <RegulatoryComplianceOverview
          campaigns={campaigns}
          onSelectCampaign={onSelectCampaign}
        />
      ) : (
        <>
          {/* Interactive 5x5 Heatmap Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#141414]">
                01. STATUTORY RISK MATRIX VISUALIZER
              </span>
              <div className="flex bg-neutral-200 border-2 border-[#141414] rounded-lg p-0.5 text-xs font-mono font-bold">
                <button
                  onClick={() => setHeatmapView('RESIDUAL')}
                  className={`px-3 py-1 rounded transition ${
                    heatmapView === 'RESIDUAL' ? 'bg-[#141414] text-white' : 'text-[#141414] hover:bg-neutral-300'
                  }`}
                >
                  Residual Risk
                </button>
                <button
                  onClick={() => setHeatmapView('INHERENT')}
                  className={`px-3 py-1 rounded transition ${
                    heatmapView === 'INHERENT' ? 'bg-[#141414] text-white' : 'text-[#141414] hover:bg-neutral-300'
                  }`}
                >
                  Inherent Risk
                </button>
              </div>
            </div>

            <RiskHeatmapGrid
              campaigns={campaigns}
              onSelectCampaign={onSelectCampaign}
              viewType={heatmapView}
            />
          </div>

          {/* Campaign Registry Section & Filters */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#141414] pb-3">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#141414]">
                  02. ENTERPRISE ASSESSMENT CAMPAIGNS
                </span>
                <h3 className="text-2xl font-black font-serif text-[#141414] mt-0.5">
                  Active Scope Audit Registry
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Search input */}
                <div className="relative min-w-[200px]">
                  <Search className="w-4 h-4 text-[#141414] absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search scope, entity, sector..."
                    className="w-full pl-9 pr-3 py-1.5 bg-white border-2 border-[#141414] rounded-xl text-xs font-mono text-[#141414] focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-[2px_2px_0px_0px_#141414]"
                  />
                </div>
              </div>
            </div>

        {/* Filter Pills for Scope Category */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono font-bold text-[#141414]">Scope Type:</span>
          {(['ALL', 'Project', 'Process', 'Application', 'POC', 'Pilot', 'AI_Launch'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border-2 transition ${
                selectedCategory === cat
                  ? 'bg-[#141414] text-amber-400 border-[#141414] shadow-[2px_2px_0px_0px_#F59E0B]'
                  : 'bg-white text-[#141414] border-[#141414] hover:bg-neutral-100'
              }`}
            >
              {cat === 'ALL' ? 'All Scopes' : cat === 'AI_Launch' ? '🤖 AI Launch' : cat}
            </button>
          ))}
        </div>

        {/* Campaign Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCampaigns.map((campaign) => {
            let riskBadge = 'bg-emerald-500/20 text-emerald-800 border-emerald-600';
            if (campaign.residualRiskRating === 'CRITICAL') riskBadge = 'bg-rose-500/20 text-rose-800 border-rose-600 font-bold animate-pulse';
            if (campaign.residualRiskRating === 'HIGH') riskBadge = 'bg-orange-500/20 text-orange-800 border-orange-600 font-bold';
            if (campaign.residualRiskRating === 'MEDIUM') riskBadge = 'bg-amber-500/20 text-amber-800 border-amber-600';

            const sectorProfile = SECTOR_PROFILES.find(s => s.id === campaign.sectorId);

            return (
              <div
                key={campaign.assessmentId}
                className="bg-white border-2 border-[#141414] rounded-2xl p-5 shadow-[5px_5px_0px_0px_#141414] flex flex-col justify-between space-y-4 hover:translate-x-0.5 hover:-translate-y-0.5 transition"
              >
                <div>
                  {/* Top Tags */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-neutral-200 pb-2.5 mb-3">
                    <span className="px-2.5 py-0.5 bg-[#141414] text-amber-400 font-mono font-bold text-[10px] rounded uppercase">
                      {campaign.entityType}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-extrabold border ${riskBadge}`}>
                      {campaign.residualRiskRating} RISK ({campaign.residualRiskScore})
                    </span>
                  </div>

                  {/* Title & Entity */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono text-neutral-500 font-bold block truncate">
                      {campaign.orgName}
                    </span>
                    <h4 className="text-base font-black font-serif text-[#141414] leading-snug hover:text-amber-600 cursor-pointer" onClick={() => onSelectCampaign(campaign)}>
                      {campaign.title}
                    </h4>
                    <span className="text-xs font-mono text-indigo-700 font-bold block">
                      Scope: {campaign.entityName}
                    </span>
                  </div>

                  {/* Badges & Flags */}
                  <div className="flex flex-wrap gap-1.5 pt-3">
                    <span className="px-2 py-0.5 bg-neutral-100 border border-[#141414] text-[#141414] rounded text-[10px] font-mono font-bold">
                      {sectorProfile?.name.split('(')[0] || campaign.sectorId}
                    </span>
                    {campaign.usesAiMlModels && (
                      <span className="px-2 py-0.5 bg-cyan-100 border border-cyan-800 text-cyan-900 rounded text-[10px] font-mono font-bold flex items-center space-x-1">
                        <Cpu className="w-3 h-3 text-cyan-700" />
                        <span>ISO/IEC 42001 AIMS</span>
                      </span>
                    )}
                    {campaign.processesChildData && (
                      <span className="px-2 py-0.5 bg-rose-100 border border-rose-800 text-rose-900 rounded text-[10px] font-mono font-bold">
                        Sec. 9 Minors Data
                      </span>
                    )}
                  </div>
                </div>

                {/* Score & Footer Controls */}
                <div className="border-t-2 border-neutral-200 pt-3 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-neutral-600 font-bold">Compliance Score:</span>
                    <span className="font-extrabold text-[#141414] text-sm">{campaign.overallComplianceScore}%</span>
                  </div>

                  <div className="w-full bg-neutral-200 h-2 rounded-full overflow-hidden border border-[#141414]">
                    <div
                      className="bg-emerald-500 h-full transition-all duration-500"
                      style={{ width: `${campaign.overallComplianceScore}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      onClick={() => onSelectCampaign(campaign)}
                      className="flex-1 py-2 px-3 bg-[#141414] hover:bg-neutral-800 text-white font-bold text-xs rounded-xl border border-[#141414] transition flex items-center justify-center space-x-1"
                    >
                      <span>Audit Engine</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    {campaign.status === 'Approved' && (
                      <button
                        onClick={() => onOpenCertificate(campaign)}
                        className="py-2 px-3 bg-amber-500 hover:bg-amber-400 text-[#141414] font-extrabold text-xs rounded-xl border-2 border-[#141414] shadow-[2px_2px_0px_0px_#141414] transition flex items-center justify-center space-x-1"
                        title="View Official DPO Certificate"
                      >
                        <Award className="w-3 h-3" />
                        <span>Certificate</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
        </>
      )}
    </div>
  );
};
