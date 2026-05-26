import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import Sidebar from '../components/dashboard/Sidebar';
import Header from '../components/dashboard/Header';
import DemosTab from '../components/dashboard/tabs/DemosTab';
import InvitationsTab from '../components/dashboard/tabs/InvitationsTab';
import LinksTab from '../components/dashboard/tabs/LinksTab';
import SettingsTab from '../components/dashboard/tabs/SettingsTab';
import OverviewTab from '../components/dashboard/tabs/OverviewTab';

export default function Dashboard() {
  const navigate = useNavigate();
  const { tab } = useParams();
  const { isAuthenticated } = useAuthStore();
  
  const [wizardInitData, setWizardInitData] = useState<any>(null);
  
  // Default to overview if no tab specified
  const activeTab = tab || 'overview';

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  const handleUseTemplate = (themeId: string) => {
    setWizardInitData({ step: 3, themeId });
    navigate('/dashboard/invitations');
  };

  const handleNewEvent = () => {
    navigate('/dashboard/invitations');
    setTimeout(() => {
       // We need a way to trigger the wizard in InvitationsTab from Overview
       // This is a bit tricky with simple routing, but for now we'll just navigate there.
       // In a real app, we'd use a shared state or query param.
       setWizardInitData({ step: 1 });
    }, 100);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab onNewEvent={handleNewEvent} />;
      case 'invitations':
        return (
          <InvitationsTab 
            initialWizardData={wizardInitData} 
            onWizardClose={() => setWizardInitData(null)} 
          />
        );
      case 'demos':
        return <DemosTab onUseTemplate={handleUseTemplate} />;
      case 'links':
        return <LinksTab />;
      case 'settings':
        return <SettingsTab />;
      default:
        return <OverviewTab onNewEvent={handleNewEvent} />;
    }
  };

  // Map tab IDs to Header titles
  const titles: Record<string, string> = {
    overview: 'Welcome to Aamantran',
    invitations: 'Your Invitations',
    demos: 'Demos & Templates',
    links: 'Your Links',
    settings: 'Settings'
  };

  const handleTabChange = (newTab: string) => {
    navigate(`/dashboard/${newTab}`);
  };

  return (
    <div className="h-screen bg-slate-50 flex overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={handleTabChange} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header title={titles[activeTab] || 'Dashboard'} />
        
        <main className="flex-1 overflow-y-auto relative">
          <div className="max-w-7xl mx-auto p-8">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}
