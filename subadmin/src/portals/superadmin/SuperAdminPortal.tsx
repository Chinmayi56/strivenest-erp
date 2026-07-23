import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Header } from '../../components/common/Header';
import { Sidebar } from '../../components/common/Sidebar';
import { PortalBanner } from '../../components/common/PortalBanner';
import { FooterInfo } from '../../components/common/FooterInfo';
import {
  SuperAdminExecutiveDashboardView,
  SuperAdminMyDashboardView,
} from '../../components/modules/Dashboards';
import {
  EmployeesModule,
  SubAdminsModule,
  PerformanceReviewsModule,
} from '../../components/modules/WorkforceModules';
import {
  DepartmentsModule,
  ClientsModule,
  ProjectsModule,
  TasksModule,
} from '../../components/modules/BusinessModules';
import {
  AttendanceModule,
  LeavesModule,
  PayrollModule,
  InvoicesModule,
} from '../../components/modules/OperationsFinanceModules';
import {
  CalendarModule,
  DocumentsModule,
  CompanySettingsModule,
  RoleManagementModule,
  ActivityLogsModule,
  AuditLogsModule,
  BackupRestoreModule,
  NotificationsModule,
  ReportsAnalyticsModule,
  ProfileModule,
} from '../../components/modules/WorkspaceModules';
import { EmailNotificationModule } from '../../components/modules/EmailNotificationModule';
import { ActivityTimelineModule } from '../../components/modules/ActivityTimelineModule';
import { SmartShiftModule } from '../../components/modules/SmartShiftModule';
import { ResourceAllocationModule } from '../../components/modules/ResourceAllocationModule';

export const SuperAdminPortal: React.FC = () => {
  const { user } = useAuth();
  const [activeModule, setActiveModule] = useState('executive_dashboard');
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('strivenest_favorites');
      return saved ? JSON.parse(saved) : ['executive_dashboard', 'projects', 'employees'];
    } catch {
      return ['executive_dashboard', 'projects', 'employees'];
    }
  });

  const toggleFavorite = (modId: string) => {
    const updated = favorites.includes(modId)
      ? favorites.filter((id) => id !== modId)
      : [...favorites, modId];
    setFavorites(updated);
    localStorage.setItem('strivenest_favorites', JSON.stringify(updated));
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeModule]);

  // Data State
  const [dashData, setDashData] = useState<any>(null);
  const [employees, setEmployees] = useState<any[]>([]);
  const [subAdmins, setSubAdmins] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<any[]>([]);
  const [leaves, setLeaves] = useState<any[]>([]);
  const [payroll, setPayroll] = useState<any[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);
  const [activityLogs, setActivityLogs] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    try {
      const [
        dRes,
        eRes,
        saRes,
        deptRes,
        cRes,
        pRes,
        tRes,
        attRes,
        lvRes,
        payRes,
        invRes,
        docRes,
        actRes,
        audRes,
      ] = await Promise.all([
        api.getSuperAdminDashboard(),
        api.getEmployees(),
        api.getSubAdmins(),
        api.getDepartments(),
        api.getClients(),
        api.getProjects(),
        api.getTasks(),
        api.getAttendance(),
        api.getLeaves(),
        api.getPayroll(),
        api.getInvoices(),
        api.getDocuments(),
        api.getActivityLogs(),
        api.getAuditLogs(),
      ]);

      setDashData(dRes.data);
      setEmployees(eRes.employees);
      setSubAdmins(saRes.subAdmins);
      setDepartments(deptRes.departments);
      setClients(cRes.clients);
      setProjects(pRes.projects);
      setTasks(tRes.tasks);
      setAttendance(attRes.attendance);
      setLeaves(lvRes.leaves);
      setPayroll(payRes.payroll);
      setInvoices(invRes.invoices);
      setDocuments(docRes.documents);
      setActivityLogs(actRes.activityLogs);
      setAuditLogs(audRes.auditLogs);
    } catch (err) {
      console.error('Failed loading Super Admin data:', err);
    }
  };

  const handleAddEmployee = async (data: any) => {
    const res = await api.createEmployee(data);
    setEmployees([res.employee, ...employees]);
  };

  const handleDeleteEmployee = async (id: string) => {
    await api.deleteEmployee(id);
    setEmployees(employees.filter((e) => e.id !== id));
  };

  const handleCreateInvoice = async (data: any) => {
    const res = await api.createInvoice(data);
    setInvoices([res.invoice, ...invoices]);
  };

  const handleCheckIn = async () => {
    const res = await api.checkIn();
    setAttendance([res.attendance, ...attendance]);
  };

  const handleCheckOut = async () => {
    const res = await api.checkOut();
    setAttendance(attendance.map((a) => (a.id === res.attendance.id ? res.attendance : a)));
  };

  const handleApplyLeave = async (data: any) => {
    const res = await api.applyLeave(data);
    setLeaves([res.leave, ...leaves]);
  };

  const handleUpdateLeaveStatus = async (id: string, status: 'APPROVED' | 'REJECTED') => {
    const res = await api.updateLeaveStatus(id, status, user?.name);
    setLeaves(leaves.map((l) => (l.id === id ? res.leave : l)));
  };

  const handleUpdateTaskStatus = async (id: string, status: string) => {
    const res = await api.updateTaskStatus(id, status);
    setTasks(tasks.map((t) => (t.id === id ? res.task : t)));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col font-sans transition-colors">
      <PortalBanner />
      <Header
        title="Super Admin Control Portal"
        subtitle="Executive Board & Systems Governance"
        activeModule={activeModule}
        onNavigate={setActiveModule}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />

      <div className="flex flex-1">
        <Sidebar
          activeModule={activeModule}
          onSelectModule={setActiveModule}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />

        <main className="flex-1 p-6 overflow-y-auto max-w-7xl mx-auto w-full">
          {activeModule === 'executive_dashboard' && dashData && (
            <SuperAdminExecutiveDashboardView data={dashData} onNavigate={setActiveModule} />
          )}

          {activeModule === 'my_dashboard' && (
            <SuperAdminMyDashboardView user={user} onNavigate={setActiveModule} />
          )}

          {activeModule === 'employees' && (
            <EmployeesModule
              employees={employees}
              onAddEmployee={handleAddEmployee}
              onDeleteEmployee={handleDeleteEmployee}
            />
          )}

          {activeModule === 'performance_reviews' && (
            <PerformanceReviewsModule />
          )}

          {activeModule === 'subadmins' && (
            <SubAdminsModule subAdmins={subAdmins} onAddSubAdmin={() => {}} />
          )}

          {activeModule === 'departments' && (
            <DepartmentsModule departments={departments} onAddDepartment={() => {}} />
          )}

          {activeModule === 'clients' && <ClientsModule clients={clients} />}

          {activeModule === 'projects' && <ProjectsModule projects={projects} />}

          {activeModule === 'tasks' && (
            <TasksModule tasks={tasks} onUpdateStatus={handleUpdateTaskStatus} />
          )}

          {activeModule === 'attendance' && (
            <AttendanceModule
              records={attendance}
              onCheckIn={handleCheckIn}
              onCheckOut={handleCheckOut}
            />
          )}

          {activeModule === 'leaves' && (
            <LeavesModule
              leaves={leaves}
              onApplyLeave={handleApplyLeave}
              onUpdateStatus={handleUpdateLeaveStatus}
            />
          )}

          {activeModule === 'payroll' && (
            <PayrollModule payroll={payroll} onGenerate={() => {}} />
          )}

          {activeModule === 'invoices' && (
            <InvoicesModule invoices={invoices} onCreateInvoice={handleCreateInvoice} />
          )}

          {activeModule === 'calendar' && <CalendarModule />}

          {activeModule === 'documents' && (
            <DocumentsModule documents={documents} onUpload={() => {}} />
          )}

          {activeModule === 'settings' && <CompanySettingsModule />}

          {activeModule === 'roles' && <RoleManagementModule />}

          {activeModule === 'activity_logs' && (
            <ActivityLogsModule activityLogs={activityLogs} auditLogs={auditLogs} />
          )}

          {activeModule === 'audit_logs' && (
            <AuditLogsModule auditLogs={auditLogs} />
          )}

          {activeModule === 'notifications' && (
            <NotificationsModule notifications={[]} />
          )}

          {activeModule === 'reports' && (
            <ReportsAnalyticsModule />
          )}

          {activeModule === 'backup' && <BackupRestoreModule />}

          {activeModule === 'email_alerts' && <EmailNotificationModule />}

          {activeModule === 'activity_timeline' && <ActivityTimelineModule currentUserRole="SUPER_ADMIN" />}

          {activeModule === 'shift_schedules' && <SmartShiftModule />}

          {activeModule === 'resource_allocation' && <ResourceAllocationModule />}

          {activeModule === 'profile' && <ProfileModule />}

          <FooterInfo />
        </main>
      </div>
    </div>
  );
};
