import React, { useState } from 'react';
import { X, Download, Copy, Check, Terminal, Database, FileText, CheckCircle2 } from 'lucide-react';
import { SETUP_BAT_SCRIPT, START_BAT_SCRIPT, SQLITE_SCHEMA_DDL } from '../data/scripts';

interface PortableToolsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PortableToolsModal: React.FC<PortableToolsModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'SETUP' | 'START' | 'SQL'>('SETUP');
  const [copiedTab, setCopiedTab] = useState<string | null>(null);

  if (!isOpen) return null;

  const currentContent = {
    SETUP: { filename: 'setup.bat', code: SETUP_BAT_SCRIPT, mime: 'text/plain' },
    START: { filename: 'start.bat', code: START_BAT_SCRIPT, mime: 'text/plain' },
    SQL: { filename: 'schema.sql', code: SQLITE_SCHEMA_DDL, mime: 'text/plain' }
  }[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentContent.code);
    setCopiedTab(activeTab);
    setTimeout(() => setCopiedTab(null), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([currentContent.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = currentContent.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col text-white shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-800 flex items-center justify-center">
              <Terminal className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Portable Air-Gapped Local Deployment Scripts</h2>
              <p className="text-xs text-slate-400">One-click setup.bat, start.bat, and local_pia.db SQLite DDL schema</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="bg-slate-950 px-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('SETUP')}
              className={`py-3 px-4 text-xs font-semibold border-b-2 flex items-center space-x-2 transition ${
                activeTab === 'SETUP'
                  ? 'border-emerald-500 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Terminal className="w-4 h-4" />
              <span>setup.bat</span>
            </button>

            <button
              onClick={() => setActiveTab('START')}
              className={`py-3 px-4 text-xs font-semibold border-b-2 flex items-center space-x-2 transition ${
                activeTab === 'START'
                  ? 'border-emerald-500 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Terminal className="w-4 h-4" />
              <span>start.bat</span>
            </button>

            <button
              onClick={() => setActiveTab('SQL')}
              className={`py-3 px-4 text-xs font-semibold border-b-2 flex items-center space-x-2 transition ${
                activeTab === 'SQL'
                  ? 'border-emerald-500 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>schema.sql (SQLite DDL)</span>
            </button>
          </div>

          <div className="flex items-center space-x-2 my-2">
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-700 transition"
            >
              {copiedTab === activeTab ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold shadow-sm transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download {currentContent.filename}</span>
            </button>
          </div>
        </div>

        {/* Code Content Viewer */}
        <div className="flex-1 overflow-y-auto p-5 bg-slate-950 font-mono text-xs leading-relaxed">
          <pre className="text-emerald-300 whitespace-pre-wrap select-all">
            {currentContent.code}
          </pre>
        </div>

        {/* Footer info */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
          <span>Target Architecture: Dual-Tier Portable Execution (FastAPI/Express + SQLite WAL Mode)</span>
          <span className="text-emerald-400 font-medium">Ready for offline Windows deployment</span>
        </div>

      </div>
    </div>
  );
};
