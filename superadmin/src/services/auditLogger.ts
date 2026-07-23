import { AuditLog, UserRole } from '../types/erp';
import { api } from './api';

export interface AuditEventPayload {
  userName?: string;
  employeeId?: string;
  role?: UserRole | string;
  action: string;
  module: string;
  description: string;
  status?: 'SUCCESS' | 'FAILED' | 'WARNING';
  details?: string;
}

class AuditLoggerService {
  private detectDeviceAndBrowser(): { device: string; browser: string } {
    const userAgent = navigator.userAgent;
    let browser = 'Unknown Browser';
    let device = 'Desktop';

    if (userAgent.includes('Chrome') && !userAgent.includes('Edg')) {
      browser = 'Chrome';
    } else if (userAgent.includes('Edg')) {
      browser = 'Edge';
    } else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
      browser = 'Safari';
    } else if (userAgent.includes('Firefox')) {
      browser = 'Firefox';
    }

    if (userAgent.includes('Macintosh')) {
      device = 'MacBook Pro / macOS';
    } else if (userAgent.includes('Windows')) {
      device = 'Windows Workstation';
    } else if (userAgent.includes('Linux')) {
      device = 'Linux Workstation';
    } else if (userAgent.includes('iPhone') || userAgent.includes('iPad')) {
      device = 'iOS Mobile Device';
    } else if (userAgent.includes('Android')) {
      device = 'Android Device';
    }

    return { device, browser };
  }

  async log(payload: AuditEventPayload): Promise<AuditLog | null> {
    const userStr = localStorage.getItem('strivenest_user');
    const user = userStr ? JSON.parse(userStr) : null;

    const { device, browser } = this.detectDeviceAndBrowser();
    const now = new Date();
    const dateStr = now.toISOString().substring(0, 10);
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    const auditEntry: Partial<AuditLog> = {
      id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: `${dateStr} ${timeStr}`,
      date: dateStr,
      time: timeStr,
      userName: payload.userName || user?.name || 'System User',
      actor: payload.userName || user?.name || 'System User',
      role: payload.role || user?.role || 'EMPLOYEE',
      action: payload.action,
      actionType: 'CREATE',
      category: payload.module,
      resource: payload.module,
      ipAddress: '182.72.112.45', // Default corporate gateway IP
      device,
      browser,
      status: payload.status || 'SUCCESS',
      details: payload.description || payload.details || `${payload.action} executed in ${payload.module}`,
    };

    try {
      // Send to server
      await fetch('/api/audit-logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(auditEntry),
      });
    } catch (err) {
      console.warn('Audit logger background dispatch warning:', err);
    }

    return auditEntry as AuditLog;
  }
}

export const auditLogger = new AuditLoggerService();
