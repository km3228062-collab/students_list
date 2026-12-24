import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { AlertMessage } from '../types';

interface AlertBannerProps {
  alert: AlertMessage | null;
  onDismiss: () => void;
}

export function AlertBanner({ alert, onDismiss }: AlertBannerProps) {
  if (!alert) return null;

  const styles = {
    success:
      'bg-light-success-container text-light-on-success-container border-light-success/30',
    warning:
      'bg-light-warning-container text-light-on-warning-container border-light-warning/30',
    error:
      'bg-light-error-container text-light-on-error-container border-light-error/30',
    info:
      'bg-light-secondary-container text-light-on-secondary-container border-light-secondary/30',
  }[alert.variant];

  const Icon = {
    success: CheckCircle2,
    warning: AlertTriangle,
    error: XCircle,
    info: Info,
  }[alert.variant];

  return (
    <div
      role="alert"
      className={`flex items-start gap-gutter-sm p-gutter-md rounded-lg border ${styles}`}
    >
      <Icon className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
      <span className="font-body text-body-md flex-1">{alert.message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss alert"
        className="shrink-0 p-1 rounded hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150"
      >
        <X className="w-[18px] h-[18px]" aria-hidden="true" />
      </button>
    </div>
  );
}
