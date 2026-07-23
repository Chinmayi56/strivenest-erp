import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { auditLogger } from '../../services/auditLogger';
import {
  Sun,
  Moon,
  Laptop,
  Palette,
  Sliders,
  BellRing,
  ShieldCheck,
  X,
  Check,
  Sparkles,
  Eye,
  Volume2,
  VolumeX,
} from 'lucide-react';

export const UserSettingsModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const { themePreset, setThemePreset, user } = useAuth();
  const { theme, resolvedTheme, setTheme } = useTheme();

  const [uiDensity, setUiDensity] = useState<'COMPACT' | 'STANDARD' | 'SPACIOUS'>('STANDARD');
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [emailDigest, setEmailDigest] = useState<boolean>(true);
  const [desktopAlerts, setDesktopAlerts] = useState<boolean>(true);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSaveSettings = () => {
    auditLogger.log({
      action: 'Update User Visual Settings',
      module: 'User Settings',
      description: `User ${user?.name || 'Employee'} updated visual comfort settings: theme mode=${isDarkMode ? 'dark' : 'light'}, preset=${themePreset}, density=${uiDensity}.`,
    });

    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      onClose();
    }, 1200);
  };

  const colorPresets = [
    {
      id: 'BLUE_CORPORATE',
      name: 'Corporate Navy',
      description: 'Classic executive royal blue accents',
      colorClass: 'bg-blue-600',
    },
    {
      id: 'EMERALD_TEAL',
      name: 'Emerald Teal',
      description: 'Refreshing high-visibility green',
      colorClass: 'bg-emerald-600',
    },
    {
      id: 'INDIGO_NIGHT',
      name: 'Indigo Violet',
      description: 'Sophisticated modern tech gradient',
      colorClass: 'bg-indigo-600',
    },
    {
      id: 'DARK_PURPLE',
      name: 'Slate Monochrome',
      description: 'High contrast clean slate theme',
      colorClass: 'bg-slate-700',
    },
  ] as const;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-xl w-full shadow-2xl space-y-6 text-xs transition-all relative overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                User Preferences & Visual Comfort Panel
              </h3>
              <p className="text-slate-500 text-[11px]">
                Customize display mode, themes, notification triggers, and accessibility options
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Sections */}
        <div className="space-y-5 max-h-[70vh] overflow-y-auto pr-1">
          {/* Section 1: Light / Dark Mode Toggle */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-xs">
                <Eye className="w-4 h-4 text-amber-500" />
                <span>Theme Mode (Visual Comfort)</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold text-[10px]">
                Active: {theme === 'system' ? `System (${resolvedTheme})` : theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
              </span>
            </div>

            <p className="text-[11px] text-slate-500">
              Switch between crisp light mode, eye-safe dark mode, or follow your operating system appearance preference automatically.
            </p>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`p-2.5 rounded-2xl border flex items-center justify-center gap-1.5 font-bold text-xs transition-all cursor-pointer ${
                  theme === 'light'
                    ? 'border-blue-600 bg-white shadow-md text-blue-600 dark:bg-slate-800'
                    : 'border-slate-200 dark:border-slate-700 bg-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <Sun className="w-3.5 h-3.5 text-amber-500" /> Light
              </button>

              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`p-2.5 rounded-2xl border flex items-center justify-center gap-1.5 font-bold text-xs transition-all cursor-pointer ${
                  theme === 'dark'
                    ? 'border-blue-500 bg-slate-800 shadow-md text-blue-400'
                    : 'border-slate-200 dark:border-slate-700 bg-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-indigo-400" /> Dark
              </button>

              <button
                type="button"
                onClick={() => setTheme('system')}
                className={`p-2.5 rounded-2xl border flex items-center justify-center gap-1.5 font-bold text-xs transition-all cursor-pointer ${
                  theme === 'system'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/80 shadow-md text-blue-600 dark:text-blue-400'
                    : 'border-slate-200 dark:border-slate-700 bg-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <Laptop className="w-3.5 h-3.5 text-blue-500" /> System
              </button>
            </div>
          </div>

          {/* Section 2: Color Palette Accent Selection */}
          <div className="space-y-2">
            <label className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-xs">
              <Palette className="w-4 h-4 text-indigo-600" /> Primary Color Palette Preset
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {colorPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setThemePreset(preset.id as any)}
                  className={`p-3 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                    themePreset === preset.id
                      ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/40 shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full mt-0.5 ${preset.colorClass} shrink-0 ring-2 ring-white dark:ring-slate-900 shadow-sm`} />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1">
                      {preset.name}
                      {themePreset === preset.id && <Check className="w-3 h-3 text-blue-600" />}
                    </div>
                    <div className="text-[10px] text-slate-500">{preset.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Section 3: UI Density & High Contrast */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-xs">
              <Sparkles className="w-4 h-4 text-amber-500" /> Layout Density & Contrast
            </label>

            <div className="grid grid-cols-3 gap-2">
              {(['COMPACT', 'STANDARD', 'SPACIOUS'] as const).map((density) => (
                <button
                  key={density}
                  type="button"
                  onClick={() => setUiDensity(density)}
                  className={`py-2 px-3 rounded-xl border font-bold text-center transition-all cursor-pointer ${
                    uiDensity === density
                      ? 'border-blue-600 bg-blue-600 text-white shadow-md'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {density.charAt(0) + density.slice(1).toLowerCase()}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <div>
                <div className="font-bold text-slate-900 dark:text-white text-xs">High-Contrast Text Borders</div>
                <div className="text-[10px] text-slate-500">Increases outline sharpness for elevated accessibility</div>
              </div>

              <button
                type="button"
                onClick={() => setHighContrast(!highContrast)}
                className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                  highContrast ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                    highContrast ? 'left-6' : 'left-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Section 4: Notifications & Audio Cues */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-xs">
              <BellRing className="w-4 h-4 text-emerald-600" /> Notifications & Audio Alerts
            </label>

            <div className="space-y-2">
              <div className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  {soundEnabled ? <Volume2 className="w-4 h-4 text-blue-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
                  <span className="font-semibold text-slate-800 dark:text-slate-200">System Sound Effects</span>
                </div>
                <input
                  type="checkbox"
                  checked={soundEnabled}
                  onChange={(e) => setSoundEnabled(e.target.checked)}
                  className="rounded text-blue-600 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                <span className="font-semibold text-slate-800 dark:text-slate-200">Desktop Push Notifications</span>
                <input
                  type="checkbox"
                  checked={desktopAlerts}
                  onChange={(e) => setDesktopAlerts(e.target.checked)}
                  className="rounded text-blue-600 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                <span className="font-semibold text-slate-800 dark:text-slate-200">Daily Digest Email Briefings</span>
                <input
                  type="checkbox"
                  checked={emailDigest}
                  onChange={(e) => setEmailDigest(e.target.checked)}
                  className="rounded text-blue-600 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Section 5: Logged-in User Context */}
          <div className="p-3.5 rounded-2xl bg-slate-100/70 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <div>
                <div className="font-bold text-slate-900 dark:text-white text-xs">{user?.name}</div>
                <div className="text-[10px] text-slate-400">{user?.designation} • {user?.email}</div>
              </div>
            </div>
            <span className="text-[10px] font-mono bg-white dark:bg-slate-900 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-800">
              {user?.employeeId || 'SN-001'}
            </span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSaveSettings}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            {saveSuccess ? (
              <>
                <Check className="w-4 h-4 text-white" /> Preferences Saved!
              </>
            ) : (
              'Save & Apply Settings'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
