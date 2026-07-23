import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Header } from '../../components/common/Header';
import { Sidebar } from '../../components/common/Sidebar';
import { PortalBanner } from '../../components/common/PortalBanner';
import { FooterInfo } from '../../components/common/FooterInfo';
import { EmployeeDashboardView } from '../../components/modules/Dashboards';
import { PerformanceReviewsModule } from '../../components/modules/WorkforceModules';
import {
  TasksModule,
  ProjectsModule,
} from '../../components/modules/BusinessModules';
import {
  AttendanceModule,
  LeavesModule,
  PayrollModule,
} from '../../components/modules/OperationsFinanceModules';
import {
  CalendarModule,
  DocumentsModule,
  DailyReportModule,
  NotificationsModule,
  ProfileModule,
} from '../../components/modules/WorkspaceModules';
import { ActivityTimelineModule } from '../../components/modules/ActivityTimelineModule';
import { SmartShiftModule } from '../../components/modules/SmartShiftModule';

export const EmployeePortal: React.FC = () => {
  const { user } = useAuth();
  const [activeModule, setActiveModule] = useState('my_dashboard');
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('strivenest_favorites');
      return saved ? JSON.parse(saved) : ['my_dashboard', 'tasks', 'attendance'];
    } catch {
      return ['my_dashboard', 'tasks', 'attendance'];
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
  const [projects, setProjects] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<any[]>([]);
  const [leaves, setLeaves] = useState<any[]>([]);
  const [payroll, setPayroll] = useState<any[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [dRes, pRes, tRes, attRes, lvRes, payRes, docRes] = await Promise.all([
        api.getEmployeeDashboard(),
        api.getProjects(),
        api.getTasks(),
        api.getAttendance(),
        api.getLeaves(),
        api.getPayroll(),
        api.getDocuments(),
      ]);

      setDashData(dRes.data);
      setProjects(pRes.projects);
      setTasks(tRes.tasks);
      setAttendance(attRes.attendance);
      setLeaves(lvRes.leaves);
      setPayroll(payRes.payroll);
      setDocuments(docRes.documents);
    } catch (err) {
      console.error('Failed loading Employee portal data:', err);
    }
  };

  const handleCheckIn = async () => {
    const res = await api.checkIn();
    setAttendance([res.attendance, ...attendance]);
    loadData();
  };

  const handleCheckOut = async () => {
    const res = await api.checkOut();
    setAttendance(attendance.map((a) => (a.id === res.attendance.id ? res.attendance : a)));
    loadData();
  };

  const handleApplyLeave = async (data: any) => {
    const res = await api.applyLeave(data);
    setLeaves([res.leave, ...leaves]);
  };

  const handleUpdateTaskStatus = async (id: string, status: string) => {
    const res = await api.updateTaskStatus(id, status);
    setTasks(tasks.map((t) => (t.id === id ? res.task : t)));
  };

  const handleSubmitReport = async (data: any) => {
    const res = await api.submitDailyReport(data);
    setReports([res.report, ...reports]);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col font-sans transition-colors">
      <PortalBanner />
      <Header
        title="Employee Self Service Portal"
        subtitle="Daily Attendance, Work Reports & Deliverables"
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
          {(activeModule === 'my_dashboard' || activeModule === 'dashboard') && dashData && (
            <EmployeeDashboardView
              data={dashData}
              onNavigate={setActiveModule}
              onCheckIn={handleCheckIn}
              onCheckOut={handleCheckOut}
            />
          )}

          {(activeModule === 'my_attendance' || activeModule === 'attendance') && (
            <AttendanceModule
              records={attendance}
              onCheckIn={handleCheckIn}
              onCheckOut={handleCheckOut}
            />
          )}

          {(activeModule === 'my_leaves' || activeModule === 'leaves') && (
            <LeavesModule
              leaves={leaves}
              onApplyLeave={handleApplyLeave}
              onUpdateStatus={() => {}}
            />
          )}

          {activeModule === 'performance_reviews' && (
            <PerformanceReviewsModule />
          )}

          {(activeModule === 'my_tasks' || activeModule === 'tasks') && (
            <TasksModule tasks={tasks} onUpdateStatus={handleUpdateTaskStatus} />
          )}

          {(activeModule === 'my_projects' || activeModule === 'projects') && <ProjectsModule projects={projects} />}

          {(activeModule === 'my_payroll' || activeModule === 'payroll' || activeModule === 'payslips') && (
            <PayrollModule payroll={payroll} onGenerate={() => {}} />
          )}

          {(activeModule === 'daily_report' || activeModule === 'reports') && (
            <DailyReportModule reports={reports} onSubmitReport={handleSubmitReport} />
          )}

          {activeModule === 'notifications' && (
            <NotificationsModule notifications={[]} />
          )}

          {activeModule === 'calendar' && <CalendarModule />}

          {activeModule === 'documents' && (
            <DocumentsModule documents={documents} onUpload={() => {}} />
          )}

          {activeModule === 'activity_timeline' && <ActivityTimelineModule currentUserRole="EMPLOYEE" currentUserId={user?.id || 'usr-3'} />}

          {activeModule === 'shift_schedules' && <SmartShiftModule />}

          {activeModule === 'profile' && <ProfileModule />}

          <FooterInfo />
        </main>
      </div>
    </div>
  );
};
