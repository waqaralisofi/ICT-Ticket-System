import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { GlobalSearchModal } from './components/GlobalSearchModal';

// Views
import { SuperAdminDashboard } from './views/SuperAdminDashboard';
import { AITroubleshootingView } from './views/AITroubleshootingView';
import { TicketsView } from './views/TicketsView';
import { ClientDashboard } from './views/ClientDashboard';
import { TechnicianPortal } from './views/TechnicianPortal';
import { ScheduleCalendarView } from './views/ScheduleCalendarView';
import { Client360View } from './views/Client360View';
import { AIResolvedIncidentsView } from './views/AIResolvedIncidentsView';
import { ContractsMaintenanceView } from './views/ContractsMaintenanceView';
import { TechniciansView } from './views/TechniciansView';
import { DevicesInventoryView } from './views/DevicesInventoryView';
import { DocumentsDrawingsView } from './views/DocumentsDrawingsView';
import { KnowledgeBaseView } from './views/KnowledgeBaseView';
import { PreventiveMaintenanceView } from './views/PreventiveMaintenanceView';
import { ReportsView } from './views/ReportsView';
import { AuditLogsView } from './views/AuditLogsView';
import { SettingsView } from './views/SettingsView';

const MainLayout: React.FC = () => {
  const { activeRole } = useApp();
  const [activeTab, setActiveTab] = useState<string>(
    activeRole === 'client' ? 'client_portal' : activeRole === 'technician' ? 'tech_portal' : 'dashboard'
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<string | undefined>(undefined);

  // Sync role change to preferred default tab
  React.useEffect(() => {
    if (activeRole === 'client' && (activeTab === 'dashboard' || activeTab === 'technicians' || activeTab === 'audit_logs')) {
      setActiveTab('client_portal');
    } else if (activeRole === 'technician' && (activeTab === 'dashboard' || activeTab === 'settings')) {
      setActiveTab('tech_portal');
    }
  }, [activeRole]);

  const handleSelectTicket = (ticketId: string) => {
    setSelectedTicketId(ticketId);
    setActiveTab('tickets');
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <SuperAdminDashboard setActiveTab={setActiveTab} onSelectTicket={handleSelectTicket} />;
      case 'client_portal':
        return <ClientDashboard setActiveTab={setActiveTab} onSelectTicket={handleSelectTicket} />;
      case 'tech_portal':
        return <TechnicianPortal setActiveTab={setActiveTab} onSelectTicket={handleSelectTicket} />;
      case 'ai_support':
        return <AITroubleshootingView setActiveTab={setActiveTab} />;
      case 'tickets':
        return <TicketsView initialSelectedTicketId={selectedTicketId} />;
      case 'schedule':
        return <ScheduleCalendarView setActiveTab={setActiveTab} />;
      case 'clients':
        return <Client360View setActiveTab={setActiveTab} onSelectTicket={handleSelectTicket} />;
      case 'ai_incidents':
        return <AIResolvedIncidentsView />;
      case 'contracts':
        return <ContractsMaintenanceView />;
      case 'technicians':
        return <TechniciansView />;
      case 'devices':
        return <DevicesInventoryView />;
      case 'documents':
        return <DocumentsDrawingsView />;
      case 'knowledge_base':
        return <KnowledgeBaseView />;
      case 'preventive':
        return <PreventiveMaintenanceView />;
      case 'reports':
        return <ReportsView />;
      case 'audit_logs':
        return <AuditLogsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <SuperAdminDashboard setActiveTab={setActiveTab} onSelectTicket={handleSelectTicket} />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0B0E14] text-[#C9D1D9] font-sans antialiased selection:bg-[#58A6FF] selection:text-[#0B0E14]">
      {/* Dynamic Navigation Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Header Bar */}
        <Navbar onOpenSearch={() => setIsSearchOpen(true)} />

        {/* Scrollable View Area */}
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-[#0B0E14]">
          {renderActiveView()}
        </main>
      </div>

      {/* Global Cross-Entity Spotlight Search Modal */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        setActiveTab={setActiveTab}
        onSelectTicket={handleSelectTicket}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
