export type UserRole = "admin" | "teacher" | "student";
export type UserStatus = "invited" | "pending_verification" | "active" | "deactivated";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  status?: UserStatus;
  studentId?: number;
  classId?: number;
  className?: string;
  teacherId?: number;
  employeeId?: string;
  qualification?: string;
}

export interface AuthTokenPayload {
  /** Issued-at, seconds since epoch. Set by jsonwebtoken on sign. */
  iat?: number;
  /** Expiry, seconds since epoch. Set by jsonwebtoken on sign. */
  exp?: number;
  /** Millisecond-precision issue time, used to revoke sessions on password change. */
  iatMs?: number;
  userId: number;
  email: string;
  role: UserRole;
  name: string;
  studentId?: number;
  classId?: number;
  teacherId?: number;
}

export interface LoginResult {
  token: string;
  user: AuthUser;
}
