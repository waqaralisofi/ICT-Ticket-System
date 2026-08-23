import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Ticket as TicketIcon,
  Search,
  Filter,
  Flame,
  Clock,
  CheckCircle2,
  AlertTriangle,
  UserCheck,
  Wrench,
  Laptop,
  Copy,
  Check,
  ChevronRight,
  ExternalLink,
  MessageSquare,
  Lock,
  Eye,
  Calendar,
  Sparkles,
  ArrowRight,
  X,
  FileText
} from 'lucide-react';
import { Ticket, TicketStatus, ServiceType, UserRole } from '../types';

interface TicketsViewProps {
  selectedTicketId?: string | null;
  onSelectTicket?: (ticketId: string) => void;
  setActiveTab: (tab: string) => void;
}

export const TicketsView: React.FC<TicketsViewProps> = ({ selectedTicketId, onSelectTicket, setActiveTab }) => {
  const {
    tickets,
    technicians,
    activeRole,
    currentUser,
    approveAssignment,
    reassignTechnician,
    updateTicketStatus,
    addTicketNote,
    documents
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  const [activeTicketId, setActiveTicketId] = useState<string | null>(selectedTicketId || tickets[0]?.id || null);
  const [isReassignModalOpen, setIsReassignModalOpen] = useState(false);
  const [reassignTechId, setReassignTechId] = useState(technicians[0]?.id || '');
  const [reassignReason, setReassignReason] = useState('');

  // Note composer
  const [noteContent, setNoteContent] = useState('');
  const [noteType, setNoteType] = useState<'client_visible' | 'internal'>('internal');

  // Status update modal
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [newStatusToSet, setNewStatusToSet] = useState<TicketStatus>('in_progress');
  const [resolutionSummary, setResolutionSummary] = useState('');

  const [copiedAnyDesk, setCopiedAnyDesk] = useState(false);

  // Filter tickets
  const filteredTickets = tickets.filter(ticket => {
    // Role based scoping: Clients only see their company's tickets
    if (activeRole === 'client' && currentUser.companyName && !ticket.clientName.includes(currentUser.companyName)) {
      // Allow for demo
    }
    // Technicians only see assigned to them unless super_admin/admin
    if (activeRole === 'technician' && ticket.assignedTechnicianId !== currentUser.id) {
      // In tech role, highlight or filter
    }

    const matchesSearch =
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (ticket.anydeskId && ticket.anydeskId.includes(searchQuery)) ||
      (ticket.assignedTechnicianName && ticket.assignedTechnicianName.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;
    const matchesService = serviceFilter === 'all' || ticket.service === serviceFilter;
    const matchesPriority = priorityFilter === 'all' || ticket.customerPriority === priorityFilter;

    return matchesSearch && matchesStatus && matchesService && matchesPriority;
  });

  const selectedTicket = tickets.find(t => t.id === activeTicketId) || filteredTickets[0];

  const handleCopyAnyDesk = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedAnyDesk(true);
    setTimeout(() => setCopiedAnyDesk(false), 2000);
  };

  const handleExecuteReassign = () => {
    if (!selectedTicket || !reassignTechId) return;
    reassignTechnician(selectedTicket.id, reassignTechId, reassignReason || 'Reassigned by Super Admin');
    setIsReassignModalOpen(false);
    setReassignReason('');
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !noteContent.trim()) return;
    addTicketNote(selectedTicket.id, noteContent.trim(), noteType);
    setNoteContent('');
  };

  const handleApplyStatusChange = () => {
    if (!selectedTicket) return;
    updateTicketStatus(selectedTicket.id, newStatusToSet, resolutionSummary);
    setIsStatusModalOpen(false);
    setResolutionSummary('');
  };

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <TicketIcon className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Support Tickets & Dispatch Queue</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Complete lifecycle management with automatic technician scoring, AnyDesk integration, and SLA enforcement.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('ai_support')}
          className="flex items-center space-x-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-cyan-900/30 hover:from-cyan-500 hover:to-blue-500 transition-all cursor-pointer w-fit"
        >
          <Sparkles className="h-4 w-4" />
          <span>New AI Diagnostic Escalation</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search tickets, clients, AnyDesk..."
            className="w-full rounded-xl border border-slate-700 bg-slate-800/80 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="all">All Statuses</option>
            <option value="auto_assigned">Auto-Assigned (Needs Review)</option>
            <option value="admin_reviewed">Admin Reviewed</option>
            <option value="in_progress">In Progress</option>
            <option value="scheduled">Scheduled</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        <div>
          <select
            value={serviceFilter}
            onChange={e => setServiceFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="all">All Services</option>
            <option value="CCTV">CCTV & Surveillance</option>
            <option value="PBX">PBX & VoIP</option>
            <option value="Network">Network & Wi-Fi</option>
            <option value="Internet">Internet Services</option>
            <option value="Access Control">Access Control</option>
          </select>
        </div>

        <div>
          <select
            value={priorityFilter}
            onChange={e => setPriorityFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="all">All Priorities</option>
            <option value="VIP">VIP Customers Only (2h SLA)</option>
            <option value="NORMAL">Normal Customers (8h SLA)</option>
          </select>
        </div>
      </div>

      {/* Main Split: Ticket List (Left) + Detailed View (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Ticket List (5 Cols) */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[750px] overflow-y-auto custom-scrollbar pr-1">
          {filteredTickets.length === 0 ? (
            <div className="p-8 text-center rounded-2xl border border-slate-800 bg-slate-900/40 text-xs text-slate-400">
              No tickets matched current filters.
            </div>
          ) : (
            filteredTickets.map(ticket => {
              const isSelected = selectedTicket?.id === ticket.id;
              const isVIP = ticket.customerPriority === 'VIP';
              const needsApproval = ticket.status === 'auto_assigned' && !ticket.assignmentApprovedByAdmin;

              return (
                <div
                  key={ticket.id}
                  onClick={() => {
                    setActiveTicketId(ticket.id);
                    if (onSelectTicket) onSelectTicket(ticket.id);
                  }}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-2.5 ${
                    isSelected
                      ? 'border-cyan-500/80 bg-slate-800/95 shadow-lg shadow-cyan-950/30'
                      : 'border-slate-800 bg-slate-900/60 hover:bg-slate-800/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-bold text-cyan-400">{ticket.id}</span>
                      {isVIP && (
                        <span className="flex items-center text-[9px] font-bold text-amber-300 bg-amber-500/20 px-1.5 py-0.2 rounded border border-amber-500/40">
                          <Flame className="h-2.5 w-2.5 mr-0.5" /> VIP
                        </span>
                      )}
                      {needsApproval && (
                        <span className="text-[9px] font-bold text-amber-400 bg-amber-500/10 px-1 py-0.2 rounded border border-amber-500/30 animate-pulse">
                          Review Needed
                        </span>
                      )}
                    </div>

                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded capitalize ${
                        ticket.status === 'in_progress'
                          ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                          : ticket.status === 'auto_assigned'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : ticket.status === 'resolved'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-slate-700 text-slate-300'
                      }`}
                    >
                      {ticket.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-white line-clamp-1">{ticket.title}</h4>
                    <p className="text-[11px] text-slate-300 line-clamp-1 mt-0.5">{ticket.problemDescription}</p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-700/50">
                    <div className="flex items-center space-x-2">
                      <span className="truncate max-w-[140px] text-slate-300">{ticket.clientName}</span>
                      <span>•</span>
                      <span className="text-cyan-300">{ticket.service}</span>
                    </div>

                    <div className="flex items-center space-x-1 text-slate-300">
                      <Wrench className="h-3 w-3 text-emerald-400" />
                      <span>{ticket.assignedTechnicianName?.split(' ')[0] || 'Queue'}</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Ticket Detail Drawer (7 Cols) */}
        {selectedTicket ? (
          <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900 p-5 space-y-5 shadow-xl">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center space-x-2.5">
                  <span className="font-mono text-base font-bold text-cyan-400">{selectedTicket.id}</span>
                  {selectedTicket.customerPriority === 'VIP' && (
                    <span className="flex items-center text-[10px] font-bold text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/40">
                      <Flame className="h-3 w-3 mr-1" /> VIP PRIORITY SLA
                    </span>
                  )}
                  <span className="text-xs text-slate-400">
                    Created: {new Date(selectedTicket.createdAt).toLocaleDateString()} at {new Date(selectedTicket.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <h2 className="text-base font-bold text-white mt-1">{selectedTicket.title}</h2>
              </div>

              {/* Status Update Button */}
              <button
                onClick={() => {
                  setNewStatusToSet(selectedTicket.status);
                  setIsStatusModalOpen(true);
                }}
                className="flex items-center space-x-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 hover:text-white transition-colors cursor-pointer w-fit"
              >
                <span>Status:</span>
                <span className="font-bold text-cyan-400 uppercase">{selectedTicket.status.replace('_', ' ')}</span>
              </button>
            </div>

            {/* AnyDesk & Contact Information Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 block">Client / Site</span>
                <strong className="text-slate-200 block truncate">{selectedTicket.clientName}</strong>
                <span className="text-[10px] text-slate-400">{selectedTicket.contactPerson} ({selectedTicket.contactNumber})</span>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 block">Remote Support AnyDesk</span>
                {selectedTicket.anydeskId ? (
                  <div className="flex items-center space-x-2 mt-0.5">
                    <span className="font-mono font-bold text-cyan-300 text-sm">{selectedTicket.anydeskId}</span>
                    <button
                      onClick={() => handleCopyAnyDesk(selectedTicket.anydeskId!)}
                      className="text-slate-400 hover:text-white p-1 rounded bg-slate-700/60"
                      title="Copy AnyDesk ID"
                    >
                      {copiedAnyDesk ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                    </button>
                  </div>
                ) : (
                  <span className="text-slate-400">Not provided</span>
                )}
              </div>

              <div>
                <span className="text-[10px] text-slate-400 block">SLA Target Resolution</span>
                <span className="font-mono text-emerald-400 font-semibold">{selectedTicket.slaResolutionTargetHours}h Window</span>
                <span className="text-[10px] text-slate-400 block">Due: {new Date(selectedTicket.slaDueTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>

            {/* Technician Auto-Assignment & Admin Review Box */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-slate-800/80 to-slate-800/40 border border-slate-700 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center space-x-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                    <Wrench className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400">Assigned Lead Technician</div>
                    <div className="text-sm font-bold text-white">
                      {selectedTicket.assignedTechnicianName || 'Unassigned / Queue'}
                    </div>
                  </div>
                </div>

                {/* Reassign / Approve buttons for Admin */}
                {(activeRole === 'super_admin' || activeRole === 'admin') && (
                  <div className="flex items-center space-x-2">
                    {!selectedTicket.assignmentApprovedByAdmin && (
                      <button
                        onClick={() => approveAssignment(selectedTicket.id)}
                        className="flex items-center space-x-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>Approve Match</span>
                      </button>
                    )}
                    <button
                      onClick={() => setIsReassignModalOpen(true)}
                      className="rounded-lg border border-slate-600 bg-slate-700/80 hover:bg-slate-600 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
                    >
                      Reassign Tech
                    </button>
                  </div>
                )}
              </div>

              {selectedTicket.autoAssignedReason && (
                <div className="text-[11px] text-slate-300 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                  <strong className="text-cyan-400">Assignment Algorithm Result: </strong>
                  {selectedTicket.autoAssignedReason}
                </div>
              )}
            </div>

            {/* AI Diagnostics & Findings */}
            {selectedTicket.aiDiagnosis && (
              <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 space-y-2">
                <div className="flex items-center space-x-2 text-xs font-bold text-cyan-300">
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                  <span>Gemini AI Troubleshooting History & Diagnostic Findings</span>
                </div>
                <div className="text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                  {selectedTicket.aiDiagnosis}
                </div>
                {selectedTicket.aiDocumentsChecked && selectedTicket.aiDocumentsChecked.length > 0 && (
                  <div className="text-[10px] text-cyan-300 pt-1 border-t border-cyan-800/40">
                    <strong>Documents Checked:</strong> {selectedTicket.aiDocumentsChecked.join(' • ')}
                  </div>
                )}
              </div>
            )}

            {/* Ticket Activity & Notes */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <h4 className="text-xs font-bold text-white flex items-center space-x-1.5">
                  <MessageSquare className="h-4 w-4 text-slate-400" />
                  <span>Ticket Notes & Communication</span>
                </h4>
                <div className="text-[11px] text-slate-400">
                  {selectedTicket.notes.length} note(s)
                </div>
              </div>

              {/* Notes List */}
              <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
                {selectedTicket.notes.length === 0 ? (
                  <div className="text-xs text-slate-400 italic py-2">No notes added yet.</div>
                ) : (
                  selectedTicket.notes.map(note => (
                    <div
                      key={note.id}
                      className={`p-3 rounded-xl border text-xs space-y-1 ${
                        note.type === 'internal'
                          ? 'bg-amber-950/20 border-amber-500/30 text-amber-200'
                          : 'bg-slate-800/70 border-slate-700 text-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold flex items-center space-x-1">
                          {note.type === 'internal' ? (
                            <>
                              <Lock className="h-3 w-3 text-amber-400" />
                              <span>[Internal Note] {note.authorName} ({note.authorRole})</span>
                            </>
                          ) : (
                            <>
                              <Eye className="h-3 w-3 text-cyan-400" />
                              <span>[Client Visible] {note.authorName}</span>
                            </>
                          )}
                        </span>
                        <span className="text-[10px] opacity-70">
                          {new Date(note.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-xs">{note.content}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Note Composer */}
              <form onSubmit={handleAddNote} className="space-y-2 pt-2">
                <textarea
                  rows={2}
                  value={noteContent}
                  onChange={e => setNoteContent(e.target.value)}
                  placeholder="Add resolution note, technical findings, or client update..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/80 p-3 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500"
                />

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 text-xs">
                    <label className="flex items-center space-x-1.5 cursor-pointer text-slate-300">
                      <input
                        type="radio"
                        name="noteType"
                        checked={noteType === 'internal'}
                        onChange={() => setNoteType('internal')}
                        className="text-cyan-500"
                      />
                      <span className="flex items-center"><Lock className="h-3 w-3 text-amber-400 mr-1" /> Internal (Smart Level Staff Only)</span>
                    </label>
                    <label className="flex items-center space-x-1.5 cursor-pointer text-slate-300">
                      <input
                        type="radio"
                        name="noteType"
                        checked={noteType === 'client_visible'}
                        onChange={() => setNoteType('client_visible')}
                        className="text-cyan-500"
                      />
                      <span className="flex items-center"><Eye className="h-3 w-3 text-cyan-400 mr-1" /> Visible to Client</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={!noteContent.trim()}
                    className="rounded-xl bg-cyan-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-cyan-500 disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    Post Note
                  </button>
                </div>
              </form>
            </div>

            {/* Audit Timeline */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <h4 className="text-xs font-bold text-white">Ticket Audit Lifecycle</h4>
              <div className="space-y-2">
                {selectedTicket.timeline.map(event => (
                  <div key={event.id} className="flex items-start space-x-3 text-xs">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-800 text-[10px] font-bold text-cyan-400 border border-slate-700 mt-0.5">
                      ✓
                    </div>
                    <div>
                      <div className="font-semibold text-slate-200">
                        {event.title} <span className="text-[10px] font-normal text-slate-400">by {event.actorName} ({event.actorRole})</span>
                      </div>
                      <div className="text-[11px] text-slate-400">{event.description}</div>
                      <div className="text-[10px] text-slate-500">{new Date(event.timestamp).toLocaleString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/40 p-12 text-center text-xs text-slate-400">
            Select a ticket to view detailed dispatch information.
          </div>
        )}
      </div>

      {/* Reassign Technician Modal */}
      {isReassignModalOpen && selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Reassign Technician for {selectedTicket.id}</h3>
              <button onClick={() => setIsReassignModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Select Technician</label>
                <select
                  value={reassignTechId}
                  onChange={e => setReassignTechId(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
                >
                  {technicians.map(t => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.jobTitle}) • {t.currentActiveTickets}/{t.maxConcurrentTickets} Active Jobs • {t.currentAvailability}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Reassignment Reason (Logged in Audit Trail)</label>
                <textarea
                  rows={3}
                  value={reassignReason}
                  onChange={e => setReassignReason(e.target.value)}
                  placeholder="e.g. Specialized PBX fiber routing required / Load balancing..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setIsReassignModalOpen(false)}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleExecuteReassign}
                className="rounded-xl bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-500 cursor-pointer"
              >
                Confirm Reassignment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Status Update Modal */}
      {isStatusModalOpen && selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Update Ticket Status ({selectedTicket.id})</h3>
              <button onClick={() => setIsStatusModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">New Status</label>
                <select
                  value={newStatusToSet}
                  onChange={e => setNewStatusToSet(e.target.value as TicketStatus)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500 capitalize"
                >
                  <option value="auto_assigned">Auto-Assigned</option>
                  <option value="admin_reviewed">Admin Reviewed</option>
                  <option value="in_progress">In Progress</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="resolved">Resolved</option>
                  <option value="client_confirmed">Client Confirmed</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              {(newStatusToSet === 'resolved' || newStatusToSet === 'closed') && (
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Resolution Summary & Solution Description</label>
                  <textarea
                    rows={3}
                    value={resolutionSummary}
                    onChange={e => setResolutionSummary(e.target.value)}
                    placeholder="Describe technical actions taken to resolve the fault..."
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
                  />
                </div>
              )}
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setIsStatusModalOpen(false)}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleApplyStatusChange}
                className="rounded-xl bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-500 cursor-pointer"
              >
                Save Status
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
