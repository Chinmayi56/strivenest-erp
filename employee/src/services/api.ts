import {
  User,
  Employee,
  SubAdmin,
  Department,
  Client,
  Project,
  Task,
  AttendanceRecord,
  LeaveRequest,
  PayrollRecord,
  Invoice,
  NotificationItem,
  DocumentItem,
  ActivityLog,
  AuditLog,
  DailyWorkReport,
  TenantSettings,
  DashboardSuperAdminData,
  DashboardSubAdminData,
  DashboardEmployeeData,
  EmailLog,
  TimelineItem,
  Shift,
  ShiftAssignment,
  ResourceItem,
  ResourceAllocation,
  BulkActionPayload,
} from '../types/erp';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const token = localStorage.getItem('strivenest_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options?.headers as Record<string, string>),
  };

  const response = await fetch(url, { ...options, headers });
  const data = await response.json();

  if (!response.ok || data.success === false) {
    throw new Error(data.message || `API Error on ${url}`);
  }

  return data;
}

export const api = {
  // Auth
  login: (credentials: { email: string; password: string; portalRole?: string }) =>
    request<{ success: boolean; token: string; user: User; redirectPath: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  getCurrentUser: () => request<{ success: boolean; user: User }>('/api/auth/me'),

  resetPassword: (email: string) =>
    request<{ success: boolean; message: string }>('/api/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  // Dashboards
  getSuperAdminDashboard: () => request<{ success: boolean; data: DashboardSuperAdminData }>('/api/dashboard/superadmin'),
  getSubAdminDashboard: () => request<{ success: boolean; data: DashboardSubAdminData }>('/api/dashboard/subadmin'),
  getEmployeeDashboard: () => request<{ success: boolean; data: DashboardEmployeeData }>('/api/dashboard/employee'),

  // Employees
  getEmployees: () => request<{ success: boolean; employees: Employee[] }>('/api/employees'),
  createEmployee: (data: Partial<Employee>) =>
    request<{ success: boolean; employee: Employee; message: string }>('/api/employees', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateEmployee: (id: string, data: Partial<Employee>) =>
    request<{ success: boolean; employee: Employee }>('/api/employees/' + id, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteEmployee: (id: string) =>
    request<{ success: boolean; message: string }>('/api/employees/' + id, { method: 'DELETE' }),

  // SubAdmins
  getSubAdmins: () => request<{ success: boolean; subAdmins: SubAdmin[] }>('/api/subadmins'),
  createSubAdmin: (data: Partial<SubAdmin>) =>
    request<{ success: boolean; subAdmin: SubAdmin; message: string }>('/api/subadmins', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Departments
  getDepartments: () => request<{ success: boolean; departments: Department[] }>('/api/departments'),
  createDepartment: (data: Partial<Department>) =>
    request<{ success: boolean; department: Department }>('/api/departments', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Clients
  getClients: () => request<{ success: boolean; clients: Client[] }>('/api/clients'),
  createClient: (data: Partial<Client>) =>
    request<{ success: boolean; client: Client }>('/api/clients', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Projects
  getProjects: () => request<{ success: boolean; projects: Project[] }>('/api/projects'),
  createProject: (data: Partial<Project>) =>
    request<{ success: boolean; project: Project }>('/api/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Tasks
  getTasks: () => request<{ success: boolean; tasks: Task[] }>('/api/tasks'),
  createTask: (data: Partial<Task>) =>
    request<{ success: boolean; task: Task }>('/api/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateTaskStatus: (id: string, status: string) =>
    request<{ success: boolean; task: Task }>('/api/tasks/' + id + '/status', {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  // Attendance
  getAttendance: () => request<{ success: boolean; attendance: AttendanceRecord[] }>('/api/attendance'),
  checkIn: (employeeId?: string, employeeName?: string) =>
    request<{ success: boolean; attendance: AttendanceRecord; message: string }>('/api/attendance/check-in', {
      method: 'POST',
      body: JSON.stringify({ employeeId, employeeName }),
    }),
  checkOut: (employeeId?: string) =>
    request<{ success: boolean; attendance: AttendanceRecord; message: string }>('/api/attendance/check-out', {
      method: 'POST',
      body: JSON.stringify({ employeeId }),
    }),

  // Leaves
  getLeaves: () => request<{ success: boolean; leaves: LeaveRequest[] }>('/api/leaves'),
  applyLeave: (data: Partial<LeaveRequest>) =>
    request<{ success: boolean; leave: LeaveRequest; message: string }>('/api/leaves', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateLeaveStatus: (id: string, status: 'APPROVED' | 'REJECTED', approvedBy?: string, rejectionReason?: string) =>
    request<{ success: boolean; leave: LeaveRequest; message: string }>('/api/leaves/' + id + '/status', {
      method: 'PATCH',
      body: JSON.stringify({ status, approvedBy, rejectionReason }),
    }),

  // Payroll
  getPayroll: () => request<{ success: boolean; payroll: PayrollRecord[] }>('/api/payroll'),
  generatePayroll: (data: Partial<PayrollRecord>) =>
    request<{ success: boolean; payroll: PayrollRecord; message: string }>('/api/payroll/generate', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Invoices & GST
  getInvoices: () => request<{ success: boolean; invoices: Invoice[] }>('/api/invoices'),
  createInvoice: (data: Partial<Invoice>) =>
    request<{ success: boolean; invoice: Invoice; message: string }>('/api/invoices', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Daily Work Reports
  getDailyReports: () => request<{ success: boolean; reports: DailyWorkReport[] }>('/api/daily-reports'),
  submitDailyReport: (data: Partial<DailyWorkReport>) =>
    request<{ success: boolean; report: DailyWorkReport; message: string }>('/api/daily-reports', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Notifications
  getNotifications: () => request<{ success: boolean; notifications: NotificationItem[] }>('/api/notifications'),
  markAllNotificationsRead: () => request<{ success: boolean; message: string }>('/api/notifications/read-all', { method: 'PATCH' }),

  // Documents
  getDocuments: () => request<{ success: boolean; documents: DocumentItem[] }>('/api/documents'),
  uploadDocument: (data: Partial<DocumentItem>) =>
    request<{ success: boolean; document: DocumentItem; message: string }>('/api/documents', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Settings & Logs
  getSettings: () => request<{ success: boolean; settings: TenantSettings }>('/api/settings'),
  updateSettings: (data: Partial<TenantSettings>) =>
    request<{ success: boolean; settings: TenantSettings; message: string }>('/api/settings', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getTheme: () => request<{ success: boolean; mode: 'light' | 'dark' }>('/api/settings/theme'),
  updateTheme: (mode: 'light' | 'dark') =>
    request<{ success: boolean; mode: 'light' | 'dark'; message: string }>('/api/settings/theme', {
      method: 'PUT',
      body: JSON.stringify({ mode }),
    }),
  getActivityLogs: () => request<{ success: boolean; activityLogs: ActivityLog[] }>('/api/activity-logs'),
  getAuditLogs: () => request<{ success: boolean; auditLogs: AuditLog[] }>('/api/audit-logs'),
  createAuditLog: (log: Partial<AuditLog>) =>
    request<{ success: boolean; auditLog: AuditLog }>('/api/audit-logs', {
      method: 'POST',
      body: JSON.stringify(log),
    }),

  // Employee Break Management
  startBreak: (employeeId?: string) =>
    request<{ success: boolean; startTime: string; message: string }>('/api/attendance/start-break', {
      method: 'POST',
      body: JSON.stringify({ employeeId }),
    }),
  endBreak: (employeeId?: string) =>
    request<{ success: boolean; endTime: string; duration: string; message: string }>('/api/attendance/end-break', {
      method: 'POST',
      body: JSON.stringify({ employeeId }),
    }),
  getBreakHistory: (employeeId?: string) =>
    request<{ success: boolean; breakLogs: any[] }>('/api/attendance/break-history' + (employeeId ? `?employeeId=${employeeId}` : '')),

  // Email System
  getEmailLogs: (status?: string, search?: string) => {
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    if (search) params.append('search', search);
    return request<{ success: boolean; emailLogs: EmailLog[] }>(`/api/emails/history?${params.toString()}`);
  },
  sendEmail: (data: Partial<EmailLog> & { customMessage?: string }) =>
    request<{ success: boolean; emailLog: EmailLog; message: string }>('/api/emails/send', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  retryEmail: (id: string) =>
    request<{ success: boolean; emailLog: EmailLog; message: string }>(`/api/emails/retry/${id}`, {
      method: 'POST',
    }),

  // Bulk Actions
  performBulkAction: (payload: BulkActionPayload) =>
    request<{ success: boolean; count: number; message: string }>('/api/bulk-action', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Activity Timeline
  getActivityTimeline: (params?: { role?: string; module?: string; search?: string; timeframe?: string }) => {
    const p = new URLSearchParams();
    if (params?.role) p.append('role', params.role);
    if (params?.module) p.append('module', params.module);
    if (params?.search) p.append('search', params.search);
    if (params?.timeframe) p.append('timeframe', params.timeframe);
    return request<{ success: boolean; timeline: TimelineItem[] }>(`/api/activity-timeline?${p.toString()}`);
  },
  createTimelineItem: (item: Partial<TimelineItem>) =>
    request<{ success: boolean; timelineItem: TimelineItem }>('/api/activity-timeline', {
      method: 'POST',
      body: JSON.stringify(item),
    }),

  // Shift Management
  getShifts: () => request<{ success: boolean; shifts: Shift[] }>('/api/shifts'),
  createShift: (data: Partial<Shift>) =>
    request<{ success: boolean; shift: Shift; message: string }>('/api/shifts', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  assignShift: (data: { shiftId: string; employeeId: string; employeeName: string; departmentName?: string; date?: string }) =>
    request<{ success: boolean; assignment: ShiftAssignment; hasConflict: boolean; message: string }>('/api/shifts/assign', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getShiftCalendar: () =>
    request<{ success: boolean; assignments: ShiftAssignment[]; shifts: Shift[] }>('/api/shifts/calendar'),

  // Resource Allocation
  getResources: (params?: { type?: string; status?: string; search?: string }) => {
    const p = new URLSearchParams();
    if (params?.type) p.append('type', params.type);
    if (params?.status) p.append('status', params.status);
    if (params?.search) p.append('search', params.search);
    return request<{ success: boolean; resources: ResourceItem[] }>(`/api/resources?${p.toString()}`);
  },
  allocateResource: (data: Partial<ResourceAllocation>) =>
    request<{ success: boolean; allocation: ResourceAllocation; resource: ResourceItem; message: string }>('/api/resources/allocate', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getResourceReport: () =>
    request<{
      success: boolean;
      summary: { totalResourcesCount: number; overallocatedCount: number; balancedCount: number; underutilizedCount: number; averageUtilization: number };
      resources: ResourceItem[];
      allocations: ResourceAllocation[];
    }>('/api/resources/report'),
};
