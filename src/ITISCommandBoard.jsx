import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Users, AlertTriangle, Settings, Plus, Trash2, Edit2, Mail, Phone, ChevronLeft, ChevronRight, FileText, Bell, CheckCircle, Shield } from 'lucide-react';

// Jocko image
const JOCKO_IMG = 'data:image/jpeg;base64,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';

export default function ITCommandBoard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [teams, setTeams] = useState([]);
  const [onCallSchedules, setOnCallSchedules] = useState([]);
  const [icSchedule, setIcSchedule] = useState([]);
  const [plannedWork, setPlannedWork] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [selectedTeamFilter, setSelectedTeamFilter] = useState('all');
  const [activeIncidents, setActiveIncidents] = useState([]);
  const [handoffNotes, setHandoffNotes] = useState([]);
  const [contactSearch, setContactSearch] = useState('');
  const [aars, setAars] = useState([]);
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [userForm, setUserForm] = useState({});
  const [editingUser, setEditingUser] = useState(null);
  const [showEscalationModal, setShowEscalationModal] = useState(false);
  const [editingEscalation, setEditingEscalation] = useState(null);
  const [escalationForm, setEscalationForm] = useState({});
  const [showVendorModal, setShowVendorModal] = useState(false);
  const [editingVendor, setEditingVendor] = useState(null);
  const [vendorForm, setVendorForm] = useState({});
  
  // Rotation Manager state
  const [showRotationManager, setShowRotationManager] = useState(false);
  const [rotationPatterns, setRotationPatterns] = useState({});
  const [bulkEditMode, setBulkEditMode] = useState(false);
  const [selectedForBulkEdit, setSelectedForBulkEdit] = useState([]);
  
  // Command Center state - at parent level to persist across re-renders
  const [commandCenterIncident, setCommandCenterIncident] = useState(null);
  const [commandCenterResponders, setCommandCenterResponders] = useState([]);
  const [commandCenterActivityLog, setCommandCenterActivityLog] = useState([]);
  const [commandCenterCommLog, setCommandCenterCommLog] = useState([]);
  const [commandCenterNewResponder, setCommandCenterNewResponder] = useState({ name: '', role: '' });
  
  // Escalation contacts (editable in admin)
  const [escalationContacts, setEscalationContacts] = useState({
    itDirector: { name: 'Kelly Bello', title: 'Director, IT Infrastructure & Support', description: 'IT escalation point. Infrastructure, Systems Support, Security issues.', phone: '', email: 'kbello@polywood.com' },
    isVP: { name: 'Adam Stoffel', title: 'VP, Business Information Services', description: 'IS escalation point. Development, ERP, eCommerce, EDI issues.', phone: '', email: 'astoffel@polywood.com' },
    vpTech: { name: 'Ed Ng', title: 'VP, Technology Innovation', description: 'Reports to CIO. Escalate here when Kelly (IT) or Adam (IS) unavailable, or issue spans both IT and IS.', phone: '', email: 'eng@polywood.com' },
    cio: { name: 'Ben Spiegel', title: 'Chief Information Officer', description: 'Company-wide impact. Extended outage (4+ hours). Board-level visibility required.', phone: '', email: 'bspiegel@polywood.com' }
  });
  
  // Vendor/External contacts (editable in admin)
  const [vendorContacts, setVendorContacts] = useState([
    { id: 1, name: 'Data Center NOC', description: '24/7 Support Line', phone: '1-800-XXX-XXXX', email: '', notes: '' },
    { id: 2, name: 'ISP / Network Provider', description: 'Circuit Issues', phone: '1-800-XXX-XXXX', email: '', notes: '' },
    { id: 3, name: 'Microsoft Support', description: 'Premier Support', phone: '1-800-XXX-XXXX', email: '', notes: '' },
    { id: 4, name: 'Security Vendor', description: 'Incident Response', phone: '1-800-XXX-XXXX', email: '', notes: '' },
    { id: 5, name: 'NIPSCO', description: 'Utility Provider', phone: '', email: '', notes: 'Contact via Facilities' },
    { id: 6, name: 'Facilities', description: 'Building/Power Issues', phone: '', email: '', notes: '' }
  ]);

  // Process configuration (editable)
  const [processConfig, setProcessConfig] = useState({
    jockoQuote: {
      quote: "Prioritize and Execute. When problems stack up, solve the biggest one first.",
      subtext: "Triage fast. Assign severity. Route to the right people. Communicate. Fix. That's the process. No drama, no confusion."
    },
    intakeChannels: [
      { id: 1, name: 'Jira', icon: '🎫', description: 'Tickets, requests, bugs', color: 'blue' },
      { id: 2, name: 'Google Chat', icon: '💬', description: 'Team alerts, user reports', color: 'green' },
      { id: 3, name: 'OpsGenie', icon: '🚨', description: 'On-call alerts, pages', color: 'orange' },
      { id: 4, name: 'NetData', icon: '📊', description: 'Infrastructure monitoring', color: 'purple' }
    ],
    severities: {
      sev1: { name: 'SEV-1 CRITICAL', tag: 'All Hands', description: 'Production down. Revenue impact. Safety risk. Multiple systems affected. Users cannot work.', responseTime: '15 minutes', updateFrequency: 'Every 30 min', resolutionTarget: '4 hours' },
      sev2: { name: 'SEV-2 HIGH', tag: 'Urgent', description: 'Major feature broken. Significant user impact. Workaround exists but painful. Degraded performance affecting operations.', responseTime: '15 min', updateFrequency: 'Every 30 min', resolutionTarget: '2 hours' },
      sev3: { name: 'SEV-3 MEDIUM', tag: 'Normal', description: 'Minor issue. Limited user impact. Easy workaround available. Annoyance, not blocker.', responseTime: '4 hours', updateFrequency: 'Daily', resolutionTarget: '5 business days' }
    },
    responseSteps: [
      { step: 1, title: 'Alert Received', description: "On-call engineer acknowledges within response SLA. Initial assessment: What's broken? Who's affected?" },
      { step: 2, title: 'Triage & Assign Severity', description: 'Assess impact. Assign SEV-1/2/3. When in doubt, go higher. You can always downgrade.' },
      { step: 3, title: 'Route & Notify', description: 'Route based on severity. SEV-1: IC + executives. SEV-2: IC + manager. SEV-3: Team handles.' },
      { step: 4, title: 'Work the Problem', description: 'Diagnose. Fix. Test. IC handles all stakeholder comms so you can focus. Document everything in the ticket.' },
      { step: 5, title: 'Resolve & Communicate', description: 'Confirm fix with users. IC sends resolution comms. Close the ticket. Update stakeholders.' },
      { step: 6, title: 'AAR (SEV-1/2 Only)', description: "Complete After Action Review within 5 business days. What happened, why, how do we prevent it. No blame, just improvement." }
    ],
    escalationLevels: [
      { level: 'FRONT', name: 'Front Line: First Responder', description: 'You own it. Acknowledge. Troubleshoot. Execute the runbook.', trigger: '15 min (SEV-1/2) / 30 min (SEV-3)', color: 'green' },
      { level: 'TAC', name: 'Tactical: Team Backup', description: 'Second set of eyes. Swarm support. Page via OpsGenie.', trigger: 'Stuck or need expertise', color: 'teal' },
      { level: 'STRAT', name: 'Strategic: Manager', description: 'Need authorization, resources, or beyond team scope.', trigger: '30 min no progress', color: 'yellow' },
      { level: 'CMD', name: 'Command: Incident Commander', description: 'Multi-system impact. User-facing outage. Full coordination.', trigger: 'Declare an incident', color: 'purple' },
      { level: 'EXEC', name: 'Executive: Director/VP', description: 'Major outage or IC unreachable.', trigger: 'SEV-1 or IC unreachable', color: 'red' }
    ],
    afterHoursRules: {
      wakeUp: ['Production is down', 'Security incident (breach, active threat)', 'Data loss or corruption', 'Manufacturing systems impacted', "You've hit 30 min with no progress on SEV-1"],
      canWait: ['Non-production systems', 'Workaround exists and is in place', 'Issue is contained, not spreading', 'No user impact until business hours', 'Monitoring alert with no actual impact']
    },
    rulesOfEngagement: [
      { rule: 'Production down = SEV-1.', detail: 'No debate.' },
      { rule: 'Own the escalation.', detail: 'The only unforgivable move is silence.' },
      { rule: 'IC owns comms.', detail: 'You focus on fixing.' },
      { rule: 'Document everything.', detail: "If it's not in the ticket, it didn't happen." },
      { rule: 'Never surprise leadership.', detail: "Bad news doesn't get better with age." },
      { rule: 'AAR is mandatory for SEV-1/2.', detail: 'We learn or we repeat.' }
    ],
    powerOutage: {
      phase1: {
        name: 'IMMEDIATE (0-15 min)',
        itActions: ['IC notified immediately', 'Log as Power Outage in Command Board', 'Check UPS status on critical systems', 'Verify generator status (if applicable)', 'Post to ⭐ Power Outage Notification SY/RX'],
        coordination: ['Contact Facilities for status', 'Facilities contacts NIPSCO', 'Get ETA from utility if available', 'Identify affected buildings/areas']
      },
      phase2: {
        name: 'ACTIVE OUTAGE (15 min - 2 hr)',
        monitoring: ['UPS battery levels - know your runtime', 'Generator fuel levels (if running)', 'Critical system status', 'Updates from NIPSCO via Facilities'],
        communications: ['Updates every 15-30 minutes', 'Stakeholder email with impact assessment', 'Track NIPSCO ETA changes']
      },
      phase3: {
        name: 'POWER RESTORED - BUILDING SWEEP',
        sweep: ['Network switches/routers online', 'Servers came back properly', 'UPS systems recharging', 'Phone systems operational', 'Production systems verified', 'Printers/label printers online'],
        closure: ['All-clear to stakeholders', 'Document any equipment casualties', "Note systems that didn't auto-recover", 'Schedule AAR if extended outage']
      }
    },
    chatSpaces: [
      { id: 1, name: '⭐ Enterprise Operations & Systems Command', purpose: 'SEV-1 command center - IC posts here', color: '#e74c3c', icon: '🚨' },
      { id: 2, name: '⭐ IT Systems Status & Outage Updates', purpose: 'Status updates for all stakeholders', color: '#e74c3c', icon: '📢' },
      { id: 3, name: '⭐ Power Outage Notification SY/RX', purpose: 'Power outage communications', color: '#f1c40f', icon: '⚡' },
      { id: 4, name: 'IT-IS-Alerts', purpose: 'System alerts, monitoring notifications', color: '#e67e22', icon: '⚠️' },
      { id: 5, name: 'IT-IS-Changes', purpose: 'Planned changes, maintenance, upgrades', color: '#f1c40f', icon: '📅' },
      { id: 6, name: 'IT-IS-General', purpose: 'Team discussions, questions, FYIs', color: '#3498db', icon: '💬' },
      { id: 7, name: 'IT-Infrastructure', purpose: 'Infrastructure team channel', color: '#e74c3c', icon: '🖥️' },
      { id: 8, name: 'IT-Systems-Support', purpose: 'Systems Support team channel', color: '#3498db', icon: '🎧' },
      { id: 9, name: 'IT-Security', purpose: 'Security team channel', color: '#9b59b6', icon: '🔒' },
      { id: 10, name: 'IS-Development', purpose: 'Development team channel', color: '#f39c12', icon: '💻' },
      { id: 11, name: 'IS-ERP', purpose: 'ERP team channel', color: '#1abc9c', icon: '📊' },
      { id: 12, name: 'IS-eCommerce', purpose: 'eCommerce team channel', color: '#e67e22', icon: '🛒' }
    ],
    quickLinks: [
      { id: 1, name: 'Jira Service Management', url: '#', icon: '🎫', description: 'Ticketing System' },
      { id: 2, name: 'NetData', url: '#', icon: '📈', description: 'Monitoring' },
      { id: 3, name: 'OpsGenie', url: '#', icon: '📟', description: 'Alerting' },
      { id: 4, name: 'Confluence', url: '#', icon: '📚', description: 'Wiki / Runbooks' },
      { id: 5, name: 'Jira', url: '#', icon: '📋', description: 'Project Tracking' },
      { id: 6, name: 'AWS Console', url: '#', icon: '☁️', description: 'Cloud Infrastructure' },
      { id: 7, name: 'Azure Portal', url: '#', icon: '🔷', description: 'Cloud Infrastructure' },
      { id: 8, name: 'Network Dashboard', url: '#', icon: '🌐', description: 'Network Status' }
    ],
    slaConfig: {
      'SEV-1': { response: 15, update: 30, resolution: 240 },
      'SEV-2': { response: 15, update: 30, resolution: 120 },
      'SEV-3': { response: 240, update: 1440, resolution: 7200 }
    }
  });
  const [showProcessEditModal, setShowProcessEditModal] = useState(false);
  const [editingProcessSection, setEditingProcessSection] = useState(null);
  const [processEditForm, setProcessEditForm] = useState({});

  // Roles definition
  const roles = [
    { id: 'admin', name: 'Admin', description: 'Full access + User Management', color: 'red' },
    { id: 'ops', name: 'Ops', description: 'Full IT/IS team access', color: 'amber' },
    { id: 'stakeholder', name: 'Stakeholder', description: 'Scheduled Work (read-only)', color: 'blue' },
  ];

  // SSO Integration Point
  // Replace this with your actual SSO provider when hosting on-premise
  // For now, auto-login as admin for development/preview
  useEffect(() => {
    const initUser = async () => {
      // Default admin user - use immediately if storage fails or times out
      const defaultAdmin = { id: 999, email: 'admin@polywood.com', name: 'Admin', role: 'admin', department: 'IT/IS', active: true };
      
      // If no storage available, use default immediately
      if (!window.storage?.get) {
        setUsers([defaultAdmin]);
        setCurrentUser(defaultAdmin);
        return;
      }
      
      try {
        // Add timeout to storage call
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Storage timeout')), 2000)
        );
        
        const usersData = await Promise.race([
          window.storage.get('itis-users'),
          timeoutPromise
        ]);
        
        let loadedUsers = [];
        if (usersData?.value) {
          loadedUsers = JSON.parse(usersData.value);
          setUsers(loadedUsers);
        } else {
          // Default admin user on first load
          const defaultUsers = [
            { id: 1, email: 'admin@polywood.com', name: 'System Admin', role: 'admin', department: 'IT/IS', active: true }
          ];
          setUsers(defaultUsers);
          await window.storage?.set('itis-users', JSON.stringify(defaultUsers));
          loadedUsers = defaultUsers;
        }
        
        // Auto-login as admin (replace with SSO when deploying on-premise)
        const adminUser = loadedUsers.find(u => u.role === 'admin') || loadedUsers[0];
        if (adminUser && adminUser.active) {
          setCurrentUser(adminUser);
        } else {
          setCurrentUser(defaultAdmin);
        }
      } catch (e) {
        setUsers([defaultAdmin]);
        setCurrentUser(defaultAdmin);
      }
    };
    initUser();
  }, []);

  // Load data from storage
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    // Helper to safely get from storage with timeout
    const safeGet = async (key) => {
      if (!window.storage?.get) return null;
      try {
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Storage timeout')), 2000)
        );
        return await Promise.race([window.storage.get(key), timeoutPromise]);
      } catch (e) {
        return null;
      }
    };
    
    try {
      const teamsData = await safeGet('itis-teams');
      const schedulesData = await safeGet('itis-oncall');
      const icData = await safeGet('itis-ic');
      const workData = await safeGet('itis-planned');
      const incidentsData = await safeGet('itis-incidents');
      const handoffData = await safeGet('itis-handoff');
      const aarsData = await safeGet('itis-aars');
      const escalationData = await safeGet('itis-escalation');
      const vendorData = await safeGet('itis-vendors');
      const rotationData = await safeGet('itis-rotation-patterns');
      const processData = await safeGet('itis-process-config');
      
      if (teamsData?.value) setTeams(JSON.parse(teamsData.value));
      else setTeams(defaultTeams);
      
      if (schedulesData?.value) {
        setOnCallSchedules(JSON.parse(schedulesData.value));
      } else {
        // Preview defaults for on-call
        const now = new Date();
        const weekStart = new Date(now);
        weekStart.setDate(now.getDate() - now.getDay() + 1);
        const defaultOnCall = [
          { id: 1, teamId: 1, name: 'Christopher Mohrbach', email: 'cmohrbach@polywood.com', phone: '', startDate: weekStart.toISOString().split('T')[0], endDate: new Date(weekStart.getTime() + 6*24*60*60*1000).toISOString().split('T')[0] },
          { id: 2, teamId: 2, name: 'Julia Yoder', email: 'jyoder@polywood.com', phone: '', startDate: weekStart.toISOString().split('T')[0], endDate: new Date(weekStart.getTime() + 6*24*60*60*1000).toISOString().split('T')[0] },
          { id: 3, teamId: 3, name: 'Philip Rabensteine', email: 'prabensteine@polywood.com', phone: '', startDate: weekStart.toISOString().split('T')[0], endDate: new Date(weekStart.getTime() + 6*24*60*60*1000).toISOString().split('T')[0] },
          { id: 4, teamId: 4, name: 'Alexander Troxel', email: 'atroxel@polywood.com', phone: '', startDate: weekStart.toISOString().split('T')[0], endDate: new Date(weekStart.getTime() + 6*24*60*60*1000).toISOString().split('T')[0] },
          { id: 5, teamId: 5, name: 'Adam Campbell', email: 'acampbell@polywood.com', phone: '', startDate: weekStart.toISOString().split('T')[0], endDate: new Date(weekStart.getTime() + 6*24*60*60*1000).toISOString().split('T')[0] },
          { id: 6, teamId: 6, name: 'Michael Leedy', email: 'mleedy@polywood.com', phone: '', startDate: weekStart.toISOString().split('T')[0], endDate: new Date(weekStart.getTime() + 6*24*60*60*1000).toISOString().split('T')[0] },
          { id: 7, teamId: 7, name: 'Jeff Hill', email: 'jhill@polywood.com', phone: '', startDate: weekStart.toISOString().split('T')[0], endDate: new Date(weekStart.getTime() + 6*24*60*60*1000).toISOString().split('T')[0] },
          { id: 8, teamId: 8, name: 'Dhairya Gala', email: 'dgala@polywood.com', phone: '', startDate: weekStart.toISOString().split('T')[0], endDate: new Date(weekStart.getTime() + 6*24*60*60*1000).toISOString().split('T')[0] },
          { id: 9, teamId: 9, name: 'Angelo Perera', email: 'aperera@polywood.com', phone: '', startDate: weekStart.toISOString().split('T')[0], endDate: new Date(weekStart.getTime() + 6*24*60*60*1000).toISOString().split('T')[0] },
        ];
        setOnCallSchedules(defaultOnCall);
      }
      
      if (icData?.value) {
        setIcSchedule(JSON.parse(icData.value));
      } else {
        // Preview default for IC - Kelly Bello for current month
        const now = new Date();
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        const defaultIC = [
          { id: 1, name: 'Kelly Bello', email: 'kbello@polywood.com', phone: '', startDate: monthStart.toISOString().split('T')[0], endDate: monthEnd.toISOString().split('T')[0] }
        ];
        setIcSchedule(defaultIC);
      }
      
      if (workData?.value) setPlannedWork(JSON.parse(workData.value));
      if (incidentsData?.value) setActiveIncidents(JSON.parse(incidentsData.value));
      if (handoffData?.value) setHandoffNotes(JSON.parse(handoffData.value));
      if (aarsData?.value) setAars(JSON.parse(aarsData.value));
      if (escalationData?.value) setEscalationContacts(JSON.parse(escalationData.value));
      if (vendorData?.value) setVendorContacts(JSON.parse(vendorData.value));
      if (rotationData?.value) setRotationPatterns(JSON.parse(rotationData.value));
      if (processData?.value) setProcessConfig(JSON.parse(processData.value));
    } catch (e) {
      setTeams(defaultTeams);
    }
  };

  const saveData = async (key, data) => {
    try {
      await window.storage?.set(key, JSON.stringify(data));
      
      // Sync to Google Calendar when on-call or IC data changes
      if (key === 'itis-oncall' || key === 'itis-ic') {
        syncToGoogleCalendar(key, data);
      }
    } catch (e) {
      // Storage not available - continue silently
    }
  };

  // Sync on-call/IC schedules to Google Calendar
  const syncToGoogleCalendar = async (key, data) => {
    try {
      if (!window.calendarApi?.syncSchedule) {
        return;
      }
      
      const teamsToUse = teams.length > 0 ? teams : defaultTeams;
      const events = data.map(item => {
        const personName = item.name || item.person || 'Unknown';
        if (key === 'itis-oncall') {
          const team = teamsToUse.find(t => t.id === item.teamId);
          return {
            id: `oncall-${item.id}`,
            title: `🔴 ON-CALL: ${personName} (${team?.name || 'Unknown Team'})`,
            startDate: item.startDate,
            endDate: item.endDate,
            type: 'oncall',
            description: `On-call rotation for ${team?.name || 'Unknown Team'}\nContact: ${personName}`
          };
        } else {
          return {
            id: `ic-${item.id}`,
            title: `⭐ IC ON DUTY: ${personName}`,
            startDate: item.startDate,
            endDate: item.endDate,
            type: 'ic',
            description: `Incident Commander on duty\nContact: ${personName}`
          };
        }
      });
      
      await window.calendarApi.syncSchedule(key === 'itis-oncall' ? 'oncall' : 'ic', events);
    } catch (e) {
      // Calendar sync failed - continue silently
    }
  };

  const defaultTeams = [
    { 
      id: 1, 
      name: 'IT - Infrastructure', 
      color: '#e74c3c',
      members: [
        { name: 'Kelly Bello', title: 'Director of Infrastructure and Support', email: 'kbello@polywood.com', phone: '' },
        { name: 'Aaron Bello', title: 'IT Infrastructure Administrator', email: 'abello@polywood.com', phone: '' },
        { name: 'Ethan Elliott', title: 'IT Infrastructure Administrator', email: 'eelliott@polywood.com', phone: '' },
        { name: 'Christopher Mohrbach', title: 'IT Lead- Infrastructure Administrator', email: 'cmohrbach@polywood.com', phone: '' },
        { name: 'Philip Rabensteine', title: 'IT Manager- Infrastructure and SecOps', email: 'prabensteine@polywood.com', phone: '' },
        { name: 'Jeremy Warfel', title: 'IT Lead- Infrastructure Engineer', email: 'jwarfel@polywood.com', phone: '' },
      ]
    },
    { 
      id: 2, 
      name: 'IT - Systems Support', 
      color: '#3498db',
      members: [
        { name: 'Julia Yoder', title: 'IT Manager-Systems and Operations', email: 'jyoder@polywood.com', phone: '' },
        { name: 'Jordan Carson', title: 'IT Systems Support Specialist', email: 'jcarson@polywood.com', phone: '' },
        { name: 'Justin Cox', title: 'Systems Administrator - Atlassian', email: 'jcox@polywood.com', phone: '' },
        { name: 'Dave Ferris', title: 'IT Systems Engineer III', email: 'dferris@polywood.com', phone: '' },
        { name: 'Jerry Hochstetler', title: 'IT Systems Support Specialist', email: 'jhochstetler@polywood.com', phone: '' },
        { name: 'Jeremy Holt', title: 'Lead IT Systems Support Specialist', email: 'jholt@polywood.com', phone: '' },
        { name: 'Andrew Kilarski', title: 'Senior IT Systems Support Specialist', email: 'akilarski@polywood.com', phone: '' },
        { name: 'David Morgan', title: 'IT - Systems Engineer III - Senior', email: 'dmorgan@polywood.com', phone: '' },
        { name: 'Josh Pattengale', title: 'IT Systems Support Specialist', email: 'jpattengale@polywood.com', phone: '' },
        { name: 'Frank Rouse IV', title: 'IT Systems Support Specialist', email: 'frouse@polywood.com', phone: '' },
        { name: 'Jonathan Tan', title: 'IT Systems Engineer II - Intermediate', email: 'jtan@polywood.com', phone: '' },
        { name: 'Caleb Tingen', title: 'Junior IT Systems Support Specialist', email: 'ctingen@polywood.com', phone: '' },
      ]
    },
    { 
      id: 3, 
      name: 'IT - Security', 
      color: '#9b59b6',
      members: [
        { name: 'Philip Rabensteine', title: 'IT Manager- Infrastructure and SecOps', email: 'prabensteine@polywood.com', phone: '' },
        { name: 'Cody Scheve', title: 'Information Security Administrator I', email: 'cscheve@polywood.com', phone: '' },
      ]
    },
    { 
      id: 4, 
      name: 'IS - DevOps', 
      color: '#27ae60',
      members: [
        { name: 'William Munsell', title: 'DevOps Engineer', email: 'wmunsell@polywood.com', phone: '' },
        { name: 'Alexander Troxel', title: 'Expert DevOps Engineer', email: 'atroxel@polywood.com', phone: '' },
      ]
    },
    { 
      id: 5, 
      name: 'IS - Development', 
      color: '#f39c12',
      members: [
        { name: 'Adam Campbell', title: 'IS Development Engineering Manager', email: 'acampbell@polywood.com', phone: '' },
        { name: 'Hamzah Ahmed', title: 'QA Automation Engineer', email: 'hahmed@polywood.com', phone: '' },
        { name: 'Jacob Cline', title: 'Senior Software Engineer', email: 'jcline@polywood.com', phone: '' },
        { name: 'Zachary Hunter', title: 'Software Engineer', email: 'zhunter@polywood.com', phone: '' },
        { name: 'George Miller', title: 'Senior Backend Developer', email: 'gmiller@polywood.com', phone: '' },
        { name: 'Adrian Negrea', title: 'Software Engineer', email: 'anegrea@polywood.com', phone: '' },
        { name: 'Micah Rassi', title: 'Software Engineer', email: 'mrassi@polywood.com', phone: '' },
        { name: 'Brad Severance', title: 'Lead Software Engineer, UI/UX', email: 'bseverance@polywood.com', phone: '' },
        { name: 'Rodney Summerscales', title: 'Senior Software Developer', email: 'rsummerscales@polywood.com', phone: '' },
      ]
    },
    { 
      id: 6, 
      name: 'IS - ERP', 
      color: '#1abc9c',
      members: [
        { name: 'Michael Leedy', title: 'Manager, ERP Systems', email: 'mleedy@polywood.com', phone: '' },
        { name: 'Jordan Adams', title: 'ERP Operations Administrator', email: 'jadams@polywood.com', phone: '' },
        { name: 'Will Engel', title: 'ERP Administrator', email: 'wengel@polywood.com', phone: '' },
        { name: 'Neil Slabaugh', title: 'ERP Operations Administrator', email: 'nslabaugh@polywood.com', phone: '' },
        { name: 'Amy Sweetman', title: 'Product Information System Administrator', email: 'asweetman@polywood.com', phone: '' },
        { name: 'Randall Woodcock', title: 'ERP Administrator', email: 'rwoodcock@polywood.com', phone: '' },
      ]
    },
    { 
      id: 7, 
      name: 'IS - eCommerce', 
      color: '#e67e22',
      members: [
        { name: 'David Webber', title: 'VP Consumer Systems', email: 'dwebber@polywood.com', phone: '' },
        { name: 'Jeff Hill', title: 'Ecommerce Team Lead', email: 'jhill@polywood.com', phone: '' },
        { name: 'Jason Detamore', title: 'Senior Solutions Architect', email: 'jdetamore@polywood.com', phone: '' },
        { name: 'Joshua Hannan', title: 'Senior Frontend Developer', email: 'jhannan@polywood.com', phone: '' },
        { name: 'Robert Kranack', title: 'Lead QA Engineer', email: 'rkranack@polywood.com', phone: '' },
        { name: 'Cory Lynch', title: 'Ecommerce Marketing Engineer', email: 'clynch@polywood.com', phone: '' },
        { name: 'Scott Taylor', title: 'Senior Full Stack Engineer', email: 'staylor@polywood.com', phone: '' },
      ]
    },
    { 
      id: 8, 
      name: 'IS - BIS', 
      color: '#34495e',
      members: [
        { name: 'Caleb Bontrager', title: 'Business Intelligence Analyst I', email: 'cbontrager@polywood.com', phone: '' },
        { name: 'Dhairya Gala', title: 'Senior Data Engineer', email: 'dgala@polywood.com', phone: '' },
        { name: 'Julie Marshall', title: 'BIS Account Integration Analyst', email: 'jmarshall@polywood.com', phone: '' },
        { name: 'Ashley Steinecker', title: 'BIS - Training Specialist', email: 'asteinecker@polywood.com', phone: '' },
      ]
    },
    { 
      id: 9, 
      name: 'IS - EDI', 
      color: '#7f8c8d',
      members: [
        { name: 'Jason Wray', title: 'EDI Specialist', email: 'jwray@polywood.com', phone: '' },
      ]
    },
  ];
  
  // Get all members for IC dropdown (leadership + managers)
  const icEligible = [
    { name: 'Ed Ng', title: 'VP, Technology Innovation', email: 'eng@polywood.com', phone: '' },
    { name: 'Adam Stoffel', title: 'VP Of Business Information Services', email: 'astoffel@polywood.com', phone: '' },
    { name: 'Kelly Bello', title: 'Director of Infrastructure and Support', email: 'kbello@polywood.com', phone: '' },
    { name: 'Philip Rabensteine', title: 'IT Manager- Infrastructure and SecOps', email: 'prabensteine@polywood.com', phone: '' },
    { name: 'Julia Yoder', title: 'IT Manager-Systems and Operations', email: 'jyoder@polywood.com', phone: '' },
    { name: 'Adam Campbell', title: 'IS Development Engineering Manager', email: 'acampbell@polywood.com', phone: '' },
    { name: 'Michael Leedy', title: 'Manager, ERP Systems', email: 'mleedy@polywood.com', phone: '' },
    { name: 'David Webber', title: 'VP Consumer Systems', email: 'dwebber@polywood.com', phone: '' },
    { name: 'Angelo Perera', title: 'Manager, IT Project Management Office', email: 'aperera@polywood.com', phone: '' },
    { name: 'Jeff Hill', title: 'Ecommerce Team Lead', email: 'jhill@polywood.com', phone: '' },
    { name: 'Christopher Mohrbach', title: 'IT Lead- Infrastructure Administrator', email: 'cmohrbach@polywood.com', phone: '' },
    { name: 'Jeremy Warfel', title: 'IT Lead- Infrastructure Engineer', email: 'jwarfel@polywood.com', phone: '' },
    { name: 'Jeremy Holt', title: 'Lead IT Systems Support Specialist', email: 'jholt@polywood.com', phone: '' },
  ];
  
  // All staff for change owner dropdown (with team name added)
  const allStaff = defaultTeams.flatMap(t => 
    t.members.map(m => ({ ...m, team: t.name }))
  ).filter((v, i, a) => 
    a.findIndex(m => m.name === v.name) === i
  ).sort((a, b) => a.name.localeCompare(b.name));

  // Get current week's Monday
  const getWeekStart = (date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDateTime = (date) => {
    return new Date(date).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  // Get who's currently on-call for each team
  const getCurrentOnCall = (teamId) => {
    const now = new Date();
    const schedule = onCallSchedules.find(s => 
      s.teamId === teamId && 
      new Date(s.startDate) <= now && 
      new Date(s.endDate) >= now
    );
    return schedule;
  };

  // Get current IC
  const getCurrentIC = () => {
    const now = new Date();
    return icSchedule.find(s => 
      new Date(s.startDate) <= now && 
      new Date(s.endDate) >= now
    );
  };

  // Check if currently after hours (6PM - 6AM)
  const isAfterHours = () => {
    const hour = new Date().getHours();
    return hour >= 18 || hour < 6;
  };

  // Get upcoming planned work with reminders due
  const getUpcomingReminders = () => {
    const now = new Date();
    const reminders = [];
    
    plannedWork.forEach(work => {
      const workDate = new Date(work.date);
      const daysUntil = Math.ceil((workDate - now) / (1000 * 60 * 60 * 24));
      
      if (daysUntil === 28) reminders.push({ ...work, reminder: '4-Week Notice Due' });
      if (daysUntil === 14) reminders.push({ ...work, reminder: '2-Week Meeting Due' });
      if (daysUntil === 7) reminders.push({ ...work, reminder: '1-Week Reminder Due' });
      if (daysUntil === 0) reminders.push({ ...work, reminder: 'Day-Of Notice Due (by 9:30am)' });
    });
    
    return reminders;
  };

  // Add/Edit handlers
  const handleAddOnCall = (data) => {
    const newSchedules = editingItem 
      ? onCallSchedules.map(s => s.id === editingItem.id ? { ...data, id: editingItem.id } : s)
      : [...onCallSchedules, { ...data, id: Date.now() }];
    setOnCallSchedules(newSchedules);
    saveData('itis-oncall', newSchedules);
    setShowAddModal(false);
    setEditingItem(null);
  };

  const handleAddIC = (data) => {
    const newSchedule = editingItem
      ? icSchedule.map(s => s.id === editingItem.id ? { ...data, id: editingItem.id } : s)
      : [...icSchedule, { ...data, id: Date.now() }];
    setIcSchedule(newSchedule);
    saveData('itis-ic', newSchedule);
    setShowAddModal(false);
    setEditingItem(null);
  };

  const handleAddPlannedWork = (data) => {
    const newWork = editingItem
      ? plannedWork.map(w => w.id === editingItem.id ? { ...data, id: editingItem.id } : w)
      : [...plannedWork, { ...data, id: Date.now() }];
    setPlannedWork(newWork);
    saveData('itis-planned', newWork);
    setShowAddModal(false);
    setEditingItem(null);
  };

  const handleDelete = (type, id) => {
    if (type === 'oncall') {
      const updated = onCallSchedules.filter(s => s.id !== id);
      setOnCallSchedules(updated);
      saveData('itis-oncall', updated);
    } else if (type === 'ic') {
      const updated = icSchedule.filter(s => s.id !== id);
      setIcSchedule(updated);
      saveData('itis-ic', updated);
    } else if (type === 'planned') {
      const updated = plannedWork.filter(w => w.id !== id);
      setPlannedWork(updated);
      saveData('itis-planned', updated);
    }
  };

  const openAddModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setShowAddModal(true);
  };

  // Helper to open process edit modal
  const openProcessEdit = (section) => {
    setEditingProcessSection(section);
    setProcessEditForm({ [section]: JSON.parse(JSON.stringify(processConfig[section])) });
    setShowProcessEditModal(true);
  };
  
  // Edit button component for process sections
  const ProcessEditBtn = ({ section }) => {
    if (currentUser?.role !== 'admin') return null;
    return (
      <button
        onClick={() => openProcessEdit(section)}
        className="ml-2 text-stone-500 hover:text-amber-500 transition-colors"
        title="Edit this section"
      >
        <Edit2 className="w-4 h-4" />
      </button>
    );
  };

  // Dashboard View
  const DashboardView = () => {
    const currentIC = getCurrentIC();
    const reminders = getUpcomingReminders();
    const afterHours = isAfterHours();
    const latestHandoff = handoffNotes[0];
    const next72Hours = plannedWork.filter(w => {
      const workDate = new Date(w.date);
      const now = new Date();
      const in72Hours = new Date(Date.now() + 72*60*60*1000);
      return workDate >= now && workDate <= in72Hours;
    }).sort((a, b) => new Date(a.date) - new Date(b.date));

    return (
      <div className="space-y-6">
        {/* CRITICAL: Active Incidents Banner */}
        {activeIncidents.length > 0 && (
          <div className="bg-red-900/50 border-2 border-red-500 rounded-lg p-4 animate-pulse">
            <h3 className="font-black text-red-400 flex items-center gap-2 uppercase tracking-wider mb-3">
              <AlertTriangle className="w-5 h-5" /> 🔴 ACTIVE INCIDENTS ({activeIncidents.length})
            </h3>
            <div className="space-y-2">
              {activeIncidents.map(inc => (
                <div key={inc.id} className="flex items-center justify-between bg-stone-900 p-3 rounded border border-red-700">
                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-1 rounded text-xs font-black ${
                      inc.severity === 'sev1' ? 'bg-red-600 text-white' :
                      inc.severity === 'sev2' ? 'bg-orange-600 text-white' :
                      'bg-yellow-600 text-black'
                    }`}>{inc.severity?.toUpperCase()}</span>
                    <span className="font-bold text-white">{inc.title}</span>
                    <span className="text-stone-400 text-sm">IC: {inc.ic || 'TBD'}</span>
                  </div>
                  <button 
                    onClick={() => {
                      setCommandCenterIncident(inc);
                      setActiveTab('command');
                    }}
                    className="px-3 py-1 bg-red-600 text-white font-bold rounded text-sm hover:bg-red-500 uppercase"
                  >
                    Open Command Center
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RIGHT NOW Summary Panel */}
        <div className="bg-gradient-to-r from-amber-900/30 via-stone-800 to-amber-900/30 rounded-lg border-2 border-amber-500 p-4">
          <h3 className="font-black text-amber-500 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5" /> RIGHT NOW
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* System Status */}
            <div className="bg-stone-900 rounded-lg p-3 border border-stone-700">
              <p className="text-xs text-stone-500 uppercase mb-1">System Status</p>
              {activeIncidents.length === 0 ? (
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-green-400 font-bold">ALL SYSTEMS OPERATIONAL</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                  <span className="text-red-400 font-bold">{activeIncidents.length} ACTIVE INCIDENT{activeIncidents.length > 1 ? 'S' : ''}</span>
                </div>
              )}
            </div>
            
            {/* IC On Duty */}
            <div className="bg-stone-900 rounded-lg p-3 border border-stone-700">
              <p className="text-xs text-stone-500 uppercase mb-1">Incident Commander</p>
              {currentIC ? (
                <div>
                  <p className="text-white font-bold">{currentIC.name || currentIC.person}</p>
                  <p className="text-stone-400 text-xs">{currentIC.phone || currentIC.email || ''}</p>
                </div>
              ) : (
                <p className="text-red-400 font-bold">⚠️ NOT ASSIGNED</p>
              )}
            </div>
            
            {/* Next 72 Hours */}
            <div className="bg-stone-900 rounded-lg p-3 border border-stone-700">
              <p className="text-xs text-stone-500 uppercase mb-1">Next 72 Hours</p>
              {next72Hours.length === 0 ? (
                <p className="text-green-400 font-bold">No planned work</p>
              ) : (
                <div>
                  <p className="text-amber-400 font-bold">{next72Hours.length} scheduled op{next72Hours.length > 1 ? 's' : ''}</p>
                  <p className="text-stone-400 text-xs truncate">{next72Hours[0]?.title}</p>
                </div>
              )}
            </div>
          </div>
          
          {/* Latest Handoff Note */}
          {latestHandoff && (
            <div className="mt-4 bg-stone-900 rounded-lg p-3 border border-stone-700">
              <p className="text-xs text-stone-500 uppercase mb-1 flex items-center gap-2">
                <FileText className="w-3 h-3" /> Latest Handoff Note
              </p>
              <p className="text-white text-sm">{latestHandoff.note}</p>
              <p className="text-stone-500 text-xs mt-1">— {latestHandoff.author}, {formatDateTime(latestHandoff.timestamp)}</p>
            </div>
          )}
        </div>

        {/* Quick Contacts Panel */}
        <details className="bg-stone-800 rounded-lg border border-stone-700">
          <summary className="p-4 cursor-pointer font-bold text-white uppercase tracking-wider flex items-center gap-2 hover:bg-stone-700">
            <Phone className="w-5 h-5 text-amber-500" /> QUICK CONTACTS (Click to expand)
          </summary>
          <div className="p-4 pt-0 border-t border-stone-700 mt-2">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Escalation Chain */}
              <div className="space-y-2">
                <p className="text-xs text-amber-500 uppercase font-bold">Escalation Chain</p>
                {Object.entries(escalationContacts).map(([key, contact]) => (
                  <div key={key} className="bg-stone-900 rounded p-2 border border-stone-700">
                    <p className="text-white font-bold text-sm">{contact.name}</p>
                    <p className="text-stone-400 text-xs">{contact.title}</p>
                    {contact.phone && <p className="text-amber-400 text-xs">{contact.phone}</p>}
                    {contact.email && <p className="text-stone-500 text-xs">{contact.email}</p>}
                  </div>
                ))}
              </div>
              
              {/* Vendor Contacts */}
              <div className="space-y-2 md:col-span-3">
                <p className="text-xs text-amber-500 uppercase font-bold">External / Vendor</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  {vendorContacts.map(vendor => (
                    <div key={vendor.id} className="bg-stone-900 rounded p-2 border border-stone-700">
                      <p className="text-amber-400 font-bold text-sm">{vendor.name}</p>
                      <p className="text-stone-400 text-xs">{vendor.description}</p>
                      {vendor.phone && <p className="text-white text-sm">{vendor.phone}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </details>

        {/* Status Banner - Military Style */}
        <div className={`p-4 rounded-lg border-2 ${afterHours ? 'bg-purple-900/50 border-purple-500' : 'bg-stone-800 border-amber-500'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full animate-pulse ${afterHours ? 'bg-purple-500' : 'bg-amber-500'}`}></div>
              <span className="text-lg font-black text-white uppercase tracking-wider">
                {afterHours ? '🌙 NIGHT WATCH (6 PM - 6 AM)' : '☀️ DAY SHIFT ACTIVE'}
              </span>
            </div>
            <span className="text-stone-400 font-mono">
              {formatDateTime(new Date())}
            </span>
          </div>
        </div>

        {/* Current IC - Command Style */}
        <div className="bg-gradient-to-r from-red-900 to-red-800 rounded-lg p-5 border-2 border-red-500">
          <h3 className="text-xs uppercase tracking-widest text-red-300 font-bold mb-2 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> INCIDENT COMMANDER ON STATION
          </h3>
          {currentIC ? (
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-black text-white uppercase tracking-wide">{currentIC.name || currentIC.person}</p>
                <div className="flex gap-4 mt-2 text-sm text-red-200">
                  <span className="flex items-center gap-1">
                    <Phone className="w-4 h-4" /> {currentIC.phone || 'N/A'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-4 h-4" /> {currentIC.email || 'N/A'}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-red-300 uppercase">Rotation Ends</p>
                <p className="text-white font-bold">{formatDate(currentIC.endDate)} @ 6 AM</p>
              </div>
            </div>
          ) : (
            <p className="text-lg text-red-300 font-bold">⚠️ NO IC ASSIGNED - CRITICAL GAP</p>
          )}
        </div>

        {/* Reminder Alerts - Warning Style */}
        {reminders.length > 0 && (
          <div className="bg-amber-900/30 border-2 border-amber-500 rounded-lg p-4">
            <h3 className="font-black text-amber-500 flex items-center gap-2 mb-3 uppercase tracking-wider">
              <Bell className="w-5 h-5" /> ACTION REQUIRED - COMMS DUE
            </h3>
            <div className="space-y-2">
              {reminders.map((r, i) => (
                <div key={i} className="flex items-center justify-between bg-stone-800 p-3 rounded border border-stone-700">
                  <div>
                    <span className="font-bold text-white">{r.title}</span>
                    <span className="text-amber-500 ml-2 font-medium">- {r.reminder}</span>
                  </div>
                  <a href={`mailto:${r.ownerEmail || ''}`} className="px-3 py-1 bg-amber-500 text-black font-bold rounded text-sm hover:bg-amber-400 transition-all uppercase">
                    ALERT {(r.ownerName || 'Owner').split(' ')[0]}
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Team On-Call Grid - Unit Status */}
        <div>
          <h3 className="text-lg font-black mb-1 flex items-center gap-2 text-white uppercase tracking-wider">
            <Users className="w-5 h-5 text-amber-500" /> CURRENT DUTY ROSTER
          </h3>
          <p className="text-sm text-stone-400 mb-4">Swarm Contact / Queue Monitor – Day: queue ops. Night (6 PM - 6 AM): incident response.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(teams.length > 0 ? teams : defaultTeams).map(team => {
              const onCall = getCurrentOnCall(team.id);
              return (
                <div 
                  key={team.id} 
                  className="bg-stone-800 rounded-lg border-l-4 p-4"
                  style={{ borderLeftColor: team.color }}
                >
                  <h4 className="font-bold text-white uppercase text-sm tracking-wide">{team.name}</h4>
                  {onCall ? (
                    <div className="mt-2">
                      <p className="text-lg font-bold text-amber-500">{onCall.name || onCall.person}</p>
                      <p className="text-xs text-stone-400 font-medium uppercase">Swarm Contact</p>
                      <div className="text-sm text-stone-300 mt-2 space-y-1">
                        <p className="flex items-center gap-1">
                          <Phone className="w-3 h-3 text-stone-500" /> {onCall.phone || 'N/A'}
                        </p>
                        <p className="flex items-center gap-1">
                          <Mail className="w-3 h-3 text-stone-500" /> {onCall.email || 'N/A'}
                        </p>
                      </div>
                      <p className="text-xs text-stone-500 mt-2">
                        Until {formatDate(onCall.endDate)} @ 6 AM
                      </p>
                    </div>
                  ) : (
                    <p className="text-red-400 mt-2 font-bold text-sm">⚠️ UNMANNED</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Planned Work - Ops Calendar */}
        <div>
          <h3 className="text-lg font-black mb-3 flex items-center gap-2 text-white uppercase tracking-wider">
            <Calendar className="w-5 h-5 text-amber-500" /> UPCOMING OPS (30 DAYS)
          </h3>
          <div className="bg-stone-800 rounded-lg border border-stone-700 overflow-hidden">
            <table className="w-full">
              <thead className="bg-stone-900">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase tracking-wider">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase tracking-wider">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase tracking-wider">Mission</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase tracking-wider">Lead</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase tracking-wider">Comms</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-700">
                {plannedWork
                  .filter(w => new Date(w.date) >= new Date() && new Date(w.date) <= new Date(Date.now() + 30*24*60*60*1000))
                  .sort((a, b) => new Date(a.date) - new Date(b.date))
                  .map(work => (
                    <tr key={work.id} className="hover:bg-stone-700/50">
                      <td className="px-4 py-3">
                        <div className="font-bold text-white">{formatDate(work.date)}</div>
                        <div className="text-sm text-stone-400">{work.window}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                          work.type === 'maintenance' ? 'bg-teal-900 text-teal-300' :
                          work.type === 'migration' ? 'bg-blue-900 text-blue-300' :
                          work.type === 'upgrade' ? 'bg-purple-900 text-purple-300' :
                          'bg-stone-700 text-stone-300'
                        }`}>
                          {work.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-bold text-white">{work.title}</td>
                      <td className="px-4 py-3">
                        <div className="text-white font-medium">{work.ownerName}</div>
                        <a href={`mailto:${work.ownerEmail}`} className="text-amber-500 text-sm hover:underline">
                          {work.ownerEmail}
                        </a>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${work.fourWeekSent ? 'bg-green-600 text-white' : 'bg-stone-700 text-stone-500'}`}>4</span>
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${work.meetingComplete ? 'bg-green-600 text-white' : 'bg-stone-700 text-stone-500'}`}>M</span>
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${work.oneWeekSent ? 'bg-green-600 text-white' : 'bg-stone-700 text-stone-500'}`}>1</span>
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${work.dayOfSent ? 'bg-green-600 text-white' : 'bg-stone-700 text-stone-500'}`}>D</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                {plannedWork.filter(w => new Date(w.date) >= new Date() && new Date(w.date) <= new Date(Date.now() + 30*24*60*60*1000)).length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-stone-500 uppercase tracking-wide">
                      No operations scheduled - 30 day window clear
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-black mb-3 flex items-center gap-2 text-white uppercase tracking-wider">
            <FileText className="w-5 h-5 text-amber-500" /> QUICK LINKS
            <ProcessEditBtn section="quickLinks" />
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {(processConfig.quickLinks || []).map((link, idx) => (
              <a 
                key={idx}
                href={link.url || '#'} 
                target={link.url && link.url !== '#' ? '_blank' : undefined}
                rel={link.url && link.url !== '#' ? 'noopener noreferrer' : undefined}
                className="bg-stone-800 rounded-lg p-3 border border-stone-700 hover:border-amber-500 transition-all group"
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{link.icon}</span>
                  <div>
                    <p className="font-bold text-white text-sm group-hover:text-amber-500 transition-colors">{link.name}</p>
                    <p className="text-stone-500 text-xs">{link.description}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Process Edit Modal
  const ProcessEditModal = () => {
    if (!showProcessEditModal || !editingProcessSection) return null;
    
    const section = editingProcessSection;
    
    const handleSave = async () => {
      const updated = { ...processConfig, ...processEditForm };
      setProcessConfig(updated);
      await saveData('itis-process-config', updated);
      setShowProcessEditModal(false);
      setEditingProcessSection(null);
      setProcessEditForm({});
    };
    
    const renderEditor = () => {
      switch (section) {
        case 'jockoQuote':
          return (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-stone-400 uppercase mb-1">Quote</label>
                <textarea
                  value={processEditForm.jockoQuote?.quote || ''}
                  onChange={(e) => setProcessEditForm({ ...processEditForm, jockoQuote: { ...processEditForm.jockoQuote, quote: e.target.value } })}
                  className="w-full bg-stone-700 text-white p-3 rounded border border-stone-600"
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-400 uppercase mb-1">Subtext</label>
                <textarea
                  value={processEditForm.jockoQuote?.subtext || ''}
                  onChange={(e) => setProcessEditForm({ ...processEditForm, jockoQuote: { ...processEditForm.jockoQuote, subtext: e.target.value } })}
                  className="w-full bg-stone-700 text-white p-3 rounded border border-stone-600"
                  rows={2}
                />
              </div>
            </div>
          );
          
        case 'intakeChannels':
          return (
            <div className="space-y-3">
              {(processEditForm.intakeChannels || []).map((channel, idx) => (
                <div key={idx} className="bg-stone-700 p-3 rounded border border-stone-600">
                  <div className="grid grid-cols-4 gap-2 mb-2">
                    <input
                      placeholder="Icon (emoji)"
                      value={channel.icon}
                      onChange={(e) => {
                        const updated = [...processEditForm.intakeChannels];
                        updated[idx] = { ...updated[idx], icon: e.target.value };
                        setProcessEditForm({ ...processEditForm, intakeChannels: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded text-center"
                    />
                    <input
                      placeholder="Name"
                      value={channel.name}
                      onChange={(e) => {
                        const updated = [...processEditForm.intakeChannels];
                        updated[idx] = { ...updated[idx], name: e.target.value };
                        setProcessEditForm({ ...processEditForm, intakeChannels: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded col-span-2"
                    />
                    <select
                      value={channel.color}
                      onChange={(e) => {
                        const updated = [...processEditForm.intakeChannels];
                        updated[idx] = { ...updated[idx], color: e.target.value };
                        setProcessEditForm({ ...processEditForm, intakeChannels: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded"
                    >
                      <option value="blue">Blue</option>
                      <option value="green">Green</option>
                      <option value="orange">Orange</option>
                      <option value="purple">Purple</option>
                      <option value="red">Red</option>
                      <option value="yellow">Yellow</option>
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <input
                      placeholder="Description"
                      value={channel.description}
                      onChange={(e) => {
                        const updated = [...processEditForm.intakeChannels];
                        updated[idx] = { ...updated[idx], description: e.target.value };
                        setProcessEditForm({ ...processEditForm, intakeChannels: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded flex-1"
                    />
                    <button
                      onClick={() => {
                        const updated = processEditForm.intakeChannels.filter((_, i) => i !== idx);
                        setProcessEditForm({ ...processEditForm, intakeChannels: updated });
                      }}
                      className="bg-red-600 text-white px-3 rounded hover:bg-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              <button
                onClick={() => {
                  const updated = [...(processEditForm.intakeChannels || []), { id: Date.now(), name: '', icon: '📌', description: '', color: 'blue' }];
                  setProcessEditForm({ ...processEditForm, intakeChannels: updated });
                }}
                className="w-full bg-stone-700 text-amber-500 p-2 rounded border border-dashed border-stone-600 hover:bg-stone-600"
              >
                + Add Channel
              </button>
            </div>
          );
          
        case 'severities':
          return (
            <div className="space-y-4">
              {['sev1', 'sev2', 'sev3'].map((sev) => (
                <div key={sev} className={`p-4 rounded border ${sev === 'sev1' ? 'border-red-600 bg-red-900/20' : sev === 'sev2' ? 'border-orange-600 bg-orange-900/20' : 'border-yellow-600 bg-yellow-900/20'}`}>
                  <h4 className={`font-bold uppercase mb-3 ${sev === 'sev1' ? 'text-red-400' : sev === 'sev2' ? 'text-orange-400' : 'text-yellow-400'}`}>
                    {sev.toUpperCase()}
                  </h4>
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <input
                      placeholder="Name"
                      value={processEditForm.severities?.[sev]?.name || ''}
                      onChange={(e) => setProcessEditForm({ ...processEditForm, severities: { ...processEditForm.severities, [sev]: { ...processEditForm.severities?.[sev], name: e.target.value } } })}
                      className="bg-stone-700 text-white p-2 rounded"
                    />
                    <input
                      placeholder="Tag"
                      value={processEditForm.severities?.[sev]?.tag || ''}
                      onChange={(e) => setProcessEditForm({ ...processEditForm, severities: { ...processEditForm.severities, [sev]: { ...processEditForm.severities?.[sev], tag: e.target.value } } })}
                      className="bg-stone-700 text-white p-2 rounded"
                    />
                  </div>
                  <textarea
                    placeholder="Description"
                    value={processEditForm.severities?.[sev]?.description || ''}
                    onChange={(e) => setProcessEditForm({ ...processEditForm, severities: { ...processEditForm.severities, [sev]: { ...processEditForm.severities?.[sev], description: e.target.value } } })}
                    className="w-full bg-stone-700 text-white p-2 rounded mb-2"
                    rows={2}
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      placeholder="Response Time"
                      value={processEditForm.severities?.[sev]?.responseTime || ''}
                      onChange={(e) => setProcessEditForm({ ...processEditForm, severities: { ...processEditForm.severities, [sev]: { ...processEditForm.severities?.[sev], responseTime: e.target.value } } })}
                      className="bg-stone-700 text-white p-2 rounded text-sm"
                    />
                    <input
                      placeholder="Update Frequency"
                      value={processEditForm.severities?.[sev]?.updateFrequency || ''}
                      onChange={(e) => setProcessEditForm({ ...processEditForm, severities: { ...processEditForm.severities, [sev]: { ...processEditForm.severities?.[sev], updateFrequency: e.target.value } } })}
                      className="bg-stone-700 text-white p-2 rounded text-sm"
                    />
                    <input
                      placeholder="Resolution Target"
                      value={processEditForm.severities?.[sev]?.resolutionTarget || ''}
                      onChange={(e) => setProcessEditForm({ ...processEditForm, severities: { ...processEditForm.severities, [sev]: { ...processEditForm.severities?.[sev], resolutionTarget: e.target.value } } })}
                      className="bg-stone-700 text-white p-2 rounded text-sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          );
          
        case 'responseSteps':
          return (
            <div className="space-y-3">
              {(processEditForm.responseSteps || []).map((step, idx) => (
                <div key={idx} className="bg-stone-700 p-3 rounded border border-stone-600">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-amber-500 text-black font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">{step.step}</span>
                    <input
                      placeholder="Title"
                      value={step.title}
                      onChange={(e) => {
                        const updated = [...processEditForm.responseSteps];
                        updated[idx] = { ...updated[idx], title: e.target.value };
                        setProcessEditForm({ ...processEditForm, responseSteps: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded flex-1 font-bold"
                    />
                    <button
                      onClick={() => {
                        const updated = processEditForm.responseSteps.filter((_, i) => i !== idx);
                        setProcessEditForm({ ...processEditForm, responseSteps: updated.map((s, i) => ({ ...s, step: i + 1 })) });
                      }}
                      className="bg-red-600 text-white px-2 py-2 rounded hover:bg-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    placeholder="Description"
                    value={step.description}
                    onChange={(e) => {
                      const updated = [...processEditForm.responseSteps];
                      updated[idx] = { ...updated[idx], description: e.target.value };
                      setProcessEditForm({ ...processEditForm, responseSteps: updated });
                    }}
                    className="w-full bg-stone-600 text-white p-2 rounded"
                    rows={2}
                  />
                </div>
              ))}
              <button
                onClick={() => {
                  const newStep = { step: (processEditForm.responseSteps?.length || 0) + 1, title: '', description: '' };
                  setProcessEditForm({ ...processEditForm, responseSteps: [...(processEditForm.responseSteps || []), newStep] });
                }}
                className="w-full bg-stone-700 text-amber-500 p-2 rounded border border-dashed border-stone-600 hover:bg-stone-600"
              >
                + Add Step
              </button>
            </div>
          );
          
        case 'escalationLevels':
          return (
            <div className="space-y-3">
              {(processEditForm.escalationLevels || []).map((level, idx) => (
                <div key={idx} className="bg-stone-700 p-3 rounded border border-stone-600">
                  <div className="grid grid-cols-3 gap-2 mb-2">
                    <input
                      placeholder="Level Code"
                      value={level.level}
                      onChange={(e) => {
                        const updated = [...processEditForm.escalationLevels];
                        updated[idx] = { ...updated[idx], level: e.target.value };
                        setProcessEditForm({ ...processEditForm, escalationLevels: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded font-bold"
                    />
                    <input
                      placeholder="Name"
                      value={level.name}
                      onChange={(e) => {
                        const updated = [...processEditForm.escalationLevels];
                        updated[idx] = { ...updated[idx], name: e.target.value };
                        setProcessEditForm({ ...processEditForm, escalationLevels: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded"
                    />
                    <select
                      value={level.color}
                      onChange={(e) => {
                        const updated = [...processEditForm.escalationLevels];
                        updated[idx] = { ...updated[idx], color: e.target.value };
                        setProcessEditForm({ ...processEditForm, escalationLevels: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded"
                    >
                      <option value="green">Green</option>
                      <option value="teal">Teal</option>
                      <option value="yellow">Yellow</option>
                      <option value="purple">Purple</option>
                      <option value="red">Red</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      placeholder="Description"
                      value={level.description}
                      onChange={(e) => {
                        const updated = [...processEditForm.escalationLevels];
                        updated[idx] = { ...updated[idx], description: e.target.value };
                        setProcessEditForm({ ...processEditForm, escalationLevels: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded"
                    />
                    <input
                      placeholder="Trigger"
                      value={level.trigger}
                      onChange={(e) => {
                        const updated = [...processEditForm.escalationLevels];
                        updated[idx] = { ...updated[idx], trigger: e.target.value };
                        setProcessEditForm({ ...processEditForm, escalationLevels: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded"
                    />
                  </div>
                </div>
              ))}
            </div>
          );
          
        case 'afterHoursRules':
          return (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-bold text-red-400 uppercase mb-2">When to Wake Someone Up</h4>
                {(processEditForm.afterHoursRules?.wakeUp || []).map((rule, idx) => (
                  <div key={idx} className="flex gap-2 mb-2">
                    <input
                      value={rule}
                      onChange={(e) => {
                        const updated = [...processEditForm.afterHoursRules.wakeUp];
                        updated[idx] = e.target.value;
                        setProcessEditForm({ ...processEditForm, afterHoursRules: { ...processEditForm.afterHoursRules, wakeUp: updated } });
                      }}
                      className="bg-stone-700 text-white p-2 rounded flex-1"
                    />
                    <button
                      onClick={() => {
                        const updated = processEditForm.afterHoursRules.wakeUp.filter((_, i) => i !== idx);
                        setProcessEditForm({ ...processEditForm, afterHoursRules: { ...processEditForm.afterHoursRules, wakeUp: updated } });
                      }}
                      className="bg-red-600 text-white px-2 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => setProcessEditForm({ ...processEditForm, afterHoursRules: { ...processEditForm.afterHoursRules, wakeUp: [...(processEditForm.afterHoursRules?.wakeUp || []), ''] } })}
                  className="w-full bg-stone-700 text-amber-500 p-2 rounded border border-dashed border-stone-600 text-sm"
                >
                  + Add
                </button>
              </div>
              <div>
                <h4 className="font-bold text-green-400 uppercase mb-2">When It Can Wait</h4>
                {(processEditForm.afterHoursRules?.canWait || []).map((rule, idx) => (
                  <div key={idx} className="flex gap-2 mb-2">
                    <input
                      value={rule}
                      onChange={(e) => {
                        const updated = [...processEditForm.afterHoursRules.canWait];
                        updated[idx] = e.target.value;
                        setProcessEditForm({ ...processEditForm, afterHoursRules: { ...processEditForm.afterHoursRules, canWait: updated } });
                      }}
                      className="bg-stone-700 text-white p-2 rounded flex-1"
                    />
                    <button
                      onClick={() => {
                        const updated = processEditForm.afterHoursRules.canWait.filter((_, i) => i !== idx);
                        setProcessEditForm({ ...processEditForm, afterHoursRules: { ...processEditForm.afterHoursRules, canWait: updated } });
                      }}
                      className="bg-red-600 text-white px-2 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => setProcessEditForm({ ...processEditForm, afterHoursRules: { ...processEditForm.afterHoursRules, canWait: [...(processEditForm.afterHoursRules?.canWait || []), ''] } })}
                  className="w-full bg-stone-700 text-amber-500 p-2 rounded border border-dashed border-stone-600 text-sm"
                >
                  + Add
                </button>
              </div>
            </div>
          );
          
        case 'rulesOfEngagement':
          return (
            <div className="space-y-3">
              {(processEditForm.rulesOfEngagement || []).map((item, idx) => (
                <div key={idx} className="bg-stone-700 p-3 rounded border border-stone-600 flex gap-2">
                  <div className="flex-1 grid grid-cols-2 gap-2">
                    <input
                      placeholder="Rule"
                      value={item.rule}
                      onChange={(e) => {
                        const updated = [...processEditForm.rulesOfEngagement];
                        updated[idx] = { ...updated[idx], rule: e.target.value };
                        setProcessEditForm({ ...processEditForm, rulesOfEngagement: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded font-bold"
                    />
                    <input
                      placeholder="Detail"
                      value={item.detail}
                      onChange={(e) => {
                        const updated = [...processEditForm.rulesOfEngagement];
                        updated[idx] = { ...updated[idx], detail: e.target.value };
                        setProcessEditForm({ ...processEditForm, rulesOfEngagement: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded"
                    />
                  </div>
                  <button
                    onClick={() => {
                      const updated = processEditForm.rulesOfEngagement.filter((_, i) => i !== idx);
                      setProcessEditForm({ ...processEditForm, rulesOfEngagement: updated });
                    }}
                    className="bg-red-600 text-white px-2 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                onClick={() => setProcessEditForm({ ...processEditForm, rulesOfEngagement: [...(processEditForm.rulesOfEngagement || []), { rule: '', detail: '' }] })}
                className="w-full bg-stone-700 text-amber-500 p-2 rounded border border-dashed border-stone-600"
              >
                + Add Rule
              </button>
            </div>
          );
          
        case 'powerOutage':
          return (
            <div className="space-y-4">
              {['phase1', 'phase2', 'phase3'].map((phase) => (
                <div key={phase} className={`p-4 rounded border ${phase === 'phase1' ? 'border-red-600 bg-red-900/20' : phase === 'phase2' ? 'border-orange-600 bg-orange-900/20' : 'border-green-600 bg-green-900/20'}`}>
                  <input
                    placeholder="Phase Name"
                    value={processEditForm.powerOutage?.[phase]?.name || ''}
                    onChange={(e) => setProcessEditForm({ ...processEditForm, powerOutage: { ...processEditForm.powerOutage, [phase]: { ...processEditForm.powerOutage?.[phase], name: e.target.value } } })}
                    className="w-full bg-stone-700 text-white p-2 rounded font-bold mb-3"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    {Object.keys(processEditForm.powerOutage?.[phase] || {}).filter(k => k !== 'name').map((listKey) => (
                      <div key={listKey}>
                        <h5 className="font-bold text-stone-300 uppercase text-sm mb-2">{listKey}</h5>
                        {(processEditForm.powerOutage?.[phase]?.[listKey] || []).map((item, idx) => (
                          <div key={idx} className="flex gap-1 mb-1">
                            <input
                              value={item}
                              onChange={(e) => {
                                const updated = [...processEditForm.powerOutage[phase][listKey]];
                                updated[idx] = e.target.value;
                                setProcessEditForm({ ...processEditForm, powerOutage: { ...processEditForm.powerOutage, [phase]: { ...processEditForm.powerOutage[phase], [listKey]: updated } } });
                              }}
                              className="bg-stone-600 text-white p-1 rounded flex-1 text-sm"
                            />
                            <button
                              onClick={() => {
                                const updated = processEditForm.powerOutage[phase][listKey].filter((_, i) => i !== idx);
                                setProcessEditForm({ ...processEditForm, powerOutage: { ...processEditForm.powerOutage, [phase]: { ...processEditForm.powerOutage[phase], [listKey]: updated } } });
                              }}
                              className="bg-red-600 text-white px-1 rounded text-xs"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={() => {
                            const updated = [...(processEditForm.powerOutage?.[phase]?.[listKey] || []), ''];
                            setProcessEditForm({ ...processEditForm, powerOutage: { ...processEditForm.powerOutage, [phase]: { ...processEditForm.powerOutage[phase], [listKey]: updated } } });
                          }}
                          className="w-full bg-stone-700 text-amber-500 p-1 rounded border border-dashed border-stone-600 text-xs mt-1"
                        >
                          + Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          );
          
        case 'chatSpaces':
          return (
            <div className="space-y-3">
              {(processEditForm.chatSpaces || []).map((space, idx) => (
                <div key={idx} className="bg-stone-700 p-3 rounded border border-stone-600">
                  <div className="grid grid-cols-6 gap-2 mb-2">
                    <input
                      placeholder="Icon"
                      value={space.icon}
                      onChange={(e) => {
                        const updated = [...processEditForm.chatSpaces];
                        updated[idx] = { ...updated[idx], icon: e.target.value };
                        setProcessEditForm({ ...processEditForm, chatSpaces: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded text-center"
                    />
                    <input
                      placeholder="Name"
                      value={space.name}
                      onChange={(e) => {
                        const updated = [...processEditForm.chatSpaces];
                        updated[idx] = { ...updated[idx], name: e.target.value };
                        setProcessEditForm({ ...processEditForm, chatSpaces: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded col-span-3"
                    />
                    <input
                      placeholder="Color (#hex)"
                      value={space.color}
                      onChange={(e) => {
                        const updated = [...processEditForm.chatSpaces];
                        updated[idx] = { ...updated[idx], color: e.target.value };
                        setProcessEditForm({ ...processEditForm, chatSpaces: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded"
                    />
                    <button
                      onClick={() => {
                        const updated = processEditForm.chatSpaces.filter((_, i) => i !== idx);
                        setProcessEditForm({ ...processEditForm, chatSpaces: updated });
                      }}
                      className="bg-red-600 text-white px-3 rounded hover:bg-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    placeholder="Purpose"
                    value={space.purpose}
                    onChange={(e) => {
                      const updated = [...processEditForm.chatSpaces];
                      updated[idx] = { ...updated[idx], purpose: e.target.value };
                      setProcessEditForm({ ...processEditForm, chatSpaces: updated });
                    }}
                    className="w-full bg-stone-600 text-white p-2 rounded"
                  />
                </div>
              ))}
              <button
                onClick={() => {
                  const updated = [...(processEditForm.chatSpaces || []), { id: Date.now(), name: '', icon: '💬', purpose: '', color: '#3498db' }];
                  setProcessEditForm({ ...processEditForm, chatSpaces: updated });
                }}
                className="w-full bg-stone-700 text-amber-500 p-2 rounded border border-dashed border-stone-600 hover:bg-stone-600"
              >
                + Add Chat Space
              </button>
            </div>
          );
          
        case 'quickLinks':
          return (
            <div className="space-y-3">
              {(processEditForm.quickLinks || []).map((link, idx) => (
                <div key={idx} className="bg-stone-700 p-3 rounded border border-stone-600">
                  <div className="grid grid-cols-6 gap-2 mb-2">
                    <input
                      placeholder="Icon"
                      value={link.icon}
                      onChange={(e) => {
                        const updated = [...processEditForm.quickLinks];
                        updated[idx] = { ...updated[idx], icon: e.target.value };
                        setProcessEditForm({ ...processEditForm, quickLinks: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded text-center"
                    />
                    <input
                      placeholder="Name"
                      value={link.name}
                      onChange={(e) => {
                        const updated = [...processEditForm.quickLinks];
                        updated[idx] = { ...updated[idx], name: e.target.value };
                        setProcessEditForm({ ...processEditForm, quickLinks: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded col-span-2"
                    />
                    <input
                      placeholder="URL"
                      value={link.url}
                      onChange={(e) => {
                        const updated = [...processEditForm.quickLinks];
                        updated[idx] = { ...updated[idx], url: e.target.value };
                        setProcessEditForm({ ...processEditForm, quickLinks: updated });
                      }}
                      className="bg-stone-600 text-white p-2 rounded col-span-2"
                    />
                    <button
                      onClick={() => {
                        const updated = processEditForm.quickLinks.filter((_, i) => i !== idx);
                        setProcessEditForm({ ...processEditForm, quickLinks: updated });
                      }}
                      className="bg-red-600 text-white px-3 rounded hover:bg-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    placeholder="Description"
                    value={link.description}
                    onChange={(e) => {
                      const updated = [...processEditForm.quickLinks];
                      updated[idx] = { ...updated[idx], description: e.target.value };
                      setProcessEditForm({ ...processEditForm, quickLinks: updated });
                    }}
                    className="w-full bg-stone-600 text-white p-2 rounded"
                  />
                </div>
              ))}
              <button
                onClick={() => {
                  const updated = [...(processEditForm.quickLinks || []), { id: Date.now(), name: '', icon: '🔗', url: '#', description: '' }];
                  setProcessEditForm({ ...processEditForm, quickLinks: updated });
                }}
                className="w-full bg-stone-700 text-amber-500 p-2 rounded border border-dashed border-stone-600 hover:bg-stone-600"
              >
                + Add Quick Link
              </button>
            </div>
          );
          
        case 'slaConfig':
          return (
            <div className="space-y-4">
              <p className="text-stone-400 text-sm">All times in minutes. Used for incident timers and SLA tracking.</p>
              {['SEV-1', 'SEV-2', 'SEV-3'].map((sev) => (
                <div key={sev} className={`p-4 rounded border ${sev === 'SEV-1' ? 'border-red-600 bg-red-900/20' : sev === 'SEV-2' ? 'border-orange-600 bg-orange-900/20' : 'border-yellow-600 bg-yellow-900/20'}`}>
                  <h4 className={`font-bold uppercase mb-3 ${sev === 'SEV-1' ? 'text-red-400' : sev === 'SEV-2' ? 'text-orange-400' : 'text-yellow-400'}`}>
                    {sev}
                  </h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm text-stone-400 mb-1">Response (min)</label>
                      <input
                        type="number"
                        value={processEditForm.slaConfig?.[sev]?.response || 0}
                        onChange={(e) => setProcessEditForm({ ...processEditForm, slaConfig: { ...processEditForm.slaConfig, [sev]: { ...processEditForm.slaConfig?.[sev], response: parseInt(e.target.value) || 0 } } })}
                        className="w-full bg-stone-700 text-white p-2 rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-stone-400 mb-1">Update (min)</label>
                      <input
                        type="number"
                        value={processEditForm.slaConfig?.[sev]?.update || 0}
                        onChange={(e) => setProcessEditForm({ ...processEditForm, slaConfig: { ...processEditForm.slaConfig, [sev]: { ...processEditForm.slaConfig?.[sev], update: parseInt(e.target.value) || 0 } } })}
                        className="w-full bg-stone-700 text-white p-2 rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-stone-400 mb-1">Resolution (min)</label>
                      <input
                        type="number"
                        value={processEditForm.slaConfig?.[sev]?.resolution || 0}
                        onChange={(e) => setProcessEditForm({ ...processEditForm, slaConfig: { ...processEditForm.slaConfig, [sev]: { ...processEditForm.slaConfig?.[sev], resolution: parseInt(e.target.value) || 0 } } })}
                        className="w-full bg-stone-700 text-white p-2 rounded"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
          
        default:
          return <p className="text-stone-400">Unknown section</p>;
      }
    };
    
    const sectionTitles = {
      jockoQuote: 'Jocko Quote',
      intakeChannels: 'Intake Channels',
      severities: 'Severity Definitions',
      responseSteps: 'Response Steps',
      escalationLevels: 'Escalation Levels',
      afterHoursRules: 'After Hours Rules',
      rulesOfEngagement: 'Rules of Engagement',
      powerOutage: 'Power Outage Response',
      chatSpaces: 'Google Chat Spaces',
      quickLinks: 'Quick Links',
      slaConfig: 'SLA Configuration'
    };
    
    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
        <div className="bg-stone-800 rounded-lg border-2 border-amber-500 w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
          <div className="p-4 border-b border-stone-700 flex justify-between items-center">
            <h2 className="text-xl font-black text-amber-500 uppercase tracking-wider">Edit: {sectionTitles[section]}</h2>
            <button onClick={() => { setShowProcessEditModal(false); setEditingProcessSection(null); }} className="text-stone-400 hover:text-white">✕</button>
          </div>
          <div className="p-4 overflow-y-auto flex-1">
            {renderEditor()}
          </div>
          <div className="p-4 border-t border-stone-700 flex justify-end gap-3">
            <button
              onClick={() => { setShowProcessEditModal(false); setEditingProcessSection(null); }}
              className="px-4 py-2 bg-stone-700 text-white rounded font-bold uppercase hover:bg-stone-600"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-amber-500 text-black rounded font-bold uppercase hover:bg-amber-400"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    );
  };

  const ProcessFlowView = () => (
    <div className="space-y-6">
      {/* Jocko Quote Banner */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 rounded-lg p-4 border border-stone-700">
        <div className="flex items-start gap-4">
          <img src={JOCKO_IMG} alt="Jocko" className="w-12 h-12 rounded-full border-2 border-amber-500 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex items-center">
              <p className="text-amber-500 font-black text-lg italic">"{processConfig.jockoQuote?.quote}"</p>
              <ProcessEditBtn section="jockoQuote" />
            </div>
            <p className="text-stone-400 text-sm mt-1">{processConfig.jockoQuote?.subtext}</p>
          </div>
        </div>
      </div>

      <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
        <h2 className="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-amber-500" />
          ISSUE RESPONSE PROCESS
        </h2>
        <p className="text-stone-400 text-sm">From alert to resolution. Know the flow.</p>
      </div>

      {/* Intake Channels */}
      <div className="bg-stone-800 border border-stone-700 rounded-lg p-6">
        <h3 className="text-lg font-black text-amber-500 uppercase tracking-wider mb-4 flex items-center">
          1. INTAKE CHANNELS
          <ProcessEditBtn section="intakeChannels" />
        </h3>
        <p className="text-stone-400 text-sm mb-4">Issues come in from these sources. Monitor them. Own them.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {processConfig.intakeChannels?.map((channel) => (
            <div key={channel.id} className={`bg-stone-900 rounded-lg p-4 border border-${channel.color}-600 text-center`}>
              <div className="text-3xl mb-2">{channel.icon}</div>
              <p className={`font-bold text-${channel.color}-400`}>{channel.name}</p>
              <p className="text-stone-500 text-xs mt-1">{channel.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Severity Definitions */}
      <div className="bg-stone-800 border border-stone-700 rounded-lg p-6">
        <h3 className="text-lg font-black text-amber-500 uppercase tracking-wider mb-4 flex items-center">
          2. ASSIGN SEVERITY
          <ProcessEditBtn section="severities" />
        </h3>
        <p className="text-stone-400 text-sm mb-4">First question: How bad is it? Be honest. Don't downplay.</p>
        
        <div className="space-y-4">
          {/* SEV-1 */}
          <div className="bg-red-900/30 border-2 border-red-500 rounded-lg p-5">
            <div className="flex items-start gap-4">
              <div className="bg-red-600 text-white font-black text-xl w-14 h-14 rounded-full flex items-center justify-center shadow-lg flex-shrink-0">1</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-black text-red-400 uppercase text-lg">{processConfig.severities?.sev1?.name}</span>
                  <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded uppercase">{processConfig.severities?.sev1?.tag}</span>
                </div>
                <p className="text-stone-300 text-sm mb-3">{processConfig.severities?.sev1?.description}</p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-stone-500 uppercase text-xs">Response Time</p>
                    <p className="text-red-400 font-bold">{processConfig.severities?.sev1?.responseTime}</p>
                  </div>
                  <div>
                    <p className="text-stone-500 uppercase text-xs">Update Frequency</p>
                    <p className="text-red-400 font-bold">{processConfig.severities?.sev1?.updateFrequency}</p>
                  </div>
                  <div>
                    <p className="text-stone-500 uppercase text-xs">Resolution Target</p>
                    <p className="text-red-400 font-bold">{processConfig.severities?.sev1?.resolutionTarget}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SEV-2 */}
          <div className="bg-orange-900/30 border border-orange-600 rounded-lg p-5">
            <div className="flex items-start gap-4">
              <div className="bg-orange-600 text-white font-black text-xl w-14 h-14 rounded-full flex items-center justify-center shadow-lg flex-shrink-0">2</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-black text-orange-400 uppercase text-lg">{processConfig.severities?.sev2?.name}</span>
                  <span className="text-xs bg-orange-600 text-white px-2 py-0.5 rounded uppercase">{processConfig.severities?.sev2?.tag}</span>
                </div>
                <p className="text-stone-300 text-sm mb-3">{processConfig.severities?.sev2?.description}</p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-stone-500 uppercase text-xs">Response Time</p>
                    <p className="text-orange-400 font-bold">{processConfig.severities?.sev2?.responseTime}</p>
                  </div>
                  <div>
                    <p className="text-stone-500 uppercase text-xs">Update Frequency</p>
                    <p className="text-orange-400 font-bold">{processConfig.severities?.sev2?.updateFrequency}</p>
                  </div>
                  <div>
                    <p className="text-stone-500 uppercase text-xs">Resolution Target</p>
                    <p className="text-orange-400 font-bold">{processConfig.severities?.sev2?.resolutionTarget}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SEV-3 */}
          <div className="bg-yellow-900/30 border border-yellow-600 rounded-lg p-5">
            <div className="flex items-start gap-4">
              <div className="bg-yellow-600 text-black font-black text-xl w-14 h-14 rounded-full flex items-center justify-center shadow-lg flex-shrink-0">3</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-black text-yellow-400 uppercase text-lg">{processConfig.severities?.sev3?.name}</span>
                  <span className="text-xs bg-yellow-600 text-black px-2 py-0.5 rounded uppercase">{processConfig.severities?.sev3?.tag}</span>
                </div>
                <p className="text-stone-300 text-sm mb-3">{processConfig.severities?.sev3?.description}</p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-stone-500 uppercase text-xs">Response Time</p>
                    <p className="text-yellow-400 font-bold">{processConfig.severities?.sev3?.responseTime}</p>
                  </div>
                  <div>
                    <p className="text-stone-500 uppercase text-xs">Update Frequency</p>
                    <p className="text-yellow-400 font-bold">{processConfig.severities?.sev3?.updateFrequency}</p>
                  </div>
                  <div>
                    <p className="text-stone-500 uppercase text-xs">Resolution Target</p>
                    <p className="text-yellow-400 font-bold">{processConfig.severities?.sev3?.resolutionTarget}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Response Flow */}
      <div className="bg-stone-800 border border-stone-700 rounded-lg p-6">
        <h3 className="text-lg font-black text-amber-500 uppercase tracking-wider mb-4 flex items-center">
          3. RESPONSE FLOW
          <ProcessEditBtn section="responseSteps" />
        </h3>
        <p className="text-stone-400 text-sm mb-4">Follow the path. No shortcuts.</p>
        
        <div className="space-y-4">
          {processConfig.responseSteps?.map((step, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <div className={`w-10 h-10 ${step.step === processConfig.responseSteps.length ? 'bg-green-500' : 'bg-amber-500'} text-black font-black rounded-full flex items-center justify-center flex-shrink-0`}>{step.step}</div>
              <div className={`flex-1 ${step.step === processConfig.responseSteps.length ? 'bg-green-900/30 border-green-600' : 'bg-stone-900 border-stone-700'} rounded-lg p-4 border`}>
                <p className={`font-bold ${step.step === processConfig.responseSteps.length ? 'text-green-400' : 'text-white'}`}>{step.title}</p>
                <p className="text-stone-400 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Power Outage Response Flow */}
      <div className="bg-stone-800 border-2 border-yellow-600 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">⚡</span>
          <div className="flex-1">
            <h3 className="text-lg font-black text-yellow-500 uppercase tracking-wider flex items-center">
              POWER OUTAGE RESPONSE
              <ProcessEditBtn section="powerOutage" />
            </h3>
            <p className="text-stone-400 text-sm">Manufacturing facility. Power = Production. This is always SEV-1.</p>
          </div>
        </div>
        
        <div className="space-y-4">
          {/* Phase 1 */}
          <div className="bg-red-900/30 border border-red-600 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-red-600 text-white text-xs font-black px-2 py-1 rounded">PHASE 1</span>
              <span className="font-black text-red-400 uppercase">{processConfig.powerOutage?.phase1?.name}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-white font-bold mb-2">IT/IS Actions:</p>
                <ul className="space-y-1 text-stone-300">
                  {processConfig.powerOutage?.phase1?.itActions?.map((action, idx) => (
                    <li key={idx} className="flex items-start gap-2"><span className="text-red-400">→</span> {action}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-white font-bold mb-2">Coordination:</p>
                <ul className="space-y-1 text-stone-300">
                  {processConfig.powerOutage?.phase1?.coordination?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2"><span className="text-yellow-400">→</span> {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Phase 2 */}
          <div className="bg-orange-900/30 border border-orange-600 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-orange-600 text-white text-xs font-black px-2 py-1 rounded">PHASE 2</span>
              <span className="font-black text-orange-400 uppercase">{processConfig.powerOutage?.phase2?.name}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-white font-bold mb-2">Monitoring:</p>
                <ul className="space-y-1 text-stone-300">
                  {processConfig.powerOutage?.phase2?.monitoring?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2"><span className="text-orange-400">→</span> {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-white font-bold mb-2">Communications:</p>
                <ul className="space-y-1 text-stone-300">
                  {processConfig.powerOutage?.phase2?.communications?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2"><span className="text-orange-400">→</span> {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Phase 3 */}
          <div className="bg-green-900/30 border border-green-600 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-green-600 text-white text-xs font-black px-2 py-1 rounded">PHASE 3</span>
              <span className="font-black text-green-400 uppercase">{processConfig.powerOutage?.phase3?.name}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-white font-bold mb-2">IT/IS RRT Sweep:</p>
                <ul className="space-y-1 text-stone-300">
                  {processConfig.powerOutage?.phase3?.sweep?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2"><span className="text-green-400">☐</span> {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-white font-bold mb-2">Closure:</p>
                <ul className="space-y-1 text-stone-300">
                  {processConfig.powerOutage?.phase3?.closure?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2"><span className="text-green-400">→</span> {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Key Contacts */}
          <div className="bg-stone-900 rounded-lg p-4 border border-stone-700">
            <p className="text-yellow-500 font-bold uppercase tracking-wider text-sm mb-3">⚡ POWER OUTAGE KEY CONTACTS</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-stone-500 uppercase text-xs">Facilities</p>
                <p className="text-white font-bold">{vendorContacts.find(v => v.name === 'Facilities')?.name || 'Facilities Team'}</p>
                {vendorContacts.find(v => v.name === 'Facilities')?.phone && <p className="text-stone-400 text-xs">{vendorContacts.find(v => v.name === 'Facilities').phone}</p>}
              </div>
              <div>
                <p className="text-stone-500 uppercase text-xs">Utility Provider</p>
                <p className="text-white font-bold">{vendorContacts.find(v => v.name === 'NIPSCO')?.name || 'NIPSCO'}</p>
                {vendorContacts.find(v => v.name === 'NIPSCO')?.phone && <p className="text-stone-400 text-xs">{vendorContacts.find(v => v.name === 'NIPSCO').phone}</p>}
              </div>
              <div>
                <p className="text-stone-500 uppercase text-xs">IT Infrastructure</p>
                <p className="text-white font-bold">{escalationContacts.itDirector.name}</p>
                {escalationContacts.itDirector.phone && <p className="text-stone-400 text-xs">{escalationContacts.itDirector.phone}</p>}
              </div>
              <div>
                <p className="text-stone-500 uppercase text-xs">Operations</p>
                <p className="text-white font-bold">Plant Leadership</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Escalation Contacts - kept from state, already editable in Admin */}
      <div className="bg-stone-800 border border-stone-700 rounded-lg p-6">
        <h3 className="text-lg font-black text-amber-500 uppercase tracking-wider mb-4">4. ESCALATION CONTACTS</h3>
        <p className="text-stone-400 text-sm mb-4">When you need to go up the chain. Don't hesitate. Know your chain of command.</p>
        
        {/* IC - Always First */}
        <div className="bg-purple-900/30 border-2 border-purple-500 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-purple-400 uppercase text-sm">Incident Commander (On Duty)</p>
              <p className="text-white text-xl font-bold mt-1">{getCurrentIC()?.name || getCurrentIC()?.person || 'Check SITREP'}</p>
            </div>
            <div className="text-right">
              <span className="bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded">FIRST CALL</span>
            </div>
          </div>
          <p className="text-stone-400 text-sm mt-2">First call for any incident. Owns coordination and communications.</p>
        </div>

        {/* IT and IS Escalation Points */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="bg-red-900/30 border border-red-600 rounded-lg p-4 relative group">
            {currentUser?.role === 'admin' && (
              <button
                onClick={() => { setEditingEscalation('itDirector'); setEscalationForm(escalationContacts.itDirector); setShowEscalationModal(true); }}
                className="absolute top-2 right-2 text-stone-500 hover:text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity"
                title="Edit"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            )}
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-red-700 text-white text-xs font-bold px-2 py-0.5 rounded">IT CHAIN</span>
            </div>
            <p className="font-bold text-red-400 uppercase text-sm">{escalationContacts.itDirector.title}</p>
            <p className="text-white text-lg font-bold mt-1">{escalationContacts.itDirector.name}</p>
            {escalationContacts.itDirector.phone && <p className="text-stone-400 text-sm">{escalationContacts.itDirector.phone}</p>}
            {escalationContacts.itDirector.email && <p className="text-amber-500 text-sm">{escalationContacts.itDirector.email}</p>}
            <p className="text-stone-400 text-sm mt-2">{escalationContacts.itDirector.description}</p>
          </div>
          <div className="bg-blue-900/30 border border-blue-600 rounded-lg p-4 relative group">
            {currentUser?.role === 'admin' && (
              <button
                onClick={() => { setEditingEscalation('isVP'); setEscalationForm(escalationContacts.isVP); setShowEscalationModal(true); }}
                className="absolute top-2 right-2 text-stone-500 hover:text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity"
                title="Edit"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            )}
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-blue-700 text-white text-xs font-bold px-2 py-0.5 rounded">IS CHAIN</span>
            </div>
            <p className="font-bold text-blue-400 uppercase text-sm">{escalationContacts.isVP.title}</p>
            <p className="text-white text-lg font-bold mt-1">{escalationContacts.isVP.name}</p>
            {escalationContacts.isVP.phone && <p className="text-stone-400 text-sm">{escalationContacts.isVP.phone}</p>}
            {escalationContacts.isVP.email && <p className="text-amber-500 text-sm">{escalationContacts.isVP.email}</p>}
            <p className="text-stone-400 text-sm mt-2">{escalationContacts.isVP.description}</p>
          </div>
        </div>

        {/* VP Tech */}
        <div className="bg-gradient-to-r from-red-900/30 via-stone-800 to-blue-900/30 border-2 border-amber-500 rounded-lg p-4 mb-4 relative group">
          {currentUser?.role === 'admin' && (
            <button
              onClick={() => { setEditingEscalation('vpTech'); setEscalationForm(escalationContacts.vpTech); setShowEscalationModal(true); }}
              className="absolute top-2 right-2 text-stone-500 hover:text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity"
              title="Edit"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          )}
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-amber-600 text-black text-xs font-bold px-2 py-0.5 rounded">IT + IS</span>
          </div>
          <p className="font-bold text-amber-400 uppercase text-sm">{escalationContacts.vpTech.title}</p>
          <p className="text-white text-xl font-bold mt-1">{escalationContacts.vpTech.name}</p>
          {escalationContacts.vpTech.phone && <p className="text-stone-400 text-sm">{escalationContacts.vpTech.phone}</p>}
          {escalationContacts.vpTech.email && <p className="text-amber-500 text-sm">{escalationContacts.vpTech.email}</p>}
          <p className="text-stone-400 text-sm mt-2">{escalationContacts.vpTech.description}</p>
        </div>

        {/* CIO */}
        <div className="bg-stone-900 rounded-lg p-4 border-2 border-stone-600 relative group">
          {currentUser?.role === 'admin' && (
            <button
              onClick={() => { setEditingEscalation('cio'); setEscalationForm(escalationContacts.cio); setShowEscalationModal(true); }}
              className="absolute top-2 right-2 text-stone-500 hover:text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity"
              title="Edit"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          )}
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-stone-600 text-white text-xs font-bold px-2 py-0.5 rounded">EXECUTIVE</span>
          </div>
          <p className="text-amber-500 font-bold uppercase tracking-wider text-sm">{escalationContacts.cio.title}</p>
          <p className="text-white text-xl font-bold mt-1">{escalationContacts.cio.name}</p>
          {escalationContacts.cio.phone && <p className="text-stone-400 text-sm">{escalationContacts.cio.phone}</p>}
          {escalationContacts.cio.email && <p className="text-amber-500 text-sm">{escalationContacts.cio.email}</p>}
          <p className="text-stone-400 text-sm mt-2">{escalationContacts.cio.description}</p>
        </div>
      </div>

      {/* On-Call Escalation */}
      <div className="bg-stone-800 border border-stone-700 rounded-lg p-6">
        <h3 className="text-lg font-black text-amber-500 uppercase tracking-wider mb-4 flex items-center">
          5. ON-CALL ESCALATION
          <ProcessEditBtn section="escalationLevels" />
        </h3>
        <p className="text-stone-400 text-sm mb-4">You got paged. Clock is ticking. Here's the path when you're stuck or it's bigger than you.</p>
        
        <div className="space-y-3 mb-6">
          {processConfig.escalationLevels?.map((level, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <div className={`w-12 h-12 bg-${level.color}-600 text-${level.color === 'yellow' ? 'black' : 'white'} font-black rounded-full flex items-center justify-center flex-shrink-0 text-xs`}>{level.level}</div>
              <div className={`flex-1 bg-stone-900 rounded-lg p-4 border${level.level === 'CMD' || level.level === 'EXEC' ? '-2' : ''} border-${level.color}-${level.level === 'CMD' || level.level === 'EXEC' ? '500' : '600'}`}>
                <div className="flex justify-between items-start">
                  <div>
                    <p className={`font-bold text-${level.color}-400`}>{level.name}</p>
                    <p className="text-stone-400 text-sm">{level.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-stone-500 uppercase">Trigger</p>
                    <p className={`text-${level.color}-400 font-bold`}>{level.trigger}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* After Hours Rules */}
        <div className="bg-stone-900 rounded-lg p-4 border border-amber-500">
          <p className="text-amber-500 font-bold uppercase tracking-wider text-sm mb-3 flex items-center">
            AFTER HOURS RULES (6 PM - 6 AM)
            <ProcessEditBtn section="afterHoursRules" />
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <p className="text-white font-bold">When to Wake Someone Up:</p>
              <ul className="text-stone-400 space-y-1">
                {processConfig.afterHoursRules?.wakeUp?.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-red-400">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <p className="text-white font-bold">When It Can Wait Until Morning:</p>
              <ul className="text-stone-400 space-y-1">
                {processConfig.afterHoursRules?.canWait?.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-green-400">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-4 p-3 bg-red-900/30 border border-red-600 rounded-lg">
            <p className="text-red-400 font-bold text-sm">When in doubt, make the call. Own the escalation. The only unforgivable move is silence during a crisis.</p>
          </div>
        </div>
      </div>

      {/* Quick Rules */}
      <div className="bg-stone-900 rounded-lg p-6 border border-amber-500">
        <p className="text-amber-500 font-bold uppercase tracking-wider text-center mb-4 flex items-center justify-center">
          RULES OF ENGAGEMENT
          <ProcessEditBtn section="rulesOfEngagement" />
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          {processConfig.rulesOfEngagement?.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <span className="text-amber-500 font-bold">▸</span>
              <span className="text-stone-300"><strong className="text-white">{item.rule}</strong> {item.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
  // Contacts View - Directory + Chat Spaces
  const ContactsView = () => {
    const allContacts = allStaff.filter(person => 
      contactSearch === '' || 
      person.name.toLowerCase().includes(contactSearch.toLowerCase()) ||
      person.title.toLowerCase().includes(contactSearch.toLowerCase()) ||
      person.team.toLowerCase().includes(contactSearch.toLowerCase())
    );

    return (
      <div className="space-y-6">
        {/* Jocko Quote Banner */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 rounded-lg p-4 border border-stone-700">
          <div className="flex items-start gap-4">
            <img src={JOCKO_IMG} alt="Jocko" className="w-12 h-12 rounded-full border-2 border-amber-500 flex-shrink-0" />
            <div>
              <p className="text-amber-500 font-black text-lg italic">"Relax. Look around. Make a call."</p>
              <p className="text-stone-400 text-sm mt-1">In the fog of an incident, you need to reach the right person fast. No hunting through emails or Slack. The directory is here. The chat spaces are here. Make the call.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Staff Directory */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
              <h2 className="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2 mb-4">
                <Users className="w-6 h-6 text-amber-500" />
                STAFF DIRECTORY
              </h2>
              <input
                type="text"
                placeholder="Search by name, title, or team..."
                value={contactSearch}
                onChange={(e) => setContactSearch(e.target.value)}
                className="w-full bg-stone-700 border border-stone-600 rounded px-4 py-2 text-white placeholder-stone-400"
              />
            </div>

            <div className="bg-stone-800 rounded-lg border border-stone-700 overflow-hidden max-h-96 overflow-y-auto">
              <table className="w-full">
                <thead className="bg-stone-900 sticky top-0">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-bold text-amber-500 uppercase">Name</th>
                    <th className="px-4 py-2 text-left text-xs font-bold text-amber-500 uppercase">Title</th>
                    <th className="px-4 py-2 text-left text-xs font-bold text-amber-500 uppercase">Team</th>
                    <th className="px-4 py-2 text-left text-xs font-bold text-amber-500 uppercase">Contact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-700">
                  {allContacts.map((person, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-stone-800' : 'bg-stone-800/50'}>
                      <td className="px-4 py-2 font-bold text-white">{person.name}</td>
                      <td className="px-4 py-2 text-stone-300 text-sm">{person.title}</td>
                      <td className="px-4 py-2 text-stone-400 text-sm">{person.team}</td>
                      <td className="px-4 py-2">
                        <a href={`mailto:${person.email}`} className="text-amber-500 hover:underline text-sm">
                          {person.email}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* External Contacts */}
            <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-black text-white uppercase tracking-wider">EXTERNAL / VENDOR CONTACTS</h3>
                {currentUser?.role === 'admin' && (
                  <button
                    onClick={() => { setShowVendorModal(true); setEditingVendor(null); setVendorForm({}); }}
                    className="bg-amber-500 text-black px-3 py-1 rounded font-bold text-sm uppercase hover:bg-amber-400"
                  >
                    + Add
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                {vendorContacts.map(vendor => (
                  <div key={vendor.id} className="bg-stone-900 rounded p-3 border border-stone-700 group relative">
                    {currentUser?.role === 'admin' && (
                      <button
                        onClick={() => { setEditingVendor(vendor); setVendorForm(vendor); setShowVendorModal(true); }}
                        className="absolute top-2 right-2 text-stone-500 hover:text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Edit vendor"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    )}
                    <p className="font-bold text-amber-500">{vendor.name}</p>
                    <p className="text-stone-400">{vendor.description}</p>
                    {vendor.phone && <p className="text-white">{vendor.phone}</p>}
                    {vendor.email && <p className="text-amber-500 text-xs">{vendor.email}</p>}
                    {vendor.notes && <p className="text-stone-500 text-xs italic mt-1">{vendor.notes}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Google Chat Spaces */}
          <div className="space-y-4">
            <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
              <h2 className="text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-500" />
                GOOGLE CHAT SPACES
                <ProcessEditBtn section="chatSpaces" />
              </h2>
              <p className="text-stone-400 text-sm mt-1">Know which space for which message</p>
            </div>

            <div className="space-y-2">
              {(processConfig.chatSpaces || []).map((space, idx) => (
                <div key={idx} className="bg-stone-800 rounded-lg p-3 border border-stone-700 hover:border-amber-500 transition-all">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{space.icon}</span>
                    <div className="flex-1">
                      <p className="font-bold text-white text-sm">{space.name}</p>
                      <p className="text-stone-400 text-xs">{space.purpose}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Incidents View - Active Tracker + AAR
  const IncidentsView = () => {
    const [showIncidentModal, setShowIncidentModal] = useState(false);
    const [incidentForm, setIncidentForm] = useState({});
    const [showAARModal, setShowAARModal] = useState(false);
    const [aarForm, setAARForm] = useState({});
    const [selectedIncidentForAAR, setSelectedIncidentForAAR] = useState(null);
    const [viewingAAR, setViewingAAR] = useState(null);
    const [incidentTab, setIncidentTab] = useState('active'); // 'active', 'resolved', 'aars'
    
    // Command Center State - use parent-level state to persist across re-renders
    // commandCenterIncident, setCommandCenterIncident - from parent
    // commandCenterResponders, setCommandCenterResponders - from parent  
    // commandCenterActivityLog, setCommandCenterActivityLog - from parent
    // commandCenterCommLog, setCommandCenterCommLog - from parent
    const responders = commandCenterResponders;
    const setResponders = setCommandCenterResponders;
    const activityLog = commandCenterActivityLog;
    const setActivityLog = setCommandCenterActivityLog;
    const commLog = commandCenterCommLog;
    const setCommLog = setCommandCenterCommLog;
    const newResponder = commandCenterNewResponder;
    const setNewResponder = setCommandCenterNewResponder;
    
    const [newLogEntry, setNewLogEntry] = useState('');
    const [updateTimer, setUpdateTimer] = useState(null);
    const [showTemplateModal, setShowTemplateModal] = useState(false);
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [editableTemplateText, setEditableTemplateText] = useState('');

    // SLA definitions from processConfig
    const slaConfig = processConfig.slaConfig || {
      'SEV-1': { response: 15, update: 30, resolution: 240 },
      'SEV-2': { response: 15, update: 30, resolution: 120 },
      'SEV-3': { response: 240, update: 1440, resolution: 7200 }
    };

    // Update timer countdown
    useEffect(() => {
      if (!commandCenterIncident) return;
      
      const interval = setInterval(() => {
        const sla = slaConfig[commandCenterIncident.severity] || slaConfig['SEV-2'];
        const lastUpdate = commandCenterIncident.lastUpdate || commandCenterIncident.startTime;
        const nextUpdate = new Date(new Date(lastUpdate).getTime() + sla.update * 60 * 1000);
        const now = new Date();
        const diff = nextUpdate - now;
        
        if (diff > 0) {
          const mins = Math.floor(diff / 60000);
          const secs = Math.floor((diff % 60000) / 1000);
          setUpdateTimer({ mins, secs, overdue: false });
        } else {
          const overdueMins = Math.abs(Math.floor(diff / 60000));
          setUpdateTimer({ mins: overdueMins, secs: 0, overdue: true });
        }
      }, 1000);
      
      return () => clearInterval(interval);
    }, [commandCenterIncident]);

    const addIncident = () => {
      const isPlanned = incidentForm.category === 'planned';
      const newIncident = {
        id: Date.now(),
        ...incidentForm,
        status: 'active',
        startTime: new Date().toISOString(),
        lastUpdate: new Date().toISOString(),
        updates: [],
        responders: [],
        activityLog: [{ 
          time: new Date().toISOString(), 
          entry: isPlanned ? 'Planned work logged' : 'Incident declared', 
          author: currentUser?.name || 'System' 
        }],
        commLog: []
      };
      const updated = [...activeIncidents, newIncident];
      setActiveIncidents(updated);
      saveData('itis-incidents', updated);
      setShowIncidentModal(false);
      setIncidentForm({});
    };

    const updateIncidentStatus = (id, status) => {
      const updated = activeIncidents.map(inc => 
        inc.id === id ? { ...inc, status, endTime: status === 'resolved' ? new Date().toISOString() : inc.endTime } : inc
      );
      setActiveIncidents(updated);
      saveData('itis-incidents', updated);
      if (commandCenterIncident?.id === id && status === 'resolved') {
        setCommandCenterIncident(null);
      }
    };

    const deleteIncident = (id) => {
      const updated = activeIncidents.filter(inc => inc.id !== id);
      setActiveIncidents(updated);
      saveData('itis-incidents', updated);
    };

    // Command Center Functions
    const openCommandCenter = (incident) => {
      setCommandCenterIncident(incident);
      setResponders(incident.responders || []);
      setActivityLog(incident.activityLog || [{ time: incident.startTime, entry: 'Incident declared', author: 'System' }]);
      setCommLog(incident.commLog || []);
    };

    const closeCommandCenter = () => {
      // Save state back to incident
      if (commandCenterIncident) {
        const updated = activeIncidents.map(inc => 
          inc.id === commandCenterIncident.id 
            ? { ...inc, responders, activityLog, commLog }
            : inc
        );
        setActiveIncidents(updated);
        saveData('itis-incidents', updated);
      }
      setCommandCenterIncident(null);
      setResponders([]);
      setActivityLog([]);
      setCommLog([]);
      setNewResponder({ name: '', role: '' });
    };

    const addActivityEntry = () => {
      if (!newLogEntry.trim()) return;
      const entry = {
        time: new Date().toISOString(),
        entry: newLogEntry,
        author: currentUser?.name || 'Unknown'
      };
      const newLog = [...activityLog, entry];
      setActivityLog(newLog);
      setNewLogEntry('');
      
      // Update incident
      const updated = activeIncidents.map(inc => 
        inc.id === commandCenterIncident.id 
          ? { ...inc, activityLog: newLog, lastUpdate: new Date().toISOString() }
          : inc
      );
      setActiveIncidents(updated);
      setCommandCenterIncident({ ...commandCenterIncident, activityLog: newLog, lastUpdate: new Date().toISOString() });
      saveData('itis-incidents', updated);
    };

    const addResponder = () => {
      if (!newResponder.name) return;
      const resp = { ...newResponder, id: Date.now(), joinedAt: new Date().toISOString() };
      const newResponders = [...responders, resp];
      setResponders(newResponders);
      setNewResponder({ name: '', role: '' });
      
      // Add to activity log
      const entry = {
        time: new Date().toISOString(),
        entry: `${resp.name} joined as ${resp.role || 'Responder'}`,
        author: 'System'
      };
      const newLog = [...activityLog, entry];
      setActivityLog(newLog);
      
      // Update incident
      const updated = activeIncidents.map(inc => 
        inc.id === commandCenterIncident.id 
          ? { ...inc, responders: newResponders, activityLog: newLog }
          : inc
      );
      setActiveIncidents(updated);
      saveData('itis-incidents', updated);
    };

    const removeResponder = (id) => {
      const resp = responders.find(r => r.id === id);
      const newResponders = responders.filter(r => r.id !== id);
      setResponders(newResponders);
      
      // Add to activity log
      const entry = {
        time: new Date().toISOString(),
        entry: `${resp?.name || 'Unknown'} left the incident`,
        author: 'System'
      };
      const newLog = [...activityLog, entry];
      setActivityLog(newLog);
      
      // Update incident
      const updated = activeIncidents.map(inc => 
        inc.id === commandCenterIncident.id 
          ? { ...inc, responders: newResponders, activityLog: newLog }
          : inc
      );
      setActiveIncidents(updated);
      saveData('itis-incidents', updated);
    };

    const logCommunication = (channel, message) => {
      const comm = {
        id: Date.now(),
        time: new Date().toISOString(),
        channel,
        message,
        sentBy: currentUser?.name || 'Unknown'
      };
      const newCommLog = [...commLog, comm];
      setCommLog(newCommLog);
      
      // Add to activity log
      const entry = {
        time: new Date().toISOString(),
        entry: `Communication sent to ${channel}`,
        author: currentUser?.name || 'Unknown'
      };
      const newLog = [...activityLog, entry];
      setActivityLog(newLog);
      
      // Update incident
      const updated = activeIncidents.map(inc => 
        inc.id === commandCenterIncident.id 
          ? { ...inc, commLog: newCommLog, activityLog: newLog, lastUpdate: new Date().toISOString() }
          : inc
      );
      setActiveIncidents(updated);
      setCommandCenterIncident({ ...commandCenterIncident, commLog: newCommLog, activityLog: newLog, lastUpdate: new Date().toISOString() });
      saveData('itis-incidents', updated);
    };

    const getFilledTemplate = (template) => {
      if (!commandCenterIncident) return template;
      const inc = commandCenterIncident;
      const duration = inc.startTime ? Math.round((new Date() - new Date(inc.startTime)) / 60000) : 0;
      const durationStr = duration >= 60 ? `${Math.floor(duration/60)}h ${duration%60}m` : `${duration}m`;
      
      const currentIC = getCurrentIC();
      const icName = inc.ic || currentIC?.name || currentIC?.person || 'TBD';
      
      // For planned work, show impact level instead of severity
      const severityOrImpact = inc.severity || (inc.impactLevel ? `${inc.impactLevel.toUpperCase()} IMPACT` : 'TBD');
      
      return template
        .replace(/\[SEVERITY\]/g, severityOrImpact)
        .replace(/\[IMPACT\]/g, inc.impactLevel ? `${inc.impactLevel.charAt(0).toUpperCase() + inc.impactLevel.slice(1)} Impact` : 'TBD')
        .replace(/\[SYSTEM\]/g, inc.system || 'TBD')
        .replace(/\[TITLE\]/g, inc.title || 'TBD')
        .replace(/\[DESCRIPTION\]/g, inc.description || 'TBD')
        .replace(/\[IC\]/g, icName)
        .replace(/\[DURATION\]/g, durationStr)
        .replace(/\[START_TIME\]/g, formatDateTime(inc.startTime))
        .replace(/\[STATUS\]/g, inc.eventType === 'maintenance' || inc.eventType === 'upgrade' || inc.eventType === 'migration' ? 'In Progress' : 'Investigating')
        .replace(/\[NEXT_UPDATE\]/g, updateTimer ? `${updateTimer.mins} minutes` : 'TBD');
    };

    // Templates categorized by event type
    const allTemplates = {
      incident: [
        {
          name: 'Initial Announcement',
          channel: 'Google Chat - IT/IS',
          template: `🔴 [SEVERITY] INCIDENT DECLARED

System: [SYSTEM]
Issue: [TITLE]
Description: [DESCRIPTION]

Incident Commander: [IC]
Status: Investigating
Start Time: [START_TIME]

We are actively investigating. Next update in [NEXT_UPDATE].

This is an automated incident notification.`
        },
        {
          name: 'Status Update',
          channel: 'Google Chat - IT/IS',
          template: `🟡 [SEVERITY] INCIDENT UPDATE

System: [SYSTEM]
Issue: [TITLE]
Duration: [DURATION]

Current Status: [STATUS]

Update:
[Add your update here]

Next Steps:
[Add next steps here]

Next update in [NEXT_UPDATE].`
        },
        {
          name: 'Resolution Announcement',
          channel: 'Google Chat - IT/IS',
          template: `🟢 [SEVERITY] INCIDENT RESOLVED

System: [SYSTEM]
Issue: [TITLE]
Total Duration: [DURATION]

Resolution:
[Describe how it was resolved]

Root Cause:
[Brief root cause if known]

AAR will be scheduled within 48 hours.

Thank you to all responders.`
        },
        {
          name: 'Stakeholder Update',
          channel: 'Email / Chat',
          template: `[SEVERITY] System Issue - [SYSTEM]

We are currently experiencing issues with [SYSTEM].

Impact: [DESCRIPTION]
Status: Investigating
Estimated Resolution: TBD

We will provide updates every [NEXT_UPDATE].

For urgent questions, contact the Incident Commander: [IC]

IT/IS Operations`
        },
        {
          name: 'Executive Summary',
          channel: 'Email - Leadership',
          template: `[SEVERITY] Incident Summary - [SYSTEM]

Overview:
[TITLE]

Start Time: [START_TIME]
Duration: [DURATION]
Incident Commander: [IC]

Business Impact:
[Describe business impact]

Current Status:
[STATUS]

Next Update: [NEXT_UPDATE]

For detailed technical updates, refer to Google Chat.`
        }
      ],
      maintenance: [
        {
          name: 'Pre-Maintenance Notice (4 weeks)',
          channel: 'Email - Stakeholders',
          template: `🔧 PLANNED MAINTENANCE NOTICE

System: [SYSTEM]
Type: Scheduled Maintenance
Date: [Add date]
Window: [Add time window]

What's Happening:
[TITLE]

Impact:
[DESCRIPTION]

Action Required:
[Any user actions needed before/during maintenance]

Contact:
Questions? Contact [IC] or reply to this email.

This is a 4-week advance notice per IT/IS Communications SOP.`
        },
        {
          name: 'Maintenance Starting',
          channel: 'Google Chat - IT/IS',
          template: `🔧 MAINTENANCE STARTING

System: [SYSTEM]
Activity: [TITLE]
Lead: [IC]
Start Time: [START_TIME]

[SYSTEM] is now entering maintenance window.

Expected Duration: [Add expected duration]
Impact: [DESCRIPTION]

Updates will be posted here.`
        },
        {
          name: 'Maintenance Complete',
          channel: 'Google Chat - IT/IS',
          template: `✅ MAINTENANCE COMPLETE

System: [SYSTEM]
Activity: [TITLE]
Duration: [DURATION]

Maintenance completed successfully. [SYSTEM] is back online and operational.

Summary:
[Add what was done]

Thank you for your patience.`
        },
        {
          name: 'Stakeholder All-Clear',
          channel: 'Email - Stakeholders',
          template: `✅ MAINTENANCE COMPLETE - [SYSTEM]

The scheduled maintenance for [SYSTEM] has been completed successfully.

Duration: [DURATION]
Status: Systems operational

What Was Done:
[Add summary]

Normal operations have resumed. If you experience any issues, please contact the IT/IS Service Desk.

IT/IS Operations`
        }
      ],
      upgrade: [
        {
          name: 'Upgrade Notice (4 weeks)',
          channel: 'Email - Stakeholders',
          template: `⬆️ SYSTEM UPGRADE NOTICE

System: [SYSTEM]
Type: System Upgrade
Date: [Add date]
Window: [Add time window]

What's Changing:
[TITLE]

New Features/Changes:
[List key changes]

Impact During Upgrade:
[DESCRIPTION]

Action Required:
[Any user actions needed]

Contact:
Questions? Contact [IC]

This is a 4-week advance notice per IT/IS Communications SOP.`
        },
        {
          name: 'Upgrade Starting',
          channel: 'Google Chat - IT/IS',
          template: `⬆️ UPGRADE STARTING

System: [SYSTEM]
Upgrade: [TITLE]
Lead: [IC]
Start Time: [START_TIME]

[SYSTEM] upgrade is now in progress.

Expected Duration: [Add duration]
Impact: [DESCRIPTION]

Updates will be posted here.`
        },
        {
          name: 'Upgrade Complete',
          channel: 'Google Chat - IT/IS',
          template: `✅ UPGRADE COMPLETE

System: [SYSTEM]
Upgrade: [TITLE]
Duration: [DURATION]

Upgrade completed successfully. [SYSTEM] is now running the new version.

Key Changes:
[List key changes]

Please report any issues to the IT/IS Service Desk.`
        },
        {
          name: 'Stakeholder Upgrade Complete',
          channel: 'Email - Stakeholders',
          template: `✅ UPGRADE COMPLETE - [SYSTEM]

The upgrade for [SYSTEM] has been completed successfully.

What Changed:
[TITLE]

New Features:
[List new features]

Known Issues:
[Any known issues or workarounds]

If you experience any issues, please contact the IT/IS Service Desk.

IT/IS Operations`
        }
      ],
      migration: [
        {
          name: 'Migration Notice (4 weeks)',
          channel: 'Email - Stakeholders',
          template: `📦 SYSTEM MIGRATION NOTICE

System: [SYSTEM]
Type: System Migration
Date: [Add date]
Window: [Add time window]

What's Happening:
[TITLE]

Why This Migration:
[Add business justification]

Impact During Migration:
[DESCRIPTION]

What Users Need to Do:
[Detailed user actions]

After Migration:
[What will be different]

Contact:
Questions? Contact [IC]

This is a 4-week advance notice per IT/IS Communications SOP.`
        },
        {
          name: 'Migration Starting',
          channel: 'Google Chat - IT/IS',
          template: `📦 MIGRATION STARTING

System: [SYSTEM]
Migration: [TITLE]
Lead: [IC]
Start Time: [START_TIME]

[SYSTEM] migration is now in progress.

Expected Duration: [Add duration]
Impact: [DESCRIPTION]

This is a complex operation. Updates will be posted at key milestones.`
        },
        {
          name: 'Migration Progress Update',
          channel: 'Google Chat - IT/IS',
          template: `📦 MIGRATION UPDATE

System: [SYSTEM]
Migration: [TITLE]
Duration: [DURATION]

Current Phase: [Add current phase]
Status: On track / Behind / Ahead

Completed:
[List completed steps]

In Progress:
[Current work]

Remaining:
[What's left]

Next update in [NEXT_UPDATE].`
        },
        {
          name: 'Migration Complete',
          channel: 'Google Chat - IT/IS',
          template: `✅ MIGRATION COMPLETE

System: [SYSTEM]
Migration: [TITLE]
Total Duration: [DURATION]

Migration completed successfully.

Summary:
[Add summary]

Verification:
[Confirm systems operational]

Monitoring period: 24 hours
Report any issues immediately.`
        },
        {
          name: 'Stakeholder Migration Complete',
          channel: 'Email - Stakeholders',
          template: `✅ MIGRATION COMPLETE - [SYSTEM]

The migration for [SYSTEM] has been completed successfully.

What Changed:
[TITLE]

New Location/System:
[Where things are now]

What Users Need to Know:
[Key differences, new URLs, logins, etc.]

Support:
For questions or issues, contact the IT/IS Service Desk.

IT/IS Operations`
        }
      ],
      emergency: [
        {
          name: 'Emergency Maintenance Notice',
          channel: 'Google Chat - IT/IS',
          template: `🚨 EMERGENCY MAINTENANCE

System: [SYSTEM]
Issue: [TITLE]
Lead: [IC]
Start Time: [START_TIME]

Emergency maintenance is required to address: [DESCRIPTION]

Impact: System will be unavailable
Expected Duration: [Add estimate]

This is unplanned but necessary to prevent a larger issue.

Updates every 30 minutes.`
        },
        {
          name: 'Emergency Stakeholder Notice',
          channel: 'Email - Stakeholders',
          template: `🚨 EMERGENCY MAINTENANCE - [SYSTEM]

We are performing emergency maintenance on [SYSTEM].

Reason: [TITLE]
Impact: [DESCRIPTION]
Start Time: [START_TIME]
Expected Duration: [Add estimate]

We apologize for the short notice. This maintenance is necessary to prevent a larger issue.

Updates will be provided via [channel].

Contact: [IC]

IT/IS Operations`
        },
        {
          name: 'Emergency Complete',
          channel: 'Google Chat - IT/IS',
          template: `✅ EMERGENCY MAINTENANCE COMPLETE

System: [SYSTEM]
Issue: [TITLE]
Duration: [DURATION]

Emergency maintenance completed. [SYSTEM] is back online.

What Was Done:
[Add summary]

Root Cause:
[Brief explanation]

AAR will be scheduled to review this emergency work.`
        }
      ],
      cloud_outage: [
        {
          name: 'Vendor Outage - Initial Notice',
          channel: 'Google Chat - IT/IS',
          template: `☁️ VENDOR OUTAGE DETECTED

Service: [SYSTEM]
Severity: [SEVERITY]
Issue: [TITLE]

Vendor Status: [Add vendor status page link]

Impact to POLYWOOD:
[DESCRIPTION]

What We're Doing:
- Monitoring vendor status
- Assessing workarounds
- Will update as vendor provides information

Lead: [IC]
Start Time: [START_TIME]

This is an external vendor issue. Resolution depends on vendor.`
        },
        {
          name: 'Vendor Outage - Stakeholder Notice',
          channel: 'Email - Stakeholders',
          template: `☁️ SERVICE DISRUPTION - [SYSTEM]

We are currently experiencing issues with [SYSTEM] due to a vendor outage.

Service: [SYSTEM]
Issue: [TITLE]
Impact: [DESCRIPTION]

This is not a POLYWOOD system issue. The vendor ([SYSTEM]) is experiencing problems that are affecting our access.

Vendor Status Page: [Add link]

What We're Doing:
- Monitoring the situation
- Evaluating workarounds
- Will notify when service is restored

Estimated Resolution: Per vendor updates

For urgent business needs, please contact [IC] to discuss alternatives.

IT/IS Operations`
        },
        {
          name: 'Vendor Outage - Update',
          channel: 'Google Chat - IT/IS',
          template: `☁️ VENDOR OUTAGE UPDATE

Service: [SYSTEM]
Issue: [TITLE]
Duration: [DURATION]

Vendor Update:
[Latest from vendor]

Impact Status:
[Current impact to users]

Workarounds Available:
[List any workarounds]

Next update when vendor provides more information or in 30 minutes.`
        },
        {
          name: 'Vendor Outage - Resolved',
          channel: 'Google Chat - IT/IS',
          template: `✅ VENDOR OUTAGE RESOLVED

Service: [SYSTEM]
Issue: [TITLE]
Total Duration: [DURATION]

[SYSTEM] service has been restored by the vendor.

Vendor Root Cause: [If provided]

Please verify your access and report any lingering issues to IT/IS Service Desk.

No AAR required for external vendor issues unless internal process improvements identified.`
        },
        {
          name: 'Vendor Outage - Stakeholder All-Clear',
          channel: 'Email - Stakeholders',
          template: `✅ SERVICE RESTORED - [SYSTEM]

The [SYSTEM] service has been restored.

Issue: [TITLE]
Duration: [DURATION]

The vendor has resolved the outage. All services should now be functioning normally.

If you continue to experience issues, please contact the IT/IS Service Desk.

IT/IS Operations`
        }
      ],
      power_outage: [
        {
          name: 'Power Outage - Initial Alert',
          channel: 'Google Chat - IT/IS',
          template: `⚡ POWER OUTAGE DETECTED

Severity: [SEVERITY]
Location/Area: [SYSTEM]
Issue: [TITLE]
Start Time: [START_TIME]

Immediate Actions:
- UPS systems engaged (if applicable)
- Generator status: [Check/Starting/Running/N/A]
- Critical systems status: [Checking]

Known Impact:
[DESCRIPTION]

Incident Commander: [IC]

Updates every 15 minutes until resolved.

Facilities and IT/IS are coordinating response.`
        },
        {
          name: 'Power Outage - Stakeholder Alert',
          channel: 'Email - Stakeholders',
          template: `⚡ POWER OUTAGE - [SYSTEM]

We are currently experiencing a power outage affecting [SYSTEM].

Start Time: [START_TIME]
Areas Affected: [DESCRIPTION]

Current Status:
- Generator: [Status]
- Critical Systems: [Status]
- Estimated Restoration: [TBD/Time if known]

What This Means For You:
[List impacted operations - shipping, production lines, etc.]

Contact: [IC]

IT/IS Operations`
        },
        {
          name: 'Power Outage - Status Update',
          channel: 'Google Chat - IT/IS',
          template: `⚡ POWER OUTAGE UPDATE

Location: [SYSTEM]
Duration: [DURATION]

Current Status:
- Utility Status: [In contact with provider / ETA from utility]
- Generator: [Running/Fuel level/N/A]
- Critical Systems: [Online via backup/Offline]

Affected Operations:
[List what's down]

Estimated Restoration: [Time if known]

Next update in 15 minutes or when status changes.`
        },
        {
          name: 'Power Restored - IT/IS',
          channel: 'Google Chat - IT/IS',
          template: `✅ POWER RESTORED

Location: [SYSTEM]
Total Outage Duration: [DURATION]

Power has been restored. Beginning system recovery sequence.

Recovery Checklist:
- [ ] Verify UPS systems recharged
- [ ] Check all servers came back online
- [ ] Verify network connectivity
- [ ] Check production systems
- [ ] Confirm phone systems operational
- [ ] Test critical applications

Report any systems that did not recover properly.

AAR will be scheduled to review response.`
        },
        {
          name: 'Power Restored - Stakeholders',
          channel: 'Email - Stakeholders',
          template: `✅ POWER RESTORED - [SYSTEM]

Power has been restored to all affected areas.

Outage Duration: [DURATION]
Cause: [If known]

System Status:
All systems are being brought back online. Please allow 15-30 minutes for full recovery.

If You Experience Issues:
Contact IT/IS Service Desk if any systems are not functioning properly.

IT/IS Operations`
        }
      ]
    };

    // Get templates for current event type
    const getTemplatesForEventType = () => {
      const eventType = commandCenterIncident?.eventType || 'incident';
      return allTemplates[eventType] || allTemplates.incident;
    };

    // Legacy support - flat list for backward compatibility
    const incidentTemplates = allTemplates.incident;

    const openAARForIncident = (incident) => {
      setSelectedIncidentForAAR(incident);
      setAARForm({
        incidentId: incident.id,
        title: incident.title,
        severity: incident.severity,
        system: incident.system,
        ic: incident.ic,
        startTime: incident.startTime,
        endTime: incident.endTime,
        timeline: incident.activityLog?.map(e => `${formatTime(e.time)} - ${e.entry}`).join('\n') || '',
        whatHappened: '',
        rootCause: '',
        wentWell: '',
        improvements: '',
        actionItems: '',
        completedBy: '',
      });
      setShowAARModal(true);
    };

    const saveAAR = () => {
      const newAAR = {
        id: Date.now(),
        ...aarForm,
        createdAt: new Date().toISOString(),
      };
      const updated = [newAAR, ...aars];
      setAars(updated);
      saveData('itis-aars', updated);
      setShowAARModal(false);
      setAARForm({});
      setSelectedIncidentForAAR(null);
    };

    const deleteAAR = (id) => {
      const updated = aars.filter(a => a.id !== id);
      setAars(updated);
      saveData('itis-aars', updated);
    };

    // ==========================================
    // COMMAND CENTER VIEW (Full Screen)
    // ==========================================
    if (commandCenterIncident) {
      const inc = commandCenterIncident;
      const sla = slaConfig[inc.severity] || slaConfig['SEV-2']; // Default to SEV-2 SLAs for planned work
      
      return (
        <div className="space-y-4">
          {/* Command Center Header */}
          <div className={`rounded-lg p-4 border-2 ${
            // For unplanned events, use severity colors
            inc.severity === 'SEV-1' ? 'bg-red-900/50 border-red-500' :
            inc.severity === 'SEV-2' ? 'bg-orange-900/50 border-orange-500' :
            inc.severity === 'SEV-3' ? 'bg-yellow-900/50 border-yellow-500' :
            // For planned events, use impact level colors
            inc.impactLevel === 'high' ? 'bg-red-900/50 border-red-500' :
            inc.impactLevel === 'medium' ? 'bg-amber-900/50 border-amber-500' :
            inc.impactLevel === 'low' ? 'bg-green-900/50 border-green-500' :
            // Fallback for maintenance/upgrade/migration without impact set
            inc.eventType === 'maintenance' ? 'bg-blue-900/50 border-blue-500' :
            inc.eventType === 'upgrade' ? 'bg-purple-900/50 border-purple-500' :
            inc.eventType === 'migration' ? 'bg-teal-900/50 border-teal-500' :
            'bg-stone-800 border-stone-600'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {/* Severity badge for unplanned, Impact badge for planned */}
                {inc.severity ? (
                  <div className={`px-3 py-2 rounded font-black text-xl ${
                    inc.severity === 'SEV-1' ? 'bg-red-600 text-white animate-pulse' :
                    inc.severity === 'SEV-2' ? 'bg-orange-600 text-white' :
                    'bg-yellow-600 text-black'
                  }`}>
                    {inc.severity}
                  </div>
                ) : inc.impactLevel ? (
                  <div className={`px-3 py-2 rounded font-black text-lg ${
                    inc.impactLevel === 'high' ? 'bg-red-600 text-white' :
                    inc.impactLevel === 'medium' ? 'bg-amber-600 text-black' :
                    'bg-green-600 text-white'
                  }`}>
                    {inc.impactLevel.toUpperCase()} IMPACT
                  </div>
                ) : (
                  <div className={`px-3 py-2 rounded font-black text-lg ${
                    inc.eventType === 'maintenance' ? 'bg-blue-600 text-white' :
                    inc.eventType === 'upgrade' ? 'bg-purple-600 text-white' :
                    inc.eventType === 'migration' ? 'bg-teal-600 text-white' :
                    'bg-stone-600 text-white'
                  }`}>
                    PLANNED
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="text-2xl font-black text-white uppercase">{inc.title}</h1>
                    <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${
                      inc.eventType === 'incident' ? 'bg-red-700 text-white' :
                      inc.eventType === 'power_outage' ? 'bg-yellow-600 text-black' :
                      inc.eventType === 'cloud_outage' ? 'bg-sky-700 text-white' :
                      inc.eventType === 'maintenance' ? 'bg-blue-700 text-white' :
                      inc.eventType === 'upgrade' ? 'bg-purple-700 text-white' :
                      inc.eventType === 'migration' ? 'bg-teal-700 text-white' :
                      inc.eventType === 'emergency' ? 'bg-orange-700 text-white' :
                      'bg-red-700 text-white'
                    }`}>
                      {inc.eventType === 'power_outage' ? '⚡ POWER OUTAGE' :
                       inc.eventType === 'cloud_outage' ? '☁️ VENDOR OUTAGE' :
                       inc.eventType === 'maintenance' ? '🔧 MAINTENANCE' :
                       inc.eventType === 'upgrade' ? '⬆️ UPGRADE' :
                       inc.eventType === 'migration' ? '📦 MIGRATION' :
                       inc.eventType === 'emergency' ? '🚨 EMERGENCY' :
                       '🔴 INCIDENT'}
                    </span>
                  </div>
                  <p className="text-stone-300">{inc.system} • IC: {inc.ic || 'Unassigned'}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {/* Update Timer */}
                <div className={`text-center px-4 py-2 rounded-lg ${
                  updateTimer?.overdue ? 'bg-red-600 animate-pulse' : 'bg-stone-800'
                }`}>
                  <div className="text-xs text-stone-400 uppercase">
                    {updateTimer?.overdue ? 'UPDATE OVERDUE' : 'Next Update In'}
                  </div>
                  <div className={`text-2xl font-mono font-bold ${
                    updateTimer?.overdue ? 'text-white' : 'text-amber-500'
                  }`}>
                    {updateTimer ? `${String(updateTimer.mins).padStart(2, '0')}:${String(updateTimer.secs).padStart(2, '0')}` : '--:--'}
                  </div>
                </div>
                {/* Duration */}
                <div className="text-center px-4 py-2 rounded-lg bg-stone-800">
                  <div className="text-xs text-stone-400 uppercase">Duration</div>
                  <div className="text-2xl font-mono font-bold text-white">
                    {(() => {
                      const mins = Math.round((new Date() - new Date(inc.startTime)) / 60000);
                      return mins >= 60 ? `${Math.floor(mins/60)}h ${mins%60}m` : `${mins}m`;
                    })()}
                  </div>
                </div>
                <button 
                  onClick={closeCommandCenter}
                  className="px-4 py-2 bg-stone-700 text-white rounded font-bold uppercase hover:bg-stone-600"
                >
                  Exit Command Center
                </button>
              </div>
            </div>
            
            {/* SLA Info Bar */}
            <div className="mt-4 pt-4 border-t border-white/20 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <div><span className="text-stone-400">Response SLA:</span> <span className="text-white font-bold">{sla.response} min</span></div>
              <div><span className="text-stone-400">Update SLA:</span> <span className="text-white font-bold">Every {sla.update} min</span></div>
              <div><span className="text-stone-400">Resolution Target:</span> <span className="text-white font-bold">{sla.resolution >= 60 ? `${sla.resolution/60}h` : `${sla.resolution}m`}</span></div>
              <div><span className="text-stone-400">Started:</span> <span className="text-white font-bold">{formatDateTime(inc.startTime)}</span></div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {/* Left Column - Responders */}
            <div className="space-y-4">
              <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
                <h2 className="text-lg font-black text-amber-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5" /> RESPONDER BOARD
                </h2>
                
                {/* Add Responder */}
                <div className="flex gap-2 mb-4">
                  <select 
                    value={newResponder.name}
                    onChange={(e) => setNewResponder({...newResponder, name: e.target.value})}
                    className="flex-1 bg-stone-700 border border-stone-600 rounded px-2 py-1 text-white text-sm"
                  >
                    <option value="">Add responder...</option>
                    {allStaff.map(p => (
                      <option key={p.name} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                  <select 
                    value={newResponder.role}
                    onChange={(e) => setNewResponder({...newResponder, role: e.target.value})}
                    className="bg-stone-700 border border-stone-600 rounded px-2 py-1 text-white text-sm"
                  >
                    <option value="">Role</option>
                    <option value="IC">IC</option>
                    <option value="Tech Lead">Tech Lead</option>
                    <option value="Comms">Comms</option>
                    <option value="SME">SME</option>
                    <option value="Support">Support</option>
                  </select>
                  <button 
                    onClick={addResponder}
                    className="px-3 py-1 bg-amber-500 text-black rounded font-bold text-sm hover:bg-amber-400"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                {/* Responder List */}
                <div className="space-y-2">
                  {responders.length === 0 ? (
                    <p className="text-stone-500 text-sm text-center py-4">No responders assigned</p>
                  ) : (
                    responders.map(r => (
                      <div key={r.id} className="flex items-center justify-between bg-stone-900 rounded p-2">
                        <div>
                          <p className="text-white font-bold text-sm">{r.name}</p>
                          <p className="text-stone-400 text-xs">{r.role || 'Responder'} • {formatTime(r.joinedAt)}</p>
                        </div>
                        <button 
                          onClick={() => removeResponder(r.id)}
                          className="text-stone-500 hover:text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
                <h2 className="text-lg font-black text-amber-500 uppercase tracking-wider mb-4">QUICK ACTIONS</h2>
                <div className="space-y-2">
                  <button 
                    onClick={() => { 
                      const templates = getTemplatesForEventType();
                      const tmpl = templates[0];
                      setShowTemplateModal(true); 
                      setSelectedTemplate(tmpl);
                      setEditableTemplateText(getFilledTemplate(tmpl.template));
                    }}
                    className="w-full px-3 py-2 bg-red-600 text-white rounded font-bold text-sm uppercase hover:bg-red-500 text-left"
                  >
                    📢 Send Initial Notice
                  </button>
                  <button 
                    onClick={() => { 
                      const templates = getTemplatesForEventType();
                      const tmpl = templates[1] || templates[0];
                      setShowTemplateModal(true); 
                      setSelectedTemplate(tmpl);
                      setEditableTemplateText(getFilledTemplate(tmpl.template));
                    }}
                    className="w-full px-3 py-2 bg-amber-600 text-black rounded font-bold text-sm uppercase hover:bg-amber-500 text-left"
                  >
                    📝 Send Update
                  </button>
                  <button 
                    onClick={() => { 
                      const templates = getTemplatesForEventType();
                      // Find stakeholder template or use last one
                      const tmpl = templates.find(t => t.name.toLowerCase().includes('stakeholder')) || templates[templates.length - 1];
                      setShowTemplateModal(true); 
                      setSelectedTemplate(tmpl);
                      setEditableTemplateText(getFilledTemplate(tmpl.template));
                    }}
                    className="w-full px-3 py-2 bg-blue-600 text-white rounded font-bold text-sm uppercase hover:bg-blue-500 text-left"
                  >
                    👔 Stakeholder Notice
                  </button>
                  <button 
                    onClick={() => updateIncidentStatus(inc.id, 'resolved')}
                    className="w-full px-3 py-2 bg-green-600 text-white rounded font-bold text-sm uppercase hover:bg-green-500 text-left"
                  >
                    ✅ Mark Resolved
                  </button>
                </div>
              </div>
            </div>

            {/* Center Column - Activity Timeline */}
            <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
              <h2 className="text-lg font-black text-amber-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5" /> ACTIVITY TIMELINE
              </h2>
              
              {/* Add Entry */}
              <div className="flex gap-2 mb-4">
                <input 
                  type="text"
                  value={newLogEntry}
                  onChange={(e) => setNewLogEntry(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addActivityEntry()}
                  placeholder="Log activity..."
                  className="flex-1 bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white text-sm"
                />
                <button 
                  onClick={addActivityEntry}
                  className="px-4 py-2 bg-amber-500 text-black rounded font-bold text-sm hover:bg-amber-400"
                >
                  LOG
                </button>
              </div>
              
              {/* Timeline */}
              <div className="space-y-2 max-h-[500px] overflow-y-auto">
                {[...activityLog].reverse().map((entry, i) => (
                  <div key={i} className="bg-stone-900 rounded p-3 border-l-2 border-amber-500">
                    <div className="flex justify-between items-start">
                      <p className="text-white text-sm">{entry.entry}</p>
                      <span className="text-xs text-stone-500 whitespace-nowrap ml-2">{formatTime(entry.time)}</span>
                    </div>
                    <p className="text-stone-500 text-xs mt-1">— {entry.author}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Communications Log */}
            <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
              <h2 className="text-lg font-black text-amber-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Mail className="w-5 h-5" /> COMMUNICATIONS LOG
              </h2>
              
              {/* All Templates Button */}
              <button 
                onClick={() => { setShowTemplateModal(true); setSelectedTemplate(null); }}
                className="w-full mb-4 px-4 py-2 bg-stone-700 text-white rounded font-bold text-sm uppercase hover:bg-stone-600 flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4" /> All Communication Templates
              </button>
              
              {/* Comm Log */}
              <div className="space-y-2 max-h-[450px] overflow-y-auto">
                {commLog.length === 0 ? (
                  <p className="text-stone-500 text-sm text-center py-4">No communications logged yet</p>
                ) : (
                  [...commLog].reverse().map(comm => (
                    <div key={comm.id} className="bg-stone-900 rounded p-3 border-l-2 border-blue-500">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded">{comm.channel}</span>
                        <span className="text-xs text-stone-500">{formatTime(comm.time)}</span>
                      </div>
                      <p className="text-white text-sm mt-2 whitespace-pre-wrap line-clamp-3">{comm.message}</p>
                      <p className="text-stone-500 text-xs mt-1">— {comm.sentBy}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Template Modal */}
          {showTemplateModal && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
              <div className="bg-stone-800 rounded-lg border-2 border-amber-500 p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-black text-white uppercase tracking-wider">
                    {selectedTemplate ? selectedTemplate.name : 'Communication Templates'}
                  </h3>
                  <button onClick={() => { setShowTemplateModal(false); setSelectedTemplate(null); setEditableTemplateText(''); }} className="text-stone-400 hover:text-white text-2xl">×</button>
                </div>

                {/* Event Type Badge */}
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-sm text-stone-400">Event Type:</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-bold uppercase ${
                    commandCenterIncident?.eventType === 'incident' ? 'bg-red-600 text-white' :
                    commandCenterIncident?.eventType === 'power_outage' ? 'bg-yellow-600 text-black' :
                    commandCenterIncident?.eventType === 'cloud_outage' ? 'bg-sky-600 text-white' :
                    commandCenterIncident?.eventType === 'maintenance' ? 'bg-blue-600 text-white' :
                    commandCenterIncident?.eventType === 'upgrade' ? 'bg-purple-600 text-white' :
                    commandCenterIncident?.eventType === 'migration' ? 'bg-teal-600 text-white' :
                    commandCenterIncident?.eventType === 'emergency' ? 'bg-orange-600 text-white' :
                    'bg-red-600 text-white'
                  }`}>
                    {commandCenterIncident?.eventType === 'incident' ? '🔴 Incident' :
                     commandCenterIncident?.eventType === 'power_outage' ? '⚡ Power Outage' :
                     commandCenterIncident?.eventType === 'cloud_outage' ? '☁️ Vendor Outage' :
                     commandCenterIncident?.eventType === 'maintenance' ? '🔧 Maintenance' :
                     commandCenterIncident?.eventType === 'upgrade' ? '⬆️ Upgrade' :
                     commandCenterIncident?.eventType === 'migration' ? '📦 Migration' :
                     commandCenterIncident?.eventType === 'emergency' ? '🚨 Emergency' :
                     '🔴 Incident'}
                  </span>
                </div>
                
                {!selectedTemplate ? (
                  // Template List - filtered by event type
                  <div className="grid grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                    {getTemplatesForEventType().map((tmpl, i) => (
                      <button 
                        key={i}
                        onClick={() => {
                          setSelectedTemplate(tmpl);
                          setEditableTemplateText(getFilledTemplate(tmpl.template));
                        }}
                        className="text-left bg-stone-900 rounded-lg p-4 border border-stone-700 hover:border-amber-500 transition-all"
                      >
                        <h4 className="text-white font-bold mb-1">{tmpl.name}</h4>
                        <p className="text-stone-400 text-sm">{tmpl.channel}</p>
                      </button>
                    ))}
                  </div>
                ) : (
                  // Template Detail - EDITABLE
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-stone-400">Channel: {selectedTemplate.channel}</div>
                      <button 
                        onClick={() => setEditableTemplateText(getFilledTemplate(selectedTemplate.template))}
                        className="text-xs text-amber-500 hover:text-amber-400"
                      >
                        ↻ Reset to original
                      </button>
                    </div>
                    <textarea 
                      value={editableTemplateText}
                      onChange={(e) => setEditableTemplateText(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-700 rounded-lg p-4 text-stone-300 text-sm font-mono h-72 resize-none focus:border-amber-500 focus:outline-none"
                      placeholder="Edit your message here..."
                    />
                    <div className="flex gap-3">
                      <button 
                        onClick={() => { setSelectedTemplate(null); setEditableTemplateText(''); }}
                        className="px-4 py-2 bg-stone-700 text-white rounded font-bold uppercase hover:bg-stone-600"
                      >
                        ← Back
                      </button>
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(editableTemplateText);
                        }}
                        className="flex-1 px-4 py-2 bg-stone-700 text-white rounded font-bold uppercase hover:bg-stone-600"
                      >
                        📋 Copy to Clipboard
                      </button>
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(editableTemplateText);
                          logCommunication(selectedTemplate.channel, editableTemplateText);
                          setShowTemplateModal(false);
                          setSelectedTemplate(null);
                          setEditableTemplateText('');
                        }}
                        className="flex-1 px-4 py-2 bg-amber-500 text-black rounded font-bold uppercase hover:bg-amber-400"
                      >
                        ✓ Copy & Log as Sent
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      );
    }

    // ==========================================
    // NORMAL INCIDENTS VIEW
    // ==========================================
    return (
      <div className="space-y-6">
        {/* Jocko Quote Banner */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 rounded-lg p-4 border border-stone-700">
          <div className="flex items-start gap-4">
            <img src={JOCKO_IMG} alt="Jocko" className="w-12 h-12 rounded-full border-2 border-amber-500 flex-shrink-0" />
            <div>
              <p className="text-amber-500 font-black text-lg italic">"Don't let your ego get in the way of learning from your mistakes."</p>
              <p className="text-stone-400 text-sm mt-1">Track incidents in real-time. When it's over, conduct the After Action Review. No blame. Just facts. What happened, why, and how we prevent it next time. That's how teams get better.</p>
            </div>
          </div>
        </div>

        {/* Sub-navigation */}
        <div className="flex gap-2">
          {[
            { id: 'active', label: 'ACTIVE', count: activeIncidents.filter(i => i.status === 'active').length, color: 'red' },
            { id: 'resolved', label: 'RESOLVED', count: activeIncidents.filter(i => i.status === 'resolved').length, color: 'green' },
            { id: 'aars', label: 'AAR LIBRARY', count: aars.length, color: 'amber' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setIncidentTab(tab.id)}
              className={`px-4 py-2 rounded font-bold uppercase tracking-wider text-sm flex items-center gap-2 transition-all ${
                incidentTab === tab.id 
                  ? `bg-${tab.color}-600 text-white` 
                  : 'bg-stone-800 text-stone-400 hover:bg-stone-700'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  incidentTab === tab.id ? 'bg-white/20' : 'bg-stone-700'
                }`}>{tab.count}</span>
              )}
            </button>
          ))}
        </div>

        {/* ACTIVE INCIDENTS TAB */}
        {incidentTab === 'active' && (
          <>
            <div className="bg-stone-800 rounded-lg p-4 border border-stone-700 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6 text-red-500" />
                  ACTIVE INCIDENTS
                </h2>
                <p className="text-stone-400 text-sm">Currently open incidents requiring attention</p>
              </div>
              <button 
                onClick={() => setShowIncidentModal(true)}
                className="bg-red-600 text-white px-4 py-2 rounded font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-red-500 transition-all"
              >
                <Plus className="w-4 h-4" /> LOG INCIDENT
              </button>
            </div>

            {activeIncidents.filter(i => i.status === 'active').length === 0 ? (
              <div className="bg-green-900/30 border border-green-700 rounded-lg p-8 text-center">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                <p className="text-green-400 font-bold uppercase tracking-wider">ALL CLEAR</p>
                <p className="text-stone-400 text-sm">No active incidents. Stay vigilant.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {activeIncidents.filter(i => i.status === 'active').map(incident => (
                  <div key={incident.id} className={`rounded-lg p-4 border-2 ${
                    incident.category === 'planned' ? (
                      incident.impactLevel === 'high' ? 'bg-red-900/30 border-red-500' :
                      incident.impactLevel === 'medium' ? 'bg-amber-900/30 border-amber-500' :
                      'bg-blue-900/30 border-blue-500'
                    ) : (
                      incident.severity === 'SEV-1' ? 'bg-red-900/30 border-red-500' :
                      incident.severity === 'SEV-2' ? 'bg-orange-900/30 border-orange-500' :
                      'bg-yellow-900/30 border-yellow-500'
                    )
                  }`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {/* Severity or Impact badge */}
                          {incident.category === 'planned' ? (
                            <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                              incident.impactLevel === 'high' ? 'bg-red-600 text-white' :
                              incident.impactLevel === 'medium' ? 'bg-amber-600 text-black' :
                              'bg-green-600 text-white'
                            }`}>{incident.impactLevel?.toUpperCase() || 'LOW'} IMPACT</span>
                          ) : (
                            <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                              incident.severity === 'SEV-1' ? 'bg-red-600 text-white' :
                              incident.severity === 'SEV-2' ? 'bg-orange-600 text-white' :
                              'bg-yellow-600 text-black'
                            }`}>{incident.severity}</span>
                          )}
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            incident.eventType === 'power_outage' ? 'bg-yellow-700 text-yellow-100' :
                            incident.eventType === 'cloud_outage' ? 'bg-sky-800 text-sky-200' :
                            incident.eventType === 'maintenance' ? 'bg-blue-800 text-blue-200' :
                            incident.eventType === 'upgrade' ? 'bg-purple-800 text-purple-200' :
                            incident.eventType === 'migration' ? 'bg-teal-800 text-teal-200' :
                            incident.eventType === 'emergency' ? 'bg-orange-800 text-orange-200' :
                            'bg-stone-700 text-stone-300'
                          }`}>
                            {incident.eventType === 'power_outage' ? '⚡' :
                             incident.eventType === 'cloud_outage' ? '☁️' :
                             incident.eventType === 'maintenance' ? '🔧' :
                             incident.eventType === 'upgrade' ? '⬆️' :
                             incident.eventType === 'migration' ? '📦' :
                             incident.eventType === 'emergency' ? '🚨' : '🔴'}
                          </span>
                          <span className="font-black text-white uppercase">{incident.title}</span>
                        </div>
                        <p className="text-stone-300 text-sm mb-2">{incident.description}</p>
                        <div className="flex flex-wrap gap-4 text-xs text-stone-400">
                          <span><strong>System:</strong> {incident.system}</span>
                          <span><strong>{incident.category === 'planned' ? 'Lead' : 'IC'}:</strong> {incident.ic}</span>
                          <span><strong>Started:</strong> {formatDateTime(incident.startTime)}</span>
                          <span><strong>Responders:</strong> {incident.responders?.length || 0}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => openCommandCenter(incident)}
                          className="px-4 py-2 bg-amber-500 text-black rounded font-bold uppercase text-sm hover:bg-amber-400"
                        >
                          🎯 COMMAND
                        </button>
                        <button 
                          onClick={() => updateIncidentStatus(incident.id, 'resolved')}
                          className="px-3 py-1 bg-green-600 text-white rounded text-sm font-bold uppercase hover:bg-green-500"
                        >
                          Resolve
                        </button>
                        <button 
                          onClick={() => deleteIncident(incident.id)}
                          className="p-2 bg-stone-700 text-red-400 rounded hover:bg-stone-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* RESOLVED INCIDENTS TAB */}
        {incidentTab === 'resolved' && (
          <>
            <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
              <h2 className="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-500" />
                RESOLVED INCIDENTS
              </h2>
              <p className="text-stone-400 text-sm">Closed incidents – create AAR to document lessons learned</p>
            </div>

            {activeIncidents.filter(i => i.status === 'resolved').length === 0 ? (
              <div className="bg-stone-800 border border-stone-700 rounded-lg p-8 text-center">
                <p className="text-stone-500">No resolved incidents yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {activeIncidents.filter(i => i.status === 'resolved').map(incident => {
                  const hasAAR = aars.some(a => a.incidentId === incident.id);
                  return (
                    <div key={incident.id} className="bg-stone-800 rounded-lg p-4 border border-stone-700 flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs bg-stone-700 text-stone-300 px-2 py-0.5 rounded">{incident.severity}</span>
                          <span className="font-bold text-white">{incident.title}</span>
                          {hasAAR && <span className="text-xs bg-green-600 text-white px-2 py-0.5 rounded">AAR COMPLETE</span>}
                        </div>
                        <div className="flex flex-wrap gap-4 text-xs text-stone-500">
                          <span>{incident.system}</span>
                          <span>IC: {incident.ic}</span>
                          <span>{new Date(incident.startTime).toLocaleDateString()} – {new Date(incident.endTime).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {!hasAAR ? (
                          <button 
                            onClick={() => openAARForIncident(incident)}
                            className="px-4 py-2 bg-amber-500 text-black rounded font-bold uppercase text-sm hover:bg-amber-400"
                          >
                            CREATE AAR
                          </button>
                        ) : (
                          <button 
                            onClick={() => setViewingAAR(aars.find(a => a.incidentId === incident.id))}
                            className="px-4 py-2 bg-stone-700 text-white rounded font-bold uppercase text-sm hover:bg-stone-600"
                          >
                            VIEW AAR
                          </button>
                        )}
                        <button 
                          onClick={() => deleteIncident(incident.id)}
                          className="p-2 bg-stone-700 text-red-400 rounded hover:bg-stone-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* AAR LIBRARY TAB */}
        {incidentTab === 'aars' && (
          <>
            <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
              <h2 className="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-6 h-6 text-amber-500" />
                AFTER ACTION REVIEW LIBRARY
              </h2>
              <p className="text-stone-400 text-sm">All documented post-incident reviews – learn from the past</p>
            </div>

            {aars.length === 0 ? (
              <div className="bg-stone-800 border border-stone-700 rounded-lg p-8 text-center">
                <FileText className="w-12 h-12 text-stone-600 mx-auto mb-3" />
                <p className="text-stone-500">No AARs yet</p>
                <p className="text-stone-600 text-sm">Resolve an incident and create an AAR to start building your knowledge base</p>
              </div>
            ) : (
              <div className="space-y-3">
                {aars.map(aar => (
                  <div key={aar.id} className="bg-stone-800 rounded-lg p-4 border border-stone-700 hover:border-amber-500 transition-all">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 cursor-pointer" onClick={() => setViewingAAR(aar)}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs bg-stone-700 text-stone-300 px-2 py-0.5 rounded">{aar.severity}</span>
                          <span className="font-bold text-white">{aar.title}</span>
                        </div>
                        <p className="text-stone-400 text-sm line-clamp-2">{aar.whatHappened}</p>
                        <div className="flex flex-wrap gap-4 text-xs text-stone-500 mt-2">
                          <span>{aar.system}</span>
                          <span>IC: {aar.ic}</span>
                          <span>Created: {new Date(aar.createdAt).toLocaleDateString()}</span>
                          <span>By: {aar.completedBy}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setViewingAAR(aar)}
                          className="px-4 py-2 bg-amber-500 text-black rounded font-bold uppercase text-sm hover:bg-amber-400"
                        >
                          VIEW
                        </button>
                        <button 
                          onClick={() => deleteAAR(aar.id)}
                          className="p-2 bg-stone-700 text-red-400 rounded hover:bg-stone-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Incident Modal */}
        {showIncidentModal && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
            <div className={`bg-stone-800 rounded-lg border-2 p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto ${
              incidentForm.category === 'planned' ? 'border-blue-500' : 'border-red-500'
            }`}>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-4">
                {incidentForm.category === 'planned' ? '📋 LOG PLANNED WORK' : '🚨 LOG INCIDENT'}
              </h3>
              <div className="space-y-4">
                
                {/* Step 1: Category Selection */}
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-2">Category *</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setIncidentForm({...incidentForm, category: 'incident', eventType: '', severity: '', impactLevel: ''})}
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        incidentForm.category === 'incident' 
                          ? 'border-red-500 bg-red-900/30' 
                          : 'border-stone-600 bg-stone-700 hover:border-stone-500'
                      }`}
                    >
                      <div className="text-2xl mb-1">🚨</div>
                      <div className="font-bold text-white">INCIDENT</div>
                      <div className="text-xs text-stone-400">Unplanned outage or issue</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIncidentForm({...incidentForm, category: 'planned', eventType: '', severity: '', impactLevel: ''})}
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        incidentForm.category === 'planned' 
                          ? 'border-blue-500 bg-blue-900/30' 
                          : 'border-stone-600 bg-stone-700 hover:border-stone-500'
                      }`}
                    >
                      <div className="text-2xl mb-1">📋</div>
                      <div className="font-bold text-white">PLANNED</div>
                      <div className="text-xs text-stone-400">Scheduled work</div>
                    </button>
                  </div>
                </div>

                {/* Step 2: Event Type based on Category */}
                {incidentForm.category === 'incident' && (
                  <>
                    <div>
                      <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Event Type *</label>
                      <select 
                        value={incidentForm.eventType || ''}
                        onChange={(e) => setIncidentForm({...incidentForm, eventType: e.target.value})}
                        className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                      >
                        <option value="">Select type...</option>
                        <option value="incident">🔴 System Incident</option>
                        <option value="power_outage">⚡ Power Outage</option>
                        <option value="cloud_outage">☁️ Cloud/SaaS Outage (Vendor)</option>
                        <option value="emergency">🚨 Emergency Maintenance</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Severity *</label>
                      <select 
                        value={incidentForm.severity || ''}
                        onChange={(e) => setIncidentForm({...incidentForm, severity: e.target.value})}
                        className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                      >
                        <option value="">Select severity...</option>
                        <option value="SEV-1">SEV-1 - Critical Outage</option>
                        <option value="SEV-2">SEV-2 - Major Degradation</option>
                        <option value="SEV-3">SEV-3 - Minor Issue</option>
                      </select>
                    </div>
                  </>
                )}

                {incidentForm.category === 'planned' && (
                  <>
                    <div>
                      <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Work Type *</label>
                      <select 
                        value={incidentForm.eventType || ''}
                        onChange={(e) => setIncidentForm({...incidentForm, eventType: e.target.value})}
                        className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                      >
                        <option value="">Select type...</option>
                        <option value="maintenance">🔧 Maintenance</option>
                        <option value="upgrade">⬆️ Upgrade</option>
                        <option value="migration">📦 Migration</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Impact Level *</label>
                      <select 
                        value={incidentForm.impactLevel || ''}
                        onChange={(e) => setIncidentForm({...incidentForm, impactLevel: e.target.value})}
                        className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                      >
                        <option value="">Select impact...</option>
                        <option value="high">🔴 High - System Unavailable</option>
                        <option value="medium">🟡 Medium - Degraded Performance</option>
                        <option value="low">🟢 Low - Minimal/No User Impact</option>
                      </select>
                    </div>
                  </>
                )}

                {/* Rest of form - only show after category selected */}
                {incidentForm.category && (
                  <>
                    <div>
                      <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Title *</label>
                      <input 
                        type="text"
                        value={incidentForm.title || ''}
                        onChange={(e) => setIncidentForm({...incidentForm, title: e.target.value})}
                        className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                        placeholder={incidentForm.eventType === 'cloud_outage' ? "e.g., Microsoft 365 Outage" : "Brief title"}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-amber-500 uppercase mb-1">
                        {incidentForm.eventType === 'cloud_outage' ? 'Vendor/Service *' : 'System Affected *'}
                      </label>
                      <input 
                        type="text"
                        value={incidentForm.system || ''}
                        onChange={(e) => setIncidentForm({...incidentForm, system: e.target.value})}
                        className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                        placeholder={incidentForm.eventType === 'cloud_outage' ? "e.g., Microsoft 365, AWS, Salesforce" : "e.g., Saber Tooth, Exchange, Network"}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Description</label>
                      <textarea 
                        value={incidentForm.description || ''}
                        onChange={(e) => setIncidentForm({...incidentForm, description: e.target.value})}
                        className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white h-20"
                        placeholder="What's happening?"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-amber-500 uppercase mb-1">
                        {incidentForm.category === 'planned' ? 'Lead' : 'Incident Commander'}
                      </label>
                      <select 
                        value={incidentForm.ic || ''}
                        onChange={(e) => setIncidentForm({...incidentForm, ic: e.target.value})}
                        className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                      >
                        <option value="">{incidentForm.category === 'planned' ? 'Select Lead...' : 'Select IC...'}</option>
                        {icEligible.map(p => (
                          <option key={p.name} value={p.name}>{p.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex gap-3 pt-4">
                      <button 
                        onClick={() => { setShowIncidentModal(false); setIncidentForm({}); }}
                        className="flex-1 px-4 py-2 bg-stone-700 text-white rounded font-bold uppercase hover:bg-stone-600"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={addIncident}
                        className={`flex-1 px-4 py-2 rounded font-bold uppercase ${
                          incidentForm.category === 'planned' 
                            ? 'bg-blue-600 text-white hover:bg-blue-500' 
                            : 'bg-red-600 text-white hover:bg-red-500'
                        }`}
                      >
                        {incidentForm.category === 'planned' ? 'Log Planned Work' : 'Log Incident'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* AAR Creation Modal */}
        {showAARModal && selectedIncidentForAAR && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-stone-800 rounded-lg border-2 border-amber-500 p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto">
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-2">AFTER ACTION REVIEW</h3>
              <p className="text-stone-400 text-sm mb-4">Incident: {selectedIncidentForAAR.title} ({selectedIncidentForAAR.severity})</p>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 bg-stone-900 rounded p-3 text-sm">
                  <div><span className="text-stone-500">System:</span> <span className="text-white">{aarForm.system}</span></div>
                  <div><span className="text-stone-500">IC:</span> <span className="text-white">{aarForm.ic}</span></div>
                  <div><span className="text-stone-500">Start:</span> <span className="text-white">{formatDateTime(aarForm.startTime)}</span></div>
                  <div><span className="text-stone-500">End:</span> <span className="text-white">{formatDateTime(aarForm.endTime)}</span></div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Timeline of Events</label>
                  <textarea 
                    value={aarForm.timeline || ''}
                    onChange={(e) => setAARForm({...aarForm, timeline: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white h-24 font-mono text-sm"
                    placeholder="9:30 AM - Event&#10;10:15 AM - Event&#10;11:00 AM - Event"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">What Happened</label>
                  <textarea 
                    value={aarForm.whatHappened || ''}
                    onChange={(e) => setAARForm({...aarForm, whatHappened: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white h-24"
                    placeholder="Describe the incident in detail..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Root Cause</label>
                  <textarea 
                    value={aarForm.rootCause || ''}
                    onChange={(e) => setAARForm({...aarForm, rootCause: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white h-20"
                    placeholder="What was the underlying cause?"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-green-500 uppercase mb-1">What Went Well</label>
                    <textarea 
                      value={aarForm.wentWell || ''}
                      onChange={(e) => setAARForm({...aarForm, wentWell: e.target.value})}
                      className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white h-24"
                      placeholder="• Response time&#10;• Communication&#10;• Teamwork"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-red-500 uppercase mb-1">What Could Be Improved</label>
                    <textarea 
                      value={aarForm.improvements || ''}
                      onChange={(e) => setAARForm({...aarForm, improvements: e.target.value})}
                      className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white h-24"
                      placeholder="• Detection&#10;• Documentation&#10;• Process"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Action Items</label>
                  <textarea 
                    value={aarForm.actionItems || ''}
                    onChange={(e) => setAARForm({...aarForm, actionItems: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white h-24"
                    placeholder="[ ] Action - Owner - Due Date&#10;[ ] Action - Owner - Due Date"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Completed By</label>
                  <select 
                    value={aarForm.completedBy || ''}
                    onChange={(e) => setAARForm({...aarForm, completedBy: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                  >
                    <option value="">Select person...</option>
                    {allStaff.map(p => (
                      <option key={p.name} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3 pt-4">
                  <button 
                    onClick={() => { setShowAARModal(false); setAARForm({}); setSelectedIncidentForAAR(null); }}
                    className="flex-1 px-4 py-2 bg-stone-700 text-white rounded font-bold uppercase hover:bg-stone-600"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={saveAAR}
                    className="flex-1 px-4 py-2 bg-amber-500 text-black rounded font-bold uppercase hover:bg-amber-400"
                  >
                    Save AAR
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* View AAR Modal */}
        {viewingAAR && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-stone-800 rounded-lg border-2 border-amber-500 p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-black text-white uppercase tracking-wider">AFTER ACTION REVIEW</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs bg-stone-700 text-stone-300 px-2 py-0.5 rounded">{viewingAAR.severity}</span>
                    <span className="text-amber-500 font-bold">{viewingAAR.title}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setViewingAAR(null)}
                  className="text-stone-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-2 gap-4 bg-stone-900 rounded p-3">
                  <div><span className="text-stone-500">System:</span> <span className="text-white">{viewingAAR.system}</span></div>
                  <div><span className="text-stone-500">IC:</span> <span className="text-white">{viewingAAR.ic}</span></div>
                  <div><span className="text-stone-500">Start:</span> <span className="text-white">{formatDateTime(viewingAAR.startTime)}</span></div>
                  <div><span className="text-stone-500">End:</span> <span className="text-white">{formatDateTime(viewingAAR.endTime)}</span></div>
                </div>

                <div className="bg-stone-900 rounded p-4">
                  <h4 className="text-amber-500 font-bold uppercase text-xs mb-2">Timeline</h4>
                  <pre className="text-stone-300 whitespace-pre-wrap font-mono text-xs">{viewingAAR.timeline || 'No timeline documented'}</pre>
                </div>

                <div className="bg-stone-900 rounded p-4">
                  <h4 className="text-amber-500 font-bold uppercase text-xs mb-2">What Happened</h4>
                  <p className="text-stone-300 whitespace-pre-wrap">{viewingAAR.whatHappened}</p>
                </div>

                <div className="bg-stone-900 rounded p-4">
                  <h4 className="text-amber-500 font-bold uppercase text-xs mb-2">Root Cause</h4>
                  <p className="text-stone-300 whitespace-pre-wrap">{viewingAAR.rootCause}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-900/30 border border-green-700 rounded p-4">
                    <h4 className="text-green-500 font-bold uppercase text-xs mb-2">What Went Well</h4>
                    <p className="text-stone-300 whitespace-pre-wrap">{viewingAAR.wentWell}</p>
                  </div>
                  <div className="bg-red-900/30 border border-red-700 rounded p-4">
                    <h4 className="text-red-500 font-bold uppercase text-xs mb-2">What Could Be Improved</h4>
                    <p className="text-stone-300 whitespace-pre-wrap">{viewingAAR.improvements}</p>
                  </div>
                </div>

                <div className="bg-stone-900 rounded p-4">
                  <h4 className="text-amber-500 font-bold uppercase text-xs mb-2">Action Items</h4>
                  <pre className="text-stone-300 whitespace-pre-wrap font-mono text-xs">{viewingAAR.actionItems || 'No action items'}</pre>
                </div>

                <div className="text-stone-500 text-xs text-right pt-4 border-t border-stone-700">
                  Completed by {viewingAAR.completedBy} on {new Date(viewingAAR.createdAt).toLocaleDateString()}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button 
                  onClick={() => {
                    const text = `AFTER ACTION REVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Incident: ${viewingAAR.title}
Severity: ${viewingAAR.severity}
System: ${viewingAAR.system}
IC: ${viewingAAR.ic}
Duration: ${formatDateTime(viewingAAR.startTime)} - ${formatDateTime(viewingAAR.endTime)}

TIMELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${viewingAAR.timeline}

WHAT HAPPENED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${viewingAAR.whatHappened}

ROOT CAUSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${viewingAAR.rootCause}

WHAT WENT WELL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${viewingAAR.wentWell}

WHAT COULD BE IMPROVED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${viewingAAR.improvements}

ACTION ITEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${viewingAAR.actionItems}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Completed by: ${viewingAAR.completedBy} | Date: ${new Date(viewingAAR.createdAt).toLocaleDateString()}`;
                    navigator.clipboard.writeText(text);
                  }}
                  className="flex-1 px-4 py-2 bg-stone-700 text-white rounded font-bold uppercase hover:bg-stone-600"
                >
                  📋 Copy to Clipboard
                </button>
                <button 
                  onClick={() => setViewingAAR(null)}
                  className="flex-1 px-4 py-2 bg-amber-500 text-black rounded font-bold uppercase hover:bg-amber-400"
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

  // On-Call Schedule View - Military Style
  const OnCallView = () => {
    const weekStart = getWeekStart(currentWeek);
    const weeks = [];
    for (let i = 0; i < 6; i++) {
      const start = new Date(weekStart);
      start.setDate(start.getDate() + (i * 7));
      const end = new Date(start);
      end.setDate(end.getDate() + 6);
      weeks.push({ start, end });
    }

    const formatWeekHeader = (start, end) => {
      const startStr = start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const endStr = end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      return `${startStr} – ${endStr}`;
    };

    const filteredTeams = selectedTeamFilter === 'all' 
      ? (teams.length > 0 ? teams : defaultTeams)
      : (teams.length > 0 ? teams : defaultTeams).filter(t => t.id === parseInt(selectedTeamFilter));

    return (
      <div className="space-y-6">
        {/* Jocko Quote Banner */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 rounded-lg p-4 border border-stone-700">
          <div className="flex items-start gap-4">
            <img src={JOCKO_IMG} alt="Jocko" className="w-12 h-12 rounded-full border-2 border-amber-500 flex-shrink-0" />
            <div>
              <p className="text-amber-500 font-black text-lg italic">"Extreme Ownership. There are no bad teams, only bad leaders."</p>
              <p className="text-stone-400 text-sm mt-1">Every team needs someone on point. The Duty Roster ensures there's always a name attached to responsibility. No gaps. No excuses. Someone always owns it.</p>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2">
                <Shield className="w-6 h-6 text-amber-500" />
                DUTY ROSTER
              </h2>
              <p className="text-stone-400 text-sm">Swarm Contact / Queue Monitor – Weekly rotation (Mon 6 AM → Mon 6 AM)</p>
            </div>
            <button 
              onClick={() => setShowRotationManager(true)}
              className="bg-amber-500 text-black px-4 py-2 rounded font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-amber-400 transition-all"
            >
              <Calendar className="w-4 h-4" /> MANAGE ROTATION
            </button>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-stone-800 border-l-4 border-amber-500 rounded p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div className="text-stone-300 text-sm">
              <strong className="text-amber-500">STANDING ORDERS:</strong> On-Call = Swarm Contact = Queue Monitor. 
              <span className="text-stone-400 ml-1">Day shift: monitor queue, coordinate response. Night watch (6 PM - 6 AM): on-call for incidents.</span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between flex-wrap gap-4 bg-stone-800 rounded-lg p-3 border border-stone-700">
          <div className="flex items-center gap-3">
            <span className="text-stone-400 text-sm font-bold uppercase">Filter:</span>
            <select 
              value={selectedTeamFilter}
              onChange={(e) => setSelectedTeamFilter(e.target.value)}
              className="bg-stone-700 text-white border border-stone-600 rounded px-3 py-2 text-sm font-medium"
            >
              <option value="all">ALL TEAMS</option>
              {(teams.length > 0 ? teams : defaultTeams).map(team => (
                <option key={team.id} value={team.id}>{team.name.toUpperCase()}</option>
              ))}
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => {
                const newDate = new Date(currentWeek);
                newDate.setDate(newDate.getDate() - 42);
                setCurrentWeek(newDate);
              }} 
              className="p-2 bg-stone-700 hover:bg-stone-600 rounded text-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-white font-bold px-4 uppercase tracking-wider">6-Week Rotation</span>
            <button 
              onClick={() => {
                const newDate = new Date(currentWeek);
                newDate.setDate(newDate.getDate() + 42);
                setCurrentWeek(newDate);
              }} 
              className="p-2 bg-stone-700 hover:bg-stone-600 rounded text-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setCurrentWeek(new Date())} 
              className="ml-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded uppercase text-sm"
            >
              TODAY
            </button>
          </div>
        </div>

        {/* Schedule Grid - Modern Military Style */}
        <div className="overflow-x-auto rounded-lg border border-stone-700">
          <table className="w-full">
            <thead>
              <tr className="bg-stone-800">
                <th className="px-4 py-4 text-left font-black text-amber-500 uppercase tracking-wider w-56 border-b border-stone-700">
                  UNIT
                </th>
                {weeks.map((week, i) => {
                  const isCurrentWeek = new Date() >= week.start && new Date() <= new Date(week.start.getTime() + 7*24*60*60*1000);
                  return (
                    <th key={i} className={`px-3 py-4 text-center min-w-40 border-b border-l border-stone-700 ${
                      isCurrentWeek ? 'bg-amber-500/20' : ''
                    }`}>
                      <div className="text-xs uppercase tracking-wider text-stone-500">Week of</div>
                      <div className="font-bold text-white text-sm">{formatWeekHeader(week.start, week.end)}</div>
                      {isCurrentWeek && (
                        <div className="text-xs text-amber-500 font-bold mt-1 flex items-center justify-center gap-1">
                          <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
                          ACTIVE
                        </div>
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {filteredTeams.map((team, teamIdx) => (
                <tr key={team.id} className={teamIdx % 2 === 0 ? 'bg-stone-900' : 'bg-stone-800/50'}>
                  <td className="px-4 py-4 border-b border-stone-700">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: team.color }}></div>
                      <span className="font-bold text-white text-sm uppercase tracking-wide">{team.name}</span>
                    </div>
                  </td>
                  {weeks.map((week, i) => {
                    const schedule = onCallSchedules.find(s => 
                      s.teamId === team.id &&
                      new Date(s.startDate) <= week.start &&
                      new Date(s.endDate) >= week.start
                    );
                    const isCurrentWeek = new Date() >= week.start && new Date() <= new Date(week.start.getTime() + 7*24*60*60*1000);
                    return (
                      <td key={i} className={`px-3 py-3 text-center border-b border-l border-stone-700 ${
                        isCurrentWeek ? 'bg-amber-500/10' : ''
                      }`}>
                        {schedule ? (
                          <div className={`rounded p-2 group relative ${
                            isCurrentWeek 
                              ? 'bg-amber-500 text-black' 
                              : 'bg-stone-700 text-white'
                          }`}>
                            <p className="font-bold text-sm">{schedule.name || schedule.person}</p>
                            <p className={`text-xs ${isCurrentWeek ? 'text-black/70' : 'text-stone-400'}`}>{schedule.phone || ''}</p>
                            <div className="absolute top-1 right-1 hidden group-hover:flex gap-1">
                              <button onClick={() => openAddModal('oncall', schedule)} className="p-1 bg-stone-900 rounded shadow text-white">
                                <Edit2 className="w-3 h-3" />
                              </button>
                              <button onClick={() => handleDelete('oncall', schedule.id)} className="p-1 bg-red-600 rounded shadow text-white">
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button 
                            onClick={() => openAddModal('oncall', { teamId: team.id, startDate: week.start.toISOString().split('T')[0] })}
                            className="w-full py-3 border-2 border-dashed border-stone-600 rounded text-stone-500 hover:border-amber-500 hover:text-amber-500 transition-all"
                          >
                            <Plus className="w-5 h-5 mx-auto" />
                          </button>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
              {/* IC Row */}
              <tr className="bg-red-900/30">
                <td className="px-4 py-4 border-b border-stone-700">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <span className="font-black text-red-500 text-sm uppercase tracking-wide">INCIDENT COMMANDER</span>
                  </div>
                </td>
                {weeks.map((week, i) => {
                  const schedule = icSchedule.find(s => 
                    new Date(s.startDate) <= week.start &&
                    new Date(s.endDate) >= week.start
                  );
                  const isCurrentWeek = new Date() >= week.start && new Date() <= new Date(week.start.getTime() + 7*24*60*60*1000);
                  return (
                    <td key={i} className={`px-3 py-3 text-center border-b border-l border-stone-700 ${
                      isCurrentWeek ? 'bg-red-500/20' : ''
                    }`}>
                      {schedule ? (
                        <div className={`rounded p-2 group relative ${
                          isCurrentWeek 
                            ? 'bg-red-500 text-white' 
                            : 'bg-red-900/50 text-red-300'
                        }`}>
                          <p className="font-bold text-sm">{schedule.name || schedule.person}</p>
                          <p className={`text-xs ${isCurrentWeek ? 'text-white/70' : 'text-red-400'}`}>{schedule.phone || ''}</p>
                          <div className="absolute top-1 right-1 hidden group-hover:flex gap-1">
                            <button onClick={() => openAddModal('ic', schedule)} className="p-1 bg-stone-900 rounded shadow text-white">
                              <Edit2 className="w-3 h-3" />
                            </button>
                            <button onClick={() => handleDelete('ic', schedule.id)} className="p-1 bg-red-600 rounded shadow text-white">
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button 
                          onClick={() => openAddModal('ic', { startDate: week.start.toISOString().split('T')[0] })}
                          className="w-full py-3 border-2 border-dashed border-red-800 rounded text-red-700 hover:border-red-500 hover:text-red-500 transition-all"
                        >
                          <Plus className="w-5 h-5 mx-auto" />
                        </button>
                      )}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Shift Handoff Notes */}
        <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
          <h3 className="text-lg font-black text-white uppercase tracking-wider flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-amber-500" />
            SHIFT HANDOFF NOTES
          </h3>
          <p className="text-stone-400 text-sm mb-4">Leave notes for the incoming shift. What happened, what to watch, what's pending.</p>
          
          <div className="space-y-4">
            {/* Add new note */}
            <div className="bg-stone-900 rounded-lg p-4 border border-stone-700">
              <div className="flex gap-4">
                <div className="flex-1">
                  <textarea 
                    placeholder="What does the next shift need to know? Issues, ongoing work, things to watch..."
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white placeholder-stone-400 h-20"
                    id="handoffNote"
                  />
                </div>
                <button 
                  onClick={() => {
                    const note = document.getElementById('handoffNote').value;
                    if (note.trim()) {
                      const newNote = {
                        id: Date.now(),
                        note,
                        author: currentUser?.name || 'Unknown',
                        timestamp: new Date().toISOString(),
                        team: 'IT/IS'
                      };
                      const updated = [newNote, ...handoffNotes].slice(0, 10); // Keep last 10
                      setHandoffNotes(updated);
                      saveData('itis-handoff', updated);
                      document.getElementById('handoffNote').value = '';
                    }
                  }}
                  className="px-4 py-2 bg-amber-500 text-black rounded font-bold uppercase tracking-wider hover:bg-amber-400 h-fit"
                >
                  Post
                </button>
              </div>
            </div>

            {/* Existing notes */}
            {handoffNotes.length === 0 ? (
              <p className="text-stone-500 text-center py-4 italic">No handoff notes yet. Be the first to leave one.</p>
            ) : (
              <div className="space-y-3">
                {handoffNotes.map(note => (
                  <div key={note.id} className="bg-stone-900 rounded-lg p-4 border border-stone-700">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <p className="text-white">{note.note}</p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-stone-500">
                          <span>- {note.author}</span>
                          <span>{formatDateTime(note.timestamp)}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          const updated = handoffNotes.filter(n => n.id !== note.id);
                          setHandoffNotes(updated);
                          saveData('itis-handoff', updated);
                        }}
                        className="p-1 text-stone-500 hover:text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Planned Work View - Military Style
  const PlannedWorkView = () => (
    <div className="space-y-6">
      {/* Jocko Quote Banner */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 rounded-lg p-4 border border-stone-700">
        <div className="flex items-start gap-4">
          <img src={JOCKO_IMG} alt="Jocko" className="w-12 h-12 rounded-full border-2 border-amber-500 flex-shrink-0" />
          <div>
            <p className="text-amber-500 font-black text-lg italic">"Discipline equals freedom. The more you plan, the more freedom you have to execute."</p>
            <p className="text-stone-400 text-sm mt-1">Planned work means no surprises. 4 weeks notice, stakeholder meetings, communication cadence. This is how professionals operate. Chaos is for amateurs. We plan, we communicate, we execute.</p>
          </div>
        </div>
      </div>

      <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2">
              <Calendar className="w-6 h-6 text-amber-500" />
              OPS CALENDAR
            </h2>
            <p className="text-stone-400 text-sm">All scheduled operations, maintenance, and changes</p>
          </div>
          <button 
            onClick={() => openAddModal('planned')}
            className="bg-amber-500 text-black px-4 py-2 rounded font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-amber-400 transition-all"
          >
            <Plus className="w-4 h-4" /> SCHEDULE OP
          </button>
        </div>
      </div>

      <div className="bg-stone-800 rounded-lg border border-stone-700 overflow-hidden">
        <table className="w-full">
          <thead className="bg-stone-900">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase tracking-wider">Date/Window</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase tracking-wider">Type</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase tracking-wider">Mission</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase tracking-wider">Target</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase tracking-wider">Lead</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase tracking-wider">Comms Status</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-700">
            {plannedWork
              .sort((a, b) => new Date(a.date) - new Date(b.date))
              .map((work, idx) => (
                <React.Fragment key={work.id}>
                  <tr className={idx % 2 === 0 ? 'bg-stone-800' : 'bg-stone-800/50'}>
                    <td className="px-4 py-3">
                      <div className="font-bold text-white">{formatDate(work.date)}</div>
                      <div className="text-sm text-stone-400">{work.window}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                        work.type === 'maintenance' ? 'bg-teal-900 text-teal-300' :
                        work.type === 'migration' ? 'bg-blue-900 text-blue-300' :
                        work.type === 'upgrade' ? 'bg-purple-900 text-purple-300' :
                        work.type === 'change' ? 'bg-amber-900 text-amber-300' :
                        'bg-stone-700 text-stone-300'
                      }`}>
                        {work.type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-bold text-white">{work.title}</div>
                      {work.impact && <div className="text-xs text-stone-400 mt-1">Impact: {work.impact}</div>}
                    </td>
                    <td className="px-4 py-3 text-stone-300">{work.system}</td>
                    <td className="px-4 py-3">
                      <div className="font-bold text-white">{work.ownerName}</div>
                      <div className="text-sm text-stone-400">{work.ownerPhone}</div>
                      <a href={`mailto:${work.ownerEmail}`} className="text-amber-500 text-sm hover:underline">
                        {work.ownerEmail}
                      </a>
                    </td>
                    <td className="px-4 py-3">
                      <div className="space-y-1 text-xs">
                        <label className="flex items-center gap-2 cursor-pointer text-stone-300 hover:text-white">
                          <input 
                            type="checkbox" 
                            checked={work.fourWeekSent || false}
                            onChange={(e) => {
                              const updated = plannedWork.map(w => 
                                w.id === work.id ? { ...w, fourWeekSent: e.target.checked } : w
                              );
                              setPlannedWork(updated);
                              saveData('itis-planned', updated);
                            }}
                            className="rounded bg-stone-700 border-stone-600"
                          />
                          4-Week Notice
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer text-stone-300 hover:text-white">
                          <input 
                            type="checkbox" 
                            checked={work.meetingComplete || false}
                            onChange={(e) => {
                              const updated = plannedWork.map(w => 
                                w.id === work.id ? { ...w, meetingComplete: e.target.checked } : w
                              );
                              setPlannedWork(updated);
                              saveData('itis-planned', updated);
                            }}
                            className="rounded bg-stone-700 border-stone-600"
                          />
                          2-Week Meeting
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer text-stone-300 hover:text-white">
                          <input 
                            type="checkbox" 
                            checked={work.oneWeekSent || false}
                            onChange={(e) => {
                              const updated = plannedWork.map(w => 
                                w.id === work.id ? { ...w, oneWeekSent: e.target.checked } : w
                              );
                              setPlannedWork(updated);
                              saveData('itis-planned', updated);
                            }}
                            className="rounded bg-stone-700 border-stone-600"
                          />
                          1-Week Reminder
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer text-stone-300 hover:text-white">
                          <input 
                            type="checkbox" 
                            checked={work.dayOfSent || false}
                            onChange={(e) => {
                              const updated = plannedWork.map(w => 
                                w.id === work.id ? { ...w, dayOfSent: e.target.checked } : w
                              );
                              setPlannedWork(updated);
                              saveData('itis-planned', updated);
                            }}
                            className="rounded bg-stone-700 border-stone-600"
                          />
                          Day-Of Notice
                        </label>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => openAddModal('planned', work)}
                          className="p-2 bg-stone-700 hover:bg-stone-600 rounded text-white"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete('planned', work.id)}
                          className="p-2 bg-red-900 hover:bg-red-700 rounded text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                  {/* Rollback Plan Row */}
                  {work.rollbackPlan && (
                    <tr className={idx % 2 === 0 ? 'bg-stone-800' : 'bg-stone-800/50'}>
                      <td colSpan={7} className="px-4 pb-3 pt-0">
                        <div className="bg-red-900/20 border border-red-800 rounded-lg p-3">
                          <div className="flex items-start gap-2">
                            <span className="text-red-400 font-bold text-xs uppercase tracking-wider flex-shrink-0">⚠️ Rollback Plan:</span>
                            <p className="text-stone-300 text-sm whitespace-pre-wrap">{work.rollbackPlan}</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            {plannedWork.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-stone-500 uppercase tracking-wide">
                  No operations scheduled
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Rotation Manager - Unified on-call scheduling
  const RotationManager = () => {
    const [activeTab, setActiveTab] = useState('build');
    const [startDate, setStartDate] = useState(() => {
      const d = new Date();
      d.setDate(d.getDate() + (8 - d.getDay()) % 7); // Next Monday
      return d.toISOString().split('T')[0];
    });
    const [weekCount, setWeekCount] = useState(8);
    const [localPatterns, setLocalPatterns] = useState(rotationPatterns);
    const [showImportModal, setShowImportModal] = useState(false);

    const activeTeams = teams.length > 0 ? teams : defaultTeams;

    // Get staff list
    const staffList = allStaff.map(s => s.name);

    // Update rotation order for a team
    const updateTeamRotation = (teamId, people) => {
      setLocalPatterns(prev => ({
        ...prev,
        [teamId]: people
      }));
    };

    // Add person to team rotation
    const addPersonToRotation = (teamId, personName) => {
      if (!personName) return;
      const current = localPatterns[teamId] || [];
      if (current.includes(personName)) return;
      updateTeamRotation(teamId, [...current, personName]);
    };

    // Remove person from team rotation
    const removeFromRotation = (teamId, index) => {
      const current = localPatterns[teamId] || [];
      updateTeamRotation(teamId, current.filter((_, i) => i !== index));
    };

    // Move person up/down in rotation
    const moveInRotation = (teamId, index, direction) => {
      const current = [...(localPatterns[teamId] || [])];
      const newIndex = direction === 'up' ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= current.length) return;
      [current[index], current[newIndex]] = [current[newIndex], current[index]];
      updateTeamRotation(teamId, current);
    };

    // Generate schedule from patterns
    const generateSchedule = () => {
      // Save patterns first
      setRotationPatterns(localPatterns);
      saveData('itis-rotation-patterns', localPatterns);

      const newEntries = [];
      const start = new Date(startDate);
      
      activeTeams.forEach(team => {
        const rotation = localPatterns[team.id] || [];
        if (rotation.length === 0) return;

        for (let week = 0; week < weekCount; week++) {
          const weekStart = new Date(start);
          weekStart.setDate(start.getDate() + (week * 7));
          const weekEnd = new Date(weekStart);
          weekEnd.setDate(weekStart.getDate() + 6);

          const personIndex = week % rotation.length;
          const personName = rotation[personIndex];
          const person = allStaff.find(s => s.name === personName);

          newEntries.push({
            id: Date.now() + Math.random(),
            teamId: team.id,
            name: personName,
            email: person?.email || '',
            phone: person?.phone || '',
            startDate: weekStart.toISOString().split('T')[0],
            endDate: weekEnd.toISOString().split('T')[0]
          });
        }
      });

      if (newEntries.length === 0) {
        alert('No rotation patterns defined. Add people to at least one team rotation.');
        return;
      }

      // Remove existing entries that overlap with new ones
      const existingFiltered = onCallSchedules.filter(existing => {
        return !newEntries.some(newEntry => 
          newEntry.teamId === existing.teamId &&
          newEntry.startDate === existing.startDate
        );
      });

      const merged = [...existingFiltered, ...newEntries];
      setOnCallSchedules(merged);
      saveData('itis-oncall', merged);
      alert(`Generated ${newEntries.length} on-call assignments across ${weekCount} weeks!`);
    };

    // Preview what will be generated
    const getPreview = () => {
      const preview = [];
      const start = new Date(startDate);
      
      for (let week = 0; week < Math.min(weekCount, 4); week++) {
        const weekStart = new Date(start);
        weekStart.setDate(start.getDate() + (week * 7));
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 6);

        const weekData = {
          start: weekStart,
          end: weekEnd,
          assignments: {}
        };

        activeTeams.forEach(team => {
          const rotation = localPatterns[team.id] || [];
          if (rotation.length > 0) {
            weekData.assignments[team.id] = rotation[week % rotation.length];
          }
        });

        preview.push(weekData);
      }
      return preview;
    };

    // Bulk edit functions
    const toggleBulkSelect = (id) => {
      setSelectedForBulkEdit(prev => 
        prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
      );
    };

    const selectAll = () => {
      setSelectedForBulkEdit(onCallSchedules.map(s => s.id));
    };

    const selectNone = () => {
      setSelectedForBulkEdit([]);
    };

    const bulkDelete = () => {
      if (selectedForBulkEdit.length === 0) return;
      if (!confirm(`Delete ${selectedForBulkEdit.length} selected entries?`)) return;
      const updated = onCallSchedules.filter(s => !selectedForBulkEdit.includes(s.id));
      setOnCallSchedules(updated);
      saveData('itis-oncall', updated);
      setSelectedForBulkEdit([]);
    };

    const bulkShiftWeek = (direction) => {
      if (selectedForBulkEdit.length === 0) return;
      const days = direction === 'forward' ? 7 : -7;
      const updated = onCallSchedules.map(s => {
        if (selectedForBulkEdit.includes(s.id)) {
          const newStart = new Date(s.startDate);
          const newEnd = new Date(s.endDate);
          newStart.setDate(newStart.getDate() + days);
          newEnd.setDate(newEnd.getDate() + days);
          return {
            ...s,
            startDate: newStart.toISOString().split('T')[0],
            endDate: newEnd.toISOString().split('T')[0]
          };
        }
        return s;
      });
      setOnCallSchedules(updated);
      saveData('itis-oncall', updated);
    };

    // CSV Import
    const handleCSVImport = (csvText) => {
      try {
        const lines = csvText.trim().split('\n');
        const headers = lines[0].toLowerCase().split(',').map(h => h.trim());
        
        const teamIdx = headers.findIndex(h => h.includes('team'));
        const nameIdx = headers.findIndex(h => h.includes('name') || h.includes('person'));
        const startIdx = headers.findIndex(h => h.includes('start'));
        const endIdx = headers.findIndex(h => h.includes('end'));
        const emailIdx = headers.findIndex(h => h.includes('email'));
        const phoneIdx = headers.findIndex(h => h.includes('phone'));
        
        if (nameIdx === -1 || startIdx === -1) {
          alert('CSV must have at least "Name" and "Start Date" columns');
          return;
        }
        
        const imported = [];
        for (let i = 1; i < lines.length; i++) {
          const values = lines[i].split(',').map(v => v.trim().replace(/^"|"$/g, ''));
          if (values.length < 2) continue;
          
          const teamName = teamIdx >= 0 ? values[teamIdx] : '';
          const team = activeTeams.find(t => t.name.toLowerCase().includes(teamName.toLowerCase()));
          
          imported.push({
            id: Date.now() + i,
            teamId: team?.id || 1,
            name: values[nameIdx] || '',
            email: emailIdx >= 0 ? values[emailIdx] : '',
            phone: phoneIdx >= 0 ? values[phoneIdx] : '',
            startDate: values[startIdx] || '',
            endDate: endIdx >= 0 ? values[endIdx] : values[startIdx]
          });
        }
        
        if (imported.length > 0) {
          const merged = [...onCallSchedules, ...imported];
          setOnCallSchedules(merged);
          saveData('itis-oncall', merged);
          alert(`Imported ${imported.length} on-call entries!`);
          setShowImportModal(false);
        }
      } catch (e) {
        alert('Error parsing CSV: ' + e.message);
      }
    };

    const downloadTemplate = () => {
      const template = `Team,Name,Email,Phone,Start Date,End Date
IT-Infrastructure,Michael Leedy,mleedy@polywood.com,,2025-04-07,2025-04-13
IT-Systems Support,Julia Yoder,jyoder@polywood.com,,2025-04-07,2025-04-13
IS-Development,Adam Campbell,acampbell@polywood.com,,2025-04-07,2025-04-13`;
      const blob = new Blob([template], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'oncall-rotation-template.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    };

    const formatDateShort = (date) => {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    return (
      <div className="fixed inset-0 bg-black/90 flex items-start justify-center z-50 overflow-y-auto py-4">
        <div className="bg-stone-800 rounded-lg border-2 border-amber-500 w-full max-w-5xl mx-4 my-4">
          {/* Header */}
          <div className="p-4 border-b border-stone-700 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-white uppercase tracking-wider">📋 MANAGE ROTATION</h2>
              <p className="text-stone-400 text-sm">Build, edit, and import on-call schedules</p>
            </div>
            <button onClick={() => setShowRotationManager(false)} className="text-stone-400 hover:text-white text-2xl font-bold">×</button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-stone-700 overflow-x-auto">
            {[
              { id: 'build', label: 'Team Rotation', icon: '🔄' },
              { id: 'ic', label: 'IC Schedule', icon: '🎖️' },
              { id: 'current', label: 'Current Schedule', icon: '📅' },
              { id: 'import', label: 'Import CSV', icon: '📤' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-bold uppercase text-sm ${
                  activeTab === tab.id 
                    ? 'bg-stone-700 text-amber-400 border-b-2 border-amber-500' 
                    : 'text-stone-400 hover:text-white hover:bg-stone-700/50'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-4">
            {/* BUILD ROTATION TAB */}
            {activeTab === 'build' && (
              <div className="space-y-6">
                {/* Instructions */}
                <div className="bg-amber-900/20 border border-amber-600 rounded-lg p-4">
                  <h3 className="font-bold text-amber-400 mb-2">How It Works</h3>
                  <ol className="text-stone-300 text-sm space-y-1 list-decimal list-inside">
                    <li>Define the rotation order for each team (who rotates and in what order)</li>
                    <li>Set the start date and number of weeks to generate</li>
                    <li>Click Generate — the system creates all entries, cycling through each rotation</li>
                  </ol>
                </div>

                {/* Settings Row */}
                <div className="bg-stone-900 rounded-lg p-4 flex flex-wrap gap-6 items-end">
                  <div>
                    <label className="block text-xs text-stone-400 uppercase mb-1">Start Date (Monday)</label>
                    <input 
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-stone-400 uppercase mb-1">Generate For</label>
                    <select
                      value={weekCount}
                      onChange={(e) => setWeekCount(parseInt(e.target.value))}
                      className="bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                    >
                      <option value={4}>4 Weeks</option>
                      <option value={8}>8 Weeks</option>
                      <option value={12}>12 Weeks</option>
                      <option value={16}>16 Weeks</option>
                      <option value={26}>26 Weeks (6 months)</option>
                      <option value={52}>52 Weeks (1 year)</option>
                    </select>
                  </div>
                  <button
                    onClick={generateSchedule}
                    className="bg-green-600 text-white px-6 py-2 rounded font-bold uppercase hover:bg-green-500"
                  >
                    ✓ Generate {weekCount} Weeks
                  </button>
                </div>

                {/* Team Rotation Patterns */}
                <div>
                  <h3 className="text-lg font-bold text-white uppercase mb-3">Define Rotation Order Per Team</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeTeams.map(team => {
                      const rotation = localPatterns[team.id] || [];
                      return (
                        <div key={team.id} className="bg-stone-900 rounded-lg p-4 border border-stone-700">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-4 h-4 rounded" style={{ backgroundColor: team.color }}></div>
                            <span className="font-bold text-white">{team.name}</span>
                            <span className="text-stone-500 text-sm">({rotation.length} in rotation)</span>
                          </div>
                          
                          {/* Current rotation order */}
                          <div className="space-y-1 mb-3 min-h-[40px]">
                            {rotation.length === 0 ? (
                              <p className="text-stone-500 text-sm italic">No rotation defined</p>
                            ) : (
                              rotation.map((person, idx) => (
                                <div key={idx} className="flex items-center gap-2 bg-stone-800 rounded px-2 py-1">
                                  <span className="text-amber-500 font-bold w-5">{idx + 1}.</span>
                                  <span className="text-white flex-1 text-sm">{person}</span>
                                  <button 
                                    onClick={() => moveInRotation(team.id, idx, 'up')}
                                    className="text-stone-400 hover:text-white text-xs px-1"
                                    disabled={idx === 0}
                                  >↑</button>
                                  <button 
                                    onClick={() => moveInRotation(team.id, idx, 'down')}
                                    className="text-stone-400 hover:text-white text-xs px-1"
                                    disabled={idx === rotation.length - 1}
                                  >↓</button>
                                  <button 
                                    onClick={() => removeFromRotation(team.id, idx)}
                                    className="text-red-400 hover:text-red-300 text-xs px-1"
                                  >×</button>
                                </div>
                              ))
                            )}
                          </div>

                          {/* Add person dropdown */}
                          <select
                            onChange={(e) => {
                              addPersonToRotation(team.id, e.target.value);
                              e.target.value = '';
                            }}
                            className="w-full bg-stone-700 border border-stone-600 rounded px-2 py-1 text-sm text-white"
                          >
                            <option value="">+ Add person to rotation...</option>
                            {staffList.filter(name => !rotation.includes(name)).map(name => (
                              <option key={name} value={name}>{name}</option>
                            ))}
                          </select>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Preview */}
                {Object.keys(localPatterns).some(k => (localPatterns[k] || []).length > 0) && (
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase mb-3">Preview (First 4 Weeks)</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-stone-900">
                            <th className="px-3 py-2 text-left text-amber-500">Team</th>
                            {getPreview().map((week, idx) => (
                              <th key={idx} className="px-3 py-2 text-center text-stone-300 min-w-[100px]">
                                {formatDateShort(week.start)} - {formatDateShort(week.end)}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {activeTeams.filter(t => (localPatterns[t.id] || []).length > 0).map(team => (
                            <tr key={team.id} className="border-t border-stone-700">
                              <td className="px-3 py-2">
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 rounded" style={{ backgroundColor: team.color }}></div>
                                  <span className="text-white">{team.name}</span>
                                </div>
                              </td>
                              {getPreview().map((week, idx) => (
                                <td key={idx} className="px-3 py-2 text-center text-stone-300">
                                  {week.assignments[team.id] || '-'}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {weekCount > 4 && (
                      <p className="text-stone-500 text-sm mt-2 text-center">
                        ... and {weekCount - 4} more weeks (pattern repeats)
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* IC SCHEDULE TAB */}
            {activeTab === 'ic' && (
              <div className="space-y-6">
                {/* Instructions */}
                <div className="bg-red-900/20 border border-red-600 rounded-lg p-4">
                  <h3 className="font-bold text-red-400 mb-2">🎖️ Incident Commander (IC) Schedule</h3>
                  <p className="text-stone-300 text-sm">
                    The IC is the decision-maker during incidents. Assign one person per week. 
                    They're responsible for declaring incidents, coordinating response, and making calls.
                  </p>
                </div>

                {/* IC Rotation Pattern */}
                <div className="bg-stone-900 rounded-lg p-4 border border-stone-700">
                  <h4 className="font-bold text-white uppercase mb-3">IC Rotation Order</h4>
                  <div className="space-y-2 mb-4">
                    {(localPatterns['ic'] || []).length === 0 ? (
                      <p className="text-stone-500 italic">No IC rotation defined. Add people below.</p>
                    ) : (
                      (localPatterns['ic'] || []).map((person, idx) => (
                        <div key={idx} className="flex items-center gap-2 bg-stone-800 rounded px-3 py-2">
                          <span className="text-red-400 font-bold w-6">{idx + 1}.</span>
                          <span className="text-white flex-1">{person}</span>
                          <button onClick={() => moveInRotation('ic', idx, 'up')} disabled={idx === 0} className="text-stone-400 hover:text-white px-1">↑</button>
                          <button onClick={() => moveInRotation('ic', idx, 'down')} disabled={idx === (localPatterns['ic'] || []).length - 1} className="text-stone-400 hover:text-white px-1">↓</button>
                          <button onClick={() => removeFromRotation('ic', idx)} className="text-red-400 hover:text-red-300 px-1">×</button>
                        </div>
                      ))
                    )}
                  </div>
                  <select
                    onChange={(e) => {
                      if (e.target.value) {
                        addPersonToRotation('ic', e.target.value);
                        e.target.value = '';
                      }
                    }}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                  >
                    <option value="">+ Add person to IC rotation...</option>
                    {staffList.filter(name => !(localPatterns['ic'] || []).includes(name)).map(name => (
                      <option key={name} value={name}>{name}</option>
                    ))}
                  </select>
                </div>

                {/* Generate IC Schedule */}
                <div className="bg-stone-900 rounded-lg p-4 border border-stone-700">
                  <h4 className="font-bold text-white uppercase mb-3">Generate IC Schedule</h4>
                  <div className="flex flex-wrap gap-4 items-end">
                    <div>
                      <label className="block text-xs text-stone-400 uppercase mb-1">Start Date (Monday)</label>
                      <input 
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-stone-400 uppercase mb-1">Weeks</label>
                      <select
                        value={weekCount}
                        onChange={(e) => setWeekCount(parseInt(e.target.value))}
                        className="bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                      >
                        <option value={4}>4 Weeks</option>
                        <option value={8}>8 Weeks</option>
                        <option value={12}>12 Weeks</option>
                        <option value={26}>26 Weeks</option>
                        <option value={52}>52 Weeks</option>
                      </select>
                    </div>
                    <button
                      onClick={() => {
                        const rotation = localPatterns['ic'] || [];
                        if (rotation.length === 0) {
                          alert('Add people to IC rotation first.');
                          return;
                        }
                        
                        // Save patterns
                        setRotationPatterns(localPatterns);
                        saveData('itis-rotation-patterns', localPatterns);
                        
                        const newEntries = [];
                        const start = new Date(startDate);
                        
                        for (let week = 0; week < weekCount; week++) {
                          const weekStart = new Date(start);
                          weekStart.setDate(start.getDate() + (week * 7));
                          const weekEnd = new Date(weekStart);
                          weekEnd.setDate(weekStart.getDate() + 6);
                          
                          const personIndex = week % rotation.length;
                          const personName = rotation[personIndex];
                          const person = allStaff.find(s => s.name === personName);
                          
                          newEntries.push({
                            id: Date.now() + Math.random(),
                            name: personName,
                            person: personName,
                            email: person?.email || '',
                            phone: person?.phone || '',
                            startDate: weekStart.toISOString().split('T')[0],
                            endDate: weekEnd.toISOString().split('T')[0]
                          });
                        }
                        
                        // Remove overlapping entries
                        const existingFiltered = icSchedule.filter(existing => {
                          return !newEntries.some(newEntry => newEntry.startDate === existing.startDate);
                        });
                        
                        const merged = [...existingFiltered, ...newEntries];
                        setIcSchedule(merged);
                        saveData('itis-ic', merged);
                        alert(`Generated ${newEntries.length} IC assignments!`);
                      }}
                      className="bg-red-600 text-white px-6 py-2 rounded font-bold uppercase hover:bg-red-500"
                    >
                      Generate IC Schedule
                    </button>
                  </div>
                </div>

                {/* Current IC Assignments */}
                <div className="bg-stone-900 rounded-lg p-4 border border-stone-700">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-white uppercase">Current IC Assignments</h4>
                    {icSchedule.length > 0 && (
                      <button 
                        onClick={() => {
                          if (confirm('Delete all IC assignments?')) {
                            setIcSchedule([]);
                            saveData('itis-ic', []);
                          }
                        }}
                        className="px-3 py-1 bg-red-600 text-white rounded text-sm font-bold"
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {icSchedule.length === 0 ? (
                      <p className="text-stone-500 text-center py-4 italic">No IC assignments yet.</p>
                    ) : (
                      <div className="space-y-2">
                        {icSchedule
                          .slice()
                          .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
                          .map(entry => {
                            const isCurrentIC = new Date(entry.startDate) <= new Date() && new Date(entry.endDate) >= new Date();
                            return (
                              <div key={entry.id} className={`flex items-center justify-between p-3 rounded ${isCurrentIC ? 'bg-red-900/30 border border-red-500' : 'bg-stone-800'}`}>
                                <div className="flex items-center gap-3">
                                  {isCurrentIC && <span className="text-red-400 font-bold">🎖️ ACTIVE</span>}
                                  <span className="text-white font-bold">{entry.name || entry.person}</span>
                                  <span className="text-stone-400 text-sm">{entry.email}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                  <span className="text-stone-300 text-sm">
                                    {new Date(entry.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(entry.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                  </span>
                                  <button 
                                    onClick={() => {
                                      const updated = icSchedule.filter(s => s.id !== entry.id);
                                      setIcSchedule(updated);
                                      saveData('itis-ic', updated);
                                    }}
                                    className="text-red-400 hover:text-red-300"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* CURRENT SCHEDULE TAB */}
            {activeTab === 'current' && (
              <div className="space-y-4">
                {/* Bulk Edit Controls */}
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setBulkEditMode(!bulkEditMode)}
                      className={`px-3 py-1 rounded text-sm font-bold uppercase ${bulkEditMode ? 'bg-amber-500 text-black' : 'bg-stone-700 text-white'}`}
                    >
                      {bulkEditMode ? '✓ Editing' : 'Bulk Edit'}
                    </button>
                    {bulkEditMode && (
                      <>
                        <button onClick={selectAll} className="px-2 py-1 bg-stone-700 text-white rounded text-xs">Select All</button>
                        <button onClick={selectNone} className="px-2 py-1 bg-stone-700 text-white rounded text-xs">Select None</button>
                      </>
                    )}
                  </div>
                  {bulkEditMode && selectedForBulkEdit.length > 0 && (
                    <div className="flex items-center gap-2">
                      <span className="text-amber-400 text-sm font-bold">{selectedForBulkEdit.length} selected</span>
                      <button onClick={() => bulkShiftWeek('back')} className="px-3 py-1 bg-blue-600 text-white rounded text-sm font-bold">← Week</button>
                      <button onClick={() => bulkShiftWeek('forward')} className="px-3 py-1 bg-blue-600 text-white rounded text-sm font-bold">Week →</button>
                      <button onClick={bulkDelete} className="px-3 py-1 bg-red-600 text-white rounded text-sm font-bold">Delete</button>
                    </div>
                  )}
                </div>

                {/* Schedule Table */}
                <div className="max-h-96 overflow-y-auto bg-stone-900 rounded border border-stone-700">
                  <table className="w-full text-sm">
                    <thead className="sticky top-0 bg-stone-900">
                      <tr>
                        {bulkEditMode && <th className="px-2 py-2 w-8"></th>}
                        <th className="px-3 py-2 text-left text-amber-500 uppercase">Team</th>
                        <th className="px-3 py-2 text-left text-amber-500 uppercase">Person</th>
                        <th className="px-3 py-2 text-left text-amber-500 uppercase">Email</th>
                        <th className="px-3 py-2 text-left text-amber-500 uppercase">Week</th>
                      </tr>
                    </thead>
                    <tbody>
                      {onCallSchedules
                        .slice()
                        .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
                        .map(entry => {
                          const team = activeTeams.find(t => t.id === entry.teamId);
                          const isSelected = selectedForBulkEdit.includes(entry.id);
                          return (
                            <tr 
                              key={entry.id} 
                              className={`border-t border-stone-800 ${isSelected ? 'bg-amber-900/30' : 'hover:bg-stone-800'}`}
                            >
                              {bulkEditMode && (
                                <td className="px-2 py-2">
                                  <input 
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={() => toggleBulkSelect(entry.id)}
                                    className="rounded"
                                  />
                                </td>
                              )}
                              <td className="px-3 py-2">
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 rounded" style={{ backgroundColor: team?.color || '#666' }}></div>
                                  <span className="text-white">{team?.name || 'Unknown'}</span>
                                </div>
                              </td>
                              <td className="px-3 py-2 text-white font-medium">{entry.name}</td>
                              <td className="px-3 py-2 text-stone-400">{entry.email}</td>
                              <td className="px-3 py-2 text-stone-300">
                                {new Date(entry.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(entry.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                              </td>
                            </tr>
                          );
                        })}
                      {onCallSchedules.length === 0 && (
                        <tr>
                          <td colSpan={bulkEditMode ? 5 : 4} className="px-3 py-8 text-center text-stone-500">
                            No on-call entries. Use "Build Rotation" to create a schedule.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <p className="text-stone-500 text-sm">
                  Total: {onCallSchedules.length} entries
                </p>
              </div>
            )}

            {/* IMPORT CSV TAB */}
            {activeTab === 'import' && (
              <div className="space-y-6">
                <div className="bg-stone-900 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Import from CSV</h3>
                  <p className="text-stone-400 mb-4">
                    Upload a CSV file with columns: <span className="text-amber-400">Team, Name, Email, Phone, Start Date, End Date</span><br/>
                    Dates should be in YYYY-MM-DD format (e.g., 2025-04-07)
                  </p>
                  
                  <div className="flex gap-4 mb-6">
                    <button 
                      onClick={downloadTemplate}
                      className="bg-stone-700 text-white px-4 py-2 rounded font-bold hover:bg-stone-600"
                    >
                      📥 Download Template
                    </button>
                  </div>

                  <div className="border-2 border-dashed border-stone-600 rounded-lg p-6">
                    <textarea
                      id="csvImportText"
                      placeholder="Paste CSV content here..."
                      className="w-full h-48 bg-stone-800 border border-stone-700 rounded p-3 text-white text-sm font-mono mb-4"
                    />
                    <div className="flex gap-3">
                      <label className="bg-blue-600 text-white px-4 py-2 rounded font-bold cursor-pointer hover:bg-blue-500">
                        📁 Upload File
                        <input
                          type="file"
                          accept=".csv"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              file.text().then(text => {
                                document.getElementById('csvImportText').value = text;
                              });
                            }
                          }}
                        />
                      </label>
                      <button
                        onClick={() => handleCSVImport(document.getElementById('csvImportText').value)}
                        className="bg-green-600 text-white px-4 py-2 rounded font-bold hover:bg-green-500"
                      >
                        ✓ Import
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-stone-700 flex justify-end">
            <button 
              onClick={() => setShowRotationManager(false)}
              className="px-6 py-2 bg-stone-700 text-white rounded font-bold uppercase hover:bg-stone-600"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Templates View with actual templates
  const TemplatesView = () => {
    const [activeTemplate, setActiveTemplate] = useState(null);
    
    const templates = {
      'sev1': {
        name: 'SEV-1 Outage',
        icon: '🔴',
        color: '#e74c3c',
        items: [
          { title: 'Initial Notification', status: 'red', postTo: '⭐ Enterprise Operations & Systems Command, ⭐ IT Systems Status & Outage Updates, IT-IS-Alerts', template: `🔴 OUTAGE
━━━━━━━━━━━━━━━━━━━━
📛 [SYSTEM NAME]

[Description of what is down and business impact]

⏰ Time: [TIME]
📍 Status: Investigating – IC is coordinating response
👥 Teams: [Teams involved]
━━━━━━━━━━━━━━━━━━━━
⏭️ Next update in 15 minutes.` },
          { title: 'Update', status: 'red', postTo: '⭐ Enterprise Operations & Systems Command, ⭐ IT Systems Status & Outage Updates', template: `🔴 OUTAGE UPDATE
━━━━━━━━━━━━━━━━━━━━
📛 [SYSTEM NAME]

[What we know and what we are doing]

⏰ Time: [TIME]
📍 Status: [Status update]
👥 Teams: [Teams involved]
⏱️ ETA: [Estimate or 'Unknown']
━━━━━━━━━━━━━━━━━━━━
⏭️ Next update in 15 minutes.` },
          { title: 'Resolved', status: 'green', postTo: '⭐ Enterprise Operations & Systems Command, ⭐ IT Systems Status & Outage Updates, IT-IS-Alerts', template: `🟢 RESOLVED
━━━━━━━━━━━━━━━━━━━━
✅ [SYSTEM NAME]

[System] is back online and fully operational.

⏰ Time: [TIME]
📍 Status: Resolved
⏱️ Duration: [Total downtime]
📝 Root cause: [Brief description or 'Under review']
━━━━━━━━━━━━━━━━━━━━
📋 Follow-up summary within 24-48 hours.` },
        ]
      },
      'sev2': {
        name: 'SEV-2 Degraded',
        icon: '🟡',
        color: '#f39c12',
        items: [
          { title: 'Initial Notification', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Alerts', template: `🟡 DEGRADED
━━━━━━━━━━━━━━━━━━━━
⚠️ [SYSTEM NAME]

[Description of degradation and user impact]

⏰ Time: [TIME]
📍 Status: Investigating
👥 Teams: [Teams involved]
🔄 Workaround: [If available]
━━━━━━━━━━━━━━━━━━━━
⏭️ Next update in 30 minutes.` },
          { title: 'Update', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates', template: `🟡 UPDATE – [SYSTEM NAME]
━━━━━━━━━━━━━━━━━━━━
[What we know and what we are doing]

⏰ Time: [TIME]
📍 Status: [Status update]
👥 Teams: [Teams involved]
🔄 Workaround: [If available]
⏱️ ETA: [Estimate or 'Unknown']
━━━━━━━━━━━━━━━━━━━━
⏭️ Next update in 30 minutes.` },
          { title: 'Resolved', status: 'green', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Alerts', template: `🟢 RESOLVED
━━━━━━━━━━━━━━━━━━━━
✅ [SYSTEM NAME]

[System] is now operating normally.

⏰ Time: [TIME]
📍 Status: Resolved
📝 Root cause: [Brief description or 'Under review']
━━━━━━━━━━━━━━━━━━━━` },
        ]
      },
      'planned': {
        name: 'Planned Changes',
        icon: '📅',
        color: '#3498db',
        items: [
          { title: '4-Week Notice', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟡 SCHEDULED CHANGE
━━━━━━━━━━━━━━━━━━━━
📋 [CHANGE NAME]

[Description of change and why]

📅 Date: [DATE]
⏰ Window: [START] – [END]
📍 Impact: [What users will experience]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
📆 Stakeholder meeting: [DATE - 2 weeks out]
📧 Calendar invite to follow.
❓ Questions? Contact [Name].` },
          { title: '2-Week Meeting', status: 'yellow', postTo: 'Calendar invite to stakeholders + IT-IS-Changes', template: `🟡 STAKEHOLDER MEETING – [CHANGE NAME]
━━━━━━━━━━━━━━━━━━━━
📋 [CHANGE NAME]

Meeting to review change plan and address any concerns.

📅 Meeting: [DATE] at [TIME] (15-30 min)
📍 Location: [Teams link / Room]
━━━━━━━━━━━━━━━━━━━━
📋 Agenda:
• Review change plan
• Discuss potential risks
• Address stakeholder concerns
• Confirm go/no-go
━━━━━━━━━━━━━━━━━━━━
📅 Change scheduled: [DATE]
👥 Owner: [Name]` },
          { title: '1-Week Reminder', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟡 REMINDER – [CHANGE NAME]
━━━━━━━━━━━━━━━━━━━━
📋 [CHANGE NAME]

This is a reminder that [CHANGE] is scheduled for [DATE].

📅 Date: [DATE]
⏰ Window: [START] – [END]
📍 Impact: [What users will experience]
👥 Owner: [Name]
✅ Stakeholder meeting: Complete
✅ Rollback plan: Ready
━━━━━━━━━━━━━━━━━━━━
❓ Questions? Contact [Name].` },
          { title: 'Day-Of (by 9:30am)', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟡 TODAY – [CHANGE NAME]
━━━━━━━━━━━━━━━━━━━━
📋 [CHANGE NAME]

[CHANGE] begins today at [TIME].

⏰ Window: [START] – [END]
📍 Impact: [What users will experience]
👥 Owner: [Name]
✅ Stakeholder meeting: Complete
✅ Rollback plan: Ready
━━━━━━━━━━━━━━━━━━━━
⏭️ Updates every 30 minutes once started.` },
          { title: 'Started', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates', template: `🟡 STARTED – [CHANGE NAME]
━━━━━━━━━━━━━━━━━━━━
[CHANGE] is now in progress.

⏰ Time: [TIME]
📍 Status: Work is actively underway
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
⏭️ Next update in 30 minutes.` },
          { title: 'Update', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates', template: `🟡 UPDATE – [CHANGE NAME]
━━━━━━━━━━━━━━━━━━━━
[Progress – what is done, what is next]

⏰ Time: [TIME]
📍 Status: [On track / Minor delay / Issue]
⏱️ ETA: [Expected completion]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
⏭️ Next update in 30 minutes.` },
          { title: 'Complete', status: 'green', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟢 COMPLETE
━━━━━━━━━━━━━━━━━━━━
✅ [CHANGE NAME]

[CHANGE] has been completed successfully.

⏰ Time: [TIME]
📍 Status: Complete
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
🛠️ Report any issues to [Contact].` },
          { title: 'Rolled Back', status: 'red', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🔴 ROLLED BACK
━━━━━━━━━━━━━━━━━━━━
⚠️ [CHANGE NAME]

[CHANGE] has been rolled back due to [REASON].

⏰ Time: [TIME]
📍 Status: Rolled back – systems restored
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
📅 Will reschedule. Details to follow.` },
        ]
      },
      'maintenance': {
        name: 'Maintenance',
        icon: '🔧',
        color: '#1abc9c',
        items: [
          { title: '4-Week Notice', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟡 SCHEDULED MAINTENANCE
━━━━━━━━━━━━━━━━━━━━
🔧 [SYSTEM NAME]

Scheduled maintenance for [SYSTEM].

📅 Date: [DATE]
⏰ Window: [START] – [END]
📍 Impact: [System unavailable / Brief interruptions]
🔧 Work: [Patching / Updates / Optimization]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
📆 Stakeholder meeting: [DATE - 2 weeks out]
📧 Calendar invite to follow.` },
          { title: '2-Week Meeting', status: 'yellow', postTo: 'Calendar invite to stakeholders + IT-IS-Changes', template: `🟡 STAKEHOLDER MEETING – [SYSTEM] MAINTENANCE
━━━━━━━━━━━━━━━━━━━━
🔧 [SYSTEM NAME]

Meeting to review maintenance plan and address any concerns.

📅 Meeting: [DATE] at [TIME] (15-30 min)
📍 Location: [Teams link / Room]
━━━━━━━━━━━━━━━━━━━━
📋 Agenda:
• Review maintenance plan
• Discuss potential risks
• Address stakeholder concerns
• Confirm go/no-go
━━━━━━━━━━━━━━━━━━━━
📅 Maintenance scheduled: [DATE]
👥 Owner: [Name]` },
          { title: '1-Week Reminder', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟡 REMINDER – [SYSTEM] MAINTENANCE
━━━━━━━━━━━━━━━━━━━━
🔧 [SYSTEM NAME]

This is a reminder that maintenance is scheduled for [DATE].

📅 Date: [DATE]
⏰ Window: [START] – [END]
📍 Impact: [System unavailable / Brief interruptions]
🔧 Work: [Patching / Updates / Optimization]
👥 Owner: [Name]
✅ Stakeholder meeting: Complete
✅ Rollback plan: Ready
━━━━━━━━━━━━━━━━━━━━
❓ Questions? Contact [Name].` },
          { title: 'Day-Of (by 9:30am)', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟡 TODAY – [SYSTEM] MAINTENANCE
━━━━━━━━━━━━━━━━━━━━
🔧 [SYSTEM NAME]

Scheduled maintenance begins today at [TIME].

⏰ Window: [START] – [END]
📍 Impact: [System unavailable / Brief interruptions]
👥 Owner: [Name]
✅ Stakeholder meeting: Complete
✅ Rollback plan: Ready
━━━━━━━━━━━━━━━━━━━━
⏭️ Updates every 30 minutes once started.` },
          { title: 'Started', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates', template: `🟡 MAINTENANCE STARTED – [SYSTEM NAME]
━━━━━━━━━━━━━━━━━━━━
Scheduled maintenance is now in progress.

⏰ Time: [TIME]
📍 Status: Work is actively underway
🔧 Work: [What is being done]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
⏭️ Next update in 30 minutes.` },
          { title: 'Update', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates', template: `🟡 MAINTENANCE UPDATE – [SYSTEM NAME]
━━━━━━━━━━━━━━━━━━━━
[Progress – what is done, what is next]

⏰ Time: [TIME]
📍 Status: [On track / Minor delay / Issue]
⏱️ ETA: [Expected completion]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
⏭️ Next update in 30 minutes.` },
          { title: 'Complete', status: 'green', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟢 MAINTENANCE COMPLETE – [SYSTEM NAME]
━━━━━━━━━━━━━━━━━━━━
✅ Scheduled maintenance completed successfully.

⏰ Time: [TIME]
📍 Status: Complete – system operational
⏱️ Duration: [DURATION]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
🛠️ Report any issues to [Contact].` },
          { title: 'Unplanned', status: 'red', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Alerts', template: `🔴 UNPLANNED MAINTENANCE – [SYSTEM NAME]
━━━━━━━━━━━━━━━━━━━━
Unplanned maintenance is required for [SYSTEM].

⏰ Starting: [TIME]
⏱️ Expected duration: [DURATION]
📍 Impact: [System unavailable / Brief interruptions]
⚠️ Reason: [Issue requiring immediate attention]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
⏭️ Updates every 15 minutes.` },
        ]
      },
      'migration': {
        name: 'Migrations',
        icon: '🔄',
        color: '#34495e',
        items: [
          { title: '4-Week Notice', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟡 SCHEDULED MIGRATION
━━━━━━━━━━━━━━━━━━━━
🔄 [SYSTEM NAME]

[SYSTEM] will be migrated to [NEW PLATFORM/ENVIRONMENT].

📅 Date: [DATE]
⏰ Window: [START] – [END]
📍 Impact: [System unavailable during migration]
🔄 Moving to: [New platform/environment]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
📆 Stakeholder meeting: [DATE - 2 weeks out]
📧 Calendar invite to follow.` },
          { title: '2-Week Meeting', status: 'yellow', postTo: 'Calendar invite to stakeholders + IT-IS-Changes', template: `🟡 STAKEHOLDER MEETING – [SYSTEM] MIGRATION
━━━━━━━━━━━━━━━━━━━━
🔄 [SYSTEM NAME]

Meeting to review migration plan and address any concerns.

📅 Meeting: [DATE] at [TIME] (15-30 min)
📍 Location: [Teams link / Room]
━━━━━━━━━━━━━━━━━━━━
📋 Agenda:
• Review migration plan
• Discuss potential risks
• Address stakeholder concerns
• Confirm go/no-go
━━━━━━━━━━━━━━━━━━━━
📅 Migration scheduled: [DATE]
👥 Owner: [Name]` },
          { title: '1-Week Reminder', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟡 REMINDER – [SYSTEM] MIGRATION
━━━━━━━━━━━━━━━━━━━━
🔄 [SYSTEM NAME]

This is a reminder that migration is scheduled for [DATE].

📅 Date: [DATE]
⏰ Window: [START] – [END]
📍 Impact: [System unavailable during migration]
🔄 Moving to: [New platform/environment]
👥 Owner: [Name]
✅ Stakeholder meeting: Complete
✅ Rollback plan: Ready
━━━━━━━━━━━━━━━━━━━━
❓ Questions? Contact [Name].` },
          { title: 'Day-Of (by 9:30am)', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟡 TODAY – [SYSTEM] MIGRATION
━━━━━━━━━━━━━━━━━━━━
🔄 [SYSTEM NAME]

Migration begins today at [TIME].

⏰ Window: [START] – [END]
📍 Impact: [System unavailable during migration]
👥 Owner: [Name]
✅ Stakeholder meeting: Complete
✅ Rollback plan: Ready
━━━━━━━━━━━━━━━━━━━━
⏭️ Updates every 30 minutes once started.` },
          { title: 'Started', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates', template: `🟡 MIGRATION STARTED – [SYSTEM NAME]
━━━━━━━━━━━━━━━━━━━━
System migration is now in progress.

⏰ Time: [TIME]
📍 Status: Work is actively underway
🔄 Phase: [Current phase]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
⏭️ Next update in 30 minutes.` },
          { title: 'Update', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates', template: `🟡 MIGRATION UPDATE – [SYSTEM NAME]
━━━━━━━━━━━━━━━━━━━━
[Progress – what is done, what is next]

⏰ Time: [TIME]
📍 Status: [On track / Minor delay / Issue]
🔄 Phase: [Current phase]
⏱️ ETA: [Expected completion]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
⏭️ Next update in 30 minutes.` },
          { title: 'Complete', status: 'green', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟢 MIGRATION COMPLETE – [SYSTEM NAME]
━━━━━━━━━━━━━━━━━━━━
✅ System migration completed successfully.

⏰ Time: [TIME]
📍 Status: Complete – now running on [NEW PLATFORM]
⏱️ Duration: [DURATION]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
🛠️ Report any issues to [Contact].` },
          { title: 'Database Migration', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟡 SCHEDULED DATABASE MIGRATION
━━━━━━━━━━━━━━━━━━━━
🗄️ [DATABASE/SYSTEM NAME]

Database migration for [DATABASE/SYSTEM].

📅 Date: [DATE]
⏰ Window: [START] – [END]
📍 Impact: [Applications affected / System in maintenance mode]
🔄 Moving to: [New database server/platform]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
📆 Stakeholder meeting: [DATE - 2 weeks out]` },
        ]
      },
      'upgrade': {
        name: 'Upgrades',
        icon: '⬆️',
        color: '#9b59b6',
        items: [
          { title: '4-Week Notice', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟡 SCHEDULED UPGRADE
━━━━━━━━━━━━━━━━━━━━
⬆️ [SYSTEM NAME]

[SYSTEM] will be upgraded to [VERSION/RELEASE].

📅 Date: [DATE]
⏰ Window: [START] – [END]
📍 Impact: [System unavailable during upgrade]
⬆️ Version: [Current] → [New]
🆕 What's new: [Key changes/features]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
📆 Stakeholder meeting: [DATE - 2 weeks out]
📧 Calendar invite to follow.` },
          { title: '2-Week Meeting', status: 'yellow', postTo: 'Calendar invite to stakeholders + IT-IS-Changes', template: `🟡 STAKEHOLDER MEETING – [SYSTEM] UPGRADE
━━━━━━━━━━━━━━━━━━━━
⬆️ [SYSTEM NAME]

Meeting to review upgrade plan and address any concerns.

📅 Meeting: [DATE] at [TIME] (15-30 min)
📍 Location: [Teams link / Room]
━━━━━━━━━━━━━━━━━━━━
📋 Agenda:
• Review upgrade plan
• Discuss potential risks
• Review new features/changes
• Address stakeholder concerns
• Confirm go/no-go
━━━━━━━━━━━━━━━━━━━━
📅 Upgrade scheduled: [DATE]
👥 Owner: [Name]` },
          { title: '1-Week Reminder', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟡 REMINDER – [SYSTEM] UPGRADE
━━━━━━━━━━━━━━━━━━━━
⬆️ [SYSTEM NAME]

This is a reminder that upgrade is scheduled for [DATE].

📅 Date: [DATE]
⏰ Window: [START] – [END]
📍 Impact: [System unavailable during upgrade]
⬆️ Version: [Current] → [New]
👥 Owner: [Name]
✅ Stakeholder meeting: Complete
✅ Rollback plan: Ready
━━━━━━━━━━━━━━━━━━━━
❓ Questions? Contact [Name].` },
          { title: 'Day-Of (by 9:30am)', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟡 TODAY – [SYSTEM] UPGRADE
━━━━━━━━━━━━━━━━━━━━
⬆️ [SYSTEM NAME]

Upgrade begins today at [TIME].

⏰ Window: [START] – [END]
📍 Impact: [System unavailable during upgrade]
⬆️ Version: [Current] → [New]
👥 Owner: [Name]
✅ Stakeholder meeting: Complete
✅ Rollback plan: Ready
━━━━━━━━━━━━━━━━━━━━
⏭️ Updates every 30 minutes once started.` },
          { title: 'Started', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates', template: `🟡 UPGRADE STARTED – [SYSTEM NAME]
━━━━━━━━━━━━━━━━━━━━
System upgrade is now in progress.

⏰ Time: [TIME]
📍 Status: Work is actively underway
⬆️ Upgrading to: [VERSION]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
⏭️ Next update in 30 minutes.` },
          { title: 'Update', status: 'yellow', postTo: '⭐ IT Systems Status & Outage Updates', template: `🟡 UPGRADE UPDATE – [SYSTEM NAME]
━━━━━━━━━━━━━━━━━━━━
[Progress – what is done, what is next]

⏰ Time: [TIME]
📍 Status: [On track / Minor delay / Issue]
⬆️ Phase: [Installing / Configuring / Testing]
⏱️ ETA: [Expected completion]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
⏭️ Next update in 30 minutes.` },
          { title: 'Complete', status: 'green', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🟢 UPGRADE COMPLETE – [SYSTEM NAME]
━━━━━━━━━━━━━━━━━━━━
✅ System upgrade completed successfully.

⏰ Time: [TIME]
📍 Status: Complete – now running [VERSION]
⏱️ Duration: [DURATION]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
🆕 What's new: [Key changes users will notice]
🛠️ Report any issues to [Contact].` },
          { title: 'Rolled Back', status: 'red', postTo: '⭐ IT Systems Status & Outage Updates, IT-IS-Changes', template: `🔴 UPGRADE ROLLED BACK – [SYSTEM NAME]
━━━━━━━━━━━━━━━━━━━━
⚠️ System upgrade has been rolled back due to [REASON].

⏰ Time: [TIME]
📍 Status: Rolled back – running previous version
⬆️ Version: Restored to [PREVIOUS VERSION]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
📅 Upgrade will be rescheduled. Details to follow.` },
        ]
      },
      'emergency': {
        name: 'Emergency',
        icon: '🚨',
        color: '#c0392b',
        items: [
          { title: 'Security Patch', status: 'red', template: `🔴 EMERGENCY MAINTENANCE
━━━━━━━━━━━━━━━━━━━━
🔒 SECURITY PATCH

A critical security patch is being applied to [SYSTEM].

⏰ Starting: [TIME]
⏱️ Expected duration: [DURATION]
📍 Impact: [System unavailable / Brief interruption]
🔒 Reason: Critical security vulnerability
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
⚠️ This cannot wait. Updates every 15 minutes.` },
          { title: 'Critical Patch', status: 'red', template: `🔴 EMERGENCY MAINTENANCE
━━━━━━━━━━━━━━━━━━━━
⚠️ CRITICAL PATCH

A critical patch is being applied to [SYSTEM] to address [ISSUE].

⏰ Starting: [TIME]
⏱️ Expected duration: [DURATION]
📍 Impact: [System unavailable / Brief interruption]
⚠️ Reason: [Bug / Performance / Stability]
👥 Owner: [Name]
━━━━━━━━━━━━━━━━━━━━
⚠️ This cannot wait. Updates every 15 minutes.` },
          { title: 'Complete', status: 'green', template: `🟢 EMERGENCY MAINTENANCE COMPLETE
━━━━━━━━━━━━━━━━━━━━
✅ [SYSTEM]

Emergency maintenance completed. System is operational.

⏰ Time: [TIME]
📍 Status: Complete – systems secured
⏱️ Duration: [DURATION]
━━━━━━━━━━━━━━━━━━━━
🛠️ Report any issues to [Contact].` },
        ]
      },
      'power': {
        name: 'Power Outage',
        icon: '⚡',
        color: '#d4ac0d',
        items: [
          { title: 'Unplanned Outage', status: 'red', template: `🔴 POWER OUTAGE
━━━━━━━━━━━━━━━━━━━━
⚡ [LOCATION]

[Location] is experiencing an unplanned power outage.

⏰ Time: [TIME]
📍 Status: Investigating cause
📍 Impact: [Systems affected]
⚡ NIPSCO ETA: [Checking / TIME if known]
👥 Teams: Facilities / Infrastructure
━━━━━━━━━━━━━━━━━━━━
⏭️ Updates as information becomes available.` },
          { title: 'NIPSCO Update', status: 'yellow', template: `🟡 UPDATE – POWER OUTAGE
━━━━━━━━━━━━━━━━━━━━
⚡ [Location]

NIPSCO has provided an update on the power outage.

⏰ Time: [TIME]
📍 Status: [NIPSCO status]
⚡ NIPSCO ETA: [Confirmed restoration time]
📍 Impact: [Current impact]
━━━━━━━━━━━━━━━━━━━━
🔍 IT RRT will begin building sweep once power is restored.` },
          { title: 'Power Restored', status: 'green', template: `🟢 POWER RESTORED
━━━━━━━━━━━━━━━━━━━━
⚡ [LOCATION]

Power has been restored to [Location].

⏰ Time: [TIME]
⚡ Confirmed by: NIPSCO
⏱️ Duration: [DURATION]
━━━━━━━━━━━━━━━━━━━━
🔍 IT RRT is beginning building sweep to verify systems.` },
        ]
      },
      'rrt': {
        name: 'RRT Sweep',
        icon: '🔍',
        color: '#27ae60',
        items: [
          { title: 'Sweep Started', status: 'yellow', template: `🟡 RRT – BUILDING SWEEP INITIATED
━━━━━━━━━━━━━━━━━━━━
🔍 [Location]

IT RRT is sweeping [Location] to verify all systems are operational.

⏰ Time: [TIME]
📍 Status: Sweep in progress
🔍 Checking: Network / Servers / Workstations / Phones / Printers
👥 RRT Lead: [Name]
━━━━━━━━━━━━━━━━━━━━
📋 Will report status upon completion.` },
          { title: 'All Clear', status: 'green', template: `🟢 RRT – ALL CLEAR
━━━━━━━━━━━━━━━━━━━━
✅ [Location]

Building sweep complete. All systems are operational.

⏰ Time: [TIME]
📍 Status: All clear

✅ Network: Up
✅ Servers: Up
✅ Workstations: Up
✅ Phones: Up
✅ Printers: Up

👥 RRT Lead: [Name]
━━━━━━━━━━━━━━━━━━━━
▶️ Normal operations may resume. Report any issues to IT.` },
          { title: 'All Clear (Exceptions)', status: 'green', template: `🟢 RRT – ALL CLEAR (WITH EXCEPTIONS)
━━━━━━━━━━━━━━━━━━━━
✅ [Location]

Building sweep complete. Operational with noted exceptions.

⏰ Time: [TIME]
📍 Status: Operational with exceptions

✅ Network: Up
✅ Servers: Up
✅ Workstations: Up
⚠️ Exception: [Issue still being worked]

👥 RRT Lead: [Name]
━━━━━━━━━━━━━━━━━━━━
▶️ Normal operations may resume. Exception being addressed separately.` },
        ]
      },
    };

    const [copiedIndex, setCopiedIndex] = useState(null);

    const copyToClipboard = (text, index) => {
      navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    };

    return (
      <div className="space-y-6">
        {/* Jocko Quote Banner */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 rounded-lg p-4 border border-stone-700">
          <div className="flex items-start gap-4">
            <img src={JOCKO_IMG} alt="Jocko" className="w-12 h-12 rounded-full border-2 border-amber-500 flex-shrink-0" />
            <div>
              <p className="text-amber-500 font-black text-lg italic">"Clear, concise communication. Say what you mean. Mean what you say."</p>
              <p className="text-stone-400 text-sm mt-1">When systems go down, words matter. No rambling. No confusion. These templates keep everyone aligned. Same format, same expectations. Copy. Paste. Send. Get back to fixing.</p>
            </div>
          </div>
        </div>

        <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
          <h2 className="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2">
            <FileText className="w-6 h-6 text-amber-500" />
            COMMS TEMPLATES
          </h2>
          <p className="text-stone-400 text-sm">Copy-paste templates for all incident and change communications</p>
        </div>
        
        {!activeTemplate ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(templates).map(([key, category]) => (
              <div 
                key={key}
                onClick={() => setActiveTemplate(key)}
                className="bg-stone-800 rounded-lg p-4 border border-stone-700 hover:border-amber-500 cursor-pointer transition-all hover:-translate-y-1 group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{category.icon}</span>
                  <div>
                    <span className="font-bold text-white uppercase tracking-wide group-hover:text-amber-500 transition-colors">{category.name}</span>
                    <p className="text-sm text-stone-500">{category.items.length} templates</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <button 
              onClick={() => setActiveTemplate(null)}
              className="mb-4 text-amber-500 hover:text-amber-400 flex items-center gap-1 font-bold uppercase tracking-wide"
            >
              <ChevronLeft className="w-4 h-4" /> Back to categories
            </button>
            
            <div className="bg-stone-800 rounded-lg border border-stone-700 overflow-hidden">
              <div 
                className="p-4 flex items-center gap-3 border-b border-stone-700"
                style={{ backgroundColor: `${templates[activeTemplate].color}20` }}
              >
                <span className="text-3xl">{templates[activeTemplate].icon}</span>
                <h3 className="text-xl font-black text-white uppercase tracking-wider">{templates[activeTemplate].name}</h3>
              </div>
              
              <div className="divide-y divide-stone-700">
                {templates[activeTemplate].items.map((item, idx) => (
                  <div key={idx} className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full ${
                          item.status === 'red' ? 'bg-red-500' : 
                          item.status === 'yellow' ? 'bg-amber-500' : 
                          'bg-green-500'
                        }`}></span>
                        <h4 className="font-bold text-white uppercase tracking-wide">{item.title}</h4>
                      </div>
                      <button
                        onClick={() => copyToClipboard(item.template, `${activeTemplate}-${idx}`)}
                        className={`px-4 py-2 rounded font-bold uppercase text-sm transition-all ${
                          copiedIndex === `${activeTemplate}-${idx}`
                            ? 'bg-green-500 text-white'
                            : 'bg-amber-500 text-black hover:bg-amber-400'
                        }`}
                      >
                        {copiedIndex === `${activeTemplate}-${idx}` ? '✓ COPIED' : '📋 COPY'}
                      </button>
                    </div>
                    {item.postTo && (
                      <div className="mb-3 p-2 bg-blue-900/30 border border-blue-700 rounded text-sm">
                        <span className="text-blue-400 font-bold uppercase text-xs">📢 Post to: </span>
                        <span className="text-blue-200">{item.postTo}</span>
                      </div>
                    )}
                    <pre 
                      className="bg-stone-900 p-4 rounded text-sm whitespace-pre-wrap font-mono text-stone-300 cursor-pointer hover:bg-stone-700 border border-stone-700 transition-all"
                      onClick={() => copyToClipboard(item.template, `${activeTemplate}-${idx}`)}
                    >
                      {item.template}
                    </pre>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Add/Edit Modal
  const AddModal = () => {
    // Normalize editingItem to handle both old 'person' and new 'name' field formats
    const normalizedEditingItem = editingItem ? {
      ...editingItem,
      name: editingItem.name || editingItem.person || ''
    } : null;
    
    const [formData, setFormData] = useState(normalizedEditingItem || {});
    const [recurring, setRecurring] = useState(false);
    const [recurringWeeks, setRecurringWeeks] = useState(4);
    const [selectedTeam, setSelectedTeam] = useState(editingItem?.teamId || null);
    const [bulkMode, setBulkMode] = useState(false);
    const [bulkAssignments, setBulkAssignments] = useState({});

    const availableTeams = teams.length > 0 ? teams : defaultTeams;

    useEffect(() => {
      if (editingItem) {
        // Normalize: support both old 'person' field and new 'name' field
        setFormData({
          ...editingItem,
          name: editingItem.name || editingItem.person || ''
        });
        if (editingItem.teamId) {
          setSelectedTeam(editingItem.teamId);
        }
        setBulkMode(false);
      } else {
        setFormData({});
        // Initialize bulk assignments
        const initial = {};
        availableTeams.forEach(t => { initial[t.id] = { name: '', email: '', phone: '' }; });
        setBulkAssignments(initial);
      }
    }, [editingItem]);

    // Get team members for dropdown
    const getTeamMembers = (teamId) => {
      const team = availableTeams.find(t => t.id === teamId);
      return team?.members || [];
    };

    // Handle person selection (auto-fill email/phone)
    const handlePersonSelect = (personName, sourceList) => {
      const person = sourceList.find(p => p.name === personName);
      if (person) {
        setFormData({ 
          ...formData, 
          name: person.name, 
          email: person.email,
          phone: person.phone || ''
        });
      }
    };

    // Handle bulk person selection
    const handleBulkPersonSelect = (teamId, personName) => {
      const members = getTeamMembers(teamId);
      const person = members.find(p => p.name === personName);
      setBulkAssignments({
        ...bulkAssignments,
        [teamId]: person ? { name: person.name, email: person.email, phone: person.phone || '' } : { name: '', email: '', phone: '' }
      });
    };

    // Handle owner selection for planned work
    const handleOwnerSelect = (personName) => {
      const person = allStaff.find(p => p.name === personName);
      if (person) {
        setFormData({ 
          ...formData, 
          ownerName: person.name, 
          ownerEmail: person.email,
          ownerPhone: person.phone || ''
        });
      }
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      
      // Bulk mode - create entries for all teams with assignments
      if (bulkMode && modalType === 'oncall') {
        const entries = [];
        const startDate = new Date(formData.startDate);
        const numWeeks = recurring ? recurringWeeks : 1;
        
        Object.entries(bulkAssignments).forEach(([teamId, assignment]) => {
          if (assignment.name) {
            let currentStart = new Date(startDate);
            for (let i = 0; i < numWeeks; i++) {
              const endDate = new Date(currentStart);
              endDate.setDate(endDate.getDate() + 7);
              
              entries.push({
                id: Date.now() + parseInt(teamId) * 1000 + i,
                teamId: parseInt(teamId),
                name: assignment.name,
                email: assignment.email,
                phone: assignment.phone,
                startDate: currentStart.toISOString().split('T')[0],
                endDate: endDate.toISOString().split('T')[0]
              });
              
              currentStart = new Date(endDate);
            }
          }
        });
        
        if (entries.length > 0) {
          const updated = [...onCallSchedules, ...entries];
          setOnCallSchedules(updated);
          saveData('itis-oncall', updated);
        }
        setShowAddModal(false);
        return;
      }
      
      if (recurring && (modalType === 'oncall' || modalType === 'ic')) {
        // Create multiple entries for recurring
        const entries = [];
        let currentStart = new Date(formData.startDate);
        
        for (let i = 0; i < recurringWeeks; i++) {
          const endDate = new Date(currentStart);
          endDate.setDate(endDate.getDate() + 7);
          
          entries.push({
            ...formData,
            id: Date.now() + i,
            startDate: currentStart.toISOString().split('T')[0],
            endDate: endDate.toISOString().split('T')[0]
          });
          
          currentStart = new Date(endDate);
        }
        
        if (modalType === 'oncall') {
          const updated = [...onCallSchedules, ...entries];
          setOnCallSchedules(updated);
          saveData('itis-oncall', updated);
        } else {
          const updated = [...icSchedule, ...entries];
          setIcSchedule(updated);
          saveData('itis-ic', updated);
        }
        setShowAddModal(false);
      } else {
        // Single entry
        const endDate = new Date(formData.startDate);
        endDate.setDate(endDate.getDate() + 7);
        const dataWithEnd = { ...formData, endDate: endDate.toISOString().split('T')[0] };
        
        if (modalType === 'oncall') {
          handleAddOnCall(dataWithEnd);
        } else if (modalType === 'ic') {
          handleAddIC(dataWithEnd);
        } else {
          handleAddPlannedWork(formData);
        }
      }
    };

    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
        <div className={`bg-stone-800 rounded-lg border-2 border-amber-500 p-6 max-h-[90vh] overflow-y-auto ${
          bulkMode && modalType === 'oncall' ? 'w-full max-w-2xl' : 'w-full max-w-lg'
        }`}>
          <h3 className="text-xl font-black text-white uppercase tracking-wider mb-2">
            {editingItem ? 'MODIFY' : bulkMode ? 'BULK ASSIGN' : 'ASSIGN'} {modalType === 'oncall' ? 'SWARM CONTACTS' : modalType === 'ic' ? 'INCIDENT COMMANDER' : 'OPERATION'}
          </h3>
          {modalType === 'oncall' && !bulkMode && (
            <p className="text-sm text-stone-400 mb-4">Rotation: Mon 6 AM → Mon 6 AM</p>
          )}
          {modalType === 'oncall' && bulkMode && (
            <p className="text-sm text-stone-400 mb-4">Assign multiple teams for the same week at once</p>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {modalType === 'oncall' && (
              <>
                {/* Bulk Mode Toggle - only show when adding new */}
                {!editingItem && (
                  <div className="bg-stone-900 rounded-lg p-3 border border-stone-700 mb-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox"
                        checked={bulkMode}
                        onChange={(e) => setBulkMode(e.target.checked)}
                        className="rounded bg-stone-700"
                      />
                      <span className="font-bold text-amber-400 uppercase tracking-wide text-sm">BULK ASSIGN MODE</span>
                      <span className="text-xs text-stone-500">- Assign multiple teams at once</span>
                    </label>
                  </div>
                )}

                {/* Bulk Mode UI */}
                {bulkMode && !editingItem ? (
                  <>
                    <div>
                      <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Start Date (Monday) *</label>
                      <input 
                        type="date" 
                        required
                        value={formData.startDate || ''}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                      />
                      <p className="text-xs text-stone-500 mt-1">Rotation: Mon 6 AM → Mon 6 AM</p>
                    </div>
                    
                    <div className="border-t border-stone-700 pt-4">
                      <p className="text-sm font-bold text-amber-500 uppercase tracking-wide mb-3">Select personnel for each unit:</p>
                      <div className="space-y-3 max-h-64 overflow-y-auto">
                        {availableTeams.map(team => (
                          <div key={team.id} className="flex items-center gap-3">
                            <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ backgroundColor: team.color }}></div>
                            <span className="text-white text-sm font-medium w-36 truncate">{team.name}</span>
                            <select
                              value={bulkAssignments[team.id]?.name || ''}
                              onChange={(e) => handleBulkPersonSelect(team.id, e.target.value)}
                              className="flex-1 bg-stone-700 border border-stone-600 rounded px-2 py-1.5 text-white text-sm"
                            >
                              <option value="">-- Skip --</option>
                              {getTeamMembers(team.id).map(member => (
                                <option key={member.name} value={member.name}>
                                  {member.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-stone-500 mt-2">Teams set to "Skip" won't be assigned</p>
                    </div>

                    <div className="bg-stone-900 rounded-lg p-3 border border-stone-700">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="checkbox"
                          checked={recurring}
                          onChange={(e) => setRecurring(e.target.checked)}
                          className="rounded bg-stone-700"
                        />
                        <span className="font-bold text-white uppercase tracking-wide text-sm">Recurring Schedule</span>
                      </label>
                      {recurring && (
                        <div className="mt-3">
                          <label className="block text-sm text-stone-400 mb-1">Number of weeks (same person each week)</label>
                          <input 
                            type="number"
                            min="1"
                            max="52"
                            value={recurringWeeks}
                            onChange={(e) => setRecurringWeeks(parseInt(e.target.value))}
                            className="w-24 bg-stone-700 border border-stone-600 rounded px-2 py-1 text-white"
                          />
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  /* Single Mode UI (original) */
                  <>
                    <div>
                      <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Unit *</label>
                      <select 
                        required
                        value={selectedTeam || formData.teamId || ''}
                        onChange={(e) => {
                          const teamId = parseInt(e.target.value);
                          setSelectedTeam(teamId);
                          setFormData({ ...formData, teamId, name: '', email: '', phone: '' });
                        }}
                        className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                      >
                        <option value="">Select unit...</option>
                        {availableTeams.map(team => (
                          <option key={team.id} value={team.id}>{team.name}</option>
                        ))}
                      </select>
                    </div>
                    {selectedTeam && (
                      <div>
                        <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Personnel *</label>
                        <select 
                          required
                          value={formData.name || ''}
                          onChange={(e) => handlePersonSelect(e.target.value, getTeamMembers(selectedTeam))}
                          className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                        >
                          <option value="">Select personnel...</option>
                          {getTeamMembers(selectedTeam).map(member => (
                            <option key={member.name} value={member.name}>
                              {member.name} - {member.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                    <div>
                      <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Contact Phone *</label>
                      <input 
                        type="tel" 
                        required={!bulkMode}
                        value={formData.phone || ''}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                        placeholder="555-123-4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Email</label>
                      <input 
                        type="email" 
                        value={formData.email || ''}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-stone-900 border border-stone-700 rounded px-3 py-2 text-stone-400"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Start Date (Monday) *</label>
                      <input 
                        type="date" 
                        required
                        value={formData.startDate || ''}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                      />
                      <p className="text-xs text-stone-500 mt-1">Rotation: Mon 6 AM → Mon 6 AM</p>
                    </div>
                    <div className="bg-stone-900 rounded-lg p-3 border border-stone-700">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="checkbox"
                          checked={recurring}
                          onChange={(e) => setRecurring(e.target.checked)}
                          className="rounded bg-stone-700"
                        />
                        <span className="font-bold text-white uppercase tracking-wide text-sm">Recurring Schedule</span>
                      </label>
                      {recurring && (
                        <div className="mt-3">
                          <label className="block text-sm text-stone-400 mb-1">Number of weeks</label>
                          <input 
                            type="number"
                            min="1"
                            max="52"
                            value={recurringWeeks}
                            onChange={(e) => setRecurringWeeks(parseInt(e.target.value))}
                            className="w-24 bg-stone-700 border border-stone-600 rounded px-2 py-1 text-white"
                          />
                        </div>
                      )}
                    </div>
                  </>
                )}
              </>
            )}

            {modalType === 'ic' && (
              <>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Incident Commander *</label>
                  <select 
                    required
                    value={formData.name || ''}
                    onChange={(e) => handlePersonSelect(e.target.value, icEligible)}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                  >
                    <option value="">Select IC...</option>
                    {icEligible.map(person => (
                      <option key={person.name} value={person.name}>
                        {person.name} - {person.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Contact Phone *</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone || ''}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                    placeholder="555-123-4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Email</label>
                  <input 
                    type="email" 
                    value={formData.email || ''}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-stone-900 border border-stone-700 rounded px-3 py-2 text-stone-400"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Start Date (Monday) *</label>
                  <input 
                    type="date" 
                    required
                    value={formData.startDate || ''}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                  />
                  <p className="text-xs text-stone-500 mt-1">Rotation: Mon 6 AM → Mon 6 AM</p>
                </div>
                <div className="bg-stone-900 rounded-lg p-3 border border-stone-700">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={recurring}
                      onChange={(e) => setRecurring(e.target.checked)}
                      className="rounded bg-stone-700"
                    />
                    <span className="font-bold text-white uppercase tracking-wide text-sm">Recurring Schedule</span>
                  </label>
                  {recurring && (
                    <div className="mt-3">
                      <label className="block text-sm text-stone-400 mb-1">Number of weeks</label>
                      <input 
                        type="number"
                        min="1"
                        max="52"
                        value={recurringWeeks}
                        onChange={(e) => setRecurringWeeks(parseInt(e.target.value))}
                        className="w-24 bg-stone-700 border border-stone-600 rounded px-2 py-1 text-white"
                      />
                    </div>
                  )}
                </div>
              </>
            )}

            {modalType === 'planned' && (
              <>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Mission Title *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.title || ''}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                    placeholder="Saber Tooth Database Migration"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Op Type *</label>
                  <select 
                    required
                    value={formData.type || ''}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                  >
                    <option value="">Select type...</option>
                    <option value="change">Planned Change</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="migration">Migration</option>
                    <option value="upgrade">Upgrade</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Target System *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.system || ''}
                    onChange={(e) => setFormData({ ...formData, system: e.target.value })}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                    placeholder="Saber Tooth"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Execution Date *</label>
                  <input 
                    type="date" 
                    required
                    value={formData.date || ''}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Execution Window *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.window || ''}
                    onChange={(e) => setFormData({ ...formData, window: e.target.value })}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                    placeholder="10 PM – 2 AM"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Impact Assessment</label>
                  <input 
                    type="text" 
                    value={formData.impact || ''}
                    onChange={(e) => setFormData({ ...formData, impact: e.target.value })}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                    placeholder="System unavailable during maintenance"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase tracking-wide mb-1">Rollback Plan *</label>
                  <textarea 
                    required
                    value={formData.rollbackPlan || ''}
                    onChange={(e) => setFormData({ ...formData, rollbackPlan: e.target.value })}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white h-24"
                    placeholder="Describe the rollback procedure if the change fails...&#10;&#10;Example: Restore from pre-change snapshot, revert config files from backup, notify stakeholders"
                  />
                  <p className="text-stone-500 text-xs mt-1">Required. Document the steps to revert if the change fails.</p>
                </div>
                <div className="border-t border-stone-700 pt-4">
                  <h4 className="font-bold text-amber-500 uppercase tracking-wide mb-3">Mission Lead (Required)</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-bold text-stone-400 uppercase tracking-wide mb-1">Lead *</label>
                      <select 
                        required
                        value={formData.ownerName || ''}
                        onChange={(e) => handleOwnerSelect(e.target.value)}
                        className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                      >
                        <option value="">Select lead...</option>
                        {allStaff.map(person => (
                          <option key={person.name} value={person.name}>
                            {person.name} - {person.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-stone-400 uppercase tracking-wide mb-1">Lead Email</label>
                      <input 
                        type="email" 
                        value={formData.ownerEmail || ''}
                        className="w-full bg-stone-900 border border-stone-700 rounded px-3 py-2 text-stone-400"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-stone-400 uppercase tracking-wide mb-1">Lead Phone *</label>
                      <input 
                        type="tel" 
                        required
                        value={formData.ownerPhone || ''}
                        onChange={(e) => setFormData({ ...formData, ownerPhone: e.target.value })}
                        className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                        placeholder="555-123-4567"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            <div className="flex gap-3 pt-4">
              <button 
                type="button"
                onClick={() => { setShowAddModal(false); setEditingItem(null); }}
                className="flex-1 px-4 py-2 bg-stone-700 text-white rounded font-bold uppercase tracking-wide hover:bg-stone-600"
              >
                Abort
              </button>
              <button 
                type="submit"
                className="flex-1 px-4 py-2 bg-amber-500 text-black rounded font-bold uppercase tracking-wide hover:bg-amber-400"
              >
                {editingItem ? 'Update' : 'Confirm'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Admin Console - User & Role Management
  const AdminConsole = () => {
    const saveUsers = (updatedUsers) => {
      setUsers(updatedUsers);
      saveData('itis-users', updatedUsers);
    };

    const addUser = () => {
      const newUser = {
        id: Date.now(),
        ...userForm,
        active: true,
        createdAt: new Date().toISOString()
      };
      const updated = [...users, newUser];
      saveUsers(updated);
      setShowUserModal(false);
      setUserForm({});
    };

    const updateUser = () => {
      const updated = users.map(u => u.id === editingUser.id ? { ...u, ...userForm } : u);
      saveUsers(updated);
      setShowUserModal(false);
      setUserForm({});
      setEditingUser(null);
    };

    const toggleUserActive = (userId) => {
      const updated = users.map(u => u.id === userId ? { ...u, active: !u.active } : u);
      saveUsers(updated);
    };

    const deleteUser = (userId) => {
      if (userId === currentUser.id) {
        alert("You cannot delete your own account.");
        return;
      }
      const updated = users.filter(u => u.id !== userId);
      saveUsers(updated);
    };

    const openEditUser = (user) => {
      setEditingUser(user);
      setUserForm({
        email: user.email,
        name: user.name,
        role: user.role,
        department: user.department
      });
      setShowUserModal(true);
    };

    return (
      <div className="space-y-6">
        {/* Jocko Quote Banner */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 rounded-lg p-4 border border-stone-700">
          <div className="flex items-start gap-4">
            <img src={JOCKO_IMG} alt="Jocko" className="w-12 h-12 rounded-full border-2 border-amber-500 flex-shrink-0" />
            <div>
              <p className="text-amber-500 font-black text-lg italic">"Leadership is not about being in charge. It's about taking care of those in your charge."</p>
              <p className="text-stone-400 text-sm mt-1">Manage who has access and what they can see. Right people, right roles, right access. That's how you maintain security and accountability.</p>
            </div>
          </div>
        </div>

        {/* User Management Header */}
        <div className="bg-stone-800 rounded-lg p-4 border border-stone-700 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2">
              <Settings className="w-6 h-6 text-red-500" />
              USER MANAGEMENT
            </h2>
            <p className="text-stone-400 text-sm">SSO users and role assignments</p>
          </div>
          <button 
            onClick={() => { setShowUserModal(true); setEditingUser(null); setUserForm({}); }}
            className="bg-red-600 text-white px-4 py-2 rounded font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-red-500 transition-all"
          >
            <Plus className="w-4 h-4" /> ADD USER
          </button>
        </div>

        {/* Role Legend */}
        <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
          <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-3">ROLE DEFINITIONS</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {roles.map(role => (
              <div key={role.id} className={`rounded p-3 border ${
                role.id === 'admin' ? 'bg-red-900/20 border-red-700' :
                role.id === 'ops' ? 'bg-amber-900/20 border-amber-700' :
                'bg-blue-900/20 border-blue-700'
              }`}>
                <p className={`font-bold uppercase ${
                  role.id === 'admin' ? 'text-red-400' :
                  role.id === 'ops' ? 'text-amber-400' :
                  'text-blue-400'
                }`}>{role.name}</p>
                <p className="text-stone-400 text-xs mt-1">{role.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-stone-800 rounded-lg border border-stone-700 overflow-hidden">
          <table className="w-full">
            <thead className="bg-stone-900">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase">User</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase">Email (SSO)</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase">Department</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase">Role</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-amber-500 uppercase">Status</th>
                <th className="px-4 py-3 text-right text-xs font-bold text-amber-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-700">
              {users.map(user => (
                <tr key={user.id} className={user.active ? 'bg-stone-800' : 'bg-stone-800/50'}>
                  <td className="px-4 py-3">
                    <p className={`font-bold ${user.active ? 'text-white' : 'text-stone-500'}`}>{user.name}</p>
                  </td>
                  <td className="px-4 py-3 text-stone-300 text-sm">{user.email}</td>
                  <td className="px-4 py-3 text-stone-400 text-sm">{user.department}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                      user.role === 'admin' ? 'bg-red-600 text-white' :
                      user.role === 'ops' ? 'bg-amber-600 text-black' :
                      'bg-blue-600 text-white'
                    }`}>{user.role}</span>
                  </td>
                  <td className="px-4 py-3">
                    <button 
                      onClick={() => toggleUserActive(user.id)}
                      className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                        user.active ? 'bg-green-600 text-white' : 'bg-stone-600 text-stone-300'
                      }`}
                    >
                      {user.active ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => openEditUser(user)}
                        className="p-2 bg-stone-700 text-amber-400 rounded hover:bg-stone-600"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteUser(user.id)}
                        className="p-2 bg-stone-700 text-red-400 rounded hover:bg-stone-600"
                        disabled={user.id === currentUser.id}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* SSO Info */}
        <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
          <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-2">SSO INTEGRATION</h3>
          <p className="text-stone-500 text-sm">
            Users authenticate via SSO. Add their SSO email address here and assign a role. 
            When they login via SSO, their email is matched to this list to determine access.
          </p>
        </div>

        {/* Escalation Contacts */}
        <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-amber-500 uppercase tracking-wider">ESCALATION CONTACTS</h3>
              <p className="text-stone-500 text-sm">Internal leadership escalation chain</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Object.entries(escalationContacts).map(([key, contact]) => (
              <div key={key} className="bg-stone-900 rounded p-3 border border-stone-700 flex justify-between items-start">
                <div>
                  <p className="text-xs text-stone-500 uppercase">{key === 'itDirector' ? 'IT Chain' : key === 'isVP' ? 'IS Chain' : key === 'vpTech' ? 'IT + IS' : 'Executive'}</p>
                  <p className="font-bold text-white">{contact.name}</p>
                  <p className="text-amber-500 text-sm">{contact.title}</p>
                  {contact.phone && <p className="text-stone-400 text-xs">{contact.phone}</p>}
                  {contact.email && <p className="text-stone-400 text-xs">{contact.email}</p>}
                </div>
                <button 
                  onClick={() => {
                    setEditingEscalation(key);
                    setEscalationForm(contact);
                    setShowEscalationModal(true);
                  }}
                  className="p-2 bg-stone-700 text-amber-400 rounded hover:bg-stone-600"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Vendor Contacts */}
        <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-amber-500 uppercase tracking-wider">EXTERNAL / VENDOR CONTACTS</h3>
              <p className="text-stone-500 text-sm">Third-party support contacts</p>
            </div>
            <button 
              onClick={() => { setShowVendorModal(true); setEditingVendor(null); setVendorForm({}); }}
              className="bg-amber-600 text-black px-3 py-1 rounded font-bold uppercase text-sm hover:bg-amber-500"
            >
              <Plus className="w-4 h-4 inline" /> Add
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {vendorContacts.map(vendor => (
              <div key={vendor.id} className="bg-stone-900 rounded p-3 border border-stone-700 flex justify-between items-start">
                <div>
                  <p className="font-bold text-amber-500">{vendor.name}</p>
                  <p className="text-stone-400 text-sm">{vendor.description}</p>
                  {vendor.phone && <p className="text-white text-sm">{vendor.phone}</p>}
                  {vendor.email && <p className="text-stone-400 text-xs">{vendor.email}</p>}
                  {vendor.notes && <p className="text-stone-500 text-xs italic">{vendor.notes}</p>}
                </div>
                <div className="flex gap-1">
                  <button 
                    onClick={() => {
                      setEditingVendor(vendor);
                      setVendorForm(vendor);
                      setShowVendorModal(true);
                    }}
                    className="p-2 bg-stone-700 text-amber-400 rounded hover:bg-stone-600"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => {
                      const updated = vendorContacts.filter(v => v.id !== vendor.id);
                      setVendorContacts(updated);
                      saveData('itis-vendors', updated);
                    }}
                    className="p-2 bg-stone-700 text-red-400 rounded hover:bg-stone-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Data Export/Import */}
        <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
          <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-2">DATA BACKUP</h3>
          <p className="text-stone-500 text-sm mb-4">
            Export all data as JSON for backup or migration to on-premise hosting. Import to restore data.
          </p>
          <div className="flex gap-3">
            <button 
              onClick={async () => {
                const exportData = {
                  exportDate: new Date().toISOString(),
                  version: '1.3',
                  data: {
                    users,
                    teams,
                    onCallSchedules,
                    icSchedule,
                    plannedWork,
                    activeIncidents,
                    handoffNotes,
                    aars,
                    escalationContacts,
                    vendorContacts,
                    rotationPatterns,
                    processConfig
                  }
                };
                const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `itis-command-board-backup-${new Date().toISOString().split('T')[0]}.json`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
              }}
              className="bg-green-600 text-white px-4 py-2 rounded font-bold uppercase tracking-wider hover:bg-green-500 transition-all"
            >
              Export Data
            </button>
            <label className="bg-blue-600 text-white px-4 py-2 rounded font-bold uppercase tracking-wider hover:bg-blue-500 transition-all cursor-pointer">
              Import Data
              <input 
                type="file" 
                accept=".json"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  try {
                    const text = await file.text();
                    const importData = JSON.parse(text);
                    if (importData.data) {
                      if (importData.data.users) { setUsers(importData.data.users); await saveData('itis-users', importData.data.users); }
                      if (importData.data.teams) { setTeams(importData.data.teams); await saveData('itis-teams', importData.data.teams); }
                      if (importData.data.onCallSchedules) { setOnCallSchedules(importData.data.onCallSchedules); await saveData('itis-oncall', importData.data.onCallSchedules); }
                      if (importData.data.icSchedule) { setIcSchedule(importData.data.icSchedule); await saveData('itis-ic', importData.data.icSchedule); }
                      if (importData.data.plannedWork) { setPlannedWork(importData.data.plannedWork); await saveData('itis-planned', importData.data.plannedWork); }
                      if (importData.data.activeIncidents) { setActiveIncidents(importData.data.activeIncidents); await saveData('itis-incidents', importData.data.activeIncidents); }
                      if (importData.data.handoffNotes) { setHandoffNotes(importData.data.handoffNotes); await saveData('itis-handoff', importData.data.handoffNotes); }
                      if (importData.data.aars) { setAars(importData.data.aars); await saveData('itis-aars', importData.data.aars); }
                      if (importData.data.escalationContacts) { setEscalationContacts(importData.data.escalationContacts); await saveData('itis-escalation', importData.data.escalationContacts); }
                      if (importData.data.vendorContacts) { setVendorContacts(importData.data.vendorContacts); await saveData('itis-vendors', importData.data.vendorContacts); }
                      if (importData.data.rotationPatterns) { setRotationPatterns(importData.data.rotationPatterns); await saveData('itis-rotation-patterns', importData.data.rotationPatterns); }
                      if (importData.data.processConfig) { setProcessConfig(importData.data.processConfig); await saveData('itis-process-config', importData.data.processConfig); }
                      alert('Data imported successfully!');
                    } else {
                      alert('Invalid backup file format');
                    }
                  } catch (err) {
                    alert('Error importing data: ' + err.message);
                  }
                  e.target.value = '';
                }}
              />
            </label>
          </div>
        </div>

        {/* Add/Edit User Modal */}
        {showUserModal && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
            <div className="bg-stone-800 rounded-lg border-2 border-red-500 p-6 w-full max-w-lg">
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-4">
                {editingUser ? 'EDIT USER' : 'ADD NEW USER'}
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Name *</label>
                  <input 
                    type="text"
                    value={userForm.name || ''}
                    onChange={(e) => setUserForm({...userForm, name: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">SSO Email *</label>
                  <input 
                    type="email"
                    value={userForm.email || ''}
                    onChange={(e) => setUserForm({...userForm, email: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                    placeholder="user@polywood.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Department *</label>
                  <select
                    value={userForm.department || ''}
                    onChange={(e) => setUserForm({...userForm, department: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                  >
                    <option value="">Select department...</option>
                    <option value="IT/IS">IT/IS</option>
                    <option value="Manufacturing">Manufacturing</option>
                    <option value="Operations">Operations</option>
                    <option value="Executive">Executive</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Role *</label>
                  <div className="space-y-2">
                    {roles.map(role => (
                      <label 
                        key={role.id}
                        className={`flex items-center gap-3 p-3 rounded border cursor-pointer transition-all ${
                          userForm.role === role.id 
                            ? role.id === 'admin' ? 'border-red-500 bg-red-900/20' :
                              role.id === 'ops' ? 'border-amber-500 bg-amber-900/20' :
                              'border-blue-500 bg-blue-900/20'
                            : 'border-stone-700 hover:border-stone-500'
                        }`}
                      >
                        <input
                          type="radio"
                          name="role"
                          value={role.id}
                          checked={userForm.role === role.id}
                          onChange={(e) => setUserForm({...userForm, role: e.target.value})}
                          className="w-4 h-4"
                        />
                        <div>
                          <p className={`font-bold ${
                            role.id === 'admin' ? 'text-red-400' :
                            role.id === 'ops' ? 'text-amber-400' :
                            'text-blue-400'
                          }`}>{role.name}</p>
                          <p className="text-stone-500 text-xs">{role.description}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <button 
                    onClick={() => { setShowUserModal(false); setUserForm({}); setEditingUser(null); }}
                    className="flex-1 px-4 py-2 bg-stone-700 text-white rounded font-bold uppercase hover:bg-stone-600"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={editingUser ? updateUser : addUser}
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded font-bold uppercase hover:bg-red-500"
                  >
                    {editingUser ? 'Update' : 'Add User'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Edit Escalation Contact Modal */}
        {showEscalationModal && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
            <div className="bg-stone-800 rounded-lg border-2 border-amber-500 p-6 w-full max-w-lg">
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-4">
                EDIT ESCALATION CONTACT
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Name *</label>
                  <input 
                    type="text"
                    value={escalationForm.name || ''}
                    onChange={(e) => setEscalationForm({...escalationForm, name: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Title *</label>
                  <input 
                    type="text"
                    value={escalationForm.title || ''}
                    onChange={(e) => setEscalationForm({...escalationForm, title: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Phone</label>
                  <input 
                    type="text"
                    value={escalationForm.phone || ''}
                    onChange={(e) => setEscalationForm({...escalationForm, phone: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                    placeholder="555-123-4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Email</label>
                  <input 
                    type="email"
                    value={escalationForm.email || ''}
                    onChange={(e) => setEscalationForm({...escalationForm, email: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                    placeholder="user@polywood.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Description</label>
                  <textarea 
                    value={escalationForm.description || ''}
                    onChange={(e) => setEscalationForm({...escalationForm, description: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white h-20"
                    placeholder="When to escalate to this contact..."
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button 
                    onClick={() => { setShowEscalationModal(false); setEscalationForm({}); setEditingEscalation(null); }}
                    className="flex-1 px-4 py-2 bg-stone-700 text-white rounded font-bold uppercase hover:bg-stone-600"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => {
                      const updated = { ...escalationContacts, [editingEscalation]: escalationForm };
                      setEscalationContacts(updated);
                      saveData('itis-escalation', updated);
                      setShowEscalationModal(false);
                      setEscalationForm({});
                      setEditingEscalation(null);
                    }}
                    className="flex-1 px-4 py-2 bg-amber-600 text-black rounded font-bold uppercase hover:bg-amber-500"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add/Edit Vendor Contact Modal */}
        {showVendorModal && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
            <div className="bg-stone-800 rounded-lg border-2 border-amber-500 p-6 w-full max-w-lg">
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-4">
                {editingVendor ? 'EDIT VENDOR CONTACT' : 'ADD VENDOR CONTACT'}
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Vendor Name *</label>
                  <input 
                    type="text"
                    value={vendorForm.name || ''}
                    onChange={(e) => setVendorForm({...vendorForm, name: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                    placeholder="e.g., Microsoft Support"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Description *</label>
                  <input 
                    type="text"
                    value={vendorForm.description || ''}
                    onChange={(e) => setVendorForm({...vendorForm, description: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                    placeholder="e.g., Premier Support"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Phone</label>
                  <input 
                    type="text"
                    value={vendorForm.phone || ''}
                    onChange={(e) => setVendorForm({...vendorForm, phone: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                    placeholder="1-800-XXX-XXXX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Email</label>
                  <input 
                    type="email"
                    value={vendorForm.email || ''}
                    onChange={(e) => setVendorForm({...vendorForm, email: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-500 uppercase mb-1">Notes</label>
                  <textarea 
                    value={vendorForm.notes || ''}
                    onChange={(e) => setVendorForm({...vendorForm, notes: e.target.value})}
                    className="w-full bg-stone-700 border border-stone-600 rounded px-3 py-2 text-white h-20"
                    placeholder="Account numbers, special instructions, etc."
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button 
                    onClick={() => { setShowVendorModal(false); setVendorForm({}); setEditingVendor(null); }}
                    className="flex-1 px-4 py-2 bg-stone-700 text-white rounded font-bold uppercase hover:bg-stone-600"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => {
                      let updated;
                      if (editingVendor) {
                        updated = vendorContacts.map(v => v.id === editingVendor.id ? { ...vendorForm, id: editingVendor.id } : v);
                      } else {
                        updated = [...vendorContacts, { ...vendorForm, id: Date.now() }];
                      }
                      setVendorContacts(updated);
                      saveData('itis-vendors', updated);
                      setShowVendorModal(false);
                      setVendorForm({});
                      setEditingVendor(null);
                    }}
                    className="flex-1 px-4 py-2 bg-amber-600 text-black rounded font-bold uppercase hover:bg-amber-500"
                  >
                    {editingVendor ? 'Save' : 'Add'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Stakeholder View - Read-only Ops Calendar
  const StakeholderOpsCalendarView = () => (
    <div className="space-y-6">
      {/* System Status Banner */}
      {activeIncidents.length > 0 ? (
        <div className="bg-red-900/50 border-2 border-red-500 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0 animate-pulse">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-black text-red-400 uppercase tracking-wider">⚠️ Active Incident{activeIncidents.length > 1 ? 's' : ''}</h2>
              <p className="text-red-200 text-sm mt-1">We are currently working to resolve the following issue{activeIncidents.length > 1 ? 's' : ''}:</p>
              <div className="mt-4 space-y-3">
                {activeIncidents.map(inc => (
                  <div key={inc.id} className="bg-stone-900 rounded-lg p-4 border border-red-700">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`px-2 py-0.5 rounded text-xs font-black ${
                            inc.severity === 'sev1' ? 'bg-red-600 text-white' :
                            inc.severity === 'sev2' ? 'bg-orange-600 text-white' :
                            'bg-yellow-600 text-black'
                          }`}>{inc.severity?.toUpperCase()}</span>
                          <span className="text-white font-bold">{inc.title}</span>
                        </div>
                        <p className="text-stone-400 text-sm">{inc.impact || 'Impact assessment in progress'}</p>
                        {inc.startedAt && (
                          <p className="text-stone-500 text-xs mt-2">Started: {formatDateTime(inc.startedAt)}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <span className="px-2 py-1 bg-red-800 text-red-200 rounded text-xs uppercase font-bold">In Progress</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-green-900/30 border-2 border-green-600 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-black text-green-400 uppercase tracking-wider">All Systems Operational</h2>
              <p className="text-green-200 text-sm mt-1">No active incidents. All IT/IS services are running normally.</p>
            </div>
          </div>
        </div>
      )}

      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-900/30 via-stone-800 to-blue-900/30 rounded-lg p-6 border border-blue-700">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
            <Calendar className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white uppercase tracking-wider">Scheduled IT/IS Work</h2>
            <p className="text-blue-300 text-sm mt-1">View upcoming maintenance windows, upgrades, and planned changes that may affect your operations.</p>
          </div>
        </div>
      </div>

      {/* Upcoming Work - Card View */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {plannedWork
          .filter(w => new Date(w.date) >= new Date())
          .sort((a, b) => new Date(a.date) - new Date(b.date))
          .slice(0, 12)
          .map(work => {
            const team = teams.find(t => t.id === work.teamId) || { name: 'IT/IS', color: '#f59e0b' };
            const isThisWeek = new Date(work.date) <= new Date(Date.now() + 7*24*60*60*1000);
            return (
              <div 
                key={work.id} 
                className={`bg-stone-800 rounded-lg border-l-4 p-4 ${isThisWeek ? 'border-amber-500' : 'border-stone-600'}`}
              >
                {isThisWeek && (
                  <span className="text-xs bg-amber-500 text-black px-2 py-0.5 rounded font-bold uppercase mb-2 inline-block">This Week</span>
                )}
                <h3 className="font-bold text-white">{work.title}</h3>
                <p className="text-stone-400 text-sm mt-1">{work.description}</p>
                <div className="mt-3 pt-3 border-t border-stone-700 space-y-1 text-sm">
                  <div className="flex items-center gap-2 text-stone-400">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(work.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-2 text-stone-400">
                    <Clock className="w-4 h-4" />
                    <span>{work.window || 'TBD'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: team.color }}></div>
                    <span className="text-stone-400">{team.name}</span>
                  </div>
                  {work.impactLevel && (
                    <div className={`mt-2 px-2 py-1 rounded text-xs font-bold uppercase inline-block ${
                      work.impactLevel === 'high' ? 'bg-red-600 text-white' :
                      work.impactLevel === 'medium' ? 'bg-amber-600 text-black' :
                      'bg-green-600 text-white'
                    }`}>
                      {work.impactLevel} Impact
                    </div>
                  )}
                </div>
              </div>
            );
          })}
      </div>

      {plannedWork.filter(w => new Date(w.date) >= new Date()).length === 0 && (
        <div className="bg-stone-800 border border-stone-700 rounded-lg p-8 text-center">
          <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
          <p className="text-green-400 font-bold uppercase tracking-wider">ALL CLEAR</p>
          <p className="text-stone-400 text-sm">No scheduled maintenance or changes at this time.</p>
        </div>
      )}

      {/* Contact Info */}
      <div className="bg-stone-800 rounded-lg p-4 border border-stone-700">
        <p className="text-stone-400 text-sm">
          <strong className="text-white">Questions about scheduled work?</strong> Contact the IT/IS Service Desk or reach out to the listed change owner.
        </p>
      </div>
    </div>
  );

  // Access Denied View
  const AccessDeniedView = () => (
    <div className="min-h-screen bg-stone-900 flex items-center justify-center p-6">
      <div className="bg-stone-800 rounded-lg border-2 border-red-500 p-8 max-w-md text-center">
        <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h1 className="text-2xl font-black text-white uppercase tracking-wider mb-2">ACCESS DENIED</h1>
        <p className="text-stone-400 mb-4">
          Your account <strong className="text-white">{currentUser?.email}</strong> is not authorized to access this system.
        </p>
        <p className="text-stone-500 text-sm">
          Contact an IT/IS Administrator to request access.
        </p>
      </div>
    </div>
  );

  // Loading state
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-stone-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-stone-400 uppercase tracking-wider">Authenticating...</p>
        </div>
      </div>
    );
  }

  // Unauthorized user
  if (currentUser.unauthorized) {
    return <AccessDeniedView />;
  }

  return (
    <div className="min-h-screen bg-stone-900">
      {/* Header - Military Style */}
      <header className={`bg-gradient-to-r from-black via-stone-900 to-black text-white px-6 py-4 border-b-2 ${
        currentUser.role === 'stakeholder' ? 'border-blue-500' : 'border-amber-500'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {currentUser.role !== 'stakeholder' && (
              <div className="relative">
                <img src={JOCKO_IMG} alt="Command" className="w-14 h-14 aspect-square rounded-full border-2 border-amber-500 shadow-lg object-cover" />
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-amber-500 text-black text-xs font-black px-2 py-0.5 rounded uppercase tracking-wider">
                  GOOD
                </div>
              </div>
            )}
            {currentUser.role === 'stakeholder' && (
              <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center border-2 border-blue-400">
                <Calendar className="w-7 h-7 text-white" />
              </div>
            )}
            <div>
              <h1 className="text-2xl font-black tracking-wider uppercase">
                {currentUser.role === 'stakeholder' ? 'IT/IS Operations Portal' : 'IT/IS Command Board'}
              </h1>
              <p className={`text-sm font-bold tracking-widest ${
                currentUser.role === 'stakeholder' ? 'text-blue-400' : 'text-amber-500'
              }`}>
                {currentUser.role === 'stakeholder' ? 'SCHEDULED MAINTENANCE & CHANGES' : 'COMMUNICATE. OWN IT. NO EXCUSES.'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right flex items-center gap-4">
              <Shield className={`w-8 h-8 ${currentUser.role === 'stakeholder' ? 'text-blue-400' : 'text-amber-500'}`} />
              <div>
                <p className="text-xs text-stone-400 uppercase tracking-wider">POLYWOOD</p>
                <p className={`text-sm font-bold ${currentUser.role === 'stakeholder' ? 'text-blue-400' : 'text-amber-500'}`}>
                  {currentUser.department}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation - Role-based */}
      <nav className="bg-stone-800 border-b border-stone-700">
        <div className="flex gap-1 px-6 overflow-x-auto">
          {currentUser.role === 'stakeholder' ? (
            // STAKEHOLDER TABS - Just scheduled work
            [
              { id: 'planned', name: 'SCHEDULED WORK', icon: <Calendar className="w-4 h-4" /> },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 font-bold text-sm tracking-wider uppercase transition-all whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'text-blue-400 border-b-2 border-blue-400 bg-stone-900' 
                    : 'text-stone-400 hover:text-white hover:bg-stone-700'
                }`}
              >
                {tab.icon}
                {tab.name}
              </button>
            ))
          ) : (
            // OPS & ADMIN TABS
            [
              { id: 'dashboard', name: 'SITREP', icon: <AlertTriangle className="w-4 h-4" /> },
              { id: 'incidents', name: 'INCIDENTS', icon: <Bell className="w-4 h-4" /> },
              { id: 'oncall', name: 'DUTY ROSTER', icon: <Users className="w-4 h-4" /> },
              { id: 'planned', name: 'OPS CALENDAR', icon: <Calendar className="w-4 h-4" /> },
              { id: 'templates', name: 'COMMS', icon: <FileText className="w-4 h-4" /> },
              { id: 'contacts', name: 'CONTACTS', icon: <Phone className="w-4 h-4" /> },
              { id: 'chain', name: 'PROCESS', icon: <Shield className="w-4 h-4" /> },
              // Admin-only tab
              ...(currentUser.role === 'admin' ? [{ id: 'admin', name: 'ADMIN', icon: <Settings className="w-4 h-4" /> }] : []),
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 font-bold text-sm tracking-wider uppercase transition-all whitespace-nowrap ${
                  activeTab === tab.id 
                    ? tab.id === 'admin' 
                      ? 'text-red-400 border-b-2 border-red-400 bg-stone-900'
                      : 'text-amber-500 border-b-2 border-amber-500 bg-stone-900' 
                    : 'text-stone-400 hover:text-white hover:bg-stone-700'
                }`}
              >
                {tab.icon}
                {tab.name}
              </button>
            ))
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="p-6">
        {currentUser.role === 'stakeholder' ? (
          // Stakeholder view - read-only scheduled work
          <StakeholderOpsCalendarView />
        ) : (
          // Ops & Admin views
          <>
            {activeTab === 'dashboard' && <DashboardView />}
            {activeTab === 'incidents' && <IncidentsView />}
            {activeTab === 'oncall' && <OnCallView />}
            {activeTab === 'planned' && <PlannedWorkView />}
            {activeTab === 'templates' && <TemplatesView />}
            {activeTab === 'contacts' && <ContactsView />}
            {activeTab === 'chain' && <ProcessFlowView />}
            {activeTab === 'admin' && currentUser.role === 'admin' && <AdminConsole />}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className={`bg-black border-t-2 py-4 mt-8 ${
        currentUser.role === 'stakeholder' ? 'border-blue-500' : 'border-amber-500'
      }`}>
        <div className="text-center">
          <p className={`font-black text-lg uppercase tracking-widest ${
            currentUser.role === 'stakeholder' ? 'text-blue-400' : 'text-amber-500'
          }`}>
            {currentUser.role === 'stakeholder' ? '"Knowledge is Power"' : '"Two is One, One is None"'}
          </p>
          <p className="text-stone-500 text-xs mt-1 uppercase tracking-wider">POLYWOOD IT/IS Operations</p>
        </div>
      </footer>

      {/* Add Modal - Only for Ops/Admin */}
      {showAddModal && currentUser.role !== 'stakeholder' && <AddModal />}
      
      {/* Rotation Manager Modal */}
      {showRotationManager && currentUser.role !== 'stakeholder' && <RotationManager />}
      
      {/* Process Edit Modal - Admin Only */}
      {showProcessEditModal && currentUser.role === 'admin' && <ProcessEditModal />}
    </div>
  );
}
