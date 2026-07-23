import React from 'react';

export const SkeletonCard: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse space-y-3 ${className}`}>
    <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-lg w-1/3"></div>
    <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-lg w-2/3"></div>
    <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-lg w-1/2"></div>
  </div>
);

export const SkeletonTable: React.FC<{ rows?: number; columns?: number }> = ({ rows = 5, columns = 5 }) => (
  <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden shadow-sm animate-pulse">
    <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex gap-4">
      {Array.from({ length: columns }).map((_, i) => (
        <div key={i} className="h-4 bg-slate-200 dark:bg-slate-700 rounded-md flex-1"></div>
      ))}
    </div>
    <div className="divide-y divide-slate-100 dark:divide-slate-800">
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="p-4 flex gap-4">
          {Array.from({ length: columns }).map((_, c) => (
            <div key={c} className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded-md flex-1"></div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export const SkeletonChart: React.FC<{ height?: string }> = ({ height = 'h-64' }) => (
  <div className={`p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse space-y-4 ${height}`}>
    <div className="flex justify-between items-center">
      <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-lg w-1/4"></div>
      <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-lg w-20"></div>
    </div>
    <div className="flex items-end justify-between gap-2 h-40 pt-6">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="bg-slate-200 dark:bg-slate-800 rounded-t-md flex-1"
          style={{ height: `${Math.floor(Math.random() * 70) + 20}%` }}
        ></div>
      ))}
    </div>
  </div>
);

export const SkeletonProfile: React.FC = () => (
  <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse flex items-center gap-5">
    <div className="w-16 h-16 rounded-2xl bg-slate-200 dark:bg-slate-800"></div>
    <div className="space-y-2 flex-1">
      <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-lg w-1/3"></div>
      <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded-lg w-1/4"></div>
      <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-lg w-1/2"></div>
    </div>
  </div>
);

export const SkeletonSidebar: React.FC = () => (
  <div className="w-64 h-screen p-4 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 animate-pulse space-y-6 hidden md:block">
    <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl w-3/4 mb-8"></div>
    {Array.from({ length: 8 }).map((_, i) => (
      <div key={i} className="h-9 bg-slate-200 dark:bg-slate-800 rounded-xl w-full"></div>
    ))}
  </div>
);

export const SkeletonCalendar: React.FC = () => (
  <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse space-y-4">
    <div className="flex justify-between items-center mb-4">
      <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-lg w-1/4"></div>
      <div className="flex gap-2">
        <div className="w-8 h-8 bg-slate-200 dark:bg-slate-800 rounded-lg"></div>
        <div className="w-8 h-8 bg-slate-200 dark:bg-slate-800 rounded-lg"></div>
      </div>
    </div>
    <div className="grid grid-cols-7 gap-2">
      {Array.from({ length: 35 }).map((_, i) => (
        <div key={i} className="h-14 bg-slate-200 dark:bg-slate-800/60 rounded-xl"></div>
      ))}
    </div>
  </div>
);

export const SkeletonNotifications: React.FC = () => (
  <div className="space-y-3 animate-pulse">
    {Array.from({ length: 4 }).map((_, i) => (
      <div key={i} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
        <div className="flex justify-between">
          <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-1/3"></div>
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-md w-16"></div>
        </div>
        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-md w-3/4"></div>
      </div>
    ))}
  </div>
);

export const SkeletonHeader: React.FC = () => (
  <div className="h-16 px-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 animate-pulse flex items-center justify-between">
    <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-lg w-48"></div>
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800"></div>
      <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800"></div>
      <div className="w-24 h-8 rounded-xl bg-slate-200 dark:bg-slate-800"></div>
    </div>
  </div>
);

export const SkeletonForm: React.FC = () => (
  <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse space-y-4">
    <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-md w-1/4 mb-6"></div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-2">
        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-20"></div>
        <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl w-full"></div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-20"></div>
        <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl w-full"></div>
      </div>
    </div>
    <div className="space-y-2">
      <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-24"></div>
      <div className="h-24 bg-slate-200 dark:bg-slate-800 rounded-xl w-full"></div>
    </div>
    <div className="flex justify-end gap-3 pt-4">
      <div className="h-9 w-20 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
      <div className="h-9 w-28 bg-blue-200 dark:bg-blue-900/50 rounded-xl"></div>
    </div>
  </div>
);

export const SkeletonTimeline: React.FC = () => (
  <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse space-y-6">
    {Array.from({ length: 5 }).map((_, i) => (
      <div key={i} className="flex gap-4">
        <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 shrink-0"></div>
        <div className="space-y-2 flex-1">
          <div className="flex justify-between">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
            <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-16"></div>
          </div>
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-2/3"></div>
        </div>
      </div>
    ))}
  </div>
);

export const SkeletonInvoice: React.FC = () => (
  <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse space-y-6">
    <div className="flex justify-between items-start">
      <div className="space-y-2">
        <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-40"></div>
        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-24"></div>
      </div>
      <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-lg w-28"></div>
    </div>
    <div className="grid grid-cols-2 gap-6 py-4 border-y border-slate-100 dark:border-slate-800">
      <div className="space-y-2">
        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-16"></div>
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-32"></div>
      </div>
      <div className="space-y-2 text-right">
        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-16 ml-auto"></div>
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-32 ml-auto"></div>
      </div>
    </div>
    <div className="h-32 bg-slate-100 dark:bg-slate-800/50 rounded-xl"></div>
  </div>
);

export const SkeletonEmployee: React.FC = () => (
  <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse flex items-center justify-between">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl bg-slate-200 dark:bg-slate-800"></div>
      <div className="space-y-2">
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-36"></div>
        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-24"></div>
      </div>
    </div>
    <div className="h-6 w-20 bg-emerald-200 dark:bg-emerald-950/60 rounded-full"></div>
  </div>
);

export const SkeletonDashboard: React.FC = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <SkeletonChart />
      </div>
      <div>
        <SkeletonCard className="h-full" />
      </div>
    </div>
    <SkeletonTable rows={4} columns={5} />
  </div>
);

export const LoadingWrapper: React.FC<{
  isLoading: boolean;
  skeletonType?: 'dashboard' | 'table' | 'card' | 'chart' | 'profile' | 'calendar' | 'notifications' | 'form' | 'timeline' | 'invoice' | 'employee' | 'header';
  children: React.ReactNode;
}> = ({ isLoading, skeletonType = 'dashboard', children }) => {
  if (isLoading) {
    switch (skeletonType) {
      case 'table':
        return <SkeletonTable />;
      case 'card':
        return <SkeletonCard />;
      case 'chart':
        return <SkeletonChart />;
      case 'profile':
        return <SkeletonProfile />;
      case 'calendar':
        return <SkeletonCalendar />;
      case 'notifications':
        return <SkeletonNotifications />;
      case 'form':
        return <SkeletonForm />;
      case 'timeline':
        return <SkeletonTimeline />;
      case 'invoice':
        return <SkeletonInvoice />;
      case 'employee':
        return <SkeletonEmployee />;
      case 'header':
        return <SkeletonHeader />;
      case 'dashboard':
      default:
        return <SkeletonDashboard />;
    }
  }
  return <>{children}</>;
};
