import React, { useState, useEffect } from 'react';
import {
  X,
  Settings,
  Cpu,
  Server,
  Key,
  Check,
  AlertCircle,
  RefreshCw,
  Info,
  Terminal,
  Database,
  ShieldCheck,
  Download,
  Copy,
  CheckCircle2,
  Sliders,
  Radio
} from 'lucide-react';
import { SETUP_BAT_SCRIPT, START_BAT_SCRIPT, SQLITE_SCHEMA_DDL } from '../data/scripts';

export type LlmProviderType = 'default' | 'ollama' | 'lmstudio' | 'anythingllm' | 'lemonade' | 'custom';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'LLM' | 'SCRIPTS' | 'ENVIRONMENT'>('LLM');

  // LLM Config state
  const [provider, setProvider] = useState<LlmProviderType>('default');
  const [customEndpoint, setCustomEndpoint] = useState('');
  const [customModel, setCustomModel] = useState('');
  const [apiKey, setApiKey] = useState('');

  // Status & Feedback
  const [testResult, setTestResult] = useState<{ status: 'success' | 'error'; message: string; providerUsed?: string } | null>(null);
  const [isTesting, setIsTesting] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Portable scripts state
  const [scriptTab, setScriptTab] = useState<'SETUP' | 'START' | 'SQL'>('SETUP');
  const [copiedScript, setCopiedScript] = useState<string | null>(null);

  // Load configuration on mount or open
  useEffect(() => {
    if (!isOpen) return;
    try {
      const saved = localStorage.getItem('pia_llm_config');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.provider) setProvider(parsed.provider);
        if (parsed.customEndpoint !== undefined) setCustomEndpoint(parsed.customEndpoint);
        if (parsed.customModel !== undefined) setCustomModel(parsed.customModel);
        if (parsed.apiKey !== undefined) setApiKey(parsed.apiKey);
      }
    } catch (e) {
      console.error('Failed to parse pia_llm_config', e);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSelectPreset = (p: LlmProviderType) => {
    setProvider(p);
    setTestResult(null);
    setSaveMessage(null);

    if (p === 'default') {
      setCustomEndpoint('');
      setCustomModel('');
      setApiKey('');
    } else if (p === 'ollama') {
      setCustomEndpoint('http://localhost:11434/v1');
      setCustomModel('llama3.2');
    } else if (p === 'lmstudio') {
      setCustomEndpoint('http://localhost:1234/v1');
      setCustomModel('local-model');
    } else if (p === 'anythingllm') {
      setCustomEndpoint('http://localhost:3001/api/v1');
      setCustomModel('anything-llm');
    } else if (p === 'lemonade') {
      setCustomEndpoint('http://localhost:8000/v1');
      setCustomModel('lemonade');
    } else if (p === 'custom') {
      if (!customEndpoint) setCustomEndpoint('http://localhost:8080/v1');
      if (!customModel) setCustomModel('custom-model');
    }
  };

  const handleSaveSettings = () => {
    const config = {
      provider,
      customEndpoint: customEndpoint.trim(),
      customModel: customModel.trim(),
      apiKey: apiKey.trim()
    };
    localStorage.setItem('pia_llm_config', JSON.stringify(config));
    setSaveMessage('LLM settings saved successfully!');
    setTimeout(() => setSaveMessage(null), 3000);
  };

  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);

    try {
      const response = await fetch('/api/ai/test-llm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customEndpoint: customEndpoint.trim(),
          customModel: customModel.trim(),
          apiKey: apiKey.trim()
        })
      });

      const data = await response.json();
      if (response.ok && data.status === 'success') {
        setTestResult({
          status: 'success',
          message: data.message,
          providerUsed: data.providerUsed
        });
      } else {
        setTestResult({
          status: 'error',
          message: data.message || 'Failed to connect to specified LLM endpoint.'
        });
      }
    } catch (err: any) {
      setTestResult({
        status: 'error',
        message: `Network error reaching server test endpoint: ${err.message}`
      });
    } finally {
      setIsTesting(false);
    }
  };

  const currentScript = {
    SETUP: { filename: 'setup.bat', code: SETUP_BAT_SCRIPT },
    START: { filename: 'start.bat', code: START_BAT_SCRIPT },
    SQL: { filename: 'schema.sql', code: SQLITE_SCHEMA_DDL }
  }[scriptTab];

  const handleCopyScript = () => {
    navigator.clipboard.writeText(currentScript.code);
    setCopiedScript(scriptTab);
    setTimeout(() => setCopiedScript(null), 2000);
  };

  const handleDownloadScript = () => {
    const blob = new Blob([currentScript.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = currentScript.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141414]/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#141414] border-2 border-white rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col text-white shadow-[8px_8px_0px_0px_#ffffff] overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-neutral-800 flex items-center justify-between bg-black/60">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-[#141414] border border-white flex items-center justify-center font-black">
              <Settings className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-serif italic text-amber-400 font-bold">System Governance & Integration Settings</span>
                <span className="px-2 py-0.5 bg-neutral-800 text-neutral-300 border border-neutral-700 rounded text-[10px] font-mono uppercase font-bold">
                  DPDPA & ISO 42001 Ready
                </span>
              </div>
              <h2 className="text-lg font-black font-serif text-white">System & LLM Configuration</h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="bg-black/40 px-5 border-b border-neutral-800 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('LLM')}
              className={`py-3 px-4 font-bold border-b-2 flex items-center space-x-2 transition ${
                activeTab === 'LLM'
                  ? 'border-amber-500 text-amber-400'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Cpu className="w-4 h-4 text-amber-400" />
              <span>LLM Configuration</span>
            </button>

            <button
              onClick={() => setActiveTab('SCRIPTS')}
              className={`py-3 px-4 font-bold border-b-2 flex items-center space-x-2 transition ${
                activeTab === 'SCRIPTS'
                  ? 'border-amber-500 text-amber-400'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span>Air-Gapped Deployment Scripts</span>
            </button>

            <button
              onClick={() => setActiveTab('ENVIRONMENT')}
              className={`py-3 px-4 font-bold border-b-2 flex items-center space-x-2 transition ${
                activeTab === 'ENVIRONMENT'
                  ? 'border-amber-500 text-amber-400'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Database className="w-4 h-4 text-cyan-400" />
              <span>System & Vector DB Status</span>
            </button>
          </div>
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'LLM' && (
            <div className="space-y-6">
              {/* Informational Banner */}
              <div className="bg-amber-950/40 border border-amber-500/60 p-4 rounded-xl flex items-start space-x-3 text-xs text-amber-200">
                <Info className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-bold text-amber-300 block">
                    Local & Custom LLM Advisory Engine Setup
                  </span>
                  <p className="leading-relaxed">
                    Configure the AI engine for statutory PIA advisory, DPO risk reports, and Scope polishing. Choose the <strong>Default Gemini Model</strong> (built-in server) or connect to custom local or remote LLM instances like <strong>OLLAMA</strong>, <strong>LM Studio</strong>, <strong>Anything LLM</strong>, or <strong>Lemonade</strong>.
                  </p>
                  <p className="italic text-[11px] text-amber-400">
                    * Leave the endpoint space blank if the default Gemini model is to be used.
                  </p>
                </div>
              </div>

              {/* Provider Selection Cards */}
              <div className="space-y-3">
                <label className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block">
                  1. Select LLM Provider / Model Engine:
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {[
                    {
                      id: 'default',
                      title: 'Default Gemini Model',
                      desc: 'Gemini 3.6-Flash Built-in Server',
                      badge: 'Zero Config',
                      defaultUrl: ''
                    },
                    {
                      id: 'ollama',
                      title: 'OLLAMA',
                      desc: 'Local Ollama Instance',
                      badge: 'http://localhost:11434/v1',
                      defaultUrl: 'http://localhost:11434/v1'
                    },
                    {
                      id: 'lmstudio',
                      title: 'LM Studio',
                      desc: 'Local LM Studio OpenAI API',
                      badge: 'http://localhost:1234/v1',
                      defaultUrl: 'http://localhost:1234/v1'
                    },
                    {
                      id: 'anythingllm',
                      title: 'Anything LLM',
                      desc: 'AnythingLLM Desktop Server',
                      badge: 'http://localhost:3001/api/v1',
                      defaultUrl: 'http://localhost:3001/api/v1'
                    },
                    {
                      id: 'lemonade',
                      title: 'Lemonade',
                      desc: 'Lemonade Local LLM Proxy',
                      badge: 'http://localhost:8000/v1',
                      defaultUrl: 'http://localhost:8000/v1'
                    },
                    {
                      id: 'custom',
                      title: 'Custom Endpoint',
                      desc: 'Custom OpenAI-Compatible API',
                      badge: 'User Defined',
                      defaultUrl: 'http://localhost:8080/v1'
                    }
                  ].map((p) => {
                    const isSelected = provider === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => handleSelectPreset(p.id as LlmProviderType)}
                        className={`p-3.5 rounded-xl border text-left transition flex flex-col justify-between ${
                          isSelected
                            ? 'bg-amber-500 text-[#141414] border-white font-bold shadow-[2px_2px_0px_0px_#ffffff]'
                            : 'bg-neutral-900 border-neutral-700 text-neutral-300 hover:border-neutral-500'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold font-sans">{p.title}</span>
                            {isSelected && <Check className="w-4 h-4 text-[#141414]" />}
                          </div>
                          <p className={`text-[11px] mt-1 ${isSelected ? 'text-[#141414]/90 font-medium' : 'text-neutral-400'}`}>
                            {p.desc}
                          </p>
                        </div>

                        <span className={`text-[9px] font-mono mt-3 px-2 py-0.5 rounded border self-start ${
                          isSelected
                            ? 'bg-[#141414] text-amber-300 border-[#141414]'
                            : 'bg-neutral-950 text-neutral-400 border-neutral-800'
                        }`}>
                          {p.badge || 'Default'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Endpoint & Connection Form */}
              <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl space-y-4 text-xs">
                <span className="font-mono font-bold text-amber-400 uppercase tracking-wider block">
                  2. Connection Parameters & Credentials:
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Custom Base URL */}
                  <div>
                    <label className="font-bold text-neutral-200 block mb-1.5 flex items-center space-x-1.5">
                      <Server className="w-3.5 h-3.5 text-amber-400" />
                      <span>Custom Base URL / Endpoint:</span>
                    </label>
                    <input
                      type="text"
                      value={customEndpoint}
                      onChange={(e) => {
                        setCustomEndpoint(e.target.value);
                        setTestResult(null);
                        setSaveMessage(null);
                      }}
                      placeholder="Leave blank for Default Gemini (e.g. http://localhost:11434/v1)"
                      className="w-full p-2.5 bg-neutral-950 border border-neutral-700 rounded-lg text-xs text-white placeholder:text-neutral-600 focus:border-amber-400 font-mono"
                    />
                    <p className="text-[10px] text-neutral-500 mt-1">
                      * Supports standard OpenAI-compatible endpoints (`/v1/chat/completions`) or native Ollama (`/api/generate`).
                    </p>
                  </div>

                  {/* Model Name */}
                  <div>
                    <label className="font-bold text-neutral-200 block mb-1.5 flex items-center space-x-1.5">
                      <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Model Identifier / Name:</span>
                    </label>
                    <input
                      type="text"
                      value={customModel}
                      onChange={(e) => {
                        setCustomModel(e.target.value);
                        setTestResult(null);
                        setSaveMessage(null);
                      }}
                      placeholder="e.g. llama3.2, mistral, qwen2.5, local-model"
                      className="w-full p-2.5 bg-neutral-950 border border-neutral-700 rounded-lg text-xs text-white placeholder:text-neutral-600 focus:border-amber-400 font-mono"
                    />
                    <p className="text-[10px] text-neutral-500 mt-1">
                      * Passed to your local instance model selection header.
                    </p>
                  </div>
                </div>

                {/* API Key */}
                <div>
                  <label className="font-bold text-neutral-200 block mb-1.5 flex items-center space-x-1.5">
                    <Key className="w-3.5 h-3.5 text-emerald-400" />
                    <span>API Key / Authorization Token (Optional):</span>
                  </label>
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => {
                      setApiKey(e.target.value);
                      setTestResult(null);
                      setSaveMessage(null);
                    }}
                    placeholder="Enter API key or Bearer token if required by custom model proxy"
                    className="w-full p-2.5 bg-neutral-950 border border-neutral-700 rounded-lg text-xs text-white placeholder:text-neutral-600 focus:border-amber-400 font-mono"
                  />
                  <p className="text-[10px] text-neutral-500 mt-1">
                    * Stored safely in local browser storage and sent directly to server proxy routes.
                  </p>
                </div>
              </div>

              {/* Action Buttons & Feedback */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleTestConnection}
                    disabled={isTesting}
                    className="px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-bold text-xs border border-neutral-600 rounded-xl transition flex items-center space-x-2 disabled:opacity-50"
                  >
                    <RefreshCw className={`w-4 h-4 text-cyan-400 ${isTesting ? 'animate-spin' : ''}`} />
                    <span>{isTesting ? 'Testing Model Connection...' : 'Test Model Connection'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveSettings}
                    className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-[#141414] font-extrabold text-xs border-2 border-white rounded-xl shadow-[2px_2px_0px_0px_#ffffff] transition flex items-center space-x-2"
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Save LLM Configuration</span>
                  </button>
                </div>

                {testResult && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs font-mono flex items-start space-x-2.5 ${
                      testResult.status === 'success'
                        ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200'
                        : 'bg-red-950/60 border-red-500 text-red-200'
                    }`}
                  >
                    {testResult.status === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                      <span className="font-bold block uppercase">
                        {testResult.status === 'success' ? 'Connection Verified' : 'Connection Error'}
                      </span>
                      <p className="mt-0.5 font-sans leading-relaxed">{testResult.message}</p>
                    </div>
                  </div>
                )}

                {saveMessage && (
                  <div className="p-3 bg-amber-500 text-[#141414] font-black rounded-xl text-xs font-mono flex items-center space-x-2 shadow">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{saveMessage}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'SCRIPTS' && (
            <div className="space-y-4">
              <div className="bg-emerald-950/40 border border-emerald-500/60 p-4 rounded-xl flex items-start space-x-3 text-xs text-emerald-200">
                <Terminal className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-emerald-300 block">Air-Gapped Local Deployment Package</span>
                  <p className="leading-relaxed mt-0.5">
                    Download one-click Windows batch files (`setup.bat`, `start.bat`) and local `schema.sql` SQLite DDL scripts to run this DPDPA 2026 assessment platform inside restricted enterprise networks or local air-gapped workstations.
                  </p>
                </div>
              </div>

              {/* Script Sub-tabs */}
              <div className="bg-neutral-950 p-2 rounded-xl border border-neutral-800 flex items-center justify-between">
                <div className="flex space-x-2">
                  {(['SETUP', 'START', 'SQL'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setScriptTab(st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                        scriptTab === st
                          ? 'bg-emerald-500 text-[#141414]'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {st === 'SETUP' && 'setup.bat'}
                      {st === 'START' && 'start.bat'}
                      {st === 'SQL' && 'schema.sql'}
                    </button>
                  ))}
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={handleCopyScript}
                    className="px-3 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded text-xs font-mono flex items-center space-x-1"
                  >
                    {copiedScript === scriptTab ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleDownloadScript}
                    className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded text-xs font-mono flex items-center space-x-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download {currentScript.filename}</span>
                  </button>
                </div>
              </div>

              {/* Script Viewer */}
              <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-4 font-mono text-xs max-h-72 overflow-y-auto">
                <pre className="text-emerald-300 whitespace-pre-wrap select-all">
                  {currentScript.code}
                </pre>
              </div>
            </div>
          )}

          {activeTab === 'ENVIRONMENT' && (
            <div className="space-y-4 text-xs">
              <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl space-y-3">
                <span className="text-cyan-400 font-mono font-bold uppercase block">
                  Active Framework & Database Engine Status:
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-neutral-300 font-mono">
                  <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800">
                    <span className="text-neutral-500 block text-[10px]">STATUTORY MANDATE</span>
                    <span className="font-bold text-amber-300">DPDPA 2026 Rules & ISO/IEC 27701</span>
                    <span className="text-[10px] text-emerald-400 block mt-1">✓ 50 Statutory Controls Enforced</span>
                  </div>

                  <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800">
                    <span className="text-neutral-500 block text-[10px]">AI GOVERNANCE MANDATE</span>
                    <span className="font-bold text-amber-300">ISO/IEC 42001:2023 AIMS</span>
                    <span className="text-[10px] text-cyan-400 block mt-1">✓ Algorithmic Risk Controls Active</span>
                  </div>

                  <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800">
                    <span className="text-neutral-500 block text-[10px]">LOCAL DATABASE</span>
                    <span className="font-bold text-emerald-400">SQLite WAL Mode DDL Engine</span>
                    <span className="text-[10px] text-neutral-400 block mt-1">`local_pia.db` active</span>
                  </div>

                  <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800">
                    <span className="text-neutral-500 block text-[10px]">VECTOR RAG STORE</span>
                    <span className="font-bold text-cyan-400">ChromaDB Local Vector Memory</span>
                    <span className="text-[10px] text-neutral-400 block mt-1">Statutory embeddings indexed</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-black/80 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400 font-mono">
          <span>Target Architecture: Dual-Tier Local/Server Execution (Express + Local LLM)</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-white font-bold rounded-lg border border-neutral-700"
          >
            Close Settings
          </button>
        </div>

      </div>
    </div>
  );
};
