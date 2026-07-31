import React, { useState, useEffect } from 'react';
import { AssessmentCampaign, UserGovernanceRole, SectorRegulatoryContext, ScopeCategory } from './types';
import { Header } from './components/Header';
import { HomePageDashboard } from './components/HomePageDashboard';
import { AssessmentFormView } from './components/AssessmentFormView';
import { SectorShowcaseModal } from './components/SectorShowcaseModal';
import { AiRiskAdvisorModal } from './components/AiRiskAdvisorModal';
import { DpoCertificateModal } from './components/DpoCertificateModal';
import { NewCampaignSetupModal } from './components/NewCampaignSetupModal';
import { SettingsModal } from './components/SettingsModal';

export const App: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<UserGovernanceRole>('Business_Owner');
  const [activeView, setActiveView] = useState<'DASHBOARD' | 'ASSESSMENT' | 'SECTORS' | 'AI_ADVISOR'>('DASHBOARD');
  
  const [campaigns, setCampaigns] = useState<AssessmentCampaign[]>([]);
  const [selectedCampaign, setSelectedCampaign] = useState<AssessmentCampaign | null>(null);
  const [selectedSector, setSelectedSector] = useState<SectorRegulatoryContext>('SEC_TECH');
  const [customBaseRiskOffset, setCustomBaseRiskOffset] = useState<number>(1);

  // Modals
  const [isNewCampaignModalOpen, setIsNewCampaignModalOpen] = useState(false);
  const [isSectorModalOpen, setIsSectorModalOpen] = useState(false);
  const [isAiAdvisorOpen, setIsAiAdvisorOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [certificateCampaign, setCertificateCampaign] = useState<AssessmentCampaign | null>(null);

  const [systemHealth, setSystemHealth] = useState<any>(null);

  // Load health & assessments
  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => setSystemHealth(data))
      .catch(err => console.error('Health check error:', err));

    fetch('/api/assessments')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setCampaigns(data);
          setSelectedCampaign(data[0]);
        }
      })
      .catch(err => console.error('Error fetching assessments:', err));
  }, []);

  // Launch New Scope Campaign - Opens mandatory initial setup modal
  const handleNewCampaign = () => {
    setIsNewCampaignModalOpen(true);
  };

  const handleConfirmNewCampaign = async (setupData: {
    title: string;
    entityName: string;
    entityType: ScopeCategory;
    contextScope: string;
    sectorId: SectorRegulatoryContext;
    usesAiMlModels: boolean;
    processesChildData: boolean;
    businessUnit: string;
    businessOwnerEmail: string;
  }) => {
    const year = new Date().getFullYear();
    const fid = `PIA-FE-${year}-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

    const newScope: Partial<AssessmentCampaign> = {
      orgId: 1,
      orgName: 'Enterprise Organization',
      entityId: 100 + campaigns.length + 1,
      entityName: setupData.entityName || setupData.title,
      title: setupData.title,
      entityType: setupData.entityType,
      contextScope: setupData.contextScope,
      description: setupData.contextScope,
      businessUnit: setupData.businessUnit || 'Core Operations',
      sectorId: setupData.sectorId,
      processesChildData: setupData.processesChildData,
      usesAiMlModels: setupData.usesAiMlModels,
      businessOwnerEmail: setupData.businessOwnerEmail || 'owner@enterprise.co.in',
      assignedAuditorEmail: 'auditor@enterprise.co.in',
      status: 'Draft',
      inherentLikelihood: 3,
      inherentImpact: 3,
      customBaseRiskOffset: 1,
      scores: {},
      auditorReviews: {},
      evidenceItems: {},
      overallComplianceScore: 0,
      inherentRiskScore: 9.0,
      residualRiskScore: 9.0,
      residualRiskRating: 'MEDIUM',
      fid,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    try {
      const res = await fetch('/api/assessments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newScope)
      });
      const created = await res.json();
      setCampaigns(prev => [created, ...prev]);
      setSelectedCampaign(created);
      setSelectedSector(created.sectorId || setupData.sectorId);
      setIsNewCampaignModalOpen(false);
      setActiveView('ASSESSMENT');
    } catch (err) {
      console.error('Error creating campaign:', err);
      const fallbackCreated = newScope as AssessmentCampaign;
      setCampaigns(prev => [fallbackCreated, ...prev]);
      setSelectedCampaign(fallbackCreated);
      setSelectedSector(fallbackCreated.sectorId);
      setIsNewCampaignModalOpen(false);
      setActiveView('ASSESSMENT');
    }
  };

  // Save campaign updates
  const handleSaveCampaign = async (updated: AssessmentCampaign) => {
    try {
      const res = await fetch(`/api/assessments/${updated.assessmentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      const saved = await res.json();
      
      setCampaigns(prev => prev.map(c => c.assessmentId === saved.assessmentId ? saved : c));
      setSelectedCampaign(saved);
      alert('Assessment Campaign successfully saved & synced!');
    } catch (err) {
      console.error('Error updating campaign:', err);
      alert('Saved locally in memory.');
    }
  };

  const handleSelectCampaign = (campaign: AssessmentCampaign) => {
    setSelectedCampaign(campaign);
    setSelectedSector(campaign.sectorId);
    setActiveView('ASSESSMENT');
  };

  const handleOpenCertificate = (campaign: AssessmentCampaign) => {
    setCertificateCampaign(campaign);
    setIsCertificateOpen(true);
  };

  return (
    <div className="min-[#F9F8F6] bg-[#F9F8F6] text-[#141414] min-h-screen flex flex-col font-sans selection:bg-amber-500 selection:text-[#141414]">
      {/* Editorial Header */}
      <Header
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        activeView={activeView}
        onNavigate={(view) => {
          if (view === 'SECTORS') setIsSectorModalOpen(true);
          else if (view === 'AI_ADVISOR') setIsAiAdvisorOpen(true);
          else setActiveView(view);
        }}
        onNewCampaign={handleNewCampaign}
        onOpenSettings={() => setIsSettingsOpen(true)}
        selectedSector={selectedSector}
        onSectorChange={setSelectedSector}
        systemHealth={systemHealth}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeView === 'DASHBOARD' && (
          <HomePageDashboard
            campaigns={campaigns}
            onNewCampaign={handleNewCampaign}
            onSelectCampaign={handleSelectCampaign}
            onOpenCertificate={handleOpenCertificate}
            currentRole={currentRole}
          />
        )}

        {activeView === 'ASSESSMENT' && selectedCampaign && (
          <AssessmentFormView
            campaign={selectedCampaign}
            currentRole={currentRole}
            onSaveCampaign={handleSaveCampaign}
            onBackToDashboard={() => setActiveView('DASHBOARD')}
            onOpenAiAdvisor={() => setIsAiAdvisorOpen(true)}
            onOpenSectorModal={() => setIsSectorModalOpen(true)}
          />
        )}
      </main>

      {/* Modals & Drawers */}
      <NewCampaignSetupModal
        isOpen={isNewCampaignModalOpen}
        onClose={() => setIsNewCampaignModalOpen(false)}
        onConfirmSetup={handleConfirmNewCampaign}
        defaultSector={selectedSector}
      />

      <SectorShowcaseModal
        isOpen={isSectorModalOpen}
        onClose={() => setIsSectorModalOpen(false)}
        selectedSectorId={selectedSector}
        onSelectSector={setSelectedSector}
        customBaseRiskOffset={customBaseRiskOffset}
        onUpdateBaseRiskOffset={setCustomBaseRiskOffset}
      />

      <AiRiskAdvisorModal
        isOpen={isAiAdvisorOpen}
        onClose={() => setIsAiAdvisorOpen(false)}
        campaign={selectedCampaign || undefined}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {certificateCampaign && (
        <DpoCertificateModal
          isOpen={isCertificateOpen}
          onClose={() => setIsCertificateOpen(false)}
          campaign={certificateCampaign}
        />
      )}

      {/* Footer */}
      <footer className="bg-[#141414] text-neutral-400 border-t-2 border-[#141414] py-6 px-4 font-mono text-xs mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <span className="font-serif italic text-amber-400 font-bold">INDIA DPDPA 2026 & ISO 42001 ASSESSMENT ENGINE</span>
            <p className="text-[10px] text-neutral-500 mt-0.5">
              Dual-ID Lineage System (FID & BID) | 50 Statutory Controls | 5x5 Heatmap Matrix Engine
            </p>
          </div>
          <div className="flex items-center space-x-4 text-[11px]">
            <a href="#" onClick={(e) => { e.preventDefault(); setActiveView('DASHBOARD'); }} className="hover:text-amber-400 transition">Home Dashboard</a>
            <span>•</span>
            <a href="#" onClick={(e) => { e.preventDefault(); setIsSectorModalOpen(true); }} className="hover:text-amber-400 transition">Sector Regulatory Matrix</a>
            <span>•</span>
            <a href="#" onClick={(e) => { e.preventDefault(); setIsAiAdvisorOpen(true); }} className="hover:text-amber-400 transition">Local AI Advisor</a>
            <span>•</span>
            <a href="#" onClick={(e) => { e.preventDefault(); setIsSettingsOpen(true); }} className="hover:text-amber-400 transition font-bold text-amber-400">⚙️ LLM Settings</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
