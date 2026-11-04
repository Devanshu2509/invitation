import { useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import Sidebar from '../components/dashboard/Sidebar';
import Header from '../components/dashboard/Header';
import MobileTabBar from '../components/dashboard/MobileTabBar';
import DemosTab from '../components/dashboard/tabs/DemosTab';
import InvitationsTab from '../components/dashboard/tabs/InvitationsTab';
import LinksTab from '../components/dashboard/tabs/LinksTab';
import SettingsTab from '../components/dashboard/tabs/SettingsTab';
import OverviewTab from '../components/dashboard/tabs/OverviewTab';
import GuestsTab from '../components/dashboard/tabs/GuestsTab';

export default function Dashboard() {
  const navigate = useNavigate();
  const { tab } = useParams();
  const [searchParams] = useSearchParams();
  const { isAuthenticated } = useAuthStore();

  // Default to overview if no tab specified
  const activeTab = tab || 'overview';
  // The creation wizard lives in the URL, so the phone's back button closes it
  const wizardOpen = activeTab === 'invitations' && searchParams.has('new');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  const handleUseTemplate = (themeId: string) => {
    navigate(`/dashboard/invitations?new=1&theme=${themeId}`);
  };

  const handleNewEvent = () => {
    navigate('/dashboard/invitations?new=1');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'invitations':
        return <InvitationsTab />;
      case 'demos':
        return <DemosTab onUseTemplate={handleUseTemplate} />;
      case 'guests':
        return <GuestsTab />;
      case 'links':
        return <LinksTab />;
      case 'settings':
        return <SettingsTab />;
      default:
        return <OverviewTab onNewEvent={handleNewEvent} onUseTemplate={handleUseTemplate} />;
    }
  };

  // Map tab IDs to Header titles
  const titles: Record<string, string> = {
    overview: 'Home',
    invitations: 'Invitations',
    guests: 'Guests',
    demos: 'Themes',
    links: 'Share',
    settings: 'Settings'
  };

  const handleTabChange = (newTab: string) => {
    navigate(`/dashboard/${newTab}`);
  };

  return (
    <div className="site h-[100dvh] bg-parchment flex overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={handleTabChange} onNewEvent={handleNewEvent} />

      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 overflow-y-auto overscroll-contain relative">
          <Header title={titles[activeTab] || 'Home'} onOpenSettings={() => handleTabChange('settings')} />
          <div className={`max-w-6xl mx-auto px-4 sm:px-8 pt-6 sm:pt-10 ${wizardOpen ? 'pb-10' : 'pb-32 md:pb-12'}`}>
            {renderContent()}
          </div>
        </main>
      </div>

      {!wizardOpen && (
        <MobileTabBar activeTab={activeTab} onTabChange={handleTabChange} onNewEvent={handleNewEvent} />
      )}
    </div>
  );
}
