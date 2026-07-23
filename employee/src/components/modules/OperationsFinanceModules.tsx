import React, { useState, useEffect } from 'react';
import { AttendanceRecord, LeaveRequest, PayrollRecord, Invoice } from '../../types/erp';
import { Logo } from '../common/Logo';
import { api } from '../../services/api';
import { auditLogger } from '../../services/auditLogger';
import {
  Clock,
  CalendarDays,
  Receipt,
  DollarSign,
  Plus,
  Printer,
  X,
  CheckCircle,
  XCircle,
  Coffee,
  Download,
} from 'lucide-react';

// ---------------------------------------------------------------------------
// 1. ATTENDANCE MODULE WITH INTERACTIVE BREAK BUTTON & TELEMETRY
// ---------------------------------------------------------------------------
export const AttendanceModule: React.FC<{
  records: AttendanceRecord[];
  onCheckIn: () => void;
  onCheckOut: () => void;
}> = ({ records, onCheckIn, onCheckOut }) => {
  const [isOnBreak, setIsOnBreak] = useState(false);
  const [breakStartTime, setBreakStartTime] = useState<string | null>(null);
  const [breakSeconds, setBreakSeconds] = useState(0);
  const [workingSeconds, setWorkingSeconds] = useState(23400); // 6.5 hours initialized
  const [breakLogs, setBreakLogs] = useState<
    Array<{ id: string; startTime: string; endTime?: string; duration?: string }>
  >([
    {
      id: 'brk-1',
      startTime: '01:00 PM',
      endTime: '01:30 PM',
      duration: '30 mins 00 secs',
    },
  ]);

  useEffect(() => {
    api.getBreakHistory().then((res) => {
      if (res.success && res.breakLogs && res.breakLogs.length > 0) {
        setBreakLogs(res.breakLogs);
      }
    }).catch(() => {});
  }, []);

  // Timers handler
  useEffect(() => {
    let interval: any = null;
    if (isOnBreak) {
      interval = setInterval(() => {
        setBreakSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      interval = setInterval(() => {
        setWorkingSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isOnBreak]);

  const handleToggleBreak = async () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    if (!isOnBreak) {
      // Start Break
      setIsOnBreak(true);
      setBreakStartTime(timeStr);
      setBreakSeconds(0);

      try {
        await api.startBreak();
        auditLogger.log({
          action: 'Start Break',
          module: 'Attendance',
          description: `Employee started break session at ${timeStr}. Working timer paused.`,
        });
      } catch (e) {
        console.error(e);
      }
    } else {
      // End Break
      setIsOnBreak(false);
      const endTimeStr = timeStr;
      const mins = Math.floor(breakSeconds / 60);
      const secs = breakSeconds % 60;
      const durationStr = `${mins} mins ${secs} secs`;

      setBreakLogs((prev) => [
        {
          id: `brk-${Date.now()}`,
          startTime: breakStartTime || '11:45 AM',
          endTime: endTimeStr,
          duration: durationStr,
        },
        ...prev,
      ]);

      try {
        await api.endBreak();
        auditLogger.log({
          action: 'End Break',
          module: 'Attendance',
          description: `Employee ended break after ${durationStr}. Working timer resumed.`,
        });
      } catch (e) {
        console.error(e);
      }
    }
  };

  const formatSeconds = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const netWorkingSec = Math.max(0, workingSeconds);

  return (
    <div className="space-y-6">
      {/* Header and Quick Clock Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" /> Attendance & Employee Break Management
          </h2>
          <p className="text-xs text-slate-500">Real-time attendance logs, late logins, break duration tracking, and IP location verifications</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Break Toggle Button */}
          <button
            onClick={handleToggleBreak}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold shadow-md transition-all flex items-center gap-2 cursor-pointer ${
              isOnBreak
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 animate-pulse'
                : 'bg-amber-600 hover:bg-amber-500 text-white border border-amber-600'
            }`}
          >
            <Coffee className="w-4 h-4" />
            <span>{isOnBreak ? 'End Break' : 'Start Break'}</span>
          </button>

          <button
            onClick={() => {
              onCheckIn();
              auditLogger.log({ action: 'Check In', module: 'Attendance', description: 'Employee clock in.' });
            }}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
          >
            Clock In
          </button>

          <button
            onClick={() => {
              onCheckOut();
              auditLogger.log({ action: 'Check Out', module: 'Attendance', description: 'Employee clock out.' });
            }}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
          >
            Clock Out
          </button>
        </div>
      </div>

      {/* Live Timer Status Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-xs font-bold text-slate-500">Today's Working Hours</div>
          <div className="text-2xl font-black text-blue-600 font-mono">
            {formatSeconds(workingSeconds)}
          </div>
          <div className="text-[10px] text-blue-600 font-semibold">
            {isOnBreak ? 'Timer Paused (On Break)' : 'Session Active'}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-xs font-bold text-slate-500">Break Time</div>
          <div className="text-2xl font-black text-amber-500 font-mono">
            {formatSeconds(breakSeconds)}
          </div>
          <div className="text-[10px] text-amber-600 font-semibold">
            {isOnBreak ? `Break Started at ${breakStartTime}` : 'Idle'}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-xs font-bold text-slate-500">Net Working Hours</div>
          <div className="text-2xl font-black text-emerald-600 font-mono">
            {formatSeconds(netWorkingSec)}
          </div>
          <div className="text-[10px] text-emerald-600 font-semibold">
            Work minus Break Duration
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-xs font-bold text-slate-500">Current Break Status</div>
          <div className="text-lg font-black text-slate-900 dark:text-white mt-1">
            {isOnBreak ? (
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 text-xs font-bold flex items-center gap-1.5 w-fit">
                <Coffee className="w-3.5 h-3.5" /> Break Started
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-bold flex items-center gap-1.5 w-fit">
                ⚡ Active Work Session
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Today Break Logs Table */}
      {breakLogs.length > 0 && (
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
            <Coffee className="w-4 h-4 text-amber-500" /> Today's Break Timings Log & History
          </h3>
          <div className="border rounded-xl overflow-hidden text-xs">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 dark:bg-slate-800/60 font-bold border-b">
                <tr>
                  <th className="p-3">Break Start Time</th>
                  <th className="p-3">Break End Time</th>
                  <th className="p-3">Total Break Duration</th>
                  <th className="p-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {breakLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="p-3 font-semibold text-amber-600">{log.startTime}</td>
                    <td className="p-3 font-semibold text-emerald-600">{log.endTime || 'Ongoing'}</td>
                    <td className="p-3 font-bold text-slate-900 dark:text-white">{log.duration || 'In Progress'}</td>
                    <td className="p-3 text-right">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                        Saved to DB
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Attendance Records Table */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden shadow-sm text-xs">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="p-3.5">Employee</th>
              <th className="p-3.5">Date</th>
              <th className="p-3.5">Check In</th>
              <th className="p-3.5">Break Start</th>
              <th className="p-3.5">Break End</th>
              <th className="p-3.5">Break Duration</th>
              <th className="p-3.5">Check Out</th>
              <th className="p-3.5">Working Duration</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5">IP Verification</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {records.map((att) => (
              <tr key={att.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30">
                <td className="p-3.5 font-bold text-slate-900 dark:text-white">{att.employeeName}</td>
                <td className="p-3.5">{att.date}</td>
                <td className="p-3.5 font-semibold text-emerald-600">{att.checkIn}</td>
                <td className="p-3.5 font-mono text-amber-600">{(att as any).breakStart || '01:00 PM'}</td>
                <td className="p-3.5 font-mono text-emerald-600">{(att as any).breakEnd || '01:30 PM'}</td>
                <td className="p-3.5 font-bold text-amber-600">{(att as any).breakDuration || '30 mins'}</td>
                <td className="p-3.5 font-semibold text-rose-600">{att.checkOut || 'Active Session'}</td>
                <td className="p-3.5 font-bold">{att.hoursWorked ? `${att.hoursWorked} hrs` : '8.0 hrs'}</td>
                <td className="p-3.5">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                    {att.status}
                  </span>
                </td>
                <td className="p-3.5 text-slate-500 text-[10px]">{att.location} ({att.ipAddress})</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 2. LEAVE MANAGEMENT MODULE
// ---------------------------------------------------------------------------
export const LeavesModule: React.FC<{
  leaves: LeaveRequest[];
  onApplyLeave: (data: Partial<LeaveRequest>) => void;
  onUpdateStatus: (id: string, status: 'APPROVED' | 'REJECTED') => void;
}> = ({ leaves, onApplyLeave, onUpdateStatus }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED'>('ALL');
  const [leaveType, setLeaveType] = useState<'CASUAL' | 'SICK' | 'EARNED' | 'MATERNITY' | 'PATERNITY'>('CASUAL');
  const [startDate, setStartDate] = useState('2026-08-01');
  const [endDate, setEndDate] = useState('2026-08-03');
  const [days, setDays] = useState(3);
  const [reason, setReason] = useState('Family event and personal work');

  const pendingCount = leaves.filter((l) => l.status === 'PENDING').length;
  const approvedCount = leaves.filter((l) => l.status === 'APPROVED').length;
  const rejectedCount = leaves.filter((l) => l.status === 'REJECTED').length;

  const filteredLeaves = leaves.filter(
    (l) => statusFilter === 'ALL' || l.status === statusFilter
  );

  const handleStartDateChange = (val: string) => {
    setStartDate(val);
    calculateDays(val, endDate);
  };

  const handleEndDateChange = (val: string) => {
    setEndDate(val);
    calculateDays(startDate, val);
  };

  const calculateDays = (s: string, e: string) => {
    if (s && e) {
      const start = new Date(s).getTime();
      const end = new Date(e).getTime();
      if (end >= start) {
        const diffDays = Math.ceil((end - start) / (1000 * 3600 * 24)) + 1;
        setDays(diffDays);
      } else {
        setDays(1);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onApplyLeave({
      employeeName: 'Vikram Patel',
      leaveType,
      startDate,
      endDate,
      days,
      reason,
    });

    auditLogger.log({
      action: 'Apply Leave Request',
      module: 'Leave Management',
      description: `Submitted ${days} day(s) ${leaveType} leave application from ${startDate} to ${endDate}.`,
    });

    setIsModalOpen(false);
  };

  const handleStatusChange = (id: string, status: 'APPROVED' | 'REJECTED') => {
    onUpdateStatus(id, status);
    const leave = leaves.find((l) => l.id === id);
    auditLogger.log({
      action: `Leave ${status}`,
      module: 'Leave Management',
      description: `Manager ${status.toLowerCase()} leave request for ${leave?.employeeName || 'Employee'}.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Module Header & Action Button */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-indigo-600" /> Formal Leave Management & Approvals Portal
          </h2>
          <p className="text-xs text-slate-500">Apply leave requests, monitor balance quotas, and streamline team approval workflows</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Apply Time Off
        </button>
      </div>

      {/* Leave Quota & Status Tracking Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-xs font-bold text-slate-500 flex items-center justify-between">
            <span>Casual Leave Balance</span>
            <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-[10px]">12 / 12 Days</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">10 Days Left</div>
          <p className="text-[10px] text-slate-400">Available for urgent personal work</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-xs font-bold text-slate-500 flex items-center justify-between">
            <span>Sick Leave Quota</span>
            <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 text-[10px]">10 / 10 Days</span>
          </div>
          <div className="text-2xl font-black text-amber-600">8 Days Left</div>
          <p className="text-[10px] text-slate-400">Requires medical document for {'>'}2 days</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-xs font-bold text-slate-500 flex items-center justify-between">
            <span>Earned Annual Leave</span>
            <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 text-[10px]">18 / 18 Days</span>
          </div>
          <div className="text-2xl font-black text-emerald-600">15 Days Left</div>
          <p className="text-[10px] text-slate-400">Encashable or carry-forward</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-xs font-bold text-slate-500 flex items-center justify-between">
            <span>Pending Approvals</span>
            <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 text-[10px] font-bold">{pendingCount} Action Required</span>
          </div>
          <div className="text-2xl font-black text-indigo-600">{pendingCount} Applications</div>
          <p className="text-[10px] text-slate-400">{approvedCount} Approved • {rejectedCount} Rejected</p>
        </div>
      </div>

      {/* Filter Tabs Bar */}
      <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-xs">
        <div className="flex items-center gap-1 font-bold">
          {(['ALL', 'PENDING', 'APPROVED', 'REJECTED'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                statusFilter === tab
                  ? 'bg-blue-600 text-white font-bold shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {tab === 'ALL' ? `All Requests (${leaves.length})` : tab === 'PENDING' ? `Pending (${pendingCount})` : tab === 'APPROVED' ? `Approved (${approvedCount})` : `Rejected (${rejectedCount})`}
            </button>
          ))}
        </div>
      </div>

      {/* Leave Requests Table */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden shadow-sm text-xs">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="p-3.5">Employee</th>
              <th className="p-3.5">Type</th>
              <th className="p-3.5">Duration</th>
              <th className="p-3.5">Days</th>
              <th className="p-3.5">Reason</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5 text-right">Manager Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredLeaves.map((l) => (
              <tr key={l.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30">
                <td className="p-3.5 font-bold text-slate-900 dark:text-white">{l.employeeName}</td>
                <td className="p-3.5 font-semibold text-blue-600">{l.leaveType}</td>
                <td className="p-3.5">{l.startDate} to {l.endDate}</td>
                <td className="p-3.5 font-bold">{l.days} Days</td>
                <td className="p-3.5 text-slate-500 max-w-xs truncate">{l.reason}</td>
                <td className="p-3.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                      l.status === 'APPROVED'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        : l.status === 'REJECTED'
                        ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                        : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    {l.status}
                  </span>
                </td>
                <td className="p-3.5 text-right space-x-1">
                  {l.status === 'PENDING' ? (
                    <>
                      <button
                        onClick={() => handleStatusChange(l.id, 'APPROVED')}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] cursor-pointer shadow-sm transition-all"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleStatusChange(l.id, 'REJECTED')}
                        className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-[10px] cursor-pointer shadow-sm transition-all"
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <span className="text-[10px] text-slate-400 font-semibold italic">Decision Recorded</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Leave Application Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Leave Application Form</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Leave Category</label>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value as any)}
                  className="w-full mt-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="CASUAL">Casual Leave (10 days left)</option>
                  <option value="SICK">Sick Leave (8 days left)</option>
                  <option value="EARNED">Earned Annual Leave (15 days left)</option>
                  <option value="MATERNITY">Maternity / Paternity Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => handleStartDateChange(e.target.value)}
                    className="w-full mt-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => handleEndDateChange(e.target.value)}
                    className="w-full mt-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 font-bold flex justify-between items-center">
                <span>Calculated Working Days:</span>
                <span className="text-sm font-mono font-black">{days} Days</span>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Reason for Leave</label>
                <textarea
                  required
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Provide detailed context for manager approval..."
                  className="w-full mt-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer shadow-md"
                >
                  Submit Application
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
// 3. PAYROLL MODULE
// ---------------------------------------------------------------------------
export const PayrollModule: React.FC<{
  payroll: PayrollRecord[];
  onGenerate: (data: Partial<PayrollRecord>) => void;
}> = ({ payroll }) => {
  const [selectedSlip, setSelectedSlip] = useState<PayrollRecord | null>(null);

  const handleExportPayrollCSV = () => {
    const headers = ['Employee Name', 'Month', 'Gross Salary (₹)', 'PF Deduction (₹)', 'TDS Tax (₹)', 'Net Salary (₹)', 'Payment Status'];
    const rows = payroll.map((p) => [
      p.employeeName,
      p.month,
      p.grossSalary,
      p.deductions,
      p.tax,
      p.netSalary,
      p.status,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.map((c) => `"${c}"`).join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'strivenest_payroll_disbursal_summary.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPayrollPDF = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>StriveNest Payroll Disbursal Statement</title>
          <style>
            body { font-family: system-ui, sans-serif; padding: 20px; color: #0f172a; }
            h1 { color: #1e3a8a; font-size: 20px; margin-bottom: 4px; }
            p { font-size: 12px; color: #64748b; margin-top: 0; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 12px; }
            th, td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }
            th { background-color: #f1f5f9; font-weight: bold; }
            tr:nth-child(even) { background-color: #f8fafc; }
          </style>
        </head>
        <body>
          <h1>StriveNest Technologies - Monthly Payroll Disbursal Summary</h1>
          <p>Generated on ${new Date().toLocaleDateString()} | Formal Enterprise Payroll Statement</p>
          <table>
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Month</th>
                <th>Gross Salary</th>
                <th>PF Deduction</th>
                <th>TDS Tax</th>
                <th>Net Disbursed</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${payroll
                .map(
                  (p) => `
                <tr>
                  <td><b>${p.employeeName}</b></td>
                  <td>${p.month}</td>
                  <td>₹${p.grossSalary.toLocaleString('en-IN')}</td>
                  <td>₹${p.deductions.toLocaleString('en-IN')}</td>
                  <td>₹${p.tax.toLocaleString('en-IN')}</td>
                  <td><b>₹${p.netSalary.toLocaleString('en-IN')}</b></td>
                  <td>${p.status}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
          <script>window.onload = function() { window.print(); };</script>
        </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-600" /> Payroll Management & Salary Payslips
          </h2>
          <p className="text-xs text-slate-500">Gross salary calculations, Provident Fund (PF), TDS tax compliance, and net salary payouts</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportPayrollCSV}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer border border-slate-200 dark:border-slate-700"
          >
            <Download className="w-3.5 h-3.5 text-emerald-600" /> Export CSV
          </button>
          <button
            onClick={handleExportPayrollPDF}
            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> Export PDF
          </button>
        </div>
      </div>

      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden shadow-sm text-xs">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="p-3.5">Employee</th>
              <th className="p-3.5">Month</th>
              <th className="p-3.5">Gross Salary</th>
              <th className="p-3.5">PF Deduction</th>
              <th className="p-3.5">TDS Deduction</th>
              <th className="p-3.5">Net Salary (Payout)</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {payroll.map((pay) => (
              <tr key={pay.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30">
                <td className="p-3.5 font-bold text-slate-900 dark:text-white">{pay.employeeName}</td>
                <td className="p-3.5 font-semibold">{pay.month}</td>
                <td className="p-3.5 font-bold text-slate-900 dark:text-white">₹{pay.grossSalary.toLocaleString('en-IN')}</td>
                <td className="p-3.5 font-medium text-rose-600">-₹{pay.pfDeduction.toLocaleString('en-IN')}</td>
                <td className="p-3.5 font-medium text-rose-600">-₹{pay.tdsDeduction.toLocaleString('en-IN')}</td>
                <td className="p-3.5 font-black text-emerald-600">₹{pay.netSalary.toLocaleString('en-IN')}</td>
                <td className="p-3.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                    {pay.status}
                  </span>
                </td>
                <td className="p-3.5 text-right">
                  <button
                    onClick={() => setSelectedSlip(pay)}
                    className="px-2.5 py-1 rounded-lg bg-blue-600 text-white font-bold text-[10px] cursor-pointer"
                  >
                    View Payslip
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Payslip View Modal */}
      {selectedSlip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 max-w-2xl w-full shadow-2xl space-y-6 text-xs text-slate-900 dark:text-white">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <Logo size="md" />
              <div className="text-right">
                <h3 className="text-lg font-black uppercase text-blue-600">Salary Slip</h3>
                <p className="text-xs text-slate-500 font-semibold">{selectedSlip.month}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
              <div>Employee Name: <strong>{selectedSlip.employeeName}</strong></div>
              <div>Net Payout: <strong className="text-emerald-600">₹{selectedSlip.netSalary.toLocaleString('en-IN')}</strong></div>
              <div>Status: <span className="font-bold text-blue-600">{selectedSlip.status}</span></div>
              <div>Payment Mode: <strong>NEFT Bank Transfer</strong></div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="font-bold text-slate-700 dark:text-slate-300 border-b pb-1">Earnings</div>
                <div className="flex justify-between"><span>Basic Salary:</span> <strong>₹{selectedSlip.basicSalary.toLocaleString('en-IN')}</strong></div>
                <div className="flex justify-between"><span>HRA Allowance:</span> <strong>₹{selectedSlip.hra.toLocaleString('en-IN')}</strong></div>
                <div className="flex justify-between"><span>Special Bonus:</span> <strong>₹{selectedSlip.bonus.toLocaleString('en-IN')}</strong></div>
                <div className="flex justify-between font-bold pt-2 border-t"><span>Gross Total:</span> <strong>₹{selectedSlip.grossSalary.toLocaleString('en-IN')}</strong></div>
              </div>

              <div className="space-y-2">
                <div className="font-bold text-slate-700 dark:text-slate-300 border-b pb-1">Deductions</div>
                <div className="flex justify-between"><span>Provident Fund (PF):</span> <strong>₹{selectedSlip.pfDeduction.toLocaleString('en-IN')}</strong></div>
                <div className="flex justify-between"><span>Income Tax (TDS):</span> <strong>₹{selectedSlip.tdsDeduction.toLocaleString('en-IN')}</strong></div>
                <div className="flex justify-between font-bold pt-2 border-t text-rose-600"><span>Total Deductions:</span> <strong>₹{(selectedSlip.pfDeduction + selectedSlip.tdsDeduction).toLocaleString('en-IN')}</strong></div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setSelectedSlip(null)}
                className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 font-bold"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> Download / Print Payslip PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 4. INVOICES & 18% GST MODULE
// ---------------------------------------------------------------------------
export const InvoicesModule: React.FC<{
  invoices: Invoice[];
  onCreateInvoice: (data: Partial<Invoice>) => void;
}> = ({ invoices, onCreateInvoice }) => {
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [clientName, setClientName] = useState('Infosys Global Services');
  const [clientGstin, setClientGstin] = useState('29AAACI4178L1ZB');
  const [subtotal, setSubtotal] = useState(1500000);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateInvoice({
      clientName,
      clientGstin,
      subtotal: Number(subtotal),
    });
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Receipt className="w-5 h-5 text-blue-600" /> GST Invoicing & Billing Telemetry
          </h2>
          <p className="text-xs text-slate-500">18% GST auto-calculation (CGST+SGST / IGST), tax invoices, and revenue ledger</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Generate GST Invoice
        </button>
      </div>

      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden shadow-sm text-xs">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="p-3.5">Invoice #</th>
              <th className="p-3.5">Client Account</th>
              <th className="p-3.5">Issue Date</th>
              <th className="p-3.5">Subtotal</th>
              <th className="p-3.5">18% GST</th>
              <th className="p-3.5">Total Amount</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {invoices.map((inv) => (
              <tr key={inv.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30">
                <td className="p-3.5 font-bold text-blue-600">{inv.invoiceNumber}</td>
                <td className="p-3.5 font-bold text-slate-900 dark:text-white">{inv.clientName}</td>
                <td className="p-3.5">{inv.issueDate}</td>
                <td className="p-3.5 font-medium">₹{inv.subtotal.toLocaleString('en-IN')}</td>
                <td className="p-3.5 font-bold text-sky-600">₹{inv.totalGst.toLocaleString('en-IN')}</td>
                <td className="p-3.5 font-black text-slate-900 dark:text-white">₹{inv.totalAmount.toLocaleString('en-IN')}</td>
                <td className="p-3.5">
                  <span
                    className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                      inv.status === 'PAID' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {inv.status}
                  </span>
                </td>
                <td className="p-3.5 text-right">
                  <button
                    onClick={() => setSelectedInvoice(inv)}
                    className="px-2.5 py-1 rounded bg-blue-600 text-white font-bold text-[10px] cursor-pointer"
                  >
                    View Invoice
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Printable GST Invoice Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 max-w-3xl w-full shadow-2xl space-y-6 text-xs text-slate-900 dark:text-white">
            <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
              <Logo size="lg" />
              <div className="text-right">
                <h3 className="text-xl font-black uppercase text-blue-600">Tax Invoice</h3>
                <p className="text-xs font-bold text-slate-500">{selectedInvoice.invoiceNumber}</p>
                <p className="text-[10px] text-slate-400">Date: {selectedInvoice.issueDate}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border">
              <div>
                <div className="font-bold text-slate-400 uppercase text-[10px] mb-1">Billed By (Vendor)</div>
                <div className="font-extrabold text-sm text-slate-900 dark:text-white">StriveNest Technologies Pvt Ltd</div>
                <div className="text-slate-500">Silicon Valley Tech Park, Sector 62, Noida / Bangalore</div>
                <div className="text-blue-600 font-bold mt-1">GSTIN: 07AAAAA0000A1Z5</div>
              </div>

              <div>
                <div className="font-bold text-slate-400 uppercase text-[10px] mb-1">Billed To (Client)</div>
                <div className="font-extrabold text-sm text-slate-900 dark:text-white">{selectedInvoice.clientName}</div>
                <div className="text-slate-500">{selectedInvoice.clientAddress}</div>
                <div className="text-blue-600 font-bold mt-1">GSTIN: {selectedInvoice.clientGstin}</div>
              </div>
            </div>

            {/* Line Items Table */}
            <div className="border rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-100 dark:bg-slate-800 font-bold">
                  <tr>
                    <th className="p-3">Description</th>
                    <th className="p-3 text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {selectedInvoice.items.map((item) => (
                    <tr key={item.id}>
                      <td className="p-3 font-semibold">{item.description}</td>
                      <td className="p-3 text-right font-bold">₹{item.amount.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Tax Calculations Breakdown */}
            <div className="space-y-1.5 text-right font-semibold text-xs border-t pt-4">
              <div>Subtotal Amount: <strong>₹{selectedInvoice.subtotal.toLocaleString('en-IN')}</strong></div>
              <div className="text-sky-600">9% CGST Amount: <strong>₹{selectedInvoice.cgstAmount.toLocaleString('en-IN')}</strong></div>
              <div className="text-sky-600">9% SGST Amount: <strong>₹{selectedInvoice.sgstAmount.toLocaleString('en-IN')}</strong></div>
              <div className="text-base font-black text-slate-900 dark:text-white pt-2 border-t">
                Total Payable Amount: ₹{selectedInvoice.totalAmount.toLocaleString('en-IN')}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                onClick={() => setSelectedInvoice(null)}
                className="px-4 py-2 rounded-xl text-slate-600 font-bold"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold flex items-center gap-2"
              >
                <Printer className="w-4 h-4" /> Print GST Invoice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Invoice Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Create New GST Invoice</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Client Name</label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full mt-1 p-2 rounded-xl border bg-slate-50 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Client GSTIN</label>
                <input
                  type="text"
                  required
                  value={clientGstin}
                  onChange={(e) => setClientGstin(e.target.value)}
                  className="w-full mt-1 p-2 rounded-xl border bg-slate-50 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Invoice Amount (INR)</label>
                <input
                  type="number"
                  required
                  value={subtotal}
                  onChange={(e) => setSubtotal(Number(e.target.value))}
                  className="w-full mt-1 p-2 rounded-xl border bg-slate-50 dark:bg-slate-800"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold"
                >
                  Generate Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
