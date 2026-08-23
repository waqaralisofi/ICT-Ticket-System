import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Building2,
  Sparkles,
  Ticket,
  Calendar,
  FileText,
  PhoneCall,
  Flame,
  CheckCircle2,
  Clock,
  Laptop,
  ChevronRight,
  ShieldCheck,
  Cpu,
  AlertCircle
} from 'lucide-react';

interface ClientDashboardProps {
  setActiveTab: (tab: string) => void;
  onSelectTicket?: (ticketId: string) => void;
}

export const ClientDashboard: React.FC<ClientDashboardProps> = ({ setActiveTab, onSelectTicket }) => {
  const {
    currentUser,
    clients,
    selectedClientId,
    setSelectedClientId,
    devices,
    documents,
    tickets,
    appointments,
    aiIncidents
  } = useApp();

  const client = clients.find(c => c.id === selectedClientId) || clients[0];
  const clientDevices = devices.filter(d => d.clientId === client.id);
  const clientDocs = documents.filter(d => d.clientId === client.id);
  const clientTickets = tickets.filter(t => t.clientId === client.id);
  const clientApts = appointments.filter(a => a.clientId === client.id);
  const clientAIResolved = aiIncidents.filter(i => i.clientId === client.id);

  const isVIP = client.customerPriority === 'VIP';

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Welcome & Account Status Banner */}
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/40 p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-2.5">
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                Smart Level Client Support Portal
              </span>
              {isVIP && (
                <span className="flex items-center text-[10px] font-bold text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/40">
                  <Flame className="h-3 w-3 mr-1" /> VIP 24/7 SLA PRIORITY
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight mt-1">{client.companyName}</h1>
            <p className="text-xs text-slate-400 mt-1">
              Site Location: {client.siteLocation} • Primary Contact: {client.contactPerson} ({client.mobile})
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="rounded-xl bg-slate-800/80 border border-slate-700 px-3 py-2 text-xs">
              <span className="text-[10px] text-slate-400 block">Maintenance Contract</span>
              <span className="font-semibold text-emerald-400 flex items-center">
                <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Active ({client.maintenanceExpiryDate})
              </span>
            </div>
            <div className="rounded-xl bg-slate-800/80 border border-slate-700 px-3 py-2 text-xs">
              <span className="text-[10px] text-slate-400 block">Support Window</span>
              <span className="font-semibold text-slate-200">
                {isVIP ? '24/7 Continuous Coverage' : '08:00 AM - 04:00 PM KSA'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Action Buttons (Big UX Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Ask AI Support */}
        <div
          onClick={() => setActiveTab('ai_support')}
          className="rounded-2xl border border-cyan-500/40 bg-gradient-to-br from-cyan-950/40 to-slate-900 p-5 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-950/40 transition-all cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 group-hover:scale-110 transition-transform">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="text-[10px] font-semibold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
              Instant (0s)
            </span>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Ask AI Support</h3>
            <p className="text-xs text-slate-400 mt-1">
              Immediate diagnostic answers using your CCTV, PBX, and IP handover documents.
            </p>
          </div>
          <div className="text-xs font-semibold text-cyan-400 flex items-center group-hover:translate-x-1 transition-transform">
            <span>Troubleshoot Now</span>
            <ChevronRight className="h-4 w-4 ml-1" />
          </div>
        </div>

        {/* My Support Tickets */}
        <div
          onClick={() => setActiveTab('tickets')}
          className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 hover:border-slate-700 hover:shadow-lg transition-all cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 group-hover:scale-110 transition-transform">
              <Ticket className="h-5 w-5" />
            </div>
            <span className="text-[10px] font-semibold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
              {clientTickets.length} Tickets
            </span>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">My Support Tickets</h3>
            <p className="text-xs text-slate-400 mt-1">
              Track open dispatches, technician updates, AnyDesk sessions, and resolution notes.
            </p>
          </div>
          <div className="text-xs font-semibold text-blue-400 flex items-center group-hover:translate-x-1 transition-transform">
            <span>View Tickets</span>
            <ChevronRight className="h-4 w-4 ml-1" />
          </div>
        </div>

        {/* Schedule Support Session */}
        <div
          onClick={() => setActiveTab('schedule')}
          className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 hover:border-slate-700 hover:shadow-lg transition-all cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 group-hover:scale-110 transition-transform">
              <Calendar className="h-5 w-5" />
            </div>
            <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
              KSA Time
            </span>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Book Appointment</h3>
            <p className="text-xs text-slate-400 mt-1">
              Book remote AnyDesk or on-site engineering slots during KSA business hours.
            </p>
          </div>
          <div className="text-xs font-semibold text-emerald-400 flex items-center group-hover:translate-x-1 transition-transform">
            <span>Open Calendar</span>
            <ChevronRight className="h-4 w-4 ml-1" />
          </div>
        </div>

        {/* Technical Drawings & Passwords */}
        <div
          onClick={() => setActiveTab('documents')}
          className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 hover:border-slate-700 hover:shadow-lg transition-all cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 group-hover:scale-110 transition-transform">
              <FileText className="h-5 w-5" />
            </div>
            <span className="text-[10px] font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
              {clientDocs.length} Documents
            </span>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Handover & Drawings</h3>
            <p className="text-xs text-slate-400 mt-1">
              Access your official CCTV handovers, PBX directory, and CAD drawings.
            </p>
          </div>
          <div className="text-xs font-semibold text-amber-400 flex items-center group-hover:translate-x-1 transition-transform">
            <span>Browse Files</span>
            <ChevronRight className="h-4 w-4 ml-1" />
          </div>
        </div>
      </div>

      {/* Main Split: Active Tickets & Equipment Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Support Tickets */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Ticket className="h-5 w-5 text-blue-400" />
              <h3 className="text-sm font-bold text-white">Active Service Requests & Tickets</h3>
            </div>
            <button
              onClick={() => setActiveTab('tickets')}
              className="text-xs font-semibold text-cyan-400 hover:underline cursor-pointer"
            >
              All Tickets ({clientTickets.length})
            </button>
          </div>

          <div className="space-y-2.5">
            {clientTickets.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                No tickets currently open. Need assistance? Click "Ask AI Support" above.
              </div>
            ) : (
              clientTickets.map(ticket => (
                <div
                  key={ticket.id}
                  onClick={() => {
                    setActiveTab('tickets');
                    if (onSelectTicket) onSelectTicket(ticket.id);
                  }}
                  className="p-3.5 rounded-xl border border-slate-800 bg-slate-800/40 hover:bg-slate-800 hover:border-slate-700 transition-colors cursor-pointer space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-bold text-cyan-400">{ticket.id}</span>
                      <span className="text-xs font-bold text-white">{ticket.title}</span>
                    </div>
                    <span className="text-[10px] font-semibold text-blue-300 bg-blue-500/20 px-2 py-0.5 rounded capitalize">
                      {ticket.status.replace('_', ' ')}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 line-clamp-1">{ticket.problemDescription}</p>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-700/50">
                    <span>Service: <strong className="text-slate-300">{ticket.service}</strong></span>
                    <span>Assigned Specialist: <strong className="text-slate-300">{ticket.assignedTechnicianName || 'In Queue'}</strong></span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Client Equipment & Services List */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Cpu className="h-5 w-5 text-cyan-400" />
              <h3 className="text-sm font-bold text-white">Covered Equipment ({clientDevices.length})</h3>
            </div>
            <button
              onClick={() => setActiveTab('devices')}
              className="text-xs font-semibold text-cyan-400 hover:underline cursor-pointer"
            >
              View Inventory
            </button>
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto custom-scrollbar">
            {clientDevices.map(device => (
              <div key={device.id} className="p-2.5 rounded-xl border border-slate-800 bg-slate-800/40 text-xs space-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white">{device.deviceType}</span>
                  <span className="text-[10px] text-emerald-400 font-medium">Covered</span>
                </div>
                <div className="text-slate-300">{device.brand} {device.model}</div>
                <div className="text-[10px] font-mono text-cyan-400">IP: {device.ipAddress} • {device.installationLocation}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
