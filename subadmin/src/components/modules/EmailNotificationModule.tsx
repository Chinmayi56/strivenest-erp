import React, { useState, useEffect } from 'react';
import { CompanyLogo } from '../common/Logo';
import {
  Mail,
  Send,
  RefreshCw,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertCircle,
  Eye,
  FileText,
  RotateCw,
  Sparkles,
  Building2,
  X,
  Loader2,
} from 'lucide-react';
import { api } from '../../services/api';
import { EmailLog } from '../../types/erp';

export const EmailNotificationModule: React.FC = () => {
  const [logs, setLogs] = useState<EmailLog[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Send Composer Modal State
  const [isComposerOpen, setIsComposerOpen] = useState<boolean>(false);
  const [previewModalLog, setPreviewModalLog] = useState<EmailLog | null>(null);

  // Form State
  const [recipientEmail, setRecipientEmail] = useState('vikram.patel@strivenest.com');
  const [recipientName, setRecipientName] = useState('Vikram Patel');
  const [subject, setSubject] = useState('Quarterly Enterprise Project Review & Sprint Goals');
  const [templateType, setTemplateType] = useState<EmailLog['templateType']>('COMPANY_ANNOUNCEMENT');
  const [actionDetails, setActionDetails] = useState('All team leads and engineers are invited to the Q3 Sprint kick-off meeting.');
  const [customMessage, setCustomMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'FORM' | 'PREVIEW'>('FORM');

  const fetchEmailLogs = async () => {
    setLoading(true);
    try {
      const res = await api.getEmailLogs(filterStatus, searchQuery);
      if (res.emailLogs) {
        setLogs(res.emailLogs);
      }
    } catch (err) {
      console.error('Error fetching email logs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmailLogs();
  }, [filterStatus, searchQuery]);

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await api.sendEmail({
        recipientEmail,
        recipientName,
        subject,
        templateType,
        actionDetails,
        customMessage,
      });

      if (res.emailLog) {
        setLogs([res.emailLog, ...logs]);
      }
      setIsComposerOpen(false);
      setCustomMessage('');
    } catch (err) {
      console.error('Error sending email:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetry = async (id: string) => {
    try {
      const res = await api.retryEmail(id);
      if (res.emailLog) {
        setLogs(logs.map((l) => (l.id === id ? res.emailLog : l)));
      }
    } catch (err) {
      console.error('Error retrying email:', err);
    }
  };

  const sentCount = logs.filter((l) => l.status === 'SENT').length;
  const pendingCount = logs.filter((l) => l.status === 'PENDING').length;
  const failedCount = logs.filter((l) => l.status === 'FAILED').length;

  return (
    <div className="space-y-6">
      {/* Module Title Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Mail className="w-5 h-5 text-blue-600" /> Automated Email Alerts & Notification Logs
          </h2>
          <p className="text-xs text-slate-500">
            Send automated system notifications, employee alerts, invoice dispatch emails, and inspect real-time SMTP delivery logs.
          </p>
        </div>

        <button
          onClick={() => setIsComposerOpen(true)}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
        >
          <Send className="w-4 h-4" /> Dispatch Alert Email
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Total Emails Logs</span>
            <Mail className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{logs.length}</div>
          <p className="text-[10px] text-slate-400">All system triggered & manual emails</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Successfully Delivered</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-emerald-600">{sentCount}</div>
          <p className="text-[10px] text-emerald-600 font-bold">98.4% Delivery Health</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Pending Queued</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-500">{pendingCount}</div>
          <p className="text-[10px] text-slate-400">Awaiting SMTP queue pickup</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Delivery Failures</span>
            <AlertCircle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-black text-rose-600">{failedCount}</div>
          <p className="text-[10px] text-rose-600 font-bold">Click retry to re-dispatch</p>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative flex-1 max-w-xs">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by recipient, subject or details..."
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 text-slate-900 dark:text-white focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 py-1.5 px-3 rounded-xl focus:outline-none cursor-pointer font-bold"
          >
            <option value="ALL">All Delivery Statuses</option>
            <option value="SENT">Delivered (Sent)</option>
            <option value="PENDING">Pending Delivery</option>
            <option value="FAILED">Failed / Bounced</option>
          </select>

          <button
            onClick={fetchEmailLogs}
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold cursor-pointer"
            title="Refresh Logs"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Email History Logs Table */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-4">Recipient</th>
                <th className="p-4">Subject</th>
                <th className="p-4">Alert Template</th>
                <th className="p-4">Delivery Status</th>
                <th className="p-4">Timestamp</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all">
                  <td className="p-4">
                    <div className="font-bold text-slate-900 dark:text-white">{log.recipientName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{log.recipientEmail}</div>
                  </td>

                  <td className="p-4">
                    <div className="font-semibold text-slate-800 dark:text-slate-200 max-w-xs truncate">{log.subject}</div>
                    <div className="text-[10px] text-slate-400 max-w-xs truncate">{log.actionDetails}</div>
                  </td>

                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[10px] font-extrabold">
                      {log.templateType}
                    </span>
                  </td>

                  <td className="p-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                        log.status === 'SENT'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : log.status === 'PENDING'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {log.status === 'SENT' && <CheckCircle2 className="w-3 h-3" />}
                      {log.status === 'PENDING' && <Clock className="w-3 h-3" />}
                      {log.status === 'FAILED' && <AlertCircle className="w-3 h-3" />}
                      {log.status}
                    </span>
                  </td>

                  <td className="p-4 text-[11px] text-slate-500">
                    <div>{log.date}</div>
                    <div className="text-[10px] text-slate-400">{log.time}</div>
                  </td>

                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => setPreviewModalLog(log)}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold cursor-pointer"
                      title="View Email Template HTML"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    {log.status === 'FAILED' && (
                      <button
                        onClick={() => handleRetry(log.id)}
                        className="px-2 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-bold cursor-pointer shadow-sm"
                      >
                        Retry
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Composer Modal */}
      {isComposerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                <Send className="w-5 h-5 text-blue-600" /> Dispatch Automated Email Alert
              </h3>
              <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                <button
                  onClick={() => setActiveTab('FORM')}
                  className={`px-3 py-1 rounded-lg font-bold ${activeTab === 'FORM' ? 'bg-blue-600 text-white' : 'text-slate-500'}`}
                >
                  Edit Details
                </button>
                <button
                  onClick={() => setActiveTab('PREVIEW')}
                  className={`px-3 py-1 rounded-lg font-bold ${activeTab === 'PREVIEW' ? 'bg-blue-600 text-white' : 'text-slate-500'}`}
                >
                  HTML Preview
                </button>
              </div>
            </div>

            {activeTab === 'FORM' ? (
              <form onSubmit={handleSendEmail} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-bold text-slate-700 dark:text-slate-300">Recipient Name</label>
                    <input
                      type="text"
                      required
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 dark:text-slate-300">Recipient Email</label>
                    <input
                      type="email"
                      required
                      value={recipientEmail}
                      onChange={(e) => setRecipientEmail(e.target.value)}
                      className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300">Notification Alert Template</label>
                  <select
                    value={templateType}
                    onChange={(e) => setTemplateType(e.target.value as any)}
                    className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="NEW_EMPLOYEE_REGISTRATION">New Employee Registration</option>
                    <option value="EMPLOYEE_APPROVAL">Employee Approval Notice</option>
                    <option value="NEW_PROJECT_ASSIGNMENT">New Project Assignment</option>
                    <option value="PROJECT_DEADLINE_REMINDER">Project Deadline Reminder</option>
                    <option value="UPCOMING_MEETING_REMINDER">Upcoming Meeting Reminder</option>
                    <option value="ATTENDANCE_MISSING_ALERT">Attendance Missing Alert</option>
                    <option value="LEAVE_APPROVED">Leave Approved Notification</option>
                    <option value="CLIENT_INVOICE_GENERATED">Client Invoice Generated</option>
                    <option value="COMPANY_ANNOUNCEMENT">Company Announcement</option>
                    <option value="WELCOME_EMAIL">Welcome Email</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300">Email Subject Line</label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300">Action Summary Details</label>
                  <textarea
                    rows={2}
                    required
                    value={actionDetails}
                    onChange={(e) => setActionDetails(e.target.value)}
                    className="w-full mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsComposerOpen(false)}
                    className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer flex items-center gap-2"
                  >
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />} Send Email
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <div className="border-b border-blue-600 pb-3 mb-3 flex items-center justify-between">
                    <CompanyLogo size="md" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Automated Enterprise Email</span>
                  </div>
                  <p className="text-xs">Dear <b>{recipientName}</b>,</p>
                  <p className="text-xs my-2 text-slate-600 dark:text-slate-300">{actionDetails}</p>
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 my-2 text-[11px]">
                    <strong>Template:</strong> {templateType}<br />
                    <strong>Subject:</strong> {subject}<br />
                    <strong>Support Contact:</strong> support@strivenest.com
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={() => setActiveTab('FORM')}
                    className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold cursor-pointer"
                  >
                    Back to Form
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* HTML Preview Modal for Selected Log */}
      {previewModalLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-xl w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">HTML Email Delivery Preview</h3>
              <button onClick={() => setPreviewModalLog(null)} className="p-1 text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-xs max-h-96 overflow-y-auto font-sans">
              {previewModalLog.htmlBody ? (
                <div dangerouslySetInnerHTML={{ __html: previewModalLog.htmlBody }} />
              ) : (
                <div className="space-y-2">
                  <h3 className="font-bold text-blue-600 text-sm">{previewModalLog.subject}</h3>
                  <p><strong>To:</strong> {previewModalLog.recipientName} ({previewModalLog.recipientEmail})</p>
                  <p><strong>Action Details:</strong> {previewModalLog.actionDetails}</p>
                  <p><strong>Dispatched At:</strong> {previewModalLog.sentAt}</p>
                </div>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button onClick={() => setPreviewModalLog(null)} className="px-4 py-2 bg-slate-800 text-white rounded-xl font-bold">
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
