import { PendingRequest, SemesterResult, StudentRecord } from '../types';

export const SUBJECT_OPTIONS = [
  '21CS51 — Database Management Systems',
  '21CS52 — Computer Networks',
  '21CS53 — Operating Systems',
  '21CS54 — Automata Theory & Computability',
  '21CS55 — Software Engineering & Project Management',
  '21CS56 — Web Technologies & Applications',
];

export const SEMESTER_OPTIONS = [
  'Semester 5',
  'Semester 4',
  'Semester 3',
  'Semester 2',
  'Semester 1',
];

export const INITIAL_PENDING_REQUESTS: PendingRequest[] = [
  {
    usn: '1MS23CS089',
    name: 'Rohan Kulkarni',
    email: 'rohan.kulkarni@college.edu',
    submitted: '17 Dec 2026',
    course: 'B.E. Computer Science · Sem 5',
  },
  {
    usn: '1MS23EC014',
    name: 'Meera Nair',
    email: 'meera.nair@college.edu',
    submitted: '17 Dec 2026',
    course: 'B.E. Electronics & Comm. · Sem 5',
  },
  {
    usn: '1MS23ME051',
    name: 'Kabir Deshmukh',
    email: 'kabir.deshmukh@college.edu',
    submitted: '16 Dec 2026',
    course: 'B.E. Mechanical Engg. · Sem 5',
  },
];

export const INITIAL_STUDENTS: StudentRecord[] = [
  {
    usn: '1MS23CS042',
    name: 'Ananya Sharma',
    email: 'ananya.sharma@college.edu',
    course: 'B.E. Computer Science · Sem 5',
    status: 'Approved',
  },
  {
    usn: '1MS23CS078',
    name: 'Vikram Rao',
    email: 'vikram.rao@college.edu',
    course: 'B.E. Computer Science · Sem 5',
    status: 'Approved',
  },
  {
    usn: '1MS23IS019',
    name: 'Priya Menon',
    email: 'priya.menon@college.edu',
    course: 'B.E. Information Science · Sem 3',
    status: 'Rejected',
  },
];

export const INITIAL_RESULTS: SemesterResult[] = [
  {
    id: '1MS23CS042__Semester 5',
    usn: '1MS23CS042',
    studentName: 'Ananya Sharma',
    semester: 'Semester 5',
    subjects: [
      { subject: '21CS51 — Database Management Systems', marks: 94, maxMarks: 100 },
      { subject: '21CS52 — Computer Networks', marks: 88, maxMarks: 100 },
      { subject: '21CS53 — Operating Systems', marks: 91, maxMarks: 100 },
      { subject: '21CS54 — Automata Theory & Computability', marks: 86, maxMarks: 100 },
      { subject: '21CS55 — Software Engineering & Project Management', marks: 90, maxMarks: 100 },
      { subject: '21CS56 — Web Technologies & Applications', marks: 93, maxMarks: 100 },
    ],
  },
  {
    id: '1MS23CS078__Semester 5',
    usn: '1MS23CS078',
    studentName: 'Vikram Rao',
    semester: 'Semester 5',
    subjects: [
      { subject: '21CS51 — Database Management Systems', marks: 82, maxMarks: 100 },
      { subject: '21CS52 — Computer Networks', marks: 76, maxMarks: 100 },
      { subject: '21CS53 — Operating Systems', marks: 80, maxMarks: 100 },
      { subject: '21CS54 — Automata Theory & Computability', marks: 74, maxMarks: 100 },
      { subject: '21CS55 — Software Engineering & Project Management', marks: 79, maxMarks: 100 },
      { subject: '21CS56 — Web Technologies & Applications', marks: 85, maxMarks: 100 },
    ],
  },
];

// Institutional baseline offsets so initial KPI figures match the Stitch design exactly
// (1,248 Total, 1,182 Approved, 3 Pending, 18 Rejected) and stay consistent on mutations.
export const BASE_INSTITUTIONAL_TOTAL_OFFSET = 1242;
export const BASE_INSTITUTIONAL_APPROVED_OFFSET = 1180;
export const BASE_INSTITUTIONAL_REJECTED_OFFSET = 17;

export const STORAGE_KEY = 'ems_admin_dashboard_state_v1';

export function computeResultSummary(result: SemesterResult) {
  const totalMarks = result.subjects.reduce((acc, s) => acc + s.marks, 0);
  const maxMarks = result.subjects.reduce((acc, s) => acc + s.maxMarks, 0);
  const percentage = maxMarks > 0 ? (totalMarks / maxMarks) * 100 : 0;
  const hasFailedSubject = result.subjects.some((s) => s.marks < 40);
  const passed = !hasFailedSubject && percentage >= 40;
  return {
    totalMarks,
    maxMarks,
    percentage,
    passed,
  };
}
