import React, { useState, useRef, useEffect } from 'react';
import { useTheme, ThemeMode } from '../../context/ThemeContext';
import { Sun, Moon, Laptop, Check } from 'lucide-react';

interface ThemeToggleProps {
  size?: 'sm' | 'md';
  align?: 'left' | 'right';
  className?: string;
  showLabel?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  size = 'md',
  align = 'right',
  className = '',
  showLabel = false,
}) => {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const themeOptions: { id: ThemeMode; label: string; icon: React.ReactNode; description: string }[] = [
    {
      id: 'light',
      label: 'Light',
      icon: <Sun className="w-4 h-4 text-amber-500" />,
      description: 'Clean bright light mode',
    },
    {
      id: 'dark',
      label: 'Dark',
      icon: <Moon className="w-4 h-4 text-indigo-400" />,
      description: 'Eye-safe dark interface',
    },
    {
      id: 'system',
      label: 'System',
      icon: <Laptop className="w-4 h-4 text-blue-500" />,
      description: 'Matches OS theme preference',
    },
  ];

  const getCurrentIcon = () => {
    if (theme === 'system') return <Laptop className="w-4 h-4 text-blue-500 dark:text-blue-400" />;
    return resolvedTheme === 'dark' ? (
      <Moon className="w-4 h-4 text-amber-400" />
    ) : (
      <Sun className="w-4 h-4 text-amber-500" />
    );
  };

  const getCurrentLabel = () => {
    if (theme === 'system') return `System (${resolvedTheme === 'dark' ? 'Dark' : 'Light'})`;
    return theme === 'dark' ? 'Dark Mode' : 'Light Mode';
  };

  return (
    <div ref={menuRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 p-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors border border-slate-200/60 dark:border-slate-700/60 cursor-pointer ${
          size === 'sm' ? 'text-xs p-1.5' : 'text-sm'
        }`}
        title={`Current Theme: ${getCurrentLabel()} (Click to change)`}
        aria-label="Toggle theme selection menu"
        aria-expanded={isOpen}
      >
        {getCurrentIcon()}
        {showLabel && (
          <span className="font-semibold text-xs capitalize truncate max-w-[100px]">
            {theme}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          className={`absolute ${
            align === 'right' ? 'right-0' : 'left-0'
          } mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150 space-y-0.5`}
        >
          <div className="px-2.5 py-1.5 border-b border-slate-100 dark:border-slate-800 mb-1">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Appearance Theme
            </div>
          </div>

          {themeOptions.map((opt) => {
            const isSelected = theme === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setTheme(opt.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800/60'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-1 rounded-lg bg-slate-100 dark:bg-slate-800">{opt.icon}</div>
                  <div className="text-left">
                    <div className="font-bold flex items-center gap-1.5">
                      <span>{opt.label}</span>
                      {opt.id === 'system' && (
                        <span className="text-[9px] font-normal text-slate-400 dark:text-slate-500">
                          ({resolvedTheme})
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-400 dark:text-slate-500 font-normal">
                      {opt.description}
                    </div>
                  </div>
                </div>

                {isSelected && <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
