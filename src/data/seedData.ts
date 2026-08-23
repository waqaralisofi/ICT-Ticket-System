import {
  User,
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
  SystemSettings
} from '../types';

export const INITIAL_SETTINGS: SystemSettings = {
  companyName: 'Smart Level Technical Solutions',
  supportWindow: {
    startTime: '08:00',
    endTime: '16:00',
    timezone: 'Asia/Riyadh',
    workingDays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday']
  },
  slaTargets: {
    vipResponseMinutes: 15,
    vipResolutionHours: 2,
    normalResponseMinutes: 60,
    normalResolutionHours: 8
  },
  expiryAlertThresholdsDays: [60, 30, 15, 7, 3, 1],
  autoAssignmentEnabled: true,
  aiTroubleshootingStrictFirst: true,
  notificationChannels: {
    inApp: true,
    email: true,
    whatsapp: true,
    sms: false
  }
};

export const INITIAL_USERS: User[] = [
  {
    id: 'user_super_admin',
    username: 'tariq.admin',
    name: 'Eng. Tariq Al-Mansoor',
    email: 'tariq@smartlevel.sa',
    mobile: '+966 50 123 4567',
    role: 'super_admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-01-01T08:00:00Z',
    lastLogin: '2026-08-23T12:30:00Z'
  },
  {
    id: 'user_admin_sarah',
    username: 'sarah.manager',
    name: 'Sarah Al-Otaibi',
    email: 'sarah@smartlevel.sa',
    mobile: '+966 55 987 6543',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-02-15T09:00:00Z',
    lastLogin: '2026-08-23T11:45:00Z'
  },
  {
    id: 'user_tech_ahmed',
    username: 'ahmed.tech',
    name: 'Eng. Ahmed Al-Ghamdi',
    email: 'ahmed.cctv@smartlevel.sa',
    mobile: '+966 54 111 2233',
    role: 'technician',
    technicianId: 'tech_ahmed',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-03-01T08:00:00Z',
    lastLogin: '2026-08-23T13:10:00Z'
  },
  {
    id: 'user_tech_youssef',
    username: 'youssef.net',
    name: 'Eng. Youssef El-Sayed',
    email: 'youssef.net@smartlevel.sa',
    mobile: '+966 56 333 4455',
    role: 'technician',
    technicianId: 'tech_youssef',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-03-10T08:00:00Z',
    lastLogin: '2026-08-23T10:20:00Z'
  },
  {
    id: 'user_tech_bilal',
    username: 'bilal.pbx',
    name: 'Eng. Bilal Hassan',
    email: 'bilal.pbx@smartlevel.sa',
    mobile: '+966 53 777 8899',
    role: 'technician',
    technicianId: 'tech_bilal',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-04-01T08:00:00Z',
    lastLogin: '2026-08-23T09:15:00Z'
  },
  {
    id: 'user_tech_omar',
    username: 'omar.it',
    name: 'Eng. Omar Farooq',
    email: 'omar.it@smartlevel.sa',
    mobile: '+966 58 444 9900',
    role: 'technician',
    technicianId: 'tech_omar',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-05-12T08:00:00Z',
    lastLogin: '2026-08-23T12:05:00Z'
  },
  {
    id: 'user_client_safwa',
    username: 'client.safwa',
    name: 'Dr. Faisal Al-Zahrani (Operations Director)',
    email: 'fzahrani@safwahospital.sa',
    mobile: '+966 50 999 1122',
    role: 'client',
    clientId: 'client_safwa',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-06-01T08:00:00Z',
    lastLogin: '2026-08-23T13:40:00Z'
  },
  {
    id: 'user_client_logistics',
    username: 'client.logistics',
    name: 'Eng. Khalid Al-Olayan (IT Lead)',
    email: 'khalid@riyadhlogistics.sa',
    mobile: '+966 55 444 8877',
    role: 'client',
    clientId: 'client_logistics',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-07-15T08:00:00Z',
    lastLogin: '2026-08-22T16:00:00Z'
  }
];

export const INITIAL_TECHNICIANS: Technician[] = [
  {
    id: 'tech_ahmed',
    employeeId: 'EMP-SL-101',
    name: 'Eng. Ahmed Al-Ghamdi',
    email: 'ahmed.cctv@smartlevel.sa',
    mobile: '+966 54 111 2233',
    department: 'Surveillance & Access Control',
    jobTitle: 'Senior CCTV & Physical Security Specialist',
    status: 'active',
    workingDays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    workingHours: {
      start: '08:00',
      end: '16:00',
      timezone: 'Asia/Riyadh'
    },
    maxConcurrentTickets: 5,
    currentActiveTickets: 2,
    currentAvailability: 'available',
    skills: ['CCTV', 'Hikvision', 'Dahua', 'NVR/DVR', 'PoE', 'Access Control', 'ZKTeco', 'Door Controllers', 'PTZ'],
    rating: 4.9,
    completedTicketsCount: 148,
    avgResolutionMinutes: 42,
    notes: 'Certified Hikvision HCSA & Dahua DHSP. Expert in optical focus and fiber video uplinks.'
  },
  {
    id: 'tech_youssef',
    employeeId: 'EMP-SL-102',
    name: 'Eng. Youssef El-Sayed',
    email: 'youssef.net@smartlevel.sa',
    mobile: '+966 56 333 4455',
    department: 'Network & Infrastructure',
    jobTitle: 'Senior Network & Security Engineer',
    status: 'active',
    workingDays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    workingHours: {
      start: '08:00',
      end: '16:00',
      timezone: 'Asia/Riyadh'
    },
    maxConcurrentTickets: 5,
    currentActiveTickets: 1,
    currentAvailability: 'available',
    skills: ['Networking', 'Internet', 'Wi-Fi', 'MikroTik', 'Cisco', 'Firewall', 'Fortinet', 'VLAN', 'DNS', 'DHCP', 'Ubiquiti'],
    rating: 4.85,
    completedTicketsCount: 172,
    avgResolutionMinutes: 38,
    notes: 'MTCNA, MTCRE, CCNA certified. Specializes in multi-WAN load balancing and MikroTik firewall rules.'
  },
  {
    id: 'tech_bilal',
    employeeId: 'EMP-SL-103',
    name: 'Eng. Bilal Hassan',
    email: 'bilal.pbx@smartlevel.sa',
    mobile: '+966 53 777 8899',
    department: 'Telephony & Unified Communications',
    jobTitle: 'PBX & VoIP Solutions Engineer',
    status: 'active',
    workingDays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    workingHours: {
      start: '08:00',
      end: '16:00',
      timezone: 'Asia/Riyadh'
    },
    maxConcurrentTickets: 4,
    currentActiveTickets: 1,
    currentAvailability: 'available',
    skills: ['PBX', 'VoIP', 'Yeastar', 'SIP', 'Grandstream', 'IP Phone', 'SIP Trunk', 'IVR', 'Call Queues', 'Asterisk'],
    rating: 4.95,
    completedTicketsCount: 134,
    avgResolutionMinutes: 35,
    notes: 'Yeastar Certified Routing Specialist (YSCT). Deep knowledge of STC / Mobily SIP trunk interoperability.'
  },
  {
    id: 'tech_omar',
    employeeId: 'EMP-SL-104',
    name: 'Eng. Omar Farooq',
    email: 'omar.it@smartlevel.sa',
    mobile: '+966 58 444 9900',
    department: 'IT Infrastructure & Support',
    jobTitle: 'Systems & Remote Support Specialist',
    status: 'active',
    workingDays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    workingHours: {
      start: '08:00',
      end: '16:00',
      timezone: 'Asia/Riyadh'
    },
    maxConcurrentTickets: 6,
    currentActiveTickets: 2,
    currentAvailability: 'available',
    skills: ['General IT', 'Server', 'Windows Server', 'Linux', 'UPS', 'NAS', 'Remote Support', 'AnyDesk', 'Access Point'],
    rating: 4.78,
    completedTicketsCount: 195,
    avgResolutionMinutes: 28,
    notes: 'Fast remote troubleshooting via AnyDesk. Hardware diagnostics and UPS backup maintenance.'
  }
];

export const INITIAL_CLIENTS: Client[] = [
  {
    id: 'client_safwa',
    companyName: 'Al-Safwa Specialized Hospital',
    contactPerson: 'Dr. Faisal Al-Zahrani',
    mobile: '+966 50 999 1122',
    email: 'fzahrani@safwahospital.sa',
    siteLocation: 'Riyadh - Al-Sulaimaniyah District, King Fahd Road',
    address: 'Building 44, Medical Center Blvd, Riyadh 12214',
    accountStatus: 'active',
    customerPriority: 'VIP',
    servicesInstalled: ['CCTV', 'Internet', 'Network', 'Wi-Fi', 'PBX', 'VoIP', 'Access Control', 'Servers'],
    accountStartDate: '2025-01-01',
    accountExpiryDate: '2027-01-01',
    maintenanceStatus: 'active',
    maintenanceContractNumber: 'MC-2025-SAFWA-01',
    maintenanceExpiryDate: '2026-12-31',
    contractStatus: 'active',
    contractNumber: 'CNT-2025-089',
    contractExpiryDate: '2027-01-01',
    contractValue: 145000,
    username: 'client.safwa',
    internalNotes: 'Critical Healthcare facility. 24/7 VIP SLA. Immediate dispatch required for PBX emergency lines or ICU CCTV.',
    createdAt: '2025-01-01T08:00:00Z'
  },
  {
    id: 'client_logistics',
    companyName: 'Al-Riyadh Logistics & Warehousing Hub',
    contactPerson: 'Eng. Khalid Al-Olayan',
    mobile: '+966 55 444 8877',
    email: 'khalid@riyadhlogistics.sa',
    siteLocation: 'Riyadh - Industrial City 2, Exit 18',
    address: 'Warehouse Complex 12, Gate 4, Riyadh 14332',
    accountStatus: 'active',
    customerPriority: 'VIP',
    servicesInstalled: ['CCTV', 'Network', 'Wi-Fi', 'Access Control', 'Firewall'],
    accountStartDate: '2025-03-01',
    accountExpiryDate: '2026-09-15', // Expiring soon
    maintenanceStatus: 'expiring_soon',
    maintenanceContractNumber: 'MC-2025-RLOG-04',
    maintenanceExpiryDate: '2026-09-15',
    contractStatus: 'expiring_soon',
    contractNumber: 'CNT-2025-114',
    contractExpiryDate: '2026-09-15',
    contractValue: 98000,
    username: 'client.logistics',
    internalNotes: '64 IP Cameras covering loading bays. MikroTik CCR1036 core router. Annual maintenance renewal in discussion.',
    createdAt: '2025-03-01T08:00:00Z'
  },
  {
    id: 'client_noor',
    companyName: 'Al-Noor Financial Tower',
    contactPerson: 'Bader Al-Mutairi (Facility Manager)',
    mobile: '+966 53 222 6655',
    email: 'bader@noortower.sa',
    siteLocation: 'Riyadh - King Abdullah Financial District (KAFD)',
    address: 'Tower 5, Floor 14-18, KAFD, Riyadh 13519',
    accountStatus: 'active',
    customerPriority: 'NORMAL',
    servicesInstalled: ['PBX', 'VoIP', 'Access Control', 'Network'],
    accountStartDate: '2025-05-10',
    accountExpiryDate: '2027-05-10',
    maintenanceStatus: 'active',
    maintenanceContractNumber: 'MC-2025-NOOR-02',
    maintenanceExpiryDate: '2026-11-30',
    contractStatus: 'active',
    contractNumber: 'CNT-2025-204',
    contractExpiryDate: '2027-05-10',
    contractValue: 72000,
    username: 'client.noor',
    internalNotes: 'Yeastar P570 with 120 SIP extensions and ZKTeco biometric turnstiles.',
    createdAt: '2025-05-10T08:00:00Z'
  },
  {
    id: 'client_shiraa',
    companyName: 'Bait Al-Shiraa Trading Est.',
    contactPerson: 'Mansour Al-Qurashi',
    mobile: '+966 54 888 3344',
    email: 'mansour@shiraatrading.com',
    siteLocation: 'Riyadh - Al-Malaz District, Salahuddin St',
    address: 'Showroom 3, Al-Malaz Commercial Center, Riyadh 12836',
    accountStatus: 'expiring_soon',
    customerPriority: 'NORMAL',
    servicesInstalled: ['CCTV', 'Internet', 'Wi-Fi', 'Network'],
    accountStartDate: '2025-08-30',
    accountExpiryDate: '2026-08-30', // Expiring in 7 days
    maintenanceStatus: 'active',
    maintenanceContractNumber: 'MC-2025-SHIRAA-01',
    maintenanceExpiryDate: '2026-09-30',
    contractStatus: 'active',
    contractNumber: 'CNT-2025-301',
    contractExpiryDate: '2026-08-30',
    contractValue: 36000,
    username: 'client.shiraa',
    internalNotes: '16ch Hikvision NVR, MikroTik RB750Gr3, 3 Ubiquiti UniFi APs.',
    createdAt: '2025-08-30T08:00:00Z'
  },
  {
    id: 'client_bustan',
    companyName: 'Al-Bustan Real Estate Development',
    contactPerson: 'Yara Al-Ghamdi',
    mobile: '+966 56 777 1100',
    email: 'yara@bustanrealestate.sa',
    siteLocation: 'Riyadh - Al-Nakheel District',
    address: 'Villa 18, Commercial Strip, Riyadh 12382',
    accountStatus: 'active',
    customerPriority: 'NORMAL',
    servicesInstalled: ['CCTV', 'PBX', 'VoIP', 'Internet', 'Access Control'],
    accountStartDate: '2025-10-01',
    accountExpiryDate: '2027-10-01',
    maintenanceStatus: 'active',
    maintenanceContractNumber: 'MC-2025-BUSTAN-03',
    maintenanceExpiryDate: '2027-04-15',
    contractStatus: 'active',
    contractNumber: 'CNT-2025-412',
    contractExpiryDate: '2027-10-01',
    contractValue: 54000,
    username: 'client.bustan',
    internalNotes: 'Grandstream UCM6304 PBX, Dahua 32CH NVR, ZKTeco FaceDepot.',
    createdAt: '2025-10-01T08:00:00Z'
  }
];

export const INITIAL_DEVICES: DeviceRecord[] = [
  // Al-Safwa Hospital Devices
  {
    id: 'dev_safwa_nvr1',
    clientId: 'client_safwa',
    deviceType: 'NVR',
    brand: 'Hikvision',
    model: 'DS-9664NI-I8 (64 Channel 4K Pro NVR)',
    serialNumber: 'HK-NVR-2025-88912',
    ipAddress: '192.168.10.200',
    macAddress: 'BC:5E:CD:44:91:A1',
    installationLocation: 'Main Server Room - Rack 01 (RU 14-16)',
    installationDate: '2025-01-10',
    warrantyExpiry: '2028-01-10',
    status: 'online',
    notes: 'Equipped with 8x 10TB WD Purple HDDs (RAID 5 configuration). Storage retention 45 days.',
    serviceHistory: [
      {
        id: 'dlog_1',
        date: '2025-08-14',
        issue: 'HDD 4 S.M.A.R.T. Warning',
        actionTaken: 'Replaced with spare 10TB WD Purple drive. RAID rebuild completed.',
        technicianName: 'Eng. Ahmed Al-Ghamdi',
        ticketId: 'SL-2025-00441',
        status: 'resolved'
      }
    ]
  },
  {
    id: 'dev_safwa_cam14',
    clientId: 'client_safwa',
    deviceType: 'Camera',
    brand: 'Hikvision',
    model: 'DS-2CD2143G2-I (4MP AcuSense Dome)',
    serialNumber: 'HK-CAM-2025-14092',
    ipAddress: '192.168.10.114',
    macAddress: 'BC:5E:CD:99:14:B2',
    installationLocation: 'Building A - 2nd Floor ICU Corridor (Cam #14)',
    installationDate: '2025-01-12',
    warrantyExpiry: '2028-01-12',
    status: 'online',
    notes: 'PoE Powered from PoE Switch SW-02 (Port 14). Channel 14 on NVR 192.168.10.200.',
    serviceHistory: [
      {
        id: 'dlog_2',
        date: '2026-03-21',
        issue: 'Camera Disconnecting Intermittently',
        actionTaken: 'Replaced RJ45 keystone jack in ceiling patch box. Signal stable.',
        technicianName: 'Eng. Ahmed Al-Ghamdi',
        status: 'resolved'
      }
    ]
  },
  {
    id: 'dev_safwa_cam08',
    clientId: 'client_safwa',
    deviceType: 'Camera',
    brand: 'Hikvision',
    model: 'DS-2CD2043G2-I (4MP Outdoor Bullet)',
    serialNumber: 'HK-CAM-2025-08119',
    ipAddress: '192.168.10.108',
    macAddress: 'BC:5E:CD:11:08:C3',
    installationLocation: 'Emergency Ambulance Gate Entrance (Cam #08)',
    installationDate: '2025-01-12',
    warrantyExpiry: '2028-01-12',
    status: 'online',
    notes: 'External weather-sealed junction box. Powered via PoE Switch SW-01 (Port 8).'
  },
  {
    id: 'dev_safwa_pbx',
    clientId: 'client_safwa',
    deviceType: 'PBX',
    brand: 'Yeastar',
    model: 'P570 Appliance PBX (Up to 300 Users)',
    serialNumber: 'YS-PBX-P570-7721',
    ipAddress: '192.168.20.10',
    macAddress: '00:1E:58:33:AA:90',
    installationLocation: 'Main Server Room - Telecom Rack 02 (RU 08)',
    installationDate: '2025-01-15',
    warrantyExpiry: '2028-01-15',
    status: 'online',
    notes: 'Active STC SIP Trunk (20 Concurrent Channels). PBX Web GUI port 8088. 80 IP extensions provisioned (101-180).'
  },
  {
    id: 'dev_safwa_router',
    clientId: 'client_safwa',
    deviceType: 'MikroTik',
    brand: 'MikroTik',
    model: 'CCR2004-1G-12S+2XS (Core Router)',
    serialNumber: 'MT-CCR-2025-9930',
    ipAddress: '192.168.1.1',
    macAddress: '48:8F:5A:12:44:88',
    installationLocation: 'Main Server Room - Network Rack 01 (RU 20)',
    installationDate: '2025-01-08',
    warrantyExpiry: '2028-01-08',
    status: 'online',
    notes: 'Dual Fiber WAN (STC 500Mbps + Mobily Backup 200Mbps). VLAN 10 (CCTV), VLAN 20 (VoIP), VLAN 30 (Data), VLAN 40 (Wi-Fi).'
  },
  {
    id: 'dev_safwa_switch_poe',
    clientId: 'client_safwa',
    deviceType: 'Switch',
    brand: 'Cisco',
    model: 'Catalyst 1000-24P-4G-L (24 Port PoE+ 370W)',
    serialNumber: 'FOC2419S99A',
    ipAddress: '192.168.10.2',
    macAddress: '70:69:79:44:12:02',
    installationLocation: 'Floor 1 IDF Cabinet',
    installationDate: '2025-01-10',
    warrantyExpiry: '2028-01-10',
    status: 'online',
    notes: 'Powers CCTV cameras 1-20. Total PoE load 195W / 370W.'
  },

  // Al-Riyadh Logistics Devices
  {
    id: 'dev_rlog_router',
    clientId: 'client_logistics',
    deviceType: 'MikroTik',
    brand: 'MikroTik',
    model: 'CCR1036-8G-2S+ (Core Cloud Router)',
    serialNumber: 'MT-CCR-1036-4412',
    ipAddress: '10.50.1.1',
    macAddress: '6C:3B:6B:77:22:11',
    installationLocation: 'Main Control Room Rack',
    installationDate: '2025-03-05',
    warrantyExpiry: '2027-03-05',
    status: 'online',
    notes: 'Dedicated Fiber link with IPsec VPN tunnel to Headquarters.'
  },
  {
    id: 'dev_rlog_nvr',
    clientId: 'client_logistics',
    deviceType: 'NVR',
    brand: 'Dahua',
    model: 'NVR5864-4KS2 (64CH 2U 8HDDs NVR)',
    serialNumber: 'DH-NVR-2025-3390',
    ipAddress: '10.50.10.250',
    macAddress: '3C:EF:8C:11:55:77',
    installationLocation: 'Security Gate House 1',
    installationDate: '2025-03-08',
    warrantyExpiry: '2028-03-08',
    status: 'online',
    notes: 'Monitors 48 warehouse perimeter and loading dock cameras.'
  }
];

export const INITIAL_DOCUMENTS: ClientDocument[] = [
  // Al-Safwa Hospital Documents
  {
    id: 'doc_safwa_handover',
    clientId: 'client_safwa',
    title: 'Smart Level Final CCTV & Infrastructure Handover Document',
    category: 'Handover Document',
    fileName: 'SmartLevel_AlSafwa_Handover_Rev3.pdf',
    fileType: 'pdf',
    fileSize: '4.8 MB',
    revision: 'Rev 3 (Approved)',
    description: 'Complete verified handover documentation including equipment serials, IP plan, PoE switch ports, and warranty certificates.',
    uploadedBy: 'Eng. Tariq Al-Mansoor',
    uploadedAt: '2025-01-20',
    visibility: 'client_visible',
    contentSnippet: `
SMART LEVEL PROJECT HANDOVER: AL-SAFWA SPECIALIZED HOSPITAL
Project Code: SL-PRJ-2025-044 | Revision: 3.0 Final
1. CCTV SYSTEM SUMMARY:
   - Main NVR 1: Hikvision DS-9664NI-I8 | IP: 192.168.10.200 | Port: 8000 / RTSP 554 | HTTP 80
   - Secondary NVR 2: Hikvision DS-7732NI-I4 | IP: 192.168.10.201
   - Total Cameras: 64 IP Cameras on VLAN 10 (Subnet 192.168.10.0/24)
   - Gate / Outdoor Cameras: IP 192.168.10.101 to 192.168.10.120
   - Emergency & ICU Cameras: IP 192.168.10.121 to 192.168.10.145
   - Cam 14 (ICU Corridor): IP 192.168.10.114 | Switch SW-02 Port 14
   - Cam 08 (Emergency Gate): IP 192.168.10.108 | Switch SW-01 Port 8
2. TELEPHONY (PBX & VOIP):
   - PBX Model: Yeastar P570 Appliance | IP: 192.168.20.10 | Web Port: 8088 | SIP Port: 5060 (UDP/TCP)
   - Extensions Range: 101 to 180 (Total 80 IP Phones provisioned)
   - Main Reception Extension: 101 / 102
   - ICU Nursing Station: Ext 140
   - Emergency Desk Direct: Ext 100
   - STC SIP Trunk: Pilot Number +966 11 488 9000 (20 concurrent SIP channels)
3. NETWORK SCHEME:
   - Core Router: MikroTik CCR2004 | LAN IP: 192.168.1.1
   - VLAN 10 (CCTV): 192.168.10.1/24 (Gateway: 192.168.10.1)
   - VLAN 20 (VoIP): 192.168.20.1/24 (Gateway: 192.168.20.1)
   - VLAN 30 (Hospital LAN): 192.168.30.1/24
   - AnyDesk Remote Server ID: 994 210 883 (Hospital IT Jump Server)
    `
  },
  {
    id: 'doc_safwa_net_diag',
    clientId: 'client_safwa',
    title: 'Hospital Core Network Topology & VLAN Diagram',
    category: 'Network Diagram',
    fileName: 'AlSafwa_Network_Topology_Schematic.pdf',
    fileType: 'pdf',
    fileSize: '3.2 MB',
    revision: 'Rev 2.1',
    description: 'Detailed schematic showing MikroTik core router, Cisco Catalyst distribution switches, VLAN tags, and fiber uplinks.',
    uploadedBy: 'Eng. Youssef El-Sayed',
    uploadedAt: '2025-01-18',
    visibility: 'client_visible',
    contentSnippet: `
VLAN 10: 192.168.10.0/24 (CCTV Video Stream - Isolated QoS High)
VLAN 20: 192.168.20.0/24 (VoIP Voice SIP/RTP - Strict Priority DSCP EF)
VLAN 30: 192.168.30.0/24 (Hospital HIS & Medical Workstations)
VLAN 40: 192.168.40.0/24 (Guest Wi-Fi Isolated Bandwidth Capped)
DHCP Server hosted on MikroTik 192.168.1.1 with Lease Time 24h.
DNS Servers: 1.1.1.1, 8.8.8.8, 192.168.1.1.
    `
  },
  {
    id: 'doc_safwa_cctv_dwg',
    clientId: 'client_safwa',
    title: 'Hospital Floor Plans & CCTV Camera Placement Drawing',
    category: 'CCTV Drawing',
    fileName: 'AlSafwa_Hospital_CCTV_Floor_Layout_DWG.pdf',
    fileType: 'dwg',
    fileSize: '8.5 MB',
    revision: 'Rev 3',
    description: 'CAD drawing indicating field of view, focal length, lens angle, and cable tray paths for all 64 CCTV cameras.',
    uploadedBy: 'Eng. Ahmed Al-Ghamdi',
    uploadedAt: '2025-01-22',
    visibility: 'client_visible',
    contentSnippet: `
Ground Floor: 22 Dome Cameras (Cam 01 - Cam 22).
First Floor Wards: 18 Dome Cameras (Cam 23 - Cam 40).
Second Floor ICU & Surgery: 14 Dome Cameras (Cam 41 - Cam 54).
Perimeter & Parking: 10 Bullet Cameras with IR (Cam 55 - Cam 64).
    `
  },
  {
    id: 'doc_safwa_pbx_ext',
    clientId: 'client_safwa',
    title: 'PBX Extension Directory & SIP Trunk Routing Schedule',
    category: 'PBX Extension List',
    fileName: 'AlSafwa_PBX_Extensions_Schedule.xlsx',
    fileType: 'xlsx',
    fileSize: '1.1 MB',
    revision: 'Rev 4',
    description: 'Authorized phone extension mapping, department names, caller IDs, and IVR menu options.',
    uploadedBy: 'Eng. Bilal Hassan',
    uploadedAt: '2025-06-10',
    visibility: 'client_visible',
    contentSnippet: `
Ext 100: Emergency Dispatch / ER Reception (Hunting Group 1)
Ext 101-105: Main Information & Billing Reception
Ext 110-120: Outpatient Clinic Desks
Ext 130-135: Radiology & Laboratory
Ext 140: 2nd Floor ICU Nursing Central Station (Grandstream GRP2614 IP Phone)
Ext 150-160: Pharmacy & Medical Supplies
Ext 170-175: Hospital Administration & Accounts
Ext 180: Security Control Command Desk
    `
  },
  {
    id: 'doc_safwa_contract',
    clientId: 'client_safwa',
    title: 'Smart Level Comprehensive Maintenance Service Agreement',
    category: 'Maintenance Contract',
    fileName: 'SmartLevel_AlSafwa_Comprehensive_Maintenance_Contract.pdf',
    fileType: 'pdf',
    fileSize: '2.4 MB',
    revision: 'Rev 1',
    description: 'Signed annual SLA contract with 24/7 VIP coverage, 15-min response guarantee, and monthly preventive visits.',
    uploadedBy: 'Eng. Tariq Al-Mansoor',
    uploadedAt: '2025-01-05',
    visibility: 'client_visible',
    contentSnippet: `
Contract Number: MC-2025-SAFWA-01 | Validity: 01 Jan 2025 to 31 Dec 2026
SLA Tier: VIP Enterprise (24/7 Emergency Remote & On-Site Support)
Included Services: CCTV, PBX/VoIP, Core Routing, Wi-Fi, Biometric Access.
Preventive Visits: Monthly scheduled inspection on first Sunday of every month.
Response Target: Remote 15 mins, On-site Emergency 60 mins.
    `
  },

  // Al-Riyadh Logistics Documents
  {
    id: 'doc_rlog_handover',
    clientId: 'client_logistics',
    title: 'Al-Riyadh Logistics Hub Technical Handover & Device Catalog',
    category: 'Handover Document',
    fileName: 'RLOG_SmartLevel_System_Handover.pdf',
    fileType: 'pdf',
    fileSize: '3.9 MB',
    revision: 'Rev 1.2',
    description: 'Handover documentation for warehouse perimeter CCTV and industrial Wi-Fi APs.',
    uploadedBy: 'Eng. Ahmed Al-Ghamdi',
    uploadedAt: '2025-03-15',
    visibility: 'client_visible',
    contentSnippet: `
Dahua NVR5864-4KS2 IP: 10.50.10.250 | Web GUI Port 80
Core MikroTik CCR1036 IP: 10.50.1.1 | Subnet 10.50.0.0/16
Warehouse Wi-Fi SSID: RLOG-Industrial-5G | VLAN 50
AnyDesk ID: 412 889 001
    `
  }
];

export const INITIAL_KNOWLEDGE_BASE: KnowledgeBaseArticle[] = [
  {
    id: 'kb_cctv_01',
    service: 'CCTV',
    brand: 'Hikvision',
    deviceType: 'Camera / NVR',
    model: 'DS-2CD Series / DS-96xx NVR',
    issueTitle: 'Camera Shows Offline / No Video on NVR Channel',
    possibleCauses: [
      'PoE switch port port-power budget tripped or loose RJ45 connector',
      'IP address conflict on CCTV VLAN',
      'Camera password changed or out of sync with NVR registration table',
      'Damaged patch cord or outdoor water ingress in junction box'
    ],
    diagnosticQuestions: [
      'Is only this specific camera offline or are multiple cameras on the same switch down?',
      'Check the PoE switch LED for that port: is the Link/Act light blinking amber/green or completely off?',
      'Can you ping the camera IP address (e.g. 192.168.10.x) from the NVR network ping utility?'
    ],
    troubleshootingSteps: [
      'Step 1: Check the physical PoE switch port LED. If off, reseat the RJ45 cable firmly into the switch port until it clicks.',
      'Step 2: If the switch port LED is off, perform a power cycle on the specific PoE port (or unplug and plug back in after 10 seconds).',
      'Step 3: Access NVR web GUI > Camera Management. Check if error states "Invalid Username or Password" (Error Code 0x10) or "Network Unreachable".',
      'Step 4: If Network Unreachable, verify IP address settings against client CCTV Handover Document.'
    ],
    solution: 'Reseating PoE cable or rebooting PoE port restores power. If password mismatch, update credentials in NVR Camera Management menu.',
    isApprovedByAdmin: true,
    approvedBy: 'Eng. Tariq Al-Mansoor',
    approvedAt: '2025-02-01',
    usageCount: 84,
    successRate: 0.88
  },
  {
    id: 'kb_pbx_01',
    service: 'PBX',
    brand: 'Yeastar',
    model: 'P-Series (P550 / P560 / P570)',
    deviceType: 'PBX / VoIP Phone',
    issueTitle: 'Extension Registration Failed / Cannot Make or Receive Calls',
    possibleCauses: [
      'IP phone lost DHCP IP or moved to incorrect data VLAN without Voice VLAN tag',
      'SIP server IP address mismatch in phone web configuration',
      'PBX SIP registration port (5060/5061) blocked by local software firewall',
      'Extension disabled in Yeastar PBX extensions manager'
    ],
    diagnosticQuestions: [
      'What error message appears on the IP phone LCD screen (e.g. "No Service", "Registering...", "Authentication Failed")?',
      'Is the IP phone connected to the PC or the Wall LAN port with Voice VLAN 20 enabled?',
      'Can other extensions in the same department make internal calls?'
    ],
    troubleshootingSteps: [
      'Step 1: Inspect the IP phone screen. If "Registering...", verify the network cable is connected to the Internet/LAN port on the back of the phone.',
      'Step 2: Check phone IP address by pressing the OK button or Menu > Status. Confirm it is on the VoIP Subnet (e.g. 192.168.20.x).',
      'Step 3: If on wrong IP subnet (e.g. 192.168.1.x or 192.168.30.x), reboot phone to re-acquire Voice VLAN 20 DHCP option.',
      'Step 4: Check Yeastar PBX Web GUI at http://[PBX_IP]:8088 > PBX Status > Extensions to verify registration status.'
    ],
    solution: 'Rebooting phone on dedicated Voice VLAN or verifying PBX IP (192.168.20.10) in SIP Server 1 field re-establishes registration.',
    isApprovedByAdmin: true,
    approvedBy: 'Eng. Bilal Hassan',
    approvedAt: '2025-02-15',
    usageCount: 62,
    successRate: 0.92
  },
  {
    id: 'kb_net_01',
    service: 'Network',
    brand: 'MikroTik',
    model: 'RouterOS v7 / CCR Series',
    deviceType: 'Router / Firewall',
    issueTitle: 'Slow Internet or Specific Websites Not Loading / DNS Issue',
    possibleCauses: [
      'DNS cache corrupted or primary ISP DNS server timeout',
      'DHCP pool exhausted on local subnet',
      'Bandwidth saturated by unthrottled large backup or video stream',
      'Dual-WAN failover triggered due to primary ISP fiber attenuation'
    ],
    diagnosticQuestions: [
      'Are all office workstations experiencing slow speeds or only Wi-Fi clients?',
      'Can you open sites using direct IP (e.g. https://1.1.1.1) versus domain names?',
      'Are the WAN link LEDs on the MikroTik router steady green or blinking amber?'
    ],
    troubleshootingSteps: [
      'Step 1: Check MikroTik Winbox/Web GUI > IP > DNS. Ensure Cache Size is normal and DNS servers include 1.1.1.1 and 8.8.8.8.',
      'Step 2: Flush DNS cache on router: `/ip dns cache flush`.',
      'Step 3: Check IP > DHCP Server > Leases. Verify available IP addresses remain in the pool.',
      'Step 4: Check Interfaces > WAN traffic monitor to identify high-bandwidth consuming local IPs.'
    ],
    solution: 'Flushing DNS cache and applying QoS Simple Queues in MikroTik restores balanced internet distribution.',
    isApprovedByAdmin: true,
    approvedBy: 'Eng. Youssef El-Sayed',
    approvedAt: '2025-03-01',
    usageCount: 57,
    successRate: 0.86
  },
  {
    id: 'kb_cctv_02',
    service: 'CCTV',
    brand: 'Hikvision / Dahua',
    model: 'All NVR / DVR Series',
    deviceType: 'NVR',
    issueTitle: 'NVR Beeping Constantly / HDD Storage Exception',
    possibleCauses: [
      'Hard Disk Drive (HDD) S.M.A.R.T. bad sector failure or uninitialized state',
      'IP conflict warning buzzer active in Exception settings',
      'Video loss alarm triggered on disconnected camera channel'
    ],
    diagnosticQuestions: [
      'What icon is flashing on the top-right corner of the NVR monitor (HDD icon with red X, or Warning Triangle)?',
      'How many hard drives are installed inside the NVR?',
      'Did a power outage occur prior to the beeping?'
    ],
    troubleshootingSteps: [
      'Step 1: Log in to NVR via local monitor or Web GUI.',
      'Step 2: Navigate to Storage > Storage Device (or HDD Management).',
      'Step 3: Review the status column for each HDD: Healthy (Normal), Uninitialized, or Error.',
      'Step 4: If Uninitialized, select the drive and click Format/Initialize. If Error/S.M.A.R.T. Bad, mute the buzzer in Exception > Event settings and schedule drive replacement.'
    ],
    solution: 'Muting buzzer temporarily in Exception settings stops audible alarm while RMA replacement disk is arranged.',
    isApprovedByAdmin: true,
    approvedBy: 'Eng. Ahmed Al-Ghamdi',
    approvedAt: '2025-04-10',
    usageCount: 39,
    successRate: 0.94
  }
];

export const INITIAL_AI_RESOLVED_INCIDENTS: AIResolvedIncident[] = [
  {
    id: 'AI-2026-00101',
    clientId: 'client_safwa',
    clientName: 'Al-Safwa Specialized Hospital',
    service: 'PBX',
    deviceId: 'dev_safwa_pbx',
    deviceName: 'Yeastar P570 Appliance PBX',
    originalIssue: 'Staff in Radiology cannot call Nursing Station on Ext 140',
    aiDiagnosis: 'Extension 140 was in "Do Not Disturb (DND)" mode on the physical Grandstream GRP2614 IP Phone after shift changeover.',
    questionsAsked: [
      'Does Ext 140 display a crescent moon or red DND icon on its screen?',
      'Does the caller hear a busy signal immediately or rapid busy tone?'
    ],
    troubleshootingSteps: [
      'Guided user to locate the dedicated "DND" softkey on the Grandstream phone screen.',
      'Instructed user to press DND softkey once to toggle status back to "Available".',
      'Performed test call from Ext 130 to Ext 140.'
    ],
    customerResponses: [
      'Yes, there was a red icon on the top right.',
      'We pressed the DND button and the icon disappeared!',
      'Call is ringing and working now. Thank you!'
    ],
    documentsConsulted: [
      'SmartLevel_AlSafwa_Handover_Rev3.pdf',
      'AlSafwa_PBX_Extensions_Schedule.xlsx'
    ],
    knowledgeArticlesUsed: ['kb_pbx_01'],
    finalSolution: 'Disabled DND mode via phone keypad. Extension 140 restored to active call receiving state.',
    customerConfirmation: true,
    customerConfirmedAt: '2026-08-18T10:14:20Z',
    resolutionTimeMinutes: 4,
    aiModel: 'gemini-3.7-flash',
    confidenceScore: 0.98,
    status: 'verified_by_admin',
    createdAt: '2026-08-18T10:10:00Z'
  },
  {
    id: 'AI-2026-00102',
    clientId: 'client_safwa',
    clientName: 'Al-Safwa Specialized Hospital',
    service: 'CCTV',
    deviceId: 'dev_safwa_nvr1',
    deviceName: 'Hikvision DS-9664NI-I8 NVR',
    originalIssue: 'How do we find our main NVR IP address and live RTSP stream link for security office?',
    aiDiagnosis: 'Client requested specific IP and port configuration from their authorized handover records.',
    questionsAsked: [
      'Do you need the web viewing IP or the direct RTSP stream URL for the security video wall?'
    ],
    troubleshootingSteps: [
      'Retrieved verified IP from Smart Level Handover Rev 3 document (192.168.10.200).',
      'Provided standard web port 80/8000 and RTSP URL format `rtsp://admin:[password]@192.168.10.200:554/Streaming/Channels/101`.'
    ],
    customerResponses: [
      'We needed the web IP and RTSP port. This worked perfectly on our security console.'
    ],
    documentsConsulted: ['SmartLevel_AlSafwa_Handover_Rev3.pdf'],
    knowledgeArticlesUsed: ['kb_cctv_01'],
    finalSolution: 'Provided authoritative NVR IP 192.168.10.200 and streaming ports from official handover document.',
    customerConfirmation: true,
    customerConfirmedAt: '2026-08-20T14:32:10Z',
    resolutionTimeMinutes: 2,
    aiModel: 'gemini-3.7-flash',
    confidenceScore: 0.99,
    status: 'verified_by_admin',
    createdAt: '2026-08-20T14:30:00Z'
  },
  {
    id: 'AI-2026-00103',
    clientId: 'client_logistics',
    clientName: 'Al-Riyadh Logistics & Warehousing Hub',
    service: 'Network',
    deviceId: 'dev_rlog_router',
    deviceName: 'MikroTik CCR1036',
    originalIssue: 'Warehouse Wi-Fi handheld scanners losing connection in Zone B',
    aiDiagnosis: 'Handheld scanners were attempting to connect to 2.4GHz legacy SSID with low transmit power.',
    questionsAsked: [
      'Are the handheld barcode scanners 5GHz compatible or 2.4GHz only?'
    ],
    troubleshootingSteps: [
      'Instructed IT staff to switch scanner network profile to `RLOG-Industrial-5G` per Handover Doc Rev 1.2.',
      'Verified fast roaming 802.11r was enabled.'
    ],
    customerResponses: [
      'Connecting to RLOG-Industrial-5G resolved the disconnection immediately across all 8 handheld scanners.'
    ],
    documentsConsulted: ['RLOG_SmartLevel_System_Handover.pdf'],
    knowledgeArticlesUsed: ['kb_net_01'],
    finalSolution: 'Re-associated industrial scanners to dedicated 5GHz Wi-Fi SSID with verified signal coverage.',
    customerConfirmation: true,
    customerConfirmedAt: '2026-08-21T09:45:00Z',
    resolutionTimeMinutes: 6,
    aiModel: 'gemini-3.7-flash',
    confidenceScore: 0.96,
    status: 'resolved',
    createdAt: '2026-08-21T09:39:00Z'
  }
];

export const INITIAL_TICKETS: Ticket[] = [
  {
    id: 'SL-2026-000125',
    clientId: 'client_safwa',
    clientName: 'Al-Safwa Specialized Hospital',
    customerPriority: 'VIP',
    service: 'CCTV',
    deviceId: 'dev_safwa_cam14',
    deviceName: 'Camera #14 (2nd Floor ICU Corridor)',
    title: 'ICU Corridor Camera #14 Offline After Storm',
    problemDescription: 'The camera in the 2nd Floor ICU Corridor (Cam 14) went dark on the main monitoring screen this morning. Gemini AI troubleshooting attempted to ping 192.168.10.114 but host is unreachable. PoE switch port 14 amber light is solid. Requires technician physical inspection.',
    status: 'in_progress',
    supportMethod: 'site_visit',
    anydeskId: '994 210 883',
    anydeskPassword: '*** (Secured in AnyDesk vault)',
    contactPerson: 'Dr. Faisal Al-Zahrani',
    contactNumber: '+966 50 999 1122',
    attachments: [
      'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600&auto=format&fit=crop&q=80'
    ],
    aiIncidentRef: 'AI-DIAG-2026-099',
    aiDiagnosis: 'Physical layer disconnection or PoE power delivery failure on Cisco Catalyst SW-02 Port 14.',
    aiTroubleshootingAttempted: [
      'Verified NVR status: Cam 14 channel status: Network Unreachable (192.168.10.114)',
      'Attempted remote ping from MikroTik gateway: 100% packet loss',
      'Client verified PoE port 14 LED on switch is solid amber (fault/overcurrent state)'
    ],
    aiDocumentsChecked: [
      'SmartLevel_AlSafwa_Handover_Rev3.pdf',
      'AlSafwa_Hospital_CCTV_Floor_Layout_DWG.pdf'
    ],
    assignedTechnicianId: 'tech_ahmed',
    assignedTechnicianName: 'Eng. Ahmed Al-Ghamdi',
    autoAssignedReason: 'Matched Skills: CCTV + Hikvision + PoE. Working hours active. Lowest active workload (2/5). VIP Priority weighted.',
    assignmentApprovedByAdmin: true,
    scheduledAt: '2026-08-23T14:30:00Z',
    scheduledDurationMinutes: 45,
    scheduledBy: 'Sarah Al-Otaibi',
    createdAt: '2026-08-23T11:00:00Z',
    slaDueTime: '2026-08-23T13:00:00Z',
    slaResponseTargetMinutes: 15,
    slaResolutionTargetHours: 2,
    slaBreached: false,
    firstResponseTime: '2026-08-23T11:08:00Z',
    notes: [
      {
        id: 'note_1',
        authorId: 'user_super_admin',
        authorName: 'Eng. Tariq Al-Mansoor',
        authorRole: 'super_admin',
        content: 'VIP Healthcare Client. Ahmed, please bring a spare Hikvision DS-2CD2143G2-I dome camera and RJ45 crimper in case the ceiling junction box took water.',
        type: 'internal',
        timestamp: '2026-08-23T11:15:00Z'
      },
      {
        id: 'note_2',
        authorId: 'user_tech_ahmed',
        authorName: 'Eng. Ahmed Al-Ghamdi',
        authorRole: 'technician',
        content: 'Technician on site at Al-Safwa Hospital. Meeting with Dr. Faisal and proceeding to 2nd Floor ICU.',
        type: 'client_visible',
        timestamp: '2026-08-23T14:20:00Z'
      }
    ],
    timeline: [
      {
        id: 'tl_1',
        timestamp: '2026-08-23T10:50:00Z',
        title: 'AI Troubleshooting Started',
        description: 'Customer reported camera offline in AI Support Assistant.',
        actorName: 'Dr. Faisal Al-Zahrani',
        actorRole: 'client',
        type: 'ai_troubleshooting'
      },
      {
        id: 'tl_2',
        timestamp: '2026-08-23T11:00:00Z',
        title: 'Ticket Escalated from AI Assistant',
        description: 'Physical layer failure confirmed. Escalated automatically with diagnostic summary.',
        actorName: 'Smart Level AI',
        actorRole: 'super_admin',
        type: 'escalation'
      },
      {
        id: 'tl_3',
        timestamp: '2026-08-23T11:01:00Z',
        title: 'Automatic Technician Assignment',
        description: 'System automatically assigned Eng. Ahmed Al-Ghamdi (CCTV Specialist, Score 98/100).',
        actorName: 'System Assignment Engine',
        actorRole: 'super_admin',
        type: 'assignment'
      },
      {
        id: 'tl_4',
        timestamp: '2026-08-23T11:12:00Z',
        title: 'Admin Reviewed & Approved',
        description: 'Assignment reviewed and confirmed by Sarah Al-Otaibi.',
        actorName: 'Sarah Al-Otaibi',
        actorRole: 'admin',
        type: 'assignment'
      },
      {
        id: 'tl_5',
        timestamp: '2026-08-23T11:30:00Z',
        title: 'Site Visit Appointment Scheduled',
        description: 'Scheduled for Today at 14:30 KSA Time.',
        actorName: 'Sarah Al-Otaibi',
        actorRole: 'admin',
        type: 'schedule'
      }
    ]
  },
  {
    id: 'SL-2026-000126',
    clientId: 'client_noor',
    clientName: 'Al-Noor Financial Tower',
    customerPriority: 'NORMAL',
    service: 'PBX',
    deviceId: 'dev_noor_pbx',
    deviceName: 'Yeastar P570 PBX',
    title: 'Executive Floor Outbound Calls Failing (SIP Trunk Error 403)',
    problemDescription: 'Staff on 18th floor attempting to dial international numbers receive error message "Call cannot be completed as dialed". Internal extension to extension calls work normally.',
    status: 'auto_assigned',
    supportMethod: 'remote',
    anydeskId: '551 092 114',
    contactPerson: 'Bader Al-Mutairi',
    contactNumber: '+966 53 222 6655',
    aiIncidentRef: 'AI-DIAG-2026-104',
    aiDiagnosis: 'SIP Trunk Outbound Route dialing rule restriction or carrier credit block on international prefix.',
    aiTroubleshootingAttempted: [
      'Tested internal extension 201 to 205: Audio 2-way OK',
      'Checked PBX SIP registration status: STC SIP Trunk Registered',
      'Outbound rule for 00 / 011 prefix requires verification'
    ],
    aiDocumentsChecked: ['AlNoor_PBX_Config_Doc.pdf'],
    assignedTechnicianId: 'tech_bilal',
    assignedTechnicianName: 'Eng. Bilal Hassan',
    autoAssignedReason: 'Matched Skills: PBX + Yeastar + VoIP + SIP. Normal Priority queue. Active workload 1/4.',
    assignmentApprovedByAdmin: false, // Waiting for Admin review
    createdAt: '2026-08-23T12:15:00Z',
    slaDueTime: '2026-08-23T16:00:00Z',
    slaResponseTargetMinutes: 60,
    slaResolutionTargetHours: 8,
    slaBreached: false,
    notes: [],
    timeline: [
      {
        id: 'tl_10',
        timestamp: '2026-08-23T12:15:00Z',
        title: 'Ticket Created & Auto-Assigned',
        description: 'Auto-assigned to Eng. Bilal Hassan (Waiting for Admin Review).',
        actorName: 'System Assignment Engine',
        actorRole: 'super_admin',
        type: 'assignment'
      }
    ]
  },
  {
    id: 'SL-2026-000124',
    clientId: 'client_logistics',
    clientName: 'Al-Riyadh Logistics & Warehousing Hub',
    customerPriority: 'VIP',
    service: 'Network',
    deviceId: 'dev_rlog_router',
    deviceName: 'MikroTik CCR1036',
    title: 'Secondary Mobily Backup Internet Link Packet Loss',
    problemDescription: 'Failover simulation showed 40% packet loss on secondary fiber line when primary was disconnected.',
    status: 'resolved',
    supportMethod: 'remote',
    anydeskId: '412 889 001',
    contactPerson: 'Eng. Khalid Al-Olayan',
    contactNumber: '+966 55 444 8877',
    assignedTechnicianId: 'tech_youssef',
    assignedTechnicianName: 'Eng. Youssef El-Sayed',
    autoAssignedReason: 'Matched Skills: MikroTik + Networking + Firewall.',
    assignmentApprovedByAdmin: true,
    createdAt: '2026-08-22T09:00:00Z',
    slaDueTime: '2026-08-22T11:00:00Z',
    slaResponseTargetMinutes: 15,
    slaResolutionTargetHours: 2,
    slaBreached: false,
    firstResponseTime: '2026-08-22T09:10:00Z',
    resolvedAt: '2026-08-22T10:25:00Z',
    closedAt: '2026-08-22T10:40:00Z',
    resolutionSummary: 'Corrected MTU mismatch on MikroTik SFP+ interface for Mobily media converter. Set MTU to 1500 with MSS clamping. Ping test shows 0% loss under full saturation.',
    notes: [
      {
        id: 'n_3',
        authorId: 'user_tech_youssef',
        authorName: 'Eng. Youssef El-Sayed',
        authorRole: 'technician',
        content: 'Remote AnyDesk session completed. MTU and MSS clamping adjusted on MikroTik interface sfp-sfpplus2. Redundant failover tested successfully.',
        type: 'client_visible',
        timestamp: '2026-08-22T10:20:00Z'
      }
    ],
    timeline: [
      {
        id: 'tl_20',
        timestamp: '2026-08-22T09:00:00Z',
        title: 'VIP Ticket Escalated',
        description: 'Auto-assigned to Eng. Youssef El-Sayed.',
        actorName: 'System',
        actorRole: 'super_admin',
        type: 'creation'
      },
      {
        id: 'tl_21',
        timestamp: '2026-08-22T10:25:00Z',
        title: 'Ticket Resolved',
        description: 'MTU settings corrected and verified with client.',
        actorName: 'Eng. Youssef El-Sayed',
        actorRole: 'technician',
        type: 'resolution'
      }
    ]
  }
];

export const INITIAL_APPOINTMENTS: AppointmentSlot[] = [
  {
    id: 'apt_1',
    ticketId: 'SL-2026-000125',
    ticketNumber: 'SL-2026-000125',
    clientId: 'client_safwa',
    clientName: 'Al-Safwa Specialized Hospital',
    technicianId: 'tech_ahmed',
    technicianName: 'Eng. Ahmed Al-Ghamdi',
    date: '2026-08-23',
    startTime: '14:30',
    endTime: '15:15',
    durationMinutes: 45,
    supportMethod: 'site_visit',
    status: 'confirmed',
    notes: 'ICU Corridor CCTV hardware inspection and PoE line re-termination.'
  },
  {
    id: 'apt_2',
    ticketId: 'SL-2026-000126',
    ticketNumber: 'SL-2026-000126',
    clientId: 'client_noor',
    clientName: 'Al-Noor Financial Tower',
    technicianId: 'tech_bilal',
    technicianName: 'Eng. Bilal Hassan',
    date: '2026-08-24',
    startTime: '09:30',
    endTime: '10:00',
    durationMinutes: 30,
    supportMethod: 'remote',
    status: 'confirmed',
    notes: 'Remote AnyDesk session to review Yeastar P570 outbound route prefix filters.'
  }
];

export const INITIAL_PREVENTIVE_TASKS: PreventiveMaintenanceTask[] = [
  {
    id: 'pm_1',
    clientId: 'client_safwa',
    clientName: 'Al-Safwa Specialized Hospital',
    contractNumber: 'MC-2025-SAFWA-01',
    title: 'Monthly Hospital CCTV & NVR Health Audit',
    service: 'CCTV',
    frequency: 'Monthly',
    nextDueDate: '2026-09-07',
    assignedTechnicianId: 'tech_ahmed',
    assignedTechnicianName: 'Eng. Ahmed Al-Ghamdi',
    status: 'scheduled',
    checklist: [
      { item: 'Inspect 64 camera physical lenses and clean exterior glass', completed: false },
      { item: 'Check 8x 10TB NVR RAID array health & S.M.A.R.T. status', completed: false },
      { item: 'Verify 45-day video retention compliance on all channels', completed: false },
      { item: 'Measure PoE switch power draw and voltage stability', completed: false },
      { item: 'Check time synchronization (NTP) across all NVRs and cameras', completed: false }
    ],
    lastCompletedDate: '2026-08-03'
  },
  {
    id: 'pm_2',
    clientId: 'client_safwa',
    clientName: 'Al-Safwa Specialized Hospital',
    contractNumber: 'MC-2025-SAFWA-01',
    title: 'Monthly PBX SIP Trunk & Backup Inspection',
    service: 'PBX',
    frequency: 'Monthly',
    nextDueDate: '2026-09-07',
    assignedTechnicianId: 'tech_bilal',
    assignedTechnicianName: 'Eng. Bilal Hassan',
    status: 'scheduled',
    checklist: [
      { item: 'Export automated PBX full configuration backup offsite', completed: false },
      { item: 'Test Emergency Line (Ext 100) failover routing', completed: false },
      { item: 'Inspect SIP Trunk jitter, packet loss and MOS call quality scores', completed: false },
      { item: 'Review extension registration logs and CDR statistics', completed: false }
    ],
    lastCompletedDate: '2026-08-03'
  },
  {
    id: 'pm_3',
    clientId: 'client_logistics',
    clientName: 'Al-Riyadh Logistics & Warehousing Hub',
    contractNumber: 'MC-2025-RLOG-04',
    title: 'Quarterly Core Network & UPS Load Test',
    service: 'Network',
    frequency: 'Quarterly',
    nextDueDate: '2026-09-15',
    assignedTechnicianId: 'tech_youssef',
    assignedTechnicianName: 'Eng. Youssef El-Sayed',
    status: 'scheduled',
    checklist: [
      { item: 'Check MikroTik RouterOS firmware update and security patches', completed: false },
      { item: 'Simulate Dual WAN failover transition delay', completed: false },
      { item: 'Perform 15-minute UPS battery discharge test under 6kW load', completed: false },
      { item: 'Inspect optical fiber patch leads and SFP+ transceiver light levels', completed: false }
    ],
    lastCompletedDate: '2026-06-15'
  }
];

export const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  {
    id: 'notif_1',
    targetRole: 'super_admin',
    title: 'VIP Ticket Escalated',
    message: 'Ticket #SL-2026-000125 (Al-Safwa Hospital) automatically assigned to Eng. Ahmed Al-Ghamdi. Site visit scheduled today at 14:30 KSA.',
    type: 'vip',
    channel: 'in_app',
    read: false,
    link: 'tickets',
    createdAt: '2026-08-23T11:01:00Z'
  },
  {
    id: 'notif_2',
    targetRole: 'admin',
    title: 'Assignment Waiting For Review',
    message: 'Ticket #SL-2026-000126 (Al-Noor Tower) auto-assigned to Eng. Bilal Hassan. Requires Support Manager approval.',
    type: 'assignment',
    channel: 'in_app',
    read: false,
    link: 'tickets',
    createdAt: '2026-08-23T12:16:00Z'
  },
  {
    id: 'notif_3',
    targetRole: 'super_admin',
    title: 'Account Expiry Notice (7 Days)',
    message: 'Bait Al-Shiraa Trading Est. account validity expires on 30 Aug 2026. Action required for renewal.',
    type: 'account_expiry',
    channel: 'in_app',
    read: false,
    link: 'contracts',
    createdAt: '2026-08-23T08:00:00Z'
  },
  {
    id: 'notif_4',
    targetRole: 'super_admin',
    title: 'Maintenance Contract Expiring Soon',
    message: 'Al-Riyadh Logistics & Warehousing Hub maintenance agreement expires in 23 days (15 Sep 2026).',
    type: 'maintenance_expiry',
    channel: 'in_app',
    read: false,
    link: 'contracts',
    createdAt: '2026-08-23T08:00:00Z'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'aud_1',
    userId: 'user_super_admin',
    userName: 'Eng. Tariq Al-Mansoor',
    userRole: 'super_admin',
    action: 'USER_LOGIN',
    targetEntity: 'User',
    targetId: 'user_super_admin',
    details: 'Super Admin successfully authenticated via 2FA from Riyadh Operations Console.',
    ipAddress: '176.44.12.98 (KSA STC Fiber)',
    timestamp: '2026-08-23T12:30:00Z'
  },
  {
    id: 'aud_2',
    userId: 'system',
    userName: 'Smart Level Auto Assignment Engine',
    userRole: 'super_admin',
    action: 'AUTO_ASSIGN_TECHNICIAN',
    targetEntity: 'Ticket',
    targetId: 'SL-2026-000125',
    details: 'Evaluated 4 technicians for CCTV & PoE skill match. Assigned Eng. Ahmed Al-Ghamdi (Workload: 2/5, Score: 98).',
    oldValue: 'Unassigned',
    newValue: 'Eng. Ahmed Al-Ghamdi',
    ipAddress: '127.0.0.1 (Internal Engine)',
    timestamp: '2026-08-23T11:01:00Z'
  },
  {
    id: 'aud_3',
    userId: 'user_admin_sarah',
    userName: 'Sarah Al-Otaibi',
    userRole: 'admin',
    action: 'APPROVE_ASSIGNMENT',
    targetEntity: 'Ticket',
    targetId: 'SL-2026-000125',
    details: 'Support Manager reviewed and approved auto-assignment for VIP client Al-Safwa Hospital.',
    ipAddress: '176.44.12.102',
    timestamp: '2026-08-23T11:12:00Z'
  },
  {
    id: 'aud_4',
    userId: 'user_admin_sarah',
    userName: 'Sarah Al-Otaibi',
    userRole: 'admin',
    action: 'SCHEDULE_APPOINTMENT',
    targetEntity: 'Schedule',
    targetId: 'apt_1',
    details: 'Booked Site Visit on 23-Aug-2026 at 14:30 KSA for Ticket #SL-2026-000125.',
    ipAddress: '176.44.12.102',
    timestamp: '2026-08-23T11:30:00Z'
  },
  {
    id: 'aud_5',
    userId: 'gemini_ai',
    userName: 'Gemini AI Assistant',
    userRole: 'super_admin',
    action: 'RECORD_AI_INCIDENT',
    targetEntity: 'AI Incident',
    targetId: 'AI-2026-00101',
    details: 'Successfully diagnosed and solved PBX Ext 140 DND mode for Al-Safwa Hospital. Full resolution logged.',
    ipAddress: '127.0.0.1',
    timestamp: '2026-08-18T10:14:20Z'
  }
];
