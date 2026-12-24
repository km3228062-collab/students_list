import { X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { AccountStatus, StudentRecord } from '../types';

interface StudentModalProps {
  open: boolean;
  editingStudent: StudentRecord | null;
  existingUsns: Set<string>;
  onClose: () => void;
  onSave: (student: StudentRecord, previousUsn: string | null) => void;
}

export function StudentModal({
  open,
  editingStudent,
  existingUsns,
  onClose,
  onSave,
}: StudentModalProps) {
  const [name, setName] = useState('');
  const [usn, setUsn] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('B.E. Computer Science · Sem 5');
  const [status, setStatus] = useState<AccountStatus>('Approved');
  const [error, setError] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    if (editingStudent) {
      setName(editingStudent.name);
      setUsn(editingStudent.usn);
      setEmail(editingStudent.email);
      setCourse(editingStudent.course);
      setStatus(editingStudent.status);
    } else {
      setName('');
      setUsn('');
      setEmail('');
      setCourse('B.E. Computer Science · Sem 5');
      setStatus('Approved');
    }
    setError('');
    setTimeout(() => nameInputRef.current?.focus(), 0);
  }, [open, editingStudent]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = name.trim();
    const cleanedUsn = usn.trim().toUpperCase();
    const cleanedEmail = email.trim() || `${cleanedName.toLowerCase().replace(/\s+/g, '.')}@college.edu`;
    const cleanedCourse = course.trim();

    if (!cleanedName || !cleanedUsn || !cleanedCourse) {
      setError('Please complete all required fields.');
      return;
    }

    const isChangingUsn = !editingStudent || editingStudent.usn !== cleanedUsn;
    if (isChangingUsn && existingUsns.has(cleanedUsn)) {
      setError(`A student with USN ${cleanedUsn} already exists.`);
      return;
    }

    onSave(
      {
        name: cleanedName,
        usn: cleanedUsn,
        email: cleanedEmail,
        course: cleanedCourse,
        status,
      },
      editingStudent ? editingStudent.usn : null,
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-on-surface/50"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-lg flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between gap-gutter-sm">
          <h3
            id="student-modal-title"
            className="font-headline text-headline-sm text-light-on-surface"
          >
            {editingStudent ? 'Edit Student Record' : 'Add New Student'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-light-on-surface-variant hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-light-on-surface">
              Student Name
            </span>
            <input
              ref={nameInputRef}
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-light-on-surface">
              USN / Register Number
            </span>
            <input
              type="text"
              required
              value={usn}
              onChange={(e) => setUsn(e.target.value)}
              placeholder="e.g., 1MS23CS095"
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 font-mono text-mono-sm text-light-on-surface uppercase focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-light-on-surface">
              Email ID
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@college.edu"
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-light-on-surface">
              Course &amp; Semester
            </span>
            <input
              type="text"
              required
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-light-on-surface">
              Account Status
            </span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as AccountStatus)}
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            >
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>
          </label>

          {error && (
            <p className="font-body text-body-sm text-light-error" role="alert">
              {error}
            </p>
          )}

          <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-md py-2 rounded-lg bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-body text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-gutter-lg py-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150"
            >
              {editingStudent ? 'Save Changes' : 'Save Student'}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
