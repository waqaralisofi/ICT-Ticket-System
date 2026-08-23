import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Settings as SettingsIcon,
  Clock,
  Shield,
  Download,
  Upload,
  RefreshCw,
  Bell,
  Sparkles,
  CheckCircle2,
  Sliders
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const {
    settings,
    updateSettings,
    clients,
    technicians,
    tickets,
    documents,
    devices,
    aiIncidents,
    appointments,
    preventiveTasks,
    auditLogs
  } = useApp();

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [localSettings, setLocalSettings] = useState(settings);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(localSettings);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleBackupExport = () => {
    const fullBackup = {
      exportTimestamp: new Date().toISOString(),
      system: 'Smart Level Technical Support Platform',
      version: '3.0.0',
      settings,
      clients,
      technicians,
      tickets,
      documents,
      devices,
      aiIncidents,
      appointments,
      preventiveTasks,
      auditLogs
    };

    const blob = new Blob([JSON.stringify(fullBackup, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `SmartLevel_System_Backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  return (
    <div className="p-4 lg:p-8 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-700 text-slate-300 border border-slate-600">
              <SettingsIcon className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">System Settings & Engine Parameters</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Global support operating hours, SLA target rules, notification channels, and system backup management.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Support Operating Hours */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-4 shadow-xl">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            <Clock className="h-4 w-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-white">KSA Support Operating Hours & Timezone</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-slate-400 font-medium mb-1">Timezone Standard</label>
              <input
                type="text"
                disabled
                value={localSettings.timezone}
                className="w-full rounded-xl border border-slate-800 bg-slate-800/50 px-3 py-2 text-slate-400 font-mono text-xs cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-medium mb-1">Support Start Hour (KSA)</label>
              <input
                type="text"
                value={localSettings.supportWindowStart}
                onChange={e => setLocalSettings({ ...localSettings, supportWindowStart: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-medium mb-1">Support End Hour (KSA)</label>
              <input
                type="text"
                value={localSettings.supportWindowEnd}
                onChange={e => setLocalSettings({ ...localSettings, supportWindowEnd: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>
        </div>

        {/* SLA Thresholds */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-4 shadow-xl">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            <Shield className="h-4 w-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white">SLA Targets & Auto-Assignment Limits</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-400 font-medium mb-1">Standard SLA Resolution Target (Hours)</label>
              <input
                type="number"
                value={localSettings.slaTargetHoursNormal}
                onChange={e => setLocalSettings({ ...localSettings, slaTargetHoursNormal: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-medium mb-1">VIP Priority SLA Target (Hours)</label>
              <input
                type="number"
                value={localSettings.slaTargetHoursVIP}
                onChange={e => setLocalSettings({ ...localSettings, slaTargetHoursVIP: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-medium mb-1">Default Max Tickets Per Technician</label>
              <input
                type="number"
                value={localSettings.maxConcurrentTicketsPerTech}
                onChange={e => setLocalSettings({ ...localSettings, maxConcurrentTicketsPerTech: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-medium mb-1">Advance Warning Expiry Alert (Days)</label>
              <input
                type="number"
                value={localSettings.expiryAlertDaysBefore}
                onChange={e => setLocalSettings({ ...localSettings, expiryAlertDaysBefore: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800">
          {savedSuccess ? (
            <span className="text-xs text-emerald-400 font-bold flex items-center">
              <CheckCircle2 className="h-4 w-4 mr-1" /> Settings updated successfully!
            </span>
          ) : (
            <span className="text-xs text-slate-400">Ensure business hours comply with Saudi Labor regulations.</span>
          )}

          <button
            type="submit"
            className="rounded-xl bg-cyan-600 px-5 py-2 text-xs font-semibold text-white hover:bg-cyan-500 shadow-md cursor-pointer transition-all"
          >
            Save Configuration
          </button>
        </div>
      </form>

      {/* System Data Backup & Snapshot Section */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-4 shadow-xl">
        <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
          <Download className="h-4 w-4 text-purple-400" />
          <h3 className="text-sm font-bold text-white">System Data Snapshot & JSON Export</h3>
        </div>

        <p className="text-xs text-slate-300">
          Download a complete, structured JSON backup of all registered enterprise clients, hardware devices, CAD drawings, tickets, AI-resolved incidents, and audit logs.
        </p>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleBackupExport}
            className="flex items-center space-x-2 rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-500 shadow-md cursor-pointer transition-all"
          >
            <Download className="h-4 w-4" />
            <span>Download Complete System Snapshot JSON</span>
          </button>
        </div>
      </div>
    </div>
  );
};
