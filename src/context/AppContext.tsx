import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  User,
  UserRole,
  Technician,
  Client,
  DeviceRecord,
  ClientDocument,
  KnowledgeBaseArticle,
  AIResolvedIncident,
  Ticket,
  AppointmentSlot,
  PreventiveMaintenanceTask,
  SystemNotification,
  AuditLogEntry,
  SystemSettings,
  TicketStatus,
  SupportMethod
} from '../types';
import {
  INITIAL_USERS,
  INITIAL_TECHNICIANS,
  INITIAL_CLIENTS,
  INITIAL_DEVICES,
  INITIAL_DOCUMENTS,
  INITIAL_KNOWLEDGE_BASE,
  INITIAL_AI_RESOLVED_INCIDENTS,
  INITIAL_TICKETS,
  INITIAL_APPOINTMENTS,
  INITIAL_PREVENTIVE_TASKS,
  INITIAL_NOTIFICATIONS,
  INITIAL_AUDIT_LOGS,
  INITIAL_SETTINGS
} from '../data/seedData';

interface AppContextType {
  // Current active session
  currentUser: User;
  setCurrentUser: (user: User) => void;
  activeRole: UserRole;
  switchRole: (role: UserRole) => void;
  selectedClientId: string | null;
  setSelectedClientId: (id: string | null) => void;
  
  // System Data
  users: User[];
  technicians: Technician[];
  clients: Client[];
  devices: DeviceRecord[];
  documents: ClientDocument[];
  knowledgeBase: KnowledgeBaseArticle[];
  aiIncidents: AIResolvedIncident[];
  tickets: Ticket[];
  appointments: AppointmentSlot[];
  preventiveTasks: PreventiveMaintenanceTask[];
  notifications: SystemNotification[];
  auditLogs: AuditLogEntry[];
  settings: SystemSettings;
  
  // Core Actions
  createClient: (client: Omit<Client, 'id' | 'createdAt'>) => Client;
  updateClient: (id: string, updates: Partial<Client>) => void;
  createTechnician: (tech: Omit<Technician, 'id' | 'rating' | 'completedTicketsCount' | 'avgResolutionMinutes'>) => Technician;
  updateTechnician: (id: string, updates: Partial<Technician>) => void;
  createDevice: (device: Omit<DeviceRecord, 'id'>) => DeviceRecord;
  updateDevice: (id: string, updates: Partial<DeviceRecord>) => void;
  uploadDocument: (doc: Omit<ClientDocument, 'id' | 'uploadedAt'>) => ClientDocument;
  deleteDocument: (id: string) => void;
  
  // AI & Support Actions
  recordAIResolvedIncident: (incidentData: Omit<AIResolvedIncident, 'id' | 'createdAt'>) => AIResolvedIncident;
  createTicketFromEscalation: (ticketData: Partial<Ticket>) => Promise<Ticket>;
  reassignTechnician: (ticketId: string, newTechId: string, reason: string) => void;
  approveAssignment: (ticketId: string) => void;
  updateTicketStatus: (ticketId: string, status: TicketStatus, notes?: string) => void;
  addTicketNote: (ticketId: string, content: string, type: 'client_visible' | 'internal') => void;
  scheduleAppointment: (appointment: Omit<AppointmentSlot, 'id'>) => AppointmentSlot;
  
  // KB & Preventive
  saveKnowledgeArticle: (article: Omit<KnowledgeBaseArticle, 'id'>) => KnowledgeBaseArticle;
  approveKnowledgeArticle: (id: string) => void;
  updatePreventiveTaskStatus: (id: string, status: PreventiveMaintenanceTask['status'], checklistUpdates?: { item: string; completed: boolean }[]) => void;
  
  // Notifications & Audit
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addAuditLog: (action: string, entity: string, targetId: string, details: string, oldVal?: string, newVal?: string) => void;
  updateSettings: (newSettings: SystemSettings) => void;
  
  // Global search query
  globalSearchQuery: string;
  setGlobalSearchQuery: (query: string) => void;
  isGlobalSearchOpen: boolean;
  setIsGlobalSearchOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load state from seed data or localStorage
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USERS[0]); // Super Admin by default
  const [technicians, setTechnicians] = useState<Technician[]>(INITIAL_TECHNICIANS);
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [devices, setDevices] = useState<DeviceRecord[]>(INITIAL_DEVICES);
  const [documents, setDocuments] = useState<ClientDocument[]>(INITIAL_DOCUMENTS);
  const [knowledgeBase, setKnowledgeBase] = useState<KnowledgeBaseArticle[]>(INITIAL_KNOWLEDGE_BASE);
  const [aiIncidents, setAiIncidents] = useState<AIResolvedIncident[]>(INITIAL_AI_RESOLVED_INCIDENTS);
  const [tickets, setTickets] = useState<Ticket[]>(INITIAL_TICKETS);
  const [appointments, setAppointments] = useState<AppointmentSlot[]>(INITIAL_APPOINTMENTS);
  const [preventiveTasks, setPreventiveTasks] = useState<PreventiveMaintenanceTask[]>(INITIAL_PREVENTIVE_TASKS);
  const [notifications, setNotifications] = useState<SystemNotification[]>(INITIAL_NOTIFICATIONS);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [settings, setSettings] = useState<SystemSettings>(INITIAL_SETTINGS);

  const [selectedClientId, setSelectedClientId] = useState<string | null>('client_safwa');
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [isGlobalSearchOpen, setIsGlobalSearchOpen] = useState(false);

  // Helper for Audit Logging
  const addAuditLog = (
    action: string,
    entity: string,
    targetId: string,
    details: string,
    oldVal?: string,
    newVal?: string
  ) => {
    const newEntry: AuditLogEntry = {
      id: `aud_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      action,
      targetEntity: entity,
      targetId,
      details,
      oldValue: oldVal,
      newValue: newVal,
      ipAddress: '176.44.12.98 (KSA Riyadh)',
      timestamp: new Date().toISOString()
    };
    setAuditLogs(prev => [newEntry, ...prev]);
  };

  // Switch role seamlessly between Super Admin, Support Manager, Technician, Client
  const switchRole = (role: UserRole) => {
    let targetUser = users.find(u => u.role === role);
    if (!targetUser) {
      if (role === 'super_admin') targetUser = INITIAL_USERS[0];
      else if (role === 'admin') targetUser = INITIAL_USERS[1];
      else if (role === 'technician') targetUser = INITIAL_USERS[2];
      else if (role === 'client') targetUser = INITIAL_USERS[6];
      else targetUser = INITIAL_USERS[0];
    }
    setCurrentUser(targetUser!);
    addAuditLog('ROLE_SWITCH', 'UserSession', targetUser!.id, `Switched view mode to ${role.toUpperCase()} (${targetUser!.name})`);
  };

  // Client Management
  const createClient = (clientData: Omit<Client, 'id' | 'createdAt'>): Client => {
    const newId = `client_${Date.now()}`;
    const newClient: Client = {
      ...clientData,
      id: newId,
      createdAt: new Date().toISOString()
    };
    setClients(prev => [newClient, ...prev]);
    addAuditLog('CREATE_CLIENT', 'Client', newId, `Created new client record for ${newClient.companyName}`, undefined, newClient.companyName);
    return newClient;
  };

  const updateClient = (id: string, updates: Partial<Client>) => {
    setClients(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
    addAuditLog('UPDATE_CLIENT', 'Client', id, `Updated client record`);
  };

  // Technician Management
  const createTechnician = (techData: Omit<Technician, 'id' | 'rating' | 'completedTicketsCount' | 'avgResolutionMinutes'>): Technician => {
    const newId = `tech_${Date.now()}`;
    const newTech: Technician = {
      ...techData,
      id: newId,
      rating: 5.0,
      completedTicketsCount: 0,
      avgResolutionMinutes: 0
    };
    setTechnicians(prev => [...prev, newTech]);
    addAuditLog('CREATE_TECHNICIAN', 'Technician', newId, `Created technician profile for ${newTech.name} (${newTech.department})`);
    return newTech;
  };

  const updateTechnician = (id: string, updates: Partial<Technician>) => {
    setTechnicians(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
    addAuditLog('UPDATE_TECHNICIAN', 'Technician', id, `Updated technician settings`);
  };

  // Device Management
  const createDevice = (deviceData: Omit<DeviceRecord, 'id'>): DeviceRecord => {
    const newId = `dev_${Date.now()}`;
    const newDev: DeviceRecord = { ...deviceData, id: newId };
    setDevices(prev => [newDev, ...prev]);
    addAuditLog('CREATE_DEVICE', 'Device', newId, `Added device ${newDev.deviceType} (${newDev.brand} ${newDev.model}) to inventory`);
    return newDev;
  };

  const updateDevice = (id: string, updates: Partial<DeviceRecord>) => {
    setDevices(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
    addAuditLog('UPDATE_DEVICE', 'Device', id, `Updated device info`);
  };

  // Document Management
  const uploadDocument = (docData: Omit<ClientDocument, 'id' | 'uploadedAt'>): ClientDocument => {
    const newId = `doc_${Date.now()}`;
    const newDoc: ClientDocument = {
      ...docData,
      id: newId,
      uploadedAt: new Date().toISOString().split('T')[0]
    };
    setDocuments(prev => [newDoc, ...prev]);
    addAuditLog('UPLOAD_DOCUMENT', 'Document', newId, `Uploaded ${newDoc.category}: ${newDoc.title} (${newDoc.revision})`);
    return newDoc;
  };

  const deleteDocument = (id: string) => {
    const target = documents.find(d => d.id === id);
    setDocuments(prev => prev.filter(d => d.id !== id));
    addAuditLog('DELETE_DOCUMENT', 'Document', id, `Removed document ${target?.title || id}`);
  };

  // AI Resolved Incident
  const recordAIResolvedIncident = (incidentData: Omit<AIResolvedIncident, 'id' | 'createdAt'>): AIResolvedIncident => {
    const count = aiIncidents.length + 104;
    const newId = `AI-2026-${String(count).padStart(5, '0')}`;
    const newIncident: AIResolvedIncident = {
      ...incidentData,
      id: newId,
      createdAt: new Date().toISOString()
    };
    setAiIncidents(prev => [newIncident, ...prev]);

    // Create notification for Super Admin & Support Manager
    const newNotif: SystemNotification = {
      id: `notif_ai_${Date.now()}`,
      targetRole: 'super_admin',
      title: 'New AI Resolved Incident',
      message: `Gemini AI solved issue "${incidentData.originalIssue}" for ${incidentData.clientName} in ${incidentData.resolutionTimeMinutes}m.`,
      type: 'system',
      channel: 'in_app',
      read: false,
      link: 'ai_resolved',
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);
    addAuditLog('RECORD_AI_INCIDENT', 'AI Incident', newId, `AI solved "${incidentData.originalIssue}" for ${incidentData.clientName}`);
    return newIncident;
  };

  // Ticket Creation & Auto-Assignment Engine
  const createTicketFromEscalation = async (ticketData: Partial<Ticket>): Promise<Ticket> => {
    const count = tickets.length + 127;
    const ticketId = `SL-2026-${String(count).padStart(6, '0')}`;

    const isVIP = ticketData.customerPriority === 'VIP';
    const now = new Date();
    const slaDue = new Date(now.getTime() + (isVIP ? 2 : 8) * 60 * 60 * 1000).toISOString();

    // Call server-side auto-assignment algorithm
    let assignedTech: Technician | null = null;
    let autoReason = 'Default Queue Assignment';

    try {
      const response = await fetch('/api/tickets/auto-assign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ticket: {
            ...ticketData,
            customerPriority: isVIP ? 'VIP' : 'NORMAL'
          },
          technicians: technicians
        })
      });
      if (response.ok) {
        const result = await response.json();
        assignedTech = result.assignedTechnician;
        autoReason = result.reason;
      }
    } catch (e) {
      console.warn('Fallback local auto-assign');
      // Local fallback
      const match = technicians.find(t => t.skills.includes(ticketData.service || 'CCTV') && t.status === 'active');
      assignedTech = match || technicians[0];
      autoReason = `Auto-assigned based on ${ticketData.service} skill match.`;
    }

    const newTicket: Ticket = {
      id: ticketId,
      clientId: ticketData.clientId || 'client_safwa',
      clientName: ticketData.clientName || 'Al-Safwa Specialized Hospital',
      customerPriority: isVIP ? 'VIP' : 'NORMAL',
      service: ticketData.service || 'CCTV',
      deviceId: ticketData.deviceId,
      deviceName: ticketData.deviceName,
      title: ticketData.title || 'Technical Support Request',
      problemDescription: ticketData.problemDescription || '',
      status: 'auto_assigned',
      supportMethod: ticketData.supportMethod || 'remote',
      anydeskId: ticketData.anydeskId || '',
      anydeskPassword: ticketData.anydeskPassword || '',
      contactPerson: ticketData.contactPerson || currentUser.name,
      contactNumber: ticketData.contactNumber || currentUser.mobile,
      attachments: ticketData.attachments || [],
      
      aiIncidentRef: ticketData.aiIncidentRef,
      aiDiagnosis: ticketData.aiDiagnosis,
      aiConversationHistory: ticketData.aiConversationHistory || [],
      aiTroubleshootingAttempted: ticketData.aiTroubleshootingAttempted || [],
      aiDocumentsChecked: ticketData.aiDocumentsChecked || [],
      
      assignedTechnicianId: assignedTech ? assignedTech.id : undefined,
      assignedTechnicianName: assignedTech ? assignedTech.name : undefined,
      autoAssignedReason: autoReason,
      assignmentApprovedByAdmin: false,
      
      createdAt: now.toISOString(),
      slaDueTime: slaDue,
      slaResponseTargetMinutes: isVIP ? settings.slaTargets.vipResponseMinutes : settings.slaTargets.normalResponseMinutes,
      slaResolutionTargetHours: isVIP ? settings.slaTargets.vipResolutionHours : settings.slaTargets.normalResolutionHours,
      slaBreached: false,
      
      notes: [],
      timeline: [
        {
          id: `tl_init_${Date.now()}`,
          timestamp: now.toISOString(),
          title: 'Ticket Escalated from AI Assistant',
          description: `Ticket created with complete AI diagnostic history. ${autoReason}`,
          actorName: currentUser.name,
          actorRole: currentUser.role,
          type: 'escalation'
        }
      ]
    };

    setTickets(prev => [newTicket, ...prev]);

    // Update technician active ticket count
    if (assignedTech) {
      setTechnicians(prev => prev.map(t => 
        t.id === assignedTech!.id ? { ...t, currentActiveTickets: t.currentActiveTickets + 1 } : t
      ));
    }

    // Add notifications
    const notif: SystemNotification = {
      id: `notif_tkt_${Date.now()}`,
      targetRole: 'super_admin',
      title: isVIP ? '🚨 VIP Ticket Escalated' : 'New Ticket Auto-Assigned',
      message: `Ticket ${ticketId} (${newTicket.clientName}) auto-assigned to ${newTicket.assignedTechnicianName || 'Technician Queue'}. Review required.`,
      type: isVIP ? 'vip' : 'assignment',
      channel: 'in_app',
      read: false,
      link: 'tickets',
      createdAt: now.toISOString()
    };
    setNotifications(prev => [notif, ...prev]);

    addAuditLog('CREATE_TICKET_ESCALATED', 'Ticket', ticketId, `Ticket created with auto-assignment to ${newTicket.assignedTechnicianName}`);
    return newTicket;
  };

  // Reassign Technician
  const reassignTechnician = (ticketId: string, newTechId: string, reason: string) => {
    const tech = technicians.find(t => t.id === newTechId);
    if (!tech) return;

    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        const oldTechName = t.assignedTechnicianName || 'Unassigned';
        const updatedTimeline = [
          ...t.timeline,
          {
            id: `tl_reassign_${Date.now()}`,
            timestamp: new Date().toISOString(),
            title: 'Technician Reassigned by Super Admin',
            description: `Reassigned from ${oldTechName} to ${tech.name}. Reason: ${reason}`,
            actorName: currentUser.name,
            actorRole: currentUser.role,
            type: 'reassignment' as const
          }
        ];
        return {
          ...t,
          assignedTechnicianId: tech.id,
          assignedTechnicianName: tech.name,
          assignmentApprovedByAdmin: true,
          status: t.status === 'auto_assigned' ? 'admin_reviewed' : t.status,
          timeline: updatedTimeline
        };
      }
      return t;
    }));

    addAuditLog('REASSIGN_TECHNICIAN', 'Ticket', ticketId, `Reassigned ticket ${ticketId} to ${tech.name}. Reason: ${reason}`);
  };

  const approveAssignment = (ticketId: string) => {
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          assignmentApprovedByAdmin: true,
          status: 'admin_reviewed',
          timeline: [
            ...t.timeline,
            {
              id: `tl_appr_${Date.now()}`,
              timestamp: new Date().toISOString(),
              title: 'Assignment Approved by Admin',
              description: `Assignment of ${t.assignedTechnicianName} approved for service dispatch.`,
              actorName: currentUser.name,
              actorRole: currentUser.role,
              type: 'assignment' as const
            }
          ]
        };
      }
      return t;
    }));
    addAuditLog('APPROVE_ASSIGNMENT', 'Ticket', ticketId, `Admin approved technician assignment`);
  };

  const updateTicketStatus = (ticketId: string, status: TicketStatus, notes?: string) => {
    const now = new Date().toISOString();
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        const isResolved = status === 'resolved' || status === 'client_confirmed' || status === 'closed';
        return {
          ...t,
          status,
          resolvedAt: isResolved && !t.resolvedAt ? now : t.resolvedAt,
          closedAt: status === 'closed' ? now : t.closedAt,
          resolutionSummary: notes || t.resolutionSummary,
          timeline: [
            ...t.timeline,
            {
              id: `tl_status_${Date.now()}`,
              timestamp: now,
              title: `Status Changed to ${status.replace(/_/g, ' ').toUpperCase()}`,
              description: notes || `Ticket status updated to ${status}.`,
              actorName: currentUser.name,
              actorRole: currentUser.role,
              type: 'status_change' as const
            }
          ]
        };
      }
      return t;
    }));
    addAuditLog('UPDATE_TICKET_STATUS', 'Ticket', ticketId, `Status updated to ${status}`);
  };

  const addTicketNote = (ticketId: string, content: string, type: 'client_visible' | 'internal') => {
    const newNote = {
      id: `note_${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorRole: currentUser.role,
      content,
      type,
      timestamp: new Date().toISOString()
    };
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          notes: [...t.notes, newNote],
          timeline: [
            ...t.timeline,
            {
              id: `tl_note_${Date.now()}`,
              timestamp: new Date().toISOString(),
              title: type === 'internal' ? 'Internal Technical Note Added' : 'Client Note Added',
              description: `${currentUser.name} added a note.`,
              actorName: currentUser.name,
              actorRole: currentUser.role,
              type: 'note' as const
            }
          ]
        };
      }
      return t;
    }));
    addAuditLog('ADD_TICKET_NOTE', 'Ticket', ticketId, `Added ${type} note`);
  };

  const scheduleAppointment = (aptData: Omit<AppointmentSlot, 'id'>): AppointmentSlot => {
    const newId = `apt_${Date.now()}`;
    const newApt: AppointmentSlot = { ...aptData, id: newId };
    setAppointments(prev => [newApt, ...prev]);

    // Update ticket scheduled status
    setTickets(prev => prev.map(t => {
      if (t.id === aptData.ticketId) {
        return {
          ...t,
          status: 'scheduled',
          scheduledAt: `${aptData.date}T${aptData.startTime}:00Z`,
          scheduledDurationMinutes: aptData.durationMinutes,
          scheduledBy: currentUser.name,
          timeline: [
            ...t.timeline,
            {
              id: `tl_sch_${Date.now()}`,
              timestamp: new Date().toISOString(),
              title: 'Support Session Scheduled',
              description: `Booked for ${aptData.date} at ${aptData.startTime} (${aptData.durationMinutes}m via ${aptData.supportMethod}).`,
              actorName: currentUser.name,
              actorRole: currentUser.role,
              type: 'schedule' as const
            }
          ]
        };
      }
      return t;
    }));

    addAuditLog('SCHEDULE_APPOINTMENT', 'Schedule', newId, `Scheduled ${aptData.supportMethod} on ${aptData.date} ${aptData.startTime} for Ticket ${aptData.ticketNumber}`);
    return newApt;
  };

  const saveKnowledgeArticle = (articleData: Omit<KnowledgeBaseArticle, 'id'>): KnowledgeBaseArticle => {
    const newId = `kb_${Date.now()}`;
    const newArticle: KnowledgeBaseArticle = { ...articleData, id: newId };
    setKnowledgeBase(prev => [newArticle, ...prev]);
    addAuditLog('CREATE_KB_ARTICLE', 'Knowledge Base', newId, `Added KB: ${newArticle.issueTitle}`);
    return newArticle;
  };

  const approveKnowledgeArticle = (id: string) => {
    setKnowledgeBase(prev => prev.map(kb => 
      kb.id === id ? { ...kb, isApprovedByAdmin: true, approvedBy: currentUser.name, approvedAt: new Date().toISOString() } : kb
    ));
    addAuditLog('APPROVE_KB_ARTICLE', 'Knowledge Base', id, `Approved knowledge article`);
  };

  const updatePreventiveTaskStatus = (
    id: string,
    status: PreventiveMaintenanceTask['status'],
    checklistUpdates?: { item: string; completed: boolean }[]
  ) => {
    setPreventiveTasks(prev => prev.map(task => {
      if (task.id === id) {
        return {
          ...task,
          status,
          checklist: checklistUpdates || task.checklist,
          lastCompletedDate: status === 'completed' ? new Date().toISOString().split('T')[0] : task.lastCompletedDate
        };
      }
      return task;
    }));
    addAuditLog('UPDATE_PREVENTIVE_TASK', 'Preventive Maintenance', id, `Updated task status to ${status}`);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const updateSettings = (newSettings: SystemSettings) => {
    setSettings(newSettings);
    addAuditLog('UPDATE_SETTINGS', 'Settings', 'global', `System settings and SLA parameters updated`);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        activeRole: currentUser.role,
        switchRole,
        selectedClientId,
        setSelectedClientId,
        users,
        technicians,
        clients,
        devices,
        documents,
        knowledgeBase,
        aiIncidents,
        tickets,
        appointments,
        preventiveTasks,
        notifications,
        auditLogs,
        settings,
        createClient,
        updateClient,
        createTechnician,
        updateTechnician,
        createDevice,
        updateDevice,
        uploadDocument,
        deleteDocument,
        recordAIResolvedIncident,
        createTicketFromEscalation,
        reassignTechnician,
        approveAssignment,
        updateTicketStatus,
        addTicketNote,
        scheduleAppointment,
        saveKnowledgeArticle,
        approveKnowledgeArticle,
        updatePreventiveTaskStatus,
        markNotificationRead,
        markAllNotificationsRead,
        addAuditLog,
        updateSettings,
        globalSearchQuery,
        setGlobalSearchQuery,
        isGlobalSearchOpen,
        setIsGlobalSearchOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
