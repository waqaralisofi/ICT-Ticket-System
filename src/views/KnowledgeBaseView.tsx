import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  BookOpen,
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  ThumbsUp,
  Tag,
  Clock,
  Sparkles,
  ShieldCheck,
  Check
} from 'lucide-react';
import { KnowledgeBaseArticle, ServiceType } from '../types';

export const KnowledgeBaseView: React.FC = () => {
  const { kbArticles, createKBArticle, updateKBArticle, activeRole } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState<KnowledgeBaseArticle | null>(kbArticles[0] || null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [newArticleForm, setNewArticleForm] = useState({
    title: '',
    service: 'CCTV' as ServiceType,
    category: 'Hardware & Cabling',
    tags: ['CCTV', 'PoE', 'Hikvision'],
    symptoms: 'Camera goes offline at night when IR illuminators activate.',
    solutionSteps: '1. Check PoE power budget on the switch.\n2. Ensure distance does not exceed 100 meters on Cat6 cable.\n3. Measure voltage drop under active IR load.\n4. Replace port with 802.3at PoE+ (30W) output.',
    applicableModels: ['DS-2CD2143G2-I', 'IPC-HFW2431S']
  });

  const [tagInput, setTagInput] = useState('');

  const filteredArticles = kbArticles.filter(art => {
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.symptoms.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.solutionSteps.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesService = serviceFilter === 'all' || art.service === serviceFilter;
    return matchesSearch && matchesService;
  });

  const handleAddTag = () => {
    if (!tagInput.trim()) return;
    if (!newArticleForm.tags.includes(tagInput.trim())) {
      setNewArticleForm({ ...newArticleForm, tags: [...newArticleForm.tags, tagInput.trim()] });
    }
    setTagInput('');
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = createKBArticle({
      ...newArticleForm,
      isApproved: activeRole === 'super_admin' || activeRole === 'admin',
      viewCount: 1,
      helpfulVotes: 0
    });
    setSelectedArticle(created);
    setIsAddModalOpen(false);
  };

  const handleVoteHelpful = (artId: string) => {
    const art = kbArticles.find(a => a.id === artId);
    if (art) {
      updateKBArticle(artId, { helpfulVotes: art.helpfulVotes + 1 });
    }
  };

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/20 text-teal-400 border border-teal-500/30">
              <BookOpen className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Smart Level Knowledge Base & Standard SOPs</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Official engineering troubleshooting guides and SOPs powering Gemini AI autonomous diagnostics.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center space-x-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500 transition-all shadow-lg shadow-teal-950/40 cursor-pointer w-fit"
        >
          <Plus className="h-4 w-4" />
          <span>Publish Knowledge SOP</span>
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
            placeholder="Search symptoms, error codes, Hikvision/Yeastar models, steps..."
            className="w-full rounded-xl border border-slate-700 bg-slate-800/80 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-teal-500"
          />
        </div>

        <div>
          <select
            value={serviceFilter}
            onChange={e => setServiceFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 focus:outline-none focus:border-teal-500"
          >
            <option value="all">All Disciplines & Services</option>
            <option value="CCTV">CCTV & Video Surveillance</option>
            <option value="PBX">PBX / VoIP Telephony</option>
            <option value="Network">Networking & Wi-Fi</option>
            <option value="Internet">Internet Connectivity</option>
            <option value="Access Control">Access Control & Time Attendance</option>
          </select>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Articles List (5 Cols) */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[700px] overflow-y-auto custom-scrollbar pr-1">
          {filteredArticles.map(art => {
            const isSelected = selectedArticle?.id === art.id;

            return (
              <div
                key={art.id}
                onClick={() => setSelectedArticle(art)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                  isSelected
                    ? 'border-teal-500 bg-slate-800/95 shadow-lg shadow-teal-950/20'
                    : 'border-slate-800 bg-slate-900/60 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-teal-400">{art.id}</span>
                  <span className="text-[10px] font-semibold text-cyan-300 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40">
                    {art.service}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-white line-clamp-1">{art.title}</h4>
                <p className="text-[11px] text-slate-400 line-clamp-1">{art.symptoms}</p>

                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-700/50">
                  <span>{art.category}</span>
                  <span className="text-emerald-400 font-medium">{art.helpfulVotes} found helpful</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Article Viewer (7 Cols) */}
        {selectedArticle ? (
          <div className="lg:col-span-7 rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-xs font-bold text-teal-400">{selectedArticle.id}</span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
                    {selectedArticle.service}
                  </span>
                  {selectedArticle.isApproved ? (
                    <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      Approved SOP
                    </span>
                  ) : (
                    <span className="text-[10px] font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                      Draft Review
                    </span>
                  )}
                </div>
                <h2 className="text-base font-bold text-white mt-1">{selectedArticle.title}</h2>
              </div>

              <button
                onClick={() => handleVoteHelpful(selectedArticle.id)}
                className="flex items-center space-x-1.5 rounded-xl border border-teal-500/40 bg-teal-950/30 px-3 py-1.5 text-xs font-semibold text-teal-300 hover:bg-teal-900/50 transition-colors cursor-pointer"
              >
                <ThumbsUp className="h-3.5 w-3.5" />
                <span>Helpful ({selectedArticle.helpfulVotes})</span>
              </button>
            </div>

            {/* Symptoms */}
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1.5 text-xs">
              <span className="font-bold text-amber-300 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1.5" /> Reported Problem & Symptoms
              </span>
              <p className="text-slate-200 leading-relaxed">{selectedArticle.symptoms}</p>
            </div>

            {/* Solution Steps */}
            <div className="p-4 rounded-2xl bg-teal-950/20 border border-teal-500/30 space-y-2 text-xs">
              <span className="font-bold text-teal-300 flex items-center">
                <CheckCircle2 className="h-4 w-4 mr-1.5" /> Standard Step-by-Step Resolution SOP
              </span>
              <div className="text-slate-200 font-mono text-xs whitespace-pre-wrap leading-relaxed">
                {selectedArticle.solutionSteps}
              </div>
            </div>

            {/* Applicable Hardware Models */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300 block">Applicable Hardware Models:</span>
              <div className="flex flex-wrap gap-1.5">
                {selectedArticle.applicableModels.map(m => (
                  <span key={m} className="rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-mono text-cyan-300 border border-slate-700">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800">
              {selectedArticle.tags.map(tag => (
                <span key={tag} className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="lg:col-span-7 p-12 text-center text-xs text-slate-400 rounded-3xl border border-slate-800 bg-slate-900/40">
            Select an SOP article to view instructions.
          </div>
        )}
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Publish New Troubleshooting SOP</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Article Title</label>
                <input
                  type="text"
                  required
                  value={newArticleForm.title}
                  onChange={e => setNewArticleForm({ ...newArticleForm, title: e.target.value })}
                  placeholder="e.g. Yeastar PBX Trunk Registration Timeout Troubleshooting"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Service Discipline</label>
                  <select
                    value={newArticleForm.service}
                    onChange={e => setNewArticleForm({ ...newArticleForm, service: e.target.value as any })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-teal-500"
                  >
                    <option value="CCTV">CCTV Surveillance</option>
                    <option value="PBX">PBX / VoIP</option>
                    <option value="Network">Networking & Wi-Fi</option>
                    <option value="Internet">Internet Service</option>
                    <option value="Access Control">Access Control</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Category</label>
                  <input
                    type="text"
                    value={newArticleForm.category}
                    onChange={e => setNewArticleForm({ ...newArticleForm, category: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Issue Symptoms & Error Codes</label>
                <textarea
                  rows={2}
                  required
                  value={newArticleForm.symptoms}
                  onChange={e => setNewArticleForm({ ...newArticleForm, symptoms: e.target.value })}
                  placeholder="Explain what the user sees or what alarm is logged..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white text-xs focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Step-by-Step Resolution SOP</label>
                <textarea
                  rows={4}
                  required
                  value={newArticleForm.solutionSteps}
                  onChange={e => setNewArticleForm({ ...newArticleForm, solutionSteps: e.target.value })}
                  placeholder="1. Step one...\n2. Step two..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white font-mono text-xs focus:outline-none focus:border-teal-500"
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
                  className="rounded-xl bg-teal-600 px-5 py-2 text-xs font-semibold text-white hover:bg-teal-500 shadow-md cursor-pointer"
                >
                  Publish Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
