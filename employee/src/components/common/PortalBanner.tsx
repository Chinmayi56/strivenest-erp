import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types/erp';
import { SystemDocsModal } from '../docs/SystemDocsModal';
import { Shield, Users, User, Palette, FileCode2, Sparkles } from 'lucide-react';

export const PortalBanner: React.FC = () => {
  const { portalRole, switchPortalRole, themePreset, setThemePreset } = useAuth();
  const [isDocsOpen, setIsDocsOpen] = useState(false);

  const getPortalInfo = (role: UserRole | null) => {
    switch (role) {
      case 'SUPER_ADMIN':
        return {
          name: 'Super Admin Portal',
          badge: 'SUPER_ADMIN (Full Access)',
          color: 'bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-900 text-white',
          icon: <Shield className="w-4 h-4 text-amber-300" />,
        };
      case 'SUB_ADMIN':
        return {
          name: 'Sub Admin Portal',
          badge: 'SUB_ADMIN (Dept Management)',
          color: 'bg-gradient-to-r from-slate-800 via-sky-900 to-slate-900 text-white',
          icon: <Users className="w-4 h-4 text-sky-300" />,
        };
      case 'EMPLOYEE':
        return {
          name: 'Employee Portal',
          badge: 'EMPLOYEE (Self Service)',
          color: 'bg-gradient-to-r from-blue-900 via-emerald-900 to-slate-900 text-white',
          icon: <User className="w-4 h-4 text-emerald-300" />,
        };
      default:
        return {
          name: 'StriveNest ERP Portal',
          badge: 'Universal Gateway',
          color: 'bg-slate-900 text-white',
          icon: <Sparkles className="w-4 h-4" />,
        };
    }
  };

  const portalInfo = getPortalInfo(portalRole);

  return (
    <>
      <div className={`${portalInfo.color} px-4 py-2 text-xs shadow-inner flex flex-wrap items-center justify-between gap-3 border-b border-white/10`}>
        {/* Left: Active Portal Status */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-bold tracking-wide">
            {portalInfo.icon}
            <span className="uppercase text-[11px] tracking-wider">{portalInfo.name}</span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-semibold tracking-wide backdrop-blur-sm border border-white/20">
            {portalInfo.badge}
          </span>
        </div>

        {/* Right: Portal Switcher Buttons & Theme Switcher & System Architecture Docs */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] text-blue-200/80 font-medium hidden md:inline">Quick Portal Switch:</span>
          
          <div className="flex items-center bg-black/20 backdrop-blur-md p-0.5 rounded-lg border border-white/10">
            <button
              onClick={() => switchPortalRole('SUPER_ADMIN')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                portalRole === 'SUPER_ADMIN'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              Super Admin
            </button>
            <button
              onClick={() => switchPortalRole('SUB_ADMIN')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                portalRole === 'SUB_ADMIN'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              Sub Admin
            </button>
            <button
              onClick={() => switchPortalRole('EMPLOYEE')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                portalRole === 'EMPLOYEE'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              Employee
            </button>
          </div>

          {/* Theme Preset Selector */}
          <div className="hidden lg:flex items-center gap-1 bg-black/20 p-0.5 rounded-lg border border-white/10">
            <Palette className="w-3.5 h-3.5 ml-1.5 text-blue-300" />
            <select
              value={themePreset}
              onChange={(e) => setThemePreset(e.target.value as any)}
              className="bg-transparent text-[10px] font-medium text-white focus:outline-none cursor-pointer pr-1"
            >
              <option value="BLUE_CORPORATE" className="text-slate-900">Corporate Blue</option>
              <option value="DARK_EXECUTIVE" className="text-slate-900">Dark Executive</option>
              <option value="SLATE_MODERN" className="text-slate-900">Slate Modern</option>
              <option value="EMERALD_PRO" className="text-slate-900">Emerald Pro</option>
            </select>
          </div>

          {/* System Architecture Docs Modal Trigger */}
          <button
            onClick={() => setIsDocsOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold text-[11px] border border-white/20 transition-all shadow-sm"
          >
            <FileCode2 className="w-3.5 h-3.5 text-amber-300" />
            <span>Architecture & API Docs</span>
          </button>
        </div>
      </div>

      <SystemDocsModal isOpen={isDocsOpen} onClose={() => setIsDocsOpen(false)} />
    </>
  );
};
