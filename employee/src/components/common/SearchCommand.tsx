import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Command,
  X,
  LayoutDashboard,
  Users,
  Briefcase,
  Calendar,
  FileText,
  DollarSign,
  Settings,
  Bell,
  Clock,
  Sparkles,
  ArrowRight,
  Star,
  CheckCircle2,
  Keyboard,
} from 'lucide-react';

interface SearchCommandProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (moduleId: string) => void;
  favorites?: string[];
  onToggleFavorite?: (moduleId: string) => void;
}

const ALL_SEARCHABLE_MODULES = [
  { id: 'executive_dashboard', title: 'Executive Dashboard', category: 'Dashboards', icon: <LayoutDashboard className="w-4 h-4 text-blue-500" /> },
  { id: 'my_dashboard', title: 'My Personal Dashboard', category: 'Dashboards', icon: <LayoutDashboard className="w-4 h-4 text-indigo-500" /> },
  { id: 'employees', title: 'Employee Directory & Management', category: 'Workforce', icon: <Users className="w-4 h-4 text-emerald-500" /> },
  { id: 'subadmins', title: 'Sub Admin Governance', category: 'Workforce', icon: <Users className="w-4 h-4 text-sky-500" /> },
  { id: 'attendance', title: 'Attendance Tracker & Logs', category: 'Workforce', icon: <Clock className="w-4 h-4 text-teal-500" /> },
  { id: 'leaves', title: 'Leave Approvals & Calendar', category: 'Workforce', icon: <Calendar className="w-4 h-4 text-amber-500" /> },
  { id: 'performance_reviews', title: 'Performance Reviews & KPIs', category: 'Workforce', icon: <Sparkles className="w-4 h-4 text-purple-500" /> },
  { id: 'resource_allocation', title: 'Resource Allocation Matrix', category: 'Workforce', icon: <Briefcase className="w-4 h-4 text-pink-500" /> },
  { id: 'shift_schedules', title: 'Smart Shift Scheduler', category: 'Workforce', icon: <Clock className="w-4 h-4 text-indigo-500" /> },
  { id: 'payroll', title: 'Payroll & Disbursal Center', category: 'Workforce', icon: <DollarSign className="w-4 h-4 text-emerald-600" /> },
  { id: 'projects', title: 'Project Management Board', category: 'Projects', icon: <Briefcase className="w-4 h-4 text-blue-600" /> },
  { id: 'tasks', title: 'Tasks & Sprint Kanban', category: 'Projects', icon: <CheckCircle2 className="w-4 h-4 text-cyan-500" /> },
  { id: 'calendar', title: 'Company Event Calendar', category: 'Projects', icon: <Calendar className="w-4 h-4 text-violet-500" /> },
  { id: 'clients', title: 'Client Directory & Accounts', category: 'Clients', icon: <Users className="w-4 h-4 text-amber-600" /> },
  { id: 'invoices', title: 'Invoices, GST & Payments', category: 'Clients', icon: <DollarSign className="w-4 h-4 text-emerald-500" /> },
  { id: 'departments', title: 'Departments & Teams', category: 'Organization', icon: <Briefcase className="w-4 h-4 text-slate-500" /> },
  { id: 'documents', title: 'Document Vault & Files', category: 'Organization', icon: <FileText className="w-4 h-4 text-blue-400" /> },
  { id: 'reports', title: 'Reports & Analytics Center', category: 'Analytics', icon: <FileText className="w-4 h-4 text-orange-500" /> },
  { id: 'activity_logs', title: 'Audit & Activity Logs', category: 'Administration', icon: <Clock className="w-4 h-4 text-rose-500" /> },
  { id: 'activity_timeline', title: 'Live Activity Timeline', category: 'Administration', icon: <Clock className="w-4 h-4 text-purple-500" /> },
  { id: 'email_alerts', title: 'Email Center & Templates', category: 'Administration', icon: <Bell className="w-4 h-4 text-blue-500" /> },
  { id: 'settings', title: 'Company & System Settings', category: 'Administration', icon: <Settings className="w-4 h-4 text-slate-600 dark:text-slate-300" /> },
  { id: 'profile', title: 'User Profile & Preferences', category: 'Administration', icon: <Users className="w-4 h-4 text-emerald-500" /> },
];

export const SearchCommandModal: React.FC<SearchCommandProps> = ({
  isOpen,
  onClose,
  onNavigate,
  favorites = [],
  onToggleFavorite,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const filtered = ALL_SEARCHABLE_MODULES.filter((m) =>
    m.title.toLowerCase().includes(query.toLowerCase()) ||
    m.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      onNavigate(filtered[selectedIndex].id);
      onClose();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-20 p-4 animate-in fade-in duration-200 select-none">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col">
        {/* Search Header Input */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Type a command or search modules, employees, clients..."
            className="w-full bg-transparent text-sm font-medium text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Results */}
        <div className="p-2 max-h-96 overflow-y-auto space-y-1">
          {filtered.length > 0 ? (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              const isFav = favorites.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`px-3 py-2.5 rounded-2xl flex items-center justify-between gap-3 cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-xl ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-100 dark:bg-slate-800'
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs font-bold leading-tight">{item.title}</div>
                      <div
                        className={`text-[10px] ${
                          isSelected ? 'text-blue-100' : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {item.category}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {onToggleFavorite && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(item.id);
                        }}
                        className={`p-1.5 rounded-lg transition-colors ${
                          isFav
                            ? 'text-amber-400 hover:text-amber-300'
                            : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                        }`}
                        title={isFav ? 'Unpin from favorites' : 'Pin to favorites'}
                      >
                        <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-amber-400' : ''}`} />
                      </button>
                    )}
                    <ArrowRight className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'opacity-0'}`} />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-xs text-slate-400 dark:text-slate-500">
              No matching ERP modules found for "{query}".
            </div>
          )}
        </div>

        {/* Keyboard Hints Footer */}
        <div className="px-4 py-3 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-500 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded text-slate-700 dark:text-slate-300 font-mono">
                ↑↓
              </kbd>{' '}
              Navigate
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded text-slate-700 dark:text-slate-300 font-mono">
                ↵
              </kbd>{' '}
              Select
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded text-slate-700 dark:text-slate-300 font-mono">
                ESC
              </kbd>{' '}
              Close
            </span>
          </div>
          <div className="font-bold text-blue-600 dark:text-blue-400">STRIVENEST ERP</div>
        </div>
      </div>
    </div>
  );
};

export const KeyboardShortcutHelpModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'Ctrl + K', description: 'Open Global Command Palette Search' },
    { key: 'Ctrl + /', description: 'Show Keyboard Shortcuts Dialog' },
    { key: 'Ctrl + D', description: 'Navigate to Executive Dashboard' },
    { key: 'Ctrl + P', description: 'Navigate to Projects Board' },
    { key: 'Ctrl + E', description: 'Navigate to Employee Directory' },
    { key: 'Ctrl + N', description: 'View Unread System Notifications' },
    { key: 'Ctrl + S', description: 'Open Company & System Settings' },
    { key: 'ESC', description: 'Close active popups or dialog modals' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200 select-none">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl max-w-md w-full p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Keyboard Shortcuts</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2 max-h-80 overflow-y-auto">
          {shortcuts.map((sc, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between gap-3 text-xs"
            >
              <span className="text-slate-600 dark:text-slate-300 font-medium">{sc.description}</span>
              <kbd className="px-2 py-1 rounded bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-mono font-bold text-[10px] shrink-0">
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-md transition-all"
        >
          Got it
        </button>
      </div>
    </div>
  );
};
