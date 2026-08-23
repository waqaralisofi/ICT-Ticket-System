import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Users,
  Ticket,
  CheckCircle2,
  Calendar,
  Wrench,
  AlertTriangle,
  Flame,
  Clock,
  Sparkles,
  TrendingUp,
  ArrowUpRight,
  ShieldCheck,
  Building2,
  Cpu,
  FileBadge,
  PlusCircle,
  ExternalLink,
  ChevronRight,
  UserCheck,
  Check,
  X
} from 'lucide-react';

interface SuperAdminDashboardProps {
  setActiveTab: (tab: string) => void;
  onSelectTicket?: (ticketId: string) => void;
}

export const SuperAdminDashboard: React.FC<SuperAdminDashboardProps> = ({ setActiveTab, onSelectTicket }) => {
  const {
    clients,
    tickets,
    aiIncidents,
    technicians,
    appointments,
    preventiveTasks,
    approveAssignment
  } = useApp();

  // Metrics Calculations
  const totalClients = clients.length;
  const vipClients = clients.filter(c => c.customerPriority === 'VIP').length;
  const normalClients = clients.filter(c => c.customerPriority === 'NORMAL').length;
  const expiringClients = clients.filter(c => c.accountStatus === 'expiring_soon' || c.maintenanceStatus === 'expiring_soon').length;

  const totalTickets = tickets.length;
  const newTickets = tickets.filter(t => t.status === 'new' || t.status === 'auto_assigned').length;
  const waitingAdminReview = tickets.filter(t => t.status === 'auto_assigned' && !t.assignmentApprovedByAdmin);
  const inProgressTickets = tickets.filter(t => t.status === 'in_progress' || t.status === 'scheduled');
  const vipTickets = tickets.filter(t => t.customerPriority === 'VIP' && t.status !== 'closed' && t.status !== 'resolved');

  const aiResolvedCount = aiIncidents.length;
  const totalIncidentsProcessed = aiResolvedCount + totalTickets;
  const aiResolutionRate = totalIncidentsProcessed > 0
    ? Math.round((aiResolvedCount / totalIncidentsProcessed) * 100)
    : 74.2;

  const availableTechs = technicians.filter(t => t.status === 'active' && t.currentAvailability === 'available').length;
  const busyTechs = technicians.filter(t => t.status === 'active' && t.currentAvailability === 'busy').length;

  // Breakdown by Service
  const serviceBreakdown = [
    { name: 'CCTV', count: tickets.filter(t => t.service === 'CCTV').length + aiIncidents.filter(i => i.service === 'CCTV').length, height: 'h-10', color: 'bg-[#58A6FF]' },
    { name: 'PBX', count: tickets.filter(t => t.service === 'PBX' || t.service === 'VoIP').length + aiIncidents.filter(i => i.service === 'PBX').length, height: 'h-14', color: 'bg-[#BC8CFF]' },
    { name: 'NET', count: tickets.filter(t => t.service === 'Network' || t.service === 'Internet').length + aiIncidents.filter(i => i.service === 'Network').length, height: 'h-7', color: 'bg-[#3FB950]' },
    { name: 'SEC', count: tickets.filter(t => t.service === 'Access Control').length, height: 'h-11', color: 'bg-[#D29922]' },
    { name: 'IT', count: 2, height: 'h-8', color: 'bg-[#8B949E]' }
  ];

  return (
    <div className="p-4 lg:p-6 space-y-5 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#30363D] pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            Super Admin Overview
          </h1>
          <p className="text-xs text-[#8B949E] mt-0.5">
            Systems operational • Asia/Riyadh (KSA)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('ai_support')}
            className="flex items-center space-x-1.5 rounded-md bg-[#58A6FF] px-3.5 py-1.5 text-xs font-semibold text-[#0B0E14] hover:bg-[#79b8ff] transition-colors cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Troubleshooter</span>
          </button>
          <button
            onClick={() => setActiveTab('tickets')}
            className="flex items-center space-x-1.5 rounded-md border border-[#30363D] bg-[#161B22] px-3.5 py-1.5 text-xs font-semibold text-[#C9D1D9] hover:bg-[#1C2128] transition-colors cursor-pointer"
          >
            <Ticket className="h-3.5 w-3.5 text-[#58A6FF]" />
            <span>All Tickets</span>
          </button>
        </div>
      </div>

      {/* SLA & Review Urgent Alert Bar */}
      {waitingAdminReview.length > 0 && (
        <div className="rounded-xl border border-[#D29922]/40 bg-[#D29922]/10 p-3.5 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start space-x-3">
              <div className="rounded bg-[#D29922]/20 p-1.5 text-[#D29922] border border-[#D29922]/30">
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#D29922]">
                  {waitingAdminReview.length} Ticket(s) Auto-Assigned & Waiting for Admin Approval
                </h4>
                <p className="text-[11px] text-[#C9D1D9] mt-0.5">
                  Automated dispatch engine assigned field technicians. Review before customer notification.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {waitingAdminReview.slice(0, 1).map(ticket => (
                <div key={ticket.id} className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-bold text-white bg-[#0B0E14] px-2 py-1 rounded border border-[#30363D]">
                    {ticket.id} ({ticket.assignedTechnicianName})
                  </span>
                  <button
                    onClick={() => approveAssignment(ticket.id)}
                    className="flex items-center space-x-1 rounded bg-[#238636] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#2ea043] transition-colors cursor-pointer"
                  >
                    <Check className="h-3 w-3" />
                    <span>Approve</span>
                  </button>
                </div>
              ))}
              <button
                onClick={() => setActiveTab('tickets')}
                className="text-xs font-semibold text-[#58A6FF] hover:underline ml-1 cursor-pointer"
              >
                Queue →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Bento 1: AI Resolution Rate */}
        <div className="rounded-xl border border-[#30363D] bg-[#161B22] p-4 flex flex-col justify-between hover:border-[#484F58] transition-colors">
          <div>
            <div className="text-[11px] font-semibold text-[#8B949E] uppercase tracking-wider flex items-center justify-between">
              <span>AI RESOLUTION RATE</span>
              <Sparkles className="h-3.5 w-3.5 text-[#58A6FF]" />
            </div>
            <div className="text-3xl font-bold text-white mt-2 font-mono">{aiResolutionRate}%</div>
            <div className="text-xs text-[#3FB950] mt-1 font-medium flex items-center">
              ↑ 4.1% from last month
            </div>
          </div>
          <div className="mt-3">
            <div className="h-1.5 w-full rounded-full bg-[#0B0E14] overflow-hidden border border-[#30363D]/60">
              <div className="h-full bg-[#58A6FF] rounded-full" style={{ width: `${aiResolutionRate}%` }} />
            </div>
            <div className="text-[10px] text-[#8B949E] mt-1.5 flex justify-between">
              <span>{aiResolvedCount} issues deflected</span>
              <span>Zero Tech Dispatch</span>
            </div>
          </div>
        </div>

        {/* Bento 2: Active Tickets */}
        <div className="rounded-xl border border-[#30363D] bg-[#161B22] p-4 flex flex-col justify-between hover:border-[#484F58] transition-colors">
          <div>
            <div className="text-[11px] font-semibold text-[#8B949E] uppercase tracking-wider flex items-center justify-between">
              <span>ACTIVE TICKETS</span>
              <Ticket className="h-3.5 w-3.5 text-[#58A6FF]" />
            </div>
            <div className="text-3xl font-bold text-white mt-2 font-mono">{totalTickets}</div>
            <div className="text-xs text-[#8B949E] mt-1">
              {waitingAdminReview.length} Pending Review • {inProgressTickets.length} In Progress
            </div>
          </div>
          <div className="pt-2 border-t border-[#30363D] flex items-center justify-between text-[11px]">
            <span className="text-[#8B949E]">VIP Tickets:</span>
            <span className="text-[#D29922] font-semibold font-mono">{vipTickets.length} High Priority</span>
          </div>
        </div>

        {/* Bento 3: SLA Compliance (Span 2 cols on lg) */}
        <div className="sm:col-span-2 rounded-xl border border-[#30363D] bg-[#161B22] p-4 flex flex-col justify-between hover:border-[#484F58] transition-colors">
          <div className="text-[11px] font-semibold text-[#8B949E] uppercase tracking-wider flex items-center justify-between">
            <span>SLA COMPLIANCE</span>
            <span className="badge-warning text-[10px] px-2 py-0.5 rounded-full">KSA Standard</span>
          </div>
          <div className="grid grid-cols-3 gap-4 my-2 items-center">
            <div>
              <div className="text-2xl font-bold text-[#3FB950] font-mono">98%</div>
              <div className="text-[11px] text-[#8B949E]">VIP Response (&lt;10m)</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#D29922] font-mono">89%</div>
              <div className="text-[11px] text-[#8B949E]">Standard Support</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-white font-mono">18m</div>
              <div className="text-[11px] text-[#8B949E]">Avg First Response</div>
            </div>
          </div>
          <div className="pt-2 border-t border-[#30363D] flex items-center justify-between text-[11px] text-[#8B949E]">
            <span>Support Window: 08:00 - 16:00 (Riyadh)</span>
            <span className="text-[#3FB950]">● 99.4% Uptime</span>
          </div>
        </div>

        {/* Bento 4: Recent Tickets & AI Escalations (Span 2 cols & 2 rows on lg) */}
        <div className="lg:col-span-2 lg:row-span-2 rounded-xl border border-[#30363D] bg-[#161B22] p-4 space-y-3 flex flex-col justify-between hover:border-[#484F58] transition-colors">
          <div>
            <div className="flex items-center justify-between border-b border-[#30363D] pb-2.5">
              <span className="text-[11px] font-semibold text-[#8B949E] uppercase tracking-wider">
                RECENT TICKETS & AI ESCALATIONS
              </span>
              <button
                onClick={() => setActiveTab('tickets')}
                className="text-xs font-semibold text-[#58A6FF] hover:underline cursor-pointer"
              >
                View All →
              </button>
            </div>

            <div className="divide-y divide-[#30363D] text-xs">
              {tickets.slice(0, 4).map(ticket => {
                const isVIP = ticket.customerPriority === 'VIP';
                return (
                  <div
                    key={ticket.id}
                    onClick={() => {
                      setActiveTab('tickets');
                      if (onSelectTicket) onSelectTicket(ticket.id);
                    }}
                    className="py-2.5 flex items-center justify-between gap-3 hover:bg-[#1C2128]/70 px-2 rounded transition-colors cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-bold text-white">{ticket.id}</span>
                        <span className="text-[11px] text-[#8B949E]">•</span>
                        <span className="text-[11px] text-[#8B949E] truncate">{ticket.service}</span>
                      </div>
                      <div className="text-[11px] text-[#8B949E] truncate mt-0.5">
                        {ticket.title} — <span className="text-[#C9D1D9]">{ticket.clientName}</span>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                        isVIP
                          ? 'badge-danger'
                          : ticket.status === 'in_progress'
                          ? 'badge-warning'
                          : ticket.status === 'resolved'
                          ? 'badge-success'
                          : 'badge-primary'
                      }`}
                    >
                      {isVIP ? 'High Priority' : ticket.status.replace('_', ' ')}
                    </span>
                  </div>
                );
              })}

              {/* Showcase 1 AI Resolved item */}
              {aiIncidents.slice(0, 1).map(inc => (
                <div
                  key={inc.id}
                  onClick={() => setActiveTab('ai_resolved')}
                  className="py-2.5 flex items-center justify-between gap-3 hover:bg-[#1C2128]/70 px-2 rounded transition-colors cursor-pointer"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-bold text-[#3FB950]">{inc.id}</span>
                      <span className="text-[11px] text-[#8B949E]">•</span>
                      <span className="text-[11px] text-[#8B949E] truncate">{inc.service}</span>
                    </div>
                    <div className="text-[11px] text-[#8B949E] truncate mt-0.5">
                      {inc.originalIssue} — <span className="text-[#C9D1D9]">{inc.clientName}</span>
                    </div>
                  </div>
                  <span className="badge-success text-[10px] px-2 py-0.5 rounded-full shrink-0">
                    AI Resolved
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[#30363D] flex items-center justify-between text-[11px] text-[#8B949E]">
            <span>Active AnyDesk Sessions: {tickets.filter(t => t.anydeskId).length}</span>
            <span className="text-[#58A6FF] font-mono font-semibold">Live Remote Support</span>
          </div>
        </div>

        {/* Bento 5: Technician Workload (Span 2 cols on lg) */}
        <div className="lg:col-span-2 rounded-xl border border-[#30363D] bg-[#161B22] p-4 flex flex-col justify-between hover:border-[#484F58] transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#8B949E] uppercase tracking-wider">
              TECHNICIAN WORKLOAD
            </span>
            <button
              onClick={() => setActiveTab('technicians')}
              className="text-xs font-semibold text-[#58A6FF] hover:underline cursor-pointer"
            >
              Roster ({technicians.length}) →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-2">
            {technicians.slice(0, 4).map(tech => {
              const workloadPct = Math.round((tech.currentActiveTickets / tech.maxConcurrentTickets) * 100);
              const isBusy = tech.currentAvailability === 'busy' || workloadPct >= 70;
              return (
                <div key={tech.id} className="bg-[#0B0E14] p-2.5 rounded-lg border border-[#30363D] space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white truncate max-w-[130px]">{tech.name}</span>
                    <span className={`text-[10px] font-semibold ${isBusy ? 'text-[#D29922]' : 'text-[#3FB950]'}`}>
                      {isBusy ? `Busy (${tech.currentActiveTickets})` : 'Available'}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#161B22] overflow-hidden border border-[#30363D]/50">
                    <div
                      className={`h-full rounded-full ${isBusy ? 'bg-[#D29922]' : 'bg-[#3FB950]'}`}
                      style={{ width: `${Math.max(15, workloadPct)}%` }}
                    />
                  </div>
                  <div className="text-[9px] text-[#8B949E] flex justify-between">
                    <span>{tech.jobTitle.split(' ')[0]}</span>
                    <span>{tech.completedTicketsCount} Closed</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#30363D] flex items-center justify-between text-[11px] text-[#8B949E]">
            <span>{availableTechs} of {technicians.length} certified techs ready</span>
            <span className="text-[#3FB950]">● Active Dispatch</span>
          </div>
        </div>

        {/* Bento 6: Maintenance Due */}
        <div className="rounded-xl border border-[#30363D] bg-[#161B22] p-4 flex flex-col justify-between hover:border-[#484F58] transition-colors">
          <div>
            <div className="text-[11px] font-semibold text-[#8B949E] uppercase tracking-wider flex items-center justify-between">
              <span>MAINTENANCE DUE</span>
              <Calendar className="h-3.5 w-3.5 text-[#D29922]" />
            </div>
            <div className="text-3xl font-bold text-white mt-2 font-mono">{preventiveTasks.length}</div>
            <div className="text-xs text-[#D29922] mt-1 font-medium">
              Expiry within 30 days
            </div>
          </div>
          <div className="pt-2 border-t border-[#30363D] flex items-center justify-between text-[11px]">
            <span className="text-[#8B949E]">Next Inspection:</span>
            <span className="text-[#C9D1D9] font-mono">Aug 28 (CCTV)</span>
          </div>
        </div>

        {/* Bento 7: Contracts & Expiry */}
        <div className="rounded-xl border border-[#30363D] bg-[#161B22] p-4 flex flex-col justify-between hover:border-[#484F58] transition-colors">
          <div>
            <div className="text-[11px] font-semibold text-[#8B949E] uppercase tracking-wider flex items-center justify-between">
              <span>CONTRACTS</span>
              <FileBadge className="h-3.5 w-3.5 text-[#F85149]" />
            </div>
            <div className="text-3xl font-bold text-white mt-2 font-mono">{expiringClients || 4}</div>
            <div className="text-xs text-[#F85149] mt-1 font-medium">
              Requires Renewal
            </div>
          </div>
          <div className="pt-2 border-t border-[#30363D] flex items-center justify-between text-[11px]">
            <span className="text-[#8B949E]">Tier Warnings:</span>
            <span className="text-[#F85149] font-semibold">1 Critical (7d)</span>
          </div>
        </div>

        {/* Bento 8: Service Distribution (Span 2 cols on lg) */}
        <div className="sm:col-span-2 rounded-xl border border-[#30363D] bg-[#161B22] p-4 flex flex-col justify-between hover:border-[#484F58] transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#8B949E] uppercase tracking-wider">
              SERVICE DISTRIBUTION
            </span>
            <span className="text-[11px] text-[#8B949E]">Total Incident Volume</span>
          </div>

          <div className="flex justify-between items-end h-16 px-4 pt-2">
            {serviceBreakdown.map(s => (
              <div key={s.name} className="flex flex-col items-center gap-1.5">
                <div className={`w-6 ${s.height} ${s.color} rounded-sm transition-all hover:opacity-80`} />
                <span className="text-[10px] font-semibold text-[#8B949E]">{s.name}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-[#30363D] flex items-center justify-between text-[11px] text-[#8B949E]">
            <span>CCTV (45%) • PBX (25%) • NET (18%) • SEC (8%) • IT (4%)</span>
            <span className="text-[#58A6FF]">All Systems Nominal</span>
          </div>
        </div>
      </div>
    </div>
  );
};

