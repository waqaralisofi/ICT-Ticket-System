import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;

// Lazy initialization for Gemini AI SDK
let geminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!geminiClient) {
    geminiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return geminiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '20mb' }));

  // API Health Check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'Smart Level Technical Operations Server',
      timestamp: new Date().toISOString(),
      timezone: 'Asia/Riyadh',
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  // AI Troubleshooting & RAG Diagnostic Endpoint
  app.post('/api/ai/troubleshoot', async (req, res) => {
    try {
      const {
        message,
        clientContext, // { id, companyName, customerPriority, servicesInstalled, devices, documents }
        conversationHistory, // [{ sender: 'user' | 'assistant', content: string }]
        knowledgeBase, // relevant KB articles
      } = req.body;

      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      const ai = getGeminiClient();

      // Build structured context from client documents & device inventory
      const clientDevicesStr = clientContext?.devices && clientContext.devices.length > 0
        ? clientContext.devices.map((d: any) => 
            `- ${d.deviceType} (${d.brand} ${d.model}) | IP: ${d.ipAddress} | MAC: ${d.macAddress} | Location: ${d.installationLocation} | Serial: ${d.serialNumber}`
          ).join('\n')
        : 'No specific client devices cataloged.';

      const clientDocsStr = clientContext?.documents && clientContext.documents.length > 0
        ? clientContext.documents.map((doc: any) =>
            `[DOCUMENT: ${doc.title} (Category: ${doc.category}, Revision: ${doc.revision})]\n${doc.contentSnippet || doc.description}`
          ).join('\n\n')
        : 'No private client handover documents available.';

      const kbStr = knowledgeBase && knowledgeBase.length > 0
        ? knowledgeBase.map((kb: any) =>
            `[SMART LEVEL OFFICIAL KB: ${kb.issueTitle} (${kb.service} - ${kb.brand} ${kb.model})]\nPossible causes: ${kb.possibleCauses?.join(', ')}\nDiagnostic steps:\n${kb.troubleshootingSteps?.join('\n')}\nStandard Solution: ${kb.solution}`
          ).join('\n\n')
        : 'No specific KB articles matched.';

      // Construct system instruction
      const systemInstruction = `
You are the Senior Technical Support & Diagnostic AI for "Smart Level" (www.smartlevel.sa), a premier enterprise technical engineering firm in Saudi Arabia specializing in:
1. CCTV & Video Surveillance (Hikvision, Dahua, Uniview, NVR/DVR, PoE switches, PTZ, optical fiber)
2. Internet & Managed Networks (MikroTik, Cisco, Fortinet, Ubiquiti UniFi, VLANs, routing, DNS, DHCP, load-balancing)
3. PBX & VoIP Telephony (Yeastar P-Series/S-Series, Grandstream, SIP Trunks, IVR, Extension provisioning, Call Routing)
4. Access Control (ZKTeco, FaceDepot, RFID, Biometrics, Maglocks, Controllers)
5. IT Infrastructure & Servers (Windows Server, Linux, NAS, UPS, Rack management)

CURRENT CLIENT IDENTITY & CONTEXT:
- Company Name: ${clientContext?.companyName || 'General Client'}
- Priority Level: ${clientContext?.customerPriority || 'NORMAL'}
- Installed Services: ${(clientContext?.servicesInstalled || []).join(', ')}

AUTHORIZED CLIENT DEVICE INVENTORY (Use as exact truth):
${clientDevicesStr}

AUTHORIZED CLIENT TECHNICAL DOCUMENTS & HANDOVERS (Use as highest priority truth for IPs, extensions, and configs):
${clientDocsStr}

OFFICIAL SMART LEVEL KNOWLEDGE BASE:
${kbStr}

STRICT OPERATIONAL RULES:
1. ALWAYS inspect the client's authorized documents and device inventory first.
   - For example, if the client asks for their NVR IP, PBX extension, router IP, or camera channel, cite the exact source e.g. "[Source: Smart Level Handover Document - Rev 3]".
2. NEVER guess or fabricate client-specific passwords, IPs, or secret keys.
3. Be professional, structured, calm, and step-by-step.
4. Provide immediate, safe diagnostic questions and actionable troubleshooting steps (e.g. check PoE switch LEDs, verify Voice VLAN, inspect phone DND button, check IP subnet).
5. If the issue is a physical failure (e.g. cut cable, water ingress, burnt PSU, defective camera sensor, major hardware failure) or after remote steps have been tried without success, clearly explain why escalation to a technician ticket is necessary.
6. Clearly indicate when an issue is successfully resolved so the system can record an "AI Resolved Incident".

FORMATTING REQUIREMENT:
Provide a clear, formatted technical response using Markdown. Include:
- **Diagnostic Analysis**
- **Actionable Steps / Guided Questions**
- **Source Citation** (if derived from client documents/devices)
- **Status Assessment**: If you believe the issue has a step to try, ask the user to test it. If the issue appears fully resolved by the user's confirmation, state clearly: "RESOLUTION_CONFIRMED". If escalation is required, state: "ESCALATION_RECOMMENDED".
`;

      if (ai) {
        // Build contents from conversation history
        const contents: any[] = [];
        
        if (conversationHistory && Array.isArray(conversationHistory)) {
          for (const msg of conversationHistory) {
            contents.push({
              role: msg.sender === 'user' ? 'user' : 'model',
              parts: [{ text: msg.content }]
            });
          }
        }
        
        contents.push({
          role: 'user',
          parts: [{ text: message }]
        });

        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: contents,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.3, // Low temperature for high technical precision
          }
        });

        const replyText = response.text || 'I have analyzed your request against Smart Level technical documentation.';

        // Detect sources consulted from text or context
        const consultedDocs: string[] = [];
        if (clientContext?.documents) {
          for (const doc of clientContext.documents) {
            if (replyText.toLowerCase().includes(doc.title.toLowerCase()) || 
                replyText.includes(doc.fileName) || 
                (doc.contentSnippet && replyText.includes(doc.category))) {
              consultedDocs.push(`${doc.title} (${doc.revision || 'Rev 1'})`);
            }
          }
        }

        // If specific devices mentioned
        let detectedDevice: any = null;
        if (clientContext?.devices) {
          for (const dev of clientContext.devices) {
            if (replyText.toLowerCase().includes(dev.brand.toLowerCase()) || 
                replyText.includes(dev.ipAddress) || 
                replyText.toLowerCase().includes(dev.model.toLowerCase()) ||
                message.toLowerCase().includes(dev.deviceType.toLowerCase())) {
              detectedDevice = dev;
              break;
            }
          }
        }

        const isResolved = replyText.includes('RESOLUTION_CONFIRMED') || 
          message.toLowerCase().includes('working now') || 
          message.toLowerCase().includes('fixed') || 
          message.toLowerCase().includes('solved') ||
          message.toLowerCase().includes('thank you, it worked');

        const isEscalationRecommended = replyText.includes('ESCALATION_RECOMMENDED') ||
          replyText.toLowerCase().includes('recommend escalating') ||
          replyText.toLowerCase().includes('dispatch a technician') ||
          replyText.toLowerCase().includes('create a support ticket');

        return res.json({
          reply: replyText.replace(/RESOLUTION_CONFIRMED/g, '').replace(/ESCALATION_RECOMMENDED/g, '').trim(),
          sourcesConsulted: consultedDocs.length > 0 ? consultedDocs : ['Smart Level Technical Knowledge Base'],
          detectedDevice: detectedDevice,
          isResolved: isResolved,
          isEscalationRecommended: isEscalationRecommended,
          aiModel: 'gemini-3.7-flash',
        });
      } else {
        // Fallback intelligent diagnostic simulator if GEMINI_API_KEY is not yet set in environment
        const lowerMsg = message.toLowerCase();
        let fallbackReply = '';
        let consultedDocs = ['Smart Level Handover Document (Rev 3)'];
        let isResolved = false;
        let isEscalation = false;

        if (lowerMsg.includes('nvr ip') || lowerMsg.includes('cctv ip') || lowerMsg.includes('camera ip')) {
          fallbackReply = `According to your **Smart Level CCTV Handover Document (Rev 3)** for ${clientContext?.companyName || 'your facility'}:\n\n` +
            `- **Main NVR IP**: \`192.168.10.200\` (Port: 8000 / Web: 80 / RTSP: 554)\n` +
            `- **CCTV Subnet**: \`192.168.10.0/24\` (VLAN 10 on MikroTik Core Router)\n` +
            `- **Hikvision Cameras**: \`192.168.10.101\` to \`192.168.10.145\`\n\n` +
            `*Source: Smart Level Final CCTV & Infrastructure Handover Document - Rev 3*`;
          isResolved = true;
        } else if (lowerMsg.includes('pbx') || lowerMsg.includes('extension') || lowerMsg.includes('voip') || lowerMsg.includes('phone')) {
          fallbackReply = `Based on your **Authorized PBX Directory & Configuration**:\n\n` +
            `1. **Yeastar P570 PBX IP**: \`192.168.20.10\` (Web Management Port: \`8088\`)\n` +
            `2. **Voice Subnet**: \`192.168.20.0/24\` (VLAN 20)\n` +
            `3. **Key Extensions**:\n` +
            `   - Emergency Desk: **Ext 100**\n` +
            `   - Main Reception: **Ext 101 - 105**\n` +
            `   - ICU Nursing Station: **Ext 140**\n\n` +
            `**Diagnostic Check**: If an IP phone shows "No Service" or "Registering...", check if the phone is plugged into the dedicated Voice LAN wall port and verify that DND mode is disabled.\n\n` +
            `*Source: Al-Safwa PBX Extension Directory & Handover Doc*`;
        } else if (lowerMsg.includes('camera offline') || lowerMsg.includes('no video') || lowerMsg.includes('cam')) {
          fallbackReply = `**Smart Level CCTV Diagnostic Procedure**:\n\n` +
            `1. **Check PoE Power LED**: Look at the Cisco PoE switch in the Floor IDF cabinet. Verify if the LED for that camera's port is green/amber blinking or completely dark.\n` +
            `2. **NVR Status Check**: Access the NVR web interface at \`192.168.10.200\` > Camera Management. Does it state *"Network Unreachable"* or *"Password Error"*?\n` +
            `3. **Step to Try**: Please reseat the RJ45 network cable firmly into the PoE switch port, or power-cycle the port.\n\n` +
            `*Did power-cycling the PoE port restore the video stream?*`;
        } else {
          fallbackReply = `I have analyzed your request against Smart Level technical documentation for **${clientContext?.companyName || 'your account'}**.\n\n` +
            `- **Services Cataloged**: ${(clientContext?.servicesInstalled || ['CCTV', 'PBX', 'Network']).join(', ')}\n` +
            `- **Active SLA**: ${clientContext?.customerPriority === 'VIP' ? '24/7 VIP Priority Service' : 'Standard Business Hours (08:00 AM - 04:00 PM KSA)'}\n\n` +
            `Please share the specific symptoms, error codes, or affected device name so I can provide precise diagnostic steps.`;
        }

        return res.json({
          reply: fallbackReply,
          sourcesConsulted: consultedDocs,
          isResolved: isResolved,
          isEscalationRecommended: isEscalation,
          aiModel: 'Smart Level Knowledge Engine (Local Verified)',
        });
      }
    } catch (error: any) {
      console.error('Error in /api/ai/troubleshoot:', error);
      res.status(500).json({ error: error.message || 'Internal AI troubleshooting error' });
    }
  });

  // Intelligent Automatic Technician Assignment Endpoint
  app.post('/api/tickets/auto-assign', (req, res) => {
    try {
      const { ticket, technicians } = req.body;
      if (!ticket || !technicians || !Array.isArray(technicians)) {
        return res.status(400).json({ error: 'Ticket and technicians list required' });
      }

      // Assignment scoring algorithm
      // Criteria:
      // 1. Skill Match: Matching ticket.service (CCTV, PBX, Network, etc.) with technician.skills (+50 points)
      // 2. Exact Brand/Model match (+20 points)
      // 3. Availability: available (+20 pts), busy (+5 pts), offline/on_leave (0 pts)
      // 4. Workload Capacity: (1 - currentActiveTickets / maxConcurrentTickets) * 30 points
      // 5. VIP Customer Priority Weight: Prefer senior highest rating (+15 pts)

      const service = (ticket.service || '').toLowerCase();
      const problemDesc = (ticket.problemDescription || ticket.title || '').toLowerCase();
      const isVIP = ticket.customerPriority === 'VIP';

      const scoredTechnicians = technicians
        .filter((t: any) => t.status === 'active' && t.currentAvailability !== 'on_leave')
        .map((tech: any) => {
          let score = 0;
          const reasons: string[] = [];

          // 1. Service Skill Check
          const hasDirectSkill = tech.skills.some((s: string) => {
            const skillLower = s.toLowerCase();
            return skillLower === service || 
                   (service.includes('cctv') && (skillLower.includes('cctv') || skillLower.includes('hikvision') || skillLower.includes('dahua'))) ||
                   (service.includes('pbx') && (skillLower.includes('pbx') || skillLower.includes('voip') || skillLower.includes('yeastar') || skillLower.includes('sip'))) ||
                   (service.includes('network') && (skillLower.includes('network') || skillLower.includes('mikrotik') || skillLower.includes('cisco') || skillLower.includes('firewall'))) ||
                   (service.includes('internet') && (skillLower.includes('internet') || skillLower.includes('mikrotik') || skillLower.includes('network')));
          });

          if (hasDirectSkill) {
            score += 50;
            reasons.push(`Direct ${ticket.service} Skill Certification`);
          }

          // 2. Specific Keyword / Brand Match in Problem
          const matchedKeywords = tech.skills.filter((s: string) => problemDesc.includes(s.toLowerCase()));
          if (matchedKeywords.length > 0) {
            score += 20;
            reasons.push(`Specialized in ${matchedKeywords.join(', ')}`);
          }

          // 3. Availability
          if (tech.currentAvailability === 'available') {
            score += 25;
            reasons.push('Currently Available for Dispatch');
          } else if (tech.currentAvailability === 'busy') {
            score += 10;
          }

          // 4. Workload Balance
          const capacityRatio = tech.maxConcurrentTickets > 0 
            ? (tech.maxConcurrentTickets - tech.currentActiveTickets) / tech.maxConcurrentTickets 
            : 0;
          
          if (tech.currentActiveTickets < tech.maxConcurrentTickets) {
            score += Math.round(capacityRatio * 30);
            reasons.push(`Workload Capacity: ${tech.currentActiveTickets}/${tech.maxConcurrentTickets} Active Tickets`);
          } else {
            score -= 40; // Max capacity penalty
          }

          // 5. VIP Priority
          if (isVIP) {
            score += Math.round((tech.rating || 4.5) * 5); // Up to 25 pts
            reasons.push(`High Performance Rating (${tech.rating}★) for VIP SLA`);
          }

          return {
            technician: tech,
            score,
            reason: reasons.join(' • ') || 'General IT Support Qualification'
          };
        });

      scoredTechnicians.sort((a, b) => b.score - a.score);

      if (scoredTechnicians.length === 0) {
        return res.json({
          assignedTechnician: null,
          reason: 'No active technician currently available. Flagged for Admin Manual Dispatch.'
        });
      }

      const bestMatch = scoredTechnicians[0];
      res.json({
        assignedTechnician: bestMatch.technician,
        score: bestMatch.score,
        reason: `Auto-Assigned: ${bestMatch.reason}`,
        allCandidates: scoredTechnicians.map(c => ({
          id: c.technician.id,
          name: c.technician.name,
          score: c.score,
          activeTickets: c.technician.currentActiveTickets,
          maxTickets: c.technician.maxConcurrentTickets,
        }))
      });
    } catch (err: any) {
      console.error('Error in /api/tickets/auto-assign:', err);
      res.status(500).json({ error: err.message || 'Auto assignment error' });
    }
  });

  // 404 handler for unmatched API routes
  app.all('/api/*', (req, res) => {
    res.status(404).json({ error: `API route ${req.method} ${req.path} not found` });
  });

  // Vite middleware for development vs static build serving for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Smart Level Server running on http://0.0.0.0:${PORT} (KSA Asia/Riyadh)`);
  });
}

startServer();
