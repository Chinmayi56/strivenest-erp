import React, { useState } from 'react';
import { Department, Client, Project, Task } from '../../types/erp';
import {
  Building2,
  Briefcase,
  FolderKanban,
  CheckSquare,
  Plus,
  Clock,
  DollarSign,
  TrendingUp,
} from 'lucide-react';

// ---------------------------------------------------------------------------
// 1. DEPARTMENTS MODULE
// ---------------------------------------------------------------------------
export const DepartmentsModule: React.FC<{
  departments: Department[];
  onAddDepartment: (data: Partial<Department>) => void;
}> = ({ departments }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Building2 className="w-5 h-5 text-blue-600" /> Departments & Organizational Units
        </h2>
        <p className="text-xs text-slate-500">Corporate division heads, workforce counts, and annual budgets</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {departments.map((d) => (
          <div key={d.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 text-[10px] font-bold">
                {d.code}
              </span>
              <span className="text-[10px] text-emerald-600 font-semibold">{d.status}</span>
            </div>

            <h3 className="font-bold text-slate-900 dark:text-white text-base">{d.name}</h3>
            <p className="text-xs text-slate-500">{d.description}</p>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs space-y-1">
              <div>Head: <strong className="text-slate-900 dark:text-white">{d.departmentHead}</strong></div>
              <div>Team Size: <strong>{d.employeeCount} Employees</strong></div>
              <div>Active Projects: <strong>{d.activeProjectsCount} Projects</strong></div>
              <div>Budget: <strong className="text-blue-600">₹{(d.budget / 100000).toFixed(1)} Lakhs</strong></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 2. CLIENT MANAGEMENT MODULE
// ---------------------------------------------------------------------------
export const ClientsModule: React.FC<{
  clients: Client[];
}> = ({ clients }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-indigo-600" /> Client Accounts & Corporate Partners
        </h2>
        <p className="text-xs text-slate-500">B2B clients, GSTIN credentials, billing totals, and active engagements</p>
      </div>

      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden shadow-sm text-xs">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="p-3.5">Client Name & Company</th>
              <th className="p-3.5">GSTIN</th>
              <th className="p-3.5">Total Billed</th>
              <th className="p-3.5">Pending Payment</th>
              <th className="p-3.5">Active Engagements</th>
              <th className="p-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {clients.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30">
                <td className="p-3.5 font-bold text-slate-900 dark:text-white">
                  <div>{c.name}</div>
                  <div className="text-[10px] text-slate-400 font-normal">{c.company}</div>
                </td>
                <td className="p-3.5 font-mono">{c.gstin}</td>
                <td className="p-3.5 font-bold text-slate-900 dark:text-white">₹{c.totalBilled.toLocaleString('en-IN')}</td>
                <td className="p-3.5 font-bold text-amber-600">
                  {c.pendingPayment > 0 ? `₹${c.pendingPayment.toLocaleString('en-IN')}` : 'Nil'}
                </td>
                <td className="p-3.5 font-semibold">{c.activeProjectsCount} Projects</td>
                <td className="p-3.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                    {c.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 3. PROJECT MANAGEMENT MODULE
// ---------------------------------------------------------------------------
export const ProjectsModule: React.FC<{
  projects: Project[];
}> = ({ projects }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <FolderKanban className="w-5 h-5 text-teal-600" /> Enterprise Project Management & Milestones
        </h2>
        <p className="text-xs text-slate-500">Track client deliverables, budget allocation, timelines, and milestones</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <div key={p.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-950 px-2.5 py-0.5 rounded-md">
                {p.code}
              </span>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                {p.status}
              </span>
            </div>

            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">{p.name}</h3>
              <p className="text-xs text-slate-500 mt-1">{p.description}</p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                <span>Progress</span>
                <span>{p.progress}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${p.progress}%` }} />
              </div>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
              <div>Client: <strong>{p.clientName}</strong></div>
              <div>Team Lead: <strong>{p.teamLead}</strong></div>
              <div>Budget: <strong className="text-blue-600">₹{(p.budget / 100000).toFixed(1)}L</strong></div>
              <div>Deadline: <strong>{p.endDate}</strong></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 4. TASK MANAGEMENT MODULE (WITH QUICK TASK ASSIGNMENT)
// ---------------------------------------------------------------------------
export const TasksModule: React.FC<{
  tasks: Task[];
  onUpdateStatus: (id: string, status: string) => void;
  onAddTask?: (task: Partial<Task>) => void;
}> = ({ tasks: initialTasks, onUpdateStatus, onAddTask }) => {
  const [localTasks, setLocalTasks] = useState<Task[]>(initialTasks);
  const [isQuickTaskModalOpen, setIsQuickTaskModalOpen] = useState(false);

  // Quick Task Form State
  const [title, setTitle] = useState('');
  const [assigneeName, setAssigneeName] = useState('Vikram Patel');
  const [priority, setPriority] = useState<'HIGH' | 'MEDIUM' | 'LOW'>('HIGH');
  const [dueDate, setDueDate] = useState('2026-08-05');
  const [description, setDescription] = useState('');

  const displayTasks = localTasks.length > 0 ? localTasks : initialTasks;

  const handleQuickTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const newTask: Task = {
      id: `task-${Date.now()}`,
      code: `TSK-${Math.floor(1000 + Math.random() * 9000)}`,
      title,
      description: description || 'High priority sprint deliverable assigned via Quick Task',
      assigneeId: 'emp-1',
      assigneeName,
      priority,
      status: 'TODO',
      dueDate,
      estimatedHours: 8,
      loggedHours: 0,
      projectId: 'proj-1',
      projectName: 'StriveNest ERP Core Module',
    };

    setLocalTasks([newTask, ...displayTasks]);
    if (onAddTask) {
      onAddTask(newTask);
    }

    setIsQuickTaskModalOpen(false);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-indigo-600" /> Task Allocations & Sprint Deliverables
          </h2>
          <p className="text-xs text-slate-500">Kanban swimlanes, quick task assignments, and task progress tracker</p>
        </div>

        <button
          onClick={() => setIsQuickTaskModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Quick Assign Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {['TODO', 'IN_PROGRESS', 'COMPLETED'].map((statusKey) => {
          const colTasks = displayTasks.filter((t) => t.status === statusKey);

          return (
            <div key={statusKey} className="p-4 rounded-2xl bg-slate-100/60 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300">
                <span>{statusKey.replace('_', ' ')}</span>
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">
                  {colTasks.length}
                </span>
              </div>

              <div className="space-y-3">
                {colTasks.map((t) => (
                  <div key={t.id} className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2 text-xs hover:shadow-md transition-all">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-blue-600">{t.code}</span>
                      <span
                        className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                          t.priority === 'HIGH'
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                            : t.priority === 'MEDIUM'
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        {t.priority}
                      </span>
                    </div>

                    <div className="font-bold text-slate-900 dark:text-white text-sm">{t.title}</div>
                    <div className="text-slate-500 text-[11px] leading-snug">{t.description}</div>

                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
                      <span>Assignee: <strong className="text-slate-700 dark:text-slate-300">{t.assigneeName}</strong></span>
                      <select
                        value={t.status}
                        onChange={(e) => {
                          onUpdateStatus(t.id, e.target.value);
                          setLocalTasks(displayTasks.map((item) => item.id === t.id ? { ...item, status: e.target.value as any } : item));
                        }}
                        className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 p-1 rounded font-bold cursor-pointer"
                      >
                        <option value="TODO">TODO</option>
                        <option value="IN_PROGRESS">IN_PROGRESS</option>
                        <option value="REVIEW">REVIEW</option>
                        <option value="COMPLETED">COMPLETED</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Task Creation Modal */}
      {isQuickTaskModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs">
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <Plus className="w-5 h-5 text-blue-600" /> Quick Task Assignment
            </h3>

            <form onSubmit={handleQuickTaskSubmit} className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Task Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Implement OAuth Security Callback Audit"
                  className="w-full mt-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300">Assignee</label>
                  <select
                    value={assigneeName}
                    onChange={(e) => setAssigneeName(e.target.value)}
                    className="w-full mt-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="Vikram Patel">Vikram Patel (Senior Dev)</option>
                    <option value="Ananya Roy">Ananya Roy (UI/UX Design Lead)</option>
                    <option value="Priya Sundaram">Priya Sundaram (Finance Lead)</option>
                    <option value="Siddharth Nair">Siddharth Nair (DevOps)</option>
                    <option value="Kavita Menon">Kavita Menon (HR Admin)</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300">Priority Level</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full mt-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="HIGH">HIGH Priority</option>
                    <option value="MEDIUM">MEDIUM Priority</option>
                    <option value="LOW">LOW Priority</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Target Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full mt-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Task Context / Instructions</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide explicit sprint deliverables or steps..."
                  className="w-full mt-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsQuickTaskModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer shadow-md"
                >
                  Create & Assign Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
