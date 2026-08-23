import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  Users,
  Sparkles,
  Ticket as TicketIcon,
  CheckCircle2,
  Calendar,
  Wrench,
  Cpu,
  FileText,
  FileBadge,
  BookOpen,
  CalendarCheck,
  BarChart3,
  ShieldCheck,
  Settings as SettingsIcon,
  ChevronRight,
  Flame,
  AlertCircle
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { activeRole, tickets, aiIncidents, clients } = useApp();

  // Calculate dynamic badge counters
  const pendingReviewCount = tickets.filter(t => t.status === 'auto_assigned' && !t.assignmentApprovedByAdmin).length;
  const activeTicketsCount = tickets.filter(t => t.status !== 'closed' && t.status !== 'resolved').length;
  const expiringSoonClients = clients.filter(c => c.accountStatus === 'expiring_soon' || c.maintenanceStatus === 'expiring_soon').length;

  interface NavItem {
    id: string;
    label: string;
    icon: any;
    badge?: string | number;
    badgeColor?: string;
    rolesAllowed: string[];
    isVIPOnly?: boolean;
  }

  const navItems: NavItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      rolesAllowed: ['super_admin', 'admin', 'technician', 'client']
    },
    {
      id: 'ai_support',
      label: 'AI Troubleshooting',
      icon: Sparkles,
      badge: 'Gemini',
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
      rolesAllowed: ['super_admin', 'admin', 'client', 'technician']
    },
    {
      id: 'tickets',
      label: 'Support Tickets',
      icon: TicketIcon,
      badge: pendingReviewCount > 0 ? `${pendingReviewCount} Review` : activeTicketsCount > 0 ? activeTicketsCount : undefined,
      badgeColor: pendingReviewCount > 0 ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' : 'bg-slate-700 text-slate-300',
      rolesAllowed: ['super_admin', 'admin', 'technician', 'client']
    },
    {
      id: 'ai_resolved',
      label: 'AI Resolved',
      icon: CheckCircle2,
      badge: aiIncidents.length,
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
      rolesAllowed: ['super_admin', 'admin', 'client', 'technician']
    },
    {
      id: 'schedule',
      label: 'Schedule & Calendar',
      icon: Calendar,
      rolesAllowed: ['super_admin', 'admin', 'technician', 'client']
    },
    {
      id: 'clients',
      label: 'Clients & 360° Profile',
      icon: Users,
      badge: clients.length,
      rolesAllowed: ['super_admin', 'admin']
    },
    {
      id: 'technicians',
      label: 'Technicians Roster',
      icon: Wrench,
      rolesAllowed: ['super_admin', 'admin']
    },
    {
      id: 'devices',
      label: 'Device Inventory',
      icon: Cpu,
      rolesAllowed: ['super_admin', 'admin', 'client', 'technician']
    },
    {
      id: 'documents',
      label: 'Documents & Drawings',
      icon: FileText,
      rolesAllowed: ['super_admin', 'admin', 'client', 'technician']
    },
    {
      id: 'contracts',
      label: 'Contracts & Expiry',
      icon: FileBadge,
      badge: expiringSoonClients > 0 ? `${expiringSoonClients} Expiring` : undefined,
      badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
      rolesAllowed: ['super_admin', 'admin', 'client']
    },
    {
      id: 'preventive',
      label: 'Preventive Maintenance',
      icon: CalendarCheck,
      rolesAllowed: ['super_admin', 'admin', 'technician', 'client']
    },
    {
      id: 'knowledge_base',
      label: 'Knowledge Base',
      icon: BookOpen,
      rolesAllowed: ['super_admin', 'admin', 'technician']
    },
    {
      id: 'reports',
      label: 'Reports & Analytics',
      icon: BarChart3,
      rolesAllowed: ['super_admin', 'admin']
    },
    {
      id: 'audit_logs',
      label: 'Audit Trail Logs',
      icon: ShieldCheck,
      rolesAllowed: ['super_admin']
    },
    {
      id: 'settings',
      label: 'System Settings',
      icon: SettingsIcon,
      rolesAllowed: ['super_admin', 'admin']
    }
  ];

  const visibleItems = navItems.filter(item => item.rolesAllowed.includes(activeRole));

  return (
    <aside className="w-56 shrink-0 border-r border-[#30363D] bg-[#010409] flex flex-col justify-between hidden md:flex h-[calc(100vh-4rem)] sticky top-16 select-none">
      {/* Navigation Links */}
      <div className="overflow-y-auto py-3 px-2.5 space-y-1 custom-scrollbar">
        <div className="px-3 pb-2 pt-1 text-[11px] font-semibold text-[#8B949E] tracking-wider uppercase">
          {activeRole === 'client' ? 'Client Service Portal' : 'Operations Management'}
        </div>

        {visibleItems.map(item => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#1F6FEB22] text-[#58A6FF] font-semibold border border-[#1F6FEB44]'
                  : 'text-[#8B949E] hover:bg-[#161B22] hover:text-[#C9D1D9]'
              }`}
            >
              <div className="flex items-center space-x-2.5 min-w-0">
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#58A6FF]' : 'text-[#8B949E]'}`} />
                <span className="truncate">{item.label}</span>
              </div>

              {item.badge && (
                <span
                  className={`ml-2 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                    item.badgeColor || 'bg-[#161B22] text-[#8B949E] border-[#30363D]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer Support Info */}
      <div className="p-3 border-t border-[#30363D] bg-[#010409]">
        <div className="rounded-lg bg-[#161B22] p-2.5 border border-[#30363D]">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#C9D1D9]">
            <span className="flex items-center">
              <span className="h-2 w-2 rounded-full bg-[#3FB950] mr-1.5 animate-pulse" />
              KSA Live Systems
            </span>
            <span className="text-[10px] font-mono text-[#58A6FF]">AST (+3)</span>
          </div>
          <p className="text-[10px] text-[#8B949E] mt-1">
            Smart Level Support Desk • Riyadh KSA
          </p>
        </div>
      </div>
    </aside>
  );
};
