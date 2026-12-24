import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { AccountStatus } from '../types';

interface StatusBadgeProps {
  status: AccountStatus | 'Pass' | 'Fail';
}

export function StatusBadge({ status }: StatusBadgeProps) {
  if (status === 'Approved' || status === 'Pass') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-success-container text-light-on-success-container font-body text-label-sm whitespace-nowrap shrink-0">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{status}</span>
      </span>
    );
  }

  if (status === 'Pending') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-warning-container text-light-on-warning-container font-body text-label-sm whitespace-nowrap shrink-0">
        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Pending</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-error-container text-light-on-error-container font-body text-label-sm whitespace-nowrap shrink-0">
      <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
