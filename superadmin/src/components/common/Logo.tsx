import React from 'react';

export const COMPANY_LOGO_SVG = (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full drop-shadow-md transition-transform hover:scale-105 duration-300"
  >
    <defs>
      <linearGradient id="sn-grad-top" x1="40" y1="20" x2="160" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#2563EB" />
      </linearGradient>
      <linearGradient id="sn-grad-mid" x1="20" y1="60" x2="140" y2="140" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </linearGradient>
      <linearGradient id="sn-grad-bot" x1="40" y1="120" x2="160" y2="180" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1E40AF" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
      <filter id="glow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.25" />
      </filter>
    </defs>

    {/* C-Shaped Faceted Polygonal Network Loop */}
    <g filter="url(#glow)">
      {/* Top Arc Facets */}
      <polygon points="100,25 140,40 110,65" fill="url(#sn-grad-top)" opacity="0.95" />
      <polygon points="100,25 110,65 65,45" fill="url(#sn-grad-top)" opacity="0.9" />
      <polygon points="140,40 160,70 120,85" fill="url(#sn-grad-top)" />
      <polygon points="140,40 120,85 110,65" fill="url(#sn-grad-mid)" opacity="0.95" />

      {/* Outer Left Curve Facets */}
      <polygon points="65,45 110,65 75,95" fill="url(#sn-grad-mid)" opacity="0.9" />
      <polygon points="65,45 75,95 35,80" fill="url(#sn-grad-mid)" />
      <polygon points="35,80 75,95 45,125" fill="url(#sn-grad-mid)" opacity="0.95" />

      {/* Bottom Arc Facets */}
      <polygon points="75,95 120,85 95,135" fill="url(#sn-grad-bot)" opacity="0.9" />
      <polygon points="75,95 95,135 45,125" fill="url(#sn-grad-bot)" />
      <polygon points="45,125 95,135 70,165" fill="url(#sn-grad-bot)" opacity="0.95" />
      <polygon points="95,135 145,130 120,160" fill="url(#sn-grad-bot)" />
      <polygon points="95,135 120,160 70,165" fill="url(#sn-grad-bot)" opacity="0.9" />

      {/* Interconnected Facet Outline Mesh */}
      <path
        d="M100,25 L140,40 L160,70 L120,85 L145,130 L120,160 L70,165 L45,125 L35,80 L65,45 Z"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinejoin="round"
        opacity="0.75"
      />
      <path
        d="M110,65 L75,95 L95,135 M110,65 L140,40 M110,65 L120,85 M75,95 L35,80 M75,95 L45,125 M95,135 L120,160 M95,135 L120,85"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        opacity="0.6"
      />

      {/* Connected Network Nodes (Dots) */}
      <circle cx="100" cy="25" r="5" fill="#FFFFFF" />
      <circle cx="140" cy="40" r="5" fill="#FFFFFF" />
      <circle cx="160" cy="70" r="5.5" fill="#FFFFFF" />
      <circle cx="120" cy="85" r="5" fill="#FFFFFF" />
      <circle cx="110" cy="65" r="4.5" fill="#FFFFFF" />
      <circle cx="65" cy="45" r="5" fill="#FFFFFF" />
      <circle cx="35" cy="80" r="5.5" fill="#FFFFFF" />
      <circle cx="75" cy="95" r="5" fill="#FFFFFF" />
      <circle cx="45" cy="125" r="5" fill="#FFFFFF" />
      <circle cx="95" cy="135" r="5" fill="#FFFFFF" />
      <circle cx="145" cy="130" r="5" fill="#FFFFFF" />
      <circle cx="120" cy="160" r="5" fill="#FFFFFF" />
      <circle cx="70" cy="165" r="5" fill="#FFFFFF" />
    </g>
  </svg>
);

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
  lightText?: boolean;
  layout?: 'horizontal' | 'vertical';
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
  lightText = false,
  layout = 'horizontal',
}) => {
  const sizeMap = {
    sm: { icon: 'w-7 h-7 max-h-[28px]', title: 'text-xs font-black tracking-tight', sub: 'text-[8px] font-bold tracking-[0.2em]' },
    md: { icon: 'w-9 h-9 max-h-[36px]', title: 'text-sm font-black tracking-tight', sub: 'text-[9px] font-extrabold tracking-[0.22em]' },
    lg: { icon: 'w-12 h-12 max-h-[48px]', title: 'text-lg font-black tracking-tight', sub: 'text-[10px] font-extrabold tracking-[0.25em]' },
    xl: { icon: 'w-16 h-16 max-h-[60px]', title: 'text-2xl font-black tracking-tighter', sub: 'text-[12px] font-black tracking-[0.28em]' },
  };

  const currentSize = sizeMap[size];
  const isVertical = layout === 'vertical';

  return (
    <div
      className={`flex ${isVertical ? 'flex-col items-center text-center' : 'items-center'} gap-2.5 ${className}`}
    >
      <div className={`relative shrink-0 ${currentSize.icon} max-h-[60px]`}>
        {COMPANY_LOGO_SVG}
      </div>

      {showText && (
        <div className={`flex flex-col justify-center leading-tight select-none ${isVertical ? 'items-center' : ''}`}>
          <span
            className={`${currentSize.title} ${
              lightText ? 'text-white' : 'text-slate-900 dark:text-white'
            }`}
          >
            STRIVENEST
          </span>
          <span
            className={`${currentSize.sub} uppercase ${
              lightText ? 'text-blue-200' : 'text-blue-600 dark:text-blue-400'
            }`}
          >
            TECHNOLOGIES
          </span>
        </div>
      )}
    </div>
  );
};

export const CompanyLogo = Logo;
export const CompanyBrand = Logo;

interface SidebarBrandProps {
  isCollapsed?: boolean;
  portalRole?: 'SUPER_ADMIN' | 'SUB_ADMIN' | 'EMPLOYEE' | string;
  className?: string;
}

export const SidebarBrand: React.FC<SidebarBrandProps> = ({
  isCollapsed = false,
  portalRole = 'SUPER_ADMIN',
  className = '',
}) => {
  const getPortalTitle = () => {
    switch (portalRole) {
      case 'SUPER_ADMIN':
        return 'Super Admin Portal';
      case 'SUB_ADMIN':
        return 'Sub Admin Portal';
      case 'EMPLOYEE':
        return 'Employee Portal';
      default:
        return 'Enterprise Portal';
    }
  };

  const getRoleBadge = () => {
    switch (portalRole) {
      case 'SUPER_ADMIN':
        return { label: 'SUPER ADMIN', color: 'bg-rose-500/20 text-rose-300 border-rose-500/30' };
      case 'SUB_ADMIN':
        return { label: 'SUB ADMIN', color: 'bg-sky-500/20 text-sky-300 border-sky-500/30' };
      case 'EMPLOYEE':
        return { label: 'EMPLOYEE', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' };
      default:
        return { label: 'USER', color: 'bg-slate-500/20 text-slate-300 border-slate-500/30' };
    }
  };

  const roleBadge = getRoleBadge();

  if (isCollapsed) {
    return (
      <div className={`flex flex-col items-center justify-center p-2 group relative ${className}`}>
        <div className="w-10 h-10 max-h-[50px] shrink-0">
          {COMPANY_LOGO_SVG}
        </div>
        {/* Tooltip on hover when collapsed */}
        <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 bg-slate-900 border border-slate-700 text-white text-xs rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
          <div className="font-extrabold">STRIVENEST TECHNOLOGIES</div>
          <div className="text-[10px] text-blue-300">{getPortalTitle()}</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col space-y-2 p-1 ${className}`}>
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 max-h-[50px] shrink-0">
          {COMPANY_LOGO_SVG}
        </div>
        <div className="flex flex-col justify-center leading-tight">
          <span className="text-base font-black tracking-tight text-white">
            STRIVENEST
          </span>
          <span className="text-[10px] font-extrabold tracking-[0.22em] text-blue-400 uppercase">
            TECHNOLOGIES
          </span>
        </div>
      </div>

      <div className="pt-1.5 border-t border-slate-800/80 flex items-center justify-between">
        <span className="text-[11px] font-bold text-slate-300">
          {getPortalTitle()}
        </span>
        <span
          className={`text-[9px] font-black px-2 py-0.5 rounded-full border ${roleBadge.color}`}
        >
          {roleBadge.label}
        </span>
      </div>
    </div>
  );
};
