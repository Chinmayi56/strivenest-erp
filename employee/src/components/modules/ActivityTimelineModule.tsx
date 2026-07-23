import React, { useState, useEffect } from 'react';
import {
  Clock,
  Search,
  Filter,
  Download,
  Calendar,
  UserCheck,
  Briefcase,
  CheckSquare,
  Receipt,
  FileText,
  CalendarDays,
  ShieldCheck,
  Building2,
  RefreshCw,
  Activity,
  Layers,
} from 'lucide-react';
import { api } from '../../services/api';
import { TimelineItem, UserRole } from '../../types/erp';

interface ActivityTimelineModuleProps {
  currentUserRole?: UserRole;
  currentUserId?: string;
  departmentName?: string;
}

export const ActivityTimelineModule: React.FC<ActivityTimelineModuleProps> = ({
  currentUserRole = 'SUPER_ADMIN',
  currentUserId = 'usr-1',
  departmentName = 'Executive Management',
}) => {
  const [timeline, setTimeline] = useState<TimelineItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [moduleFilter, setModuleFilter] = useState<string>('ALL');
  const [timeframe, setTimeframe] = useState<string>('TODAY');
  const [search, setSearch] = useState<string>('');

  const fetchTimeline = async () => {
    setLoading(true);
    try {
      const res = await api.getActivityTimeline({
        role: currentUserRole,
        module: moduleFilter,
        search,
        timeframe,
      });
      if (res.timeline) {
        setTimeline(res.timeline);
      }
    } catch (err) {
      console.error('Error loading timeline:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTimeline();
  }, [moduleFilter, timeframe, search]);

  const getModuleIcon = (mod: string) => {
    switch (mod) {
      case 'ATTENDANCE':
        return <UserCheck className="w-4 h-4 text-emerald-500" />;
      case 'PROJECT':
        return <Briefcase className="w-4 h-4 text-blue-500" />;
      case 'TASK':
        return <CheckSquare className="w-4 h-4 text-indigo-500" />;
      case 'INVOICE':
        return <Receipt className="w-4 h-4 text-amber-500" />;
      case 'LEAVE':
        return <CalendarDays className="w-4 h-4 text-purple-500" />;
      case 'DOCUMENT':
        return <FileText className="w-4 h-4 text-sky-500" />;
      case 'SHIFT':
        return <Clock className="w-4 h-4 text-cyan-500" />;
      default:
        return <Activity className="w-4 h-4 text-slate-500" />;
    }
  };

  const handleExportCSV = () => {
    const headers = ['ID,Date,Time,User,Role,Module,Action,Description,Status'];
    const rows = timeline.map(
      (t) =>
        `"${t.id}","${t.date}","${t.time}","${t.userName}","${t.userRole}","${t.module}","${t.action}","${t.description.replace(/"/g, '""')}","${t.status}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Activity_Timeline_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-600" /> Enterprise Activity Timeline
          </h2>
          <p className="text-xs text-slate-500">
            {currentUserRole === 'SUPER_ADMIN' && 'Company-wide real-time chronological audit and operations activity stream'}
            {currentUserRole === 'SUB_ADMIN' && `Departmental activity timeline for ${departmentName}`}
            {currentUserRole === 'EMPLOYEE' && 'Personal activity history, check-ins, tasks, and project updates'}
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer border border-slate-700"
        >
          <Download className="w-4 h-4" /> Export Timeline (CSV)
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Timeframe Pill Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <button
              onClick={() => setTimeframe('TODAY')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                timeframe === 'TODAY'
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setTimeframe('YESTERDAY')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                timeframe === 'YESTERDAY'
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              Yesterday
            </button>
            <button
              onClick={() => setTimeframe('LAST_WEEK')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                timeframe === 'LAST_WEEK'
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              Last 7 Days
            </button>
            <button
              onClick={() => setTimeframe('ALL_TIME')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                timeframe === 'ALL_TIME'
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              All Time
            </button>
          </div>

          {/* Module Select Filter & Search */}
          <div className="flex items-center gap-2 text-xs flex-1 max-w-md">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search user, action or details..."
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 text-slate-900 dark:text-white focus:outline-none"
              />
            </div>

            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 py-1.5 px-3 rounded-xl focus:outline-none cursor-pointer font-bold"
            >
              <option value="ALL">All Modules</option>
              <option value="ATTENDANCE">Attendance</option>
              <option value="PROJECT">Projects</option>
              <option value="TASK">Tasks</option>
              <option value="INVOICE">Invoices</option>
              <option value="LEAVE">Leaves</option>
              <option value="SHIFT">Shifts</option>
              <option value="RESOURCE">Resources</option>
              <option value="DOCUMENT">Documents</option>
              <option value="SYSTEM">System</option>
            </select>
          </div>
        </div>
      </div>

      {/* Chronological Timeline List */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm relative">
        <div className="absolute left-10 top-8 bottom-8 w-0.5 bg-slate-200 dark:bg-slate-800" />

        <div className="space-y-6">
          {timeline.map((item) => (
            <div key={item.id} className="relative flex items-start gap-4 text-xs group">
              {/* Avatar Icon Node */}
              <div className="z-10 relative flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-white dark:border-slate-900 shadow-sm flex items-center justify-center">
                {item.userAvatar ? (
                  <img src={item.userAvatar} alt={item.userName} className="w-8 h-8 rounded-full object-cover" />
                ) : (
                  getModuleIcon(item.module)
                )}
              </div>

              {/* Activity Card */}
              <div className="flex-1 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80 shadow-xs space-y-1 group-hover:border-blue-500/30 transition-all">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 dark:text-white text-sm">{item.userName}</span>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                      {item.userRole}
                    </span>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                      {item.module}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{item.date}</span>
                    <span>•</span>
                    <span className="font-bold text-slate-700 dark:text-slate-300">{item.time}</span>
                  </div>
                </div>

                <div className="font-bold text-slate-800 dark:text-slate-200 pt-1">{item.action}</div>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}

          {timeline.length === 0 && (
            <div className="text-center py-10 text-slate-400">
              <Activity className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="font-semibold text-xs">No activity entries found matching filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
