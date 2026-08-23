import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Wrench,
  Clock,
  CheckCircle2,
  AlertCircle,
  Laptop,
  Copy,
  Check,
  FileText,
  PhoneCall,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Flame,
  Building2,
  Calendar,
  Lock,
  Eye,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { Ticket, TicketStatus } from '../types';

interface TechnicianPortalProps {
  setActiveTab: (tab: string) => void;
  onSelectTicket?: (ticketId: string) => void;
}

export const TechnicianPortal: React.FC<TechnicianPortalProps> = ({ setActiveTab, onSelectTicket }) => {
  const {
    currentUser,
    technicians,
    tickets,
    documents,
    devices,
    updateTicketStatus,
    addTicketNote,
    updateTechnician
  } = useApp();

  // Active technician context
  const currentTech = technicians.find(t => t.id === currentUser.id) || technicians[0];
  const myAssignedTickets = tickets.filter(t => t.assignedTechnicianId === currentTech.id || t.assignedTechnicianId === 'tech_ahmed');

  const [selectedTicketId, setSelectedTicketId] = useState<string>(myAssignedTickets[0]?.id || tickets[0]?.id || '');
  const activeJob = tickets.find(t => t.id === selectedTicketId) || myAssignedTickets[0] || tickets[0];

  // Work session timer
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds(sec => sec + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTimer = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  // Resolution modal
  const [isResolveModalOpen, setIsResolveModalOpen] = useState(false);
  const [resolutionNote, setResolutionNote] = useState('');
  const [internalFinding, setInternalFinding] = useState('');

  const [copiedAnyDesk, setCopiedAnyDesk] = useState(false);

  const clientDocuments = documents.filter(d => d.clientId === activeJob?.clientId);
  const clientDevices = devices.filter(d => d.clientId === activeJob?.clientId);

  const handleCopyAnyDesk = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedAnyDesk(true);
    setTimeout(() => setCopiedAnyDesk(false), 2000);
  };

  const handleCompleteJob = () => {
    if (!activeJob) return;
    const finalNote = `${resolutionNote}\n\n[Session Duration: ${Math.round(timerSeconds / 60)} minutes via Smart Level Timer]`;
    updateTicketStatus(activeJob.id, 'resolved', finalNote);

    if (internalFinding) {
      addTicketNote(activeJob.id, `[Technical Internal]: ${internalFinding}`, 'internal');
    }

    setIsResolveModalOpen(false);
    setIsTimerRunning(false);
    setTimerSeconds(0);
    setResolutionNote('');
    setInternalFinding('');
  };

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Technician Profile & Availability Header */}
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/30 p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <img
            src={currentTech.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'}
            alt={currentTech.name}
            className="h-14 w-14 rounded-2xl border-2 border-emerald-500/40 object-cover"
          />
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold text-white tracking-tight">{currentTech.name}</h1>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                {currentTech.rating} ★ Rating
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {currentTech.jobTitle} • {currentTech.department} • Active Load: {currentTech.currentActiveTickets} / {currentTech.maxConcurrentTickets} Tickets
            </p>
          </div>
        </div>

        {/* Status Toggle */}
        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400 font-medium">Duty Status:</span>
          {(['available', 'busy', 'on_leave'] as const).map(st => (
            <button
              key={st}
              onClick={() => updateTechnician(currentTech.id, { currentAvailability: st })}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold capitalize transition-all cursor-pointer ${
                currentTech.currentAvailability === st
                  ? st === 'available'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/40'
                    : st === 'busy'
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-slate-700 text-slate-200'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700'
              }`}
            >
              {st.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: My Queue (Left) + Active Job Workspace (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Col: Assigned Jobs (4 Cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              My Assigned Queue ({myAssignedTickets.length})
            </h3>
            <span className="text-[10px] text-emerald-400 font-semibold">Priority First</span>
          </div>

          <div className="space-y-2">
            {myAssignedTickets.map(ticket => {
              const isSelected = activeJob?.id === ticket.id;
              const isVIP = ticket.customerPriority === 'VIP';

              return (
                <div
                  key={ticket.id}
                  onClick={() => setSelectedTicketId(ticket.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? 'border-emerald-500 bg-slate-800/95 shadow-lg shadow-emerald-950/20'
                      : 'border-slate-800 bg-slate-900/60 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-cyan-400">{ticket.id}</span>
                    {isVIP && (
                      <span className="flex items-center text-[9px] font-bold text-amber-300 bg-amber-500/20 px-1.5 py-0.2 rounded border border-amber-500/40">
                        <Flame className="h-2.5 w-2.5 mr-0.5" /> VIP
                      </span>
                    )}
                  </div>

                  <h4 className="text-xs font-bold text-white line-clamp-1">{ticket.title}</h4>
                  <p className="text-[11px] text-slate-400 line-clamp-1">{ticket.clientName} • {ticket.service}</p>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-700/50">
                    <span className="capitalize text-slate-300 font-medium">{ticket.supportMethod}</span>
                    <span className="text-emerald-400 font-mono">SLA: {ticket.slaResolutionTargetHours}h</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Col: Active Job Workspace (8 Cols) */}
        {activeJob ? (
          <div className="lg:col-span-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-6 shadow-xl">
            {/* Header & Session Timer */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-base font-bold text-cyan-400">{activeJob.id}</span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300 capitalize">
                    {activeJob.service} Support
                  </span>
                  {activeJob.customerPriority === 'VIP' && (
                    <span className="text-[10px] font-bold text-amber-400 bg-amber-500/20 px-1.5 py-0.5 rounded">VIP</span>
                  )}
                </div>
                <h2 className="text-base font-bold text-white mt-1">{activeJob.title}</h2>
              </div>

              {/* Work Session Live Stopwatch */}
              <div className="flex items-center space-x-3 bg-slate-800/80 p-2.5 rounded-2xl border border-slate-700">
                <div className="text-center">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Active Session</div>
                  <div className="font-mono text-base font-bold text-emerald-400">{formatTimer(timerSeconds)}</div>
                </div>
                <button
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl font-semibold transition-all cursor-pointer ${
                    isTimerRunning ? 'bg-amber-600 text-white' : 'bg-emerald-600 text-white'
                  }`}
                  title={isTimerRunning ? 'Pause Session Timer' : 'Start Session Timer'}
                >
                  {isTimerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => {
                    setIsTimerRunning(false);
                    setTimerSeconds(0);
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-700 text-slate-300 hover:text-white"
                  title="Reset Timer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Action Tools Bar (AnyDesk, Complete, Call) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* AnyDesk Connect Card */}
              <div className="p-3 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-cyan-400 block font-semibold">AnyDesk ID</span>
                  <span className="font-mono font-bold text-white text-sm">{activeJob.anydeskId || 'N/A'}</span>
                </div>
                {activeJob.anydeskId && (
                  <button
                    onClick={() => handleCopyAnyDesk(activeJob.anydeskId!)}
                    className="flex items-center space-x-1 rounded-lg bg-cyan-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-cyan-500 transition-colors cursor-pointer"
                  >
                    {copiedAnyDesk ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    <span>Copy ID</span>
                  </button>
                )}
              </div>

              {/* Contact Client */}
              <div className="p-3 rounded-2xl bg-slate-800/60 border border-slate-700 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold">Client Contact</span>
                  <span className="text-xs font-semibold text-white truncate block">{activeJob.contactPerson}</span>
                  <span className="text-[10px] text-slate-400">{activeJob.contactNumber}</span>
                </div>
              </div>

              {/* Complete Job Button */}
              <button
                onClick={() => setIsResolveModalOpen(true)}
                className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 p-3 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-emerald-950/40 hover:from-emerald-500 hover:to-teal-500 transition-all cursor-pointer"
              >
                <CheckCircle2 className="h-5 w-5" />
                <span>Complete & Resolve Job</span>
              </button>
            </div>

            {/* AI Diagnostics & Grounding Context */}
            {activeJob.aiDiagnosis && (
              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/80 space-y-2">
                <div className="flex items-center space-x-2 text-xs font-bold text-cyan-400">
                  <Sparkles className="h-4 w-4" />
                  <span>AI Pre-Diagnosis & Customer Context</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">{activeJob.aiDiagnosis}</p>
              </div>
            )}

            {/* Client Handover Documents & Technical Drawings (Isolated for Assigned Client) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-white flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-amber-400" />
                  <span>Client Technical Blueprints & Handover Documents ({clientDocuments.length})</span>
                </h4>
                <span className="text-[10px] text-slate-400">Restricted to {activeJob.clientName}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {clientDocuments.map(doc => (
                  <div key={doc.id} className="p-3 rounded-xl border border-slate-800 bg-slate-800/50 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-semibold text-slate-200 truncate">{doc.title}</div>
                      <div className="text-[10px] text-slate-400">{doc.category} • {doc.revision}</div>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400 bg-slate-700/60 px-2 py-1 rounded">
                      {doc.fileType}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Client Covered Equipment List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-white flex items-center space-x-2">
                  <Wrench className="h-4 w-4 text-cyan-400" />
                  <span>Site Equipment & IP Scheme ({clientDevices.length})</span>
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto custom-scrollbar">
                {clientDevices.map(dev => (
                  <div key={dev.id} className="p-2.5 rounded-xl border border-slate-800 bg-slate-800/40 text-xs">
                    <div className="font-semibold text-white">{dev.deviceType}: {dev.brand} {dev.model}</div>
                    <div className="font-mono text-[11px] text-cyan-300">IP: {dev.ipAddress} • {dev.installationLocation}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-8 p-12 text-center text-xs text-slate-400 rounded-3xl border border-slate-800 bg-slate-900/40">
            Select a job from your queue to begin support session.
          </div>
        )}
      </div>

      {/* Complete & Resolve Job Modal */}
      {isResolveModalOpen && activeJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Complete Support Job ({activeJob.id})</h3>
              </div>
              <button onClick={() => setIsResolveModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1 flex items-center">
                  <Eye className="h-3.5 w-3.5 text-cyan-400 mr-1" />
                  Client-Visible Resolution Summary
                </label>
                <textarea
                  rows={3}
                  value={resolutionNote}
                  onChange={e => setResolutionNote(e.target.value)}
                  placeholder="Explain clearly to the client what was fixed (e.g. Cleared IP conflict on camera 14, rebooted PoE switch port 8)..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white text-xs focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-amber-300 font-semibold mb-1 flex items-center">
                  <Lock className="h-3.5 w-3.5 text-amber-400 mr-1" />
                  Internal Technical Notes (Smart Level Internal Only)
                </label>
                <textarea
                  rows={2}
                  value={internalFinding}
                  onChange={e => setInternalFinding(e.target.value)}
                  placeholder="Internal root cause, firmware recommendations, or parts required..."
                  className="w-full rounded-xl border border-amber-500/30 bg-amber-950/20 p-3 text-amber-100 text-xs focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-800/80 text-slate-300 text-[11px] flex items-center justify-between">
                <span>Logged Work Time:</span>
                <span className="font-mono font-bold text-emerald-400">{formatTimer(timerSeconds)} ({Math.round(timerSeconds / 60)} min)</span>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setIsResolveModalOpen(false)}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleCompleteJob}
                disabled={!resolutionNote.trim()}
                className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50 transition-all cursor-pointer shadow-md"
              >
                Submit Resolution & Close Session
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
