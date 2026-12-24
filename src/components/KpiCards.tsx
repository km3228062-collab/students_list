import { CheckCircle2, Hourglass, Users, XCircle } from 'lucide-react';

interface KpiCardsProps {
  total: number;
  approved: number;
  pending: number;
  rejected: number;
}

export function KpiCards({ total, approved, pending, rejected }: KpiCardsProps) {
  return (
    <section
      aria-label="Student Account Summary"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
    >
      <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-body text-label-md text-light-on-surface-variant">
            Total Students
          </span>
          <span className="w-9 h-9 rounded-lg bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" aria-hidden="true" />
          </span>
        </div>
        <div className="flex items-baseline gap-gutter-sm">
          <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {total.toLocaleString()}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Enrolled
          </span>
        </div>
      </article>

      <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-body text-label-md text-light-on-surface-variant">
            Approved Students
          </span>
          <span className="w-9 h-9 rounded-lg bg-light-success-container text-light-on-success-container inline-flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          </span>
        </div>
        <div className="flex items-baseline gap-gutter-sm">
          <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {approved.toLocaleString()}
          </span>
          <span className="font-body text-body-sm text-light-success">
            Active portal access
          </span>
        </div>
      </article>

      <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-body text-label-md text-light-on-surface-variant">
            Pending Login Requests
          </span>
          <span className="w-9 h-9 rounded-lg bg-light-warning-container text-light-on-warning-container inline-flex items-center justify-center shrink-0">
            <Hourglass className="w-5 h-5" aria-hidden="true" />
          </span>
        </div>
        <div className="flex items-baseline gap-gutter-sm">
          <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {pending.toLocaleString()}
          </span>
          <span className="font-body text-body-sm text-light-warning">
            Awaiting review
          </span>
        </div>
      </article>

      <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-body text-label-md text-light-on-surface-variant">
            Rejected Students
          </span>
          <span className="w-9 h-9 rounded-lg bg-light-error-container text-light-on-error-container inline-flex items-center justify-center shrink-0">
            <XCircle className="w-5 h-5" aria-hidden="true" />
          </span>
        </div>
        <div className="flex items-baseline gap-gutter-sm">
          <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {rejected.toLocaleString()}
          </span>
          <span className="font-body text-body-sm text-light-error">
            Access denied
          </span>
        </div>
      </article>
    </section>
  );
}
