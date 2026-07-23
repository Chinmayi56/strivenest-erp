import React, { useState } from 'react';
import {
  CheckSquare,
  Square,
  Trash2,
  Download,
  Mail,
  UserCheck,
  Building2,
  CheckCircle,
  XCircle,
  Archive,
  Printer,
  RefreshCw,
  Loader2,
  AlertTriangle,
  X,
} from 'lucide-react';
import { api } from '../../services/api';
import { BulkActionPayload } from '../../types/erp';

interface BulkActionToolbarProps {
  targetModule: BulkActionPayload['targetModule'];
  selectedIds: string[];
  totalCount?: number;
  onClearSelection: () => void;
  onSelectAll?: () => void;
  onSuccess?: (action: string, count: number) => void;
  allowedActions?: Array<
    | 'DELETE'
    | 'EXPORT'
    | 'ASSIGN'
    | 'CHANGE_DEPARTMENT'
    | 'CHANGE_STATUS'
    | 'EMAIL'
    | 'ARCHIVE'
    | 'RESTORE'
    | 'DOWNLOAD'
    | 'PRINT'
    | 'APPROVE'
    | 'REJECT'
  >;
}

export const BulkActionToolbar: React.FC<BulkActionToolbarProps> = ({
  targetModule,
  selectedIds,
  totalCount,
  onClearSelection,
  onSelectAll,
  onSuccess,
  allowedActions = [
    'DELETE',
    'EXPORT',
    'ASSIGN',
    'CHANGE_STATUS',
    'EMAIL',
    'APPROVE',
    'REJECT',
    'ARCHIVE',
    'DOWNLOAD',
    'PRINT',
  ],
}) => {
  const [loadingAction, setLoadingAction] = useState<string | null>(null);
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    action: string;
    label: string;
  }>({ isOpen: false, action: '', label: '' });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  if (selectedIds.length === 0) {
    return null;
  }

  const handleActionClick = (action: string, label: string) => {
    setConfirmModal({ isOpen: true, action, label });
  };

  const executeBulkAction = async () => {
    const action = confirmModal.action as any;
    setLoadingAction(action);
    try {
      const res = await api.performBulkAction({
        action,
        targetModule,
        selectedIds,
      });

      setToastMessage(res.message || `Bulk ${confirmModal.label} executed successfully!`);
      if (onSuccess) {
        onSuccess(action, selectedIds.length);
      }
      setTimeout(() => setToastMessage(null), 3500);
    } catch (err: any) {
      setToastMessage(`Action failed: ${err.message || 'Error executing bulk action'}`);
      setTimeout(() => setToastMessage(null), 3500);
    } finally {
      setLoadingAction(null);
      setConfirmModal({ isOpen: false, action: '', label: '' });
    }
  };

  return (
    <>
      {/* Floating Toolbar Banner */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-slate-900/95 dark:bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-slate-700/80 backdrop-blur-md flex items-center gap-4 text-xs animate-in slide-in-from-bottom-5 duration-200">
        <div className="flex items-center gap-2 pr-3 border-r border-slate-700">
          <span className="w-6 h-6 rounded-lg bg-blue-600 text-white font-extrabold flex items-center justify-center text-[11px]">
            {selectedIds.length}
          </span>
          <span className="font-semibold text-slate-200">
            Selected in <strong className="text-white font-bold">{targetModule}</strong>
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {allowedActions.includes('APPROVE') && (
            <button
              onClick={() => handleActionClick('APPROVE', 'Bulk Approve')}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 font-bold transition-all flex items-center gap-1.5 text-[11px] cursor-pointer"
            >
              <CheckCircle className="w-3.5 h-3.5" /> Approve
            </button>
          )}

          {allowedActions.includes('REJECT') && (
            <button
              onClick={() => handleActionClick('REJECT', 'Bulk Reject')}
              className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 font-bold transition-all flex items-center gap-1.5 text-[11px] cursor-pointer"
            >
              <XCircle className="w-3.5 h-3.5" /> Reject
            </button>
          )}

          {allowedActions.includes('EMAIL') && (
            <button
              onClick={() => handleActionClick('EMAIL', 'Send Bulk Email')}
              className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 font-bold transition-all flex items-center gap-1.5 text-[11px] cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" /> Bulk Email
            </button>
          )}

          {allowedActions.includes('EXPORT') && (
            <button
              onClick={() => handleActionClick('EXPORT', 'Bulk Export Data')}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 font-medium border border-slate-700 transition-all flex items-center gap-1.5 text-[11px] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Export
            </button>
          )}

          {allowedActions.includes('ASSIGN') && (
            <button
              onClick={() => handleActionClick('ASSIGN', 'Bulk Reassign')}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 font-medium border border-slate-700 transition-all flex items-center gap-1.5 text-[11px] cursor-pointer"
            >
              <UserCheck className="w-3.5 h-3.5" /> Assign
            </button>
          )}

          {allowedActions.includes('ARCHIVE') && (
            <button
              onClick={() => handleActionClick('ARCHIVE', 'Bulk Archive Records')}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 font-medium border border-slate-700 transition-all flex items-center gap-1.5 text-[11px] cursor-pointer"
            >
              <Archive className="w-3.5 h-3.5" /> Archive
            </button>
          )}

          {allowedActions.includes('DELETE') && (
            <button
              onClick={() => handleActionClick('DELETE', 'Bulk Delete')}
              className="px-2.5 py-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-800 font-bold transition-all flex items-center gap-1.5 text-[11px] cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
          )}
        </div>

        {/* Clear & Deselect */}
        <div className="pl-3 border-l border-slate-700 flex items-center gap-2">
          {onSelectAll && totalCount && selectedIds.length < totalCount && (
            <button
              onClick={onSelectAll}
              className="text-[11px] text-blue-400 hover:underline font-bold"
            >
              Select All ({totalCount})
            </button>
          )}
          <button
            onClick={onClearSelection}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
            title="Deselect All"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl space-y-4 text-xs">
            <div className="flex items-center gap-3 text-amber-500">
              <div className="p-2 rounded-xl bg-amber-500/10">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">Confirm Bulk Action</h3>
                <p className="text-slate-500 text-[11px]">{confirmModal.label}</p>
              </div>
            </div>

            <p className="text-slate-700 dark:text-slate-300 text-xs">
              Are you sure you want to execute <strong className="text-slate-900 dark:text-white">{confirmModal.label}</strong> on{' '}
              <strong className="text-blue-600">{selectedIds.length}</strong> selected items in <strong>{targetModule}</strong>?
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setConfirmModal({ isOpen: false, action: '', label: '' })}
                className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={executeBulkAction}
                disabled={loadingAction !== null}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer shadow-md flex items-center gap-2"
              >
                {loadingAction ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Confirm Action'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-slate-700 flex items-center gap-3 text-xs animate-in slide-in-from-top-3 duration-200">
          <CheckCircle className="w-5 h-5 text-emerald-400" />
          <span className="font-semibold">{toastMessage}</span>
        </div>
      )}
    </>
  );
};
