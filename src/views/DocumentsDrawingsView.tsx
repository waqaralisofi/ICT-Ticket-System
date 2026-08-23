import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FileText,
  Upload,
  Search,
  Filter,
  Eye,
  Trash2,
  Building2,
  FileBadge,
  Layers,
  Sparkles,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { ClientDocument, DocumentCategory } from '../types';

export const DocumentsDrawingsView: React.FC = () => {
  const { documents, clients, uploadDocument, deleteDocument, activeRole } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedDoc, setSelectedDoc] = useState<ClientDocument | null>(documents[0] || null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const [newDocForm, setNewDocForm] = useState({
    clientId: clients[0]?.id || '',
    title: '',
    category: 'handover_document' as DocumentCategory,
    fileName: 'SmartLevel_Handover_Rev3.pdf',
    fileType: 'PDF' as const,
    fileSize: '4.8 MB',
    revision: 'Rev 1',
    description: '',
    contentSnippet: ''
  });

  const filteredDocs = documents.filter(d => {
    const matchesSearch =
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (d.contentSnippet && d.contentSnippet.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCat = categoryFilter === 'all' || d.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = uploadDocument(newDocForm);
    setSelectedDoc(created);
    setIsUploadModalOpen(false);
  };

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <FileText className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Technical Documents & Blueprints Repository</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Official handover documentation, CAD blueprints, PBX extension directories, and IP schemes used by Gemini AI.
          </p>
        </div>

        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="flex items-center space-x-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-500 transition-all shadow-lg shadow-amber-950/40 cursor-pointer w-fit"
        >
          <Upload className="h-4 w-4" />
          <span>Upload Document / Drawing</span>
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
            placeholder="Search document title, contents, IP scheme snippet..."
            className="w-full rounded-xl border border-slate-700 bg-slate-800/80 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 focus:outline-none focus:border-amber-500"
          >
            <option value="all">All Document Categories</option>
            <option value="handover_document">Handover Documents</option>
            <option value="cctv_drawing">CCTV Schematics & Drawings</option>
            <option value="network_diagram">Network Topology & VLAN Diagrams</option>
            <option value="pbx_extension_directory">PBX Extension Directories</option>
            <option value="ip_scheme">IP & Subnet Allocation Schemes</option>
            <option value="contract">Maintenance Contracts & SLA</option>
          </select>
        </div>
      </div>

      {/* Main Grid: Documents List + Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List (5 Cols) */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[700px] overflow-y-auto custom-scrollbar pr-1">
          {filteredDocs.map(doc => {
            const isSelected = selectedDoc?.id === doc.id;
            const client = clients.find(c => c.id === doc.clientId);

            return (
              <div
                key={doc.id}
                onClick={() => setSelectedDoc(doc)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                  isSelected
                    ? 'border-amber-500 bg-slate-800/95 shadow-lg shadow-amber-950/20'
                    : 'border-slate-800 bg-slate-900/60 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-xs truncate max-w-[220px]">{doc.title}</span>
                  <span className="text-[9px] font-mono font-bold text-amber-300 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/30">
                    {doc.revision}
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 line-clamp-1">{doc.description}</p>

                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-700/50">
                  <span className="truncate max-w-[160px]">{client?.companyName}</span>
                  <span className="font-mono text-cyan-400">{doc.fileType} • {doc.fileSize}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Viewer & RAG Inspector (7 Cols) */}
        {selectedDoc ? (
          <div className="lg:col-span-7 rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-xs font-bold text-amber-400">{selectedDoc.fileType}</span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300 capitalize">
                    {selectedDoc.category.replace(/_/g, ' ')}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{selectedDoc.revision}</span>
                </div>
                <h2 className="text-base font-bold text-white mt-1">{selectedDoc.title}</h2>
              </div>

              {activeRole === 'super_admin' && (
                <button
                  onClick={() => deleteDocument(selectedDoc.id)}
                  className="text-slate-400 hover:text-rose-400 p-2 rounded-xl border border-slate-800 bg-slate-800/60"
                  title="Delete Document"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Description */}
            <div className="text-xs text-slate-300">
              <strong>Overview: </strong> {selectedDoc.description}
            </div>

            {/* Content / RAG Vector Representation */}
            {selectedDoc.contentSnippet ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-cyan-300">
                  <span className="flex items-center">
                    <Sparkles className="h-4 w-4 text-cyan-400 mr-1.5" /> Indexed Knowledge Content for AI Assistant
                  </span>
                  <span className="text-[10px] text-slate-400">Grounding Source Active</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto custom-scrollbar">
                  {selectedDoc.contentSnippet}
                </div>
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-slate-950/60 border border-slate-800 text-center text-slate-400 text-xs font-mono">
                [CAD Drawing / DWG Blueprint Schematic Binary: {selectedDoc.fileName}]
              </div>
            )}

            <div className="p-3 rounded-2xl bg-slate-800/40 border border-slate-700 flex items-center justify-between text-xs text-slate-400">
              <span>File: <strong className="text-white font-mono">{selectedDoc.fileName}</strong> ({selectedDoc.fileSize})</span>
              <span>Uploaded: {selectedDoc.uploadedAt}</span>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-7 p-12 text-center text-xs text-slate-400 rounded-3xl border border-slate-800 bg-slate-900/40">
            Select a document to inspect.
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Upload Handover Asset / Drawing</h3>
              <button onClick={() => setIsUploadModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Target Client Organization</label>
                <select
                  value={newDocForm.clientId}
                  onChange={e => setNewDocForm({ ...newDocForm, clientId: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-amber-500"
                >
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>{c.companyName}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Document Title</label>
                <input
                  type="text"
                  required
                  value={newDocForm.title}
                  onChange={e => setNewDocForm({ ...newDocForm, title: e.target.value })}
                  placeholder="e.g. Final CCTV Handover & Port Allocation"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Category</label>
                  <select
                    value={newDocForm.category}
                    onChange={e => setNewDocForm({ ...newDocForm, category: e.target.value as any })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-amber-500"
                  >
                    <option value="handover_document">Handover Document</option>
                    <option value="cctv_drawing">CCTV Schematics</option>
                    <option value="network_diagram">Network Diagram</option>
                    <option value="pbx_extension_directory">PBX Extension Directory</option>
                    <option value="ip_scheme">IP & Subnet Scheme</option>
                    <option value="contract">Maintenance Contract</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Revision Tag</label>
                  <input
                    type="text"
                    value={newDocForm.revision}
                    onChange={e => setNewDocForm({ ...newDocForm, revision: e.target.value })}
                    placeholder="e.g. Rev 3"
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Indexed Knowledge Text (For Gemini RAG)</label>
                <textarea
                  rows={4}
                  value={newDocForm.contentSnippet}
                  onChange={e => setNewDocForm({ ...newDocForm, contentSnippet: e.target.value })}
                  placeholder="Paste IPs, extension lists, switch port mappings, or config notes..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white font-mono text-xs focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-amber-600 px-5 py-2 text-xs font-semibold text-white hover:bg-amber-500 shadow-md cursor-pointer"
                >
                  Save & Index
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
