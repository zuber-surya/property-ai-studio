import React from 'react';
import { AlertCircle, FileSearch, RefreshCw, X } from 'lucide-react';
import { Button } from './Button';

// Empty State
export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = <FileSearch className="w-10 h-10 text-stone-400" />,
  title,
  description,
  action,
}) => {
  return (
    <div className="bg-stone-50 border-2 border-dashed border-stone-200 rounded-3xl p-8 sm:p-12 text-center flex flex-col items-center justify-center space-y-4 max-w-lg mx-auto my-6">
      <div className="w-16 h-16 rounded-3xl bg-white border border-stone-200 flex items-center justify-center shadow-xs">
        {icon}
      </div>
      <div className="space-y-1">
        <h4 className="text-base font-extrabold text-stone-900 tracking-tight">{title}</h4>
        {description && <p className="text-xs text-stone-500 font-medium leading-relaxed max-w-sm">{description}</p>}
      </div>
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
};

// Error State
export interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message,
  onRetry,
}) => {
  return (
    <div className="bg-rose-50 border border-rose-200 rounded-3xl p-6 text-center space-y-3 max-w-md mx-auto my-6">
      <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
        <AlertCircle className="w-6 h-6" />
      </div>
      <div className="space-y-1">
        <h4 className="text-sm font-extrabold text-rose-900">{title}</h4>
        <p className="text-xs text-rose-700 font-medium leading-relaxed">{message}</p>
      </div>
      {onRetry && (
        <Button
          variant="danger"
          size="sm"
          onClick={onRetry}
          leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
        >
          Try Again
        </Button>
      )}
    </div>
  );
};

// Toast/Alert Banner
export interface AlertProps {
  variant?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  message: string;
  onClose?: () => void;
}

const alertVariants = {
  info: 'bg-blue-50 border-blue-200 text-blue-900',
  success: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  warning: 'bg-amber-50 border-amber-200 text-amber-900',
  error: 'bg-rose-50 border-rose-200 text-rose-900',
};

export const Alert: React.FC<AlertProps> = ({
  variant = 'info',
  title,
  message,
  onClose,
}) => {
  return (
    <div
      className={`p-4 rounded-2xl border flex items-start justify-between gap-3 ${alertVariants[variant]}`}
    >
      <div className="space-y-0.5">
        {title && <p className="text-xs font-extrabold">{title}</p>}
        <p className="text-xs font-medium leading-relaxed">{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="p-1 rounded-lg hover:bg-black/5 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
