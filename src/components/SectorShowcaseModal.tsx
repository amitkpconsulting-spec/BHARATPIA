import React, { useState } from 'react';
import { SECTOR_PROFILES } from '../data/sectors';
import { SectorRegulatoryContext } from '../types';
import { X, ShieldAlert, Sliders, CheckCircle2, AlertTriangle, FileText, ArrowRight } from 'lucide-react';

interface SectorShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedSectorId: SectorRegulatoryContext;
  onSelectSector: (sectorId: SectorRegulatoryContext) => void;
  customBaseRiskOffset: number;
  onUpdateBaseRiskOffset: (offset: number) => void;
}

export const SectorShowcaseModal: React.FC<SectorShowcaseModalProps> = ({
  isOpen,
  onClose,
  selectedSectorId,
  onSelectSector,
  customBaseRiskOffset,
  onUpdateBaseRiskOffset
}) => {
  if (!isOpen) return null;

  const currentSector = SECTOR_PROFILES.find(s => s.id === selectedSectorId) || SECTOR_PROFILES[0];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#141414] text-white border-2 border-[#141414] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-[8px_8px_0px_0px_#ffffff] space-y-6 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-xl transition border border-neutral-700"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="border-b border-neutral-800 pb-4">
          <div className="flex items-center space-x-2 text-xs font-mono">
            <span className="px-2.5 py-0.5 bg-amber-500 text-[#141414] font-bold rounded uppercase">
              SECTOR-SPECIFIC RISK ENGINE
            </span>
            <span className="text-neutral-400">Prioritized Regulatory Frameworks</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-serif text-white mt-1">
            Sector Regulatory Context & PII Loss Scenarios
          </h2>
        </div>

        {/* Sector Selector Tabs */}
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {SECTOR_PROFILES.map((sec) => (
            <button
              key={sec.id}
              onClick={() => onSelectSector(sec.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold border transition shrink-0 ${
                selectedSectorId === sec.id
                  ? 'bg-amber-500 text-[#141414] border-amber-400 shadow'
                  : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700'
              }`}
            >
              {sec.name.split('(')[0]}
            </button>
          ))}
        </div>

        {/* Selected Sector Body */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 space-y-5 font-mono text-xs">
          <div>
            <h3 className="text-xl font-serif font-black text-amber-400">{currentSector.name}</h3>
            <p className="text-neutral-300 text-xs mt-1 leading-relaxed">{currentSector.context}</p>
          </div>

          {/* Customizable Base Risk Offset */}
          <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-400 uppercase">Custom Base Risk Elevation Offset:</span>
              <span className="text-base font-black text-amber-300">+{customBaseRiskOffset} Risk Points</span>
            </div>
            <input
              type="range"
              min="0"
              max="4"
              step="1"
              value={customBaseRiskOffset}
              onChange={(e) => onUpdateBaseRiskOffset(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <span className="text-[10px] text-neutral-400 block">
              Adjusts the inherent impact score calculation (+0 to +4) based on enterprise threat intelligence.
            </span>
          </div>

          {/* Prioritized Regulatory Frameworks */}
          <div className="space-y-3">
            <span className="text-amber-400 font-bold uppercase block text-xs">Prioritized Regulatory Frameworks:</span>
            <div className="space-y-2">
              {currentSector.prioritizedRegulations.map((reg, idx) => (
                <div key={idx} className="bg-neutral-950 p-3 rounded-lg border border-neutral-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{reg.framework}</span>
                    <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded text-[10px] font-bold">
                      {reg.priority}
                    </span>
                  </div>
                  <p className="text-neutral-400 text-[11px]">{reg.description}</p>
                  <div className="text-amber-300 font-bold text-[10px] pt-1">
                    Key Mandate: {reg.keyMandate}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PII Loss Scenarios */}
          <div className="space-y-3">
            <span className="text-rose-400 font-bold uppercase block text-xs">Contextual PII Loss Scenarios:</span>
            <div className="space-y-2">
              {currentSector.piiLossScenarios.map((sc, idx) => (
                <div key={idx} className="bg-rose-950/20 border border-rose-800/60 p-3 rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-rose-300">{sc.title}</span>
                    <span className="px-2 py-0.5 bg-rose-500/20 text-rose-300 rounded text-[10px] font-bold">
                      {sc.severity}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <span className="text-neutral-400 font-bold text-[10px]">Impacted PII:</span>
                    {sc.piiImpacted.map((pii, pIdx) => (
                      <span key={pIdx} className="px-1.5 py-0.2 bg-neutral-900 text-rose-200 rounded text-[9px]">
                        {pii}
                      </span>
                    ))}
                  </div>
                  <p className="text-neutral-300 text-[11px]"><strong className="text-rose-400">Consequence:</strong> {sc.consequence}</p>
                  <p className="text-emerald-300 text-[11px]"><strong className="text-emerald-400">Mitigation:</strong> {sc.mitigation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-[#141414] font-black text-xs border-2 border-white rounded-xl shadow"
          >
            Apply Sector Settings
          </button>
        </div>
      </div>
    </div>
  );
};
