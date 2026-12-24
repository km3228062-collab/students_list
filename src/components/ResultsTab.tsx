import { FileUp, Eye, Trash2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  SEMESTER_OPTIONS,
  SUBJECT_OPTIONS,
  computeResultSummary,
} from '../data/seed';
import { SemesterResult, StudentRecord } from '../types';
import { StatusBadge } from './StatusBadge';

interface ResultsTabProps {
  students: StudentRecord[];
  results: SemesterResult[];
  onUploadResult: (payload: {
    usn: string;
    semester: string;
    subject: string;
    marks: number;
  }) => void;
  onViewResult: (result: SemesterResult) => void;
  onDeleteResult: (result: SemesterResult) => void;
}

export function ResultsTab({
  students,
  results,
  onUploadResult,
  onViewResult,
  onDeleteResult,
}: ResultsTabProps) {
  const [usn, setUsn] = useState('');
  const [semester, setSemester] = useState(SEMESTER_OPTIONS[0]);
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [marks, setMarks] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedUsn = usn.trim().toUpperCase();
    const numericMarks = Number(marks);

    if (!cleanedUsn) {
      setFormError('Enter a valid USN / Register Number.');
      return;
    }
    if (Number.isNaN(numericMarks) || numericMarks < 0 || numericMarks > 100) {
      setFormError('Total marks must be a number between 0 and 100.');
      return;
    }

    setFormError('');
    onUploadResult({
      usn: cleanedUsn,
      semester,
      subject,
      marks: Math.round(numericMarks),
    });
    setUsn('');
    setMarks('');
  };

  return (
    <div
      role="tabpanel"
      id="admin-panel-results"
      aria-labelledby="admin-tab-results"
      tabIndex={0}
      className="p-gutter-lg flex flex-col gap-gutter-lg focus:outline-none"
    >
      {/* Upload Result Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs">
          <h2 className="font-headline text-headline-sm text-light-on-surface">
            Upload Examination Results
          </h2>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Updates existing student records or creates a new semester scorecard.
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-light-on-surface">
              USN / Register Number
            </span>
            <input
              type="text"
              list="ems-student-usn-list"
              required
              value={usn}
              onChange={(e) => setUsn(e.target.value)}
              placeholder="e.g., 1MS23CS042"
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 font-mono text-mono-sm text-light-on-surface uppercase focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
            <datalist id="ems-student-usn-list">
              {students.map((s) => (
                <option key={s.usn} value={s.usn}>
                  {s.name}
                </option>
              ))}
            </datalist>
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-light-on-surface">
              Semester
            </span>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            >
              {SEMESTER_OPTIONS.map((sem) => (
                <option key={sem} value={sem}>
                  {sem}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-light-on-surface">
              Subject
            </span>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            >
              {SUBJECT_OPTIONS.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-light-on-surface">
              Total Marks (out of 100)
            </span>
            <input
              type="number"
              min={0}
              max={100}
              required
              value={marks}
              onChange={(e) => setMarks(e.target.value)}
              placeholder="e.g., 88"
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 font-mono text-mono-sm text-light-on-surface tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </label>
        </div>

        {formError && (
          <p className="font-body text-body-sm text-light-error" role="alert">
            {formError}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 whitespace-nowrap"
          >
            <FileUp className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            <span>Upload Examination Result</span>
          </button>
        </div>
      </form>

      {/* Published Semester Results Table */}
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs">
          <h3 className="font-headline text-title-md text-light-on-surface">
            Manage Semester Results
          </h3>
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            {results.length} published {results.length === 1 ? 'record' : 'records'}
          </span>
        </div>

        {results.length === 0 ? (
          <div className="border border-light-outline-variant rounded-lg p-gutter-xl bg-light-surface-container-low/50 flex flex-col items-center justify-center text-center gap-gutter-xs">
            <h4 className="font-headline text-title-md text-light-on-surface">
              No examination results published
            </h4>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Use the form above to upload subject marks and publish semester scorecards.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto border border-light-outline-variant rounded-lg">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <th className="py-3 px-gutter-md font-body text-label-md text-light-on-surface whitespace-nowrap">
                    USN
                  </th>
                  <th className="py-3 px-gutter-md font-body text-label-md text-light-on-surface whitespace-nowrap">
                    Student Name
                  </th>
                  <th className="py-3 px-gutter-md font-body text-label-md text-light-on-surface whitespace-nowrap">
                    Semester
                  </th>
                  <th className="py-3 px-gutter-md font-body text-label-md text-light-on-surface whitespace-nowrap">
                    Total Marks
                  </th>
                  <th className="py-3 px-gutter-md font-body text-label-md text-light-on-surface whitespace-nowrap">
                    Percentage
                  </th>
                  <th className="py-3 px-gutter-md font-body text-label-md text-light-on-surface whitespace-nowrap">
                    Result Status
                  </th>
                  <th className="py-3 px-gutter-md font-body text-label-md text-light-on-surface text-right whitespace-nowrap">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {results.map((result) => {
                  const summary = computeResultSummary(result);
                  return (
                    <tr
                      key={result.id}
                      className="hover:bg-light-surface-container-low/40 transition-colors duration-150"
                    >
                      <td className="py-3 px-gutter-md font-mono text-mono-sm text-light-on-surface whitespace-nowrap">
                        {result.usn}
                      </td>
                      <td className="py-3 px-gutter-md font-body text-body-md text-light-on-surface whitespace-nowrap">
                        {result.studentName}
                      </td>
                      <td className="py-3 px-gutter-md font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                        {result.semester}
                      </td>
                      <td className="py-3 px-gutter-md font-mono text-mono-sm text-light-on-surface tabular-nums whitespace-nowrap">
                        {summary.totalMarks} / {summary.maxMarks}
                      </td>
                      <td className="py-3 px-gutter-md font-mono text-mono-sm text-light-on-surface tabular-nums whitespace-nowrap">
                        {summary.percentage.toFixed(2)}%
                      </td>
                      <td className="py-3 px-gutter-md whitespace-nowrap">
                        <StatusBadge status={summary.passed ? 'Pass' : 'Fail'} />
                      </td>
                      <td className="py-3 px-gutter-md text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-gutter-xs">
                          <button
                            type="button"
                            onClick={() => onViewResult(result)}
                            aria-label={`View breakdown for ${result.studentName}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-light-primary hover:bg-light-surface-container font-body text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150"
                          >
                            <Eye className="w-4 h-4" aria-hidden="true" />
                            <span>View</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteResult(result)}
                            aria-label={`Delete result for ${result.studentName}`}
                            className="inline-flex items-center justify-center p-1.5 rounded-lg text-light-error hover:bg-light-error-container/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error transition-colors duration-150"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
