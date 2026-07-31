import React from 'react';
import { AssessmentCampaign } from '../types';
import { Award, X, Printer, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface DpoCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  campaign: AssessmentCampaign;
}

export const DpoCertificateModal: React.FC<DpoCertificateModalProps> = ({
  isOpen,
  onClose,
  campaign
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white text-[#141414] border-4 border-[#141414] rounded-3xl max-w-3xl w-full p-8 shadow-[12px_12px_0px_0px_#141414] space-y-6 relative print:p-0 print:border-none print:shadow-none font-serif">
        {/* Close and Print buttons */}
        <div className="absolute top-4 right-4 flex items-center space-x-2 print:hidden">
          <button
            onClick={handlePrint}
            className="p-2 bg-[#141414] hover:bg-neutral-800 text-white rounded-xl transition flex items-center space-x-1 text-xs font-mono font-bold"
          >
            <Printer className="w-4 h-4" />
            <span>Print Certificate</span>
          </button>
          <button
            onClick={onClose}
            className="p-2 bg-neutral-200 hover:bg-neutral-300 text-[#141414] rounded-xl transition border border-[#141414]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Watermark Header */}
        <div className="text-center space-y-2 border-b-4 border-[#141414] pb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-500 text-[#141414] border-2 border-[#141414] rounded-2xl shadow-[3px_3px_0px_0px_#141414] mb-2">
            <Award className="w-10 h-10" />
          </div>
          <span className="block font-mono text-xs uppercase font-extrabold tracking-widest text-amber-700">
            STATUTORY DATA PRIVACY & AI GOVERNANCE COMPLIANCE
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
            Official DPDPA, ISO/IEC 42001 & ISO/IEC 27701 Compliance Certificate
          </h1>
          <p className="text-xs font-mono text-neutral-600 italic">
            Issued pursuant to Section 10 of Digital Personal Data Protection Act 2023, ISO/IEC 42001:2023 AIMS & ISO/IEC 27701:2019
          </p>
        </div>

        {/* Certificate Content */}
        <div className="space-y-4 text-center py-2">
          <p className="text-sm font-sans text-neutral-700 leading-relaxed">
            This certifies that the organizational scope entity listed below has completed a comprehensive 50-Control Statutory Data Protection Impact Assessment (DPIA) and ISO/IEC 42001 Artificial Intelligence Management System (AIMS) Risk Evaluation.
          </p>

          <div className="bg-neutral-50 border-2 border-[#141414] rounded-2xl p-4 font-mono text-xs text-left space-y-2 shadow-[4px_4px_0px_0px_#141414]">
            <div><strong className="text-neutral-500">Enterprise Organization:</strong> {campaign.orgName}</div>
            <div><strong className="text-neutral-500">Scope Entity Name:</strong> {campaign.entityName} ({campaign.entityType})</div>
            <div><strong className="text-neutral-500">Sector Context:</strong> {campaign.sectorId}</div>
            <div><strong className="text-neutral-500">Compliance Score:</strong> <span className="font-extrabold text-emerald-700 text-sm">{campaign.overallComplianceScore}%</span></div>
            <div><strong className="text-neutral-500">Residual Risk Rating:</strong> <span className="font-extrabold text-amber-700">{campaign.residualRiskRating} ({campaign.residualRiskScore} / 25)</span></div>
            <div><strong className="text-neutral-500">Backend Audit ID (BID):</strong> <span className="font-extrabold text-indigo-700">{campaign.bid || 'PIA-BE-IN-2026-000412'}</span></div>
          </div>
        </div>

        {/* DPO Signature Section */}
        <div className="grid grid-cols-2 gap-6 border-t-2 border-neutral-300 pt-6 text-xs font-mono">
          <div>
            <span className="text-neutral-500 block">DPO Approval Signature:</span>
            <div className="text-base font-black italic font-serif text-[#141414] mt-2 underline decoration-amber-500">
              {campaign.dpoSignerName || 'Amit Kumar (Principal DPO)'}
            </div>
            <span className="text-[10px] text-neutral-500 block mt-1">Appointed Data Protection Officer</span>
          </div>

          <div className="text-right">
            <span className="text-neutral-500 block">Issue Timestamp:</span>
            <span className="font-bold text-[#141414] block mt-2">
              {campaign.dpoSignedAt ? new Date(campaign.dpoSignedAt).toLocaleDateString('en-IN') : new Date().toLocaleDateString('en-IN')}
            </span>
            <span className="text-[10px] text-neutral-500 block mt-1">Valid for 12 Months</span>
          </div>
        </div>
      </div>
    </div>
  );
};
