import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  Search,
  X,
  Ticket as TicketIcon,
  Building2,
  Cpu,
  FileText,
  CheckCircle2,
  FileBadge,
  PhoneCall,
  Laptop,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

interface GlobalSearchModalProps {
  setActiveTab: (tab: string) => void;
  onSelectTicket?: (ticketId: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ setActiveTab, onSelectTicket }) => {
  const {
    isGlobalSearchOpen,
    setIsGlobalSearchOpen,
    globalSearchQuery,
    setGlobalSearchQuery,
    clients,
    devices,
    documents,
    tickets,
    aiIncidents,
    setSelectedClientId
  } = useApp();

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsGlobalSearchOpen(!isGlobalSearchOpen);
      } else if (e.key === 'Escape' && isGlobalSearchOpen) {
        setIsGlobalSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGlobalSearchOpen, setIsGlobalSearchOpen]);

  useEffect(() => {
    if (isGlobalSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isGlobalSearchOpen]);

  if (!isGlobalSearchOpen) return null;

  const query = globalSearchQuery.trim().toLowerCase();

  // Search logic across all entities
  const matchedClients = query
    ? clients.filter(c =>
        c.companyName.toLowerCase().includes(query) ||
        c.contactPerson.toLowerCase().includes(query) ||
        c.mobile.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query) ||
        c.siteLocation.toLowerCase().includes(query) ||
        c.contractNumber?.toLowerCase().includes(query) ||
        c.maintenanceContractNumber?.toLowerCase().includes(query)
      )
    : [];

  const matchedTickets = query
    ? tickets.filter(t =>
        t.id.toLowerCase().includes(query) ||
        t.title.toLowerCase().includes(query) ||
        t.clientName.toLowerCase().includes(query) ||
        t.problemDescription.toLowerCase().includes(query) ||
        t.anydeskId?.toLowerCase().includes(query) ||
        t.service.toLowerCase().includes(query)
      )
    : [];

  const matchedAIIncidents = query
    ? aiIncidents.filter(i =>
        i.id.toLowerCase().includes(query) ||
        i.originalIssue.toLowerCase().includes(query) ||
        i.clientName.toLowerCase().includes(query) ||
        i.finalSolution.toLowerCase().includes(query) ||
        i.service.toLowerCase().includes(query)
      )
    : [];

  const matchedDevices = query
    ? devices.filter(d =>
        d.deviceType.toLowerCase().includes(query) ||
        d.brand.toLowerCase().includes(query) ||
        d.model.toLowerCase().includes(query) ||
        d.serialNumber.toLowerCase().includes(query) ||
        d.ipAddress.toLowerCase().includes(query) ||
        d.macAddress.toLowerCase().includes(query) ||
        d.installationLocation.toLowerCase().includes(query)
      )
    : [];

  const matchedDocuments = query
    ? documents.filter(d =>
        d.title.toLowerCase().includes(query) ||
        d.category.toLowerCase().includes(query) ||
        d.fileName.toLowerCase().includes(query) ||
        d.description.toLowerCase().includes(query) ||
        d.revision.toLowerCase().includes(query)
      )
    : [];

  const totalResults =
    matchedClients.length +
    matchedTickets.length +
    matchedAIIncidents.length +
    matchedDevices.length +
    matchedDocuments.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/80 backdrop-blur-sm p-4 pt-16 sm:pt-24 animate-in fade-in duration-150">
      <div className="relative w-full max-w-3xl rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 bg-slate-900/90">
          <Search className="h-5 w-5 text-cyan-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={globalSearchQuery}
            onChange={e => setGlobalSearchQuery(e.target.value)}
            placeholder="Search tickets (SL-...), AI incidents, clients, AnyDesk ID, IP, MAC, serial, PBX extension..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
          />
          {globalSearchQuery && (
            <button
              onClick={() => setGlobalSearchQuery('')}
              className="text-slate-400 hover:text-slate-200 p-1 mr-2"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={() => setIsGlobalSearchOpen(false)}
            className="rounded bg-slate-800 px-2 py-1 text-xs text-slate-400 hover:text-white border border-slate-700"
          >
            ESC
          </button>
        </div>

        {/* Results Container */}
        <div className="overflow-y-auto p-4 space-y-4 custom-scrollbar flex-1">
          {query === '' ? (
            <div className="py-12 text-center">
              <Search className="h-10 w-10 text-slate-600 mx-auto mb-3" />
              <p className="text-sm font-medium text-slate-300">Smart Level Global Enterprise Search</p>
              <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                Quickly locate any ticket (e.g. SL-2026-000125), client name, device IP (e.g. 192.168.10.200), MAC, AnyDesk ID (e.g. 994 210 883), or contract number.
              </p>
            </div>
          ) : totalResults === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm text-slate-400">No records found matching "{globalSearchQuery}"</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Tickets */}
              {matchedTickets.length > 0 && (
                <div>
                  <div className="flex items-center space-x-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2">
                    <TicketIcon className="h-3.5 w-3.5" />
                    <span>Support Tickets ({matchedTickets.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchedTickets.map(t => (
                      <div
                        key={t.id}
                        onClick={() => {
                          setActiveTab('tickets');
                          setIsGlobalSearchOpen(false);
                          if (onSelectTicket) onSelectTicket(t.id);
                        }}
                        className="flex items-center justify-between p-2.5 rounded-xl border border-slate-800 bg-slate-800/50 hover:bg-slate-800 hover:border-cyan-500/40 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <span className="font-mono text-xs font-bold text-cyan-300">{t.id}</span>
                          <div>
                            <div className="text-xs font-medium text-white">{t.title}</div>
                            <div className="text-[11px] text-slate-400">{t.clientName} • {t.service}</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] font-semibold text-slate-300 bg-slate-700 px-2 py-0.5 rounded capitalize">
                            {t.status.replace('_', ' ')}
                          </span>
                          <ArrowRight className="h-4 w-4 text-slate-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* AI Incidents */}
              {matchedAIIncidents.length > 0 && (
                <div>
                  <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>AI Resolved Incidents ({matchedAIIncidents.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchedAIIncidents.map(i => (
                      <div
                        key={i.id}
                        onClick={() => {
                          setActiveTab('ai_resolved');
                          setIsGlobalSearchOpen(false);
                        }}
                        className="flex items-center justify-between p-2.5 rounded-xl border border-slate-800 bg-slate-800/50 hover:bg-slate-800 hover:border-emerald-500/40 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <span className="font-mono text-xs font-bold text-emerald-300">{i.id}</span>
                          <div>
                            <div className="text-xs font-medium text-white">{i.originalIssue}</div>
                            <div className="text-[11px] text-slate-400">{i.clientName} • Solved in {i.resolutionTimeMinutes}m</div>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-slate-400" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Clients */}
              {matchedClients.length > 0 && (
                <div>
                  <div className="flex items-center space-x-2 text-xs font-semibold text-purple-400 uppercase tracking-wider mb-2">
                    <Building2 className="h-3.5 w-3.5" />
                    <span>Clients & Sites ({matchedClients.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchedClients.map(c => (
                      <div
                        key={c.id}
                        onClick={() => {
                          setSelectedClientId(c.id);
                          setActiveTab('clients');
                          setIsGlobalSearchOpen(false);
                        }}
                        className="flex items-center justify-between p-2.5 rounded-xl border border-slate-800 bg-slate-800/50 hover:bg-slate-800 hover:border-purple-500/40 cursor-pointer transition-colors"
                      >
                        <div>
                          <div className="text-xs font-semibold text-white">{c.companyName}</div>
                          <div className="text-[11px] text-slate-400">{c.contactPerson} • {c.mobile} • {c.siteLocation}</div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {c.customerPriority === 'VIP' && (
                            <span className="text-[10px] font-bold text-amber-300 bg-amber-500/20 px-1.5 py-0.5 rounded border border-amber-500/40">
                              VIP
                            </span>
                          )}
                          <ArrowRight className="h-4 w-4 text-slate-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Devices */}
              {matchedDevices.length > 0 && (
                <div>
                  <div className="flex items-center space-x-2 text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">
                    <Cpu className="h-3.5 w-3.5" />
                    <span>Equipment & Devices ({matchedDevices.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchedDevices.map(d => (
                      <div
                        key={d.id}
                        onClick={() => {
                          setActiveTab('devices');
                          setIsGlobalSearchOpen(false);
                        }}
                        className="flex items-center justify-between p-2.5 rounded-xl border border-slate-800 bg-slate-800/50 hover:bg-slate-800 hover:border-blue-500/40 cursor-pointer transition-colors"
                      >
                        <div>
                          <div className="text-xs font-semibold text-white">{d.brand} {d.model} ({d.deviceType})</div>
                          <div className="text-[11px] font-mono text-cyan-400">
                            IP: {d.ipAddress} • S/N: {d.serialNumber} • {d.installationLocation}
                          </div>
                        </div>
                        <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded uppercase">
                          {d.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Documents */}
              {matchedDocuments.length > 0 && (
                <div>
                  <div className="flex items-center space-x-2 text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">
                    <FileText className="h-3.5 w-3.5" />
                    <span>Documents & Technical Drawings ({matchedDocuments.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchedDocuments.map(doc => (
                      <div
                        key={doc.id}
                        onClick={() => {
                          setActiveTab('documents');
                          setIsGlobalSearchOpen(false);
                        }}
                        className="flex items-center justify-between p-2.5 rounded-xl border border-slate-800 bg-slate-800/50 hover:bg-slate-800 hover:border-amber-500/40 cursor-pointer transition-colors"
                      >
                        <div>
                          <div className="text-xs font-semibold text-white">{doc.title}</div>
                          <div className="text-[11px] text-slate-400">{doc.category} • {doc.revision} • {doc.fileSize}</div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-slate-400" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
