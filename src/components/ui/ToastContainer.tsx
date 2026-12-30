import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed right-5 top-[74px] z-50 flex w-full max-w-xs flex-col gap-2 px-2 sm:px-0">
      {toasts.map((toast) => {
        const Icon =
          toast.variant === 'warning'
            ? AlertTriangle
            : toast.variant === 'info'
              ? Info
              : CheckCircle2;
        const iconColor =
          toast.variant === 'warning'
            ? 'text-amber-500 bg-amber-50'
            : toast.variant === 'info'
              ? 'text-sky-600 bg-sky-50'
              : 'text-emerald-600 bg-emerald-50';

        return (
          <div
            key={toast.id}
            className="pointer-events-auto animate-fade-up flex items-start gap-3 rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-xl shadow-slate-900/10 backdrop-blur"
          >
            <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${iconColor}`}>
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-sm font-semibold text-slate-900">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-slate-500">{toast.description}</p>
              )}
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
