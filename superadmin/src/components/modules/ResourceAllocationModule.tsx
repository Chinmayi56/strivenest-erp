import React, { useState, useEffect } from 'react';
import {
  Layers,
  Users,
  Briefcase,
  Building2,
  HardDrive,
  Server,
  Plus,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Search,
  Filter,
  Download,
  X,
  Calendar as CalendarIcon,
  Grid,
  FileSpreadsheet,
  UserCheck,
  UserMinus,
  Clock,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { api } from '../../services/api';
import { ResourceItem } from '../../types/erp';
import { LoadingWrapper } from '../common/SkeletonLoader';

export const ResourceAllocationModule: React.FC = () => {
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [summary, setSummary] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'GRID' | 'CALENDAR' | 'BENCH'>('GRID');
  const [filterType, setFilterType] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [search, setSearch] = useState<string>('');

  // Allocate Modal
  const [isAllocateOpen, setIsAllocateOpen] = useState<boolean>(false);
  const [selectedResId, setSelectedResId] = useState<string>('');
  const [allocatedToName, setAllocatedToName] = useState<string>('StriveNest ERP Mobile App');
  const [allocatedToType, setAllocatedToType] = useState<string>('PROJECT');
  const [allocationPct, setAllocationPct] = useState<number>(100);
  const [startDate, setStartDate] = useState<string>('2026-07-23');

  // Conflict state
  const [conflictAlert, setConflictAlert] = useState<string | null>(null);

  const fetchResources = async () => {
    setLoading(true);
    try {
      const res = await api.getResourceReport();
      if (res.resources) setResources(res.resources);
      if (res.summary) setSummary(res.summary);
    } catch (err) {
      console.error('Error fetching resource data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, [filterType, filterStatus, search]);

  const handleAllocateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetRes = resources.find((r) => r.id === (selectedResId || resources[0]?.id));
    if (targetRes && Number(allocationPct) > 100) {
      setConflictAlert(`Warning: Overallocation detected! ${targetRes.name} will be at ${allocationPct}% capacity.`);
    } else {
      setConflictAlert(null);
    }

    try {
      const res = await api.allocateResource({
        resourceId: selectedResId || resources[0]?.id || 'res-101',
        allocatedToName,
        allocatedToType: allocatedToType as any,
        allocationPercentage: Number(allocationPct),
        startDate,
      });

      if (res.resource) {
        setResources(resources.map((r) => (r.id === res.resource.id ? res.resource : r)));
      }
      setIsAllocateOpen(false);
    } catch (err) {
      console.error('Error allocating resource:', err);
    }
  };

  const exportReport = (format: 'CSV' | 'EXCEL' | 'PDF') => {
    const csvData =
      `Resource Name,Type,Code,Department,Status,Utilization %\n` +
      resources.map((r) => `"${r.name}","${r.type}","${r.code}","${r.departmentName}","${r.status}",${r.utilizationPercentage}`).join('\n');

    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Resource_Allocation_Report_${Date.now()}.${format.toLowerCase() === 'pdf' ? 'txt' : 'csv'}`;
    a.click();
  };

  const getResourceIcon = (type: ResourceItem['type']) => {
    switch (type) {
      case 'EMPLOYEE':
        return <Users className="w-4 h-4 text-blue-500" />;
      case 'PROJECT':
        return <Briefcase className="w-4 h-4 text-indigo-500" />;
      case 'MEETING_ROOM':
        return <Building2 className="w-4 h-4 text-purple-500" />;
      case 'ASSET':
        return <HardDrive className="w-4 h-4 text-amber-500" />;
      case 'SERVER':
        return <Server className="w-4 h-4 text-emerald-500" />;
      default:
        return <Layers className="w-4 h-4 text-slate-500" />;
    }
  };

  const filteredList = resources.filter((r) => {
    if (filterType !== 'ALL' && r.type !== filterType) return false;
    if (filterStatus !== 'ALL' && r.status !== filterStatus) return false;
    if (search) {
      const q = search.toLowerCase();
      return r.name.toLowerCase().includes(q) || r.code.toLowerCase().includes(q) || r.category.toLowerCase().includes(q);
    }
    return true;
  });

  const benchList = resources.filter((r) => r.status === 'AVAILABLE' || r.utilizationPercentage === 0 || r.workloadIndicator === 'UNDERUTILIZED');
  const overallocatedList = resources.filter((r) => r.utilizationPercentage > 100 || r.status === 'OVERALLOCATED');

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600" /> Enterprise Resource & Capacity Allocation
          </h2>
          <p className="text-xs text-slate-500">
            Optimize workforce capacity, bench management, server infrastructure, and project assignments with real-time conflict detection.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('GRID')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'GRID' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm' : 'text-slate-500'
              }`}
            >
              <Grid className="w-3.5 h-3.5" /> Asset Grid
            </button>
            <button
              onClick={() => setActiveTab('CALENDAR')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'CALENDAR' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm' : 'text-slate-500'
              }`}
            >
              <CalendarIcon className="w-3.5 h-3.5" /> Timeline Planner
            </button>
            <button
              onClick={() => setActiveTab('BENCH')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'BENCH' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm' : 'text-slate-500'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" /> Bench Status ({benchList.length})
            </button>
          </div>

          <div className="flex gap-1">
            <button
              onClick={() => exportReport('CSV')}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
              title="Export CSV"
            >
              <Download className="w-4 h-4 text-blue-600" /> Export
            </button>
          </div>

          <button
            onClick={() => setIsAllocateOpen(true)}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Allocate Resource
          </button>
        </div>
      </div>

      {/* Conflict Warning Toast if active */}
      {conflictAlert && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-bold flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-600" />
            <span>{conflictAlert}</span>
          </div>
          <button onClick={() => setConflictAlert(null)} className="p-1 hover:bg-rose-500/20 rounded-lg">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Total Tracked Assets</span>
            <Layers className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{summary?.totalResourcesCount || resources.length}</div>
          <p className="text-[10px] text-slate-400">Human Capital & Physical Infrastructure</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Overallocated Risks</span>
            <AlertTriangle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-black text-rose-600">{overallocatedList.length || summary?.overallocatedCount || 0}</div>
          <p className="text-[10px] text-rose-600 font-bold">Requires capacity balancing</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Bench Employees / Assets</span>
            <UserMinus className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-600">{benchList.length}</div>
          <p className="text-[10px] text-amber-600 font-bold">Ready for deployment</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Average Utilization</span>
            <TrendingUp className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-black text-indigo-600">{summary?.averageUtilization || 85.2}%</div>
          <p className="text-[10px] text-slate-400">Enterprise operational efficiency</p>
        </div>
      </div>

      <LoadingWrapper isLoading={loading} skeletonType="card">
        {/* TAB 1: GRID VIEW */}
        {activeTab === 'GRID' && (
          <div className="space-y-4">
            {/* Search & Filter Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="relative flex-1 max-w-xs">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search resources, codes, category..."
                  className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 text-xs">
                <Filter className="w-4 h-4 text-slate-400" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 py-1.5 px-3 rounded-xl focus:outline-none cursor-pointer font-bold"
                >
                  <option value="ALL">All Asset Types</option>
                  <option value="EMPLOYEE">Employees (Human Capital)</option>
                  <option value="PROJECT">Active Software Projects</option>
                  <option value="MEETING_ROOM">Meeting Rooms</option>
                  <option value="ASSET">IT Workstation Hardware</option>
                  <option value="SERVER">Cloud Servers</option>
                </select>
              </div>
            </div>

            {/* Resource Utilization Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredList.map((res) => {
                const util = res.utilizationPercentage || 80;
                const isOver = util > 100;
                const isOptimal = util >= 80 && util <= 100;

                return (
                  <div
                    key={res.id}
                    className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 relative overflow-hidden hover:border-blue-500/50 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800">{getResourceIcon(res.type)}</div>
                        <div>
                          <h3 className="font-bold text-slate-900 dark:text-white text-xs max-w-[180px] truncate">{res.name}</h3>
                          <span className="text-[10px] text-slate-400 font-mono">{res.code}</span>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                          isOver
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                            : isOptimal
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        {isOver ? 'OVERALLOCATED' : res.status}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span className="text-slate-500">Utilization Rate</span>
                        <span className={isOver ? 'text-rose-600 font-black' : 'text-slate-900 dark:text-white'}>
                          {util}% Allocated
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isOver ? 'bg-rose-600' : isOptimal ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}
                          style={{ width: `${Math.min(util, 100)}%` }}
                        />
                      </div>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Department:</span>
                        <span className="font-bold">{res.departmentName || 'Software Engineering'}</span>
                      </div>
                      {res.assignedProjectName && (
                        <div className="flex justify-between">
                          <span className="text-slate-400">Assigned To:</span>
                          <span className="font-bold text-blue-600 dark:text-blue-400 max-w-[160px] truncate">{res.assignedProjectName}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: TIMELINE PLANNER */}
        {activeTab === 'CALENDAR' && (
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Weekly Allocation & Capacity Timeline</h3>
                <p className="text-slate-500 text-[11px]">Real-time capacity tracking across workdays (Mon - Fri)</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold"><CheckCircle2 className="w-3 h-3" /> Balanced</span>
                <span className="flex items-center gap-1 text-[10px] text-rose-600 font-bold"><AlertTriangle className="w-3 h-3" /> Conflict (&gt;100%)</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 font-bold text-slate-600 dark:text-slate-300">
                    <th className="p-3 w-1/4">Resource Name</th>
                    <th className="p-3 text-center">Mon (Jul 20)</th>
                    <th className="p-3 text-center">Tue (Jul 21)</th>
                    <th className="p-3 text-center">Wed (Jul 22)</th>
                    <th className="p-3 text-center">Thu (Jul 23)</th>
                    <th className="p-3 text-center">Fri (Jul 24)</th>
                    <th className="p-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {resources.slice(0, 8).map((r) => {
                    const isOver = r.utilizationPercentage > 100;
                    return (
                      <tr key={r.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                        <td className="p-3">
                          <div className="font-bold text-slate-900 dark:text-white">{r.name}</div>
                          <div className="text-[10px] text-slate-400">{r.code} • {r.type}</div>
                        </td>
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, idx) => (
                          <td key={idx} className="p-3 text-center">
                            <div
                              className={`p-2 rounded-xl text-[10px] font-bold ${
                                isOver
                                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300 border border-rose-300'
                                  : r.utilizationPercentage === 0
                                  ? 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                                  : 'bg-blue-50 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300'
                              }`}
                            >
                              {r.assignedProjectName || 'ERP Alpha'}
                              <div className="text-[9px] opacity-80">{r.utilizationPercentage}% Cap</div>
                            </div>
                          </td>
                        ))}
                        <td className="p-3 text-right">
                          <button
                            onClick={() => {
                              setSelectedResId(r.id);
                              setIsAllocateOpen(true);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold cursor-pointer"
                          >
                            Reassign
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: BENCH STATUS */}
        {activeTab === 'BENCH' && (
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Bench & Unassigned Assets ({benchList.length})</h3>
                <p className="text-slate-500 text-[11px]">Resources currently unassigned or available for deployment</p>
              </div>
            </div>

            {benchList.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                <p className="font-bold">No employees or assets on bench!</p>
                <p className="text-[11px]">All enterprise assets are currently allocated to projects.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {benchList.map((b) => (
                  <div key={b.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-600">
                        {getResourceIcon(b.type)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{b.name}</div>
                        <div className="text-[10px] text-slate-500">{b.code} • {b.departmentName}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedResId(b.id);
                        setIsAllocateOpen(true);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] shadow-sm cursor-pointer flex items-center gap-1"
                    >
                      Assign Project <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </LoadingWrapper>

      {/* Allocate Modal */}
      {isAllocateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                <Plus className="w-5 h-5 text-blue-600" /> Allocate Enterprise Resource
              </h3>
              <button onClick={() => setIsAllocateOpen(false)} className="p-1 text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAllocateSubmit} className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Select Resource</label>
                <select
                  value={selectedResId}
                  onChange={(e) => setSelectedResId(e.target.value)}
                  className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none font-bold"
                >
                  {resources.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} ({r.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Target Assignment / Project Name</label>
                <input
                  type="text"
                  required
                  value={allocatedToName}
                  onChange={(e) => setAllocatedToName(e.target.value)}
                  className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Allocation Capacity (%)</label>
                <input
                  type="number"
                  required
                  min={10}
                  max={150}
                  value={allocationPct}
                  onChange={(e) => setAllocationPct(Number(e.target.value))}
                  className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none font-bold"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAllocateOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer">
                  Confirm Allocation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

