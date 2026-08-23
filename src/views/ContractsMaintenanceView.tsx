import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FileBadge,
  AlertTriangle,
  Clock,
  Building2,
  Calendar,
  CheckCircle2,
  Bell,
  RefreshCw,
  Search,
  ChevronRight,
  Flame,
  Check
} from 'lucide-react';

export const ContractsMaintenanceView: React.FC = () => {
  const { clients, updateClient, addAuditLog } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  const [renewClientId, setRenewClientId] = useState<string | null>(null);
  const [newExpiryDate, setNewExpiryDate] = useState('2027-12-31');

  // Calculate days remaining helper
  const getDaysRemaining = (dateStr: string) => {
    const today = new Date('2026-08-23').getTime();
    const target = new Date(dateStr).getTime();
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  };

  const getAlertBadge = (days: number) => {
    if (days <= 0) return { label: 'EXPIRED', color: 'bg-rose-600 text-white border-rose-500' };
    if (days <= 7) return { label: `${days} Days (URGENT)`, color: 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse' };
    if (days <= 30) return { label: `${days} Days (Warning)`, color: 'bg-amber-500/20 text-amber-300 border-amber-500/40' };
    if (days <= 60) return { label: `${days} Days (Upcoming)`, color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40' };
    return { label: `${days} Days (Active)`, color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' };
  };

  const filteredClients = clients.filter(c =>
    c.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.contractNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.maintenanceContractNumber?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRenewContract = () => {
    if (!renewClientId) return;
    updateClient(renewClientId, {
      maintenanceExpiryDate: newExpiryDate,
      accountExpiryDate: newExpiryDate,
      maintenanceStatus: 'active',
      accountStatus: 'active'
    });
    setRenewClientId(null);
  };

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30">
              <FileBadge className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Contracts & Tri-Expiry Management</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Proactive tracking of Account Validity, Maintenance Contracts, and Master Service Agreements across all clients.
          </p>
        </div>
      </div>

      {/* Threshold Information Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-2xl border border-rose-500/30 bg-rose-950/20 text-xs">
          <span className="text-rose-400 font-bold block">🚨 Urgent Thresholds</span>
          <span className="text-slate-300 text-[11px]">7d, 3d, 1d prior alert notifications</span>
        </div>
        <div className="p-3 rounded-2xl border border-amber-500/30 bg-amber-950/20 text-xs">
          <span className="text-amber-400 font-bold block">⚠️ Advance Warnings</span>
          <span className="text-slate-300 text-[11px]">30d & 15d notice window</span>
        </div>
        <div className="p-3 rounded-2xl border border-blue-500/30 bg-blue-950/20 text-xs">
          <span className="text-blue-400 font-bold block">📅 Renewal Planning</span>
          <span className="text-slate-300 text-[11px]">60d proposal generation</span>
        </div>
        <div className="p-3 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 text-xs">
          <span className="text-emerald-400 font-bold block">✓ Valid & Active</span>
          <span className="text-slate-300 text-[11px]">&gt; 60 days remaining</span>
        </div>
      </div>

      {/* Client Contracts Table */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 overflow-hidden shadow-xl">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="relative w-72">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search contracts or clients..."
              className="w-full rounded-xl border border-slate-700 bg-slate-800 pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-rose-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-800 bg-slate-950/40 text-slate-400">
              <tr>
                <th className="py-3 px-4 font-semibold">Client Organization</th>
                <th className="py-3 px-4 font-semibold">Maintenance Contract</th>
                <th className="py-3 px-4 font-semibold">Maintenance Expiry</th>
                <th className="py-3 px-4 font-semibold">Account Validity</th>
                <th className="py-3 px-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {filteredClients.map(client => {
                const maintDays = getDaysRemaining(client.maintenanceExpiryDate);
                const maintBadge = getAlertBadge(maintDays);
                const acctDays = getDaysRemaining(client.accountExpiryDate);
                const acctBadge = getAlertBadge(acctDays);

                return (
                  <tr key={client.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-white flex items-center space-x-2">
                        <span>{client.companyName}</span>
                        {client.customerPriority === 'VIP' && (
                          <span className="text-[9px] font-bold text-amber-300 bg-amber-500/20 px-1 py-0.2 rounded">VIP</span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400">{client.siteLocation}</div>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-cyan-300">
                      {client.maintenanceContractNumber || 'SLM-2026-901'}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-200">{client.maintenanceExpiryDate}</div>
                      <span className={`inline-block mt-0.5 rounded px-2 py-0.5 text-[10px] font-bold border ${maintBadge.color}`}>
                        {maintBadge.label}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-200">{client.accountExpiryDate}</div>
                      <span className={`inline-block mt-0.5 rounded px-2 py-0.5 text-[10px] font-bold border ${acctBadge.color}`}>
                        {acctBadge.label}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => setRenewClientId(client.id)}
                        className="flex items-center space-x-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer"
                      >
                        <RefreshCw className="h-3.5 w-3.5 text-cyan-400" />
                        <span>Renew Term</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Renew Modal */}
      {renewClientId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Renew Client Maintenance Term</h3>
              <button onClick={() => setRenewClientId(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <p className="text-slate-300">
                Extending maintenance contract and client portal access for {clients.find(c => c.id === renewClientId)?.companyName}.
              </p>
              <div>
                <label className="block text-slate-400 font-medium mb-1">New Expiry Date</label>
                <input
                  type="date"
                  value={newExpiryDate}
                  onChange={e => setNewExpiryDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setRenewClientId(null)}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleRenewContract}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500 cursor-pointer"
              >
                Save Renewal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
