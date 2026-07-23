import React, { createContext, useContext, useState } from 'react';
import { User, UserRole, TenantSettings } from '../types/erp';
import { api } from '../services/api';
import { auditLogger } from '../services/auditLogger';
import { ThemeProvider, useTheme, ThemeMode } from './ThemeContext';

interface AuthContextType {
  user: User | null;
  token: string | null;
  portalRole: UserRole | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isDarkMode: boolean;
  themeMode: ThemeMode;
  themePreset: TenantSettings['themePreset'];
  tenantSettings: TenantSettings | null;
  login: (credentials: { email: string; password: string; portalRole?: UserRole }) => Promise<{ success: boolean; redirectPath: string }>;
  logout: () => void;
  switchPortalRole: (role: UserRole) => void;
  toggleDarkMode: () => void;
  setThemeMode: (theme: ThemeMode) => void;
  setThemePreset: (preset: TenantSettings['themePreset']) => void;
  updateSettings: (settings: Partial<TenantSettings>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AuthInnerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isDarkMode, toggleTheme, theme, setTheme } = useTheme();

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('strivenest_user');
    return saved ? JSON.parse(saved) : {
      id: 'usr-1',
      email: 'superadmin@strivenest.com',
      name: 'Rajesh Sharma',
      role: 'SUPER_ADMIN',
      employeeId: 'SN-001',
      departmentName: 'Executive Management',
      designation: 'Chief Executive Officer & Founder',
      phone: '+91 98765 43210',
      joiningDate: '2020-01-15',
      status: 'ACTIVE',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    };
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('strivenest_token') || 'strivenest-jwt-default-token';
  });

  const [portalRole, setPortalRole] = useState<UserRole | null>(() => {
    return (localStorage.getItem('strivenest_portal_role') as UserRole) || 'SUPER_ADMIN';
  });

  const [themePreset, setThemePresetState] = useState<TenantSettings['themePreset']>('BLUE_CORPORATE');

  const [tenantSettings, setTenantSettings] = useState<TenantSettings | null>({
    companyName: 'StriveNest Technologies Pvt Ltd',
    companyAddress: 'Tower B, Silicon Valley Tech Park, Sector 62, Noida / Bangalore, India',
    companyPhone: '+91 80 4920 1800',
    companyEmail: 'contact@strivenest.com',
    companyGstin: '07AAAAA0000A1Z5',
    currencySymbol: '₹',
    themePreset: 'BLUE_CORPORATE',
    mode: isDarkMode ? 'dark' : 'light',
    sessionTimeoutMinutes: 60,
    enableAutoGst: true,
    enableGeoAttendance: true,
    mfaRequired: false,
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const login = async (credentials: { email: string; password: string; portalRole?: UserRole }) => {
    setIsLoading(true);
    try {
      const res = await api.login(credentials);
      setUser(res.user);
      setToken(res.token);
      const roleToSet = res.user.role;
      setPortalRole(roleToSet);

      localStorage.setItem('strivenest_user', JSON.stringify(res.user));
      localStorage.setItem('strivenest_token', res.token);
      localStorage.setItem('strivenest_portal_role', roleToSet);

      auditLogger.log({
        userName: res.user.name,
        employeeId: res.user.employeeId,
        role: res.user.role,
        action: 'User Login',
        module: 'Authentication',
        description: `Successfully authenticated into ${res.user.role} portal.`,
        status: 'SUCCESS',
      });

      return { success: true, redirectPath: res.redirectPath };
    } catch (error) {
      auditLogger.log({
        userName: credentials.email,
        action: 'Failed Login',
        module: 'Authentication',
        description: `Failed login attempt for ${credentials.email}.`,
        status: 'FAILED',
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    if (user) {
      auditLogger.log({
        userName: user.name,
        employeeId: user.employeeId,
        role: user.role,
        action: 'User Logout',
        module: 'Authentication',
        description: `User logged out from session.`,
        status: 'SUCCESS',
      });
    }
    setUser(null);
    setToken(null);
    setPortalRole(null);
    localStorage.removeItem('strivenest_user');
    localStorage.removeItem('strivenest_token');
    localStorage.removeItem('strivenest_portal_role');
  };

  const switchPortalRole = (role: UserRole) => {
    setPortalRole(role);
    localStorage.setItem('strivenest_portal_role', role);

    if (role === 'SUPER_ADMIN') {
      const u: User = {
        id: 'usr-1',
        email: 'superadmin@strivenest.com',
        name: 'Rajesh Sharma',
        role: 'SUPER_ADMIN',
        employeeId: 'SN-001',
        departmentName: 'Executive Management',
        designation: 'Chief Executive Officer & Founder',
        phone: '+91 98765 43210',
        joiningDate: '2020-01-15',
        status: 'ACTIVE',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
      };
      setUser(u);
      localStorage.setItem('strivenest_user', JSON.stringify(u));
    } else if (role === 'SUB_ADMIN') {
      const u: User = {
        id: 'usr-2',
        email: 'subadmin@strivenest.com',
        name: 'Ananya Roy',
        role: 'SUB_ADMIN',
        employeeId: 'SN-012',
        departmentName: 'Software Engineering',
        designation: 'VP of Software Engineering',
        phone: '+91 98112 33445',
        joiningDate: '2021-03-01',
        status: 'ACTIVE',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
      };
      setUser(u);
      localStorage.setItem('strivenest_user', JSON.stringify(u));
    } else {
      const u: User = {
        id: 'usr-3',
        email: 'employee@strivenest.com',
        name: 'Vikram Patel',
        role: 'EMPLOYEE',
        employeeId: 'SN-045',
        departmentName: 'Software Engineering',
        designation: 'Senior Full Stack Engineer',
        phone: '+91 97234 56789',
        joiningDate: '2022-06-15',
        status: 'ACTIVE',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
      };
      setUser(u);
      localStorage.setItem('strivenest_user', JSON.stringify(u));
    }
  };

  const setThemePreset = (preset: TenantSettings['themePreset']) => {
    setThemePresetState(preset);
    if (tenantSettings) {
      setTenantSettings({ ...tenantSettings, themePreset: preset });
    }
  };

  const updateSettings = async (data: Partial<TenantSettings>) => {
    const res = await api.updateSettings(data);
    setTenantSettings(res.settings);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        portalRole,
        isAuthenticated: !!user && !!token,
        isLoading,
        isDarkMode,
        themeMode: theme,
        themePreset,
        tenantSettings,
        login,
        logout,
        switchPortalRole,
        toggleDarkMode: toggleTheme,
        setThemeMode: setTheme,
        setThemePreset,
        updateSettings,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ThemeProvider>
      <AuthInnerProvider>{children}</AuthInnerProvider>
    </ThemeProvider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
