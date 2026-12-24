export type AccountStatus = 'Approved' | 'Rejected' | 'Pending';

export type WorkspaceTab = 'requests' | 'students' | 'results';

export type AlertVariant = 'success' | 'warning' | 'error' | 'info';

export interface AlertMessage {
  id: number;
  variant: AlertVariant;
  message: string;
}

export interface PendingRequest {
  usn: string;
  name: string;
  email: string;
  submitted: string;
  course: string;
}

export interface StudentRecord {
  usn: string;
  name: string;
  email: string;
  course: string;
  status: AccountStatus;
}

export interface SubjectMark {
  subject: string;
  marks: number;
  maxMarks: number;
}

export interface SemesterResult {
  id: string;
  usn: string;
  studentName: string;
  semester: string;
  subjects: SubjectMark[];
}

export interface PersistedEmsState {
  pendingRequests: PendingRequest[];
  students: StudentRecord[];
  results: SemesterResult[];
}
