/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserPlus } from 'lucide-react';
import { KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react';
import { AlertBanner } from './components/AlertBanner';
import { ConfirmDeleteModal } from './components/ConfirmDeleteModal';
import { Header } from './components/Header';
import { KpiCards } from './components/KpiCards';
import { LoginScreen } from './components/LoginScreen';
import { ManageStudentsTab } from './components/ManageStudentsTab';
import { PendingRequestsTab } from './components/PendingRequestsTab';
import { ResultBreakdownModal } from './components/ResultBreakdownModal';
import { ResultsTab } from './components/ResultsTab';
import { StudentModal } from './components/StudentModal';
import {
  BASE_INSTITUTIONAL_APPROVED_OFFSET,
  BASE_INSTITUTIONAL_REJECTED_OFFSET,
  BASE_INSTITUTIONAL_TOTAL_OFFSET,
  INITIAL_PENDING_REQUESTS,
  INITIAL_RESULTS,
  INITIAL_STUDENTS,
  STORAGE_KEY,
} from './data/seed';
import {
  AlertMessage,
  AlertVariant,
  PersistedEmsState,
  SemesterResult,
  StudentRecord,
  WorkspaceTab,
} from './types';

function loadInitialState(): PersistedEmsState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        pendingRequests: INITIAL_PENDING_REQUESTS,
        students: INITIAL_STUDENTS,
        results: INITIAL_RESULTS,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedEmsState>;
    if (
      Array.isArray(parsed.pendingRequests) &&
      Array.isArray(parsed.students) &&
      Array.isArray(parsed.results)
    ) {
      return {
        pendingRequests: parsed.pendingRequests,
        students: parsed.students,
        results: parsed.results,
      };
    }
  } catch {
    // Fall back to seed data if storage is unavailable or corrupted
  }
  return {
    pendingRequests: INITIAL_PENDING_REQUESTS,
    students: INITIAL_STUDENTS,
    results: INITIAL_RESULTS,
  };
}

const TAB_ORDER: WorkspaceTab[] = ['requests', 'students', 'results'];

export default function App() {
  const [state, setState] = useState<PersistedEmsState>(loadInitialState);
  const [isSignedIn, setIsSignedIn] = useState(true);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('requests');
  const [alert, setAlert] = useState<AlertMessage | null>(null);
  const [studentModalOpen, setStudentModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<StudentRecord | null>(null);
  const [pendingDeleteStudent, setPendingDeleteStudent] = useState<StudentRecord | null>(null);
  const [pendingDeleteResult, setPendingDeleteResult] = useState<SemesterResult | null>(null);
  const [selectedResult, setSelectedResult] = useState<SemesterResult | null>(null);
  const alertSeqRef = useRef(0);
  const tabRefs = useRef<Record<WorkspaceTab, HTMLButtonElement | null>>({
    requests: null,
    students: null,
    results: null,
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showAlert = (message: string, variant: AlertVariant = 'success') => {
    alertSeqRef.current += 1;
    setAlert({ id: alertSeqRef.current, message, variant });
  };

  const kpi = useMemo(() => {
    const pending = state.pendingRequests.length;
    const directoryApproved = state.students.filter((s) => s.status === 'Approved').length;
    const directoryRejected = state.students.filter((s) => s.status === 'Rejected').length;
    return {
      total: BASE_INSTITUTIONAL_TOTAL_OFFSET + state.students.length + pending,
      approved: BASE_INSTITUTIONAL_APPROVED_OFFSET + directoryApproved,
      pending,
      rejected: BASE_INSTITUTIONAL_REJECTED_OFFSET + directoryRejected,
    };
  }, [state.pendingRequests, state.students]);

  const existingUsns = useMemo(() => {
    const set = new Set<string>();
    state.students.forEach((s) => set.add(s.usn));
    state.pendingRequests.forEach((r) => set.add(r.usn));
    return set;
  }, [state.students, state.pendingRequests]);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, current: WorkspaceTab) => {
    const idx = TAB_ORDER.indexOf(current);
    let nextTab: WorkspaceTab | null = null;
    if (e.key === 'ArrowRight') nextTab = TAB_ORDER[(idx + 1) % TAB_ORDER.length];
    if (e.key === 'ArrowLeft')
      nextTab = TAB_ORDER[(idx - 1 + TAB_ORDER.length) % TAB_ORDER.length];
    if (e.key === 'Home') nextTab = TAB_ORDER[0];
    if (e.key === 'End') nextTab = TAB_ORDER[TAB_ORDER.length - 1];

    if (nextTab) {
      e.preventDefault();
      setActiveTab(nextTab);
      tabRefs.current[nextTab]?.focus();
    }
  };

  const handleApproveRequest = (usn: string) => {
    const target = state.pendingRequests.find((r) => r.usn === usn);
    if (!target) return;

    setState((prev) => {
      const remaining = prev.pendingRequests.filter((r) => r.usn !== usn);
      const alreadyExists = prev.students.some((s) => s.usn === usn);
      const updatedStudents = alreadyExists
        ? prev.students.map((s) => (s.usn === usn ? { ...s, status: 'Approved' as const } : s))
        : [
            {
              usn: target.usn,
              name: target.name,
              email: target.email,
              course: target.course,
              status: 'Approved' as const,
            },
            ...prev.students,
          ];
      return {
        ...prev,
        pendingRequests: remaining,
        students: updatedStudents,
      };
    });

    showAlert(`Student ${target.name} (${usn}) has been approved and can now sign in.`, 'success');
  };

  const handleRejectRequest = (usn: string) => {
    const target = state.pendingRequests.find((r) => r.usn === usn);
    if (!target) return;

    setState((prev) => {
      const remaining = prev.pendingRequests.filter((r) => r.usn !== usn);
      const alreadyExists = prev.students.some((s) => s.usn === usn);
      const updatedStudents = alreadyExists
        ? prev.students.map((s) => (s.usn === usn ? { ...s, status: 'Rejected' as const } : s))
        : [
            {
              usn: target.usn,
              name: target.name,
              email: target.email,
              course: target.course,
              status: 'Rejected' as const,
            },
            ...prev.students,
          ];
      return {
        ...prev,
        pendingRequests: remaining,
        students: updatedStudents,
      };
    });

    showAlert(`Student registration ${target.name} (${usn}) has been rejected.`, 'warning');
  };

  const handleSaveStudent = (student: StudentRecord, previousUsn: string | null) => {
    setState((prev) => {
      if (previousUsn) {
        return {
          ...prev,
          students: prev.students.map((s) => (s.usn === previousUsn ? student : s)),
          results: prev.results.map((r) =>
            r.usn === previousUsn
              ? {
                  ...r,
                  id: `${student.usn}__${r.semester}`,
                  usn: student.usn,
                  studentName: student.name,
                }
              : r,
          ),
        };
      }
      return {
        ...prev,
        students: [student, ...prev.students],
      };
    });

    setStudentModalOpen(false);
    setEditingStudent(null);
    showAlert(
      previousUsn
        ? `Updated record for ${student.name} (${student.usn}).`
        : `Student ${student.name} (${student.usn}) saved to the directory.`,
      'success',
    );
  };

  const handleConfirmDeleteStudent = () => {
    if (!pendingDeleteStudent) return;
    const { usn, name } = pendingDeleteStudent;
    setState((prev) => ({
      ...prev,
      students: prev.students.filter((s) => s.usn !== usn),
    }));
    setPendingDeleteStudent(null);
    showAlert(`Removed ${name} (${usn}) from the student directory.`, 'info');
  };

  const handleUploadResult = (payload: {
    usn: string;
    semester: string;
    subject: string;
    marks: number;
  }) => {
    const id = `${payload.usn}__${payload.semester}`;
    const matchedStudent =
      state.students.find((s) => s.usn === payload.usn) ||
      state.pendingRequests.find((r) => r.usn === payload.usn);
    const studentName = matchedStudent ? matchedStudent.name : payload.usn;

    setState((prev) => {
      const existing = prev.results.find((r) => r.id === id);
      if (existing) {
        const hasSubject = existing.subjects.some((sub) => sub.subject === payload.subject);
        const updatedSubjects = hasSubject
          ? existing.subjects.map((sub) =>
              sub.subject === payload.subject ? { ...sub, marks: payload.marks } : sub,
            )
          : [...existing.subjects, { subject: payload.subject, marks: payload.marks, maxMarks: 100 }];
        return {
          ...prev,
          results: prev.results.map((r) =>
            r.id === id ? { ...r, subjects: updatedSubjects, studentName } : r,
          ),
        };
      }

      const newResult: SemesterResult = {
        id,
        usn: payload.usn,
        studentName,
        semester: payload.semester,
        subjects: [{ subject: payload.subject, marks: payload.marks, maxMarks: 100 }],
      };
      return {
        ...prev,
        results: [newResult, ...prev.results],
      };
    });

    showAlert(
      `Examination marks uploaded for ${studentName} (${payload.usn} · ${payload.semester}).`,
      'success',
    );
  };

  const handleConfirmDeleteResult = () => {
    if (!pendingDeleteResult) return;
    const { id, studentName, semester } = pendingDeleteResult;
    setState((prev) => ({
      ...prev,
      results: prev.results.filter((r) => r.id !== id),
    }));
    setPendingDeleteResult(null);
    showAlert(`Deleted ${semester} result record for ${studentName}.`, 'info');
  };

  if (!isSignedIn) {
    return (
      <LoginScreen
        onSignIn={() => {
          setIsSignedIn(true);
          showAlert('Signed in as Controller of Examinations.', 'success');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        onLogout={() => {
          setIsSignedIn(false);
        }}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md sm:px-page-margin py-gutter-lg sm:py-gutter-xl flex flex-col gap-gutter-lg">
        {/* Page Header & Quick Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Admin Dashboard
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Manage student registrations, approve login requests, and publish semester examination results.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => {
                setEditingStudent(null);
                setStudentModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 whitespace-nowrap"
            >
              <UserPlus className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span>Add Student</span>
            </button>
          </div>
        </div>

        {/* Feedback Alert */}
        <AlertBanner alert={alert} onDismiss={() => setAlert(null)} />

        {/* KPI Metric Cards */}
        <KpiCards
          total={kpi.total}
          approved={kpi.approved}
          pending={kpi.pending}
          rejected={kpi.rejected}
        />

        {/* Main Operational Workspace Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm flex flex-col">
          {/* Workspace Tabs */}
          <div className="px-gutter-lg pt-gutter-md border-b border-light-outline-variant overflow-x-auto">
            <div
              role="tablist"
              aria-label="Admin management sections"
              className="flex gap-gutter-lg min-w-max"
            >
              <button
                ref={(el) => {
                  tabRefs.current.requests = el;
                }}
                role="tab"
                type="button"
                id="admin-tab-requests"
                aria-selected={activeTab === 'requests'}
                aria-controls="admin-panel-requests"
                tabIndex={activeTab === 'requests' ? 0 : -1}
                onClick={() => setActiveTab('requests')}
                onKeyDown={(e) => handleTabKeyDown(e, 'requests')}
                className={`pb-3 border-b-2 font-body text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary inline-flex items-center gap-gutter-xs whitespace-nowrap shrink-0 ${
                  activeTab === 'requests'
                    ? 'border-light-primary text-light-primary'
                    : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <span>Pending Login Requests</span>
                <span className="px-2 py-0.5 rounded-full bg-light-warning-container text-light-on-warning-container font-body text-label-sm tabular-nums">
                  {state.pendingRequests.length}
                </span>
              </button>

              <button
                ref={(el) => {
                  tabRefs.current.students = el;
                }}
                role="tab"
                type="button"
                id="admin-tab-students"
                aria-selected={activeTab === 'students'}
                aria-controls="admin-panel-students"
                tabIndex={activeTab === 'students' ? 0 : -1}
                onClick={() => setActiveTab('students')}
                onKeyDown={(e) => handleTabKeyDown(e, 'students')}
                className={`pb-3 border-b-2 font-body text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary inline-flex items-center gap-gutter-xs whitespace-nowrap shrink-0 ${
                  activeTab === 'students'
                    ? 'border-light-primary text-light-primary'
                    : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <span>Manage Students</span>
              </button>

              <button
                ref={(el) => {
                  tabRefs.current.results = el;
                }}
                role="tab"
                type="button"
                id="admin-tab-results"
                aria-selected={activeTab === 'results'}
                aria-controls="admin-panel-results"
                tabIndex={activeTab === 'results' ? 0 : -1}
                onClick={() => setActiveTab('results')}
                onKeyDown={(e) => handleTabKeyDown(e, 'results')}
                className={`pb-3 border-b-2 font-body text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary inline-flex items-center gap-gutter-xs whitespace-nowrap shrink-0 ${
                  activeTab === 'results'
                    ? 'border-light-primary text-light-primary'
                    : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <span>Upload &amp; Manage Results</span>
              </button>
            </div>
          </div>

          {/* Active Panel */}
          {activeTab === 'requests' && (
            <PendingRequestsTab
              requests={state.pendingRequests}
              onApprove={handleApproveRequest}
              onReject={handleRejectRequest}
              onGoToStudents={() => setActiveTab('students')}
            />
          )}

          {activeTab === 'students' && (
            <ManageStudentsTab
              students={state.students}
              onEditStudent={(student) => {
                setEditingStudent(student);
                setStudentModalOpen(true);
              }}
              onDeleteStudent={(student) => setPendingDeleteStudent(student)}
              onAddStudent={() => {
                setEditingStudent(null);
                setStudentModalOpen(true);
              }}
            />
          )}

          {activeTab === 'results' && (
            <ResultsTab
              students={state.students}
              results={state.results}
              onUploadResult={handleUploadResult}
              onViewResult={(result) => setSelectedResult(result)}
              onDeleteResult={(result) => setPendingDeleteResult(result)}
            />
          )}
        </section>
      </main>

      {/* Modals */}
      <StudentModal
        open={studentModalOpen}
        editingStudent={editingStudent}
        existingUsns={existingUsns}
        onClose={() => {
          setStudentModalOpen(false);
          setEditingStudent(null);
        }}
        onSave={handleSaveStudent}
      />

      <ConfirmDeleteModal
        open={pendingDeleteStudent !== null}
        title="Delete Student Record"
        description={
          pendingDeleteStudent
            ? `Are you sure you want to remove ${pendingDeleteStudent.name} (${pendingDeleteStudent.usn}) from the registered student directory?`
            : ''
        }
        confirmLabel="Delete Student"
        onCancel={() => setPendingDeleteStudent(null)}
        onConfirm={handleConfirmDeleteStudent}
      />

      <ConfirmDeleteModal
        open={pendingDeleteResult !== null}
        title="Delete Semester Result"
        description={
          pendingDeleteResult
            ? `Are you sure you want to delete the published ${pendingDeleteResult.semester} marks for ${pendingDeleteResult.studentName} (${pendingDeleteResult.usn})?`
            : ''
        }
        confirmLabel="Delete Result"
        onCancel={() => setPendingDeleteResult(null)}
        onConfirm={handleConfirmDeleteResult}
      />

      <ResultBreakdownModal
        result={selectedResult}
        onClose={() => setSelectedResult(null)}
      />
    </div>
  );
}
