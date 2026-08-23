import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import {
  Search,
  Bell,
  Clock,
  Shield,
  UserCheck,
  Wrench,
  Building2,
  ChevronDown,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Flame
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const {
    currentUser,
    activeRole,
    switchRole,
    clients,
    selectedClientId,
    setSelectedClientId,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    setIsGlobalSearchOpen,
    tickets
  } = useApp();

  const [ksaTime, setKsaTime] = useState('');
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showClientSelector, setShowClientSelector] = useState(false);

  // Live KSA Time Clock (Asia/Riyadh)
  useEffect(() => {
    const updateTime = () => {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Riyadh',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      });
      setKsaTime(formatter.format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const unreadNotifs = notifications.filter(n => !n.read);
  const pendingReviewTickets = tickets.filter(t => t.status === 'auto_assigned' && !t.assignmentApprovedByAdmin);
  const selectedClient = clients.find(c => c.id === selectedClientId) || clients[0];

  const roleLabels: Record<UserRole, { title: string; icon: any; color: string; bg: string }> = {
    super_admin: { title: 'Super Admin', icon: Shield, color: 'text-[#58A6FF]', bg: 'bg-[#1F6FEB22] border-[#58A6FF44]' },
    admin: { title: 'Support Manager', icon: UserCheck, color: 'text-[#BC8CFF]', bg: 'bg-[#BC8CFF22] border-[#BC8CFF44]' },
    technician: { title: 'Technician', icon: Wrench, color: 'text-[#3FB950]', bg: 'bg-[#3FB95022] border-[#3FB95044]' },
    client: { title: 'Client Portal', icon: Building2, color: 'text-[#D29922]', bg: 'bg-[#D2992222] border-[#D2992244]' }
  };

  const currentRoleInfo = roleLabels[activeRole];

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-[#30363D] bg-[#010409]/95 px-4 lg:px-6 backdrop-blur-md">
      {/* Left: Branding & Active View Context */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded bg-[#58A6FF]">
            <Sparkles className="h-4 w-4 text-[#0B0E14]" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-bold tracking-tight text-white text-[15px]">SMART LEVEL</span>
              <span className="rounded bg-[#1F6FEB22] px-1.5 py-0.2 text-[9px] font-semibold text-[#58A6FF] border border-[#1F6FEB44]">
                OPS
              </span>
            </div>
            <p className="text-[10px] text-[#8B949E] font-medium">Enterprise Technical Operations</p>
          </div>
        </div>

        {/* Client context indicator for Client mode */}
        {activeRole === 'client' && (
          <div className="hidden md:flex items-center ml-4 pl-4 border-l border-[#30363D]">
            <div className="flex items-center space-x-2 text-xs bg-[#161B22] px-2.5 py-1 rounded-md border border-[#30363D]">
              <Building2 className="h-3.5 w-3.5 text-[#BC8CFF]" />
              <span className="text-[#C9D1D9] font-medium">{selectedClient.companyName}</span>
              {selectedClient.customerPriority === 'VIP' && (
                <span className="flex items-center text-[10px] font-bold text-[#D29922] bg-[#D2992222] px-1.5 py-0.5 rounded border border-[#D2992244]">
                  <Flame className="h-2.5 w-2.5 mr-0.5" /> VIP
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Center: Global Search Bar trigger & KSA Live Time */}
      <div className="hidden md:flex items-center space-x-3">
        {/* Global Search Button */}
        <button
          id="global-search-btn"
          onClick={() => setIsGlobalSearchOpen(true)}
          className="flex items-center space-x-2 rounded-md border border-[#30363D] bg-[#161B22] px-3 py-1.5 text-[13px] text-[#8B949E] hover:border-[#484F58] hover:text-[#C9D1D9] transition-colors w-64 lg:w-80 cursor-pointer"
        >
          <Search className="h-3.5 w-3.5 text-[#58A6FF]" />
          <span className="flex-1 text-left text-xs truncate">Search by ID, SN, or Client...</span>
          <kbd className="rounded bg-[#0B0E14] px-1.5 py-0.5 text-[10px] font-mono text-[#8B949E] border border-[#30363D]">⌘K</kbd>
        </button>

        {/* KSA Timezone Clock */}
        <div className="flex items-center space-x-2 rounded-md bg-[#161B22] px-3 py-1.5 border border-[#30363D] text-xs text-[#C9D1D9]">
          <Clock className="h-3.5 w-3.5 text-[#58A6FF]" />
          <span className="font-mono font-medium">{ksaTime || 'Riyadh KSA'}</span>
          <span className="text-[10px] font-semibold text-[#8B949E] bg-[#0B0E14] px-1 rounded border border-[#30363D]">AST (+3)</span>
        </div>
      </div>

      {/* Right: Role Switcher & Notifications & User Profile */}
      <div className="flex items-center space-x-2.5">
        {/* Client Switcher (for testing client portals) */}
        <div className="relative">
          <button
            onClick={() => setShowClientSelector(!showClientSelector)}
            className="hidden sm:flex items-center space-x-1.5 rounded-md border border-[#30363D] bg-[#161B22] px-2.5 py-1.5 text-xs text-[#C9D1D9] hover:bg-[#1C2128] transition-colors cursor-pointer"
          >
            <Building2 className="h-3.5 w-3.5 text-[#8B949E]" />
            <span className="max-w-[120px] truncate font-medium">{selectedClient?.companyName.split(' ')[0]}</span>
            <ChevronDown className="h-3 w-3 text-[#8B949E]" />
          </button>

          {showClientSelector && (
            <div className="absolute right-0 mt-2 w-64 rounded-lg border border-[#30363D] bg-[#161B22] p-2 shadow-2xl z-50">
              <div className="px-2 py-1 text-[11px] font-semibold text-[#8B949E] uppercase tracking-wider">
                Select Client Context
              </div>
              <div className="mt-1 space-y-1">
                {clients.map(c => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setSelectedClientId(c.id);
                      setShowClientSelector(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-xs text-left transition-colors cursor-pointer ${
                      selectedClientId === c.id ? 'bg-[#1F6FEB22] text-[#58A6FF] font-semibold border border-[#1F6FEB44]' : 'text-[#C9D1D9] hover:bg-[#0B0E14]'
                    }`}
                  >
                    <div className="truncate mr-2">
                      <div className="font-medium text-[#C9D1D9] truncate">{c.companyName}</div>
                      <div className="text-[10px] text-[#8B949E]">{c.siteLocation.split('-')[0]}</div>
                    </div>
                    {c.customerPriority === 'VIP' && (
                      <span className="text-[9px] font-bold text-[#D29922] bg-[#D2992222] px-1.5 py-0.5 rounded border border-[#D2992244]">
                        VIP
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Role Switcher Pill */}
        <div className="relative">
          <button
            id="role-switcher-btn"
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className={`flex items-center space-x-1.5 rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${currentRoleInfo.bg} ${currentRoleInfo.color}`}
          >
            <currentRoleInfo.icon className="h-3.5 w-3.5" />
            <span>{currentRoleInfo.title}</span>
            <ChevronDown className="h-3 w-3 opacity-70" />
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-lg border border-[#30363D] bg-[#161B22] p-2 shadow-2xl z-50">
              <div className="px-2.5 py-1 text-[11px] font-semibold text-[#8B949E] uppercase tracking-wider">
                Switch Active Role (RBAC)
              </div>
              <div className="mt-1 space-y-1">
                {(['super_admin', 'admin', 'technician', 'client'] as UserRole[]).map(role => {
                  const info = roleLabels[role];
                  return (
                    <button
                      key={role}
                      onClick={() => {
                        switchRole(role);
                        setShowRoleMenu(false);
                      }}
                      className={`flex w-full items-center space-x-2.5 rounded-md px-2.5 py-2 text-xs text-left transition-colors cursor-pointer ${
                        activeRole === role ? 'bg-[#1F6FEB22] text-[#58A6FF] font-semibold border border-[#1F6FEB44]' : 'text-[#C9D1D9] hover:bg-[#0B0E14]'
                      }`}
                    >
                      <info.icon className={`h-4 w-4 ${info.color}`} />
                      <div className="flex-1">
                        <div className="font-medium text-white">{info.title}</div>
                        <div className="text-[10px] text-[#8B949E]">
                          {role === 'super_admin' && 'Full System Control'}
                          {role === 'admin' && 'Tickets & Operations'}
                          {role === 'technician' && 'Field & Remote Support'}
                          {role === 'client' && 'Customer Self-Service'}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            id="notifications-btn"
            onClick={() => setShowNotifMenu(!showNotifMenu)}
            className="relative flex h-8 w-8 items-center justify-center rounded-md border border-[#30363D] bg-[#161B22] text-[#C9D1D9] hover:bg-[#1C2128] hover:text-white transition-colors cursor-pointer"
          >
            <Bell className="h-4 w-4" />
            {unreadNotifs.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#F85149] text-[9px] font-bold text-white shadow-md animate-pulse">
                {unreadNotifs.length}
              </span>
            )}
          </button>

          {showNotifMenu && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-lg border border-[#30363D] bg-[#161B22] p-3 shadow-2xl z-50">
              <div className="flex items-center justify-between pb-2 border-b border-[#30363D]">
                <div className="flex items-center space-x-2">
                  <Bell className="h-4 w-4 text-[#58A6FF]" />
                  <span className="font-semibold text-xs text-white">Notifications & Alerts</span>
                </div>
                {unreadNotifs.length > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-[11px] text-[#58A6FF] hover:underline font-medium cursor-pointer"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="mt-2 max-h-72 overflow-y-auto space-y-1.5 custom-scrollbar">
                {notifications.length === 0 ? (
                  <div className="py-6 text-center text-xs text-[#8B949E]">No notifications</div>
                ) : (
                  notifications.slice(0, 6).map(n => (
                    <div
                      key={n.id}
                      onClick={() => {
                        markNotificationRead(n.id);
                        if (n.link) {
                          setActiveTab(n.link);
                          setShowNotifMenu(false);
                        }
                      }}
                      className={`p-2.5 rounded-md border text-xs cursor-pointer transition-colors ${
                        n.read
                          ? 'border-[#30363D] bg-[#0B0E14]/60 text-[#8B949E]'
                          : 'border-[#1F6FEB55] bg-[#1F6FEB15] text-[#C9D1D9]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-white">{n.title}</span>
                        <span className="text-[10px] text-[#8B949E]">
                          {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#8B949E] mt-0.5 line-clamp-2">{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Avatar */}
        <div className="flex items-center space-x-2 pl-1 border-l border-[#30363D]">
          <img
            src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
            alt={currentUser.name}
            className="h-7 w-7 rounded-full border border-[#30363D] object-cover"
          />
          <div className="hidden xl:block text-left">
            <div className="text-xs font-semibold text-[#C9D1D9] leading-tight">{currentUser.name}</div>
            <div className="text-[10px] text-[#8B949E] capitalize">{currentUser.role.replace('_', ' ')}</div>
          </div>
        </div>
      </div>
    </header>
  );
};
