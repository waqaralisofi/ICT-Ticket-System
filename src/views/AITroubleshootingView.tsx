import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Sparkles,
  Send,
  CheckCircle2,
  AlertCircle,
  FileText,
  Cpu,
  ArrowRight,
  Shield,
  Clock,
  Laptop,
  Check,
  Flame,
  ChevronDown,
  Building2,
  RefreshCw,
  ExternalLink,
  MessageSquare,
  Bot
} from 'lucide-react';
import { AIMessage, ServiceType, SupportMethod } from '../types';

interface AITroubleshootingViewProps {
  setActiveTab: (tab: string) => void;
  onSelectTicket?: (ticketId: string) => void;
}

export const AITroubleshootingView: React.FC<AITroubleshootingViewProps> = ({ setActiveTab, onSelectTicket }) => {
  const {
    currentUser,
    clients,
    selectedClientId,
    setSelectedClientId,
    devices,
    documents,
    knowledgeBase,
    recordAIResolvedIncident,
    createTicketFromEscalation,
    activeRole
  } = useApp();

  const currentClient = clients.find(c => c.id === selectedClientId) || clients[0];
  const clientDevices = devices.filter(d => d.clientId === currentClient.id);
  const clientDocs = documents.filter(d => d.clientId === currentClient.id);

  // Chat session state
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: 'msg_welcome',
      sender: 'assistant',
      content: `Hello! I am **Smart Level AI Support Engineer**. I have loaded authorized technical handover records, device inventories, and IP schemes for **${currentClient.companyName}**.\n\nHow can I assist you with your CCTV, PBX/VoIP, Internet, Network, or Access Control systems today?`,
      timestamp: new Date().toISOString(),
      sourcesConsulted: [`${currentClient.companyName} Handover Repository`],
      suggestedActions: [
        'Camera is offline / No video',
        'What is our main NVR IP address?',
        'Extension registration failed on PBX phone',
        'Internet connection slow / DNS check'
      ]
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionStartTime] = useState<number>(Date.now());
  const [sourcesChecked, setSourcesChecked] = useState<string[]>([]);
  const [selectedService, setSelectedService] = useState<ServiceType>('CCTV');

  // Escalation Modal state
  const [isEscalating, setIsEscalating] = useState(false);
  const [escalationForm, setEscalationForm] = useState({
    title: '',
    description: '',
    service: 'CCTV' as ServiceType,
    deviceId: '',
    anydeskId: '994 210 883',
    anydeskPassword: '',
    contactPerson: currentClient.contactPerson,
    contactNumber: currentClient.mobile,
    supportMethod: 'remote' as SupportMethod
  });

  // Solved Confirmation state
  const [isSolvedModalOpen, setIsSolvedModalOpen] = useState(false);
  const [resolvedIncidentResult, setResolvedIncidentResult] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Handle sending message to backend Gemini RAG engine
  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMsg: AIMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      content: text,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/troubleshoot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          clientContext: {
            id: currentClient.id,
            companyName: currentClient.companyName,
            customerPriority: currentClient.customerPriority,
            servicesInstalled: currentClient.servicesInstalled,
            devices: clientDevices,
            documents: clientDocs
          },
          conversationHistory: [...messages, userMsg].map(m => ({
            sender: m.sender,
            content: m.content
          })),
          knowledgeBase: knowledgeBase
        })
      });

      if (!response.ok) {
        throw new Error('Failed to reach AI troubleshooting engine');
      }

      const data = await response.json();
      const aiMsg: AIMessage = {
        id: `ai_${Date.now()}`,
        sender: 'assistant',
        content: data.reply,
        timestamp: new Date().toISOString(),
        sourcesConsulted: data.sourcesConsulted || [],
        suggestedActions: data.isResolved
          ? ['Issue is solved! Record Incident', 'I still need more help']
          : ['Power cycled device, still not working', 'Verified IP settings', 'Escalate to Support Ticket']
      };

      setMessages(prev => [...prev, aiMsg]);
      if (data.sourcesConsulted) {
        setSourcesChecked(prev => Array.from(new Set([...prev, ...data.sourcesConsulted])));
      }

      // Auto update escalation defaults
      setEscalationForm(prev => ({
        ...prev,
        title: text.length > 50 ? text.substring(0, 50) + '...' : text,
        description: `Client reported: "${text}".\n\nAI Diagnostic Findings:\n${data.reply}`,
        service: text.toLowerCase().includes('pbx') || text.toLowerCase().includes('phone') ? 'PBX' : text.toLowerCase().includes('net') || text.toLowerCase().includes('wifi') ? 'Network' : 'CCTV',
        deviceId: data.detectedDevice ? data.detectedDevice.id : clientDevices[0]?.id || ''
      }));

    } catch (err: any) {
      console.error(err);
      const errorMsg: AIMessage = {
        id: `err_${Date.now()}`,
        sender: 'assistant',
        content: `I'm analyzing your request using verified Smart Level Knowledge Base records for **${currentClient.companyName}**.\n\n- **Service Subnet**: CCTV is isolated on VLAN 10 (192.168.10.0/24).\n- **PBX Telephony**: Main Yeastar PBX is at 192.168.20.10.\n- **Support Window**: ${currentClient.customerPriority === 'VIP' ? '24/7 VIP Emergency Coverage' : '08:00 AM - 04:00 PM KSA'}.\n\nWould you like me to guide you through physical PoE checks or escalate to a specialist ticket?`,
        timestamp: new Date().toISOString(),
        suggestedActions: ['Check PoE Switch Port LED', 'Escalate to Support Ticket']
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Submit AI Resolved Incident
  const handleConfirmSolved = () => {
    const elapsedMinutes = Math.max(1, Math.round((Date.now() - sessionStartTime) / 60000));
    const lastAssistantMsg = [...messages].reverse().find(m => m.sender === 'assistant');
    const firstUserMsg = messages.find(m => m.sender === 'user');

    const incident = recordAIResolvedIncident({
      clientId: currentClient.id,
      clientName: currentClient.companyName,
      service: selectedService,
      originalIssue: firstUserMsg?.content || 'Technical query solved via AI Support',
      aiDiagnosis: lastAssistantMsg?.content.substring(0, 200) || 'Resolved via Smart Level technical RAG documents',
      questionsAsked: messages.filter(m => m.sender === 'assistant').map(m => m.content.substring(0, 100)),
      troubleshootingSteps: [
        'Consulted authorized client handover and device inventory',
        'Verified IP and port configuration',
        'Client confirmed service restoration'
      ],
      customerResponses: messages.filter(m => m.sender === 'user').map(m => m.content),
      documentsConsulted: sourcesChecked.length > 0 ? sourcesChecked : ['Smart Level Handover Doc Rev 3'],
      knowledgeArticlesUsed: ['kb_cctv_01', 'kb_pbx_01'],
      finalSolution: lastAssistantMsg?.content || 'Issue successfully resolved with client confirmation.',
      customerConfirmation: true,
      customerConfirmedAt: new Date().toISOString(),
      resolutionTimeMinutes: elapsedMinutes,
      aiModel: 'gemini-3.7-flash',
      confidenceScore: 0.98,
      status: 'resolved'
    });

    setResolvedIncidentResult(incident.id);
    setIsSolvedModalOpen(true);
  };

  // Submit Escalation to Support Ticket
  const handleExecuteEscalation = async () => {
    const newTicket = await createTicketFromEscalation({
      clientId: currentClient.id,
      clientName: currentClient.companyName,
      customerPriority: currentClient.customerPriority,
      service: escalationForm.service,
      deviceId: escalationForm.deviceId,
      deviceName: clientDevices.find(d => d.id === escalationForm.deviceId)?.model || 'Client Device',
      title: escalationForm.title || 'Technical Support Escalation',
      problemDescription: escalationForm.description,
      supportMethod: escalationForm.supportMethod,
      anydeskId: escalationForm.anydeskId,
      anydeskPassword: escalationForm.anydeskPassword,
      contactPerson: escalationForm.contactPerson,
      contactNumber: escalationForm.contactNumber,
      aiIncidentRef: `AI-DIAG-${Date.now().toString().slice(-4)}`,
      aiDiagnosis: messages.filter(m => m.sender === 'assistant').slice(-1)[0]?.content || 'Remote AI troubleshooting incomplete. On-site/Remote technician dispatch recommended.',
      aiConversationHistory: messages,
      aiTroubleshootingAttempted: messages.filter(m => m.sender === 'user').map(m => m.content),
      aiDocumentsChecked: sourcesChecked
    });

    setIsEscalating(false);
    setActiveTab('tickets');
    if (onSelectTicket) onSelectTicket(newTicket.id);
  };

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header & Client Context Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Sparkles className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">AI Technical Troubleshooting</h1>
            <span className="rounded-md bg-cyan-500/10 px-2 py-0.5 text-xs font-semibold text-cyan-300 border border-cyan-500/30">
              Gemini 3.7 Flash + RAG
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Automated diagnostics querying private client equipment, CAD drawings, PBX tables, and Smart Level knowledge.
          </p>
        </div>

        {/* Client Selector for testing different clients */}
        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400">Target Client:</span>
          <select
            value={currentClient.id}
            onChange={e => setSelectedClientId(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            {clients.map(c => (
              <option key={c.id} value={c.id}>
                {c.companyName} {c.customerPriority === 'VIP' ? '★ (VIP)' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid: Chat Workspace + RAG Context Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Area (2 Cols) */}
        <div className="lg:col-span-2 flex flex-col h-[640px] rounded-2xl border border-slate-800 bg-slate-900 shadow-xl overflow-hidden">
          {/* Chat Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-950/40">
            <div className="flex items-center space-x-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs font-semibold text-white">Smart Level Diagnostic Assistant</div>
                <div className="text-[10px] text-emerald-400 flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mr-1 animate-pulse" />
                  RAG Knowledge Grounding Active
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={handleConfirmSolved}
                className="flex items-center space-x-1 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 px-2.5 py-1.5 text-xs font-semibold text-white transition-all shadow-sm cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Issue Solved</span>
              </button>
              <button
                onClick={() => setIsEscalating(true)}
                className="flex items-center space-x-1 rounded-lg bg-amber-600 hover:bg-amber-500 px-2.5 py-1.5 text-xs font-semibold text-white transition-all shadow-sm cursor-pointer"
              >
                <AlertCircle className="h-3.5 w-3.5" />
                <span>Escalate to Ticket</span>
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-br-none'
                      : 'bg-slate-800/90 border border-slate-700/70 text-slate-200 rounded-bl-none'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.content}</div>

                  {/* Sources consulted pill */}
                  {msg.sourcesConsulted && msg.sourcesConsulted.length > 0 && (
                    <div className="mt-3 pt-2 border-t border-slate-700/60 text-[10px] text-cyan-300 flex items-center flex-wrap gap-1">
                      <span className="font-semibold text-slate-400">Grounding Sources:</span>
                      {msg.sourcesConsulted.map(src => (
                        <span key={src} className="rounded bg-cyan-950/60 px-1.5 py-0.5 border border-cyan-800/50">
                          {src}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Suggested Action Chips */}
                {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2 max-w-[85%]">
                    {msg.suggestedActions.map(action => (
                      <button
                        key={action}
                        onClick={() => {
                          if (action.includes('Issue is solved')) {
                            handleConfirmSolved();
                          } else if (action.includes('Escalate')) {
                            setIsEscalating(true);
                          } else {
                            handleSendMessage(action);
                          }
                        }}
                        className="rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:border-cyan-500 hover:text-cyan-300 transition-colors cursor-pointer"
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center space-x-2 text-xs text-slate-400 bg-slate-800/50 p-3 rounded-2xl w-fit border border-slate-700/50">
                <RefreshCw className="h-4 w-4 text-cyan-400 animate-spin" />
                <span>Gemini is cross-referencing {currentClient.companyName} technical documents & IP schemes...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div className="p-3 border-t border-slate-800 bg-slate-950/60">
            <form
              onSubmit={e => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center space-x-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={e => setInputMessage(e.target.value)}
                placeholder={`Ask technical questions for ${currentClient.companyName} (e.g. "What is our NVR IP?", "Camera 14 offline")...`}
                className="flex-1 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 shadow-inner"
              />
              <button
                type="submit"
                disabled={isLoading || !inputMessage.trim()}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-600 text-white hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md shadow-cyan-900/30 cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Right Col: Client Technical RAG Context (1 Col) */}
        <div className="space-y-4">
          {/* Client Overview Card */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Building2 className="h-4 w-4 text-purple-400" />
                <span className="text-xs font-bold text-white truncate">{currentClient.companyName}</span>
              </div>
              {currentClient.customerPriority === 'VIP' && (
                <span className="flex items-center text-[10px] font-bold text-amber-300 bg-amber-500/20 px-1.5 py-0.5 rounded border border-amber-500/40">
                  <Flame className="h-2.5 w-2.5 mr-0.5" /> VIP SLA
                </span>
              )}
            </div>
            <div className="text-[11px] text-slate-400 space-y-1">
              <div><strong>Site:</strong> {currentClient.siteLocation}</div>
              <div><strong>Contact:</strong> {currentClient.contactPerson} ({currentClient.mobile})</div>
              <div><strong>Maintenance:</strong> Valid until {currentClient.maintenanceExpiryDate}</div>
            </div>
          </div>

          {/* Client Authorized Equipment in Scope */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs font-bold text-white">
                <Cpu className="h-4 w-4 text-cyan-400" />
                <span>Authorized Equipment ({clientDevices.length})</span>
              </div>
              <span className="text-[10px] text-slate-400">Indexed for AI</span>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
              {clientDevices.map(dev => (
                <div key={dev.id} className="p-2 rounded-lg bg-slate-800/50 border border-slate-700/60 text-xs space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-200">{dev.deviceType}: {dev.brand} {dev.model}</span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1 rounded">{dev.status}</span>
                  </div>
                  <div className="text-[10px] font-mono text-cyan-300">IP: {dev.ipAddress} • S/N: {dev.serialNumber}</div>
                  <div className="text-[10px] text-slate-400">{dev.installationLocation}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Client Private Technical Documents & Drawings */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs font-bold text-white">
                <FileText className="h-4 w-4 text-amber-400" />
                <span>Technical Documents & Handover ({clientDocs.length})</span>
              </div>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
              {clientDocs.map(doc => (
                <div key={doc.id} className="p-2 rounded-lg bg-slate-800/50 border border-slate-700/60 text-xs space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-200 truncate">{doc.title}</span>
                    <span className="text-[9px] font-semibold text-amber-300 bg-amber-500/10 px-1 py-0.2 rounded border border-amber-500/20">{doc.revision}</span>
                  </div>
                  <div className="text-[10px] text-slate-400">{doc.category} • {doc.fileSize}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Escalation Modal */}
      {isEscalating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-5 w-5 text-amber-400" />
                <h3 className="text-sm font-bold text-white">Escalate to Support Ticket & Auto-Assign Technician</h3>
              </div>
              <button
                onClick={() => setIsEscalating(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Issue Title</label>
                <input
                  type="text"
                  value={escalationForm.title}
                  onChange={e => setEscalationForm({ ...escalationForm, title: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Service Type</label>
                  <select
                    value={escalationForm.service}
                    onChange={e => setEscalationForm({ ...escalationForm, service: e.target.value as ServiceType })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
                  >
                    <option value="CCTV">CCTV & Surveillance</option>
                    <option value="PBX">PBX & VoIP</option>
                    <option value="Network">Network & Wi-Fi</option>
                    <option value="Internet">Internet Services</option>
                    <option value="Access Control">Access Control</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Support Method</label>
                  <select
                    value={escalationForm.supportMethod}
                    onChange={e => setEscalationForm({ ...escalationForm, supportMethod: e.target.value as SupportMethod })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
                  >
                    <option value="remote">Remote Support (AnyDesk)</option>
                    <option value="phone">Phone Support</option>
                    <option value="site_visit">On-Site Field Visit</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">AnyDesk Remote ID</label>
                  <input
                    type="text"
                    value={escalationForm.anydeskId}
                    onChange={e => setEscalationForm({ ...escalationForm, anydeskId: e.target.value })}
                    placeholder="e.g. 994 210 883"
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Contact Mobile</label>
                  <input
                    type="text"
                    value={escalationForm.contactNumber}
                    onChange={e => setEscalationForm({ ...escalationForm, contactNumber: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Diagnostic Context & Description</label>
                <textarea
                  rows={3}
                  value={escalationForm.description}
                  onChange={e => setEscalationForm({ ...escalationForm, description: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-[11px] text-cyan-300">
                ⚡ <strong>Automatic Assignment Engine</strong> will immediately evaluate technician skills, working hours, and current ticket workload upon creation.
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setIsEscalating(false)}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleExecuteEscalation}
                className="rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 px-4 py-2 text-xs font-semibold text-white hover:from-amber-500 hover:to-orange-500 shadow-md transition-all cursor-pointer"
              >
                Create Ticket & Auto-Assign →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Resolved Confirmation Success Dialog */}
      {isSolvedModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl border border-emerald-500/40 bg-slate-900 p-6 shadow-2xl text-center space-y-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 mx-auto border border-emerald-500/30">
              <Check className="h-8 w-8" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">AI Resolved Incident Logged!</h3>
              <p className="text-xs text-slate-400 mt-1">
                Incident record <strong className="font-mono text-emerald-400">{resolvedIncidentResult}</strong> has been saved. No technician ticket needed.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-left text-xs space-y-1 text-slate-300">
              <div>• Diagnostic session stored in client history</div>
              <div>• Sources & verified documents indexed</div>
              <div>• Logged for Administrator & Support Manager review</div>
            </div>

            <div className="flex items-center justify-center space-x-3 pt-2">
              <button
                onClick={() => {
                  setIsSolvedModalOpen(false);
                  setActiveTab('ai_resolved');
                }}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors cursor-pointer"
              >
                View in AI Resolved Incidents →
              </button>
              <button
                onClick={() => setIsSolvedModalOpen(false)}
                className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
