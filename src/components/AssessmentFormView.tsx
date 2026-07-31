import React, { useState, useEffect } from 'react';
import { AssessmentCampaign, UserGovernanceRole, AssessmentControlScore, FindingSeverity, SectorRegulatoryContext, ScopeCategory } from '../types';
import { CONTROLS_MASTER, RISK_DOMAINS } from '../data/controlsMaster';
import { SECTOR_PROFILES } from '../data/sectors';
import { calculateEnterpriseRisk } from '../utils/riskEngine';
import { 
  ShieldCheck, 
  Save, 
  Send, 
  AlertTriangle, 
  CheckCircle2, 
  Lock, 
  Scale, 
  FileText, 
  Cpu, 
  UserCheck, 
  Database, 
  Network, 
  Users, 
  Sliders, 
  Award, 
  Bot, 
  ArrowLeft,
  Paperclip,
  Clock,
  Sparkles,
  ExternalLink
} from 'lucide-react';

interface AssessmentFormViewProps {
  campaign: AssessmentCampaign;
  currentRole: UserGovernanceRole;
  onSaveCampaign: (updatedCampaign: AssessmentCampaign) => void;
  onBackToDashboard: () => void;
  onOpenAiAdvisor: () => void;
  onOpenSectorModal: () => void;
}

export const AssessmentFormView: React.FC<AssessmentFormViewProps> = ({
  campaign,
  currentRole,
  onSaveCampaign,
  onBackToDashboard,
  onOpenAiAdvisor,
  onOpenSectorModal
}) => {
  const [activeTab, setActiveTab] = useState<'SCOPE' | 'CONTROLS' | 'AUDITOR_LINE2' | 'DPO_LINE3'>('CONTROLS');
  const [activeDomainId, setActiveDomainId] = useState<number>(1);

  // Form State
  const [scores, setScores] = useState<Record<number, AssessmentControlScore>>(campaign.scores || {});
  const [auditorReviews, setAuditorReviews] = useState<Record<number, any>>(campaign.auditorReviews || {});
  
  // Scope fields
  const [title, setTitle] = useState(campaign.title);
  const [entityName, setEntityName] = useState(campaign.entityName || '');
  const [entityType, setEntityType] = useState<ScopeCategory>(campaign.entityType || 'Project');
  const [contextScope, setContextScope] = useState(campaign.contextScope || campaign.description || '');
  const [sectorId, setSectorId] = useState<SectorRegulatoryContext>(campaign.sectorId || 'SEC_TECH');
  const [usesAiMlModels, setUsesAiMlModels] = useState(campaign.usesAiMlModels);
  const [processesChildData, setProcessesChildData] = useState(campaign.processesChildData);
  const [businessOwnerEmail, setBusinessOwnerEmail] = useState(campaign.businessOwnerEmail || '');
  const [assignedAuditorEmail, setAssignedAuditorEmail] = useState(campaign.assignedAuditorEmail || '');
  const [customBaseRiskOffset, setCustomBaseRiskOffset] = useState(campaign.customBaseRiskOffset || 1);

  const [isPolishingScope, setIsPolishingScope] = useState(false);
  const [scopePolishNotice, setScopePolishNotice] = useState<string | null>(null);

  const handlePolishScopeInForm = async () => {
    if (!contextScope.trim()) return;

    setIsPolishingScope(true);
    setScopePolishNotice(null);

    try {
      let customEndpoint = '';
      let customModel = '';
      let apiKey = '';
      try {
        const saved = localStorage.getItem('pia_llm_config');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.customEndpoint) customEndpoint = parsed.customEndpoint;
          if (parsed.customModel) customModel = parsed.customModel;
          if (parsed.apiKey) apiKey = parsed.apiKey;
        }
      } catch (e) {
        console.error('Error reading pia_llm_config', e);
      }

      const res = await fetch('/api/ai/polish-scope', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contextScope,
          entityType,
          usesAiMlModels,
          sectorId,
          customEndpoint,
          customModel,
          apiKey
        })
      });

      const data = await res.json();
      if (data.polishedScope) {
        setContextScope(data.polishedScope);
        setScopePolishNotice(`✨ Scope & Context polished with statutory language (${data.providerUsed || 'AI Engine'})!`);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsPolishingScope(false);
    }
  };

  // DPO Signoff fields
  const [dpoApprovalNotes, setDpoApprovalNotes] = useState(campaign.dpoApprovalNotes || '');
  const [dpoSignerName, setDpoSignerName] = useState(campaign.dpoSignerName || 'Amit Kumar (DPO)');
  const [acceptResidualRisk, setAcceptResidualRisk] = useState(campaign.status === 'Approved');

  // Compute live risk scores
  const riskResult = calculateEnterpriseRisk(
    scores,
    campaign.inherentLikelihood || 3,
    campaign.inherentImpact || 3,
    customBaseRiskOffset
  );

  const handleScoreChange = (controlId: number, scoreValue: number) => {
    setScores(prev => ({
      ...prev,
      [controlId]: {
        ...(prev[controlId] || { controlId }),
        scoreValue
      }
    }));
  };

  const handleAuditorOverrideChange = (controlId: number, auditorScore: number, severity: FindingSeverity, comments: string, deadline: string) => {
    setAuditorReviews(prev => ({
      ...prev,
      [controlId]: {
        assessmentId: campaign.assessmentId,
        controlId,
        auditorScore,
        findingSeverity: severity,
        auditorComments: comments,
        remediationDeadline: deadline,
        reviewedAt: new Date().toISOString()
      }
    }));

    // Sync score object for calculation
    setScores(prev => ({
      ...prev,
      [controlId]: {
        ...(prev[controlId] || { controlId, scoreValue: 0 }),
        auditorScoreValue: auditorScore
      }
    }));
  };

  const handleSaveDraft = () => {
    const updated: AssessmentCampaign = {
      ...campaign,
      title,
      entityName,
      entityType,
      contextScope,
      description: contextScope,
      sectorId,
      usesAiMlModels,
      processesChildData,
      businessOwnerEmail,
      assignedAuditorEmail,
      customBaseRiskOffset,
      scores,
      auditorReviews,
      overallComplianceScore: riskResult.overallComplianceScore,
      residualRiskScore: riskResult.residualRiskScore,
      residualRiskRating: riskResult.residualRiskRating,
      dpoApprovalNotes,
      dpoSignerName,
      status: campaign.status === 'Draft' ? 'Submitted' : campaign.status,
      updatedAt: new Date().toISOString()
    };
    onSaveCampaign(updated);
  };

  const handleDpoApprove = () => {
    if (!acceptResidualRisk) {
      alert('Please check the box to accept the residual risk before DPO sign-off.');
      return;
    }
    const updated: AssessmentCampaign = {
      ...campaign,
      title,
      entityName,
      entityType,
      contextScope,
      description: contextScope,
      sectorId,
      usesAiMlModels,
      processesChildData,
      customBaseRiskOffset,
      scores,
      auditorReviews,
      overallComplianceScore: riskResult.overallComplianceScore,
      residualRiskScore: riskResult.residualRiskScore,
      residualRiskRating: riskResult.residualRiskRating,
      dpoApprovalNotes,
      dpoSignerName,
      dpoSignedAt: new Date().toISOString(),
      status: 'Approved',
      bid: campaign.bid || `PIA-BE-IN-2026-${String(100000 + campaign.assessmentId)}`,
      updatedAt: new Date().toISOString()
    };
    onSaveCampaign(updated);
  };

  // Domain progress calculations
  const answeredCount = Object.keys(scores).length;
  const totalControls = CONTROLS_MASTER.length;
  const overallProgress = Math.round((answeredCount / totalControls) * 100);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#141414] text-white p-4 rounded-2xl border-2 border-[#141414] shadow-[4px_4px_0px_0px_#141414]">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBackToDashboard}
            className="p-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-xl transition border border-neutral-700"
            title="Back to Campaign Dashboard"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 bg-amber-500 text-[#141414] font-mono font-bold text-[10px] rounded uppercase">
                {entityType} SCOPE
              </span>
              <span className="text-xs text-neutral-400 font-mono">ID: #{campaign.assessmentId}</span>
              {campaign.bid && (
                <span className="px-2 py-0.5 bg-emerald-950 text-emerald-300 border border-emerald-800 rounded font-mono text-[10px] font-bold">
                  BID: {campaign.bid}
                </span>
              )}
            </div>
            <h2 className="text-xl font-black font-serif text-white mt-0.5">{title}</h2>
          </div>
        </div>

        {/* Live Gauges & Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-neutral-900 px-3 py-1.5 rounded-xl border border-neutral-800 text-xs font-mono">
            <span className="text-neutral-400 block text-[9px] uppercase font-bold">Compliance Score</span>
            <span className="text-base font-black text-emerald-400">{riskResult.overallComplianceScore}%</span>
          </div>

          <div className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold ${riskResult.riskBgClass}`}>
            <span className="block text-[9px] uppercase opacity-70">Residual Risk</span>
            <span className="text-base font-black">{riskResult.residualRiskRating} ({riskResult.residualRiskScore})</span>
          </div>

          <button
            onClick={onOpenAiAdvisor}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl border border-emerald-400 transition flex items-center space-x-1.5 shadow"
          >
            <Bot className="w-4 h-4 text-emerald-200" />
            <span>AI Risk Advisor</span>
          </button>

          <button
            onClick={handleSaveDraft}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-[#141414] font-black text-xs border-2 border-white rounded-xl transition flex items-center space-x-1.5 shadow"
          >
            <Save className="w-4 h-4" />
            <span>Save Assessment</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-2 border-[#141414] rounded-xl p-1.5 flex flex-wrap gap-2 shadow-[3px_3px_0px_0px_#141414]">
        <button
          onClick={() => setActiveTab('CONTROLS')}
          className={`px-4 py-2.5 rounded-lg text-xs font-mono font-bold transition flex items-center space-x-2 ${
            activeTab === 'CONTROLS'
              ? 'bg-[#141414] text-amber-400 shadow'
              : 'text-[#141414] hover:bg-neutral-100'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>1. 50 Statutory Controls ({overallProgress}%)</span>
        </button>

        <button
          onClick={() => setActiveTab('SCOPE')}
          className={`px-4 py-2.5 rounded-lg text-xs font-mono font-bold transition flex items-center space-x-2 ${
            activeTab === 'SCOPE'
              ? 'bg-[#141414] text-amber-400 shadow'
              : 'text-[#141414] hover:bg-neutral-100'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>2. Entity Scope Boundaries</span>
        </button>

        <button
          onClick={() => setActiveTab('AUDITOR_LINE2')}
          className={`px-4 py-2.5 rounded-lg text-xs font-mono font-bold transition flex items-center space-x-2 ${
            activeTab === 'AUDITOR_LINE2'
              ? 'bg-[#141414] text-indigo-300 shadow'
              : 'text-[#141414] hover:bg-neutral-100'
          }`}
        >
          <Scale className="w-4 h-4 text-indigo-500" />
          <span>3. Line 2 Auditor Override Panel</span>
        </button>

        <button
          onClick={() => setActiveTab('DPO_LINE3')}
          className={`px-4 py-2.5 rounded-lg text-xs font-mono font-bold transition flex items-center space-x-2 ${
            activeTab === 'DPO_LINE3'
              ? 'bg-[#141414] text-emerald-300 shadow'
              : 'text-[#141414] hover:bg-neutral-100'
          }`}
        >
          <Award className="w-4 h-4 text-emerald-500" />
          <span>4. Line 3 DPO Executive Sign-Off</span>
        </button>
      </div>

      {/* TAB 1: 50 STATUTORY CONTROLS GRID */}
      {activeTab === 'CONTROLS' && (
        <div className="space-y-6">
          {/* Domain Tabs Bar */}
          <div className="bg-[#141414] text-white p-3 rounded-2xl border-2 border-[#141414] shadow-[3px_3px_0px_0px_#141414] overflow-x-auto">
            <span className="text-[10px] font-mono uppercase text-amber-400 font-bold block mb-2 px-1">
              Select Statutory Risk Domain (10 Domains):
            </span>
            <div className="flex space-x-2 min-w-max">
              {RISK_DOMAINS.map((domain) => {
                const domainControls = CONTROLS_MASTER.filter(c => c.categoryId === domain.id);
                const domainAnswered = domainControls.filter(c => scores[c.controlId] !== undefined).length;

                return (
                  <button
                    key={domain.id}
                    onClick={() => setActiveDomainId(domain.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold border transition flex items-center space-x-2 ${
                      activeDomainId === domain.id
                        ? 'bg-amber-500 text-[#141414] border-amber-400 shadow'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700 hover:text-white'
                    }`}
                  >
                    <span>{domain.id}. {domain.name}</span>
                    <span className="px-1.5 py-0.2 bg-black/30 rounded text-[9px]">
                      {domainAnswered}/{domainControls.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Controls list for selected domain */}
          <div className="space-y-4">
            {CONTROLS_MASTER.filter(c => c.categoryId === activeDomainId).map((ctrl) => {
              const currentScore = scores[ctrl.controlId]?.scoreValue ?? 0;
              const auditorOverride = auditorReviews[ctrl.controlId];

              return (
                <div
                  key={ctrl.controlId}
                  className="bg-white border-2 border-[#141414] rounded-2xl p-5 shadow-[4px_4px_0px_0px_#141414] space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-neutral-200 pb-3">
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-1 bg-[#141414] text-amber-400 font-mono font-bold text-xs rounded">
                        Control #{ctrl.controlId}
                      </span>
                      <span className="px-2.5 py-1 bg-amber-100 text-amber-900 border border-amber-800 rounded font-mono text-xs font-extrabold">
                        {ctrl.statutoryRef}
                      </span>
                      {ctrl.isoMapping && (
                        <span className="px-2 py-0.5 bg-cyan-100 text-cyan-900 border border-cyan-800 rounded font-mono text-[10px] font-bold">
                          {ctrl.isoMapping}
                        </span>
                      )}
                    </div>

                    {auditorOverride && (
                      <span className="px-2.5 py-0.5 bg-indigo-100 text-indigo-900 border border-indigo-800 rounded font-mono text-xs font-bold">
                        Line 2 Override: {auditorOverride.auditorScore}/2 ({auditorOverride.findingSeverity})
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-base font-black font-serif text-[#141414]">{ctrl.title}</h3>
                    <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{ctrl.description}</p>
                  </div>

                  {/* 3-Point Radio Selector */}
                  <div className="space-y-2 pt-1">
                    <span className="text-xs font-mono font-bold text-[#141414] uppercase block">
                      Implementation Score Evaluation:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { val: 0, label: '0 - Non-Compliant', desc: 'Unimplemented / No Policy' },
                        { val: 1, label: '1 - Partially Implemented', desc: 'Draft Policy / Informal Controls' },
                        { val: 2, label: '2 - Fully Implemented', desc: 'Audited & Automated Technical Control' }
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => handleScoreChange(ctrl.controlId, opt.val)}
                          className={`p-3 rounded-xl border-2 text-left transition flex flex-col justify-between ${
                            currentScore === opt.val
                              ? 'bg-[#141414] text-amber-400 border-[#141414] shadow-[2px_2px_0px_0px_#F59E0B]'
                              : 'bg-neutral-50 text-[#141414] border-neutral-300 hover:bg-neutral-100'
                          }`}
                        >
                          <span className="font-mono font-bold text-xs block">{opt.label}</span>
                          <span className="text-[10px] text-neutral-500 mt-1 block">{opt.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Evidence Notes & File Upload Mock Input */}
                  <div className="pt-2 border-t border-neutral-200 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                    <div>
                      <span className="text-neutral-500 font-bold block mb-1">Evidence & Implementation Notes:</span>
                      <input
                        type="text"
                        value={scores[ctrl.controlId]?.notes || ''}
                        onChange={(e) => setScores(prev => ({
                          ...prev,
                          [ctrl.controlId]: { ...(prev[ctrl.controlId] || { controlId: ctrl.controlId, scoreValue: 0 }), notes: e.target.value }
                        }))}
                        placeholder="e.g. Policy URL, encryption algorithm, SIEM log config..."
                        className="w-full px-3 py-1.5 bg-neutral-50 border border-neutral-300 rounded-lg text-[#141414] focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div>
                      <span className="text-neutral-500 font-bold block mb-1">File Attachment URL:</span>
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={scores[ctrl.controlId]?.evidenceUrl || ''}
                          onChange={(e) => setScores(prev => ({
                            ...prev,
                            [ctrl.controlId]: { ...(prev[ctrl.controlId] || { controlId: ctrl.controlId, scoreValue: 0 }), evidenceUrl: e.target.value }
                          }))}
                          placeholder="https://evidence-vault.internal/doc-102.pdf"
                          className="w-full px-3 py-1.5 bg-neutral-50 border border-neutral-300 rounded-lg text-[#141414] focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                        <button className="px-3 py-1.5 bg-[#141414] text-white font-bold rounded-lg border border-[#141414] hover:bg-amber-500 hover:text-[#141414] transition shrink-0">
                          <Paperclip className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: ENTITY SCOPE BOUNDARIES */}
      {activeTab === 'SCOPE' && (
        <div className="bg-white border-2 border-[#141414] rounded-2xl p-6 shadow-[5px_5px_0px_0px_#141414] space-y-6">
          <div className="border-b-2 border-neutral-200 pb-3">
            <h3 className="text-xl font-black font-serif text-[#141414]">Organizational Entity Taxonomy & Boundaries</h3>
            <p className="text-xs text-neutral-600 mt-1">
              Define target legal entity, scope taxonomy category, sector regulatory context, and special algorithmic flags.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-mono">
            <div>
              <label className="font-bold text-[#141414] block mb-1">Assessment Title:</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-2.5 bg-neutral-50 border-2 border-[#141414] rounded-xl text-[#141414] focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="font-bold text-[#141414] block mb-1">Entity Scope Name:</label>
              <input
                type="text"
                value={entityName}
                onChange={(e) => setEntityName(e.target.value)}
                className="w-full p-2.5 bg-neutral-50 border-2 border-[#141414] rounded-xl text-[#141414] focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="font-bold text-[#141414] block mb-1">Scope Category Taxonomy:</label>
              <select
                value={entityType}
                onChange={(e) => setEntityType(e.target.value as ScopeCategory)}
                className="w-full p-2.5 bg-neutral-50 border-2 border-[#141414] rounded-xl text-[#141414]"
              >
                <option value="Project">Project - Engineering & Migration</option>
                <option value="Process">Process - Operational Workflows (HR, KYC, Payroll)</option>
                <option value="Application">Application - Production Portals & DBs</option>
                <option value="POC">POC - Feasibility with Test/Masked Data</option>
                <option value="Pilot">Pilot - Controlled Production Rollout</option>
                <option value="AI_Launch">AI Launch - Production AI/ML Models & LLMs</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-[#141414] block mb-1">Sector Regulatory Context:</label>
              <select
                value={sectorId}
                onChange={(e) => setSectorId(e.target.value as SectorRegulatoryContext)}
                className="w-full p-2.5 bg-neutral-50 border-2 border-[#141414] rounded-xl text-[#141414]"
              >
                {SECTOR_PROFILES.map((sec) => (
                  <option key={sec.id} value={sec.id}>
                    {sec.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-1 sm:col-span-2 space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="font-bold text-[#141414] block">User-Defined Context / Scope of Work:</label>
                <button
                  type="button"
                  onClick={handlePolishScopeInForm}
                  disabled={isPolishingScope}
                  className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-[#141414] font-mono font-black text-[11px] border border-[#141414] rounded-lg shadow-sm transition flex items-center space-x-1 disabled:opacity-50"
                  title="Polish draft context using AI model"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>{isPolishingScope ? 'Polishing Scope...' : '✨ Polish Scope & Context (AI)'}</span>
                </button>
              </div>

              <textarea
                rows={4}
                value={contextScope}
                onChange={(e) => setContextScope(e.target.value)}
                placeholder="Describe operational scope, PII processing context, vendors, and cloud storage..."
                className="w-full p-3 bg-neutral-50 border-2 border-[#141414] rounded-xl text-xs text-[#141414] font-sans leading-relaxed focus:ring-2 focus:ring-amber-500 shadow-sm"
              />

              {scopePolishNotice && (
                <div className="bg-emerald-100 border border-emerald-500 text-emerald-900 px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                  <span>{scopePolishNotice}</span>
                </div>
              )}
            </div>

            <div>
              <label className="font-bold text-[#141414] block mb-1">Business Lead Email (Line 1):</label>
              <input
                type="email"
                value={businessOwnerEmail}
                onChange={(e) => setBusinessOwnerEmail(e.target.value)}
                className="w-full p-2.5 bg-neutral-50 border-2 border-[#141414] rounded-xl text-[#141414]"
              />
            </div>

            <div>
              <label className="font-bold text-[#141414] block mb-1">Assigned Compliance Auditor (Line 2):</label>
              <input
                type="email"
                value={assignedAuditorEmail}
                onChange={(e) => setAssignedAuditorEmail(e.target.value)}
                className="w-full p-2.5 bg-neutral-50 border-2 border-[#141414] rounded-xl text-[#141414]"
              />
            </div>
          </div>

          {/* Special Statutory Flags */}
          <div className="bg-[#141414] text-white p-4 rounded-xl space-y-3 font-mono text-xs">
            <span className="text-amber-400 font-bold uppercase block">Special Statutory & Algorithmic Flags:</span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex items-center space-x-3 cursor-pointer bg-neutral-900 p-3 rounded-lg border border-neutral-800 hover:border-amber-500">
                <input
                  type="checkbox"
                  checked={usesAiMlModels}
                  onChange={(e) => setUsesAiMlModels(e.target.checked)}
                  className="w-4 h-4 accent-amber-500"
                />
                <div>
                  <span className="font-bold text-white block">uses_ai_ml_models</span>
                  <span className="text-[10px] text-neutral-400 block">Triggers ISO/IEC 42001 AI Management System (AIMS) Risk Controls & Algorithmic Protection</span>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer bg-neutral-900 p-3 rounded-lg border border-neutral-800 hover:border-amber-500">
                <input
                  type="checkbox"
                  checked={processesChildData}
                  onChange={(e) => setProcessesChildData(e.target.checked)}
                  className="w-4 h-4 accent-amber-500"
                />
                <div>
                  <span className="font-bold text-white block">processes_child_data</span>
                  <span className="text-[10px] text-neutral-400 block">Triggers Sec. 9 Verifiable Parental Consent & Anti-Tracking</span>
                </div>
              </label>
            </div>
          </div>

          {/* Sector Showcase Button */}
          <div className="pt-2">
            <button
              onClick={onOpenSectorModal}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl border border-indigo-400 transition flex items-center space-x-2 shadow"
            >
              <Sliders className="w-4 h-4" />
              <span>View Prioritized Regulatory Rules & Customize Base Risk (+{customBaseRiskOffset})</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: LINE 2 AUDITOR OVERRIDE PANEL */}
      {activeTab === 'AUDITOR_LINE2' && (
        <div className="bg-white border-2 border-[#141414] rounded-2xl p-6 shadow-[5px_5px_0px_0px_#141414] space-y-6">
          <div className="border-b-2 border-neutral-200 pb-3 flex items-center justify-between">
            <div>
              <span className="px-2.5 py-1 bg-indigo-900 text-indigo-200 font-mono font-bold text-xs rounded uppercase">
                LINE 2 INDEPENDENT DEFENSE
              </span>
              <h3 className="text-xl font-black font-serif text-[#141414] mt-1">Compliance Auditor Review & Finding Severity</h3>
            </div>
            <Scale className="w-8 h-8 text-indigo-600" />
          </div>

          <div className="space-y-4">
            {CONTROLS_MASTER.slice(0, 10).map((ctrl) => {
              const review = auditorReviews[ctrl.controlId] || {};
              return (
                <div key={ctrl.controlId} className="bg-neutral-50 p-4 rounded-xl border-2 border-[#141414] space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#141414]">Control #{ctrl.controlId}: {ctrl.title}</span>
                    <span className="text-neutral-500">{ctrl.statutoryRef}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="font-bold block text-neutral-600 mb-1">Auditor Score Override:</label>
                      <select
                        value={review.auditorScore ?? (scores[ctrl.controlId]?.scoreValue || 0)}
                        onChange={(e) => handleAuditorOverrideChange(
                          ctrl.controlId,
                          Number(e.target.value),
                          review.findingSeverity || 'Observation',
                          review.auditorComments || '',
                          review.remediationDeadline || ''
                        )}
                        className="w-full p-2 bg-white border border-neutral-300 rounded-lg text-[#141414]"
                      >
                        <option value={0}>0 - Non-Compliant</option>
                        <option value={1}>1 - Partially Implemented</option>
                        <option value={2}>2 - Fully Implemented</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-bold block text-neutral-600 mb-1">Finding Severity:</label>
                      <select
                        value={review.findingSeverity || 'Observation'}
                        onChange={(e) => handleAuditorOverrideChange(
                          ctrl.controlId,
                          review.auditorScore ?? (scores[ctrl.controlId]?.scoreValue || 0),
                          e.target.value as FindingSeverity,
                          review.auditorComments || '',
                          review.remediationDeadline || ''
                        )}
                        className="w-full p-2 bg-white border border-neutral-300 rounded-lg text-[#141414]"
                      >
                        <option value="Critical">Critical</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                        <option value="Observation">Observation</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-bold block text-neutral-600 mb-1">Remediation Deadline:</label>
                      <input
                        type="date"
                        value={review.remediationDeadline || ''}
                        onChange={(e) => handleAuditorOverrideChange(
                          ctrl.controlId,
                          review.auditorScore ?? (scores[ctrl.controlId]?.scoreValue || 0),
                          review.findingSeverity || 'Observation',
                          review.auditorComments || '',
                          e.target.value
                        )}
                        className="w-full p-2 bg-white border border-neutral-300 rounded-lg text-[#141414]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold block text-neutral-600 mb-1">Auditor Comments & Evidence Review:</label>
                    <input
                      type="text"
                      value={review.auditorComments || ''}
                      onChange={(e) => handleAuditorOverrideChange(
                        ctrl.controlId,
                        review.auditorScore ?? (scores[ctrl.controlId]?.scoreValue || 0),
                        review.findingSeverity || 'Observation',
                        e.target.value,
                        review.remediationDeadline || ''
                      )}
                      placeholder="Enter auditor finding rationale..."
                      className="w-full p-2 bg-white border border-neutral-300 rounded-lg text-[#141414]"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: LINE 3 DPO EXECUTIVE SIGN-OFF */}
      {activeTab === 'DPO_LINE3' && (
        <div className="bg-[#141414] text-white border-2 border-[#141414] rounded-2xl p-6 shadow-[5px_5px_0px_0px_#141414] space-y-6">
          <div className="border-b border-neutral-800 pb-3 flex items-center justify-between">
            <div>
              <span className="px-2.5 py-1 bg-emerald-500 text-[#141414] font-mono font-bold text-xs rounded uppercase">
                LINE 3 BOARD DEFENSE
              </span>
              <h3 className="text-xl font-black font-serif text-white mt-1">DPO Executive Approval & Certificate Generation</h3>
            </div>
            <Award className="w-8 h-8 text-emerald-400" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 space-y-2">
              <span className="text-neutral-400 uppercase font-bold block">Compliance Score</span>
              <span className="text-3xl font-black text-emerald-400 block">{riskResult.overallComplianceScore}%</span>
              <span className="text-neutral-400 block text-[10px]">50 Statutory Controls Evaluated</span>
            </div>

            <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 space-y-2">
              <span className="text-neutral-400 uppercase font-bold block">Residual Risk Score</span>
              <span className="text-3xl font-black text-amber-300 block">{riskResult.residualRiskScore} / 25</span>
              <span className="text-neutral-400 block text-[10px]">Rating: {riskResult.residualRiskRating}</span>
            </div>
          </div>

          <div className="space-y-4 font-mono text-xs">
            <div>
              <label className="font-bold text-amber-400 block mb-1">DPO Signer Full Name:</label>
              <input
                type="text"
                value={dpoSignerName}
                onChange={(e) => setDpoSignerName(e.target.value)}
                className="w-full p-2.5 bg-neutral-900 border border-neutral-700 rounded-xl text-white"
              />
            </div>

            <div>
              <label className="font-bold text-amber-400 block mb-1">Executive Approval Notes & Recommendations:</label>
              <textarea
                rows={4}
                value={dpoApprovalNotes}
                onChange={(e) => setDpoApprovalNotes(e.target.value)}
                placeholder="Enter DPO sign-off rationale, residual risk conditions, or mandatory operational hold instructions..."
                className="w-full p-2.5 bg-neutral-900 border border-neutral-700 rounded-xl text-white"
              />
            </div>

            <label className="flex items-center space-x-3 cursor-pointer bg-neutral-900 p-4 rounded-xl border border-neutral-800 hover:border-emerald-500">
              <input
                type="checkbox"
                checked={acceptResidualRisk}
                onChange={(e) => setAcceptResidualRisk(e.target.checked)}
                className="w-5 h-5 accent-emerald-500"
              />
              <div>
                <span className="font-bold text-white block text-sm">Accept Residual Risk ({riskResult.residualRiskScore}) & Issue Official Certificate</span>
                <span className="text-[10px] text-neutral-400 block">I confirm that all statutory safeguards under DPDPA 2023 & ISO/IEC 42001 (AIMS) have been reviewed and approved.</span>
              </div>
            </label>

            <button
              onClick={handleDpoApprove}
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-[#141414] font-black text-sm border-2 border-white rounded-xl shadow-[4px_4px_0px_0px_#ffffff] transition flex items-center justify-center space-x-2"
            >
              <Award className="w-5 h-5" />
              <span>Sign Off & Issue Backend Audit ID (BID)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
