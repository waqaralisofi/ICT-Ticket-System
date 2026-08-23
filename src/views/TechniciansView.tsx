import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Wrench,
  Plus,
  Search,
  Star,
  Clock,
  CheckCircle2,
  AlertTriangle,
  UserCheck,
  Shield,
  Layers,
  Edit2
} from 'lucide-react';
import { Technician } from '../types';

export const TechniciansView: React.FC = () => {
  const { technicians, createTechnician, updateTechnician } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [newTechForm, setNewTechForm] = useState({
    name: '',
    email: '',
    mobile: '+966 5',
    department: 'Surveillance & Network Engineering',
    jobTitle: 'Senior Field Specialist',
    skills: ['CCTV', 'Hikvision', 'Dahua', 'Network', 'MikroTik'],
    status: 'active' as const,
    currentAvailability: 'available' as const,
    maxConcurrentTickets: 4,
    currentActiveTickets: 0,
    workingHours: '08:00 AM - 04:00 PM KSA'
  });

  const [skillInput, setSkillInput] = useState('');

  const filteredTechs = technicians.filter(t =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleAddSkill = () => {
    if (!skillInput.trim()) return;
    if (!newTechForm.skills.includes(skillInput.trim())) {
      setNewTechForm({ ...newTechForm, skills: [...newTechForm.skills, skillInput.trim()] });
    }
    setSkillInput('');
  };

  const handleRemoveSkill = (skill: string) => {
    setNewTechForm({ ...newTechForm, skills: newTechForm.skills.filter(s => s !== skill) });
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createTechnician(newTechForm);
    setIsCreateModalOpen(false);
  };

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Wrench className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Technicians Roster & Skill Matrix</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Manage field specialists, skills certifications, working hours, and concurrent dispatch limits.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center space-x-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-950/40 cursor-pointer w-fit"
        >
          <Plus className="h-4 w-4" />
          <span>Add Technician Profile</span>
        </button>
      </div>

      {/* Technicians Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTechs.map(tech => {
          const workloadPct = Math.round((tech.currentActiveTickets / tech.maxConcurrentTickets) * 100);

          return (
            <div
              key={tech.id}
              className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 space-y-4 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={tech.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                      alt={tech.name}
                      className="h-12 w-12 rounded-2xl border border-slate-700 object-cover"
                    />
                    <div>
                      <h3 className="font-bold text-white text-sm">{tech.name}</h3>
                      <p className="text-[11px] text-slate-400">{tech.jobTitle}</p>
                    </div>
                  </div>

                  <span
                    className={`rounded-xl px-2 py-0.5 text-[10px] font-semibold capitalize border ${
                      tech.currentAvailability === 'available'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : tech.currentAvailability === 'busy'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : 'bg-slate-700 text-slate-300 border-slate-600'
                    }`}
                  >
                    {tech.currentAvailability.replace('_', ' ')}
                  </span>
                </div>

                {/* Rating & Department */}
                <div className="mt-3 flex items-center justify-between text-xs text-slate-300">
                  <span className="flex items-center text-amber-400 font-semibold">
                    <Star className="h-3.5 w-3.5 fill-amber-400 mr-1" /> {tech.rating} Rating
                  </span>
                  <span className="text-slate-400 text-[11px]">{tech.department.split('&')[0]}</span>
                </div>

                {/* Workload Capacity Bar */}
                <div className="mt-3 space-y-1 bg-slate-800/60 p-3 rounded-2xl border border-slate-700/60">
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span>Workload Capacity</span>
                    <span className="font-mono text-slate-200">{tech.currentActiveTickets} / {tech.maxConcurrentTickets} Tickets</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-700 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        workloadPct > 80 ? 'bg-rose-500' : workloadPct > 50 ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${workloadPct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[9px] text-slate-400 pt-1">
                    <span>{tech.workingHours}</span>
                    <span>{tech.completedTicketsCount} jobs completed</span>
                  </div>
                </div>

                {/* Skills Tags */}
                <div className="mt-3">
                  <span className="text-[10px] text-slate-400 block mb-1 font-semibold">Certified Skills</span>
                  <div className="flex flex-wrap gap-1">
                    {tech.skills.map(skill => (
                      <span key={skill} className="rounded-lg bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-cyan-300 border border-slate-700">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Status Change */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-[10px] text-slate-400">{tech.mobile}</span>
                <button
                  onClick={() => updateTechnician(tech.id, {
                    currentAvailability: tech.currentAvailability === 'available' ? 'busy' : 'available'
                  })}
                  className="text-[11px] text-emerald-400 hover:underline cursor-pointer font-medium"
                >
                  Toggle Availability
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Technician Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Create Specialist Profile</h3>
              <button onClick={() => setIsCreateModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Technician Full Name</label>
                <input
                  type="text"
                  required
                  value={newTechForm.name}
                  onChange={e => setNewTechForm({ ...newTechForm, name: e.target.value })}
                  placeholder="e.g. Tariq Al-Ghamdi"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Mobile (+966 KSA)</label>
                  <input
                    type="text"
                    required
                    value={newTechForm.mobile}
                    onChange={e => setNewTechForm({ ...newTechForm, mobile: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Job Title</label>
                  <input
                    type="text"
                    required
                    value={newTechForm.jobTitle}
                    onChange={e => setNewTechForm({ ...newTechForm, jobTitle: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Max Concurrent Tickets</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={newTechForm.maxConcurrentTickets}
                    onChange={e => setNewTechForm({ ...newTechForm, maxConcurrentTickets: Number(e.target.value) })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Working Hours (KSA)</label>
                  <input
                    type="text"
                    value={newTechForm.workingHours}
                    onChange={e => setNewTechForm({ ...newTechForm, workingHours: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Skills Tags input */}
              <div>
                <label className="block text-slate-400 font-medium mb-1">Skills & Brand Specializations</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={skillInput}
                    onChange={e => setSkillInput(e.target.value)}
                    placeholder="e.g. Yeastar, Cisco, Fortinet, UniFi..."
                    className="flex-1 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="rounded-xl bg-slate-700 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-600"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {newTechForm.skills.map(s => (
                    <span key={s} className="rounded-lg bg-emerald-950/60 border border-emerald-500/40 px-2 py-1 text-[11px] text-emerald-300 flex items-center space-x-1">
                      <span>{s}</span>
                      <button type="button" onClick={() => handleRemoveSkill(s)} className="text-emerald-400 hover:text-white ml-1">✕</button>
                    </span>
                  ))}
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
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-500 shadow-md cursor-pointer"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
