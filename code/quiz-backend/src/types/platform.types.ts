import type { UserRole, UserStatus } from "./auth.types.js";

export interface TeacherAssignedClass {
  classId: number;
  className: string;
  subjectId: number;
  subjectName: string;
}

export interface TeacherQuizSummary {
  id: number;
  title: string;
  description: string | null;
  durationMinutes: number;
  totalMarks: number;
  status: "draft" | "published" | "archived";
  chapterId: number;
  chapterName: string;
  subjectId: number;
  subjectName: string;
  classId: number;
  className: string;
  questionCount: number;
  totalAttempts: number;
  avgScorePercentage: number;
  createdAt: string;
}

export interface QuestionDetail {
  id?: number;
  quizId?: number;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: "A" | "B" | "C" | "D";
  questionOrder?: number;
  questionTextPa?: string | null;
  optionAPa?: string | null;
  optionBPa?: string | null;
  optionCPa?: string | null;
  optionDPa?: string | null;
  explanation?: string | null;
  explanationPa?: string | null;
}

export interface TeacherStudentResult {
  attemptId: number;
  studentId: number;
  studentName: string;
  studentEmail: string;
  rollNumber: string | null;
  section: string | null;
  classId: number;
  className: string;
  subjectId: number;
  subjectName: string;
  chapterId: number;
  chapterName: string;
  quizId: number;
  quizTitle: string;
  score: number;
  totalQuestions: number;
  totalMarks: number;
  percentage: number;
  attemptedAt: string;
}

export interface TeacherAssignedStudent {
  studentId: number;
  userId: number;
  name: string;
  email: string;
  classId: number;
  className: string;
  section: string | null;
  rollNumber: string | null;
  attemptCount: number;
  averagePercentage: number | null;
}

export interface ClassAverageItem {
  classId: number;
  className: string;
  subjectId: number;
  subjectName: string;
  studentCount: number;
  attemptCount: number;
  averagePercentage: number | null;
}

export interface WeakChapterItem {
  chapterId: number;
  chapterName: string;
  subjectName: string;
  className: string;
  attemptCount: number;
  averagePercentage: number;
}

export interface StudentQueryItem {
  id: number;
  studentId: number;
  studentName: string;
  classId: number;
  className: string;
  subjectId: number | null;
  subjectName: string | null;
  chapterId: number | null;
  chapterName: string | null;
  title: string;
  description: string;
  status: "open" | "answered" | "resolved";
  createdAt: string;
  updatedAt: string;
  responseCount: number;
  assignedTeacherName: string | null;
  responses?: QueryResponseItem[];
}

export interface QueryResponseItem {
  id: number;
  queryId: number;
  responderId: number;
  responderName: string;
  responderRole: UserRole;
  responseText: string;
  createdAt: string;
}

export interface AnnouncementItem {
  id: number;
  title: string;
  body: string;
  classId: number;
  className: string;
  subjectId: number | null;
  subjectName: string | null;
  teacherId: number;
  teacherName: string;
  createdAt: string;
}

export interface AdminTeacherItem {
  id: number;
  userId: number;
  name: string;
  email: string;
  isActive: boolean;
  status: UserStatus;
  employeeId: string | null;
  qualification: string | null;
  assignedClasses: {
    classId: number;
    className: string;
    subjectId: number;
    subjectName: string;
  }[];
  createdAt: string;
}

export interface AdminStudentItem {
  id: number;
  userId: number;
  name: string;
  email: string;
  isActive: boolean;
  status: UserStatus;
  classId: number;
  className: string;
  rollNumber: string | null;
  section: string | null;
  createdAt: string;
}

export interface PlatformStats {
  totalStudents: number;
  totalTeachers: number;
  totalQuizzes: number;
  totalAttempts: number;
  activeUsers: number;
}

export interface AuditLogItem {
  id: number;
  userId: number | null;
  userName?: string | null;
  userEmail?: string | null;
  userRole?: UserRole | null;
  action: string;
  resourceType: string;
  resourceId: string | null;
  details: Record<string, unknown> | null;
  ipAddress: string | null;
  createdAt: string;
}

export interface StudentRegistryItem {
  id: number;
  schoolId: number;
  schoolName: string;
  email: string;
  fullName: string;
  classId: number;
  className: string;
  rollNumber: string;
  section: string;
  isRegistered: boolean;
}

export interface SchoolItem {
  id: number;
  name: string;
  code: string;
  district: string;
}
