import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  CheckCircle2,
  Sparkles,
  Search,
  Building2,
  Clock,
  FileText,
  Download,
  Filter,
  Check,
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { AIResolvedIncident } from '../types';

export const AIResolvedIncidentsView: React.FC = () => {
  const { aiIncidents, clients } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [selectedIncident, setSelectedIncident] = useState<AIResolvedIncident | null>(aiIncidents[0] || null);

  const filtered = aiIncidents.filter(inc => {
    const matchesSearch =
      inc.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.originalIssue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.finalSolution.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesService = serviceFilter === 'all' || inc.service === serviceFilter;
    return matchesSearch && matchesService;
  });

  const exportCSV = () => {
    const headers = 'Incident ID,Client,Service,Original Issue,Final Solution,Resolution Time (min),Confidence,Date\n';
    const rows = aiIncidents.map(i => 
      `"${i.id}","${i.clientName}","${i.service}","${i.originalIssue.replace(/"/g, '""')}","${i.finalSolution.replace(/"/g, '""')}",${i.resolutionTimeMinutes},${i.confidenceScore},"${i.createdAt}"`
    ).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SmartLevel_AI_Resolved_Incidents_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">AI-Resolved Incidents Repository</h1>
            <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-400 border border-emerald-500/30">
              Zero Technician Dispatch
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Complete diagnostic traces, cited handover documents, and client confirmations for cases solved automatically.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="flex items-center space-x-1.5 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700 hover:text-white transition-all cursor-pointer w-fit"
        >
          <Download className="h-4 w-4 text-emerald-400" />
          <span>Export Incidents CSV</span>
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
            placeholder="Search AI incident ID (AI-2026-...), issue, solution, client..."
            className="w-full rounded-xl border border-slate-700 bg-slate-800/80 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <select
            value={serviceFilter}
            onChange={e => setServiceFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            <option value="all">All Services</option>
            <option value="CCTV">CCTV & Surveillance</option>
            <option value="PBX">PBX & VoIP</option>
            <option value="Network">Network & Wi-Fi</option>
            <option value="Internet">Internet Services</option>
            <option value="Access Control">Access Control</option>
          </select>
        </div>
      </div>

      {/* Main Split: Incidents List (Left) + Detail Trace (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* List (5 Cols) */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[700px] overflow-y-auto custom-scrollbar pr-1">
          {filtered.map(inc => {
            const isSelected = selectedIncident?.id === inc.id;
            return (
              <div
                key={inc.id}
                onClick={() => setSelectedIncident(inc)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                  isSelected
                    ? 'border-emerald-500 bg-slate-800/95 shadow-lg shadow-emerald-950/20'
                    : 'border-slate-800 bg-slate-900/60 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-emerald-400">{inc.id}</span>
                  <span className="text-[10px] font-semibold text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    Solved in {inc.resolutionTimeMinutes}m
                  </span>
                </div>

                <h4 className="text-xs font-bold text-white line-clamp-1">{inc.originalIssue}</h4>
                <p className="text-[11px] text-slate-300 line-clamp-1">{inc.finalSolution}</p>

                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-700/50">
                  <span>{inc.clientName}</span>
                  <span className="text-cyan-400 font-medium">{inc.service}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trace Inspector (7 Cols) */}
        {selectedIncident ? (
          <div className="lg:col-span-7 rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-base font-bold text-emerald-400">{selectedIncident.id}</span>
                  <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-300 border border-emerald-500/30">
                    Confidence: {Math.round(selectedIncident.confidenceScore * 100)}%
                  </span>
                </div>
                <h2 className="text-base font-bold text-white mt-1">{selectedIncident.originalIssue}</h2>
              </div>

              <div className="text-right text-xs text-slate-400">
                <div>Client: <strong className="text-white">{selectedIncident.clientName}</strong></div>
                <div className="text-[10px]">Logged: {new Date(selectedIncident.createdAt).toLocaleString()}</div>
              </div>
            </div>

            {/* AI Diagnosis Summary */}
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-2 text-xs">
              <span className="font-bold text-white flex items-center">
                <Sparkles className="h-4 w-4 text-cyan-400 mr-1.5" /> AI Diagnostic Analysis
              </span>
              <p className="text-slate-300 leading-relaxed">{selectedIncident.aiDiagnosis}</p>
            </div>

            {/* Final Solution */}
            <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-2 text-xs">
              <span className="font-bold text-emerald-300 flex items-center">
                <CheckCircle2 className="h-4 w-4 mr-1.5 text-emerald-400" /> Confirmed Solution & Action Taken
              </span>
              <p className="text-emerald-100 leading-relaxed">{selectedIncident.finalSolution}</p>
            </div>

            {/* Cited Documents */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-white flex items-center space-x-1.5">
                <FileText className="h-4 w-4 text-amber-400" />
                <span>Grounding Handover Documents Consulted</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedIncident.documentsConsulted.map(doc => (
                  <span key={doc} className="rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 border border-slate-700">
                    {doc}
                  </span>
                ))}
              </div>
            </div>

            {/* Client Confirmation Status */}
            <div className="p-3 rounded-2xl bg-slate-800/40 border border-slate-700 flex items-center justify-between text-xs text-slate-300">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Customer Verified Resolution: <strong>CONFIRMED</strong></span>
              </div>
              <span className="text-[10px] text-slate-400">
                Timestamp: {selectedIncident.customerConfirmedAt ? new Date(selectedIncident.customerConfirmedAt).toLocaleTimeString() : 'Verified'}
              </span>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-7 p-12 text-center text-xs text-slate-400 rounded-3xl border border-slate-800 bg-slate-900/40">
            Select an incident to view diagnostic trace.
          </div>
        )}
      </div>
    </div>
  );
};
