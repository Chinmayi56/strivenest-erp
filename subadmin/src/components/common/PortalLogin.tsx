import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types/erp';
import { Logo, CompanyLogo } from './Logo';
import { Shield, Users, User, Lock, Mail, ArrowRight, Sparkles, CheckCircle2, Eye, EyeOff } from 'lucide-react';

interface PortalLoginProps {
  portalRole?: UserRole | null;
  onSuccessRedirect?: (path: string) => void;
}

export const PortalLogin: React.FC<PortalLoginProps> = ({ portalRole, onSuccessRedirect }) => {
  const { login, isLoading } = useAuth();

  const [activeRole, setActiveRole] = useState<UserRole>(() => {
    if (portalRole && (portalRole === 'SUPER_ADMIN' || portalRole === 'SUB_ADMIN' || portalRole === 'EMPLOYEE')) {
      return portalRole;
    }
    return 'SUPER_ADMIN';
  });

  const [email, setEmail] = useState(() => {
    return activeRole === 'SUPER_ADMIN'
      ? 'superadmin@strivenest.com'
      : activeRole === 'SUB_ADMIN'
      ? 'subadmin@strivenest.com'
      : 'employee@strivenest.com';
  });
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const portalDetailsMap = {
    SUPER_ADMIN: {
      title: 'Super Admin Access Gateway',
      subtitle: 'Complete Enterprise Governance, GST Invoicing, RBAC & Systems Control',
      badge: 'Super Admin Portal',
      icon: <Shield className="w-5 h-5 text-amber-300" />,
      bgGradient: 'from-slate-900 via-blue-950 to-indigo-950',
    },
    SUB_ADMIN: {
      title: 'Sub Admin Management Portal',
      subtitle: 'Department Operations, Team Performance & Resource Allocation',
      badge: 'Sub Admin Portal',
      icon: <Users className="w-5 h-5 text-sky-300" />,
      bgGradient: 'from-slate-900 via-slate-900 to-sky-950',
    },
    EMPLOYEE: {
      title: 'Employee Self Service Portal',
      subtitle: 'Daily Attendance, Work Reports, Payslips & Project Tracker',
      badge: 'Employee Portal',
      icon: <User className="w-5 h-5 text-emerald-300" />,
      bgGradient: 'from-slate-900 via-blue-950 to-emerald-950',
    },
  };

  const portalDetails = portalDetailsMap[activeRole] || portalDetailsMap.SUPER_ADMIN;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const res = await login({ email, password, portalRole: activeRole });
      if (res.success && onSuccessRedirect) {
        onSuccessRedirect(res.redirectPath);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed. Please verify credentials.');
    }
  };

  const fillQuickDemo = (demoRole: UserRole) => {
    setActiveRole(demoRole);
    if (demoRole === 'SUPER_ADMIN') {
      setEmail('superadmin@strivenest.com');
    } else if (demoRole === 'SUB_ADMIN') {
      setEmail('subadmin@strivenest.com');
    } else {
      setEmail('employee@strivenest.com');
    }
    setPassword('password123');
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${portalDetails.bgGradient} flex flex-col justify-between p-4 sm:p-6 text-white select-none`}>
      {/* Top Bar */}
      <div className="flex items-center justify-between max-w-6xl w-full mx-auto">
        <CompanyLogo size="md" lightText />
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 text-xs font-semibold">
          {portalDetails.icon}
          <span>{portalDetails.badge}</span>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-md w-full mx-auto my-auto py-8">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-3">
            <CompanyLogo size="xl" layout="vertical" lightText className="mx-auto" />
            <div>
              <p className="text-xs font-black uppercase tracking-[0.25em] text-blue-200">Enterprise Resource Planning</p>
              <h2 className="text-lg font-bold text-white mt-1">{portalDetails.title}</h2>
              <p className="text-[11px] text-blue-100/80 mt-0.5">{portalDetails.subtitle}</p>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-200 text-xs text-center font-medium">
              {errorMsg}
            </div>
          )}

          {forgotSent ? (
            <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <p className="font-bold">Password Reset Dispatched</p>
              <p className="text-[11px] text-emerald-100/80">Instructions sent to {email}</p>
              <button
                onClick={() => setForgotSent(false)}
                className="text-xs underline text-white font-semibold mt-2"
              >
                Back to Sign In
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-blue-100">Work Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-blue-300" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@strivenest.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/20 border border-white/20 text-xs text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-blue-100">Password</label>
                  <button
                    type="button"
                    onClick={() => setForgotSent(true)}
                    className="text-[11px] text-blue-300 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-blue-300" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-black/20 border border-white/20 text-xs text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-300 hover:text-white transition-colors cursor-pointer"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-blue-100">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded bg-black/30 border-white/30 text-blue-600 focus:ring-0"
                  />
                  <span>Remember Session</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs tracking-wide shadow-lg shadow-blue-900/40 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>{isLoading ? 'Authenticating...' : `Sign In as ${activeRole}`}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Quick Preset Demo Login Credentials */}
          <div className="pt-4 border-t border-white/10 space-y-2">
            <div className="text-[10px] font-bold tracking-widest text-blue-200/70 uppercase text-center flex items-center justify-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-300" /> One-Click Enterprise Demo Credentials
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => fillQuickDemo('SUPER_ADMIN')}
                className={`py-1.5 px-2 rounded-lg border text-[10px] font-bold transition-all ${
                  email.includes('superadmin')
                    ? 'bg-amber-400/20 border-amber-300 text-amber-200'
                    : 'bg-black/20 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                Super Admin
              </button>
              <button
                type="button"
                onClick={() => fillQuickDemo('SUB_ADMIN')}
                className={`py-1.5 px-2 rounded-lg border text-[10px] font-bold transition-all ${
                  email.includes('subadmin')
                    ? 'bg-sky-400/20 border-sky-300 text-sky-200'
                    : 'bg-black/20 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                Sub Admin
              </button>
              <button
                type="button"
                onClick={() => fillQuickDemo('EMPLOYEE')}
                className={`py-1.5 px-2 rounded-lg border text-[10px] font-bold transition-all ${
                  email.includes('employee')
                    ? 'bg-emerald-400/20 border-emerald-300 text-emerald-200'
                    : 'bg-black/20 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                Employee
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-[11px] text-blue-200/60 font-medium">
        © 2026 StriveNest Technologies Pvt Ltd. All rights reserved. • ISO 27001 Certified ERP System
      </div>
    </div>
  );
};
