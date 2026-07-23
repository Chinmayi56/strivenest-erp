import React, { useState } from 'react';
import {
  DocumentItem,
  NotificationItem,
  ActivityLog,
  AuditLog,
  DailyWorkReport,
  TenantSettings,
} from '../../types/erp';
import { useAuth } from '../../context/AuthContext';
import {
  Calendar as CalendarIcon,
  FolderDown,
  Bell,
  BarChart3,
  Settings,
  ShieldCheck,
  Activity,
  History,
  DatabaseBackup,
  User,
  ClipboardList,
  Upload,
  Download,
  Printer,
  Palette,
  CheckCircle,
  Database,
  RefreshCw,
} from 'lucide-react';

// ---------------------------------------------------------------------------
// 1. CALENDAR MODULE
// ---------------------------------------------------------------------------
export const CalendarModule: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <CalendarIcon className="w-5 h-5 text-blue-600" /> Enterprise Calendar & Schedule
        </h2>
        <p className="text-xs text-slate-500">Corporate holidays, project deadlines, and board meetings</p>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between font-bold text-sm text-slate-900 dark:text-white">
          <span>July 2026</span>
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-700 font-bold">Meetings</span>
            <span className="px-2.5 py-1 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 font-bold">Deadlines</span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400">
          <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
        </div>

        <div className="grid grid-cols-7 gap-2 text-xs">
          {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
            <div
              key={day}
              className={`p-3 rounded-xl border text-center h-20 flex flex-col justify-between transition-all ${
                day === 22
                  ? 'bg-blue-600 text-white font-bold ring-2 ring-blue-400 shadow-md'
                  : 'bg-slate-50 dark:bg-slate-800/40 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-200'
              }`}
            >
              <span className="font-extrabold text-xs">{day}</span>
              {day === 22 && <span className="text-[9px] bg-white/20 rounded py-0.5 px-1 truncate">Sprint Review</span>}
              {day === 28 && <span className="text-[9px] bg-emerald-500 text-white rounded py-0.5 px-1 truncate">Project Release</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 2. SECURE DOCUMENT VAULT MODULE
// ---------------------------------------------------------------------------
export const DocumentsModule: React.FC<{
  documents: DocumentItem[];
  onUpload: (data: Partial<DocumentItem>) => void;
}> = ({ documents, onUpload }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [docSearch, setDocSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Upload Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'POLICY' | 'CONTRACT' | 'TAX' | 'FINANCE'>('POLICY');
  const [fileType, setFileType] = useState('PDF');
  const [confidentiality, setConfidentiality] = useState<'RESTRICTED' | 'INTERNAL' | 'PUBLIC'>('RESTRICTED');
  const [fileSize, setFileSize] = useState('2.4 MB');

  // Default enriched documents vault list
  const defaultVault: DocumentItem[] = [
    {
      id: 'doc-1',
      title: 'StriveNest Information Security & Confidentiality Policy',
      category: 'POLICY',
      fileType: 'PDF',
      fileSize: '1.8 MB',
      uploadedBy: 'Rajesh Sharma (Super Admin)',
      uploadedDate: '2026-07-01',
    },
    {
      id: 'doc-2',
      title: 'Master Employee Service & Non-Disclosure Agreement (NDA)',
      category: 'CONTRACT',
      fileType: 'PDF',
      fileSize: '3.2 MB',
      uploadedBy: 'Kavita Menon (HR Sub Admin)',
      uploadedDate: '2026-07-10',
    },
    {
      id: 'doc-3',
      title: 'GST Registration Certificate & Tax Identification (07AAAAA0000A1Z5)',
      category: 'TAX',
      fileType: 'PDF',
      fileSize: '950 KB',
      uploadedBy: 'Priya Sundaram (Finance)',
      uploadedDate: '2026-06-15',
    },
    {
      id: 'doc-4',
      title: 'Annual Form 16 & TDS Filing Compliance 2025-26',
      category: 'TAX',
      fileType: 'PDF',
      fileSize: '4.1 MB',
      uploadedBy: 'Priya Sundaram (Finance)',
      uploadedDate: '2026-07-12',
    },
    {
      id: 'doc-5',
      title: 'Code of Conduct & Anti-Harassment Enterprise Guidelines',
      category: 'POLICY',
      fileType: 'PDF',
      fileSize: '2.5 MB',
      uploadedBy: 'Rajesh Sharma (Super Admin)',
      uploadedDate: '2026-05-20',
    },
    {
      id: 'doc-6',
      title: 'Sub-contractor Master Services Agreement (MSA) Template',
      category: 'CONTRACT',
      fileType: 'DOCX',
      fileSize: '1.2 MB',
      uploadedBy: 'Kavita Menon (HR Sub Admin)',
      uploadedDate: '2026-07-18',
    },
  ];

  const vaultItems = documents && documents.length > 0 ? documents : defaultVault;

  const filteredVault = vaultItems.filter((doc) => {
    const matchesCategory =
      selectedCategory === 'ALL' ||
      (selectedCategory === 'POLICY' && doc.category === 'POLICY') ||
      (selectedCategory === 'CONTRACT' && doc.category === 'CONTRACT') ||
      (selectedCategory === 'TAX' && doc.category === 'TAX');

    const matchesSearch =
      doc.title.toLowerCase().includes(docSearch.toLowerCase()) ||
      doc.category.toLowerCase().includes(docSearch.toLowerCase()) ||
      doc.uploadedBy.toLowerCase().includes(docSearch.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    onUpload({
      title,
      category,
      fileType,
      fileSize,
      uploadedBy: 'Rajesh Sharma (Super Admin)',
    });

    setIsModalOpen(false);
    setTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FolderDown className="w-5 h-5 text-indigo-600" /> Secure Document Vault & Vault Storage
          </h2>
          <p className="text-xs text-slate-500">Securely store, categorize, and control access to company policies, employee contracts, and tax compliance documents</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
        >
          <Upload className="w-4 h-4" /> Upload Document to Vault
        </button>
      </div>

      {/* Category Tabs & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-xs">
        <div className="flex flex-wrap items-center gap-1 font-bold">
          {[
            { id: 'ALL', label: 'All Vault Documents' },
            { id: 'POLICY', label: 'Company Policies' },
            { id: 'CONTRACT', label: 'Employee Contracts' },
            { id: 'TAX', label: 'Tax Compliance & GST' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white font-bold shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={docSearch}
            onChange={(e) => setDocSearch(e.target.value)}
            placeholder="Search vault documents..."
            className="w-full px-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-transparent focus:border-blue-500 text-slate-900 dark:text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
        {filteredVault.map((doc) => (
          <div
            key={doc.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span
                  className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                    doc.category === 'POLICY'
                      ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                      : doc.category === 'CONTRACT'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                  }`}
                >
                  {doc.category === 'POLICY' ? 'Company Policy' : doc.category === 'CONTRACT' ? 'Employee Contract' : 'Tax Compliance'}
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  {doc.fileType} • {doc.fileSize}
                </span>
              </div>

              <h3 className="font-bold text-slate-900 dark:text-white text-sm leading-snug">
                {doc.title}
              </h3>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-slate-500 text-[11px]">
              <div>
                <div className="font-semibold text-slate-700 dark:text-slate-300">{doc.uploadedBy}</div>
                <div className="text-[9px] text-slate-400">Vault Encrypted</div>
              </div>

              <button
                onClick={() => alert(`Downloading secure document: "${doc.title}"`)}
                className="px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-300 font-bold flex items-center gap-1 hover:bg-blue-100 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Download
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Document Upload Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs">
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <Upload className="w-5 h-5 text-blue-600" /> Vault Document Upload
            </h3>

            <form onSubmit={handleUploadSubmit} className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Document Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Employee Conduct Policy 2026..."
                  className="w-full mt-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full mt-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="POLICY">Company Policy</option>
                    <option value="CONTRACT">Employee Contract</option>
                    <option value="TAX">Tax Compliance / GST</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300">Confidentiality</label>
                  <select
                    value={confidentiality}
                    onChange={(e) => setConfidentiality(e.target.value as any)}
                    className="w-full mt-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="RESTRICTED">RESTRICTED (Admin Only)</option>
                    <option value="INTERNAL">INTERNAL (Employees)</option>
                    <option value="PUBLIC">PUBLIC</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300">File Type</label>
                  <select
                    value={fileType}
                    onChange={(e) => setFileType(e.target.value)}
                    className="w-full mt-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="PDF">PDF Document (.pdf)</option>
                    <option value="DOCX">Word Document (.docx)</option>
                    <option value="XLSX">Excel Spreadsheet (.xlsx)</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300">Estimated File Size</label>
                  <input
                    type="text"
                    value={fileSize}
                    onChange={(e) => setFileSize(e.target.value)}
                    className="w-full mt-1 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 text-center text-slate-500">
                <Upload className="w-5 h-5 mx-auto mb-1 text-slate-400" />
                <span>Drag and drop file here or click to select</span>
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
                  Upload File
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
// 3. COMPANY SETTINGS MODULE
// ---------------------------------------------------------------------------
export const CompanySettingsModule: React.FC = () => {
  const { tenantSettings, updateSettings, themePreset, setThemePreset } = useAuth();
  const [companyName, setCompanyName] = useState(tenantSettings?.companyName || 'StriveNest Technologies Pvt Ltd');
  const [gstin, setGstin] = useState(tenantSettings?.companyGstin || '07AAAAA0000A1Z5');
  const [address, setAddress] = useState(tenantSettings?.companyAddress || 'Silicon Valley Tech Park, Bangalore');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      companyName,
      companyGstin: gstin,
      companyAddress: address,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Settings className="w-5 h-5 text-blue-600" /> Company Settings & Multi-Tenant Branding
        </h2>
        <p className="text-xs text-slate-500">Global enterprise details, tax identifiers, theme presets, and security policies</p>
      </div>

      {saved && (
        <div className="p-3 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" /> Tenant configuration saved successfully.
        </div>
      )}

      <form onSubmit={handleSave} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-bold text-slate-700 dark:text-slate-300">Company Name</label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full mt-1 p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 dark:text-slate-300">Company GSTIN Number</label>
            <input
              type="text"
              value={gstin}
              onChange={(e) => setGstin(e.target.value)}
              className="w-full mt-1 p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>
        </div>

        <div>
          <label className="font-bold text-slate-700 dark:text-slate-300">Corporate Address</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full mt-1 p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
            <Palette className="w-4 h-4 text-blue-600" /> Tenant Theme Preset
          </label>
          <select
            value={themePreset}
            onChange={(e) => setThemePreset(e.target.value as any)}
            className="w-full mt-1 p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
          >
            <option value="BLUE_CORPORATE">Corporate Blue (StriveNest Default)</option>
            <option value="DARK_EXECUTIVE">Dark Executive</option>
            <option value="SLATE_MODERN">Slate Modern</option>
            <option value="EMERALD_PRO">Emerald Pro</option>
          </select>
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer shadow-md"
        >
          Save Company Settings
        </button>
      </form>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 4. ROLE MANAGEMENT (RBAC) MODULE
// ---------------------------------------------------------------------------
export const RoleManagementModule: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-indigo-600" /> Role-Based Access Control (RBAC)
        </h2>
        <p className="text-xs text-slate-500">System permissions matrix across SuperAdmin, SubAdmin, and Employee roles</p>
      </div>

      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden shadow-sm text-xs">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-800/60 font-bold border-b">
            <tr>
              <th className="p-3.5">Permission Module</th>
              <th className="p-3.5 text-center">SUPER_ADMIN</th>
              <th className="p-3.5 text-center">SUB_ADMIN</th>
              <th className="p-3.5 text-center">EMPLOYEE</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {[
              { module: 'Company Settings & Theme', super: 'Full Access', sub: 'Forbidden', emp: 'Forbidden' },
              { module: 'GST Invoices & Revenue', super: 'Full Access', sub: 'Read Only', emp: 'Forbidden' },
              { module: 'Employee Onboarding & Salaries', super: 'Full Access', sub: 'Dept Only', emp: 'Forbidden' },
              { module: 'Leave Approvals', super: 'Full Access', sub: 'Dept Only', emp: 'Apply Only' },
              { module: 'Attendance Clocking', super: 'Full Access', sub: 'Dept View', emp: 'Self Clock' },
              { module: 'Activity & Audit Security Logs', super: 'Full Access', sub: 'Forbidden', emp: 'Forbidden' },
            ].map((r) => (
              <tr key={r.module} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                <td className="p-3.5 font-bold">{r.module}</td>
                <td className="p-3.5 text-center font-bold text-emerald-600">{r.super}</td>
                <td className="p-3.5 text-center font-semibold text-blue-600">{r.sub}</td>
                <td className="p-3.5 text-center text-slate-400">{r.emp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 5. ACTIVITY LOGS MODULE
// ---------------------------------------------------------------------------
export const ActivityLogsModule: React.FC<{
  activityLogs: ActivityLog[];
  auditLogs: AuditLog[];
}> = ({ activityLogs }) => {
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('ALL');

  const filtered = activityLogs.filter((a) => {
    const user = a.userName || a.actor || 'System User';
    const action = a.action || a.actionType || 'Activity';
    const details = a.details || a.resource || '';
    const ip = a.ipAddress || '';

    const matchesSearch =
      user.toLowerCase().includes(search.toLowerCase()) ||
      action.toLowerCase().includes(search.toLowerCase()) ||
      details.toLowerCase().includes(search.toLowerCase()) ||
      ip.includes(search);
    const matchesRole = filterRole === 'ALL' || a.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const handleExportCSV = () => {
    const headers = 'Timestamp,User,Role,Action,Details,IP Address\n';
    const rows = filtered
      .map((a) => `"${a.timestamp}","${a.userName}","${a.role}","${a.action}","${a.details}","${a.ipAddress}"`)
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'activity_logs_export.csv';
    link.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-600" /> Enterprise Activity Telemetry & Feed
          </h2>
          <p className="text-xs text-slate-500">Real-time user activities, project updates, invoice issuances, and check-ins</p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2 rounded-xl bg-slate-800 dark:bg-slate-700 hover:bg-slate-700 text-white font-bold text-xs shadow-md flex items-center gap-2 cursor-pointer"
        >
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-xs">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search activity by user, action, IP, or details..."
          className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 text-slate-900 dark:text-white focus:outline-none flex-1 max-w-sm"
        />

        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-500">Filter Role:</span>
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none cursor-pointer"
          >
            <option value="ALL">All Roles</option>
            <option value="SUPER_ADMIN">SUPER_ADMIN</option>
            <option value="SUB_ADMIN">SUB_ADMIN</option>
            <option value="EMPLOYEE">EMPLOYEE</option>
          </select>
        </div>
      </div>

      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden shadow-sm text-xs">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-800/60 font-bold border-b border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
            <tr>
              <th className="p-3.5">Timestamp</th>
              <th className="p-3.5">User Name</th>
              <th className="p-3.5">Role</th>
              <th className="p-3.5">Action Executed</th>
              <th className="p-3.5">Telemetry Details</th>
              <th className="p-3.5">IP Address</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.map((a) => (
              <tr key={a.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30">
                <td className="p-3.5 font-mono text-slate-400">{a.timestamp}</td>
                <td className="p-3.5 font-bold text-slate-900 dark:text-white">{a.userName}</td>
                <td className="p-3.5 font-semibold text-blue-600">{a.role}</td>
                <td className="p-3.5 font-bold text-emerald-600">{a.action}</td>
                <td className="p-3.5 text-slate-500">{a.details}</td>
                <td className="p-3.5 font-mono text-[10px] text-slate-400">{a.ipAddress}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 5B. AUDIT LOGS MODULE (COMPREHENSIVE GOVERNANCE AUDIT TRAIL)
// ---------------------------------------------------------------------------
export const AuditLogsModule: React.FC<{
  auditLogs: AuditLog[];
}> = ({ auditLogs }) => {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Fallback demo audit data if empty
  const defaultAuditLogs: AuditLog[] = [
    {
      id: 'aud-1',
      date: '2026-07-22',
      time: '10:14:22 AM',
      userName: 'Rajesh Sharma',
      role: 'SUPER_ADMIN',
      action: 'Login History',
      category: 'Authentication',
      ipAddress: '182.72.112.45',
      device: 'MacBook Pro 16',
      browser: 'Chrome 126.0',
      status: 'SUCCESS',
      details: 'Super Admin successfully authenticated via OAuth gateway.',
    },
    {
      id: 'aud-2',
      date: '2026-07-22',
      time: '09:45:00 AM',
      userName: 'Ananya Roy',
      role: 'SUB_ADMIN',
      action: 'Role Changes',
      category: 'Security',
      ipAddress: '182.72.112.50',
      device: 'Windows 11 Workstation',
      browser: 'Edge 125.0',
      status: 'SUCCESS',
      details: 'Elevated Vikram Patel rights to Engineering Team Lead.',
    },
    {
      id: 'aud-3',
      date: '2026-07-22',
      time: '09:30:15 AM',
      userName: 'Rajesh Sharma',
      role: 'SUPER_ADMIN',
      action: 'Employee Created',
      category: 'HR & Employee',
      ipAddress: '182.72.112.45',
      device: 'MacBook Pro 16',
      browser: 'Chrome 126.0',
      status: 'SUCCESS',
      details: 'Onboarded Rahul Sen into Software Engineering dept.',
    },
    {
      id: 'aud-4',
      date: '2026-07-21',
      time: '05:12:44 PM',
      userName: 'Vikram Patel',
      role: 'EMPLOYEE',
      action: 'Password Changes',
      category: 'Security',
      ipAddress: '106.208.44.12',
      device: 'MacBook Air M2',
      browser: 'Safari 17.4',
      status: 'SUCCESS',
      details: 'User initiated and confirmed password rotation.',
    },
    {
      id: 'aud-5',
      date: '2026-07-21',
      time: '03:10:00 PM',
      userName: 'Suresh Menon',
      role: 'SUB_ADMIN',
      action: 'Invoice Changes',
      category: 'Operations & Finance',
      ipAddress: '182.72.112.88',
      device: 'Linux Workstation',
      browser: 'Firefox 127.0',
      status: 'SUCCESS',
      details: 'Generated 18% GST Invoice #1002 for Tata Consultancy Services.',
    },
    {
      id: 'aud-6',
      date: '2026-07-21',
      time: '02:00:10 PM',
      userName: 'Ananya Roy',
      role: 'SUB_ADMIN',
      action: 'Leave Approval Logs',
      category: 'HR & Employee',
      ipAddress: '182.72.112.50',
      device: 'Windows 11 Workstation',
      browser: 'Edge 125.0',
      status: 'SUCCESS',
      details: 'Approved 3 Days Casual Leave for Vikram Patel.',
    },
    {
      id: 'aud-7',
      date: '2026-07-20',
      time: '11:22:18 AM',
      userName: 'Rajesh Sharma',
      role: 'SUPER_ADMIN',
      action: 'Department Created',
      category: 'System Config',
      ipAddress: '182.72.112.45',
      device: 'MacBook Pro 16',
      browser: 'Chrome 126.0',
      status: 'SUCCESS',
      details: 'Initialized Cyber Security & Cloud DevOps division.',
    },
    {
      id: 'aud-8',
      date: '2026-07-20',
      time: '08:00:00 AM',
      userName: 'Unknown IP',
      role: 'UNAUTHENTICATED',
      action: 'Login History',
      category: 'Authentication',
      ipAddress: '45.122.90.10',
      device: 'Linux PC',
      browser: 'Chrome 110.0',
      status: 'FAILED',
      details: 'Invalid credentials attempt blocked by rate-limiter.',
    },
  ];

  const [sortOrder, setSortOrder] = useState<'NEWEST' | 'OLDEST'>('NEWEST');

  const logsToDisplay = auditLogs && auditLogs.length > 0 ? auditLogs : defaultAuditLogs;

  const filtered = logsToDisplay
    .filter((log) => {
      const user = log.userName || log.actor || 'System User';
      const action = log.action || log.actionType || 'System Event';
      const details = log.details || log.resource || '';
      const ip = log.ipAddress || '';

      const matchesSearch =
        user.toLowerCase().includes(search.toLowerCase()) ||
        action.toLowerCase().includes(search.toLowerCase()) ||
        details.toLowerCase().includes(search.toLowerCase()) ||
        ip.includes(search);
      const matchesCat = categoryFilter === 'ALL' || (log.category && log.category === categoryFilter);
      const matchesStat = statusFilter === 'ALL' || (log.status && log.status === statusFilter);
      return matchesSearch && matchesCat && matchesStat;
    })
    .sort((a, b) => {
      const timeA = new Date(a.date || a.timestamp || '2026-07-22').getTime();
      const timeB = new Date(b.date || b.timestamp || '2026-07-22').getTime();
      return sortOrder === 'NEWEST' ? timeB - timeA : timeA - timeB;
    });

  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleExportCSV = () => {
    const headers = 'Date,Time,User,Role,Action,Category,IP Address,Device,Browser,Status,Details\n';
    const rows = filtered
      .map(
        (l) =>
          `"${l.date}","${l.time}","${l.userName}","${l.role}","${l.action}","${l.category}","${l.ipAddress}","${l.device}","${l.browser}","${l.status}","${l.details}"`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'strivenest_audit_logs.csv';
    link.click();
  };

  const handleExportExcel = () => {
    const headers = 'Date\tTime\tUser\tRole\tAction\tCategory\tIP Address\tDevice\tBrowser\tStatus\tDetails\n';
    const rows = filtered
      .map(
        (l) =>
          `${l.date}\t${l.time}\t${l.userName}\t${l.role}\t${l.action}\t${l.category}\t${l.ipAddress}\t${l.device}\t${l.browser}\t${l.status}\t${l.details}`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'strivenest_audit_logs.xls';
    link.click();
  };

  const handlePrintOrPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-600" /> Immutable Enterprise Audit Logs & Governance
          </h2>
          <p className="text-xs text-slate-500">
            Login/Logout history, password updates, user management, break timings, financial changes, and role privilege elevations
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> CSV
          </button>
          <button
            onClick={handleExportExcel}
            className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Excel
          </button>
          <button
            onClick={handlePrintOrPDF}
            className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> Print / PDF
          </button>
        </div>
      </div>

      {/* Search, Category, Status & Sort Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-xs">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search audit trail by user, IP, device, action..."
          className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 text-slate-900 dark:text-white focus:outline-none flex-1 max-w-sm"
        />

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-slate-500">Category:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none cursor-pointer font-medium"
            >
              <option value="ALL">All Categories</option>
              <option value="Authentication">Authentication</option>
              <option value="User Management">User Management</option>
              <option value="Employee Management">Employee Management</option>
              <option value="Project Management">Project Management</option>
              <option value="Attendance">Attendance</option>
              <option value="Leave Management">Leave Management</option>
              <option value="Finance">Finance</option>
              <option value="Settings">Settings</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="font-bold text-slate-500">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none cursor-pointer font-medium"
            >
              <option value="ALL">All Statuses</option>
              <option value="SUCCESS">SUCCESS</option>
              <option value="FAILED">FAILED</option>
              <option value="WARNING">WARNING</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="font-bold text-slate-500">Sort:</span>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as any)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none cursor-pointer font-medium"
            >
              <option value="NEWEST">Newest First</option>
              <option value="OLDEST">Oldest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden shadow-sm text-xs">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-800/60 font-bold border-b border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
            <tr>
              <th className="p-3.5">Date & Time</th>
              <th className="p-3.5">User & Role</th>
              <th className="p-3.5">Action Event</th>
              <th className="p-3.5">Category</th>
              <th className="p-3.5">IP Address & Device</th>
              <th className="p-3.5">Browser</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5">Audit Trail Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {paginated.map((log) => {
              const uName = log.userName || log.actor || 'System User';
              const logDate = log.date || (log.timestamp ? log.timestamp.split(' ')[0] : '2026-07-22');
              const logTime = log.time || (log.timestamp ? log.timestamp.split(' ')[1] || '10:00 AM' : '10:00 AM');
              const act = log.action || log.actionType || 'System Event';
              const cat = log.category || 'Governance';
              const ip = log.ipAddress || '182.72.112.45';
              const dev = log.device || 'MacBook Pro';
              const browser = log.browser || 'Chrome 126';
              const stat = log.status || 'SUCCESS';
              const det = log.details || log.resource || 'Action logged';

              return (
                <tr key={log.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30">
                  <td className="p-3.5">
                    <div className="font-bold text-slate-900 dark:text-white">{logDate}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{logTime}</div>
                  </td>
                  <td className="p-3.5">
                    <div className="font-bold text-slate-900 dark:text-white">{uName}</div>
                    <div className="text-[10px] font-semibold text-blue-600">{log.role}</div>
                  </td>
                  <td className="p-3.5 font-bold text-indigo-600 dark:text-indigo-400">{act}</td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-bold text-[10px] text-slate-700 dark:text-slate-300">
                      {cat}
                    </span>
                  </td>
                  <td className="p-3.5">
                    <div className="font-mono text-slate-800 dark:text-slate-200">{ip}</div>
                    <div className="text-[10px] text-slate-400">{dev}</div>
                  </td>
                  <td className="p-3.5 text-slate-500 text-[10px]">{browser}</td>
                  <td className="p-3.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-extrabold text-[10px] ${
                        stat === 'SUCCESS'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : stat === 'FAILED'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {stat}
                    </span>
                  </td>
                  <td className="p-3.5 text-slate-500 max-w-xs">{det}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <div>
            Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, filtered.length)} of {filtered.length} entries
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="px-3 py-1 rounded-lg border text-slate-700 dark:text-slate-300 disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>
            <span className="font-bold text-slate-900 dark:text-white">
              Page {currentPage} of {totalPages}
            </span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="px-3 py-1 rounded-lg border text-slate-700 dark:text-slate-300 disabled:opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 6. BACKUP & RESTORE MODULE
// ---------------------------------------------------------------------------
export const BackupRestoreModule: React.FC = () => {
  const [restored, setRestored] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <DatabaseBackup className="w-5 h-5 text-purple-600" /> PostgreSQL Database Backup & Restore
        </h2>
        <p className="text-xs text-slate-500">Database snapshot backups, seed validation, and disaster recovery</p>
      </div>

      {restored && (
        <div className="p-3 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" /> Database state refreshed and verified.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Export PostgreSQL Dump</h3>
          <p className="text-xs text-slate-500">Generate a complete SQL seed dump containing users, invoices, and attendance logs.</p>
          <button
            onClick={() => alert('PostgreSQL backup SQL dump generated and downloaded.')}
            className="px-4 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Export SQL Dump
          </button>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Restore Seed Data</h3>
          <p className="text-xs text-slate-500">Re-verify database consistency and reset mock seed state.</p>
          <button
            onClick={() => {
              setRestored(true);
              setTimeout(() => setRestored(false), 3000);
            }}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> Reset Database Seeds
          </button>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 7. DAILY WORK REPORT MODULE
// ---------------------------------------------------------------------------
export const DailyReportModule: React.FC<{
  reports: DailyWorkReport[];
  onSubmitReport: (data: Partial<DailyWorkReport>) => void;
}> = ({ reports, onSubmitReport }) => {
  const [tasksCompleted, setTasksCompleted] = useState('');
  const [hoursWorked, setHoursWorked] = useState(8);
  const [blockers, setBlockers] = useState('None');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitReport({
      employeeName: 'Vikram Patel',
      date: new Date().toISOString().substring(0, 10),
      tasksCompleted,
      hoursWorked: Number(hoursWorked),
      blockers,
    });
    setTasksCompleted('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-emerald-600" /> Daily Work Report Submission
        </h2>
        <p className="text-xs text-slate-500">Submit accomplishments, hours logged, and impediment disclosures</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
        <div>
          <label className="font-bold text-slate-700 dark:text-slate-300">Tasks Completed Today</label>
          <textarea
            required
            rows={3}
            value={tasksCompleted}
            onChange={(e) => setTasksCompleted(e.target.value)}
            placeholder="e.g. Implemented JWT authentication and GST invoice PDF templates..."
            className="w-full mt-1 p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-bold text-slate-700 dark:text-slate-300">Hours Logged Today</label>
            <input
              type="number"
              required
              value={hoursWorked}
              onChange={(e) => setHoursWorked(Number(e.target.value))}
              className="w-full mt-1 p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
            />
          </div>
          <div>
            <label className="font-bold text-slate-700 dark:text-slate-300">Blockers / Challenges</label>
            <input
              type="text"
              value={blockers}
              onChange={(e) => setBlockers(e.target.value)}
              className="w-full mt-1 p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer"
        >
          Submit Daily Work Report
        </button>
      </form>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 8. PROFILE MODULE
// ---------------------------------------------------------------------------
export const ProfileModule: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <User className="w-5 h-5 text-blue-600" /> Account Profile & Settings
        </h2>
        <p className="text-xs text-slate-500">Personal details, contact info, and security credentials</p>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-6">
        <img src={user?.avatar} alt={user?.name} className="w-20 h-20 rounded-2xl object-cover ring-4 ring-blue-500/30" />
        <div className="space-y-1 text-xs">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">{user?.name}</h3>
          <div className="text-blue-600 font-bold">{user?.designation}</div>
          <div className="text-slate-500">{user?.email} • {user?.phone}</div>
          <div className="text-slate-400">Employee ID: {user?.employeeId} • Joined: {user?.joiningDate}</div>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 9. NOTIFICATIONS MODULE
// ---------------------------------------------------------------------------
export const NotificationsModule: React.FC<{
  notifications?: NotificationItem[];
}> = ({ notifications = [] }) => {
  const defaultList: NotificationItem[] = [
    {
      id: 'n1',
      title: 'Leave Request Approved',
      message: 'Your 3 days casual leave request was approved by Sub Admin Ananya Roy.',
      timestamp: '10 minutes ago',
      category: 'LEAVE',
      read: false,
    },
    {
      id: 'n2',
      title: 'Monthly Salary Credit',
      message: 'Net Salary of ₹84,500 credited for Month 2026-07. Payslip generated.',
      timestamp: '2 hours ago',
      category: 'SYSTEM',
      read: true,
    },
    {
      id: 'n3',
      title: 'New Task Assigned: Cloud Migration',
      message: 'You have been assigned to task CS-101 in Cloud Migration phase 2.',
      timestamp: 'Yesterday',
      category: 'PROJECT',
      read: true,
    },
  ];

  const items = notifications.length > 0 ? notifications : defaultList;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Bell className="w-5 h-5 text-blue-600" /> System Notifications & Broadcast Center
        </h2>
        <p className="text-xs text-slate-500">Real-time alerts, project updates, payroll slips, and approvals</p>
      </div>

      <div className="space-y-3 max-w-4xl">
        {items.map((item) => (
          <div
            key={item.id}
            className={`p-4 rounded-2xl border text-xs space-y-1 transition-all ${
              item.read
                ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-80'
                : 'bg-blue-50/60 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-slate-900 dark:text-white text-sm">{item.title}</span>
              <span className="text-[10px] font-mono text-slate-400">{item.timestamp}</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300">{item.message}</p>
            <div className="pt-1 flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-[10px] font-bold">
                {item.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 10. REPORTS & ANALYTICS MODULE (WITH REAL CSV / PDF EXPORT)
// ---------------------------------------------------------------------------
export const ReportsAnalyticsModule: React.FC = () => {
  const handleExportCSV = (reportType: 'ANALYTICS' | 'PAYROLL' | 'ATTENDANCE') => {
    let filename = 'strivenest_report';
    let headers: string[] = [];
    let rows: (string | number)[][] = [];

    if (reportType === 'ANALYTICS') {
      filename = 'strivenest_analytics_metrics_2026';
      headers = ['Metric Name', 'Monthly Value', 'Target', 'Growth %', 'Status'];
      rows = [
        ['Monthly Recurring Revenue', '₹85,00,000', '₹80,00,000', '+18.5%', 'EXCEEDED'],
        ['Total Payroll Expenditure', '₹18,40,000', '₹20,00,000', '-8.0%', 'OPTIMAL'],
        ['Avg Employee Performance Score', '94.2%', '90.0%', '+4.2%', 'EXCELLENT'],
        ['GST Output Tax Collected', '₹15,30,000', '₹14,00,000', '+9.2%', 'COMPLIANT'],
        ['Active Projects Delivered', '18 Projects', '15 Projects', '+20.0%', 'ON_SCHEDULE'],
      ];
    } else if (reportType === 'PAYROLL') {
      filename = 'strivenest_payroll_summary_july_2026';
      headers = ['Employee ID', 'Employee Name', 'Designation', 'Gross Salary', 'PF/ESI Deductions', 'TDS Tax', 'Net Disbursed'];
      rows = [
        ['SN-001', 'Rajesh Sharma', 'Executive Administrator', '₹2,50,000', '₹12,000', '₹25,000', '₹2,13,000'],
        ['SN-002', 'Ananya Roy', 'Lead UI/UX Designer', '₹1,80,000', '₹9,600', '₹18,000', '₹1,52,400'],
        ['SN-003', 'Vikram Patel', 'Senior Full Stack Developer', '₹1,50,000', '₹8,000', '₹15,000', '₹1,27,000'],
        ['SN-004', 'Priya Sundaram', 'Financial Analyst', '₹1,30,000', '₹6,500', '₹13,000', '₹1,10,500'],
        ['SN-005', 'Siddharth Nair', 'DevOps & Cloud Engineer', '₹1,40,000', '₹7,200', '₹14,000', '₹1,18,800'],
      ];
    } else if (reportType === 'ATTENDANCE') {
      filename = 'strivenest_attendance_logs_july_2026';
      headers = ['Employee Name', 'Date', 'Check In', 'Check Out', 'Hours Worked', 'Status', 'IP Location'];
      rows = [
        ['Vikram Patel', '2026-07-23', '09:00 AM', '06:00 PM', '8.5', 'PRESENT', '192.168.1.102 (HQ Office)'],
        ['Ananya Roy', '2026-07-23', '09:15 AM', '06:15 PM', '8.2', 'PRESENT', '192.168.1.108 (HQ Office)'],
        ['Priya Sundaram', '2026-07-23', '08:50 AM', '05:50 PM', '8.5', 'PRESENT', '192.168.1.115 (HQ Office)'],
        ['Siddharth Nair', '2026-07-23', '09:05 AM', '06:00 PM', '8.4', 'PRESENT', '10.0.4.12 (VPN Secure)'],
        ['Kavita Menon', '2026-07-23', '09:30 AM', '06:30 PM', '8.0', 'PRESENT', '192.168.1.140 (HQ Office)'],
      ];
    }

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((row) => row.map((cell) => `"${cell}"`).join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${filename}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = (title: string, reportType: 'ANALYTICS' | 'PAYROLL' | 'ATTENDANCE') => {
    let headers: string[] = [];
    let rows: (string | number)[][] = [];

    if (reportType === 'ANALYTICS') {
      headers = ['Metric Name', 'Monthly Value', 'Target', 'Growth %', 'Status'];
      rows = [
        ['Monthly Recurring Revenue', '₹85,00,000', '₹80,00,000', '+18.5%', 'EXCEEDED'],
        ['Total Payroll Expenditure', '₹18,40,000', '₹20,00,000', '-8.0%', 'OPTIMAL'],
        ['Avg Employee Performance Score', '94.2%', '90.0%', '+4.2%', 'EXCELLENT'],
        ['GST Output Tax Collected', '₹15,30,000', '₹14,00,000', '+9.2%', 'COMPLIANT'],
      ];
    } else if (reportType === 'PAYROLL') {
      headers = ['Employee Name', 'Designation', 'Gross Salary', 'PF/ESI Deductions', 'TDS Tax', 'Net Disbursed'];
      rows = [
        ['Rajesh Sharma', 'Executive Administrator', '₹2,50,000', '₹12,000', '₹25,000', '₹2,13,000'],
        ['Ananya Roy', 'Lead UI/UX Designer', '₹1,80,000', '₹9,600', '₹18,000', '₹1,52,400'],
        ['Vikram Patel', 'Senior Full Stack Developer', '₹1,50,000', '₹8,000', '₹15,000', '₹1,27,000'],
        ['Priya Sundaram', 'Financial Analyst', '₹1,30,000', '₹6,500', '₹13,000', '₹1,10,500'],
      ];
    } else {
      headers = ['Employee Name', 'Date', 'Check In', 'Check Out', 'Hours Worked', 'Status'];
      rows = [
        ['Vikram Patel', '2026-07-23', '09:00 AM', '06:00 PM', '8.5 hrs', 'PRESENT'],
        ['Ananya Roy', '2026-07-23', '09:15 AM', '06:15 PM', '8.2 hrs', 'PRESENT'],
        ['Priya Sundaram', '2026-07-23', '08:50 AM', '05:50 PM', '8.5 hrs', 'PRESENT'],
        ['Siddharth Nair', '2026-07-23', '09:05 AM', '06:00 PM', '8.4 hrs', 'PRESENT'],
      ];
    }

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${title}</title>
          <style>
            body { font-family: system-ui, -apple-system, sans-serif; padding: 30px; color: #0f172a; }
            .header { display: flex; justify-content: space-between; align-items: center; border-b: 2px solid #2563eb; padding-bottom: 15px; margin-bottom: 20px; }
            .title { font-size: 20px; font-weight: bold; color: #1e3a8a; }
            .meta { font-size: 11px; color: #64748b; }
            table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 12px; }
            th, td { border: 1px solid #cbd5e1; padding: 10px 12px; text-align: left; }
            th { background-color: #f1f5f9; font-weight: bold; color: #334155; }
            tr:nth-child(even) { background-color: #f8fafc; }
            .footer { margin-top: 40px; font-size: 10px; color: #94a3b8; text-align: center; border-t: 1px solid #e2e8f0; padding-top: 15px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div class="title">StriveNest Technologies Pvt Ltd</div>
              <div classmeta>${title}</div>
            </div>
            <div className="meta" style="text-align: right;">
              <div>Generated: ${new Date().toLocaleString()}</div>
              <div>Confidential Audit Statement</div>
            </div>
          </div>

          <table>
            <thead>
              <tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${rows.map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>

          <div class="footer">
            StriveNest Technologies Enterprise ERP • Official Offline Analytics & Payroll Report
          </div>
          <script>
            window.onload = function() {
              window.print();
            };
          </script>
        </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-blue-600" /> Enterprise Reports & Executive Analytics Export
        </h2>
        <p className="text-xs text-slate-500">Export generated business metrics, payroll summaries, and attendance logs into CSV or PDF formats for offline reporting</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
        {/* Analytics Executive Report */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 font-bold text-[10px]">
              FINANCIAL ANALYTICS
            </span>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Key Business Metrics & Revenue</h3>
            <p className="text-slate-500 leading-relaxed">
              Monthly revenue breakdown, payroll expenditure ratios, employee performance scores, and GST tax collection statistics.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
            <button
              onClick={() => handleExportCSV('ANALYTICS')}
              className="flex-1 py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-blue-600" /> Export CSV
            </button>
            <button
              onClick={() => handleExportPDF('Executive Business Metrics Report', 'ANALYTICS')}
              className="flex-1 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Export PDF
            </button>
          </div>
        </div>

        {/* Payroll Summary Report */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 font-bold text-[10px]">
              PAYROLL & COMPLIANCE
            </span>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Payroll Disbursal & Tax Compliance</h3>
            <p className="text-slate-500 leading-relaxed">
              Gross salary calculations, Provident Fund (PF), ESI deductions, TDS income tax withheld, and net disbursed amounts.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
            <button
              onClick={() => handleExportCSV('PAYROLL')}
              className="flex-1 py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-blue-600" /> Export CSV
            </button>
            <button
              onClick={() => handleExportPDF('Monthly Payroll Disbursal Summary', 'PAYROLL')}
              className="flex-1 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Export PDF
            </button>
          </div>
        </div>

        {/* Attendance & Punctuality Report */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 font-bold text-[10px]">
              ATTENDANCE LOGS
            </span>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Employee Attendance & IP Logs</h3>
            <p className="text-slate-500 leading-relaxed">
              Daily check-in / check-out timestamps, break durations, verified IP addresses, and total monthly working hours logged.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
            <button
              onClick={() => handleExportCSV('ATTENDANCE')}
              className="flex-1 py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-blue-600" /> Export CSV
            </button>
            <button
              onClick={() => handleExportPDF('Employee Attendance & IP Logs Statement', 'ATTENDANCE')}
              className="flex-1 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Export PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
