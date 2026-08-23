import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Cpu,
  Search,
  Plus,
  Building2,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Filter,
  Shield,
  Layers
} from 'lucide-react';
import { DeviceRecord, DeviceType } from '../types';

export const DevicesInventoryView: React.FC = () => {
  const { devices, clients, createDevice } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [copiedIp, setCopiedIp] = useState<string | null>(null);

  const [newDeviceForm, setNewDeviceForm] = useState({
    clientId: clients[0]?.id || '',
    deviceType: 'NVR' as DeviceType,
    brand: 'Hikvision',
    model: 'DS-7732NI-I4',
    serialNumber: `SN-2026-${Math.floor(100000 + Math.random() * 900000)}`,
    ipAddress: '192.168.10.201',
    macAddress: 'E4:A7:A0:88:19:B2',
    installationLocation: 'Main Server Room - Rack 1',
    firmwareVersion: 'v4.61.025',
    status: 'online' as const,
    warrantyExpiry: '2028-06-30'
  });

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIp(text);
    setTimeout(() => setCopiedIp(null), 2000);
  };

  const filteredDevices = devices.filter(d => {
    const matchesSearch =
      d.deviceType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.serialNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.ipAddress.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.macAddress.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.installationLocation.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || d.deviceType === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createDevice(newDeviceForm);
    setIsAddModalOpen(false);
  };

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <Cpu className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Enterprise Equipment & Device Inventory</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Central catalog of all cameras, NVRs, PBX servers, IP phones, routers, switches, and access controllers.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center space-x-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-950/40 cursor-pointer w-fit"
        >
          <Plus className="h-4 w-4" />
          <span>Register New Device</span>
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
            placeholder="Search IP, MAC address, serial number, brand, model..."
            className="w-full rounded-xl border border-slate-700 bg-slate-800/80 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Device Types</option>
            <option value="CCTV_Camera">CCTV Cameras</option>
            <option value="NVR">NVR / DVR Storage</option>
            <option value="PBX_Server">PBX Telephony Servers</option>
            <option value="IP_Phone">VoIP Phones</option>
            <option value="Router">Core Routers & Firewalls</option>
            <option value="Switch">PoE & Managed Switches</option>
            <option value="Access_Controller">Access Controllers</option>
          </select>
        </div>
      </div>

      {/* Devices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDevices.map(device => {
          const client = clients.find(c => c.id === device.clientId);

          return (
            <div
              key={device.id}
              className="rounded-3xl border border-slate-800 bg-slate-900 p-5 space-y-3 shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider block">
                      {device.deviceType.replace('_', ' ')}
                    </span>
                    <h3 className="font-bold text-white text-sm mt-0.5">{device.brand} {device.model}</h3>
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase">
                    {device.status}
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 bg-slate-800/50 p-3 rounded-2xl border border-slate-700/60 text-xs font-mono">
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400 font-sans text-[11px]">IP Address:</span>
                    <div className="flex items-center space-x-1">
                      <span className="text-cyan-300 font-bold">{device.ipAddress}</span>
                      <button
                        onClick={() => handleCopy(device.ipAddress)}
                        className="text-slate-400 hover:text-white p-0.5"
                      >
                        {copiedIp === device.ipAddress ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-slate-400 text-[11px]">
                    <span className="font-sans">MAC:</span>
                    <span className="text-slate-300">{device.macAddress}</span>
                  </div>

                  <div className="flex items-center justify-between text-slate-400 text-[11px]">
                    <span className="font-sans">Serial:</span>
                    <span className="text-slate-300">{device.serialNumber}</span>
                  </div>
                </div>

                <div className="mt-3 text-xs text-slate-400 space-y-1">
                  <div><strong>Location:</strong> {device.installationLocation}</div>
                  <div><strong>Firmware:</strong> {device.firmwareVersion || 'v1.0.0'}</div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span className="truncate max-w-[180px]">{client?.companyName}</span>
                <span className="text-emerald-400">Warranty: {device.warrantyExpiry}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Device Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Register Hardware Equipment</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Client Organization</label>
                <select
                  value={newDeviceForm.clientId}
                  onChange={e => setNewDeviceForm({ ...newDeviceForm, clientId: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-blue-500"
                >
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>{c.companyName}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Device Type</label>
                  <select
                    value={newDeviceForm.deviceType}
                    onChange={e => setNewDeviceForm({ ...newDeviceForm, deviceType: e.target.value as any })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-blue-500"
                  >
                    <option value="CCTV_Camera">CCTV Camera</option>
                    <option value="NVR">NVR Storage</option>
                    <option value="PBX_Server">PBX Server</option>
                    <option value="IP_Phone">IP Phone</option>
                    <option value="Router">Router / Gateway</option>
                    <option value="Switch">Switch (PoE)</option>
                    <option value="Access_Controller">Access Controller</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Brand & Manufacturer</label>
                  <input
                    type="text"
                    required
                    value={newDeviceForm.brand}
                    onChange={e => setNewDeviceForm({ ...newDeviceForm, brand: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Model Number</label>
                  <input
                    type="text"
                    required
                    value={newDeviceForm.model}
                    onChange={e => setNewDeviceForm({ ...newDeviceForm, model: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">IP Address</label>
                  <input
                    type="text"
                    required
                    value={newDeviceForm.ipAddress}
                    onChange={e => setNewDeviceForm({ ...newDeviceForm, ipAddress: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">MAC Address</label>
                  <input
                    type="text"
                    required
                    value={newDeviceForm.macAddress}
                    onChange={e => setNewDeviceForm({ ...newDeviceForm, macAddress: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Serial Number</label>
                  <input
                    type="text"
                    required
                    value={newDeviceForm.serialNumber}
                    onChange={e => setNewDeviceForm({ ...newDeviceForm, serialNumber: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Installation Location / Rack</label>
                <input
                  type="text"
                  required
                  value={newDeviceForm.installationLocation}
                  onChange={e => setNewDeviceForm({ ...newDeviceForm, installationLocation: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-500 shadow-md cursor-pointer"
                >
                  Save Device
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
