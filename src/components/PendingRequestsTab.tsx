import { CheckCircle2 } from 'lucide-react';
import { PendingRequest } from '../types';
import { StatusBadge } from './StatusBadge';

interface PendingRequestsTabProps {
  requests: PendingRequest[];
  onApprove: (usn: string) => void;
  onReject: (usn: string) => void;
  onGoToStudents: () => void;
}

export function PendingRequestsTab({
  requests,
  onApprove,
  onReject,
  onGoToStudents,
}: PendingRequestsTabProps) {
  return (
    <div
      role="tabpanel"
      id="admin-panel-requests"
      aria-labelledby="admin-tab-requests"
      tabIndex={0}
      className="p-gutter-lg flex flex-col gap-gutter-md focus:outline-none"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
        <h2 className="font-headline text-headline-sm text-light-on-surface">
          Student Account Approval Queue
        </h2>
        <span className="font-body text-body-sm text-light-on-surface-variant">
          Only approved students can sign in to view results.
        </span>
      </div>

      {requests.length === 0 ? (
        <div className="border border-light-outline-variant rounded-lg p-gutter-xl bg-light-surface-container-low/50 flex flex-col items-center justify-center text-center gap-gutter-sm">
          <span className="w-12 h-12 rounded-full bg-light-success-container text-light-on-success-container inline-flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </span>
          <h3 className="font-headline text-title-md text-light-on-surface">
            All login requests reviewed
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            There are no pending student registrations awaiting approval right now.
          </p>
          <button
            type="button"
            onClick={onGoToStudents}
            className="mt-gutter-xs inline-flex items-center justify-center px-gutter-md py-2 rounded-lg bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-body text-label-md hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150"
          >
            View Student Directory
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto border border-light-outline-variant rounded-lg">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                <th className="py-3 px-gutter-md font-body text-label-md text-light-on-surface whitespace-nowrap">
                  Student Name
                </th>
                <th className="py-3 px-gutter-md font-body text-label-md text-light-on-surface whitespace-nowrap">
                  USN / Register No.
                </th>
                <th className="py-3 px-gutter-md font-body text-label-md text-light-on-surface whitespace-nowrap">
                  Email ID
                </th>
                <th className="py-3 px-gutter-md font-body text-label-md text-light-on-surface whitespace-nowrap">
                  Submitted
                </th>
                <th className="py-3 px-gutter-md font-body text-label-md text-light-on-surface whitespace-nowrap">
                  Status
                </th>
                <th className="py-3 px-gutter-md font-body text-label-md text-light-on-surface text-right whitespace-nowrap">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {requests.map((req) => (
                <tr
                  key={req.usn}
                  className="hover:bg-light-surface-container-low/40 transition-colors duration-150"
                >
                  <td className="py-3 px-gutter-md font-body text-body-md text-light-on-surface whitespace-nowrap">
                    {req.name}
                  </td>
                  <td className="py-3 px-gutter-md font-mono text-mono-sm text-light-on-surface whitespace-nowrap">
                    {req.usn}
                  </td>
                  <td className="py-3 px-gutter-md font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                    {req.email}
                  </td>
                  <td className="py-3 px-gutter-md font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                    {req.submitted}
                  </td>
                  <td className="py-3 px-gutter-md whitespace-nowrap">
                    <StatusBadge status="Pending" />
                  </td>
                  <td className="py-3 px-gutter-md text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-gutter-xs">
                      <button
                        type="button"
                        onClick={() => onApprove(req.usn)}
                        className="px-3 py-1.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-md hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 whitespace-nowrap"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => onReject(req.usn)}
                        className="px-3 py-1.5 rounded-lg bg-light-error-container text-light-on-error-container font-body text-label-md hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error transition-opacity duration-150 whitespace-nowrap"
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
