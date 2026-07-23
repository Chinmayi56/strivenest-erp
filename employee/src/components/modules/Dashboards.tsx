import React from 'react';
import { CompanyLogo } from '../common/Logo';
import {
  DashboardSuperAdminData,
  DashboardSubAdminData,
  DashboardEmployeeData,
} from '../../types/erp';
import {
  Users,
  ShieldCheck,
  Briefcase,
  FolderKanban,
  Receipt,
  Clock,
  Calendar,
  CheckCircle2,
  TrendingUp,
  Activity,
  AlertCircle,
  Plus,
  Building2,
  CalendarDays,
  Video,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

// ---------------------------------------------------------------------------
// 1. SUPER ADMIN: EXECUTIVE DASHBOARD
// ---------------------------------------------------------------------------
export const SuperAdminExecutiveDashboardView: React.FC<{
  data: DashboardSuperAdminData;
  onNavigate: (module: string) => void;
}> = ({ data, onNavigate }) => {
  const COLORS = ['#2563EB', '#0284C7', '#0D9488', '#4F46E5', '#7C3AED'];

  return (
    <div className="space-y-6">
      {/* Top Welcome Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <CompanyLogo size="lg" lightText />
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-300">
              Enterprise Command Center
            </span>
            <h2 className="text-2xl font-black mt-1">StriveNest Technologies Executive Board</h2>
            <p className="text-xs text-blue-100/80 mt-1">
              Real-time multi-tenant operations, GST revenue metrics, workforce attendance, and project telemetry.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('invoices')}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <Receipt className="w-4 h-4" /> Create GST Invoice
          </button>
          <button
            onClick={() => onNavigate('employees')}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Employee
          </button>
        </div>
      </div>

      {/* Top Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-bold">Total Workforce</span>
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {data.totalEmployees} <span className="text-xs text-slate-400 font-normal">Active</span>
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +4 Onboarded this month
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-bold">Sub Admin Supervisors</span>
            <ShieldCheck className="w-5 h-5 text-sky-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {data.totalSubAdmins}
          </div>
          <div className="text-[11px] text-slate-500 font-medium">Across 5 Departments</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-bold">Active Projects</span>
            <FolderKanban className="w-5 h-5 text-teal-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {data.activeProjects} / {data.totalProjects}
          </div>
          <div className="text-[11px] text-teal-600 font-semibold">92% On-time progress</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-bold">July Revenue (incl GST)</span>
            <Receipt className="w-5 h-5 text-indigo-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            ₹{(data.monthlyRevenue / 100000).toFixed(2)} Lakhs
          </div>
          <div className="text-[11px] text-blue-600 font-semibold">
            GST Liability: ₹{(data.gstCollected / 100000).toFixed(2)}L
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Revenue & GST Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Revenue Trend & 18% GST Collection (₹ INR)
              </h3>
              <p className="text-xs text-slate-500">Monthly billing vs tax breakdown</p>
            </div>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-950 px-2.5 py-1 rounded-lg">
              FY 2026-27
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.revenueMonthlyChart}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="month" stroke="#888888" fontSize={12} />
                <YAxis
                  stroke="#888888"
                  fontSize={10}
                  tickFormatter={(val) => `₹${val / 100000}L`}
                />
                <Tooltip
                  formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Amount']}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#fff' }}
                />
                <Bar dataKey="revenue" name="Total Revenue" fill="#2563EB" radius={[6, 6, 0, 0]} />
                <Bar dataKey="gst" name="GST Liability" fill="#0284C7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Workforce Pie */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            Workforce Distribution
          </h3>
          <p className="text-xs text-slate-500">Employees per department</p>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.departmentStats}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                >
                  {data.departmentStats.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs">
            {data.departmentStats.map((dept, idx) => (
              <div key={dept.name} className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                  />
                  <span className="truncate max-w-[140px]">{dept.name}</span>
                </div>
                <span className="font-bold">{dept.count} Members</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Today Attendance & Recent Security Logs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">Today Attendance Metric</h3>
            <button
              onClick={() => onNavigate('attendance')}
              className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              View Full Logs →
            </button>
          </div>
          <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-600">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xl font-bold text-slate-900 dark:text-white">
                {data.attendancePresentToday} / {data.attendanceTotalCount} Present
              </div>
              <div className="text-xs text-slate-500">100% IP Verified Check-ins</div>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">System Security & Activity Feed</h3>
            <button
              onClick={() => onNavigate('activity_logs')}
              className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              Audit Trail →
            </button>
          </div>
          <div className="space-y-2 max-h-36 overflow-y-auto">
            {data.recentActivities.map((act) => (
              <div
                key={act.id}
                className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/40 text-xs"
              >
                <div className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span className="font-bold text-slate-800 dark:text-slate-200">{act.userName}:</span>
                  <span className="text-slate-500 truncate max-w-xs">{act.details}</span>
                </div>
                <span className="text-[10px] text-slate-400 shrink-0">{act.timestamp.substring(11, 16)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 2. SUPER ADMIN: MY DASHBOARD (PERSONAL PROFILE & SCHEDULE)
// ---------------------------------------------------------------------------
export const SuperAdminMyDashboardView: React.FC<{
  user: any;
  onNavigate: (module: string) => void;
}> = ({ user, onNavigate }) => {
  return (
    <div className="space-y-6">
      {/* Welcome Personal Profile Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border border-slate-800 text-white shadow-xl flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <CompanyLogo size="md" lightText />
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
            alt={user?.name}
            className="w-16 h-16 rounded-2xl object-cover ring-4 ring-blue-500/30"
          />
          <div>
            <div className="text-xs text-blue-400 font-bold uppercase tracking-wider">STRIVENEST TECHNOLOGIES ERP</div>
            <h2 className="text-2xl font-black">Welcome Back, {user?.name}</h2>
            <div className="text-xs text-slate-300 font-medium mt-0.5">
              {user?.designation} • {user?.departmentName}
            </div>
            <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-2">
              <span>Employee ID: <strong className="text-white">{user?.employeeId}</strong></span>
              <span>•</span>
              <span>Joined: <strong className="text-white">{user?.joiningDate}</strong></span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('calendar')}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md"
          >
            <Calendar className="w-4 h-4" /> My Schedule
          </button>
          <button
            onClick={() => onNavigate('profile')}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold border border-white/20 transition-all cursor-pointer"
          >
            Edit Profile
          </button>
        </div>
      </div>

      {/* Grid Layout: Today Schedule & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Today Meetings */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                <Video className="w-5 h-5 text-blue-600" /> Today Executive Schedule
              </h3>
              <span className="text-xs text-slate-400">3 Sessions Planned</span>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Board Quarterly Strategy Review
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">With Infosys & Tata Leadership Teams</div>
                  <div className="text-[11px] text-blue-600 font-semibold mt-1">11:30 AM - 01:00 PM • Executive Suite 1</div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                  Confirmed
                </span>
              </div>

              <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Department Head GST & Payroll Sign-off
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">With Finance Director Suresh Menon</div>
                  <div className="text-[11px] text-blue-600 font-semibold mt-1">03:30 PM - 04:30 PM • Online</div>
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[10px] font-bold">
                  Upcoming
                </span>
              </div>
            </div>
          </div>

          {/* Pending Approvals */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500" /> Executive Approvals Pending
            </h3>
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-amber-900 dark:text-amber-200">
                  Vikram Patel (3 Days Casual Leave)
                </div>
                <div className="text-amber-700 dark:text-amber-300 mt-0.5">Applied on 2026-07-20</div>
              </div>
              <button
                onClick={() => onNavigate('leaves')}
                className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold cursor-pointer"
              >
                Review Application
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Quick Shortcuts</h3>
          <div className="space-y-2">
            <button
              onClick={() => onNavigate('invoices')}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-blue-50 dark:hover:bg-slate-800 text-left transition-all flex items-center gap-3 cursor-pointer"
            >
              <Receipt className="w-5 h-5 text-blue-600" />
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">Issue GST Invoice</div>
                <div className="text-[10px] text-slate-500">18% GST CGST/SGST/IGST</div>
              </div>
            </button>

            <button
              onClick={() => onNavigate('subadmins')}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-blue-50 dark:hover:bg-slate-800 text-left transition-all flex items-center gap-3 cursor-pointer"
            >
              <ShieldCheck className="w-5 h-5 text-sky-600" />
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">Manage Sub Admins</div>
                <div className="text-[10px] text-slate-500">Assign department rights</div>
              </div>
            </button>

            <button
              onClick={() => onNavigate('backup')}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-blue-50 dark:hover:bg-slate-800 text-left transition-all flex items-center gap-3 cursor-pointer"
            >
              <Building2 className="w-5 h-5 text-purple-600" />
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">PostgreSQL DB State</div>
                <div className="text-[10px] text-slate-500">Export seeds & backups</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 3. SUB ADMIN: EXECUTIVE DASHBOARD
// ---------------------------------------------------------------------------
export const SubAdminExecutiveDashboardView: React.FC<{
  data: DashboardSubAdminData;
  onNavigate: (module: string) => void;
}> = ({ data, onNavigate }) => {
  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-sky-900 to-slate-900 text-white shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-sky-300">
            Sub Admin Supervision
          </span>
          <h2 className="text-2xl font-black mt-1">{data.departmentName} Executive Board</h2>
          <p className="text-xs text-sky-100/80 mt-1">
            Department team management, active project deliverables, and team attendance telemetry.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="text-xs font-bold text-slate-500">Department Team</div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{data.departmentEmployees} Members</div>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="text-xs font-bold text-slate-500">Assigned Projects</div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{data.departmentProjectsCount} Active</div>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="text-xs font-bold text-slate-500">Attendance Today</div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{data.attendancePresentCount} Present</div>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="text-xs font-bold text-slate-500">Team Score</div>
          <div className="text-2xl font-black text-emerald-600">{data.teamPerformanceScore}%</div>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 4. SUB ADMIN: MY DASHBOARD
// ---------------------------------------------------------------------------
export const SubAdminMyDashboardView: React.FC<{
  user: any;
  onNavigate: (module: string) => void;
}> = ({ user, onNavigate }) => {
  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-gradient-to-r from-sky-900 via-slate-900 to-sky-950 text-white shadow-xl flex items-center gap-4">
        <CompanyLogo size="lg" lightText />
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-sky-300">STRIVENEST TECHNOLOGIES ERP</span>
          <h2 className="text-2xl font-black mt-0.5">Welcome Back, {user?.name}</h2>
          <p className="text-xs text-sky-100/80 mt-1">{user?.designation} • {user?.departmentName}</p>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 5. EMPLOYEE DASHBOARD (WITH LIVE CHECK-IN / CHECK-OUT CLOCK)
// ---------------------------------------------------------------------------
export const EmployeeDashboardView: React.FC<{
  data: DashboardEmployeeData;
  onNavigate: (module: string) => void;
  onCheckIn: () => void;
  onCheckOut: () => void;
}> = ({ data, onNavigate, onCheckIn, onCheckOut }) => {
  return (
    <div className="space-y-6">
      {/* Employee Personal Welcome Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900 via-emerald-950 to-slate-900 text-white shadow-xl flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <CompanyLogo size="lg" lightText />
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
              STRIVENEST TECHNOLOGIES ERP
            </span>
            <h2 className="text-2xl font-black mt-0.5">Welcome Back, {data.welcomeName}</h2>
            <p className="text-xs text-blue-100/80 mt-1">
              {data.designation} • {data.departmentName} (ID: {data.employeeId})
            </p>
          </div>
        </div>

        {/* Live Attendance Clock Card */}
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center space-y-2 min-w-[220px]">
          <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
            Today Attendance Status
          </div>
          <div className="text-lg font-black">
            {data.attendanceStatus === 'PRESENT' ? (
              <span className="text-emerald-300">Checked In ({data.todayCheckIn})</span>
            ) : (
              <span className="text-amber-300">Not Checked In</span>
            )}
          </div>

          {data.attendanceStatus === 'PRESENT' ? (
            <button
              onClick={onCheckOut}
              className="w-full py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              Clock Out Now
            </button>
          ) : (
            <button
              onClick={onCheckIn}
              className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              Clock In Now
            </button>
          )}
        </div>
      </div>

      {/* Leave Balances Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-xs font-bold text-slate-500">Casual Leave Balance</div>
          <div className="text-2xl font-black text-blue-600">{data.leaveBalances.casual} Days</div>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-xs font-bold text-slate-500">Sick Leave Balance</div>
          <div className="text-2xl font-black text-teal-600">{data.leaveBalances.sick} Days</div>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-xs font-bold text-slate-500">Earned Leave Balance</div>
          <div className="text-2xl font-black text-purple-600">{data.leaveBalances.earned} Days</div>
        </div>
      </div>

      {/* Today Tasks & Meetings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">My Assigned Deliverables</h3>
            <button
              onClick={() => onNavigate('tasks')}
              className="text-xs text-blue-600 font-semibold hover:underline"
            >
              View All Tasks →
            </button>
          </div>
          <div className="space-y-3">
            {data.upcomingDeadlines.map((t) => (
              <div key={t.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{t.title}</div>
                  <div className="text-[11px] text-slate-500">Due: {t.dueDate}</div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 text-[10px] font-bold">
                  {t.priority}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Today Meetings</h3>
          <div className="space-y-3">
            {data.upcomingMeetings.map((m) => (
              <div key={m.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{m.title}</div>
                  <div className="text-[11px] text-slate-500">{m.startTime} - {m.endTime} • {m.location}</div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 text-[10px] font-bold">
                  Scheduled
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
