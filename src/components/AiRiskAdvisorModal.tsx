import React, { useState, useEffect } from 'react';
import { AssessmentCampaign } from '../types';
import { Bot, X, Sparkles, Settings, Server, Cpu, Check, ChevronDown, ChevronUp, Info } from 'lucide-react';
import Markdown from 'react-markdown';

interface AiRiskAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  campaign?: AssessmentCampaign;
}

export type LlmProviderType = 'default' | 'ollama' | 'lmstudio' | 'anythingllm' | 'lemonade' | 'custom';

export const AiRiskAdvisorModal: React.FC<AiRiskAdvisorModalProps> = ({
  isOpen,
  onClose,
  campaign
}) => {
  if (!isOpen) return null;

  const [promptQuery, setPromptQuery] = useState('');
  const [adviceOutput, setAdviceOutput] = useState<string | null>(null);
  const [providerUsed, setProviderUsed] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Custom Model Configuration State (persisted in localStorage)
  const [provider, setProvider] = useState<LlmProviderType>('default');
  const [customEndpoint, setCustomEndpoint] = useState('');
  const [customModel, setCustomModel] = useState('');
  const [apiKey, setApiKey] = useState('');

  // Load saved LLM config on mount
  useEffect(() => {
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
      console.error('Failed to load pia_llm_config from localStorage', e);
    }
  }, []);

  // Save LLM config whenever changed
  const saveConfig = (newProvider: LlmProviderType, newEndpoint: string, newModel: string, newKey: string) => {
    setProvider(newProvider);
    setCustomEndpoint(newEndpoint);
    setCustomModel(newModel);
    setApiKey(newKey);
    localStorage.setItem(
      'pia_llm_config',
      JSON.stringify({
        provider: newProvider,
        customEndpoint: newEndpoint,
        customModel: newModel,
        apiKey: newKey
      })
    );
  };

  const handleSelectPreset = (preset: LlmProviderType) => {
    if (preset === 'default') {
      saveConfig('default', '', '', '');
    } else if (preset === 'ollama') {
      saveConfig('ollama', 'http://localhost:11434/v1', 'llama3.2', '');
    } else if (preset === 'lmstudio') {
      saveConfig('lmstudio', 'http://localhost:1234/v1', 'local-model', '');
    } else if (preset === 'anythingllm') {
      saveConfig('anythingllm', 'http://localhost:3001/api/v1', 'anything-llm', '');
    } else if (preset === 'lemonade') {
      saveConfig('lemonade', 'http://localhost:8000/v1', 'lemonade', '');
    } else if (preset === 'custom') {
      saveConfig('custom', customEndpoint || 'http://localhost:8080/v1', customModel || 'custom-model', apiKey);
    }
  };

  const handleGenerateAdvice = async () => {
    setIsLoading(true);
    setAdviceOutput(null);
    setProviderUsed(null);

    try {
      const response = await fetch('/api/ai-risk-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          entityName: campaign?.entityName || 'Enterprise Scope Entity',
          sectorId: campaign?.sectorId || 'SEC_TECH',
          entityType: campaign?.entityType || 'Project',
          complianceScore: campaign?.overallComplianceScore || 80,
          residualRiskScore: campaign?.residualRiskScore || 2.5,
          residualRiskRating: campaign?.residualRiskRating || 'LOW',
          usesAiMlModels: campaign?.usesAiMlModels || false,
          processesChildData: campaign?.processesChildData || false,
          query: promptQuery,
          customEndpoint: customEndpoint.trim(),
          customModel: customModel.trim(),
          apiKey: apiKey.trim()
        })
      });

      const data = await response.json();
      setAdviceOutput(data.advice);
      if (data.providerUsed) {
        setProviderUsed(data.providerUsed);
      }
    } catch (err) {
      console.error(err);
      setAdviceOutput('Failed to connect to Local AI Advisor.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#141414] text-white border-2 border-[#141414] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-[8px_8px_0px_0px_#ffffff] space-y-5 relative font-mono">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-xl transition border border-neutral-700"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="border-b border-neutral-800 pb-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-0.5 bg-emerald-500 text-[#141414] font-bold rounded uppercase">
              LOCAL PRIVACY AI ADVISOR
            </span>
            <span className="text-neutral-400">DPDPA 2026, ISO/IEC 42001 (AIMS) & ISO/IEC 27701 Engine</span>
          </div>
          <h2 className="text-2xl font-black font-serif text-white mt-1">
            Privacy-Preserving DPO Risk Advisor
          </h2>
        </div>

        {/* Custom LLM Provider Connection Toggle & Settings */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-3 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Server className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-neutral-200">
                LLM Provider Target:
              </span>
              <span className="px-2 py-0.5 bg-emerald-950 text-emerald-300 border border-emerald-800 rounded text-[11px] font-bold">
                {customEndpoint.trim() ? `${provider.toUpperCase()} (${customModel || 'Custom'})` : 'Default Server Model (Gemini 3.6)'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowSettings(!showSettings)}
              className="text-xs text-amber-400 hover:text-amber-300 font-bold underline flex items-center space-x-1"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>{showSettings ? 'Hide Settings' : 'Configure Custom Model'}</span>
              {showSettings ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Configurable Settings Panel */}
          {showSettings && (
            <div className="pt-2 border-t border-neutral-800 space-y-3 text-xs bg-neutral-950 p-4 rounded-lg border border-neutral-800">
              <div className="flex items-start space-x-2 text-[11px] text-amber-300 bg-amber-950/60 p-2.5 rounded border border-amber-800/80">
                <Info className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <p>
                  <strong>Model Endpoint Configuration:</strong> Select a provider preset below or type a custom URL (e.g., OLLAMA, LM Studio, AnythingLLM, Lemonade). <em>Leave the space blank if default model (Gemini 3.6 / Built-in Server) is to be used for PIA advisory.</em>
                </p>
              </div>

              <div>
                <label className="font-bold text-neutral-300 block mb-1.5">1. Provider Preset:</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'default', label: 'Default Model (Gemini)', desc: 'Built-in Server' },
                    { id: 'ollama', label: 'OLLAMA', desc: 'http://localhost:11434/v1' },
                    { id: 'lmstudio', label: 'LM Studio', desc: 'http://localhost:1234/v1' },
                    { id: 'anythingllm', label: 'Anything LLM', desc: 'http://localhost:3001/api/v1' },
                    { id: 'lemonade', label: 'Lemonade', desc: 'http://localhost:8000/v1' },
                    { id: 'custom', label: 'Custom Endpoint', desc: 'OpenAI-Compatible' }
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectPreset(p.id as LlmProviderType)}
                      className={`text-left p-2 rounded-lg border transition ${
                        provider === p.id
                          ? 'bg-amber-500 text-[#141414] border-amber-400 font-bold'
                          : 'bg-neutral-900 text-neutral-300 border-neutral-700 hover:border-neutral-500'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span>{p.label}</span>
                        {provider === p.id && <Check className="w-3 h-3 text-[#141414]" />}
                      </div>
                      <span className="text-[9px] opacity-80 block truncate font-mono">{p.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="font-bold text-neutral-300 block mb-1">
                    Custom Base URL / Endpoint:
                  </label>
                  <input
                    type="text"
                    value={customEndpoint}
                    onChange={(e) => saveConfig(provider, e.target.value, customModel, apiKey)}
                    placeholder="Leave blank for default server model (e.g., http://localhost:11434/v1)"
                    className="w-full p-2 bg-neutral-900 border border-neutral-700 rounded text-xs text-white placeholder:text-neutral-600 focus:border-amber-400 font-mono"
                  />
                  <span className="text-[9px] text-neutral-500 block mt-0.5">
                    * If blank, defaults to built-in server Gemini model.
                  </span>
                </div>

                <div>
                  <label className="font-bold text-neutral-300 block mb-1">
                    Model Name:
                  </label>
                  <input
                    type="text"
                    value={customModel}
                    onChange={(e) => saveConfig(provider, customEndpoint, e.target.value, apiKey)}
                    placeholder="e.g., llama3.2, mistral, qwen2.5, local-model"
                    className="w-full p-2 bg-neutral-900 border border-neutral-700 rounded text-xs text-white placeholder:text-neutral-600 focus:border-amber-400 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-neutral-300 block mb-1">
                  API Key (Optional for local endpoints):
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => saveConfig(provider, customEndpoint, customModel, e.target.value)}
                  placeholder="Optional authorization token if required by endpoint"
                  className="w-full p-2 bg-neutral-900 border border-neutral-700 rounded text-xs text-white placeholder:text-neutral-600 focus:border-amber-400 font-mono"
                />
              </div>
            </div>
          )}
        </div>

        {/* Scope Context & Query Input */}
        <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 space-y-3">
          <span className="text-amber-400 font-bold text-xs uppercase block">Active Scope Context:</span>
          <div className="text-xs text-neutral-300 space-y-1">
            <div>Scope Entity: <strong>{campaign?.entityName || 'Enterprise Scope Entity'}</strong> ({campaign?.entityType})</div>
            <div>Sector Context: <strong>{campaign?.sectorId || 'SEC_TECH'}</strong></div>
            <div>
              Compliance Score: <strong>{campaign?.overallComplianceScore || 80}%</strong> | Residual Risk: <strong>{campaign?.residualRiskRating || 'LOW'}</strong>
            </div>
            <div>
              Framework Mandate: <strong>{campaign?.usesAiMlModels ? 'ISO/IEC 42001 (AIMS) & DPDPA 2023' : 'ISO/IEC 27701 (PIMS) & DPDPA 2023'}</strong>
            </div>
          </div>

          <div>
            <textarea
              rows={3}
              value={promptQuery}
              onChange={(e) => setPromptQuery(e.target.value)}
              placeholder="Ask custom statutory DPO question or generate full DPO action report..."
              className="w-full p-2.5 bg-neutral-950 border border-neutral-700 rounded-xl text-xs text-white focus:border-amber-400 font-sans"
            />
          </div>

          <button
            onClick={handleGenerateAdvice}
            disabled={isLoading}
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-[#141414] font-black text-xs border-2 border-white rounded-xl shadow transition flex items-center justify-center space-x-2"
          >
            <Bot className="w-4 h-4" />
            <span>{isLoading ? 'Analyzing Risk Vector with AI...' : 'Generate DPO Action Report'}</span>
          </button>
        </div>

        {/* Advisory Output */}
        {adviceOutput && (
          <div className="bg-neutral-900 p-5 rounded-xl border border-neutral-800 text-xs leading-relaxed text-neutral-200 space-y-3">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
              <span className="text-emerald-400 font-bold uppercase text-xs block">AI Advisory Report:</span>
              {providerUsed && (
                <span className="text-[10px] text-neutral-400 font-mono bg-neutral-950 px-2 py-0.5 rounded border border-neutral-800">
                  Engine: {providerUsed}
                </span>
              )}
            </div>
            <div className="markdown-body space-y-2">
              <Markdown>{adviceOutput}</Markdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

