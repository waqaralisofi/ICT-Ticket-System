import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  CalendarCheck,
  Plus,
  CheckCircle2,
  Clock,
  Building2,
  Wrench,
  AlertCircle,
  FileCheck,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { PreventiveMaintenanceTask, ServiceType } from '../types';

export const PreventiveMaintenanceView: React.FC = () => {
  const { preventiveTasks, clients, technicians, createPreventiveTask, updatePreventiveTask } = useApp();
  const [selectedTask, setSelectedTask] = useState<PreventiveMaintenanceTask | null>(preventiveTasks[0] || null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [newTaskForm, setNewTaskForm] = useState({
    clientId: clients[0]?.id || '',
    service: 'CCTV' as ServiceType,
    title: 'Quarterly Optical Cleaning & NVR SMART Audit',
    frequency: 'quarterly' as const,
    scheduledDate: '2026-09-15',
    assignedTechnicianId: technicians[0]?.id || '',
    checklist: [
      { item: 'Clean all outdoor dome camera lenses with optical fluid', completed: false },
      { item: 'Inspect NVR HDD S.M.A.R.T. health and temperature logs', completed: false },
      { item: 'Verify PoE switch load and fan operation', completed: false },
      { item: 'Test UPS battery backup runtime under full load', completed: false }
    ]
  });

  const [checklistItemInput, setChecklistItemInput] = useState('');

  const handleToggleChecklist = (task: PreventiveMaintenanceTask, index: number) => {
    const updatedChecklist = [...task.checklist];
    updatedChecklist[index].completed = !updatedChecklist[index].completed;
    updatePreventiveTask(task.id, { checklist: updatedChecklist });
  };

  const handleCompleteTask = (task: PreventiveMaintenanceTask) => {
    updatePreventiveTask(task.id, {
      status: 'completed',
      lastCompletedDate: '2026-08-23',
      nextDueDate: '2026-11-23'
    });
  };

  const handleAddCheckItem = () => {
    if (!checklistItemInput.trim()) return;
    setNewTaskForm({
      ...newTaskForm,
      checklist: [...newTaskForm.checklist, { item: checklistItemInput.trim(), completed: false }]
    });
    setChecklistItemInput('');
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tech = technicians.find(t => t.id === newTaskForm.assignedTechnicianId);
    const client = clients.find(c => c.id === newTaskForm.clientId);

    const created = createPreventiveTask({
      clientId: client?.id || 'client_safwa',
      clientName: client?.companyName || 'Al-Safwa Hospital',
      service: newTaskForm.service,
      title: newTaskForm.title,
      frequency: newTaskForm.frequency,
      scheduledDate: newTaskForm.scheduledDate,
      nextDueDate: '2026-11-23',
      assignedTechnicianId: tech?.id,
      assignedTechnicianName: tech?.name,
      status: 'scheduled',
      checklist: newTaskForm.checklist
    });

    setSelectedTask(created);
    setIsCreateModalOpen(false);
  };

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              <CalendarCheck className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Preventive Maintenance & Inspection Engine</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Automated recurring routine maintenance schedules, field inspection checklists, and hardware health verifications.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center space-x-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-950/40 cursor-pointer w-fit"
        >
          <Plus className="h-4 w-4" />
          <span>Schedule Maintenance Routine</span>
        </button>
      </div>

      {/* Main Grid: Tasks List (Left) + Inspection Checklist (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List (5 Cols) */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[700px] overflow-y-auto custom-scrollbar pr-1">
          {preventiveTasks.map(task => {
            const isSelected = selectedTask?.id === task.id;
            const completedCount = task.checklist.filter(c => c.completed).length;

            return (
              <div
                key={task.id}
                onClick={() => setSelectedTask(task)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                  isSelected
                    ? 'border-indigo-500 bg-slate-800/95 shadow-lg shadow-indigo-950/20'
                    : 'border-slate-800 bg-slate-900/60 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-indigo-400">{task.id}</span>
                  <span className="text-[10px] font-semibold text-indigo-300 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-800/40 capitalize">
                    {task.frequency}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-white line-clamp-1">{task.title}</h4>
                <p className="text-[11px] text-slate-300 line-clamp-1">{task.clientName}</p>

                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-700/50">
                  <span>Due: <strong className="text-slate-200">{task.scheduledDate}</strong></span>
                  <span className="text-emerald-400 font-medium">Checklist: {completedCount}/{task.checklist.length}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Task & Checklist Workbench (7 Cols) */}
        {selectedTask ? (
          <div className="lg:col-span-7 rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-xs font-bold text-indigo-400">{selectedTask.id}</span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300 capitalize">
                    {selectedTask.service}
                  </span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded uppercase ${
                    selectedTask.status === 'completed' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-blue-500/20 text-blue-300'
                  }`}>
                    {selectedTask.status}
                  </span>
                </div>
                <h2 className="text-base font-bold text-white mt-1">{selectedTask.title}</h2>
              </div>

              {selectedTask.status !== 'completed' && (
                <button
                  onClick={() => handleCompleteTask(selectedTask)}
                  className="flex items-center space-x-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors shadow-md cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Mark Complete</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-800/50 p-3 rounded-2xl border border-slate-700/60">
              <div>
                <span className="text-slate-400 block text-[11px]">Client Site:</span>
                <strong className="text-white">{selectedTask.clientName}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Assigned Specialist:</span>
                <strong className="text-cyan-400">{selectedTask.assignedTechnicianName || 'Unassigned'}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Inspection Date:</span>
                <strong className="text-slate-200">{selectedTask.scheduledDate}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Next Cycle Due:</span>
                <strong className="text-emerald-400">{selectedTask.nextDueDate}</strong>
              </div>
            </div>

            {/* Checklist items */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white flex items-center space-x-1.5">
                <FileCheck className="h-4 w-4 text-emerald-400" />
                <span>Field Maintenance Inspection Checklist</span>
              </h4>

              <div className="space-y-2">
                {selectedTask.checklist.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleToggleChecklist(selectedTask, idx)}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center space-x-3 ${
                      item.completed
                        ? 'border-emerald-500/40 bg-emerald-950/20 text-slate-200'
                        : 'border-slate-800 bg-slate-800/40 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        item.completed ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-slate-600 bg-slate-800'
                      }`}
                    >
                      {item.completed && <CheckCircle2 className="h-3.5 w-3.5" />}
                    </div>
                    <span className={`text-xs ${item.completed ? 'line-through text-slate-400' : ''}`}>
                      {item.item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-7 p-12 text-center text-xs text-slate-400 rounded-3xl border border-slate-800 bg-slate-900/40">
            Select a maintenance routine.
          </div>
        )}
      </div>

      {/* Create Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Create Preventive Maintenance Routine</h3>
              <button onClick={() => setIsCreateModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Target Client Organization</label>
                <select
                  value={newTaskForm.clientId}
                  onChange={e => setNewTaskForm({ ...newTaskForm, clientId: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-indigo-500"
                >
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>{c.companyName}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Maintenance Title</label>
                <input
                  type="text"
                  required
                  value={newTaskForm.title}
                  onChange={e => setNewTaskForm({ ...newTaskForm, title: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Discipline</label>
                  <select
                    value={newTaskForm.service}
                    onChange={e => setNewTaskForm({ ...newTaskForm, service: e.target.value as any })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-indigo-500"
                  >
                    <option value="CCTV">CCTV Surveillance</option>
                    <option value="PBX">PBX / VoIP</option>
                    <option value="Network">Networking & Wi-Fi</option>
                    <option value="Internet">Internet Service</option>
                    <option value="Access Control">Access Control</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Frequency</label>
                  <select
                    value={newTaskForm.frequency}
                    onChange={e => setNewTaskForm({ ...newTaskForm, frequency: e.target.value as any })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-indigo-500"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly (3 Months)</option>
                    <option value="semi_annual">Semi-Annual (6 Months)</option>
                    <option value="annual">Annual (12 Months)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Scheduled Date</label>
                  <input
                    type="date"
                    value={newTaskForm.scheduledDate}
                    onChange={e => setNewTaskForm({ ...newTaskForm, scheduledDate: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Assigned Specialist</label>
                  <select
                    value={newTaskForm.assignedTechnicianId}
                    onChange={e => setNewTaskForm({ ...newTaskForm, assignedTechnicianId: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-indigo-500"
                  >
                    {technicians.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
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
                  className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white hover:bg-indigo-500 shadow-md cursor-pointer"
                >
                  Schedule Routine
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
