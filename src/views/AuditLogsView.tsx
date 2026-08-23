import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  Search,
  Filter,
  Download,
  Clock,
  User,
  Layers,
  Building2,
  Lock
} from 'lucide-react';

export const AuditLogsView: React.FC = () => {
  const { auditLogs } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState('all');

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.targetId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAction = actionFilter === 'all' || log.action === actionFilter;
    return matchesSearch && matchesAction;
  });

  const exportAuditCSV = () => {
    let csv = 'Timestamp,Action,User Name,User Role,Target Entity,Details\n';
    auditLogs.forEach(l => {
      csv += `"${l.timestamp}","${l.action}","${l.userName}","${l.userRole}","${l.targetType}:${l.targetId}","${l.details.replace(/"/g, '""')}"\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SmartLevel_Security_Audit_Trail_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/20 text-purple-400 border border-purple-500/30">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Security & Operation Audit Logs</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Immutable regulatory audit trail tracking ticket escalations, assignments, client updates, and AI decisions.
          </p>
        </div>

        <button
          onClick={exportAuditCSV}
          className="flex items-center space-x-1.5 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700 hover:text-white transition-all cursor-pointer w-fit"
        >
          <Download className="h-4 w-4 text-purple-400" />
          <span>Export Audit Trail CSV</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search action, user, ticket ID, detail..."
            className="w-full rounded-xl border border-slate-700 bg-slate-800/80 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
          />
        </div>

        <div>
          <select
            value={actionFilter}
            onChange={e => setActionFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 focus:outline-none focus:border-purple-500"
          >
            <option value="all">All Action Categories</option>
            <option value="TICKET_ESCALATED">TICKET_ESCALATED</option>
            <option value="TICKET_ASSIGNED">TICKET_ASSIGNED</option>
            <option value="TICKET_STATUS_UPDATED">TICKET_STATUS_UPDATED</option>
            <option value="AI_TROUBLESHOOTING_RESOLVED">AI_TROUBLESHOOTING_RESOLVED</option>
            <option value="CLIENT_CREATED">CLIENT_CREATED</option>
            <option value="CLIENT_UPDATED">CLIENT_UPDATED</option>
            <option value="DOCUMENT_UPLOADED">DOCUMENT_UPLOADED</option>
            <option value="APPOINTMENT_SCHEDULED">APPOINTMENT_SCHEDULED</option>
          </select>
        </div>
      </div>

      {/* Audit Logs List */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 overflow-hidden shadow-xl">
        <div className="divide-y divide-slate-800 text-xs">
          {filteredLogs.map(log => (
            <div key={log.id} className="p-4 hover:bg-slate-800/40 transition-colors space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono font-bold text-purple-400 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-800/40 text-[11px]">
                    {log.action}
                  </span>
                  <span className="text-slate-300 font-semibold">{log.details}</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  {new Date(log.timestamp).toLocaleString()}
                </span>
              </div>

              <div className="flex items-center space-x-4 text-[11px] text-slate-400 pt-0.5">
                <span>Actor: <strong className="text-white">{log.userName}</strong> ({log.userRole})</span>
                <span>Target: <strong className="text-cyan-300 font-mono">{log.targetType}:{log.targetId}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
