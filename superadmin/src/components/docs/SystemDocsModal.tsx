import React, { useState } from 'react';
import { X, Database, Server, Shield, Layers, Code, FileText, CheckCircle } from 'lucide-react';

interface SystemDocsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SystemDocsModal: React.FC<SystemDocsModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'er_diagram' | 'apis' | 'devops'>('architecture');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                StriveNest Technologies ERP Architecture & Docs
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Enterprise Monorepo Blueprint • 1 Backend • 1 PostgreSQL DB • 3 Independent Portals
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-950/40 px-6 gap-2">
          <button
            onClick={() => setActiveTab('architecture')}
            className={`flex items-center gap-2 py-3 px-4 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === 'architecture'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900 rounded-t-lg'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" /> System Architecture
          </button>
          <button
            onClick={() => setActiveTab('er_diagram')}
            className={`flex items-center gap-2 py-3 px-4 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === 'er_diagram'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900 rounded-t-lg'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Database className="w-4 h-4" /> Database ER Diagram
          </button>
          <button
            onClick={() => setActiveTab('apis')}
            className={`flex items-center gap-2 py-3 px-4 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === 'apis'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900 rounded-t-lg'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Code className="w-4 h-4" /> REST API & RBAC Matrix
          </button>
          <button
            onClick={() => setActiveTab('devops')}
            className={`flex items-center gap-2 py-3 px-4 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === 'devops'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900 rounded-t-lg'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Shield className="w-4 h-4" /> Docker, Redis & CI/CD
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700 dark:text-slate-300">
          {activeTab === 'architecture' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/50">
                <h3 className="font-bold text-blue-900 dark:text-blue-300 text-base mb-2">
                  Unified Monorepo Architecture Overview
                </h3>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  StriveNest Technologies ERP operates on a single RESTful backend engine powered by Express/FastAPI principles connected to a relational PostgreSQL database model. It provides three completely isolated frontend portal experiences with dedicated layouts, dashboards, sidebars, and navigation paths.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/50 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-indigo-600 dark:text-indigo-400">
                    <Shield className="w-5 h-5" /> 1. Super Admin Portal
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Route: <code className="text-xs bg-slate-100 dark:bg-slate-900 px-1 py-0.5 rounded">/superadmin/*</code>
                  </p>
                  <ul className="text-xs space-y-1 text-slate-600 dark:text-slate-300 list-disc list-inside">
                    <li>Executive & Personal Dashboards</li>
                    <li>Sub-Admin & RBAC Management</li>
                    <li>GST Invoicing & Revenue Analytics</li>
                    <li>Company Settings, Backup & Audit Logs</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/50 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-sky-600 dark:text-sky-400">
                    <Layers className="w-5 h-5" /> 2. Sub Admin Portal
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Route: <code className="text-xs bg-slate-100 dark:bg-slate-900 px-1 py-0.5 rounded">/subadmin/*</code>
                  </p>
                  <ul className="text-xs space-y-1 text-slate-600 dark:text-slate-300 list-disc list-inside">
                    <li>Department Employees & Performance</li>
                    <li>Project & Task Allocations</li>
                    <li>Team Leave Approvals</li>
                    <li>Restricted from Company Settings & Audit</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/50 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-emerald-600 dark:text-emerald-400">
                    <FileText className="w-5 h-5" /> 3. Employee Portal
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Route: <code className="text-xs bg-slate-100 dark:bg-slate-900 px-1 py-0.5 rounded">/employee/*</code>
                  </p>
                  <ul className="text-xs space-y-1 text-slate-600 dark:text-slate-300 list-disc list-inside">
                    <li>Attendance Check-In/Out Clock</li>
                    <li>Assigned Tasks & Project Tracking</li>
                    <li>Leave Balance & Applications</li>
                    <li>Monthly Payslip Download & Daily Work Report</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'er_diagram' && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Database className="w-5 h-5 text-blue-600" /> PostgreSQL Database Entity Relationships
              </h3>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed">
                <pre>{`
  +------------------+         +--------------------+         +------------------+
  |      USERS       | 1 --- * |     EMPLOYEES      | * --- 1 |   DEPARTMENTS    |
  +------------------+         +--------------------+         +------------------+
  | id (PK)          |         | id (PK)            |         | id (PK)          |
  | email (UNIQUE)   |         | employee_id        |         | name             |
  | password_hash    |         | user_id (FK)       |         | code             |
  | role (ENUM)      |         | department_id (FK) |         | head_user_id (FK)|
  | status           |         | salary             |         | budget           |
  +------------------+         +--------------------+         +------------------+
          |                             |                               |
          | 1                           | 1                             | 1
          |                             |                               |
          *                             *                               *
  +------------------+         +--------------------+         +------------------+
  |  ACTIVITY_LOGS   |         |     ATTENDANCE     |         |     PROJECTS     |
  +------------------+         +--------------------+         +------------------+
  | id (PK)          |         | id (PK)            |         | id (PK)          |
  | user_id (FK)     |         | employee_id (FK)   |         | client_id (FK)   |
  | action           |         | date               |         | department_id    |
  | ip_address       |         | check_in, check_out|         | budget, progress |
  +------------------+         +--------------------+         +------------------+
                                        |                               |
                                        | 1                             | 1
                                        *                               *
                               +--------------------+         +------------------+
                               |   LEAVE_REQUESTS   |         |      TASKS       |
                               +--------------------+         +------------------+
                               | id (PK)            |         | id (PK)          |
                               | employee_id (FK)   |         | project_id (FK)  |
                               | leave_type, days   |         | assignee_id (FK) |
                               | status (APPROVED)  |         | priority, status |
                               +--------------------+         +------------------+
                `}</pre>
              </div>
            </div>
          )}

          {activeTab === 'apis' && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 dark:text-white">API Endpoints & Role Access Matrix</h3>
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden text-xs">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                    <tr>
                      <th className="p-3 border-b">Endpoint</th>
                      <th className="p-3 border-b">Method</th>
                      <th className="p-3 border-b">SuperAdmin</th>
                      <th className="p-3 border-b">SubAdmin</th>
                      <th className="p-3 border-b">Employee</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    <tr>
                      <td className="p-3 font-mono">/api/auth/login</td>
                      <td className="p-3 font-semibold text-blue-600">POST</td>
                      <td className="p-3 text-emerald-600 font-bold">Yes</td>
                      <td className="p-3 text-emerald-600 font-bold">Yes</td>
                      <td className="p-3 text-emerald-600 font-bold">Yes</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono">/api/dashboard/superadmin</td>
                      <td className="p-3 font-semibold text-blue-600">GET</td>
                      <td className="p-3 text-emerald-600 font-bold">Yes</td>
                      <td className="p-3 text-rose-500 font-semibold">Forbidden</td>
                      <td className="p-3 text-rose-500 font-semibold">Forbidden</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono">/api/invoices</td>
                      <td className="p-3 font-semibold text-emerald-600">GET/POST</td>
                      <td className="p-3 text-emerald-600 font-bold">Full Access</td>
                      <td className="p-3 text-slate-400">Read Only</td>
                      <td className="p-3 text-rose-500 font-semibold">Forbidden</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono">/api/attendance/check-in</td>
                      <td className="p-3 font-semibold text-blue-600">POST</td>
                      <td className="p-3 text-emerald-600 font-bold">Yes</td>
                      <td className="p-3 text-emerald-600 font-bold">Yes</td>
                      <td className="p-3 text-emerald-600 font-bold">Yes</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono">/api/settings</td>
                      <td className="p-3 font-semibold text-purple-600">GET/POST</td>
                      <td className="p-3 text-emerald-600 font-bold">Full Access</td>
                      <td className="p-3 text-rose-500 font-semibold">Forbidden</td>
                      <td className="p-3 text-rose-500 font-semibold">Forbidden</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'devops' && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 dark:text-white">Containerization & Deployment Pipeline</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                  <div className="font-bold text-blue-600 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" /> Docker & Redis Setup
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Multi-stage Dockerfile bundling Vite client assets and esbuild CommonJS backend engine into light-weight Alpine Linux containers with Redis session caching layer.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                  <div className="font-bold text-blue-600 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" /> GitHub Actions CI/CD
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Automated workflows running TypeScript type-checking, ESLint audits, Alembic PostgreSQL schema validations, and Google Cloud Run zero-downtime deployments.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
