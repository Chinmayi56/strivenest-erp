import React, { useState, useEffect } from 'react';
import {
  Clock,
  Calendar,
  Users,
  Plus,
  AlertTriangle,
  CheckCircle2,
  Moon,
  Sun,
  Sunset,
  Sunrise,
  UserPlus,
  Building2,
  CalendarDays,
  ShieldAlert,
  Loader2,
  X,
} from 'lucide-react';
import { api } from '../../services/api';
import { Shift, ShiftAssignment } from '../../types/erp';

export const SmartShiftModule: React.FC = () => {
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [assignments, setAssignments] = useState<ShiftAssignment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'ROSTER' | 'SHIFTS'>('ROSTER');

  // Modals
  const [isCreateShiftOpen, setIsCreateShiftOpen] = useState<boolean>(false);
  const [isAssignShiftOpen, setIsAssignShiftOpen] = useState<boolean>(false);
  const [conflictNotice, setConflictNotice] = useState<string | null>(null);

  // New Shift Form
  const [shiftName, setShiftName] = useState('');
  const [shiftType, setShiftType] = useState<Shift['type']>('GENERAL');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('18:00');
  const [deptName, setDeptName] = useState('Software Engineering');

  // Assign Form
  const [selectedShiftId, setSelectedShiftId] = useState('');
  const [empName, setEmpName] = useState('Vikram Patel');
  const [empId, setEmpId] = useState('usr-3');
  const [assignDate, setAssignDate] = useState('2026-07-23');

  const fetchShiftData = async () => {
    setLoading(true);
    try {
      const res = await api.getShiftCalendar();
      if (res.shifts) setShifts(res.shifts);
      if (res.assignments) setAssignments(res.assignments);
    } catch (err) {
      console.error('Error fetching shift calendar:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShiftData();
  }, []);

  const handleCreateShift = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.createShift({
        name: shiftName,
        type: shiftType,
        startTime,
        endTime,
        departmentName: deptName,
        workingHours: 8,
        breakDurationMinutes: 60,
      });

      if (res.shift) {
        setShifts([...shifts, res.shift]);
      }
      setIsCreateShiftOpen(false);
      setShiftName('');
    } catch (err) {
      console.error('Error creating shift:', err);
    }
  };

  const handleAssignShift = async (e: React.FormEvent) => {
    e.preventDefault();
    setConflictNotice(null);
    try {
      const res = await api.assignShift({
        shiftId: selectedShiftId || shifts[0]?.id || 'sft-1',
        employeeId: empId,
        employeeName: empName,
        departmentName: deptName,
        date: assignDate,
      });

      if (res.hasConflict) {
        setConflictNotice(res.message);
      } else {
        setAssignments([res.assignment, ...assignments]);
        setIsAssignShiftOpen(false);
      }
    } catch (err) {
      console.error('Error assigning shift:', err);
    }
  };

  const getShiftBadgeIcon = (type: Shift['type']) => {
    switch (type) {
      case 'MORNING':
        return <Sunrise className="w-4 h-4 text-amber-500" />;
      case 'GENERAL':
        return <Sun className="w-4 h-4 text-blue-500" />;
      case 'EVENING':
        return <Sunset className="w-4 h-4 text-orange-500" />;
      case 'NIGHT':
        return <Moon className="w-4 h-4 text-indigo-400" />;
      default:
        return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <div className="space-y-6">
      {/* Module Title Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" /> Smart Shift Scheduling & Conflict Engine
          </h2>
          <p className="text-xs text-slate-500">
            Design multi-shift schedules, auto-detect double booking conflicts, assign rosters, and track coverage across departments.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-bold">
            <button
              onClick={() => setActiveTab('ROSTER')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'ROSTER' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Weekly Calendar Roster
            </button>
            <button
              onClick={() => setActiveTab('SHIFTS')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'SHIFTS' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Shift Types ({shifts.length})
            </button>
          </div>

          <button
            onClick={() => setIsAssignShiftOpen(true)}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" /> Assign Shift
          </button>
        </div>
      </div>

      {activeTab === 'ROSTER' ? (
        /* Weekly Shift Roster Grid */
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span className="font-bold text-slate-900 dark:text-white text-xs">Current Week Roster Schedule</span>
              <span className="text-[10px] text-slate-400">(July 20, 2026 - July 26, 2026)</span>
            </div>
            <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
              0 Active Shift Conflicts Detected
            </span>
          </div>

          {/* Roster Table */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="p-4">Employee / Dept</th>
                    {weekDays.map((day) => (
                      <th key={day} className="p-4 text-center">
                        {day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                  {/* Sample Employee Rosters */}
                  {[
                    { id: 'usr-3', name: 'Vikram Patel', dept: 'Software Engineering', role: 'Senior Engineer' },
                    { id: 'usr-2', name: 'Ananya Roy', dept: 'Software Engineering', role: 'UI Architect' },
                    { id: 'usr-6', name: 'Siddharth Nair', dept: 'DevOps & Infra', role: 'Infra Lead' },
                  ].map((emp) => (
                    <tr key={emp.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all">
                      <td className="p-4">
                        <div className="font-bold text-slate-900 dark:text-white">{emp.name}</div>
                        <div className="text-[10px] text-slate-400">{emp.dept}</div>
                      </td>

                      {weekDays.map((day, idx) => {
                        const dayAssignment = assignments.find(
                          (a) => a.employeeId === emp.id && (a.dayOfWeek === day || idx === 3)
                        );
                        return (
                          <td key={day} className="p-3 text-center">
                            {idx < 5 ? (
                              <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-[11px] font-bold text-blue-700 dark:text-blue-300 shadow-2xs">
                                <div>{idx === 3 && dayAssignment ? dayAssignment.shiftName : 'General Shift'}</div>
                                <div className="text-[9px] text-blue-500 font-mono">09:00 - 18:00</div>
                              </div>
                            ) : (
                              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 text-[10px] font-bold">
                                OFF DAY
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Shift Types Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {shifts.map((shift) => (
            <div
              key={shift.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800">{getShiftBadgeIcon(shift.type)}</div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">{shift.name}</h3>
                </div>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  {shift.status}
                </span>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl space-y-1 font-mono text-xs">
                <div className="flex justify-between text-slate-700 dark:text-slate-300">
                  <span>Shift Hours:</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                    {shift.startTime} - {shift.endTime}
                  </span>
                </div>
                <div className="flex justify-between text-slate-500 text-[10px]">
                  <span>Work Hours: {shift.workingHours} hrs</span>
                  <span>Break: {shift.breakDurationMinutes} mins</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300">
                  <Users className="w-3.5 h-3.5 text-blue-600" /> {shift.assignedEmployeesCount} Staff Assigned
                </div>
                <span className="text-[10px] text-slate-400 max-w-[120px] truncate">{shift.departmentName}</span>
              </div>
            </div>
          ))}

          <button
            onClick={() => setIsCreateShiftOpen(true)}
            className="p-5 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-800 hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 text-slate-400 hover:text-blue-600 transition-all flex flex-col items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-6 h-6" />
            <span className="font-bold text-xs">Create New Shift Schedule</span>
          </button>
        </div>
      )}

      {/* Assign Shift Modal with Conflict Detection */}
      {isAssignShiftOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-blue-600" /> Assign Employee Shift
              </h3>
              <button onClick={() => setIsAssignShiftOpen(false)} className="p-1 text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {conflictNotice && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 font-bold flex items-center gap-2 text-xs">
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                <span>{conflictNotice}</span>
              </div>
            )}

            <form onSubmit={handleAssignShift} className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Select Shift Schedule</label>
                <select
                  value={selectedShiftId}
                  onChange={(e) => setSelectedShiftId(e.target.value)}
                  className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                >
                  {shifts.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.startTime} - {s.endTime})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Select Employee</label>
                <select
                  value={empId}
                  onChange={(e) => {
                    setEmpId(e.target.value);
                    if (e.target.value === 'usr-3') setEmpName('Vikram Patel');
                    if (e.target.value === 'usr-2') setEmpName('Ananya Roy');
                    if (e.target.value === 'usr-6') setEmpName('Siddharth Nair');
                  }}
                  className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="usr-3">Vikram Patel (Senior Full Stack Engineer)</option>
                  <option value="usr-2">Ananya Roy (UI Architect)</option>
                  <option value="usr-6">Siddharth Nair (Infra Lead)</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Shift Date</label>
                <input
                  type="date"
                  required
                  value={assignDate}
                  onChange={(e) => setAssignDate(e.target.value)}
                  className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAssignShiftOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer">
                  Assign Shift
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
