import React from 'react';
import { Database, Server, ShieldCheck } from 'lucide-react';

export const FooterInfo: React.FC = () => {
  return (
    <footer className="mt-12 pt-6 pb-8 border-t border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-xs select-none">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-extrabold text-slate-900 dark:text-white tracking-tight">
            STRIVENEST TECHNOLOGIES ERP
          </span>
          <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold text-[10px] border border-blue-200 dark:border-blue-800">
            v1.0.0 Enterprise
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium">
          <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
            <Server className="w-3.5 h-3.5" />
            <span>API: Online</span>
          </div>
          <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
            <Database className="w-3.5 h-3.5" />
            <span>PostgreSQL: Healthy</span>
          </div>
          <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Encrypted SSL</span>
          </div>
        </div>

        <div className="text-[11px] text-slate-400 dark:text-slate-500">
          © {new Date().getFullYear()} StriveNest Technologies. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
