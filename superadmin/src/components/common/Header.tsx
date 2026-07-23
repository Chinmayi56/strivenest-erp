import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { UserSettingsModal } from './UserSettingsModal';
import { ThemeToggle } from './ThemeToggle';
import { SearchCommandModal, KeyboardShortcutHelpModal } from './SearchCommand';
import {
  Bell,
  Search,
  Sun,
  Moon,
  LogOut,
  User as UserIcon,
  ChevronDown,
  CheckCheck,
  ShieldCheck,
  Calendar,
  Users,
  Briefcase,
  Clock,
  Building2,
  X,
  Filter,
  Settings,
  HelpCircle,
  Keyboard,
  Star,
  ChevronRight,
  Laptop,
} from 'lucide-react';

interface HeaderProps {
  onToggleSidebar?: () => void;
  title?: string;
  subtitle?: string;
  activeModule?: string;
  onNavigate?: (moduleId: string) => void;
  favorites?: string[];
  onToggleFavorite?: (moduleId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  activeModule = 'executive_dashboard',
  onNavigate,
  favorites = [],
  onToggleFavorite,
}) => {
  const { user, portalRole, isDarkMode, toggleDarkMode, logout } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isShortcutsHelpOpen, setIsShortcutsHelpOpen] = useState(false);
  const [notificationCategory, setNotificationCategory] = useState<'ALL' | 'LEAVE' | 'PAYROLL' | 'PROJECT'>('ALL');

  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Global Keyboard Shortcuts Listener (Ctrl+K, Ctrl+/, Ctrl+D, Ctrl+P, Ctrl+E, Ctrl+N, Ctrl+S)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen(true);
      } else if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault();
        setIsShortcutsHelpOpen(true);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        onNavigate?.('executive_dashboard');
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        onNavigate?.('projects');
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        onNavigate?.('employees');
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setShowNotifications((prev) => !prev);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        onNavigate?.('settings');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNavigate]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const [notificationList, setNotificationList] = useState([
    {
      id: 'n-1',
      title: 'New Leave Request Received',
      message: 'Vikram Patel requested 3 days Casual Leave (Aug 01 - Aug 03).',
      time: '10 min ago',
      category: 'LEAVE',
      read: false,
    },
    {
      id: 'n-2',
      title: 'Monthly Payroll Processing Deadline',
      message: 'July payroll disbursal due in 3 days. Total pending payouts: ₹18.4 Lakhs.',
      time: '1 hour ago',
      category: 'PAYROLL',
      read: false,
    },
    {
      id: 'n-3',
      title: 'Urgent Project Milestone Delayed',
      message: 'Cloud Migration Phase 2 flagged urgent - API testing delayed by 2 days.',
      time: '2 hours ago',
      category: 'PROJECT',
      read: false,
    },
    {
      id: 'n-4',
      title: 'GST Invoice Payment Verified',
      message: 'Infosys Global Services paid ₹21,24,000 for Invoice #INV-2026-1001.',
      time: '4 hours ago',
      category: 'PAYROLL',
      read: true,
    },
  ]);

  const unreadCount = notificationList.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotificationList(notificationList.map((n) => ({ ...n, read: true })));
  };

  const getPortalLabel = () => {
    switch (portalRole) {
      case 'SUPER_ADMIN':
        return 'Super Admin';
      case 'SUB_ADMIN':
        return 'Sub Admin';
      case 'EMPLOYEE':
        return 'Employee';
      default:
        return 'ERP Workspace';
    }
  };

  const getRoleBadgeStyle = () => {
    switch (portalRole) {
      case 'SUPER_ADMIN':
        return 'bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800';
      case 'SUB_ADMIN':
        return 'bg-sky-100 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800';
      case 'EMPLOYEE':
        return 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      default:
        return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
    }
  };

  const formatModuleName = (id: string) => {
    return id
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 h-[72px] flex items-center transition-colors px-6 select-none shadow-sm">
        <div className="w-full flex items-center justify-between gap-4">
          {/* Left: Breadcrumbs & Active Module Title (No duplicated logo!) */}
          <div className="flex flex-col justify-center">
            {/* Breadcrumb Trail */}
            <nav className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {getPortalLabel()}
              </span>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              <span className="text-slate-800 dark:text-slate-200 font-bold capitalize">
                {formatModuleName(activeModule)}
              </span>
            </nav>

            {/* Title */}
            <h1 className="text-base font-extrabold text-slate-900 dark:text-white leading-tight">
              {title || formatModuleName(activeModule)}
            </h1>
          </div>

          {/* Center: Enterprise Global Command Search Trigger Bar (Ctrl + K) */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
            <button
              onClick={() => setIsCommandOpen(true)}
              className="w-full px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 transition-all shadow-inner group"
            >
              <div className="flex items-center gap-2.5">
                <Search className="w-4 h-4 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
                <span className="font-medium text-slate-600 dark:text-slate-300">
                  Global Search (Ctrl + K)...
                </span>
              </div>
              <kbd className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 shadow-xs">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {/* Keyboard Shortcut Help Trigger */}
            <button
              onClick={() => setIsShortcutsHelpOpen(true)}
              className="hidden sm:flex p-2 rounded-xl bg-slate-100 dark:bg-slate-800/70 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
              title="Keyboard Shortcuts (Ctrl + /)"
            >
              <Keyboard className="w-4 h-4" />
            </button>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Notifications Popover */}
            <div ref={notifRef} className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-xl bg-slate-100 dark:bg-slate-800/70 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center border-2 border-white dark:border-slate-900 animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-4 z-50 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <h3 className="font-bold text-xs text-slate-900 dark:text-white">Notifications</h3>
                      {unreadCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 text-[10px] font-extrabold">
                          {unreadCount} New
                        </span>
                      )}
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllRead}
                        className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        Mark Read
                      </button>
                    )}
                  </div>

                  <div className="py-2 space-y-2 max-h-72 overflow-y-auto">
                    {notificationList.map((n) => (
                      <div
                        key={n.id}
                        className={`p-3 rounded-2xl text-xs transition-colors border ${
                          n.read
                            ? 'bg-slate-50/60 dark:bg-slate-800/30 border-transparent text-slate-500'
                            : 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-200/60 dark:border-blue-800/60 text-slate-900 dark:text-slate-100 font-medium'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-bold">{n.title}</span>
                          <span className="text-[9px] text-slate-400 shrink-0">{n.time}</span>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 leading-snug">
                          {n.message}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-center">
                    <button
                      onClick={() => {
                        onNavigate?.('notifications');
                        setShowNotifications(false);
                      }}
                      className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      View All Notifications
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Avatar & Status Menu */}
            <div ref={profileRef} className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2.5 p-1.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="relative">
                  <img
                    src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                    alt={user?.name}
                    className="w-9 h-9 rounded-xl object-cover ring-2 ring-blue-500/30"
                  />
                  {/* Online Indicator Green Dot */}
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900" title="Online" />
                </div>

                <div className="hidden lg:flex flex-col text-left leading-tight">
                  <span className="text-xs font-black text-slate-900 dark:text-white truncate max-w-[120px]">
                    {user?.name || 'Administrator'}
                  </span>
                  <span className={`text-[9px] font-black px-1.5 py-0.2 rounded border uppercase mt-0.5 ${getRoleBadgeStyle()}`}>
                    {portalRole?.replace('_', ' ')}
                  </span>
                </div>

                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {/* User Dropdown Menu */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-3 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-3 z-50 space-y-2 animate-in fade-in duration-150">
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 space-y-1">
                    <div className="text-xs font-black text-slate-900 dark:text-white">{user?.name}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{user?.email}</div>
                    <div className="text-[10px] font-bold text-blue-600 dark:text-blue-400 mt-1">
                      {user?.designation} • {user?.departmentName}
                    </div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <button
                      onClick={() => {
                        onNavigate?.('profile');
                        setShowProfileMenu(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                    >
                      <UserIcon className="w-4 h-4 text-blue-500" />
                      My Profile
                    </button>

                    <button
                      onClick={() => {
                        onNavigate?.('settings');
                        setShowProfileMenu(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                    >
                      <Settings className="w-4 h-4 text-indigo-500" />
                      Company Settings
                    </button>

                    <button
                      onClick={() => {
                        setIsShortcutsHelpOpen(true);
                        setShowProfileMenu(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                    >
                      <HelpCircle className="w-4 h-4 text-amber-500" />
                      Keyboard Shortcuts
                    </button>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => {
                        logout();
                        setShowProfileMenu(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/50 font-bold text-rose-600 dark:text-rose-400 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Global Command Palette Search Modal */}
      <SearchCommandModal
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onNavigate={(mod) => onNavigate?.(mod)}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />

      {/* Keyboard Shortcuts Help Dialog */}
      <KeyboardShortcutHelpModal
        isOpen={isShortcutsHelpOpen}
        onClose={() => setIsShortcutsHelpOpen(false)}
      />

      {/* Settings Modal */}
      <UserSettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
      />
    </>
  );
};
