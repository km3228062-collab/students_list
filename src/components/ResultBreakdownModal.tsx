import { X } from 'lucide-react';
import { useEffect } from 'react';
import { computeResultSummary } from '../data/seed';
import { SemesterResult } from '../types';
import { StatusBadge } from './StatusBadge';

interface ResultBreakdownModalProps {
  result: SemesterResult | null;
  onClose: () => void;
}

export function ResultBreakdownModal({ result, onClose }: ResultBreakdownModalProps) {
  useEffect(() => {
    if (!result) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [result, onClose]);

  if (!result) return null;

  const summary = computeResultSummary(result);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="result-breakdown-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-on-surface/50"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-lg flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto">
        <header className="flex items-start justify-between gap-gutter-sm">
          <div className="flex flex-col gap-0.5">
            <h3
              id="result-breakdown-title"
              className="font-headline text-headline-sm text-light-on-surface"
            >
              {result.studentName} · {result.semester}
            </h3>
            <p className="font-mono text-mono-sm text-light-on-surface-variant">
              USN: {result.usn}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close scorecard modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-light-on-surface-variant hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant">
          <div className="flex items-center gap-gutter-lg">
            <div className="flex flex-col">
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Total Marks
              </span>
              <span className="font-mono text-title-md text-light-on-surface tabular-nums">
                {summary.totalMarks} / {summary.maxMarks}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Percentage
              </span>
              <span className="font-mono text-title-md text-light-on-surface tabular-nums">
                {summary.percentage.toFixed(2)}%
              </span>
            </div>
          </div>
          <StatusBadge status={summary.passed ? 'Pass' : 'Fail'} />
        </div>

        <div className="overflow-x-auto border border-light-outline-variant rounded-lg">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                <th className="py-2.5 px-gutter-md font-body text-label-md text-light-on-surface">
                  Subject
                </th>
                <th className="py-2.5 px-gutter-md font-body text-label-md text-light-on-surface text-right whitespace-nowrap">
                  Marks
                </th>
                <th className="py-2.5 px-gutter-md font-body text-label-md text-light-on-surface text-right whitespace-nowrap">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {result.subjects.map((sub) => {
                const subPassed = sub.marks >= 40;
                return (
                  <tr key={sub.subject}>
                    <td className="py-2.5 px-gutter-md font-body text-body-md text-light-on-surface">
                      {sub.subject}
                    </td>
                    <td className="py-2.5 px-gutter-md font-mono text-mono-sm text-light-on-surface text-right tabular-nums whitespace-nowrap">
                      {sub.marks} / {sub.maxMarks}
                    </td>
                    <td className="py-2.5 px-gutter-md text-right whitespace-nowrap">
                      <StatusBadge status={subPassed ? 'Pass' : 'Fail'} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <footer className="flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-lg py-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150"
          >
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
