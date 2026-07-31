import React, { useState } from 'react';
import { ScopeCategory, SectorRegulatoryContext } from '../types';
import { SECTOR_PROFILES } from '../data/sectors';
import { 
  X, 
  Layers, 
  FileText, 
  Bot, 
  ShieldAlert, 
  CheckCircle2, 
  Sparkles, 
  Building2, 
  Briefcase,
  HelpCircle
} from 'lucide-react';

interface NewCampaignSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmSetup: (setupData: {
    title: string;
    entityName: string;
    entityType: ScopeCategory;
    contextScope: string;
    sectorId: SectorRegulatoryContext;
    usesAiMlModels: boolean;
    processesChildData: boolean;
    businessUnit: string;
    businessOwnerEmail: string;
  }) => void;
  defaultSector?: SectorRegulatoryContext;
}

export const NewCampaignSetupModal: React.FC<NewCampaignSetupModalProps> = ({
  isOpen,
  onClose,
  onConfirmSetup,
  defaultSector = 'SEC_TECH'
}) => {
  const [title, setTitle] = useState('');
  const [entityType, setEntityType] = useState<ScopeCategory>('Project');
  const [contextScope, setContextScope] = useState('');
  const [sectorId, setSectorId] = useState<SectorRegulatoryContext>(defaultSector);
  const [usesAiMlModels, setUsesAiMlModels] = useState(false);
  const [processesChildData, setProcessesChildData] = useState(false);
  const [businessUnit, setBusinessUnit] = useState('Core Operations');
  const [businessOwnerEmail, setBusinessOwnerEmail] = useState('owner@enterprise.co.in');

  const [validationError, setValidationError] = useState('');
  const [isPolishing, setIsPolishing] = useState(false);
  const [polishNotice, setPolishNotice] = useState<string | null>(null);

  if (!isOpen) return null;

  // Auto toggle AI model flag when AI_Launch selected
  const handleTypeChange = (type: ScopeCategory) => {
    setEntityType(type);
    if (type === 'AI_Launch') {
      setUsesAiMlModels(true);
    }
  };

  const handlePolishScope = async () => {
    if (!contextScope.trim()) {
      setValidationError('Please enter a draft scope statement or click "Fill Sample Context" first before polishing.');
      return;
    }

    setIsPolishing(true);
    setPolishNotice(null);
    setValidationError('');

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
        setPolishNotice(`✨ Polished scope with statutory terms (${data.providerUsed || 'AI Engine'})!`);
      }
    } catch (err) {
      console.error(err);
      setValidationError('Failed to polish scope with AI.');
    } finally {
      setIsPolishing(false);
    }
  };

  const projectTypesList: { id: ScopeCategory; label: string; tag: string; desc: string }[] = [
    {
      id: 'Project',
      label: 'Project',
      tag: 'ISO 27701 PIMS Scope',
      desc: 'Software migration, IT build, or system deployment (ISO/IEC 27701 PIMS)'
    },
    {
      id: 'Process',
      label: 'Process',
      tag: 'ISO 27701 PIMS Scope',
      desc: 'HR recruitment, vendor onboarding, KYC, or payroll workflows (ISO/IEC 27701 PIMS)'
    },
    {
      id: 'Application',
      label: 'App / Application',
      tag: 'ISO 27701 PIMS Scope',
      desc: 'Customer portals, databases, or mobile apps (ISO/IEC 27701 PIMS)'
    },
    {
      id: 'POC',
      label: 'POC',
      tag: 'ISO 27701 PIMS Scope',
      desc: 'Proof of concept using masked or synthetic data (ISO/IEC 27701 PIMS)'
    },
    {
      id: 'Pilot',
      label: 'Pilot',
      tag: 'ISO 27701 PIMS Scope',
      desc: 'Controlled live trial with limited user cohorts (ISO/IEC 27701 PIMS)'
    },
    {
      id: 'AI_Launch',
      label: 'AI Initiative',
      tag: 'ISO 42001 AIMS Scope',
      desc: 'GenAI LLM models, automated profiling, or RAG tools (ISO/IEC 42001:2023 AIMS)'
    }
  ];

  const handleFillSampleContext = () => {
    setTitle('Customer Data Pipeline & GenAI Assistant Migration');
    setEntityType('AI_Launch');
    setUsesAiMlModels(true);
    setContextScope(
      'Implementation of an enterprise-wide customer data aggregation pipeline that integrates with a GenAI LLM assistant for real-time customer support summary generation. Process involves ingesting customer contact details, financial transaction logs, and support ticket chat histories hosted in cloud datacenters (Mumbai region) with third-party vector embeddings processing.'
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setValidationError('Please enter a Scope Title / Assessment Name.');
      return;
    }
    if (!contextScope.trim() || contextScope.trim().length < 15) {
      setValidationError('Please provide a detailed Context / Scope of Work (at least 15 characters).');
      return;
    }

    setValidationError('');
    onConfirmSetup({
      title: title.trim(),
      entityName: title.trim(),
      entityType,
      contextScope: contextScope.trim(),
      sectorId,
      usesAiMlModels,
      processesChildData,
      businessUnit,
      businessOwnerEmail
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#F9F8F6] text-[#141414] border-4 border-[#141414] rounded-2xl w-full max-w-3xl shadow-[8px_8px_0px_0px_#141414] my-8 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#141414] text-white p-5 flex items-center justify-between border-b-2 border-[#141414]">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-amber-500 text-[#141414] rounded-xl font-bold">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 bg-amber-500 text-[#141414] font-mono font-bold text-[10px] rounded uppercase">
                  MANDATORY INITIAL SETUP
                </span>
                <span className="text-xs font-mono text-amber-300 font-semibold">DPDPA PIA Scope Definition</span>
              </div>
              <h2 className="text-xl font-black font-serif text-white tracking-tight mt-0.5">
                Assessment Scope & Context Initialization
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 hover:bg-neutral-800 rounded-lg text-neutral-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto flex-1">
          {validationError && (
            <div className="bg-red-100 border-2 border-red-800 text-red-900 p-3 rounded-xl font-mono text-xs flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5 text-red-700 flex-shrink-0" />
              <span className="font-bold">{validationError}</span>
            </div>
          )}

          {/* Section 1: Assessment Title */}
          <div className="space-y-1.5 font-mono text-xs">
            <label className="font-bold text-[#141414] block text-sm">
              1. Assessment Scope Title / Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Payment Gateway Integration PIA, KYC Automation Process, GenAI Diagnostics"
              className="w-full p-3 bg-white border-2 border-[#141414] rounded-xl text-sm text-[#141414] focus:ring-2 focus:ring-amber-500 font-sans font-semibold placeholder:text-neutral-400 shadow-[2px_2px_0px_0px_#141414]"
              required
            />
          </div>

          {/* Section 2: Project Type (Mandatory Selector) */}
          <div className="space-y-2 font-mono text-xs">
            <div className="flex items-center justify-between">
              <label className="font-bold text-[#141414] text-sm block">
                2. Select Project Type / Taxonomy <span className="text-red-600">*</span>
              </label>
              <span className="text-[11px] text-amber-700 font-bold bg-amber-100 px-2 py-0.5 rounded border border-amber-300">
                Current Selection: {entityType}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {projectTypesList.map((pt) => {
                const isSelected = entityType === pt.id;
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => handleTypeChange(pt.id)}
                    className={`text-left p-3 rounded-xl border-2 transition flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#141414] text-white border-[#141414] shadow-[3px_3px_0px_0px_#f59e0b]'
                        : 'bg-white text-[#141414] border-neutral-300 hover:border-[#141414] hover:bg-neutral-50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className={`font-black font-serif text-sm ${isSelected ? 'text-amber-400' : 'text-[#141414]'}`}>
                          {pt.label}
                        </span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
                      </div>
                      <span className={`text-[10px] font-mono block mb-1 font-bold ${isSelected ? 'text-neutral-300' : 'text-neutral-500'}`}>
                        {pt.tag}
                      </span>
                      <p className={`text-[11px] font-sans leading-tight ${isSelected ? 'text-neutral-300' : 'text-neutral-600'}`}>
                        {pt.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: User Defined Context / Scope of Work */}
          <div className="space-y-2 font-mono text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="font-bold text-[#141414] text-sm block">
                3. User-Defined Context / Scope of Work <span className="text-red-600">*</span>
              </label>

              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={handleFillSampleContext}
                  className="text-[11px] font-mono text-indigo-700 hover:text-indigo-900 font-bold underline flex items-center space-x-1"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Fill Sample Context</span>
                </button>

                <button
                  type="button"
                  onClick={handlePolishScope}
                  disabled={isPolishing}
                  className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-[#141414] font-black text-[11px] border border-[#141414] rounded-lg shadow-sm transition flex items-center space-x-1 disabled:opacity-50"
                  title="Refine draft scope into crisp statutory language using Local/Server AI"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>{isPolishing ? 'Polishing Language...' : '✨ Polish Scope & Context (AI)'}</span>
                </button>
              </div>
            </div>

            <textarea
              rows={4}
              value={contextScope}
              onChange={(e) => setContextScope(e.target.value)}
              placeholder="Describe the business objective, personal data types processed, data collection touchpoints, storage locations, third-party vendor APIs, and cloud infrastructure context..."
              className="w-full p-3 bg-white border-2 border-[#141414] rounded-xl text-xs text-[#141414] focus:ring-2 focus:ring-amber-500 font-sans leading-relaxed shadow-[2px_2px_0px_0px_#141414] placeholder:text-neutral-400"
              required
            />

            {polishNotice && (
              <div className="bg-emerald-100 border border-emerald-500 text-emerald-900 px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                <span>{polishNotice}</span>
              </div>
            )}

            <p className="text-[10px] text-neutral-500 font-sans">
              * The context & scope of work will be attached to the assessment record, referenced by the DPO signoff engine, and processed by the AI Risk Advisor. Use "Polish Scope & Context" to refine language with statutory audit terminology.
            </p>
          </div>

          {/* Section 4: Sector & Special Flags */}
          <div className="bg-neutral-100 border-2 border-[#141414] rounded-xl p-4 space-y-4 font-mono text-xs">
            <span className="font-bold text-[#141414] block text-xs uppercase tracking-wider">
              4. Sector Regulatory Environment & Operational Flags
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-[#141414] block mb-1">Target Regulatory Sector:</label>
                <select
                  value={sectorId}
                  onChange={(e) => setSectorId(e.target.value as SectorRegulatoryContext)}
                  className="w-full p-2.5 bg-white border-2 border-[#141414] rounded-xl text-[#141414] font-sans text-xs font-semibold"
                >
                  {SECTOR_PROFILES.map((sec) => (
                    <option key={sec.id} value={sec.id}>
                      {sec.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-[#141414] block mb-1">Business Unit:</label>
                <input
                  type="text"
                  value={businessUnit}
                  onChange={(e) => setBusinessUnit(e.target.value)}
                  className="w-full p-2.5 bg-white border-2 border-[#141414] rounded-xl text-[#141414] font-sans text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <label className={`flex items-start space-x-3 p-3 rounded-xl border-2 cursor-pointer transition ${
                usesAiMlModels ? 'bg-amber-50 border-amber-600' : 'bg-white border-neutral-300'
              }`}>
                <input
                  type="checkbox"
                  checked={usesAiMlModels}
                  onChange={(e) => setUsesAiMlModels(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-amber-600"
                />
                <div>
                  <span className="font-bold text-[#141414] block text-xs">Uses AI / ML / LLM Models (AI Initiative)</span>
                  <span className="text-[10px] text-neutral-600 block leading-tight font-sans">
                    Mandatory Alignment with ISO/IEC 42001:2023 AIMS & Algorithmic Risk Controls
                  </span>
                </div>
              </label>

              <label className={`flex items-start space-x-3 p-3 rounded-xl border-2 cursor-pointer transition ${
                processesChildData ? 'bg-amber-50 border-amber-600' : 'bg-white border-neutral-300'
              }`}>
                <input
                  type="checkbox"
                  checked={processesChildData}
                  onChange={(e) => setProcessesChildData(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-amber-600"
                />
                <div>
                  <span className="font-bold text-[#141414] block text-xs">Processes Children's / Minor Data</span>
                  <span className="text-[10px] text-neutral-600 block leading-tight font-sans">
                    Triggers DPDPA Sec. 9 Verifiable Parental Consent & Anti-tracking
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center justify-end space-x-3 border-t-2 border-neutral-200">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-neutral-200 hover:bg-neutral-300 text-[#141414] font-bold text-xs rounded-xl font-mono transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-[#141414] font-black text-xs rounded-xl border-2 border-[#141414] shadow-[3px_3px_0px_0px_#141414] transition flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Initialize & Launch PIA Engine</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
