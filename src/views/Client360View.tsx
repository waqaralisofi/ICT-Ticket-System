import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Building2,
  Users,
  Cpu,
  FileText,
  FileBadge,
  Ticket,
  CheckCircle2,
  Calendar,
  CalendarCheck,
  ShieldCheck,
  Plus,
  Flame,
  Search,
  ChevronRight,
  ExternalLink,
  MapPin,
  Phone,
  Mail,
  Clock,
  Sparkles,
  Lock,
  Layers
} from 'lucide-react';
import { Client, ServiceType } from '../types';

interface Client360ViewProps {
  setActiveTab: (tab: string) => void;
  onSelectTicket?: (ticketId: string) => void;
}

export const Client360View: React.FC<Client360ViewProps> = ({ setActiveTab, onSelectTicket }) => {
  const {
    clients,
    selectedClientId,
    setSelectedClientId,
    devices,
    documents,
    tickets,
    aiIncidents,
    appointments,
    preventiveTasks,
    auditLogs,
    createClient
  } = useApp();

  const [activeTab, setActiveProfileTab] = useState<string>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // New Client Form state
  const [newClientForm, setNewClientForm] = useState({
    companyName: '',
    siteLocation: 'Riyadh, Saudi Arabia',
    gpsCoordinates: '24.7136° N, 46.6753° E',
    contactPerson: '',
    mobile: '+966 5',
    email: '',
    customerPriority: 'NORMAL' as 'VIP' | 'NORMAL',
    servicesInstalled: ['CCTV', 'Network'] as ServiceType[],
    contractNumber: `SLC-2026-${Math.floor(100 + Math.random() * 900)}`,
    contractStartDate: '2026-01-01',
    contractEndDate: '2027-01-01',
    maintenanceContractNumber: `SLM-2026-${Math.floor(100 + Math.random() * 900)}`,
    maintenanceStartDate: '2026-01-01',
    maintenanceExpiryDate: '2027-01-01',
    accountExpiryDate: '2027-01-01',
    supportHours: '08:00 AM - 04:00 PM KSA'
  });

  const filteredClients = clients.filter(c =>
    c.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.siteLocation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedClient = clients.find(c => c.id === selectedClientId) || filteredClients[0] || clients[0];

  // Client scoped records
  const clientDevices = devices.filter(d => d.clientId === selectedClient?.id);
  const clientDocs = documents.filter(d => d.clientId === selectedClient?.id && d.category !== 'cctv_drawing' && d.category !== 'network_diagram');
  const clientDrawings = documents.filter(d => d.clientId === selectedClient?.id && (d.category === 'cctv_drawing' || d.category === 'network_diagram'));
  const clientTickets = tickets.filter(t => t.clientId === selectedClient?.id);
  const clientAIIncidents = aiIncidents.filter(i => i.clientId === selectedClient?.id);
  const clientAppointments = appointments.filter(a => a.clientId === selectedClient?.id);
  const clientTasks = preventiveTasks.filter(p => p.clientId === selectedClient?.id);
  const clientLogs = auditLogs.filter(l => l.targetId.includes(selectedClient?.id || '') || l.details.includes(selectedClient?.companyName || ''));

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = createClient({
      ...newClientForm,
      accountStatus: 'active',
      maintenanceStatus: 'active',
      contractStatus: 'active'
    });
    setSelectedClientId(created.id);
    setIsCreateModalOpen(false);
  };

  const tabs = [
    { id: 'overview', label: '1. Overview', icon: Building2 },
    { id: 'services', label: '2. Services', icon: Layers },
    { id: 'devices', label: `3. Equipment (${clientDevices.length})`, icon: Cpu },
    { id: 'documents', label: `4. Documents (${clientDocs.length})`, icon: FileText },
    { id: 'drawings', label: `5. CAD Drawings (${clientDrawings.length})`, icon: FileText },
    { id: 'contracts', label: '6. Contracts & SLA', icon: FileBadge },
    { id: 'tickets', label: `7. Tickets (${clientTickets.length})`, icon: Ticket },
    { id: 'ai_incidents', label: `8. AI Incidents (${clientAIIncidents.length})`, icon: Sparkles },
    { id: 'schedule', label: `9. Schedule (${clientAppointments.length})`, icon: Calendar },
    { id: 'preventive', label: `10. Preventive (${clientTasks.length})`, icon: CalendarCheck },
    { id: 'audit', label: '11. Audit Logs', icon: ShieldCheck }
  ];

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/20 text-purple-400 border border-purple-500/30">
              <Building2 className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Client Directory & 360° Profile</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Centralized enterprise client repository, technical handover assets, drawings, and service history.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center space-x-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-purple-950/40 hover:from-purple-500 hover:to-indigo-500 transition-all cursor-pointer w-fit"
        >
          <Plus className="h-4 w-4" />
          <span>Provision New Client</span>
        </button>
      </div>

      {/* Main Grid: Client List (Left) + 360 Profile (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Col: Client Directory (4 Cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search clients, contacts, locations..."
              className="w-full rounded-2xl border border-slate-700 bg-slate-900 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
            />
          </div>

          <div className="space-y-2 max-h-[700px] overflow-y-auto custom-scrollbar pr-1">
            {filteredClients.map(c => {
              const isSelected = selectedClient?.id === c.id;
              const isVIP = c.customerPriority === 'VIP';

              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedClientId(c.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'border-purple-500 bg-slate-800/95 shadow-lg shadow-purple-950/30'
                      : 'border-slate-800 bg-slate-900/60 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-white truncate max-w-[180px]">{c.companyName}</h4>
                    {isVIP && (
                      <span className="flex items-center text-[9px] font-bold text-amber-300 bg-amber-500/20 px-1.5 py-0.2 rounded border border-amber-500/40">
                        <Flame className="h-2.5 w-2.5 mr-0.5" /> VIP
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] text-slate-400 truncate">{c.siteLocation}</p>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-700/50">
                    <span>{c.contactPerson} ({c.mobile.slice(-4)})</span>
                    <span className="text-emerald-400 font-medium">Valid: {c.maintenanceExpiryDate}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Col: 11-Tab Unified Client Profile (8 Cols) */}
        {selectedClient ? (
          <div className="lg:col-span-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-6 shadow-xl">
            {/* Client Top Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="text-lg font-bold text-white">{selectedClient.companyName}</h2>
                  {selectedClient.customerPriority === 'VIP' && (
                    <span className="flex items-center text-[10px] font-bold text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/40">
                      <Flame className="h-3 w-3 mr-1" /> VIP PRIORITY
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  ID: <span className="font-mono text-purple-400">{selectedClient.id}</span> • Member Since: {selectedClient.createdAt.split('T')[0]}
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    setSelectedClientId(selectedClient.id);
                    setActiveTab('ai_support');
                  }}
                  className="flex items-center space-x-1 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>AI Support</span>
                </button>
              </div>
            </div>

            {/* Profile Tab Navigation */}
            <div className="flex items-center space-x-1.5 overflow-x-auto pb-2 border-b border-slate-800 custom-scrollbar">
              {tabs.map(t => {
                const isTabActive = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveProfileTab(t.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      isTabActive
                        ? 'bg-purple-600 text-white shadow-md'
                        : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Contents */}
            <div className="min-h-[380px]">
              {/* Tab 1: Overview */}
              {activeTab === 'overview' && (
                <div className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-2">
                      <h4 className="font-bold text-white text-xs">Site & Contact Information</h4>
                      <div className="space-y-1 text-slate-300">
                        <div><strong>Location:</strong> {selectedClient.siteLocation}</div>
                        <div><strong>GPS Coordinates:</strong> {selectedClient.gpsCoordinates}</div>
                        <div><strong>Primary Contact:</strong> {selectedClient.contactPerson}</div>
                        <div><strong>Mobile:</strong> {selectedClient.mobile}</div>
                        <div><strong>Email:</strong> {selectedClient.email}</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-2">
                      <h4 className="font-bold text-white text-xs">Contract & SLA Parameters</h4>
                      <div className="space-y-1 text-slate-300">
                        <div><strong>SLA Category:</strong> {selectedClient.customerPriority === 'VIP' ? '24/7 VIP Emergency' : 'Standard 8h SLA'}</div>
                        <div><strong>Support Window:</strong> {selectedClient.supportHours}</div>
                        <div><strong>Contract Expiry:</strong> {selectedClient.contractEndDate}</div>
                        <div><strong>Maintenance Expiry:</strong> {selectedClient.maintenanceExpiryDate}</div>
                        <div><strong>Account Status:</strong> <span className="text-emerald-400 font-semibold uppercase">{selectedClient.accountStatus}</span></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Services */}
              {activeTab === 'services' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {selectedClient.servicesInstalled.map(srv => (
                    <div key={srv} className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-white">{srv}</h4>
                        <span className="text-[10px] text-emerald-400">Smart Level Maintained</span>
                      </div>
                      <span className="h-3 w-3 rounded-full bg-emerald-400" />
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 3: Devices */}
              {activeTab === 'devices' && (
                <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
                  {clientDevices.map(dev => (
                    <div key={dev.id} className="p-3 rounded-2xl bg-slate-800/50 border border-slate-700/60 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-bold text-white">{dev.deviceType}: {dev.brand} {dev.model}</div>
                        <div className="text-[11px] font-mono text-cyan-300">IP: {dev.ipAddress} • MAC: {dev.macAddress} • S/N: {dev.serialNumber}</div>
                        <div className="text-[10px] text-slate-400">{dev.installationLocation}</div>
                      </div>
                      <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded uppercase">
                        {dev.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 4: Documents */}
              {activeTab === 'documents' && (
                <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
                  {clientDocs.map(doc => (
                    <div key={doc.id} className="p-3 rounded-2xl bg-slate-800/50 border border-slate-700/60 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-bold text-white">{doc.title}</div>
                        <div className="text-[10px] text-slate-400">{doc.category} • {doc.revision} • {doc.fileSize}</div>
                      </div>
                      <span className="text-[10px] font-mono text-purple-400 bg-purple-950/60 px-2 py-1 rounded border border-purple-800/40">
                        {doc.fileType}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 5: CAD Drawings */}
              {activeTab === 'drawings' && (
                <div className="space-y-3">
                  {clientDrawings.length === 0 ? (
                    <div className="p-8 text-center text-slate-400 text-xs">No CAD drawings cataloged.</div>
                  ) : (
                    clientDrawings.map(dwg => (
                      <div key={dwg.id} className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white">{dwg.title}</span>
                          <span className="text-[10px] text-cyan-400 font-mono">{dwg.revision}</span>
                        </div>
                        <p className="text-[11px] text-slate-400">{dwg.description}</p>
                        <div className="h-28 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 font-mono text-[11px]">
                          [CAD / BluePrint Schematic Engine: {dwg.fileName}]
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Tab 6: Contracts */}
              {activeTab === 'contracts' && (
                <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 text-xs space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-slate-400 block">Master Contract #</span>
                      <strong className="text-white font-mono">{selectedClient.contractNumber}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Maintenance Contract #</span>
                      <strong className="text-white font-mono">{selectedClient.maintenanceContractNumber}</strong>
                    </div>
                  </div>
                  <div className="border-t border-slate-700/60 pt-2 text-slate-300">
                    <div>Maintenance Term: {selectedClient.maintenanceStartDate} to {selectedClient.maintenanceExpiryDate}</div>
                    <div>Account Portal Term: Valid until {selectedClient.accountExpiryDate}</div>
                  </div>
                </div>
              )}

              {/* Tab 7: Tickets */}
              {activeTab === 'tickets' && (
                <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
                  {clientTickets.map(t => (
                    <div
                      key={t.id}
                      onClick={() => {
                        setActiveTab('tickets');
                        if (onSelectTicket) onSelectTicket(t.id);
                      }}
                      className="p-3 rounded-2xl bg-slate-800/50 border border-slate-700/60 flex items-center justify-between text-xs cursor-pointer hover:bg-slate-800"
                    >
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-mono font-bold text-cyan-400">{t.id}</span>
                          <span className="font-semibold text-white">{t.title}</span>
                        </div>
                        <div className="text-[10px] text-slate-400">{t.service} • Tech: {t.assignedTechnicianName || 'Unassigned'}</div>
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded capitalize bg-slate-700 text-slate-300">
                        {t.status.replace('_', ' ')}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 8: AI Incidents */}
              {activeTab === 'ai_incidents' && (
                <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
                  {clientAIIncidents.map(inc => (
                    <div key={inc.id} className="p-3 rounded-2xl bg-slate-800/50 border border-slate-700/60 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-emerald-400">{inc.id}</span>
                        <span className="text-[10px] text-emerald-300">Solved in {inc.resolutionTimeMinutes}m</span>
                      </div>
                      <div className="text-white font-semibold">{inc.originalIssue}</div>
                      <div className="text-[10px] text-slate-400">{inc.finalSolution}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 9: Schedule */}
              {activeTab === 'schedule' && (
                <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
                  {clientAppointments.map(a => (
                    <div key={a.id} className="p-3 rounded-2xl bg-slate-800/50 border border-slate-700/60 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-bold text-white">{a.purpose}</div>
                        <div className="text-[10px] text-slate-400">{a.date} at {a.startTime} • Tech: {a.technicianName}</div>
                      </div>
                      <span className="text-[10px] font-semibold text-cyan-400 uppercase bg-slate-700 px-2 py-0.5 rounded">{a.supportMethod}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 10: Preventive */}
              {activeTab === 'preventive' && (
                <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
                  {clientTasks.map(tsk => (
                    <div key={tsk.id} className="p-3 rounded-2xl bg-slate-800/50 border border-slate-700/60 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-bold text-white">{tsk.title}</div>
                        <div className="text-[10px] text-slate-400">Frequency: {tsk.frequency} • Next Due: {tsk.nextDueDate}</div>
                      </div>
                      <span className="text-[10px] font-semibold text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded">{tsk.status}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 11: Audit Logs */}
              {activeTab === 'audit' && (
                <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
                  {clientLogs.map(log => (
                    <div key={log.id} className="p-3 rounded-2xl bg-slate-800/50 border border-slate-700/60 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-purple-400">{log.action}</span>
                        <span className="text-[10px] text-slate-400">{new Date(log.timestamp).toLocaleString()}</span>
                      </div>
                      <div className="text-slate-300 text-[11px] mt-0.5">{log.details} by {log.userName}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>

      {/* Provision New Client Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Provision New Enterprise Client</h3>
              <button onClick={() => setIsCreateModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Company / Organization Name</label>
                <input
                  type="text"
                  required
                  value={newClientForm.companyName}
                  onChange={e => setNewClientForm({ ...newClientForm, companyName: e.target.value })}
                  placeholder="e.g. Al-Noor Logistics Center"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Primary Contact Person</label>
                  <input
                    type="text"
                    required
                    value={newClientForm.contactPerson}
                    onChange={e => setNewClientForm({ ...newClientForm, contactPerson: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Mobile (+966 KSA)</label>
                  <input
                    type="text"
                    required
                    value={newClientForm.mobile}
                    onChange={e => setNewClientForm({ ...newClientForm, mobile: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">SLA Tier</label>
                  <select
                    value={newClientForm.customerPriority}
                    onChange={e => setNewClientForm({ ...newClientForm, customerPriority: e.target.value as any })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-purple-500"
                  >
                    <option value="NORMAL">Standard SLA (8h Response / Business Hours)</option>
                    <option value="VIP">VIP Priority (2h Response / 24/7 Coverage)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Site Location</label>
                  <input
                    type="text"
                    value={newClientForm.siteLocation}
                    onChange={e => setNewClientForm({ ...newClientForm, siteLocation: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Maintenance Expiry Date</label>
                  <input
                    type="date"
                    value={newClientForm.maintenanceExpiryDate}
                    onChange={e => setNewClientForm({ ...newClientForm, maintenanceExpiryDate: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Account Expiry Date</label>
                  <input
                    type="date"
                    value={newClientForm.accountExpiryDate}
                    onChange={e => setNewClientForm({ ...newClientForm, accountExpiryDate: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-purple-600 px-5 py-2 text-xs font-semibold text-white hover:bg-purple-500 shadow-md cursor-pointer"
                >
                  Save & Provision
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
