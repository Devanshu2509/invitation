import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import Sidebar from '../components/dashboard/Sidebar';
import Header from '../components/dashboard/Header';
import DemosTab from '../components/dashboard/tabs/DemosTab';
import InvitationsTab from '../components/dashboard/tabs/InvitationsTab';

export default function Dashboard() {
  const navigate = useNavigate();
  const { tab } = useParams();
  const { isAuthenticated } = useAuthStore();
  
  const [wizardInitData, setWizardInitData] = useState<any>(null);
  
  // Default to invitations if no tab specified
  const activeTab = tab || 'invitations';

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

  const renderContent = () => {
    switch (activeTab) {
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
        return <div className="p-8 text-slate-500">Links management coming soon...</div>;
      case 'settings':
        return <div className="p-8 text-slate-500">Account settings coming soon...</div>;
      default:
        return <InvitationsTab />;
    }
  };

  // Map tab IDs to Header titles
  const titles: Record<string, string> = {
    invitations: 'Your Invitations',
    demos: 'Demos & Templates',
    links: 'Your Links',
    settings: 'Settings'
  };

  const handleTabChange = (newTab: string) => {
    navigate(`/dashboard/${newTab}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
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
