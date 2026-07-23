import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { SidebarBrand } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import {
  ChevronLeft,
  ChevronRight,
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
  Search,
  Star,
  CheckCircle2,
  Shield,
  Key,
  Database,
  Mail,
  Activity,
  UserCheck,
  Building2,
  HelpCircle,
  Sun,
  Moon,
} from 'lucide-react';

interface SidebarProps {
  activeModule: string;
  onSelectModule: (id: string) => void;
  favorites?: string[];
  onToggleFavorite?: (id: string) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: string;
  roles: string[];
}

interface MenuGroup {
  category: string;
  items: MenuItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  onSelectModule,
  favorites = [],
  onToggleFavorite,
}) => {
  const { portalRole, isDarkMode, toggleDarkMode, user } = useAuth();

  // LocalStorage state for collapse
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    return localStorage.getItem('strivenest_sidebar_collapsed') === 'true';
  });

  const [searchFilter, setSearchFilter] = useState('');

  useEffect(() => {
    localStorage.setItem('strivenest_sidebar_collapsed', String(isCollapsed));
  }, [isCollapsed]);

  // Master Enterprise Menu Configuration
  const menuGroups: MenuGroup[] = [
    {
      category: 'Dashboards',
      items: [
        {
          id: 'executive_dashboard',
          label: 'Executive Dashboard',
          icon: <LayoutDashboard className="w-4 h-4 text-blue-400" />,
          badge: 'HQ',
          roles: ['SUPER_ADMIN', 'SUB_ADMIN'],
        },
        {
          id: 'my_dashboard',
          label: 'My Workspace',
          icon: <LayoutDashboard className="w-4 h-4 text-emerald-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN', 'EMPLOYEE'],
        },
      ],
    },
    {
      category: 'Workforce',
      items: [
        {
          id: 'employees',
          label: 'Employee Directory',
          icon: <Users className="w-4 h-4 text-cyan-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN'],
        },
        {
          id: 'subadmins',
          label: 'Sub Admin Governance',
          icon: <Shield className="w-4 h-4 text-rose-400" />,
          roles: ['SUPER_ADMIN'],
        },
        {
          id: 'attendance',
          label: 'Attendance Logs',
          icon: <UserCheck className="w-4 h-4 text-teal-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN', 'EMPLOYEE'],
        },
        {
          id: 'leaves',
          label: 'Leave Management',
          icon: <Calendar className="w-4 h-4 text-amber-400" />,
          badge: '3 New',
          roles: ['SUPER_ADMIN', 'SUB_ADMIN', 'EMPLOYEE'],
        },
        {
          id: 'performance_reviews',
          label: 'Performance Reviews',
          icon: <Sparkles className="w-4 h-4 text-purple-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN', 'EMPLOYEE'],
        },
        {
          id: 'resource_allocation',
          label: 'Resource Allocation',
          icon: <Briefcase className="w-4 h-4 text-pink-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN'],
        },
        {
          id: 'shift_schedules',
          label: 'Smart Shift Scheduler',
          icon: <Clock className="w-4 h-4 text-indigo-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN', 'EMPLOYEE'],
        },
        {
          id: 'payroll',
          label: 'Payroll & Disbursal',
          icon: <DollarSign className="w-4 h-4 text-emerald-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN', 'EMPLOYEE'],
        },
      ],
    },
    {
      category: 'Projects',
      items: [
        {
          id: 'projects',
          label: 'Project Management',
          icon: <Briefcase className="w-4 h-4 text-blue-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN', 'EMPLOYEE'],
        },
        {
          id: 'tasks',
          label: 'Tasks & Sprint Board',
          icon: <CheckCircle2 className="w-4 h-4 text-sky-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN', 'EMPLOYEE'],
        },
        {
          id: 'calendar',
          label: 'Calendar & Schedules',
          icon: <Calendar className="w-4 h-4 text-violet-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN', 'EMPLOYEE'],
        },
      ],
    },
    {
      category: 'Clients & Finance',
      items: [
        {
          id: 'clients',
          label: 'Client Accounts',
          icon: <Users className="w-4 h-4 text-amber-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN'],
        },
        {
          id: 'invoices',
          label: 'Invoices & GST Billing',
          icon: <DollarSign className="w-4 h-4 text-emerald-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN'],
        },
      ],
    },
    {
      category: 'Organization',
      items: [
        {
          id: 'departments',
          label: 'Departments & Teams',
          icon: <Building2 className="w-4 h-4 text-indigo-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN'],
        },
        {
          id: 'documents',
          label: 'Document Vault',
          icon: <FileText className="w-4 h-4 text-blue-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN', 'EMPLOYEE'],
        },
      ],
    },
    {
      category: 'Analytics & Audit',
      items: [
        {
          id: 'reports',
          label: 'Reports & Analytics',
          icon: <FileText className="w-4 h-4 text-orange-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN'],
        },
        {
          id: 'activity_logs',
          label: 'System Audit Logs',
          icon: <Activity className="w-4 h-4 text-rose-400" />,
          roles: ['SUPER_ADMIN'],
        },
        {
          id: 'activity_timeline',
          label: 'Live Activity Feed',
          icon: <Clock className="w-4 h-4 text-purple-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN'],
        },
      ],
    },
    {
      category: 'Administration',
      items: [
        {
          id: 'settings',
          label: 'Company Settings',
          icon: <Settings className="w-4 h-4 text-slate-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN'],
        },
        {
          id: 'roles',
          label: 'Role Permissions',
          icon: <Key className="w-4 h-4 text-amber-400" />,
          roles: ['SUPER_ADMIN'],
        },
        {
          id: 'email_alerts',
          label: 'Email Center',
          icon: <Mail className="w-4 h-4 text-blue-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN'],
        },
        {
          id: 'backup',
          label: 'Database Backup',
          icon: <Database className="w-4 h-4 text-teal-400" />,
          roles: ['SUPER_ADMIN'],
        },
        {
          id: 'notifications',
          label: 'Notification Center',
          icon: <Bell className="w-4 h-4 text-rose-400" />,
          roles: ['SUPER_ADMIN', 'SUB_ADMIN', 'EMPLOYEE'],
        },
      ],
    },
  ];

  // Role Filtering logic
  const filteredGroups = menuGroups
    .map((group) => {
      const allowedItems = group.items.filter((item) => {
        const matchesRole = item.roles.includes(portalRole || 'EMPLOYEE');
        const matchesSearch =
          !searchFilter ||
          item.label.toLowerCase().includes(searchFilter.toLowerCase());
        return matchesRole && matchesSearch;
      });
      return { ...group, items: allowedItems };
    })
    .filter((group) => group.items.length > 0);

  // Flattened items for favorite lookup
  const allAllowedItems = menuGroups
    .flatMap((g) => g.items)
    .filter((i) => i.roles.includes(portalRole || 'EMPLOYEE'));

  const favoriteItems = allAllowedItems.filter((i) => favorites.includes(i.id));

  return (
    <aside
      className={`${
        isCollapsed ? 'w-[80px]' : 'w-[280px]'
      } shrink-0 bg-slate-900 text-slate-300 min-h-[calc(100vh-72px)] flex flex-col border-r border-slate-800/80 select-none transition-all duration-300 relative z-20 shadow-xl`}
    >
      {/* Sidebar Header: ONLY ONE COMPANY BRANDING LOGO */}
      <div className="p-4 border-b border-slate-800/80 flex items-center justify-between">
        <SidebarBrand isCollapsed={isCollapsed} portalRole={portalRole} />
        {!isCollapsed && (
          <button
            onClick={() => setIsCollapsed(true)}
            className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Collapse Sidebar"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Expand Button When Collapsed */}
      {isCollapsed && (
        <div className="p-2 flex justify-center border-b border-slate-800/50">
          <button
            onClick={() => setIsCollapsed(false)}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Expand Sidebar"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Quick Search Filter Bar in Sidebar */}
      {!isCollapsed && (
        <div className="p-3 border-b border-slate-800/60">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Filter menu..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-800/50 text-xs text-white placeholder-slate-500 border border-slate-700/50 focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Main Nav Scrollable Menu */}
      <div className="p-3 flex-1 overflow-y-auto space-y-4 scrollbar-thin">
        {/* Pinned / Favorites Section */}
        {favoriteItems.length > 0 && !searchFilter && (
          <div className="space-y-1">
            {!isCollapsed && (
              <div className="px-3 text-[10px] font-black uppercase tracking-widest text-amber-400/90 flex items-center gap-1.5 mb-1">
                <Star className="w-3 h-3 fill-amber-400" />
                <span>Favorites</span>
              </div>
            )}
            {favoriteItems.map((item) => {
              const isActive = activeModule === item.id;
              return (
                <button
                  key={`fav-${item.id}`}
                  onClick={() => onSelectModule(item.id)}
                  title={isCollapsed ? item.label : undefined}
                  className={`w-full flex items-center ${
                    isCollapsed ? 'justify-center py-2.5' : 'justify-between px-3 py-2'
                  } rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <span>{item.icon}</span>
                    {!isCollapsed && <span className="truncate">{item.label}</span>}
                  </div>
                  {!isCollapsed && onToggleFavorite && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(item.id);
                      }}
                      className="text-amber-400 hover:text-amber-300 p-1"
                    >
                      <Star className="w-3 h-3 fill-amber-400" />
                    </button>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Categorized Menu Groups */}
        {filteredGroups.map((group) => (
          <div key={group.category} className="space-y-1">
            {!isCollapsed ? (
              <div className="px-3 text-[10px] font-black uppercase tracking-widest text-slate-500 pt-1">
                {group.category}
              </div>
            ) : (
              <div className="my-1 border-t border-slate-800/80" />
            )}

            {group.items.map((item) => {
              const isActive = activeModule === item.id;
              const isFav = favorites.includes(item.id);

              return (
                <button
                  key={item.id}
                  onClick={() => onSelectModule(item.id)}
                  title={isCollapsed ? item.label : undefined}
                  className={`w-full flex items-center ${
                    isCollapsed ? 'justify-center py-2.5' : 'justify-between px-3 py-2'
                  } rounded-xl text-xs font-semibold transition-all group ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md font-bold'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <span className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}>
                      {item.icon}
                    </span>
                    {!isCollapsed && <span className="truncate">{item.label}</span>}
                  </div>

                  {!isCollapsed && (
                    <div className="flex items-center gap-1.5">
                      {item.badge && (
                        <span
                          className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-slate-800 text-blue-400 border border-slate-700'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}

                      {onToggleFavorite && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(item.id);
                          }}
                          className={`opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded ${
                            isFav ? 'text-amber-400 opacity-100' : 'text-slate-500 hover:text-slate-300'
                          }`}
                          title={isFav ? 'Unpin' : 'Pin to Favorites'}
                        >
                          <Star className={`w-3 h-3 ${isFav ? 'fill-amber-400 text-amber-400' : ''}`} />
                        </button>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Sticky Bottom Footer Area */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/80 text-[10px] text-slate-500 space-y-2">
        {!isCollapsed ? (
          <div className="flex items-center justify-between">
            <div>
              <div className="font-bold text-slate-300">STRIVENEST ERP</div>
              <div className="text-[9px] text-slate-500">v1.0.0 • PostgreSQL</div>
            </div>

            <ThemeToggle size="sm" align="left" />
          </div>
        ) : (
          <div className="text-center font-bold text-slate-500 text-[10px]">SN v1.0</div>
        )}
      </div>
    </aside>
  );
};
