import React from 'react';
import { UserGovernanceRole, SectorRegulatoryContext } from '../types';
import { ShieldCheck, Cpu, Database, Server, Plus, LayoutDashboard, Sliders, Bot, Award, FileText, Settings } from 'lucide-react';

interface HeaderProps {
  currentRole: UserGovernanceRole;
  onRoleChange: (role: UserGovernanceRole) => void;
  activeView: 'DASHBOARD' | 'ASSESSMENT' | 'SECTORS' | 'AI_ADVISOR';
  onNavigate: (view: 'DASHBOARD' | 'ASSESSMENT' | 'SECTORS' | 'AI_ADVISOR') => void;
  onNewCampaign: () => void;
  onOpenSettings?: () => void;
  selectedSector: SectorRegulatoryContext;
  onSectorChange: (sector: SectorRegulatoryContext) => void;
  systemHealth: any;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  onRoleChange,
  activeView,
  onNavigate,
  onNewCampaign,
  onOpenSettings,
  selectedSector,
  onSectorChange,
  systemHealth
}) => {
  return (
    <header className="bg-[#141414] text-[#F9F8F6] border-b-2 border-[#141414] sticky top-0 z-40 shadow-xl">
      {/* Top System Bar */}
      <div className="bg-black/40 px-4 py-1.5 border-b border-neutral-800 text-xs font-mono flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-4 text-neutral-400">
          <span className="flex items-center space-x-1 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold">DPDPA 2026 & ISO/IEC 27701 ACTIVE</span>
          </span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:flex items-center space-x-1">
            <Database className="w-3 h-3 text-amber-400" />
            <span>SQLite DDL: connected</span>
          </span>
          <span className="hidden md:inline">|</span>
          <span className="hidden md:flex items-center space-x-1">
            <Server className="w-3 h-3 text-cyan-400" />
            <span>ChromaDB Vector RAG: ready</span>
          </span>
        </div>

        {/* Line of Defense Role Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-[10px] uppercase font-extrabold tracking-wider text-amber-400">Governance Role:</span>
          <div className="flex bg-neutral-900 border border-neutral-700 rounded-lg p-0.5 text-[11px]">
            <button
              onClick={() => onRoleChange('Business_Owner')}
              className={`px-2.5 py-1 rounded font-bold transition ${
                currentRole === 'Business_Owner'
                  ? 'bg-amber-500 text-[#141414] shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
              title="Line 1: Product & Operations Lead"
            >
              Line 1: Business Lead
            </button>
            <button
              onClick={() => onRoleChange('Compliance_Auditor')}
              className={`px-2.5 py-1 rounded font-bold transition ${
                currentRole === 'Compliance_Auditor'
                  ? 'bg-indigo-500 text-white shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
              title="Line 2: Independent Compliance & Risk Auditor"
            >
              Line 2: Compliance Auditor
            </button>
            <button
              onClick={() => onRoleChange('DPO_Admin')}
              className={`px-2.5 py-1 rounded font-bold transition ${
                currentRole === 'DPO_Admin'
                  ? 'bg-emerald-500 text-[#141414] shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
              title="Line 3: Data Protection Officer & Board"
            >
              Line 3: DPO Admin
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Brand Title */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('DASHBOARD')}>
          <div className="w-11 h-11 bg-amber-500 text-[#141414] border-2 border-white rounded-xl flex items-center justify-center font-black text-xl shadow-[2px_2px_0px_0px_#ffffff]">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-serif italic text-amber-400 text-xs font-semibold">India DPDP Act 2023 / Rules 2026</span>
              <span className="px-1.5 py-0.2 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded text-[9px] font-mono font-bold uppercase">
                ISO/IEC 27701
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black font-serif tracking-tight text-white leading-tight">
              PIA under DPDPA
            </h1>
          </div>
        </div>

        {/* Actions & Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onNavigate('DASHBOARD')}
            className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition flex items-center space-x-1.5 ${
              activeView === 'DASHBOARD'
                ? 'bg-amber-500 text-[#141414] border-amber-400 shadow-[2px_2px_0px_0px_#ffffff]'
                : 'bg-neutral-900 border-neutral-700 text-neutral-300 hover:border-neutral-500 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Campaign Dashboard</span>
          </button>

          <button
            onClick={() => onNavigate('SECTORS')}
            className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition flex items-center space-x-1.5 ${
              activeView === 'SECTORS'
                ? 'bg-indigo-600 text-white border-indigo-400 shadow-[2px_2px_0px_0px_#ffffff]'
                : 'bg-neutral-900 border-neutral-700 text-neutral-300 hover:border-neutral-500 hover:text-white'
            }`}
          >
            <Sliders className="w-4 h-4 text-indigo-300" />
            <span>Sector Profiles</span>
          </button>

          <button
            onClick={() => onNavigate('AI_ADVISOR')}
            className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition flex items-center space-x-1.5 ${
              activeView === 'AI_ADVISOR'
                ? 'bg-emerald-600 text-white border-emerald-400 shadow-[2px_2px_0px_0px_#ffffff]'
                : 'bg-neutral-900 border-neutral-700 text-neutral-300 hover:border-neutral-500 hover:text-white'
            }`}
          >
            <Bot className="w-4 h-4 text-emerald-300" />
            <span>Local AI Advisor</span>
          </button>

          {onOpenSettings && (
            <button
              onClick={onOpenSettings}
              className="px-3 py-2 rounded-xl border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 text-amber-400 hover:text-amber-300 font-bold text-xs transition flex items-center space-x-1.5"
              title="Configure LLM Endpoint, OLLAMA, LM Studio, Anything LLM, or Scripts"
            >
              <Settings className="w-4 h-4 text-amber-400" />
              <span>LLM Settings</span>
            </button>
          )}

          <button
            onClick={onNewCampaign}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#141414] font-extrabold text-xs border-2 border-white shadow-[3px_3px_0px_0px_#ffffff] transition flex items-center space-x-1.5 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>New Scope Assessment</span>
          </button>
        </div>
      </div>
    </header>
  );
};
