'use client';

import { useState, useCallback } from 'react';
import Sidebar from '@/components/Sidebar';
import Dashboard from '@/components/Dashboard';
import CitizenApp from '@/components/CitizenApp';
import EcoBot from '@/components/EcoBot';
import GISMap from '@/components/GISMap';
import FleetManagement from '@/components/FleetManagement';
import RouteOptimization from '@/components/RouteOptimization';
import PredictiveAnalytics from '@/components/PredictiveAnalytics';
import Sustainability from '@/components/Sustainability';
import Gamification from '@/components/Gamification';
import EmergencyResponse from '@/components/EmergencyResponse';
import MunicipalityAnalytics from '@/components/MunicipalityAnalytics';
import Notifications from '@/components/Notifications';
import AdminPanel from '@/components/AdminPanel';
import DigitalTwin from '@/components/DigitalTwin';
import DemoMode from '@/components/DemoMode';

const screens: Record<string, React.ComponentType> = {
  dashboard: Dashboard,
  'report-waste': CitizenApp,
  'ecobot-ai': EcoBot,
  'live-dashboard': Dashboard,
  'gis-map': GISMap,
  'fleet-management': FleetManagement,
  'route-optimization': RouteOptimization,
  'predictive-analytics': PredictiveAnalytics,
  sustainability: Sustainability,
  gamification: Gamification,
  emergency: EmergencyResponse,
  analytics: MunicipalityAnalytics,
  notifications: Notifications,
  'admin-panel': AdminPanel,
  'digital-twin': DigitalTwin,
  'demo-mode': DemoMode,
};

export default function Home() {
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleNavigate = useCallback((screen: string) => {
    setActiveScreen(screen);
  }, []);

  const ActiveComponent = screens[activeScreen] || Dashboard;

  return (
    <div className="flex h-screen overflow-hidden bg-[#0a0e1a]">
      <Sidebar
        activeScreen={activeScreen}
        onNavigate={handleNavigate}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        notificationCount={7}
      />
      <main
        className="flex-1 overflow-y-auto bg-mesh"
        style={{
          marginLeft: sidebarCollapsed ? '72px' : '280px',
          transition: 'margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div className="min-h-screen p-4 md:p-6 lg:p-8">
          <ActiveComponent />
        </div>
      </main>
    </div>
  );
}
