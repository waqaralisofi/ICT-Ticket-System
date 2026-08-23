/**
 * Smart Level - AI-Powered Technical Support & Operations Management System
 * Global Type Definitions
 */

export type UserRole = 'super_admin' | 'admin' | 'technician' | 'client';

export type PriorityLevel = 'VIP' | 'NORMAL';

export type ServiceType = 
  | 'CCTV'
  | 'Internet'
  | 'Network'
  | 'Wi-Fi'
  | 'PBX'
  | 'VoIP'
  | 'Access Control'
  | 'Servers'
  | 'Firewall'
  | 'IT Infrastructure';

export type DeviceType =
  | 'CCTV_Camera'
  | 'Camera'
  | 'NVR'
  | 'DVR'
  | 'Router'
  | 'Switch'
  | 'Access Point'
  | 'PBX_Server'
  | 'PBX'
  | 'IP_Phone'
  | 'Firewall'
  | 'Server'
  | 'UPS'
  | 'Access_Controller'
  | string;

export type SupportMethod = 'remote' | 'phone' | 'site_visit';

export type TicketStatus = 
  | 'new'
  | 'ai_troubleshooting'
  | 'escalated'
  | 'auto_assigned'
  | 'admin_reviewed'
  | 'scheduled'
  | 'in_progress'
  | 'waiting_client'
  | 'resolved'
  | 'client_confirmed'
  | 'closed'
  | 'reopened'
  | 'on_hold'
  | 'cancelled';

export type ExpiryStatus = 'active' | 'expiring_soon' | 'expired' | 'suspended';

export type MaintenanceType = 'Preventive' | 'Corrective' | 'Comprehensive' | 'SLA Standard' | 'SLA 24/7 VIP';

export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  mobile: string;
  role: UserRole;
  avatar?: string;
  clientId?: string; // If role is client
  technicianId?: string; // If role is technician
  createdAt: string;
  lastLogin?: string;
}

export interface Technician {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  mobile: string;
  department: string;
  jobTitle: string;
  status: 'active' | 'inactive' | 'on_leave';
  workingDays: string[]; // ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday']
  workingHours: {
    start: string; // e.g. "08:00"
    end: string;   // e.g. "16:00"
    timezone: string; // "Asia/Riyadh"
  };
  maxConcurrentTickets: number;
  currentActiveTickets: number;
  currentAvailability: 'available' | 'busy' | 'offline' | 'on_break';
  skills: string[]; // ['CCTV', 'Hikvision', 'Dahua', 'MikroTik', 'Cisco', 'PBX', 'VoIP', 'Yeastar', etc.]
  rating: number;
  completedTicketsCount: number;
  avgResolutionMinutes: number;
  notes?: string;
}

export interface Client {
  id: string;
  companyName: string;
  contactPerson: string;
  mobile: string;
  email: string;
  siteLocation: string;
  address: string;
  accountStatus: ExpiryStatus;
  customerPriority: PriorityLevel;
  servicesInstalled: ServiceType[];
  accountStartDate: string;
  accountExpiryDate: string;
  maintenanceStatus: 'active' | 'expiring_soon' | 'expired' | 'renewed' | 'none';
  maintenanceContractNumber?: string;
  maintenanceExpiryDate?: string;
  contractStatus: 'active' | 'expiring_soon' | 'expired' | 'renewed';
  contractNumber?: string;
  contractExpiryDate?: string;
  contractValue?: number;
  username: string;
  internalNotes?: string;
  createdAt: string;
}

export interface DeviceRecord {
  id: string;
  clientId: string;
  deviceType: string; // 'Camera', 'NVR', 'DVR', 'Router', 'MikroTik', 'Switch', 'AP', 'PBX', 'IP Phone', 'Firewall', 'Server', 'UPS', 'Access Controller'
  brand: string; // 'Hikvision', 'Dahua', 'MikroTik', 'Cisco', 'Yeastar', 'Grandstream', 'ZKTeco', 'Ruijie', 'Fortinet'
  model: string;
  serialNumber: string;
  ipAddress: string;
  macAddress: string;
  installationLocation: string;
  installationDate: string;
  warrantyExpiry: string;
  status: 'online' | 'offline' | 'warning' | 'maintenance';
  notes?: string;
  serviceHistory?: DeviceServiceLog[];
}

export interface DeviceServiceLog {
  id: string;
  date: string;
  issue: string;
  actionTaken: string;
  technicianName: string;
  ticketId?: string;
  status: 'resolved' | 'pending';
}

export type DocumentCategory = 
  | 'Contract'
  | 'Maintenance Contract'
  | 'Completion of Service'
  | 'Handover Document'
  | 'Network Drawing'
  | 'CCTV Drawing'
  | 'PBX Drawing'
  | 'Network Diagram'
  | 'Floor Plan'
  | 'Rack Diagram'
  | 'IP Address List'
  | 'Device List'
  | 'Camera List'
  | 'NVR Configuration'
  | 'PBX Extension List'
  | 'SIP Information'
  | 'Router Configuration'
  | 'Firewall Information'
  | 'Warranty'
  | 'Manuals'
  | 'Site Photos'
  | 'Service Reports'
  | 'Other';

export interface ClientDocument {
  id: string;
  clientId: string;
  title: string;
  category: DocumentCategory;
  fileName: string;
  fileType: 'pdf' | 'docx' | 'xlsx' | 'image' | 'text' | 'dwg';
  fileSize: string;
  revision: string; // e.g. "Rev 3"
  description: string;
  uploadedBy: string;
  uploadedAt: string;
  visibility: 'client_visible' | 'internal_only';
  contentSnippet?: string; // Text content indexed for AI RAG retrieval
  url?: string;
}

export interface KnowledgeBaseArticle {
  id: string;
  service: ServiceType;
  brand: string;
  deviceType: string;
  model: string;
  issueTitle: string;
  possibleCauses: string[];
  diagnosticQuestions: string[];
  troubleshootingSteps: string[];
  solution: string;
  isApprovedByAdmin: boolean;
  approvedBy?: string;
  approvedAt?: string;
  usageCount: number;
  successRate: number;
}

export interface AIMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  sourcesConsulted?: string[];
  suggestedActions?: string[];
  isDiagnosticQuestion?: boolean;
}

export interface AIResolvedIncident {
  id: string; // e.g. "AI-2026-00125"
  clientId: string;
  clientName: string;
  service: ServiceType;
  deviceId?: string;
  deviceName?: string;
  originalIssue: string;
  aiDiagnosis: string;
  questionsAsked: string[];
  troubleshootingSteps: string[];
  customerResponses: string[];
  documentsConsulted: string[];
  knowledgeArticlesUsed: string[];
  finalSolution: string;
  customerConfirmation: boolean;
  customerConfirmedAt: string;
  resolutionTimeMinutes: number;
  aiModel: string;
  confidenceScore: number;
  status: 'resolved' | 'verified_by_admin' | 'audited';
  createdAt: string;
}

export interface TicketNote {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  content: string;
  type: 'client_visible' | 'internal';
  timestamp: string;
  attachmentUrl?: string;
}

export interface TicketTimelineEvent {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  actorName: string;
  actorRole: UserRole;
  type: 'creation' | 'ai_troubleshooting' | 'escalation' | 'assignment' | 'reassignment' | 'schedule' | 'status_change' | 'note' | 'resolution' | 'confirmation';
}

export interface Ticket {
  id: string; // e.g. "SL-2026-000125"
  clientId: string;
  clientName: string;
  customerPriority: PriorityLevel;
  service: ServiceType;
  deviceId?: string;
  deviceName?: string;
  title: string;
  problemDescription: string;
  status: TicketStatus;
  supportMethod: SupportMethod;
  anydeskId?: string;
  anydeskPassword?: string;
  contactPerson: string;
  contactNumber: string;
  attachments?: string[];
  
  // AI Handover details
  aiIncidentRef?: string;
  aiDiagnosis?: string;
  aiConversationHistory?: AIMessage[];
  aiTroubleshootingAttempted?: string[];
  aiDocumentsChecked?: string[];
  
  // Technician Assignment
  assignedTechnicianId?: string;
  assignedTechnicianName?: string;
  autoAssignedReason?: string;
  assignmentApprovedByAdmin: boolean;
  secondaryTechnicianId?: string;
  secondaryTechnicianName?: string;
  
  // Scheduling
  scheduledAt?: string;
  scheduledDurationMinutes?: number;
  scheduledBy?: string;
  
  // SLA
  createdAt: string;
  slaDueTime: string; // ISO string
  slaResponseTargetMinutes: number;
  slaResolutionTargetHours: number;
  slaBreached: boolean;
  firstResponseTime?: string;
  resolvedAt?: string;
  closedAt?: string;
  
  // Resolution
  resolutionSummary?: string;
  resolutionSteps?: string[];
  clientSatisfactionScore?: number;
  clientFeedback?: string;
  
  notes: TicketNote[];
  timeline: TicketTimelineEvent[];
}

export interface AppointmentSlot {
  id: string;
  ticketId: string;
  ticketNumber: string;
  clientId: string;
  clientName: string;
  technicianId: string;
  technicianName: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  durationMinutes: number;
  supportMethod: SupportMethod;
  status: 'confirmed' | 'rescheduled' | 'completed' | 'cancelled';
  notes?: string;
}

export interface PreventiveMaintenanceTask {
  id: string;
  clientId: string;
  clientName: string;
  contractNumber: string;
  title: string;
  service: ServiceType;
  frequency: 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly';
  nextDueDate: string;
  assignedTechnicianId?: string;
  assignedTechnicianName?: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'overdue';
  checklist: { item: string; completed: boolean }[];
  lastCompletedDate?: string;
  serviceReportDocId?: string;
}

export interface SystemNotification {
  id: string;
  targetUserId?: string;
  targetRole?: UserRole;
  title: string;
  message: string;
  type: 'ticket' | 'vip' | 'assignment' | 'schedule' | 'sla_warning' | 'account_expiry' | 'maintenance_expiry' | 'contract_expiry' | 'system';
  channel: 'in_app' | 'email' | 'whatsapp' | 'sms';
  read: boolean;
  link?: string;
  createdAt: string;
}

export interface AuditLogEntry {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  targetEntity: string; // 'Client', 'Ticket', 'Technician', 'Document', 'Contract', 'AI Incident', 'Schedule', 'Settings'
  targetId: string;
  details: string;
  oldValue?: string;
  newValue?: string;
  ipAddress: string;
  timestamp: string;
}

export interface SystemSettings {
  companyName: string;
  supportWindow: {
    startTime: string; // "08:00"
    endTime: string;   // "16:00"
    timezone: string;  // "Asia/Riyadh"
    workingDays: string[]; // ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"]
  };
  slaTargets: {
    vipResponseMinutes: number;
    vipResolutionHours: number;
    normalResponseMinutes: number;
    normalResolutionHours: number;
  };
  expiryAlertThresholdsDays: number[]; // [60, 30, 15, 7, 3, 1]
  autoAssignmentEnabled: boolean;
  aiTroubleshootingStrictFirst: boolean;
  notificationChannels: {
    inApp: boolean;
    email: boolean;
    whatsapp: boolean;
    sms: boolean;
  };
}
