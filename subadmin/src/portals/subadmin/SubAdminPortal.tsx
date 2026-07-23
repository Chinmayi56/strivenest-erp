import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Header } from '../../components/common/Header';
import { Sidebar } from '../../components/common/Sidebar';
import { PortalBanner } from '../../components/common/PortalBanner';
import { FooterInfo } from '../../components/common/FooterInfo';
import {
  SubAdminExecutiveDashboardView,
  SubAdminMyDashboardView,
} from '../../components/modules/Dashboards';
import { EmployeesModule, PerformanceReviewsModule } from '../../components/modules/WorkforceModules';
import {
  ProjectsModule,
  TasksModule,
} from '../../components/modules/BusinessModules';
import {
  AttendanceModule,
  LeavesModule,
} from '../../components/modules/OperationsFinanceModules';
import { DepartmentsModule } from '../../components/modules/BusinessModules';
import {
  CalendarModule,
  DocumentsModule,
  DailyReportModule,
  NotificationsModule,
  ReportsAnalyticsModule,
  ProfileModule,
} from '../../components/modules/WorkspaceModules';
import { EmailNotificationModule } from '../../components/modules/EmailNotificationModule';
import { ActivityTimelineModule } from '../../components/modules/ActivityTimelineModule';
import { SmartShiftModule } from '../../components/modules/SmartShiftModule';
import { ResourceAllocationModule } from '../../components/modules/ResourceAllocationModule';

export const SubAdminPortal: React.FC = () => {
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

  const [dashData, setDashData] = useState<any>(null);
  const [employees, setEmployees] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<any[]>([]);
  const [leaves, setLeaves] = useState<any[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [dRes, eRes, pRes, tRes, attRes, lvRes, docRes] = await Promise.all([
        api.getSubAdminDashboard(),
        api.getEmployees(),
        api.getProjects(),
        api.getTasks(),
        api.getAttendance(),
        api.getLeaves(),
        api.getDocuments(),
      ]);

      setDashData(dRes.data);
      setEmployees(eRes.employees);
      setProjects(pRes.projects);
      setTasks(tRes.tasks);
      setAttendance(attRes.attendance);
      setLeaves(lvRes.leaves);
      setDocuments(docRes.documents);
    } catch (err) {
      console.error('Failed loading Sub Admin data:', err);
    }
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
        title="Sub Admin Supervision Portal"
        subtitle="Department Operations & Team Performance"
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
            <SubAdminExecutiveDashboardView data={dashData} onNavigate={setActiveModule} />
          )}

          {activeModule === 'my_dashboard' && (
            <SubAdminMyDashboardView user={user} onNavigate={setActiveModule} />
          )}

          {(activeModule === 'dept_employees' || activeModule === 'employees') && (
            <EmployeesModule
              employees={employees}
              onAddEmployee={() => {}}
              onDeleteEmployee={() => {}}
            />
          )}

          {activeModule === 'performance_reviews' && (
            <PerformanceReviewsModule />
          )}

          {(activeModule === 'dept_projects' || activeModule === 'projects') && (
            <ProjectsModule projects={projects} />
          )}

          {(activeModule === 'dept_tasks' || activeModule === 'tasks') && (
            <TasksModule tasks={tasks} onUpdateStatus={handleUpdateTaskStatus} />
          )}

          {(activeModule === 'dept_attendance' || activeModule === 'attendance') && (
            <AttendanceModule
              records={attendance}
              onCheckIn={() => {}}
              onCheckOut={() => {}}
            />
          )}

          {(activeModule === 'dept_leaves' || activeModule === 'leaves') && (
            <LeavesModule
              leaves={leaves}
              onApplyLeave={() => {}}
              onUpdateStatus={handleUpdateLeaveStatus}
            />
          )}

          {activeModule === 'departments' && (
            <DepartmentsModule departments={[]} onAddDepartment={() => {}} />
          )}

          {(activeModule === 'daily_reports' || activeModule === 'daily_report') && (
            <DailyReportModule reports={[]} onSubmitReport={() => {}} />
          )}

          {activeModule === 'reports' && <ReportsAnalyticsModule />}

          {activeModule === 'notifications' && <NotificationsModule notifications={[]} />}

          {activeModule === 'calendar' && <CalendarModule />}

          {activeModule === 'documents' && (
            <DocumentsModule documents={documents} onUpload={() => {}} />
          )}

          {activeModule === 'email_alerts' && <EmailNotificationModule />}

          {activeModule === 'activity_timeline' && <ActivityTimelineModule currentUserRole="SUB_ADMIN" departmentName={user?.departmentName || 'Software Engineering'} />}

          {activeModule === 'shift_schedules' && <SmartShiftModule />}

          {activeModule === 'resource_allocation' && <ResourceAllocationModule />}

          {activeModule === 'profile' && <ProfileModule />}

          <FooterInfo />
        </main>
      </div>
    </div>
  );
};
