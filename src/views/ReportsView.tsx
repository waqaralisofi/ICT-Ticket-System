import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  BarChart3,
  Download,
  CheckCircle2,
  Sparkles,
  Ticket,
  Clock,
  Flame,
  Wrench,
  TrendingUp,
  FileSpreadsheet,
  Calendar
} from 'lucide-react';

export const ReportsView: React.FC = () => {
  const { tickets, aiIncidents, technicians, clients } = useApp();
  const [timeRange, setTimeRange] = useState('month');

  const totalTickets = tickets.length;
  const totalAIResolved = aiIncidents.length;
  const totalInteractions = totalTickets + totalAIResolved;
  const aiDeflectionRate = totalInteractions > 0 ? Math.round((totalAIResolved / totalInteractions) * 100) : 0;
  const avgSlaMinutes = 18; // Minutes

  const exportAllDataCSV = () => {
    let csv = 'Type,ID,Client,Service,Status/Outcome,Created At\n';
    tickets.forEach(t => {
      csv += `"Ticket","${t.id}","${t.clientName}","${t.service}","${t.status}","${t.createdAt}"\n`;
    });
    aiIncidents.forEach(a => {
      csv += `"AI Resolved","${a.id}","${a.clientName}","${a.service}","Resolved via AI","${a.createdAt}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `SmartLevel_Operations_Report_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <BarChart3 className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Executive Performance & SLA Analytics</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time operations metrics, AI troubleshooting deflection rates, and technician capacity utilization.
          </p>
        </div>

        <button
          onClick={exportAllDataCSV}
          className="flex items-center space-x-1.5 rounded-xl bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-500 transition-all shadow-lg shadow-cyan-950/40 cursor-pointer w-fit"
        >
          <Download className="h-4 w-4" />
          <span>Export Full Operations CSV</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* AI Deflection Rate */}
        <div className="rounded-3xl border border-cyan-500/30 bg-slate-900/90 p-5 space-y-2 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">AI Deflection Rate</span>
            <Sparkles className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="font-mono text-3xl font-extrabold text-white">{aiDeflectionRate}%</span>
            <span className="text-[10px] text-emerald-400 font-semibold">Zero Tech Dispatch</span>
          </div>
          <p className="text-[11px] text-slate-400">{totalAIResolved} issues resolved instantly by Gemini AI</p>
        </div>

        {/* Avg Response Time */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 space-y-2 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avg First Response</span>
            <Clock className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="font-mono text-3xl font-extrabold text-white">{avgSlaMinutes}m</span>
            <span className="text-[10px] text-emerald-400 font-semibold">99.4% SLA Compliance</span>
          </div>
          <p className="text-[11px] text-slate-400">Target &lt; 30 mins for Normal / &lt; 10 mins VIP</p>
        </div>

        {/* Total Escalated Tickets */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 space-y-2 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Field & Remote Tickets</span>
            <Ticket className="h-4 w-4 text-blue-400" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="font-mono text-3xl font-extrabold text-white">{totalTickets}</span>
            <span className="text-[10px] text-blue-400 font-semibold">Dispatched</span>
          </div>
          <p className="text-[11px] text-slate-400">Escalated when client documents were insufficient</p>
        </div>

        {/* Active Technician Team */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 space-y-2 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Field Roster</span>
            <Wrench className="h-4 w-4 text-indigo-400" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="font-mono text-3xl font-extrabold text-white">{technicians.length}</span>
            <span className="text-[10px] text-emerald-400 font-semibold">Certified</span>
          </div>
          <p className="text-[11px] text-slate-400">Average rating: 4.88 / 5.0 Stars</p>
        </div>
      </div>

      {/* Breakdown Grids */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Service Volume Distribution */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-4 shadow-xl">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">Service Volume Distribution</h3>
          <div className="space-y-3">
            {[
              { name: 'CCTV & Video Surveillance', count: 5, pct: 45, color: 'bg-cyan-500' },
              { name: 'PBX / VoIP Telephony', count: 3, pct: 25, color: 'bg-emerald-500' },
              { name: 'Networking & Wi-Fi', count: 2, pct: 18, color: 'bg-blue-500' },
              { name: 'Access Control', count: 1, pct: 8, color: 'bg-purple-500' },
              { name: 'Internet Services', count: 1, pct: 4, color: 'bg-amber-500' }
            ].map(srv => (
              <div key={srv.name} className="space-y-1 text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span>{srv.name}</span>
                  <span className="font-mono text-slate-400">{srv.count} cases ({srv.pct}%)</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div className={`h-full rounded-full ${srv.color}`} style={{ width: `${srv.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technician Efficiency Breakdown */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-4 shadow-xl">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">Technician Resolution Capacity</h3>
          <div className="space-y-3">
            {technicians.map(tech => (
              <div key={tech.id} className="p-3 rounded-2xl bg-slate-800/40 border border-slate-700/60 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">{tech.name}</div>
                  <div className="text-[10px] text-slate-400">{tech.jobTitle} • {tech.department}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-emerald-400 font-bold">{tech.completedTicketsCount} Closed</div>
                  <div className="text-[10px] text-amber-300">{tech.rating} ★ Rating</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
