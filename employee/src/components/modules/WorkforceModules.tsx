import React, { useState } from 'react';
import { Employee, SubAdmin } from '../../types/erp';
import { BulkActionToolbar } from '../common/BulkActionToolbar';
import {
  Users,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit2,
  ShieldAlert,
  UserCheck,
  Building2,
  Mail,
  Phone,
  DollarSign,
  Award,
  Star,
  CheckCircle2,
  TrendingUp,
  BarChart3,
  Target,
  FileText,
  CheckSquare,
  Square,
} from 'lucide-react';

// ---------------------------------------------------------------------------
// 1. EMPLOYEES MANAGEMENT MODULE
// ---------------------------------------------------------------------------
export const EmployeesModule: React.FC<{
  employees: Employee[];
  onAddEmployee: (data: Partial<Employee>) => void;
  onDeleteEmployee: (id: string) => void;
}> = ({ employees, onAddEmployee, onDeleteEmployee }) => {
  const [search, setSearch] = useState('');
  const [filterDept, setFilterDept] = useState('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [designation, setDesignation] = useState('');
  const [departmentName, setDepartmentName] = useState('Software Engineering');
  const [salary, setSalary] = useState(150000);
  const [phone, setPhone] = useState('+91 98765 00000');

  const filtered = employees.filter((e) => {
    const matchesSearch =
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.employeeId.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase());
    const matchesDept = filterDept === 'ALL' || e.departmentName === filterDept;
    return matchesSearch && matchesDept;
  });

  const toggleSelectAll = () => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((e) => e.id));
    }
  };

  const toggleSelectRow = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddEmployee({
      name,
      email,
      designation,
      departmentName,
      salary: Number(salary),
      phone,
      role: 'EMPLOYEE',
      departmentId: 'dept-2',
    });
    setIsModalOpen(false);
    setName('');
    setEmail('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" /> Employee Directory & Onboarding
          </h2>
          <p className="text-xs text-slate-500">Manage workforce records, salaries, roles, and status</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Onboard Employee
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative flex-1 max-w-xs">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, ID, or email..."
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 text-slate-900 dark:text-white focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
            className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 py-1.5 px-3 rounded-xl focus:outline-none cursor-pointer"
          >
            <option value="ALL">All Departments</option>
            <option value="Software Engineering">Software Engineering</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="HR & Operations">HR & Operations</option>
            <option value="Executive Management">Executive Management</option>
          </select>
        </div>
      </div>

      {/* Bulk Action Toolbar */}
      <BulkActionToolbar
        targetModule="Employees"
        selectedIds={selectedIds}
        totalCount={filtered.length}
        onClearSelection={() => setSelectedIds([])}
        onSelectAll={toggleSelectAll}
        allowedActions={['EMAIL', 'ASSIGN', 'CHANGE_STATUS', 'EXPORT', 'DELETE']}
      />

      {/* Table */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden shadow-sm text-xs">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="p-3.5 w-10 text-center">
                <button
                  onClick={toggleSelectAll}
                  className="text-slate-400 hover:text-blue-600 transition-colors cursor-pointer"
                >
                  {selectedIds.length > 0 && selectedIds.length === filtered.length ? (
                    <CheckSquare className="w-4 h-4 text-blue-600" />
                  ) : (
                    <Square className="w-4 h-4" />
                  )}
                </button>
              </th>
              <th className="p-3.5">Employee ID & Name</th>
              <th className="p-3.5">Department</th>
              <th className="p-3.5">Designation</th>
              <th className="p-3.5">Contact</th>
              <th className="p-3.5">Salary (INR)</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.map((emp) => {
              const isSelected = selectedIds.includes(emp.id);
              return (
                <tr
                  key={emp.id}
                  className={`transition-colors ${
                    isSelected ? 'bg-blue-50/80 dark:bg-blue-950/40' : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/30'
                  }`}
                >
                  <td className="p-3.5 text-center">
                    <button
                      onClick={() => toggleSelectRow(emp.id)}
                      className="text-slate-400 hover:text-blue-600 transition-colors cursor-pointer"
                    >
                      {isSelected ? <CheckSquare className="w-4 h-4 text-blue-600" /> : <Square className="w-4 h-4" />}
                    </button>
                  </td>
                  <td className="p-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={emp.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                        alt={emp.name}
                        className="w-8 h-8 rounded-lg object-cover"
                      />
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{emp.name}</div>
                        <div className="text-[10px] text-blue-600 font-semibold">{emp.employeeId}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-3.5 font-medium">{emp.departmentName}</td>
                  <td className="p-3.5 font-medium">{emp.designation}</td>
                  <td className="p-3.5 text-slate-500">
                    <div>{emp.email}</div>
                    <div className="text-[10px]">{emp.phone}</div>
                  </td>
                  <td className="p-3.5 font-bold text-slate-900 dark:text-white">
                    ₹{emp.salary.toLocaleString('en-IN')}/mo
                  </td>
                  <td className="p-3.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-[10px]">
                      {emp.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => onDeleteEmployee(emp.id)}
                      className="p-1.5 hover:bg-rose-100 dark:hover:bg-rose-950/50 text-rose-600 rounded-lg transition-colors cursor-pointer"
                      title="Delete Employee"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add Employee Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Onboard New Employee</h3>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sen"
                  className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rahul@strivenest.com"
                  className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Designation</label>
                <input
                  type="text"
                  required
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  placeholder="e.g. Backend Lead"
                  className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Monthly Basic Salary (INR)</label>
                <input
                  type="number"
                  required
                  value={salary}
                  onChange={(e) => setSalary(Number(e.target.value))}
                  className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500"
                >
                  Save Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 2. SUB ADMIN MANAGEMENT MODULE
// ---------------------------------------------------------------------------
export const SubAdminsModule: React.FC<{
  subAdmins: SubAdmin[];
  onAddSubAdmin: (data: Partial<SubAdmin>) => void;
}> = ({ subAdmins, onAddSubAdmin }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-sky-600" /> Sub Admin Supervision & Delegated Privileges
          </h2>
          <p className="text-xs text-slate-500">Assign department management rights and team supervisory permissions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {subAdmins.map((sub) => (
          <div key={sub.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center gap-3">
              <img src={sub.avatar} alt={sub.name} className="w-10 h-10 rounded-xl object-cover" />
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">{sub.name}</h3>
                <p className="text-xs text-sky-600 font-semibold">{sub.departmentName}</p>
              </div>
            </div>

            <div className="text-xs text-slate-500 space-y-1">
              <div>Email: {sub.email}</div>
              <div>Phone: {sub.phone}</div>
              <div>Supervising: {sub.managedEmployeesCount} Team Members</div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Assigned Permissions</div>
              <div className="flex flex-wrap gap-1">
                {sub.assignedPermissions.map((p) => (
                  <span key={p} className="px-2 py-0.5 rounded-md bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300 text-[10px] font-bold">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 3. PERFORMANCE REVIEWS & KPI APPRAISAL MODULE
// ---------------------------------------------------------------------------
export interface PerformanceReviewItem {
  id: string;
  employeeName: string;
  designation: string;
  departmentName: string;
  reviewCycle: string;
  overallRating: number; // e.g. 4.8
  kpiScore: number; // e.g. 92%
  status: 'COMPLETED' | 'UNDER_REVIEW' | 'PENDING_SELF_ASSESSMENT';
  reviewerName: string;
  highlights: string[];
  feedback: string;
  nextPeriodGoals: string;
}

export const PerformanceReviewsModule: React.FC<{
  reviews?: PerformanceReviewItem[];
  onAddReview?: (review: Partial<PerformanceReviewItem>) => void;
}> = ({ reviews: initialReviews, onAddReview }) => {
  const defaultReviews: PerformanceReviewItem[] = [
    {
      id: 'rev-1',
      employeeName: 'Vikram Patel',
      designation: 'Senior Full Stack Developer',
      departmentName: 'Software Engineering',
      reviewCycle: 'Q2 2026 Mid-Year Appraisal',
      overallRating: 4.8,
      kpiScore: 95,
      status: 'COMPLETED',
      reviewerName: 'Rajesh Sharma (CEO)',
      highlights: ['Led microservices migration', 'Zero critical security defects', 'Mentored junior devs'],
      feedback: 'Outstanding technical leadership and code quality across all enterprise core modules.',
      nextPeriodGoals: 'Architect distributed caching layer and complete AI code review pipelines.',
    },
    {
      id: 'rev-2',
      employeeName: 'Ananya Roy',
      designation: 'Lead UI/UX Designer',
      departmentName: 'Product Design',
      reviewCycle: 'Q2 2026 Mid-Year Appraisal',
      overallRating: 4.9,
      kpiScore: 98,
      status: 'COMPLETED',
      reviewerName: 'Kavita Menon (HR Head)',
      highlights: ['Redesigned ERP dark/light visual theme', 'Accessibility WCAG AAA compliance', 'High design system adoption'],
      feedback: 'Exceptional visual polish, high-contrast dark theme, and consistent user satisfaction feedback.',
      nextPeriodGoals: 'Establish enterprise mobile UI kit and conduct quarterly user testing sessions.',
    },
    {
      id: 'rev-3',
      employeeName: 'Priya Sundaram',
      designation: 'Financial Analyst & Accountant',
      departmentName: 'Finance & Tax Compliance',
      reviewCycle: 'Q2 2026 Mid-Year Appraisal',
      overallRating: 4.6,
      kpiScore: 91,
      status: 'COMPLETED',
      reviewerName: 'Rajesh Sharma (CEO)',
      highlights: ['Automated GST Form 3B reconciliation', 'Flawless payroll disbursal audits', 'Optimized vendor payout timelines'],
      feedback: 'Diligent financial management and zero tax audit discrepancies.',
      nextPeriodGoals: 'Integrate automated bank feed APIs and quarterly revenue forecasting models.',
    },
    {
      id: 'rev-4',
      employeeName: 'Siddharth Nair',
      designation: 'DevOps & Cloud Engineer',
      departmentName: 'Software Engineering',
      reviewCycle: 'Q3 2026 Upcoming Appraisal',
      overallRating: 4.5,
      kpiScore: 88,
      status: 'UNDER_REVIEW',
      reviewerName: 'Vikram Patel (Engineering Lead)',
      highlights: ['Achieved 99.98% Cloud Run uptime', 'Automated CI/CD deployment pipelines'],
      feedback: 'Great uptime metrics and deployment reliability. Reviewing Q3 expansion goals.',
      nextPeriodGoals: 'Implement multi-region failover and blue-green zero-downtime deployment scripts.',
    },
  ];

  const [reviewList, setReviewList] = useState<PerformanceReviewItem[]>(
    initialReviews && initialReviews.length > 0 ? initialReviews : defaultReviews
  );

  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [search, setSearch] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Form State
  const [empName, setEmpName] = useState('Siddharth Nair');
  const [cycle, setCycle] = useState('Q3 2026 Performance Review');
  const [rating, setRating] = useState<number>(4.5);
  const [kpi, setKpi] = useState<number>(90);
  const [feedback, setFeedback] = useState('');
  const [goals, setGoals] = useState('');

  const filtered = reviewList.filter((r) => {
    const matchesSearch =
      r.employeeName.toLowerCase().includes(search.toLowerCase()) ||
      r.departmentName.toLowerCase().includes(search.toLowerCase()) ||
      r.reviewerName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === 'ALL' || r.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRev: PerformanceReviewItem = {
      id: `rev-${Date.now()}`,
      employeeName: empName,
      designation: 'Enterprise Specialist',
      departmentName: 'Software Engineering',
      reviewCycle: cycle,
      overallRating: Number(rating),
      kpiScore: Number(kpi),
      status: 'COMPLETED',
      reviewerName: 'Super Admin Evaluator',
      highlights: ['Demonstrated high technical competence', 'Active team collaboration'],
      feedback: feedback || 'Exceeds expectations across key operational KPIs and peer teamwork.',
      nextPeriodGoals: goals || 'Continue maintaining top performance and skill development.',
    };

    setReviewList([newRev, ...reviewList]);
    if (onAddReview) onAddReview(newRev);
    setIsModalOpen(false);
    setFeedback('');
    setGoals('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" /> Employee Performance Appraisal & Reviews
          </h2>
          <p className="text-xs text-slate-500">Track KPI metrics, 360-degree appraisals, rating history, and growth milestones</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Conduct Appraisal Review
        </button>
      </div>

      {/* Overview Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Average Org Rating</span>
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">4.7 / 5.0</div>
          <p className="text-[10px] text-emerald-600 font-bold">Top 5% Industry Benchmark</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Avg KPI Fulfillment</span>
            <Target className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">93.5%</div>
          <p className="text-[10px] text-blue-600 font-bold">+4.2% higher vs Q1 2026</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Completed Reviews</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">24 / 28</div>
          <p className="text-[10px] text-slate-400">85% appraisal completion rate</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Promotional Readiness</span>
            <TrendingUp className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">6 High Performers</div>
          <p className="text-[10px] text-indigo-600 font-bold">Recommended for Level Banding</p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative flex-1 max-w-xs">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by employee, department, reviewer..."
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-amber-500 text-slate-900 dark:text-white focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 py-1.5 px-3 rounded-xl focus:outline-none cursor-pointer font-bold"
          >
            <option value="ALL">All Review Statuses</option>
            <option value="COMPLETED">Completed Appraisals</option>
            <option value="UNDER_REVIEW">Under Review</option>
            <option value="PENDING_SELF_ASSESSMENT">Pending Self Assessment</option>
          </select>
        </div>
      </div>

      {/* Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((rev) => (
          <div
            key={rev.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 hover:border-amber-500/50 transition-all"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                  {rev.reviewCycle}
                </span>
                <h3 className="font-bold text-slate-900 dark:text-white text-base mt-1.5">{rev.employeeName}</h3>
                <p className="text-xs text-slate-500">{rev.designation} • {rev.departmentName}</p>
              </div>

              <div className="text-right">
                <div className="flex items-center justify-end gap-1 font-black text-lg text-slate-900 dark:text-white">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> {rev.overallRating}
                </div>
                <div className="text-[10px] text-slate-400">KPI Score: <strong className="text-blue-600">{rev.kpiScore}%</strong></div>
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Key Achievements</div>
              <div className="flex flex-wrap gap-1.5">
                {rev.highlights.map((h, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-medium"
                  >
                    • {h}
                  </span>
                ))}
              </div>
            </div>

            {/* Feedback */}
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-xs space-y-1">
              <div className="font-bold text-slate-900 dark:text-white text-[11px] flex items-center justify-between">
                <span>Evaluator Feedback</span>
                <span className="text-[10px] text-slate-400 font-normal">By {rev.reviewerName}</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed italic">
                "{rev.feedback}"
              </p>
            </div>

            {/* Next Period Goals */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs space-y-1">
              <div className="text-[10px] font-bold text-slate-400 uppercase">Target Goals for Next Cycle</div>
              <p className="text-slate-700 dark:text-slate-200 text-[11px]">{rev.nextPeriodGoals}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Add Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs">
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" /> Record Performance Appraisal
            </h3>

            <form onSubmit={handleAddSubmit} className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Select Employee</label>
                <select
                  value={empName}
                  onChange={(e) => setEmpName(e.target.value)}
                  className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="Vikram Patel">Vikram Patel (Senior Full Stack Developer)</option>
                  <option value="Ananya Roy">Ananya Roy (Lead UI/UX Designer)</option>
                  <option value="Priya Sundaram">Priya Sundaram (Financial Analyst)</option>
                  <option value="Siddharth Nair">Siddharth Nair (DevOps Lead)</option>
                  <option value="Kavita Menon">Kavita Menon (HR Generalist)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300">Overall Rating (1 - 5)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    required
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300">KPI Score (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={kpi}
                    onChange={(e) => setKpi(Number(e.target.value))}
                    className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Appraisal Review Cycle</label>
                <input
                  type="text"
                  required
                  value={cycle}
                  onChange={(e) => setCycle(e.target.value)}
                  className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Evaluator Comments & Feedback</label>
                <textarea
                  rows={2}
                  required
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Provide structured appraisal comments..."
                  className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Next Cycle Performance Goals</label>
                <input
                  type="text"
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                  placeholder="e.g. Lead team AI adoption and quarterly code reviews"
                  className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400"
                >
                  Save Appraisal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
