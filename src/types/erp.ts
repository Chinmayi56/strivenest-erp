export type UserRole = 'SUPER_ADMIN' | 'SUB_ADMIN' | 'EMPLOYEE';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  employeeId?: string;
  departmentId?: string;
  departmentName?: string;
  designation?: string;
  avatar?: string;
  phone?: string;
  joiningDate?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE';
}

export interface Employee {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  role: UserRole;
  departmentId: string;
  departmentName: string;
  designation: string;
  phone: string;
  joiningDate: string;
  status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE';
  salary: number;
  bankAccount?: string;
  panNumber?: string;
  performanceScore?: number;
  avatar?: string;
}

export interface SubAdmin {
  id: string;
  name: string;
  email: string;
  departmentId: string;
  departmentName: string;
  assignedPermissions: string[];
  status: 'ACTIVE' | 'INACTIVE';
  managedEmployeesCount: number;
  phone: string;
  joiningDate: string;
  avatar?: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  departmentHead: string;
  headEmail: string;
  employeeCount: number;
  activeProjectsCount: number;
  budget: number;
  status: 'ACTIVE' | 'INACTIVE';
  description: string;
}

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  gstin: string;
  address: string;
  totalBilled: number;
  pendingPayment: number;
  activeProjectsCount: number;
  status: 'ACTIVE' | 'INACTIVE';
  avatar?: string;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  dueDate: string;
  completed: boolean;
  amount?: number;
}

export interface Project {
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
  milestones: ProjectMilestone[];
  description: string;
}

export interface Task {
  id: string;
  code: string;
  title: string;
  projectId: string;
  projectName: string;
  assigneeId: string;
  assigneeName: string;
  assigneeAvatar?: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: 'TODO' | 'IN_PROGRESS' | 'REVIEW' | 'COMPLETED';
  dueDate: string;
  estimatedHours: number;
  loggedHours: number;
  description: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  checkIn: string;
  checkOut?: string;
  hoursWorked?: number;
  status: 'PRESENT' | 'LATE' | 'HALF_DAY' | 'ABSENT' | 'ON_LEAVE';
  lateByMinutes?: number;
  earlyLogoutMinutes?: number;
  location?: string;
  ipAddress?: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: 'CASUAL' | 'SICK' | 'EARNED' | 'MATERNITY' | 'UNPAID';
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  appliedOn: string;
  approvedBy?: string;
  rejectionReason?: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  month: string; // e.g. "2026-07"
  basicSalary: number;
  hra: number;
  allowances: number;
  bonus: number;
  grossSalary: number;
  pfDeduction: number;
  tdsDeduction: number;
  otherDeductions: number;
  netSalary: number;
  status: 'DRAFT' | 'PROCESSED' | 'PAID';
  paidOn?: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientId: string;
  clientName: string;
  clientGstin: string;
  clientAddress: string;
  issueDate: string;
  dueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  gstRate: number; // 18 for 18%
  cgstAmount: number; // 9%
  sgstAmount: number; // 9%
  igstAmount: number; // or 18% if inter-state
  totalGst: number;
  totalAmount: number;
  status: 'DRAFT' | 'SENT' | 'PAID' | 'OVERDUE' | 'CANCELLED';
  paymentDate?: string;
  paymentMethod?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  category: 'ATTENDANCE' | 'PROJECT' | 'LEAVE' | 'INVOICE' | 'SYSTEM' | 'MEETING';
  read: boolean;
  targetRole?: UserRole;
  link?: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  category: 'POLICY' | 'CONTRACT' | 'INVOICE_DOC' | 'PROJECT_SPEC' | 'PERSONAL' | 'HR' | 'TAX';
  fileSize: string;
  uploadedBy: string;
  uploadedDate?: string;
  fileType: string;
  downloadUrl?: string;
}

export interface MeetingItem {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  attendees: string[];
  location: string;
  link?: string;
  organizer: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  role: UserRole;
  action: string;
  module: string;
  ipAddress: string;
  details: string;
}

export interface AuditLog {
  id: string;
  timestamp?: string;
  date?: string;
  time?: string;
  userName?: string;
  actor?: string;
  role: UserRole | string;
  action?: string;
  actionType?: 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'EXPORTS';
  category?: string;
  resource?: string;
  oldValue?: string;
  newValue?: string;
  ipAddress?: string;
  device?: string;
  browser?: string;
  status?: string;
  details?: string;
}

export interface DailyWorkReport {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  tasksCompleted: string;
  hoursWorked: number;
  blockers?: string;
  submittedAt: string;
  status: 'SUBMITTED' | 'REVIEWED';
}

export interface TenantSettings {
  companyName: string;
  companyAddress: string;
  companyPhone: string;
  companyEmail: string;
  companyGstin: string;
  currencySymbol: string;
  themePreset: 'BLUE_CORPORATE' | 'DARK_EXECUTIVE' | 'SLATE_MODERN' | 'EMERALD_PRO';
  mode: 'light' | 'dark';
  sessionTimeoutMinutes: number;
  enableAutoGst: boolean;
  enableGeoAttendance: boolean;
  mfaRequired: boolean;
}

export interface DashboardSuperAdminData {
  totalEmployees: number;
  totalSubAdmins: number;
  totalClients: number;
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  totalRevenue: number;
  monthlyRevenue: number;
  pendingPayments: number;
  gstCollected: number;
  attendancePresentToday: number;
  attendanceTotalCount: number;
  pendingLeavesCount: number;
  departmentStats: { name: string; count: number; budget: number }[];
  revenueMonthlyChart: { month: string; revenue: number; gst: number }[];
  recentActivities: ActivityLog[];
}

export interface DashboardSubAdminData {
  departmentName: string;
  departmentEmployees: number;
  departmentProjectsCount: number;
  attendancePresentCount: number;
  pendingLeavesCount: number;
  tasksCompletedCount: number;
  tasksPendingCount: number;
  teamPerformanceScore: number;
  assignedProjects: Project[];
  recentActivities: ActivityLog[];
}

export interface DashboardEmployeeData {
  welcomeName: string;
  employeeId: string;
  designation: string;
  departmentName: string;
  todayCheckIn?: string;
  todayCheckOut?: string;
  todayHoursWorked?: number;
  attendanceStatus: 'NOT_CHECKED_IN' | 'PRESENT' | 'ON_LEAVE';
  leaveBalances: { casual: number; sick: number; earned: number };
  pendingTasksCount: number;
  assignedProjectsCount: number;
  upcomingDeadlines: Task[];
  upcomingMeetings: MeetingItem[];
  latestPayslipMonth?: string;
}

export interface EmailLog {
  id: string;
  recipientEmail: string;
  recipientName: string;
  subject: string;
  templateType:
    | 'NEW_EMPLOYEE_REGISTRATION'
    | 'EMPLOYEE_APPROVAL'
    | 'EMPLOYEE_REJECTION'
    | 'NEW_PROJECT_ASSIGNMENT'
    | 'PROJECT_DEADLINE_REMINDER'
    | 'UPCOMING_MEETING_REMINDER'
    | 'ATTENDANCE_MISSING_ALERT'
    | 'LATE_LOGIN_ALERT'
    | 'LEAVE_APPLICATION_SUBMITTED'
    | 'LEAVE_APPROVED'
    | 'LEAVE_REJECTED'
    | 'CLIENT_INVOICE_GENERATED'
    | 'INVOICE_DUE_REMINDER'
    | 'INVOICE_PAYMENT_RECEIVED'
    | 'GST_FILING_REMINDER'
    | 'PASSWORD_RESET'
    | 'WELCOME_EMAIL'
    | 'COMPANY_ANNOUNCEMENT'
    | 'DOCUMENT_UPLOADED'
    | 'DAILY_ATTENDANCE_SUMMARY'
    | 'WEEKLY_PERFORMANCE_SUMMARY'
    | 'MONTHLY_REPORT';
  status: 'PENDING' | 'SENT' | 'FAILED';
  sentAt: string;
  date: string;
  time: string;
  actionDetails: string;
  htmlBody?: string;
  errorMessage?: string;
  retryCount: number;
}

export interface TimelineItem {
  id: string;
  timestamp: string;
  date: string;
  time: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  userAvatar?: string;
  module:
    | 'EMPLOYEE'
    | 'PROJECT'
    | 'TASK'
    | 'ATTENDANCE'
    | 'LEAVE'
    | 'INVOICE'
    | 'DOCUMENT'
    | 'SHIFT'
    | 'RESOURCE'
    | 'MEETING'
    | 'SYSTEM'
    | 'DEPARTMENT';
  action: string;
  description: string;
  status: 'SUCCESS' | 'INFO' | 'WARNING' | 'DANGER';
  colorBadge: string;
  departmentId?: string;
  departmentName?: string;
}

export interface Shift {
  id: string;
  name: 'Morning Shift' | 'General Shift' | 'Evening Shift' | 'Night Shift' | 'Weekend Shift' | 'Custom Shift' | string;
  type: 'MORNING' | 'GENERAL' | 'EVENING' | 'NIGHT' | 'WEEKEND' | 'CUSTOM';
  startTime: string; // e.g. "09:00"
  endTime: string; // e.g. "18:00"
  breakDurationMinutes: number; // e.g. 60
  workingHours: number; // e.g. 8
  assignedEmployeesCount: number;
  departmentId?: string;
  departmentName?: string;
  supervisorName: string;
  status: 'ACTIVE' | 'INACTIVE';
  description?: string;
}

export interface ShiftAssignment {
  id: string;
  shiftId: string;
  shiftName: string;
  employeeId: string;
  employeeName: string;
  employeeAvatar?: string;
  departmentName: string;
  date: string; // "YYYY-MM-DD"
  dayOfWeek?: string;
  status: 'ASSIGNED' | 'COMPLETED' | 'SWAPPED' | 'OFF';
  hasConflict?: boolean;
  conflictReason?: string;
}

export interface ResourceItem {
  id: string;
  name: string;
  code: string;
  type:
    | 'EMPLOYEE'
    | 'PROJECT'
    | 'DEPARTMENT'
    | 'ASSET'
    | 'MEETING_ROOM'
    | 'EQUIPMENT'
    | 'SOFTWARE_LICENSE'
    | 'SERVER';
  category: string;
  capacityOrQuantity: number;
  allocatedCount: number;
  utilizationPercentage: number;
  status: 'AVAILABLE' | 'ALLOCATED' | 'OVERALLOCATED' | 'MAINTENANCE';
  workloadIndicator: 'OVERALLOCATED' | 'BALANCED' | 'UNDERUTILIZED';
  departmentName?: string;
  assignedProjectName?: string;
  location?: string;
  costPerHourOrMonth?: number;
}

export interface ResourceAllocation {
  id: string;
  resourceId: string;
  resourceName: string;
  resourceType: ResourceItem['type'];
  allocatedToName: string;
  allocatedToType: 'PROJECT' | 'EMPLOYEE' | 'DEPARTMENT';
  allocationPercentage: number; // 0 to 100
  startDate: string;
  endDate: string;
  allocatedBy: string;
  status: 'ACTIVE' | 'COMPLETED' | 'RELEASED';
}

export interface BulkActionPayload {
  action:
    | 'DELETE'
    | 'EXPORT'
    | 'ASSIGN'
    | 'CHANGE_DEPARTMENT'
    | 'CHANGE_STATUS'
    | 'EMAIL'
    | 'ARCHIVE'
    | 'RESTORE'
    | 'DOWNLOAD'
    | 'PRINT'
    | 'APPROVE'
    | 'REJECT';
  targetModule:
    | 'Employees'
    | 'Projects'
    | 'Departments'
    | 'Clients'
    | 'Invoices'
    | 'Documents'
    | 'Tasks'
    | 'Leaves'
    | 'Notifications'
    | 'Users';
  selectedIds: string[];
  metadata?: Record<string, any>;
}

