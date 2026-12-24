import { Search, UserPlus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AccountStatus, StudentRecord } from '../types';
import { StatusBadge } from './StatusBadge';

interface ManageStudentsTabProps {
  students: StudentRecord[];
  onEditStudent: (student: StudentRecord) => void;
  onDeleteStudent: (student: StudentRecord) => void;
  onAddStudent: () => void;
}

type StatusFilter = 'All' | AccountStatus;

export function ManageStudentsTab({
  students,
  onEditStudent,
  onDeleteStudent,
  onAddStudent,
}: ManageStudentsTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return students.filter((s) => {
      const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.usn.toLowerCase().includes(q) ||
        s.course.toLowerCase().includes(q)
      );
    });
  }, [students, searchQuery, statusFilter]);

  const filterOptions: StatusFilter[] = ['All', 'Approved', 'Rejected', 'Pending'];

  return (
    <div
      role="tabpanel"
      id="admin-panel-students"
      aria-labelledby="admin-tab-students"
      tabIndex={0}
      className="p-gutter-lg flex flex-col gap-gutter-md focus:outline-none"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
        <h2 className="font-headline text-headline-sm text-light-on-surface">
          Registered Student Directory
        </h2>

        <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-sm">
          <div
            role="group"
            aria-label="Filter students by account status"
            className="inline-flex items-center gap-1 p-1 bg-light-surface-container-low border border-light-outline-variant rounded-lg"
          >
            {filterOptions.map((option) => {
              const active = statusFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setStatusFilter(option)}
                  className={`px-3 py-1 rounded-md font-body text-label-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              aria-hidden="true"
              className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Name or USN..."
              aria-label="Search students by Name or USN"
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest pl-9 pr-gutter-md py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {filteredStudents.length === 0 ? (
        <div className="border border-light-outline-variant rounded-lg p-gutter-xl bg-light-surface-container-low/50 flex flex-col items-center justify-center text-center gap-gutter-sm">
          <h3 className="font-headline text-title-md text-light-on-surface">
            {students.length === 0 ? 'No students registered yet' : 'No matching students found'}
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            {students.length === 0
              ? 'Add a student record or approve pending login requests to populate the directory.'
              : 'Try clearing your search term or switching the status filter.'}
          </p>
          {students.length === 0 ? (
            <button
              type="button"
              onClick={onAddStudent}
              className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-md hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150"
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              <span>Add First Student</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('All');
              }}
              className="mt-gutter-xs inline-flex items-center justify-center px-gutter-md py-2 rounded-lg bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-body text-label-md hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150"
            >
              Clear Filters
            </button>
          )}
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
                  Course &amp; Semester
                </th>
                <th className="py-3 px-gutter-md font-body text-label-md text-light-on-surface whitespace-nowrap">
                  Account Status
                </th>
                <th className="py-3 px-gutter-md font-body text-label-md text-light-on-surface text-right whitespace-nowrap">
                  Manage
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {filteredStudents.map((student) => (
                <tr
                  key={student.usn}
                  className="hover:bg-light-surface-container-low/40 transition-colors duration-150"
                >
                  <td className="py-3 px-gutter-md font-body text-body-md text-light-on-surface whitespace-nowrap">
                    {student.name}
                  </td>
                  <td className="py-3 px-gutter-md font-mono text-mono-sm text-light-on-surface whitespace-nowrap">
                    {student.usn}
                  </td>
                  <td className="py-3 px-gutter-md font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                    {student.course}
                  </td>
                  <td className="py-3 px-gutter-md whitespace-nowrap">
                    <StatusBadge status={student.status} />
                  </td>
                  <td className="py-3 px-gutter-md text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-gutter-xs">
                      <button
                        type="button"
                        onClick={() => onEditStudent(student)}
                        className="px-2.5 py-1 rounded-lg text-light-primary hover:bg-light-surface-container font-body text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteStudent(student)}
                        className="px-2.5 py-1 rounded-lg text-light-error hover:bg-light-error-container/50 font-body text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error transition-colors duration-150"
                      >
                        Delete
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
