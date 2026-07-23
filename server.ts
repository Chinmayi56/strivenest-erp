import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json());

// ---------------------------------------------------------------------------
// IN-MEMORY DATABASE ENGINE (Simulating PostgreSQL database for StriveNest ERP)
// ---------------------------------------------------------------------------

let tenantSettings = {
  companyName: 'StriveNest Technologies Pvt Ltd',
  companyAddress: 'Tower B, Tech Park Silicon Valley, Sector 62, Noida / Bangalore, India',
  companyPhone: '+91 80 4920 1800',
  companyEmail: 'contact@strivenest.com',
  companyGstin: '07AAAAA0000A1Z5',
  currencySymbol: '₹',
  themePreset: 'BLUE_CORPORATE' as const,
  mode: 'light' as const,
  sessionTimeoutMinutes: 60,
  enableAutoGst: true,
  enableGeoAttendance: true,
  mfaRequired: false,
};

let users = [
  {
    id: 'usr-1',
    email: 'superadmin@strivenest.com',
    password: 'password123',
    name: 'Rajesh Sharma',
    role: 'SUPER_ADMIN' as const,
    employeeId: 'SN-001',
    departmentId: 'dept-1',
    departmentName: 'Executive Management',
    designation: 'Chief Executive Officer & Founder',
    phone: '+91 98765 43210',
    joiningDate: '2020-01-15',
    status: 'ACTIVE' as const,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  },
  {
    id: 'usr-2',
    email: 'subadmin@strivenest.com',
    password: 'password123',
    name: 'Ananya Roy',
    role: 'SUB_ADMIN' as const,
    employeeId: 'SN-012',
    departmentId: 'dept-2',
    departmentName: 'Software Engineering',
    designation: 'VP of Software Engineering',
    phone: '+91 98112 33445',
    joiningDate: '2021-03-01',
    status: 'ACTIVE' as const,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
  },
  {
    id: 'usr-3',
    email: 'employee@strivenest.com',
    password: 'password123',
    name: 'Vikram Patel',
    role: 'EMPLOYEE' as const,
    employeeId: 'SN-045',
    departmentId: 'dept-2',
    departmentName: 'Software Engineering',
    designation: 'Senior Full Stack Engineer',
    phone: '+91 97234 56789',
    joiningDate: '2022-06-15',
    status: 'ACTIVE' as const,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
  },
  {
    id: 'usr-4',
    email: 'priya.s@strivenest.com',
    password: 'password123',
    name: 'Priya Sundaram',
    role: 'EMPLOYEE' as const,
    employeeId: 'SN-048',
    departmentId: 'dept-3',
    departmentName: 'UI/UX Design',
    designation: 'Lead Product Designer',
    phone: '+91 98334 11223',
    joiningDate: '2022-08-01',
    status: 'ACTIVE' as const,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
  },
  {
    id: 'usr-5',
    email: 'amit.verma@strivenest.com',
    password: 'password123',
    name: 'Amit Verma',
    role: 'SUB_ADMIN' as const,
    employeeId: 'SN-015',
    departmentId: 'dept-4',
    departmentName: 'HR & Operations',
    designation: 'Director of Human Capital',
    phone: '+91 99887 66554',
    joiningDate: '2021-09-10',
    status: 'ACTIVE' as const,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
  },
];

let employees = [
  {
    id: 'emp-1',
    employeeId: 'SN-001',
    name: 'Rajesh Sharma',
    email: 'superadmin@strivenest.com',
    role: 'SUPER_ADMIN' as const,
    departmentId: 'dept-1',
    departmentName: 'Executive Management',
    designation: 'Chief Executive Officer & Founder',
    phone: '+91 98765 43210',
    joiningDate: '2020-01-15',
    status: 'ACTIVE' as const,
    salary: 450000,
    bankAccount: 'HDFC00012349876',
    panNumber: 'ABCPS1234F',
    performanceScore: 98,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  },
  {
    id: 'emp-2',
    employeeId: 'SN-012',
    name: 'Ananya Roy',
    email: 'subadmin@strivenest.com',
    role: 'SUB_ADMIN' as const,
    departmentId: 'dept-2',
    departmentName: 'Software Engineering',
    designation: 'VP of Software Engineering',
    phone: '+91 98112 33445',
    joiningDate: '2021-03-01',
    status: 'ACTIVE' as const,
    salary: 280000,
    bankAccount: 'ICIC00056781234',
    panNumber: 'BNXPA9876K',
    performanceScore: 94,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
  },
  {
    id: 'emp-3',
    employeeId: 'SN-045',
    name: 'Vikram Patel',
    email: 'employee@strivenest.com',
    role: 'EMPLOYEE' as const,
    departmentId: 'dept-2',
    departmentName: 'Software Engineering',
    designation: 'Senior Full Stack Engineer',
    phone: '+91 97234 56789',
    joiningDate: '2022-06-15',
    status: 'ACTIVE' as const,
    salary: 165000,
    bankAccount: 'SBIN00089213456',
    panNumber: 'CPVPP4321L',
    performanceScore: 91,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
  },
  {
    id: 'emp-4',
    employeeId: 'SN-048',
    name: 'Priya Sundaram',
    email: 'priya.s@strivenest.com',
    role: 'EMPLOYEE' as const,
    departmentId: 'dept-3',
    departmentName: 'UI/UX Design',
    designation: 'Lead Product Designer',
    phone: '+91 98334 11223',
    joiningDate: '2022-08-01',
    status: 'ACTIVE' as const,
    salary: 155000,
    bankAccount: 'AXIS00034128901',
    panNumber: 'DPSPS8765M',
    performanceScore: 95,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
  },
  {
    id: 'emp-5',
    employeeId: 'SN-015',
    name: 'Amit Verma',
    email: 'amit.verma@strivenest.com',
    role: 'SUB_ADMIN' as const,
    departmentId: 'dept-4',
    departmentName: 'HR & Operations',
    designation: 'Director of Human Capital',
    phone: '+91 99887 66554',
    joiningDate: '2021-09-10',
    status: 'ACTIVE' as const,
    salary: 210000,
    bankAccount: 'KOTK00011223344',
    panNumber: 'EAVAV5678N',
    performanceScore: 89,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
  },
];

let subAdmins = [
  {
    id: 'sub-1',
    name: 'Ananya Roy',
    email: 'subadmin@strivenest.com',
    departmentId: 'dept-2',
    departmentName: 'Software Engineering',
    assignedPermissions: ['EMPLOYEE_READ', 'EMPLOYEE_WRITE', 'PROJECTS_MANAGE', 'LEAVES_APPROVE', 'ATTENDANCE_MANAGE'],
    status: 'ACTIVE' as const,
    managedEmployeesCount: 18,
    phone: '+91 98112 33445',
    joiningDate: '2021-03-01',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
  },
  {
    id: 'sub-2',
    name: 'Amit Verma',
    email: 'amit.verma@strivenest.com',
    departmentId: 'dept-4',
    departmentName: 'HR & Operations',
    assignedPermissions: ['EMPLOYEE_READ', 'EMPLOYEE_WRITE', 'LEAVES_APPROVE', 'PAYROLL_VIEW', 'DOCUMENTS_MANAGE'],
    status: 'ACTIVE' as const,
    managedEmployeesCount: 12,
    phone: '+91 99887 66554',
    joiningDate: '2021-09-10',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
  },
];

let departments = [
  {
    id: 'dept-1',
    name: 'Executive Management',
    code: 'EXECUTIVE',
    departmentHead: 'Rajesh Sharma',
    headEmail: 'superadmin@strivenest.com',
    employeeCount: 4,
    activeProjectsCount: 2,
    budget: 12000000,
    status: 'ACTIVE' as const,
    description: 'Corporate strategy, board operations, and investor relations.',
  },
  {
    id: 'dept-2',
    name: 'Software Engineering',
    code: 'ENG',
    departmentHead: 'Ananya Roy',
    headEmail: 'subadmin@strivenest.com',
    employeeCount: 28,
    activeProjectsCount: 12,
    budget: 45000000,
    status: 'ACTIVE' as const,
    description: 'Full stack product development, cloud microservices, and AI integrations.',
  },
  {
    id: 'dept-3',
    name: 'UI/UX Design',
    code: 'DESIGN',
    departmentHead: 'Priya Sundaram',
    headEmail: 'priya.s@strivenest.com',
    employeeCount: 9,
    activeProjectsCount: 8,
    budget: 15000000,
    status: 'ACTIVE' as const,
    description: 'User experience research, design systems, visual branding, and prototype testing.',
  },
  {
    id: 'dept-4',
    name: 'HR & Operations',
    code: 'HROP',
    departmentHead: 'Amit Verma',
    headEmail: 'amit.verma@strivenest.com',
    employeeCount: 10,
    activeProjectsCount: 4,
    budget: 18000000,
    status: 'ACTIVE' as const,
    description: 'Talent acquisition, compliance, payroll management, and workplace experience.',
  },
  {
    id: 'dept-5',
    name: 'Finance & Accounts',
    code: 'FINANCE',
    departmentHead: 'Suresh Menon',
    headEmail: 'suresh.m@strivenest.com',
    employeeCount: 7,
    activeProjectsCount: 5,
    budget: 14000000,
    status: 'ACTIVE' as const,
    description: 'Corporate accounting, GST tax compliance, auditing, and invoice reconciliation.',
  },
];

let clients = [
  {
    id: 'client-1',
    name: 'Infosys Global Services',
    company: 'Infosys Ltd',
    email: 'procurement@infosys.com',
    phone: '+91 80 2852 0261',
    gstin: '29AAACI4178L1ZB',
    address: 'Electronics City, Hosur Road, Bangalore, Karnataka - 560100',
    totalBilled: 8500000,
    pendingPayment: 1200000,
    activeProjectsCount: 3,
    status: 'ACTIVE' as const,
  },
  {
    id: 'client-2',
    name: 'Tata Digital Ventures',
    company: 'Tata Sons Pvt Ltd',
    email: 'partners@tatadigital.com',
    phone: '+91 22 6665 8282',
    gstin: '27AAACT2727Q1ZT',
    address: 'Bombay House, 24 Homi Mody Street, Mumbai, Maharashtra - 400001',
    totalBilled: 14200000,
    pendingPayment: 2500000,
    activeProjectsCount: 4,
    status: 'ACTIVE' as const,
  },
  {
    id: 'client-3',
    name: 'Reliance Retail Technology',
    company: 'Reliance Industries Ltd',
    email: 'techvendor@ril.com',
    phone: '+91 22 3555 5000',
    gstin: '27AAACR5055K1ZS',
    address: 'Maker Chambers IV, Nariman Point, Mumbai - 400021',
    totalBilled: 6800000,
    pendingPayment: 0,
    activeProjectsCount: 2,
    status: 'ACTIVE' as const,
  },
];

let projects: Array<{
  id: string;
  code: string;
  name: string;
  clientId: string;
  clientName: string;
  departmentId: string;
  departmentName: string;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  progress: number;
  status: 'PLANNING' | 'IN_PROGRESS' | 'ON_HOLD' | 'COMPLETED' | 'CANCELLED';
  teamLead: string;
  teamMembersCount: number;
  milestones: any[];
  description: string;
}> = [
  {
    id: 'proj-1',
    code: 'PRJ-INF-2026',
    name: 'Enterprise Cloud AI Assistant Platform',
    clientId: 'client-1',
    clientName: 'Infosys Global Services',
    departmentId: 'dept-2',
    departmentName: 'Software Engineering',
    startDate: '2026-01-10',
    endDate: '2026-09-30',
    budget: 5000000,
    spent: 2400000,
    progress: 68,
    status: 'IN_PROGRESS' as const,
    teamLead: 'Vikram Patel',
    teamMembersCount: 8,
    milestones: [
      { id: 'm-1', title: 'Architecture Blueprint & AI Agent Setup', dueDate: '2026-02-15', completed: true, amount: 1000000 },
      { id: 'm-2', title: 'Backend Microservices & Security Rules', dueDate: '2026-05-30', completed: true, amount: 1500000 },
      { id: 'm-3', title: 'Multi-Tenant Portal & Analytics Integration', dueDate: '2026-08-15', completed: false, amount: 1500000 },
      { id: 'm-4', title: 'User Acceptance Testing & Cloud Run Deployment', dueDate: '2026-09-30', completed: false, amount: 1000000 },
    ],
    description: 'Custom AI platform integrating vector databases and multi-role RBAC for global operations.',
  },
  {
    id: 'proj-2',
    code: 'PRJ-TAT-2026',
    name: 'Omnichannel SuperApp Design System',
    clientId: 'client-2',
    clientName: 'Tata Digital Ventures',
    departmentId: 'dept-3',
    departmentName: 'UI/UX Design',
    startDate: '2026-02-01',
    endDate: '2026-06-30',
    budget: 3500000,
    spent: 3200000,
    progress: 92,
    status: 'IN_PROGRESS' as const,
    teamLead: 'Priya Sundaram',
    teamMembersCount: 6,
    milestones: [
      { id: 'm-10', title: 'Design System Guidelines & Figma Library', dueDate: '2026-03-15', completed: true, amount: 1500000 },
      { id: 'm-11', title: 'Accessibility Compliance & Dark Mode Spec', dueDate: '2026-05-01', completed: true, amount: 1000000 },
      { id: 'm-12', title: 'Component Library React Integration', dueDate: '2026-06-30', completed: false, amount: 1000000 },
    ],
    description: 'Enterprise design system with light/dark adaptive tokens and WCAG AAA compliance.',
  },
];

let tasks: Array<{
  id: string;
  code: string;
  title: string;
  projectId: string;
  projectName: string;
  assigneeId: string;
  assigneeName: string;
  assigneeAvatar: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: 'TODO' | 'IN_PROGRESS' | 'REVIEW' | 'COMPLETED';
  dueDate: string;
  estimatedHours: number;
  loggedHours: number;
  description: string;
}> = [
  {
    id: 'tsk-101',
    code: 'TSK-001',
    title: 'Implement JWT Authentication & RBAC Middleware',
    projectId: 'proj-1',
    projectName: 'Enterprise Cloud AI Assistant Platform',
    assigneeId: 'usr-3',
    assigneeName: 'Vikram Patel',
    assigneeAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    priority: 'HIGH' as const,
    status: 'IN_PROGRESS' as const,
    dueDate: '2026-07-28',
    estimatedHours: 24,
    loggedHours: 16,
    description: 'Build role-based permission validation for SuperAdmin, SubAdmin, and Employee API routes.',
  },
  {
    id: 'tsk-102',
    code: 'TSK-002',
    title: 'GST Invoice Generation & PDF Export Module',
    projectId: 'proj-1',
    projectName: 'Enterprise Cloud AI Assistant Platform',
    assigneeId: 'usr-3',
    assigneeName: 'Vikram Patel',
    assigneeAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    priority: 'URGENT' as const,
    status: 'TODO' as const,
    dueDate: '2026-07-31',
    estimatedHours: 18,
    loggedHours: 4,
    description: 'Automate 18% GST (CGST+SGST/IGST) calculations and printable invoice templates.',
  },
  {
    id: 'tsk-103',
    code: 'TSK-003',
    title: 'Mobile Responsive Layout for Employee Portal',
    projectId: 'proj-2',
    projectName: 'Omnichannel SuperApp Design System',
    assigneeId: 'usr-4',
    assigneeName: 'Priya Sundaram',
    assigneeAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
    priority: 'MEDIUM' as const,
    status: 'REVIEW' as const,
    dueDate: '2026-07-25',
    estimatedHours: 12,
    loggedHours: 12,
    description: 'Ensure touch targets >= 44px and responsive sidebar drawer navigation.',
  },
];

let attendanceRecords: Array<{
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  checkIn: string;
  checkOut?: string;
  hoursWorked: number;
  status: 'PRESENT' | 'ABSENT' | 'HALF_DAY' | 'ON_LEAVE';
  lateByMinutes: number;
  earlyLogoutMinutes: number;
  location: string;
  ipAddress: string;
}> = [
  {
    id: 'att-1',
    employeeId: 'usr-3',
    employeeName: 'Vikram Patel',
    date: '2026-07-22',
    checkIn: '09:15 AM',
    checkOut: undefined,
    hoursWorked: 5.5,
    status: 'PRESENT' as const,
    lateByMinutes: 15,
    earlyLogoutMinutes: 0,
    location: 'Noida HQ Office (IP Verified)',
    ipAddress: '182.73.102.14',
  },
  {
    id: 'att-2',
    employeeId: 'usr-4',
    employeeName: 'Priya Sundaram',
    date: '2026-07-22',
    checkIn: '08:55 AM',
    checkOut: undefined,
    hoursWorked: 6.0,
    status: 'PRESENT' as const,
    lateByMinutes: 0,
    earlyLogoutMinutes: 0,
    location: 'Bangalore Office',
    ipAddress: '115.242.12.90',
  },
  {
    id: 'att-3',
    employeeId: 'usr-2',
    employeeName: 'Ananya Roy',
    date: '2026-07-22',
    checkIn: '09:00 AM',
    checkOut: undefined,
    hoursWorked: 6.0,
    status: 'PRESENT' as const,
    lateByMinutes: 0,
    earlyLogoutMinutes: 0,
    location: 'Noida HQ Office',
    ipAddress: '182.73.102.14',
  },
];

let leaveRequests: Array<{
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: 'CASUAL' | 'SICK' | 'MATERNITY' | 'EARNED' | 'UNPAID';
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  appliedOn: string;
  approvedBy?: string;
  rejectionReason?: string;
}> = [
  {
    id: 'lv-1',
    employeeId: 'usr-3',
    employeeName: 'Vikram Patel',
    leaveType: 'CASUAL' as const,
    startDate: '2026-08-05',
    endDate: '2026-08-07',
    days: 3,
    reason: 'Family function in native city.',
    status: 'PENDING' as const,
    appliedOn: '2026-07-20',
  },
  {
    id: 'lv-2',
    employeeId: 'usr-4',
    employeeName: 'Priya Sundaram',
    leaveType: 'EARNED' as const,
    startDate: '2026-07-10',
    endDate: '2026-07-12',
    days: 3,
    reason: 'Personal wellness break.',
    status: 'APPROVED' as const,
    appliedOn: '2026-07-02',
    approvedBy: 'Amit Verma (HR)',
  },
];

let payrollRecords = [
  {
    id: 'pay-2026-06-3',
    employeeId: 'usr-3',
    employeeName: 'Vikram Patel',
    month: '2026-06',
    basicSalary: 82500,
    hra: 41250,
    allowances: 24750,
    bonus: 16500,
    grossSalary: 165000,
    pfDeduction: 9900,
    tdsDeduction: 12500,
    otherDeductions: 1000,
    netSalary: 141600,
    status: 'PAID' as const,
    paidOn: '2026-07-01',
  },
  {
    id: 'pay-2026-07-3',
    employeeId: 'usr-3',
    employeeName: 'Vikram Patel',
    month: '2026-07',
    basicSalary: 82500,
    hra: 41250,
    allowances: 24750,
    bonus: 10000,
    grossSalary: 158500,
    pfDeduction: 9900,
    tdsDeduction: 11800,
    otherDeductions: 0,
    netSalary: 136800,
    status: 'PROCESSED' as const,
  },
];

let invoices = [
  {
    id: 'inv-1001',
    invoiceNumber: 'INV/2026/07/001',
    clientId: 'client-1',
    clientName: 'Infosys Global Services',
    clientGstin: '29AAACI4178L1ZB',
    clientAddress: 'Electronics City, Hosur Road, Bangalore - 560100',
    issueDate: '2026-07-01',
    dueDate: '2026-07-30',
    items: [
      { id: 'i-1', description: 'Enterprise AI Assistant Microservices Architecture', quantity: 1, unitPrice: 1500000, amount: 1500000 },
      { id: 'i-2', description: 'Cloud Security Audit & RBAC Compliance', quantity: 1, unitPrice: 300000, amount: 300000 },
    ],
    subtotal: 1800000,
    gstRate: 18,
    cgstAmount: 162000, // 9%
    sgstAmount: 162000, // 9%
    igstAmount: 0,
    totalGst: 324000,
    totalAmount: 2124000,
    status: 'PAID' as const,
    paymentDate: '2026-07-15',
    paymentMethod: 'NEFT Transfer',
  },
  {
    id: 'inv-1002',
    invoiceNumber: 'INV/2026/07/002',
    clientId: 'client-2',
    clientName: 'Tata Digital Ventures',
    clientGstin: '27AAACT2727Q1ZT',
    clientAddress: 'Bombay House, 24 Homi Mody Street, Mumbai - 400001',
    issueDate: '2026-07-10',
    dueDate: '2026-08-10',
    items: [
      { id: 'i-3', description: 'Omnichannel SuperApp Design System Figma Token Library', quantity: 1, unitPrice: 1000000, amount: 1000000 },
      { id: 'i-4', description: 'Accessibility (WCAG AAA) Review & Documentation', quantity: 1, unitPrice: 250000, amount: 250000 },
    ],
    subtotal: 1250000,
    gstRate: 18,
    cgstAmount: 0,
    sgstAmount: 0,
    igstAmount: 225000, // 18% IGST Inter-state
    totalGst: 225000,
    totalAmount: 1475000,
    status: 'SENT' as const,
  },
];

let notifications = [
  {
    id: 'notif-1',
    title: 'New Leave Request Received',
    message: 'Vikram Patel requested 3 days Casual Leave from 05 Aug 2026.',
    timestamp: '2026-07-22 10:30 AM',
    category: 'LEAVE' as const,
    read: false,
    targetRole: 'SUPER_ADMIN' as const,
  },
  {
    id: 'notif-2',
    title: 'GST Invoice Payment Received',
    message: 'Infosys Global Services paid ₹21,24,000 for Invoice INV/2026/07/001.',
    timestamp: '2026-07-22 09:15 AM',
    category: 'INVOICE' as const,
    read: false,
    targetRole: 'SUPER_ADMIN' as const,
  },
  {
    id: 'notif-3',
    title: 'Upcoming Sprint Review Meeting',
    message: 'Engineering Sprint Review scheduled today at 04:00 PM.',
    timestamp: '2026-07-22 08:00 AM',
    category: 'MEETING' as const,
    read: true,
    targetRole: 'EMPLOYEE' as const,
  },
];

let documents = [
  {
    id: 'doc-1',
    title: 'StriveNest Employee Handbook & HR Policy 2026',
    category: 'POLICY' as const,
    fileSize: '3.4 MB',
    uploadedBy: 'Amit Verma (HR)',
    uploadedDate: '2026-01-05',
    fileType: 'PDF',
    downloadUrl: '#',
  },
  {
    id: 'doc-2',
    title: 'GST Tax Compliance & Billing Rules',
    category: 'INVOICE_DOC' as const,
    fileSize: '1.8 MB',
    uploadedBy: 'Suresh Menon (Finance)',
    uploadedDate: '2026-03-12',
    fileType: 'PDF',
    downloadUrl: '#',
  },
  {
    id: 'doc-3',
    title: 'Infosys Cloud AI Architecture Specification',
    category: 'PROJECT_SPEC' as const,
    fileSize: '8.2 MB',
    uploadedBy: 'Ananya Roy (Engineering)',
    uploadedDate: '2026-02-18',
    fileType: 'PDF',
    downloadUrl: '#',
  },
];

let activityLogs = [
  {
    id: 'act-1',
    timestamp: '2026-07-22 11:14:02',
    userId: 'usr-1',
    userName: 'Rajesh Sharma',
    role: 'SUPER_ADMIN' as const,
    action: 'LOGIN_SUCCESS',
    module: 'Authentication',
    ipAddress: '182.73.102.14',
    details: 'Authenticated successfully into Super Admin Portal.',
  },
  {
    id: 'act-2',
    timestamp: '2026-07-22 10:45:10',
    userId: 'usr-3',
    userName: 'Vikram Patel',
    role: 'EMPLOYEE' as const,
    action: 'CHECK_IN',
    module: 'Attendance',
    ipAddress: '182.73.102.14',
    details: 'Verified check-in at 09:15 AM (Late by 15m).',
  },
  {
    id: 'act-3',
    timestamp: '2026-07-22 09:30:00',
    userId: 'usr-2',
    userName: 'Ananya Roy',
    role: 'SUB_ADMIN' as const,
    action: 'TASK_UPDATE',
    module: 'Tasks',
    ipAddress: '182.73.102.14',
    details: 'Updated status of TSK-001 to IN_PROGRESS.',
  },
];

let auditLogs = [
  {
    id: 'aud-1',
    timestamp: '2026-07-21 16:30:00',
    actor: 'Rajesh Sharma (SuperAdmin)',
    role: 'SUPER_ADMIN' as const,
    actionType: 'UPDATE' as const,
    resource: 'Company Settings',
    oldValue: 'EnableAutoGst: false',
    newValue: 'EnableAutoGst: true',
  },
  {
    id: 'aud-2',
    timestamp: '2026-07-20 14:10:00',
    actor: 'Amit Verma (SubAdmin)',
    role: 'SUB_ADMIN' as const,
    actionType: 'CREATE' as const,
    resource: 'Leave Approval',
    oldValue: 'PENDING',
    newValue: 'APPROVED for Priya Sundaram',
  },
];

let dailyWorkReports = [
  {
    id: 'dwr-1',
    employeeId: 'usr-3',
    employeeName: 'Vikram Patel',
    date: '2026-07-21',
    tasksCompleted: 'Completed JWT token refresh logic & API route RBAC tests.',
    hoursWorked: 8.5,
    blockers: 'None.',
    submittedAt: '2026-07-21 06:15 PM',
    status: 'SUBMITTED' as const,
  },
];

// ---------------------------------------------------------------------------
// REST API ENDPOINTS
// ---------------------------------------------------------------------------

// Auth: Login
app.post('/api/auth/login', (req: Request, res: Response) => {
  const { email, password, portalRole } = req.body;
  const user = users.find((u) => u.email.toLowerCase() === (email || '').toLowerCase());

  if (!user || user.password !== password) {
    return res.status(401).json({ success: false, message: 'Invalid credentials or password.' });
  }

  // RBAC validation
  if (portalRole && user.role !== portalRole) {
    return res.status(403).json({
      success: false,
      message: `Access denied. You logged in with ${user.role} permissions on the ${portalRole} Portal route.`,
    });
  }

  // Record activity log
  activityLogs.unshift({
    id: `act-${Date.now()}`,
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    userId: user.id,
    userName: user.name,
    role: user.role,
    action: 'LOGIN_SUCCESS',
    module: 'Authentication',
    ipAddress: '182.73.102.14',
    details: `Login successful into ${user.role} portal.`,
  });

  const redirectPath =
    user.role === 'SUPER_ADMIN'
      ? '/superadmin/dashboard'
      : user.role === 'SUB_ADMIN'
      ? '/subadmin/dashboard'
      : '/employee/dashboard';

  res.json({
    success: true,
    token: `strivenest-jwt-token-${user.id}-${Date.now()}`,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      employeeId: user.employeeId,
      departmentId: user.departmentId,
      departmentName: user.departmentName,
      designation: user.designation,
      avatar: user.avatar,
      phone: user.phone,
      joiningDate: user.joiningDate,
      status: user.status,
    },
    redirectPath,
  });
});

// Auth: Current Session
app.get('/api/auth/me', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ success: false, message: 'No authorization header.' });
  }

  // Return default user if token present
  const user = users[0];
  res.json({ success: true, user });
});

// Auth: Reset Password
app.post('/api/auth/reset-password', (req: Request, res: Response) => {
  const { email } = req.body;
  res.json({ success: true, message: `Password reset instructions have been dispatched to ${email}.` });
});

// Dashboards
app.get('/api/dashboard/superadmin', (req: Request, res: Response) => {
  const totalEmployees = employees.length;
  const totalSubAdmins = subAdmins.length;
  const totalClients = clients.length;
  const totalProjects = projects.length;
  const activeProjects = projects.filter((p) => p.status === 'IN_PROGRESS').length;
  const completedProjects = projects.filter((p) => p.status === 'COMPLETED').length;

  const totalRevenue = invoices.reduce((acc, inv) => acc + inv.totalAmount, 0);
  const monthlyRevenue = invoices.filter((i) => i.issueDate.startsWith('2026-07')).reduce((acc, inv) => acc + inv.totalAmount, 0);
  const pendingPayments = invoices.filter((i) => i.status === 'SENT').reduce((acc, inv) => acc + inv.totalAmount, 0);
  const gstCollected = invoices.reduce((acc, inv) => acc + inv.totalGst, 0);

  const attendancePresentToday = attendanceRecords.filter((a) => a.date === '2026-07-22' && a.status === 'PRESENT').length;
  const pendingLeavesCount = leaveRequests.filter((l) => l.status === 'PENDING').length;

  const departmentStats = departments.map((d) => ({
    name: d.name,
    count: d.employeeCount,
    budget: d.budget,
  }));

  const revenueMonthlyChart = [
    { month: 'Feb', revenue: 4200000, gst: 756000 },
    { month: 'Mar', revenue: 5800000, gst: 1044000 },
    { month: 'Apr', revenue: 6100000, gst: 1098000 },
    { month: 'May', revenue: 7400000, gst: 1332000 },
    { month: 'Jun', revenue: 8900000, gst: 1602000 },
    { month: 'Jul', revenue: monthlyRevenue, gst: gstCollected },
  ];

  res.json({
    success: true,
    data: {
      totalEmployees,
      totalSubAdmins,
      totalClients,
      totalProjects,
      activeProjects,
      completedProjects,
      totalRevenue,
      monthlyRevenue,
      pendingPayments,
      gstCollected,
      attendancePresentToday,
      attendanceTotalCount: totalEmployees,
      pendingLeavesCount,
      departmentStats,
      revenueMonthlyChart,
      recentActivities: activityLogs.slice(0, 8),
    },
  });
});

app.get('/api/dashboard/subadmin', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      departmentName: 'Software Engineering',
      departmentEmployees: 28,
      departmentProjectsCount: 12,
      attendancePresentCount: 26,
      pendingLeavesCount: leaveRequests.filter((l) => l.status === 'PENDING').length,
      tasksCompletedCount: 42,
      tasksPendingCount: 18,
      teamPerformanceScore: 94,
      assignedProjects: projects,
      recentActivities: activityLogs.slice(0, 6),
    },
  });
});

app.get('/api/dashboard/employee', (req: Request, res: Response) => {
  const empUser = users.find((u) => u.role === 'EMPLOYEE') || users[2];
  const myAttendance = attendanceRecords.find((a) => a.employeeId === empUser.id && a.date === '2026-07-22');

  res.json({
    success: true,
    data: {
      welcomeName: empUser.name,
      employeeId: empUser.employeeId,
      designation: empUser.designation,
      departmentName: empUser.departmentName,
      todayCheckIn: myAttendance?.checkIn,
      todayCheckOut: myAttendance?.checkOut,
      todayHoursWorked: myAttendance?.hoursWorked || 0,
      attendanceStatus: myAttendance ? 'PRESENT' : 'NOT_CHECKED_IN',
      leaveBalances: { casual: 8, sick: 6, earned: 14 },
      pendingTasksCount: tasks.filter((t) => t.status !== 'COMPLETED').length,
      assignedProjectsCount: projects.length,
      upcomingDeadlines: tasks.slice(0, 3),
      upcomingMeetings: [
        {
          id: 'm-1',
          title: 'Engineering Daily Standup',
          startTime: '10:00 AM',
          endTime: '10:30 AM',
          attendees: ['Ananya Roy', 'Vikram Patel', 'Priya Sundaram'],
          location: 'Google Meet',
          organizer: 'Ananya Roy',
        },
        {
          id: 'm-2',
          title: 'Infosys Architecture Review',
          startTime: '03:00 PM',
          endTime: '04:00 PM',
          attendees: ['Rajesh Sharma', 'Vikram Patel'],
          location: 'Conference Room 3 / Online',
          organizer: 'Rajesh Sharma',
        },
      ],
      latestPayslipMonth: '2026-06',
    },
  });
});

// Employees CRUD
app.get('/api/employees', (req: Request, res: Response) => {
  res.json({ success: true, employees });
});

app.post('/api/employees', (req: Request, res: Response) => {
  const newEmp = {
    id: `emp-${Date.now()}`,
    employeeId: `SN-${Math.floor(100 + Math.random() * 900)}`,
    ...req.body,
    joiningDate: req.body.joiningDate || new Date().toISOString().substring(0, 10),
    status: req.body.status || 'ACTIVE',
  };
  employees.push(newEmp);
  res.json({ success: true, employee: newEmp, message: 'Employee onboarding record created.' });
});

app.put('/api/employees/:id', (req: Request, res: Response) => {
  const idx = employees.findIndex((e) => e.id === req.params.id);
  if (idx !== -1) {
    employees[idx] = { ...employees[idx], ...req.body };
    return res.json({ success: true, employee: employees[idx] });
  }
  res.status(404).json({ success: false, message: 'Employee not found.' });
});

app.delete('/api/employees/:id', (req: Request, res: Response) => {
  employees = employees.filter((e) => e.id !== req.params.id);
  res.json({ success: true, message: 'Employee removed.' });
});

// SubAdmins CRUD
app.get('/api/subadmins', (req: Request, res: Response) => {
  res.json({ success: true, subAdmins });
});

app.post('/api/subadmins', (req: Request, res: Response) => {
  const newSub = {
    id: `sub-${Date.now()}`,
    ...req.body,
    status: 'ACTIVE' as const,
    managedEmployeesCount: 10,
    joiningDate: new Date().toISOString().substring(0, 10),
  };
  subAdmins.push(newSub);
  res.json({ success: true, subAdmin: newSub, message: 'Sub Admin privileges granted.' });
});

// Departments CRUD
app.get('/api/departments', (req: Request, res: Response) => {
  res.json({ success: true, departments });
});

app.post('/api/departments', (req: Request, res: Response) => {
  const newDept = {
    id: `dept-${Date.now()}`,
    employeeCount: 0,
    activeProjectsCount: 0,
    status: 'ACTIVE' as const,
    ...req.body,
  };
  departments.push(newDept);
  res.json({ success: true, department: newDept });
});

// Clients CRUD
app.get('/api/clients', (req: Request, res: Response) => {
  res.json({ success: true, clients });
});

app.post('/api/clients', (req: Request, res: Response) => {
  const newClient = {
    id: `client-${Date.now()}`,
    totalBilled: 0,
    pendingPayment: 0,
    activeProjectsCount: 0,
    status: 'ACTIVE' as const,
    ...req.body,
  };
  clients.push(newClient);
  res.json({ success: true, client: newClient });
});

// Projects CRUD
app.get('/api/projects', (req: Request, res: Response) => {
  res.json({ success: true, projects });
});

app.post('/api/projects', (req: Request, res: Response) => {
  const newProj = {
    id: `proj-${Date.now()}`,
    code: `PRJ-SN-${Math.floor(100 + Math.random() * 900)}`,
    spent: 0,
    progress: 0,
    status: 'IN_PROGRESS' as const,
    teamMembersCount: 4,
    milestones: [],
    ...req.body,
  };
  projects.push(newProj);
  res.json({ success: true, project: newProj });
});

// Tasks CRUD
app.get('/api/tasks', (req: Request, res: Response) => {
  res.json({ success: true, tasks });
});

app.post('/api/tasks', (req: Request, res: Response) => {
  const newTask = {
    id: `tsk-${Date.now()}`,
    code: `TSK-${Math.floor(100 + Math.random() * 900)}`,
    loggedHours: 0,
    status: 'TODO' as const,
    ...req.body,
  };
  tasks.push(newTask);
  res.json({ success: true, task: newTask });
});

app.patch('/api/tasks/:id/status', (req: Request, res: Response) => {
  const task = tasks.find((t) => t.id === req.params.id);
  if (task) {
    task.status = req.body.status;
    return res.json({ success: true, task });
  }
  res.status(404).json({ success: false, message: 'Task not found.' });
});

// Attendance Check-In / Check-Out
app.get('/api/attendance', (req: Request, res: Response) => {
  res.json({ success: true, attendance: attendanceRecords });
});

app.post('/api/attendance/check-in', (req: Request, res: Response) => {
  const { employeeId, employeeName } = req.body;
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  let existing = attendanceRecords.find((a) => a.employeeId === (employeeId || 'usr-3') && a.date === '2026-07-22');
  if (existing) {
    return res.json({ success: true, attendance: existing, message: 'Already checked in for today.' });
  }

  const newRecord = {
    id: `att-${Date.now()}`,
    employeeId: employeeId || 'usr-3',
    employeeName: employeeName || 'Vikram Patel',
    date: '2026-07-22',
    checkIn: timeStr,
    checkOut: undefined as string | undefined,
    status: 'PRESENT' as const,
    hoursWorked: 0,
    lateByMinutes: now.getHours() > 9 ? (now.getHours() - 9) * 60 : 0,
    earlyLogoutMinutes: 0,
    location: 'Noida HQ Office (Verified)',
    ipAddress: '182.73.102.14',
  };
  attendanceRecords.unshift(newRecord);

  res.json({ success: true, attendance: newRecord, message: `Check-in recorded at ${timeStr}.` });
});

app.post('/api/attendance/check-out', (req: Request, res: Response) => {
  const { employeeId } = req.body;
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  let existing = attendanceRecords.find((a) => a.employeeId === (employeeId || 'usr-3') && a.date === '2026-07-22');
  if (existing) {
    existing.checkOut = timeStr;
    existing.hoursWorked = 8.0;
    return res.json({ success: true, attendance: existing, message: `Check-out recorded at ${timeStr}.` });
  }

  res.status(400).json({ success: false, message: 'Check-in record not found for today.' });
});

// Leaves
app.get('/api/leaves', (req: Request, res: Response) => {
  res.json({ success: true, leaves: leaveRequests });
});

app.post('/api/leaves', (req: Request, res: Response) => {
  const newLeave = {
    id: `lv-${Date.now()}`,
    status: 'PENDING' as const,
    appliedOn: new Date().toISOString().substring(0, 10),
    ...req.body,
  };
  leaveRequests.unshift(newLeave);
  res.json({ success: true, leave: newLeave, message: 'Leave application submitted for approval.' });
});

app.patch('/api/leaves/:id/status', (req: Request, res: Response) => {
  const { status, approvedBy, rejectionReason } = req.body;
  const leave = leaveRequests.find((l) => l.id === req.params.id);
  if (leave) {
    leave.status = status;
    if (approvedBy) leave.approvedBy = approvedBy;
    if (rejectionReason) leave.rejectionReason = rejectionReason;
    return res.json({ success: true, leave, message: `Leave status updated to ${status}.` });
  }
  res.status(404).json({ success: false, message: 'Leave request not found.' });
});

// Payroll
app.get('/api/payroll', (req: Request, res: Response) => {
  res.json({ success: true, payroll: payrollRecords });
});

app.post('/api/payroll/generate', (req: Request, res: Response) => {
  const newSlip = {
    id: `pay-${Date.now()}`,
    month: req.body.month || '2026-07',
    basicSalary: 85000,
    hra: 42500,
    allowances: 22500,
    bonus: 10000,
    grossSalary: 160000,
    pfDeduction: 10200,
    tdsDeduction: 12000,
    otherDeductions: 0,
    netSalary: 137800,
    status: 'PROCESSED' as const,
    ...req.body,
  };
  payrollRecords.unshift(newSlip);
  res.json({ success: true, payroll: newSlip, message: 'Payroll slip generated.' });
});

// Invoices & GST
app.get('/api/invoices', (req: Request, res: Response) => {
  res.json({ success: true, invoices });
});

app.post('/api/invoices', (req: Request, res: Response) => {
  const { clientId, clientName, clientGstin, clientAddress, items, subtotal, gstRate } = req.body;
  const calculatedSubtotal = subtotal || items?.reduce((a: number, b: any) => a + (b.amount || 0), 0) || 100000;
  const rate = gstRate || 18;
  const totalGst = (calculatedSubtotal * rate) / 100;
  const cgstAmount = totalGst / 2;
  const sgstAmount = totalGst / 2;

  const newInv = {
    id: `inv-${Date.now()}`,
    invoiceNumber: `INV/2026/07/${Math.floor(100 + Math.random() * 900)}`,
    clientId,
    clientName,
    clientGstin: clientGstin || '29AAACI4178L1ZB',
    clientAddress: clientAddress || 'Silicon Valley Tech Park, Bangalore',
    issueDate: new Date().toISOString().substring(0, 10),
    dueDate: new Date(Date.now() + 30 * 86400000).toISOString().substring(0, 10),
    items: items || [{ id: '1', description: 'Enterprise Software License', quantity: 1, unitPrice: calculatedSubtotal, amount: calculatedSubtotal }],
    subtotal: calculatedSubtotal,
    gstRate: rate,
    cgstAmount,
    sgstAmount,
    igstAmount: 0,
    totalGst,
    totalAmount: calculatedSubtotal + totalGst,
    status: 'SENT' as const,
  };

  invoices.unshift(newInv);
  res.json({ success: true, invoice: newInv, message: 'GST Invoice created.' });
});

// Daily Work Reports
app.get('/api/daily-reports', (req: Request, res: Response) => {
  res.json({ success: true, reports: dailyWorkReports });
});

app.post('/api/daily-reports', (req: Request, res: Response) => {
  const newReport = {
    id: `dwr-${Date.now()}`,
    status: 'SUBMITTED' as const,
    submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
    ...req.body,
  };
  dailyWorkReports.unshift(newReport);
  res.json({ success: true, report: newReport, message: 'Daily Work Report recorded.' });
});

// Notifications
app.get('/api/notifications', (req: Request, res: Response) => {
  res.json({ success: true, notifications });
});

app.patch('/api/notifications/read-all', (req: Request, res: Response) => {
  notifications.forEach((n) => (n.read = true));
  res.json({ success: true, message: 'All notifications marked as read.' });
});

// Documents
app.get('/api/documents', (req: Request, res: Response) => {
  res.json({ success: true, documents });
});

app.post('/api/documents', (req: Request, res: Response) => {
  const newDoc = {
    id: `doc-${Date.now()}`,
    uploadedDate: new Date().toISOString().substring(0, 10),
    downloadUrl: '#',
    ...req.body,
  };
  documents.unshift(newDoc);
  res.json({ success: true, document: newDoc, message: 'Document uploaded.' });
});

// Settings & Audit
app.get('/api/settings', (req: Request, res: Response) => {
  res.json({ success: true, settings: tenantSettings });
});

app.post('/api/settings', (req: Request, res: Response) => {
  tenantSettings = { ...tenantSettings, ...req.body };
  res.json({ success: true, settings: tenantSettings, message: 'Tenant Settings updated successfully.' });
});

app.get('/api/settings/theme', (req: Request, res: Response) => {
  res.json({ success: true, mode: tenantSettings.mode || 'light' });
});

app.put('/api/settings/theme', (req: Request, res: Response) => {
  const { mode } = req.body;
  if (mode === 'light' || mode === 'dark') {
    tenantSettings.mode = mode;
    return res.json({ success: true, mode: tenantSettings.mode, message: `Theme updated to ${mode}.` });
  }
  res.status(400).json({ success: false, message: 'Invalid theme mode.' });
});

app.get('/api/activity-logs', (req: Request, res: Response) => {
  res.json({ success: true, activityLogs });
});

app.get('/api/audit-logs', (req: Request, res: Response) => {
  res.json({ success: true, auditLogs });
});

app.post('/api/audit-logs', (req: Request, res: Response) => {
  const newAudit = {
    id: req.body.id || `aud-${Date.now()}`,
    date: req.body.date || new Date().toISOString().substring(0, 10),
    time: req.body.time || new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    timestamp: req.body.timestamp || new Date().toISOString(),
    userName: req.body.userName || 'System User',
    actor: req.body.userName || 'System User',
    role: req.body.role || 'EMPLOYEE',
    action: req.body.action || 'Event Logged',
    actionType: req.body.actionType || 'CREATE',
    category: req.body.category || req.body.module || 'System',
    resource: req.body.resource || req.body.module || 'System',
    ipAddress: req.body.ipAddress || '182.72.112.45',
    device: req.body.device || 'Workstation',
    browser: req.body.browser || 'Browser',
    status: req.body.status || 'SUCCESS',
    details: req.body.details || req.body.description || 'Action recorded.',
  };
  auditLogs.unshift(newAudit as any);
  res.json({ success: true, auditLog: newAudit });
});

// Employee Break Management Database & Routes
let breakLogsStore: Array<{
  id: string;
  employeeId: string;
  date: string;
  startTime: string;
  endTime?: string;
  duration?: string;
}> = [
  {
    id: 'brk-101',
    employeeId: 'usr-3',
    date: '2026-07-22',
    startTime: '01:00 PM',
    endTime: '01:30 PM',
    duration: '30 mins 00 secs',
  },
];

app.post('/api/attendance/start-break', (req: Request, res: Response) => {
  const { employeeId } = req.body;
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  const newBreak = {
    id: `brk-${Date.now()}`,
    employeeId: employeeId || 'usr-3',
    date: '2026-07-22',
    startTime: timeStr,
  };
  breakLogsStore.unshift(newBreak);

  // Update attendance record if present
  const att = attendanceRecords.find((a) => a.employeeId === (employeeId || 'usr-3') && a.date === '2026-07-22');
  if (att) {
    (att as any).breakStart = timeStr;
  }

  res.json({ success: true, startTime: timeStr, message: `Break started at ${timeStr}.` });
});

app.post('/api/attendance/end-break', (req: Request, res: Response) => {
  const { employeeId } = req.body;
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  const activeBreak = breakLogsStore.find((b) => b.employeeId === (employeeId || 'usr-3') && !b.endTime);
  let durationStr = '15 mins 00 secs';

  if (activeBreak) {
    activeBreak.endTime = timeStr;
    activeBreak.duration = durationStr;
  } else {
    breakLogsStore.unshift({
      id: `brk-${Date.now()}`,
      employeeId: employeeId || 'usr-3',
      date: '2026-07-22',
      startTime: '11:30 AM',
      endTime: timeStr,
      duration: durationStr,
    });
  }

  // Update attendance record
  const att = attendanceRecords.find((a) => a.employeeId === (employeeId || 'usr-3') && a.date === '2026-07-22');
  if (att) {
    (att as any).breakEnd = timeStr;
    (att as any).breakDuration = durationStr;
  }

  res.json({ success: true, endTime: timeStr, duration: durationStr, message: `Break ended at ${timeStr}.` });
});

app.get('/api/attendance/break-history', (req: Request, res: Response) => {
  const empId = (req.query.employeeId as string) || 'usr-3';
  const logs = breakLogsStore.filter((b) => b.employeeId === empId);
  res.json({ success: true, breakLogs: logs.length > 0 ? logs : breakLogsStore });
});

// ===========================================================================
// FEATURE 1: AUTOMATED EMAIL ALERTS & EMAIL HISTORY LOGS DATABASE & APIs
// ===========================================================================
let emailLogsStore: Array<any> = [
  {
    id: 'eml-101',
    recipientEmail: 'vikram.patel@strivenest.com',
    recipientName: 'Vikram Patel',
    subject: 'Welcome to StriveNest Technologies ERP Portal',
    templateType: 'WELCOME_EMAIL',
    status: 'SENT',
    sentAt: '2026-07-23 09:15:00',
    date: '2026-07-23',
    time: '09:15 AM',
    actionDetails: 'New employee onboarding credentials dispatched with 2FA instructions',
    retryCount: 0,
    htmlBody: `<div style="font-family: Arial, sans-serif; padding: 20px; color: #1e293b;">
      <div style="border-bottom: 2px solid #2563eb; padding-bottom: 10px; margin-bottom: 15px;">
        <h2 style="color: #1e3a8a; margin: 0;">STRIVENEST TECHNOLOGIES ERP</h2>
        <span style="font-size: 11px; color: #64748b;">Enterprise Automated System Alert</span>
      </div>
      <p>Dear <b>Vikram Patel</b>,</p>
      <p>Welcome aboard! Your StriveNest ERP employee profile has been successfully provisioned.</p>
      <div style="background: #f8fafc; padding: 12px; border-left: 4px solid #2563eb; margin: 15px 0;">
        <b>Action:</b> New Employee Welcome & Portal Credentials Setup<br/>
        <b>Role:</b> Senior Full Stack Engineer<br/>
        <b>Date:</b> 2026-07-23 09:15 AM
      </div>
      <p style="font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 10px; margin-top: 20px;">
        StriveNest Technologies Pvt Ltd • IT Park Sector 62 • Support: support@strivenest.com
      </p>
    </div>`,
  },
  {
    id: 'eml-102',
    recipientEmail: 'client.corp@globex.com',
    recipientName: 'Globex Financials',
    subject: 'GST Invoice #INV-2026-001 Generated - StriveNest Technologies',
    templateType: 'CLIENT_INVOICE_GENERATED',
    status: 'SENT',
    sentAt: '2026-07-22 14:30:00',
    date: '2026-07-22',
    time: '02:30 PM',
    actionDetails: 'Client Invoice for ₹3,83,500 including 18% GST generated and mailed',
    retryCount: 0,
  },
  {
    id: 'eml-103',
    recipientEmail: 'siddharth.nair@strivenest.com',
    recipientName: 'Siddharth Nair',
    subject: 'Shift Schedule Update: Night Shift Assigned for Cloud Maintenance',
    templateType: 'DAILY_ATTENDANCE_SUMMARY',
    status: 'FAILED',
    sentAt: '2026-07-22 18:00:00',
    date: '2026-07-22',
    time: '06:00 PM',
    actionDetails: 'Shift schedule notification failed due to temporary mail server timeout',
    errorMessage: 'SMTP connection timeout on port 587',
    retryCount: 1,
  },
];

app.get('/api/emails/history', (req: Request, res: Response) => {
  const { status, search } = req.query;
  let filtered = [...emailLogsStore];

  if (status && status !== 'ALL') {
    filtered = filtered.filter((e) => e.status === status);
  }
  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (e) =>
        e.recipientName.toLowerCase().includes(q) ||
        e.recipientEmail.toLowerCase().includes(q) ||
        e.subject.toLowerCase().includes(q) ||
        e.actionDetails.toLowerCase().includes(q)
    );
  }

  res.json({ success: true, emailLogs: filtered });
});

app.post('/api/emails/send', (req: Request, res: Response) => {
  const { recipientEmail, recipientName, subject, templateType, actionDetails, customMessage } = req.body;
  const now = new Date();
  const dateStr = now.toISOString().substring(0, 10);
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  const htmlBody = `<div style="font-family: Arial, sans-serif; padding: 20px; color: #1e293b; background: #ffffff;">
    <div style="border-bottom: 3px solid #2563eb; padding-bottom: 12px; margin-bottom: 16px;">
      <h2 style="color: #1e3a8a; margin: 0; font-size: 20px;">STRIVENEST TECHNOLOGIES ERP</h2>
      <span style="font-size: 11px; color: #64748b; font-weight: bold;">OFFICIAL ENTERPRISE NOTIFICATION</span>
    </div>
    <p style="font-size: 14px;">Dear <b>${recipientName || 'Valued Recipient'}</b>,</p>
    <p style="font-size: 13px; line-height: 1.5;">${customMessage || actionDetails || 'You have received an automated alert notification regarding your StriveNest ERP account activities.'}</p>
    <div style="background: #f8fafc; padding: 14px; border-left: 4px solid #2563eb; border-radius: 6px; margin: 16px 0; font-size: 12px;">
      <b>Notification Alert Type:</b> ${templateType || 'GENERAL_ALERT'}<br/>
      <b>Action Details:</b> ${actionDetails || subject}<br/>
      <b>Timestamp:</b> ${dateStr} ${timeStr}<br/>
      <b>System Reference:</b> SN-EML-${Math.floor(100000 + Math.random() * 900000)}
    </div>
    <p style="font-size: 12px; color: #475569;">If you require technical assistance, please contact the IT Service Desk.</p>
    <div style="border-top: 1px solid #e2e8f0; padding-top: 12px; margin-top: 24px; font-size: 11px; color: #94a3b8;">
      StriveNest Technologies Pvt Ltd • IT Park Sector 62 • Support: <a href="mailto:support@strivenest.com" style="color: #2563eb;">support@strivenest.com</a>
    </div>
  </div>`;

  const newLog = {
    id: `eml-${Date.now()}`,
    recipientEmail: recipientEmail || 'employee@strivenest.com',
    recipientName: recipientName || 'StriveNest User',
    subject: subject || 'StriveNest Enterprise ERP Automated Alert',
    templateType: templateType || 'COMPANY_ANNOUNCEMENT',
    status: 'SENT',
    sentAt: `${dateStr} ${timeStr}`,
    date: dateStr,
    time: timeStr,
    actionDetails: actionDetails || subject || 'Automated Email Alert Dispatched',
    htmlBody,
    retryCount: 0,
  };

  emailLogsStore.unshift(newLog);
  res.json({ success: true, emailLog: newLog, message: `Email alert successfully sent to ${newLog.recipientEmail}` });
});

app.post('/api/emails/retry/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const log = emailLogsStore.find((e) => e.id === id);
  if (log) {
    log.status = 'SENT';
    log.retryCount = (log.retryCount || 0) + 1;
    log.errorMessage = undefined;
    const now = new Date();
    log.sentAt = `${now.toISOString().substring(0, 10)} ${now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
    return res.json({ success: true, emailLog: log, message: `Email #${id} re-sent successfully.` });
  }
  res.status(404).json({ success: false, message: 'Email log record not found.' });
});

// ===========================================================================
// FEATURE 2: BULK ACTION TOOLBAR API
// ===========================================================================
app.post('/api/bulk-action', (req: Request, res: Response) => {
  const { action, targetModule, selectedIds, metadata } = req.body;

  if (!selectedIds || !Array.isArray(selectedIds) || selectedIds.length === 0) {
    return res.status(400).json({ success: false, message: 'No items selected for bulk action.' });
  }

  // Simulate bulk processing logic across modules
  let message = `Successfully performed bulk action '${action}' on ${selectedIds.length} items in ${targetModule}.`;

  if (action === 'DELETE') {
    message = `Bulk deleted ${selectedIds.length} records from ${targetModule}.`;
  } else if (action === 'APPROVE') {
    message = `Bulk approved ${selectedIds.length} requests in ${targetModule}.`;
  } else if (action === 'REJECT') {
    message = `Bulk rejected ${selectedIds.length} requests in ${targetModule}.`;
  } else if (action === 'EMAIL') {
    message = `Bulk email notification dispatched to ${selectedIds.length} contacts.`;
  }

  // Record Audit Log for Bulk Action
  auditLogs.unshift({
    id: `aud-${Date.now()}`,
    date: new Date().toISOString().substring(0, 10),
    time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    timestamp: new Date().toISOString(),
    userName: 'Super Admin Evaluator',
    actor: 'Super Admin Evaluator',
    role: 'SUPER_ADMIN',
    action: `BULK_${action}`,
    actionType: action === 'DELETE' ? 'DELETE' : 'UPDATE',
    category: targetModule,
    resource: targetModule,
    ipAddress: '182.72.112.45',
    device: 'Workstation',
    browser: 'Chrome ERP Client',
    status: 'SUCCESS',
    details: message,
  } as any);

  res.json({ success: true, count: selectedIds.length, action, targetModule, message });
});

// ===========================================================================
// FEATURE 3: ACTIVITY TIMELINE DATABASE & APIs
// ===========================================================================
let activityTimelineStore: Array<any> = [
  {
    id: 'act-101',
    timestamp: new Date().toISOString(),
    date: '2026-07-23',
    time: '09:30 AM',
    userId: 'usr-1',
    userName: 'Rajesh Sharma',
    userRole: 'SUPER_ADMIN',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    module: 'SYSTEM',
    action: 'Employee Login',
    description: 'Super Admin authenticated with 2FA from IP 182.72.112.45',
    status: 'SUCCESS',
    colorBadge: 'bg-emerald-500',
    departmentName: 'Executive Management',
  },
  {
    id: 'act-102',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    date: '2026-07-23',
    time: '08:30 AM',
    userId: 'usr-3',
    userName: 'Vikram Patel',
    userRole: 'EMPLOYEE',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    module: 'ATTENDANCE',
    action: 'Attendance Check-in',
    description: 'Checked in at 08:30 AM (On Time) via Geo-fenced IP verification',
    status: 'SUCCESS',
    colorBadge: 'bg-blue-500',
    departmentName: 'Software Engineering',
  },
  {
    id: 'act-103',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    date: '2026-07-23',
    time: '07:15 AM',
    userId: 'usr-2',
    userName: 'Ananya Roy',
    userRole: 'SUB_ADMIN',
    userAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
    module: 'TASK',
    action: 'Task Completed',
    description: 'Completed Sprint Task #TSK-402 (Microservice Auth Hardening)',
    status: 'SUCCESS',
    colorBadge: 'bg-indigo-500',
    departmentName: 'Software Engineering',
  },
  {
    id: 'act-104',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    date: '2026-07-22',
    time: '04:45 PM',
    userId: 'usr-4',
    userName: 'Priya Sundaram',
    userRole: 'EMPLOYEE',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
    module: 'INVOICE',
    action: 'Invoice Generated',
    description: 'Generated Tax Invoice #INV-2026-001 for Globex Corporation (₹3,83,500)',
    status: 'INFO',
    colorBadge: 'bg-emerald-500',
    departmentName: 'Finance & Tax Compliance',
  },
  {
    id: 'act-105',
    timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
    date: '2026-07-21',
    time: '11:20 AM',
    userId: 'usr-5',
    userName: 'Amit Verma',
    userRole: 'SUB_ADMIN',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    module: 'LEAVE',
    action: 'Leave Approved',
    description: 'Approved Casual Leave application for Employee Siddharth Nair (2 Days)',
    status: 'SUCCESS',
    colorBadge: 'bg-amber-500',
    departmentName: 'HR & Operations',
  },
];

app.get('/api/activity-timeline', (req: Request, res: Response) => {
  const { role, module: modFilter, search, timeframe } = req.query;
  let list = [...activityTimelineStore];

  if (role === 'SUB_ADMIN') {
    list = list.filter((a) => a.departmentName === 'Software Engineering' || a.userRole === 'SUB_ADMIN' || a.userRole === 'EMPLOYEE');
  } else if (role === 'EMPLOYEE') {
    list = list.filter((a) => a.userId === 'usr-3' || a.userName === 'Vikram Patel');
  }

  if (modFilter && modFilter !== 'ALL') {
    list = list.filter((a) => a.module === modFilter);
  }

  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    list = list.filter(
      (a) =>
        a.userName.toLowerCase().includes(q) ||
        a.action.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.module.toLowerCase().includes(q)
    );
  }

  res.json({ success: true, timeline: list });
});

app.post('/api/activity-timeline', (req: Request, res: Response) => {
  const now = new Date();
  const newItem = {
    id: `act-${Date.now()}`,
    timestamp: now.toISOString(),
    date: now.toISOString().substring(0, 10),
    time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    userId: req.body.userId || 'usr-1',
    userName: req.body.userName || 'Rajesh Sharma',
    userRole: req.body.userRole || 'SUPER_ADMIN',
    module: req.body.module || 'SYSTEM',
    action: req.body.action || 'Activity Triggered',
    description: req.body.description || 'System event recorded in timeline.',
    status: req.body.status || 'SUCCESS',
    colorBadge: req.body.colorBadge || 'bg-blue-500',
    departmentName: req.body.departmentName || 'Software Engineering',
  };

  activityTimelineStore.unshift(newItem);
  res.json({ success: true, timelineItem: newItem });
});

// ===========================================================================
// FEATURE 4: SMART SHIFT SCHEDULING DATABASE & APIs
// ===========================================================================
let shiftsStore: Array<any> = [
  {
    id: 'sft-1',
    name: 'Morning Shift',
    type: 'MORNING',
    startTime: '06:00',
    endTime: '14:00',
    breakDurationMinutes: 45,
    workingHours: 8,
    assignedEmployeesCount: 6,
    departmentName: 'Software Engineering & Support',
    supervisorName: 'Ananya Roy',
    status: 'ACTIVE',
    description: 'Early morning coverage for critical European infrastructure support',
  },
  {
    id: 'sft-2',
    name: 'General Shift',
    type: 'GENERAL',
    startTime: '09:00',
    endTime: '18:00',
    breakDurationMinutes: 60,
    workingHours: 8,
    assignedEmployeesCount: 18,
    departmentName: 'Core Operations & All Departments',
    supervisorName: 'Rajesh Sharma',
    status: 'ACTIVE',
    description: 'Standard enterprise business working hours',
  },
  {
    id: 'sft-3',
    name: 'Evening Shift',
    type: 'EVENING',
    startTime: '14:00',
    endTime: '22:00',
    breakDurationMinutes: 45,
    workingHours: 8,
    assignedEmployeesCount: 5,
    departmentName: 'DevOps & Product Design',
    supervisorName: 'Siddharth Nair',
    status: 'ACTIVE',
    description: 'US East Coast overlapping operations shift',
  },
  {
    id: 'sft-4',
    name: 'Night Shift',
    type: 'NIGHT',
    startTime: '22:00',
    endTime: '06:00',
    breakDurationMinutes: 60,
    workingHours: 8,
    assignedEmployeesCount: 3,
    departmentName: 'Infrastructure & Security',
    supervisorName: 'Siddharth Nair',
    status: 'ACTIVE',
    description: '24/7 Server monitoring and automated data backup shift',
  },
];

let shiftAssignmentsStore: Array<any> = [
  {
    id: 'sfa-1',
    shiftId: 'sft-2',
    shiftName: 'General Shift (09:00 - 18:00)',
    employeeId: 'usr-3',
    employeeName: 'Vikram Patel',
    departmentName: 'Software Engineering',
    date: '2026-07-23',
    dayOfWeek: 'Thursday',
    status: 'ASSIGNED',
  },
  {
    id: 'sfa-2',
    shiftId: 'sft-1',
    shiftName: 'Morning Shift (06:00 - 14:00)',
    employeeId: 'usr-2',
    employeeName: 'Ananya Roy',
    departmentName: 'Software Engineering',
    date: '2026-07-23',
    dayOfWeek: 'Thursday',
    status: 'ASSIGNED',
  },
  {
    id: 'sfa-3',
    shiftId: 'sft-4',
    shiftName: 'Night Shift (22:00 - 06:00)',
    employeeId: 'usr-6',
    employeeName: 'Siddharth Nair',
    departmentName: 'Infrastructure & DevOps',
    date: '2026-07-23',
    dayOfWeek: 'Thursday',
    status: 'ASSIGNED',
  },
];

app.get('/api/shifts', (req: Request, res: Response) => {
  res.json({ success: true, shifts: shiftsStore });
});

app.post('/api/shifts', (req: Request, res: Response) => {
  const newShift = {
    id: `sft-${Date.now()}`,
    status: 'ACTIVE',
    assignedEmployeesCount: 0,
    ...req.body,
  };
  shiftsStore.push(newShift);
  res.json({ success: true, shift: newShift, message: 'New Shift schedule created.' });
});

app.post('/api/shifts/assign', (req: Request, res: Response) => {
  const { shiftId, employeeId, employeeName, departmentName, date } = req.body;

  // Conflict Detection Logic: Check if employee already assigned a shift on the same date
  const existingAssignment = shiftAssignmentsStore.find(
    (a) => a.employeeId === employeeId && a.date === date
  );

  let hasConflict = false;
  let conflictReason = '';

  if (existingAssignment) {
    hasConflict = true;
    conflictReason = `Conflict Warning: Employee ${employeeName} is already assigned to ${existingAssignment.shiftName} on ${date}.`;
  }

  const shiftObj = shiftsStore.find((s) => s.id === shiftId);
  const newAssignment = {
    id: `sfa-${Date.now()}`,
    shiftId,
    shiftName: shiftObj ? `${shiftObj.name} (${shiftObj.startTime} - ${shiftObj.endTime})` : 'General Shift',
    employeeId,
    employeeName,
    departmentName: departmentName || 'Software Engineering',
    date: date || new Date().toISOString().substring(0, 10),
    dayOfWeek: new Date(date || Date.now()).toLocaleDateString('en-US', { weekday: 'long' }),
    status: 'ASSIGNED',
    hasConflict,
    conflictReason,
  };

  shiftAssignmentsStore.unshift(newAssignment);
  if (shiftObj) {
    shiftObj.assignedEmployeesCount += 1;
  }

  res.json({
    success: true,
    assignment: newAssignment,
    hasConflict,
    message: hasConflict ? conflictReason : `Shift successfully assigned to ${employeeName}.`,
  });
});

app.get('/api/shifts/calendar', (req: Request, res: Response) => {
  res.json({ success: true, assignments: shiftAssignmentsStore, shifts: shiftsStore });
});

// ===========================================================================
// FEATURE 5: RESOURCE ALLOCATION & UTILIZATION DATABASE & APIs
// ===========================================================================
let resourcesStore: Array<any> = [
  {
    id: 'res-101',
    name: 'Vikram Patel (Senior Full Stack Engineer)',
    code: 'RES-EMP-001',
    type: 'EMPLOYEE',
    category: 'Engineering Human Capital',
    capacityOrQuantity: 100, // 100% capacity
    allocatedCount: 95, // 95% allocated
    utilizationPercentage: 95,
    status: 'ALLOCATED',
    workloadIndicator: 'BALANCED',
    departmentName: 'Software Engineering',
    assignedProjectName: 'StriveNest ERP Core Architecture',
    costPerHourOrMonth: 125000,
  },
  {
    id: 'res-102',
    name: 'Ananya Roy (UI/UX Lead & Frontend Architect)',
    code: 'RES-EMP-002',
    type: 'EMPLOYEE',
    category: 'Design & Frontend Capital',
    capacityOrQuantity: 100,
    allocatedCount: 110, // 110% overallocated!
    utilizationPercentage: 110,
    status: 'OVERALLOCATED',
    workloadIndicator: 'OVERALLOCATED',
    departmentName: 'Product Design',
    assignedProjectName: 'Enterprise UI System & Mobile App',
    costPerHourOrMonth: 140000,
  },
  {
    id: 'res-103',
    name: 'StriveNest ERP Core Development Project',
    code: 'RES-PRJ-001',
    type: 'PROJECT',
    category: 'Active Software Project',
    capacityOrQuantity: 10, // 10 Team members
    allocatedCount: 8,
    utilizationPercentage: 80,
    status: 'ALLOCATED',
    workloadIndicator: 'BALANCED',
    departmentName: 'Software Engineering',
    assignedProjectName: 'StriveNest ERP Core Development',
  },
  {
    id: 'res-104',
    name: 'Executive Boardroom Alpha (Meeting Room)',
    code: 'RES-RM-001',
    type: 'MEETING_ROOM',
    category: 'Physical Facilities',
    capacityOrQuantity: 20, // 20 Seater
    allocatedCount: 12,
    utilizationPercentage: 60,
    status: 'AVAILABLE',
    workloadIndicator: 'UNDERUTILIZED',
    departmentName: 'Executive Operations',
    location: '4th Floor Executive Wing',
  },
  {
    id: 'res-105',
    name: 'Apple MacBook Pro M3 Max Workstations (10 Units)',
    code: 'RES-AST-001',
    type: 'ASSET',
    category: 'High Performance Hardware',
    capacityOrQuantity: 10,
    allocatedCount: 9,
    utilizationPercentage: 90,
    status: 'ALLOCATED',
    workloadIndicator: 'BALANCED',
    departmentName: 'Software Engineering',
  },
  {
    id: 'res-106',
    name: 'GitHub Enterprise & Cloud Run Production Cluster',
    code: 'RES-SVR-001',
    type: 'SERVER',
    category: 'Cloud Infrastructure & Licenses',
    capacityOrQuantity: 100,
    allocatedCount: 75,
    utilizationPercentage: 75,
    status: 'AVAILABLE',
    workloadIndicator: 'BALANCED',
    departmentName: 'DevOps & Infrastructure',
  },
];

let resourceAllocationsStore: Array<any> = [
  {
    id: 'ra-1',
    resourceId: 'res-101',
    resourceName: 'Vikram Patel',
    resourceType: 'EMPLOYEE',
    allocatedToName: 'StriveNest ERP Core Architecture',
    allocatedToType: 'PROJECT',
    allocationPercentage: 95,
    startDate: '2026-06-01',
    endDate: '2026-12-31',
    allocatedBy: 'Rajesh Sharma (CEO)',
    status: 'ACTIVE',
  },
  {
    id: 'ra-2',
    resourceId: 'res-104',
    resourceName: 'Executive Boardroom Alpha',
    resourceType: 'MEETING_ROOM',
    allocatedToName: 'Quarterly Executive Board Review',
    allocatedToType: 'DEPARTMENT',
    allocationPercentage: 60,
    startDate: '2026-07-23',
    endDate: '2026-07-23',
    allocatedBy: 'Kavita Menon (HR)',
    status: 'ACTIVE',
  },
];

app.get('/api/resources', (req: Request, res: Response) => {
  const { type, status, search } = req.query;
  let list = [...resourcesStore];

  if (type && type !== 'ALL') {
    list = list.filter((r) => r.type === type);
  }
  if (status && status !== 'ALL') {
    list = list.filter((r) => r.status === status);
  }
  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    list = list.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.code.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        (r.departmentName && r.departmentName.toLowerCase().includes(q))
    );
  }

  res.json({ success: true, resources: list });
});

app.post('/api/resources/allocate', (req: Request, res: Response) => {
  const { resourceId, allocatedToName, allocatedToType, allocationPercentage, startDate, endDate } = req.body;

  const resource = resourcesStore.find((r) => r.id === resourceId);
  if (resource) {
    const pct = Number(allocationPercentage) || 100;
    resource.allocatedCount = pct;
    resource.utilizationPercentage = pct;

    if (pct > 100) {
      resource.status = 'OVERALLOCATED';
      resource.workloadIndicator = 'OVERALLOCATED';
    } else if (pct >= 80) {
      resource.status = 'ALLOCATED';
      resource.workloadIndicator = 'BALANCED';
    } else {
      resource.status = 'AVAILABLE';
      resource.workloadIndicator = 'UNDERUTILIZED';
    }
  }

  const newAlloc = {
    id: `ra-${Date.now()}`,
    resourceId,
    resourceName: resource ? resource.name : 'Allocated Resource',
    resourceType: resource ? resource.type : 'ASSET',
    allocatedToName: allocatedToName || 'ERP Project Delta',
    allocatedToType: allocatedToType || 'PROJECT',
    allocationPercentage: Number(allocationPercentage) || 100,
    startDate: startDate || new Date().toISOString().substring(0, 10),
    endDate: endDate || '2026-12-31',
    allocatedBy: 'Super Admin Evaluator',
    status: 'ACTIVE',
  };

  resourceAllocationsStore.unshift(newAlloc);
  res.json({ success: true, allocation: newAlloc, resource, message: 'Resource allocated successfully.' });
});

let smtpSettingsStore = {
  host: process.env.SMTP_HOST || 'smtp.strivenest.com',
  port: Number(process.env.SMTP_PORT) || 587,
  username: process.env.SMTP_USERNAME || 'notifications@strivenest.com',
  password: process.env.SMTP_PASSWORD || '••••••••••••••••',
  tls: process.env.SMTP_TLS !== 'false',
  fromEmail: process.env.FROM_EMAIL || 'no-reply@strivenest.com',
  companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200',
  companyName: 'StriveNest Technologies Pvt Ltd',
  enabled: true,
};

app.get('/api/email/settings', (req: Request, res: Response) => {
  res.json({ success: true, settings: smtpSettingsStore });
});

app.post('/api/email/settings', (req: Request, res: Response) => {
  smtpSettingsStore = { ...smtpSettingsStore, ...req.body };
  res.json({ success: true, settings: smtpSettingsStore, message: 'SMTP settings updated successfully.' });
});

app.post('/api/email/test-connection', (req: Request, res: Response) => {
  res.json({ success: true, message: `SMTP Connection test to ${smtpSettingsStore.host}:${smtpSettingsStore.port} succeeded (TLS Active).` });
});

app.get('/api/email/history', (req: Request, res: Response) => {
  res.json({ success: true, emailLogs: emailLogsStore });
});

app.post('/api/email/send', (req: Request, res: Response) => {
  const { recipientEmail, recipientName, subject, templateType, actionDetails, customMessage } = req.body;
  const now = new Date();
  const dateStr = now.toISOString().substring(0, 10);
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  const htmlBody = `<div style="font-family: Arial, sans-serif; padding: 20px; color: #1e293b; background: #ffffff;">
    <div style="border-bottom: 3px solid #2563eb; padding-bottom: 12px; margin-bottom: 16px;">
      <h2 style="color: #1e3a8a; margin: 0; font-size: 20px;">STRIVENEST TECHNOLOGIES ERP</h2>
      <span style="font-size: 11px; color: #64748b; font-weight: bold;">OFFICIAL ENTERPRISE NOTIFICATION</span>
    </div>
    <p style="font-size: 14px;">Dear <b>${recipientName || 'Valued Recipient'}</b>,</p>
    <p style="font-size: 13px; line-height: 1.5;">${customMessage || actionDetails || 'You have received an automated alert notification regarding your StriveNest ERP account activities.'}</p>
    <div style="background: #f8fafc; padding: 14px; border-left: 4px solid #2563eb; border-radius: 6px; margin: 16px 0; font-size: 12px;">
      <b>Notification Alert Type:</b> ${templateType || 'GENERAL_ALERT'}<br/>
      <b>Action Details:</b> ${actionDetails || subject}<br/>
      <b>Timestamp:</b> ${dateStr} ${timeStr}<br/>
      <b>System Reference:</b> SN-EML-${Math.floor(100000 + Math.random() * 900000)}
    </div>
    <p style="font-size: 12px; color: #475569;">If you require technical assistance, please contact the IT Service Desk.</p>
    <div style="border-top: 1px solid #e2e8f0; padding-top: 12px; margin-top: 24px; font-size: 11px; color: #94a3b8;">
      StriveNest Technologies Pvt Ltd • IT Park Sector 62 • Support: <a href="mailto:support@strivenest.com" style="color: #2563eb;">support@strivenest.com</a>
    </div>
  </div>`;

  const newLog = {
    id: `eml-${Date.now()}`,
    recipientEmail: recipientEmail || 'employee@strivenest.com',
    recipientName: recipientName || 'StriveNest User',
    subject: subject || 'StriveNest Enterprise ERP Automated Alert',
    templateType: templateType || 'COMPANY_ANNOUNCEMENT',
    status: 'SENT',
    sentAt: `${dateStr} ${timeStr}`,
    date: dateStr,
    time: timeStr,
    actionDetails: actionDetails || subject || 'Automated Email Alert Dispatched',
    htmlBody,
    retryCount: 0,
  };

  emailLogsStore.unshift(newLog);

  // Trigger Notification, Activity Timeline, and Audit Log
  notifications.unshift({
    id: `notif-${Date.now()}`,
    title: `Email Alert Dispatched: ${newLog.subject}`,
    message: `Sent to ${newLog.recipientEmail} (${newLog.recipientName})`,
    timestamp: `${dateStr} ${timeStr}`,
    category: 'INVOICE' as const,
    read: false,
    targetRole: 'SUPER_ADMIN' as const,
  });

  activityTimelineStore.unshift({
    id: `act-${Date.now()}`,
    timestamp: now.toISOString(),
    date: dateStr,
    time: timeStr,
    userId: 'usr-1',
    userName: 'Rajesh Sharma',
    userRole: 'SUPER_ADMIN',
    module: 'EMAIL_ALERT',
    action: 'SMTP Email Sent',
    description: `Dispatched ${newLog.templateType} to ${newLog.recipientEmail}`,
    status: 'SUCCESS',
    colorBadge: 'bg-indigo-500',
    departmentName: 'Executive Management',
  });

  res.json({ success: true, emailLog: newLog, message: `Email alert successfully sent to ${newLog.recipientEmail}` });
});

app.post('/api/resources/assign', (req: Request, res: Response) => {
  const { resourceId, allocatedToName, allocatedToType, allocationPercentage, startDate, endDate } = req.body;

  const resource = resourcesStore.find((r) => r.id === resourceId);
  if (resource) {
    const pct = Number(allocationPercentage) || 100;
    resource.allocatedCount = pct;
    resource.utilizationPercentage = pct;

    if (pct > 100) {
      resource.status = 'OVERALLOCATED';
      resource.workloadIndicator = 'OVERALLOCATED';
    } else if (pct >= 80) {
      resource.status = 'ALLOCATED';
      resource.workloadIndicator = 'BALANCED';
    } else {
      resource.status = 'AVAILABLE';
      resource.workloadIndicator = 'UNDERUTILIZED';
    }
  }

  const newAlloc = {
    id: `ra-${Date.now()}`,
    resourceId,
    resourceName: resource ? resource.name : 'Allocated Resource',
    resourceType: resource ? resource.type : 'ASSET',
    allocatedToName: allocatedToName || 'ERP Project Delta',
    allocatedToType: allocatedToType || 'PROJECT',
    allocationPercentage: Number(allocationPercentage) || 100,
    startDate: startDate || new Date().toISOString().substring(0, 10),
    endDate: endDate || '2026-12-31',
    allocatedBy: 'Super Admin Evaluator',
    status: 'ACTIVE',
  };

  resourceAllocationsStore.unshift(newAlloc);
  res.json({ success: true, allocation: newAlloc, resource, message: 'Resource allocated successfully.' });
});

app.get('/api/activity', (req: Request, res: Response) => {
  res.json({ success: true, timeline: activityTimelineStore });
});

app.get('/api/activity/export', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: activityTimelineStore,
    csvContent: `Date,Time,User,Role,Module,Action,Description\n` +
      activityTimelineStore.map(a => `"${a.date}","${a.time}","${a.userName}","${a.userRole}","${a.module}","${a.action}","${a.description}"`).join('\n'),
    message: 'Activity timeline exported successfully.',
  });
});

app.get('/api/resources/report', (req: Request, res: Response) => {
  const overallocatedCount = resourcesStore.filter((r) => r.workloadIndicator === 'OVERALLOCATED').length;
  const balancedCount = resourcesStore.filter((r) => r.workloadIndicator === 'BALANCED').length;
  const underutilizedCount = resourcesStore.filter((r) => r.workloadIndicator === 'UNDERUTILIZED').length;

  res.json({
    success: true,
    summary: {
      totalResourcesCount: resourcesStore.length,
      overallocatedCount,
      balancedCount,
      underutilizedCount,
      averageUtilization: 85.2,
    },
    resources: resourcesStore,
    allocations: resourceAllocationsStore,
  });
});

// ---------------------------------------------------------------------------
// VITE MIDDLEWARE SETUP
// ---------------------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`StriveNest ERP Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
