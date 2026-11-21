import {
  findAllTeachers,
  createUser,
  createTeacherProfile,
  updateUserStatus,
  findAllStudents,
  createStudentProfile,
  assignTeacherClass,
  removeTeacherClass,
  findPlatformStats,
  findUserByEmail,
  updateTeacherDetails,
  createVerificationToken,
  findAuditLogs,
  findTeacherById,
  deleteUserById,
  invalidateUserVerificationTokens,
  insertClass,
  updateClassName,
  insertSubject,
  updateSubjectName,
  insertChapter,
  updateChapterName,
  updateStudentProfile,
  updateUserName,
  findStudentById,
  findClassById,
  findSubjectById,
  findChapterById
} from "../db/queries.js";
import { getClient } from "../db/index.js";
import { hashPassword } from "../utils/password.js";
import { generateSecureToken, hashToken } from "../utils/token.js";
import { logAuditAction } from "./audit.service.js";
import { sendEmail, renderInviteEmail } from "./email.service.js";
import { AppError } from "../middleware/errorHandler.js";
import type {
  CreateTeacherAccountInput,
  CreateStudentAccountInput,
  AssignTeacherClassInput,
  CreateClassInput,
  CreateSubjectInput,
  CreateChapterInput,
  UpdateStudentAccountInput
} from "../schemas/admin.schema.js";
import type { AdminTeacherItem, AdminStudentItem, PlatformStats, AuditLogItem } from "../types/platform.types.js";

/**
 * List all teacher accounts with assignments.
 */
export async function getAllTeachers(): Promise<AdminTeacherItem[]> {
  return await findAllTeachers();
}

export interface CreateTeacherResult {
  userId: number;
  teacherId: number;
  status: "invited" | "active";
  inviteToken?: string;
  inviteUrl?: string;
  inviteEmailSent?: boolean;
}

/**
 * Admin provisions a teacher account into INVITED status with single-use invitation token.
 */
export async function createTeacherAccount(
  input: CreateTeacherAccountInput,
  adminUserId?: number,
  ipAddress?: string
): Promise<CreateTeacherResult> {
  const existing = await findUserByEmail(input.email);
  if (existing) {
    throw new AppError(`A user with email '${input.email}' already exists.`, 400);
  }

  // Generate temporary random hash if no password was supplied
  const rawInitialPassword = input.password || generateSecureToken();
  const passwordHash = await hashPassword(rawInitialPassword);
  const client = await getClient();

  try {
    await client.query("BEGIN;");

    // Teacher begins in 'invited' lifecycle status with isActive = false
    const userId = await createUser(client, {
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      passwordHash,
      role: "teacher",
      isActive: false,
      status: "invited"
    });

    // Employee ID is optional — auto-generate one when the admin leaves it blank
    const employeeId = input.employeeId?.trim() || `EMP-${generateSecureToken().slice(0, 8).toUpperCase()}`;
    const teacherId = await createTeacherProfile(client, {
      userId,
      employeeId,
      qualification: input.qualification?.trim() ?? null
    });

    if (input.assignments && input.assignments.length > 0) {
      for (const a of input.assignments) {
        await client.query(
          `INSERT INTO teacher_class_assignments (teacher_id, class_id, subject_id)
           VALUES ($1, $2, $3)
           ON CONFLICT (teacher_id, class_id, subject_id) DO NOTHING;`,
          [teacherId, a.classId, a.subjectId]
        );
      }
    }

    // Generate secure single-use invitation token
    const rawInviteToken = generateSecureToken();
    const tokenHash = hashToken(rawInviteToken);
    const expiresAt = new Date(Date.now() + 48 * 60 * 60 * 1000); // 48 hours

    await createVerificationToken(client, {
      userId,
      tokenHash,
      tokenType: "teacher_invite",
      expiresAt
    });

    await client.query("COMMIT;");

    await logAuditAction({
      userId: adminUserId ?? null,
      action: "ADMIN_PROVISION_TEACHER_INVITED",
      resourceType: "teacher",
      resourceId: teacherId,
      details: { email: input.email, employeeId: input.employeeId },
      ipAddress
    });

    // Email the activation link straight to the teacher (console fallback
    // in dev when SMTP is not configured)
    const frontendUrl = (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/+$/, "");
    const { delivered } = await sendEmail({
      to: input.email.trim().toLowerCase(),
      ...renderInviteEmail(
        input.name.trim(),
        `${frontendUrl}/accept-invite?token=${rawInviteToken}`,
        "Teacher"
      )
    });

    return {
      userId,
      teacherId,
      status: "invited",
      inviteToken: rawInviteToken,
      inviteUrl: `/accept-invite?token=${rawInviteToken}`,
      inviteEmailSent: delivered
    };
  } catch (err) {
    await client.query("ROLLBACK;");
    throw err;
  } finally {
    client.release();
  }
}

/**
 * Edit teacher profile information.
 */
export async function editTeacher(
  teacherId: number,
  data: {
    name?: string;
    employeeId?: string | null;
    qualification?: string | null;
  },
  adminUserId?: number,
  ipAddress?: string
): Promise<void> {
  await updateTeacherDetails(teacherId, data);
  await logAuditAction({
    userId: adminUserId ?? null,
    action: "ADMIN_UPDATE_TEACHER",
    resourceType: "teacher",
    resourceId: teacherId,
    details: data as Record<string, unknown>,
    ipAddress
  });
}

/**
 * Delete a teacher account and cascade all associated assignments and tokens.
 */
export async function deleteTeacher(
  teacherId: number,
  adminUserId?: number,
  ipAddress?: string
): Promise<void> {
  const teacher = await findTeacherById(teacherId);
  if (!teacher) {
    throw new AppError("Teacher not found.", 404);
  }

  // Delete user by ID, which will cascade to teachers, assignments, tokens, etc.
  await deleteUserById(teacher.userId);

  await logAuditAction({
    userId: adminUserId ?? null,
    action: "ADMIN_DELETE_TEACHER",
    resourceType: "teacher",
    resourceId: teacherId,
    details: {
      teacherId,
      userId: teacher.userId,
      email: teacher.email,
      name: teacher.name,
      employeeId: teacher.employeeId
    },
    ipAddress
  });
}

/**
 * Resend invitation to a teacher, generating a fresh single-use token and invalidating previous ones.
 */
export async function resendTeacherInvite(
  teacherId: number,
  adminUserId?: number,
  ipAddress?: string
): Promise<{
  teacherId: number;
  userId: number;
  email: string;
  name: string;
  inviteToken: string;
  inviteUrl: string;
  expiresAt: Date;
  inviteEmailSent?: boolean;
}> {
  const teacher = await findTeacherById(teacherId);
  if (!teacher) {
    throw new AppError("Teacher not found.", 404);
  }

  // Reset user status to 'invited' and isActive = false
  await updateUserStatus(teacher.userId, false, "invited");

  // Invalidate any previous unused invite tokens
  await invalidateUserVerificationTokens(teacher.userId, "teacher_invite");

  // Generate fresh secure token
  const rawInviteToken = generateSecureToken();
  const tokenHash = hashToken(rawInviteToken);
  const expiresAt = new Date(Date.now() + 48 * 60 * 60 * 1000); // 48 hours

  await createVerificationToken(null, {
    userId: teacher.userId,
    tokenHash,
    tokenType: "teacher_invite",
    expiresAt
  });

  await logAuditAction({
    userId: adminUserId ?? null,
    action: "ADMIN_RESEND_TEACHER_INVITE",
    resourceType: "teacher",
    resourceId: teacherId,
    details: { email: teacher.email, employeeId: teacher.employeeId },
    ipAddress
  });

  const frontendUrl = (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/+$/, "");
  const { delivered } = await sendEmail({
    to: teacher.email,
    ...renderInviteEmail(
      teacher.name,
      `${frontendUrl}/accept-invite?token=${rawInviteToken}`,
      "Teacher"
    )
  });

  return {
    teacherId: teacher.id,
    userId: teacher.userId,
    email: teacher.email,
    name: teacher.name,
    inviteToken: rawInviteToken,
    inviteUrl: `/accept-invite?token=${rawInviteToken}`,
    expiresAt,
    inviteEmailSent: delivered
  };
}

/**
 * Activate or deactivate an account (immediately blocks login when false).
 */
export async function setUserStatus(
  userId: number,
  isActive: boolean,
  adminUserId?: number,
  ipAddress?: string
): Promise<void> {
  const targetStatus = isActive ? "active" : "deactivated";
  await updateUserStatus(userId, isActive, targetStatus);

  await logAuditAction({
    userId: adminUserId ?? null,
    action: isActive ? "ADMIN_ACTIVATE_USER" : "ADMIN_DEACTIVATE_USER",
    resourceType: "user",
    resourceId: userId,
    details: { isActive, status: targetStatus },
    ipAddress
  });
}

/**
 * List all student accounts with classes.
 */
export async function getAllStudents(): Promise<AdminStudentItem[]> {
  return await findAllStudents();
}

export interface CreateStudentResult {
  userId: number;
  studentId: number;
  status: "invited";
  inviteToken: string;
  inviteUrl: string;
  inviteEmailSent: boolean;
}

/**
 * Create an admin-authorized student account tied to a specific class.
 * The student starts INVITED and sets their own password from the emailed
 * single-use link, so no password is ever chosen by the administrator.
 */
export async function createStudentAccount(
  input: CreateStudentAccountInput,
  adminUserId?: number,
  ipAddress?: string
): Promise<CreateStudentResult> {
  const existing = await findUserByEmail(input.email);
  if (existing) {
    throw new AppError(`A user with email '${input.email}' already exists.`, 400);
  }

  // Throwaway hash: nobody knows this value, and it is replaced when the
  // student accepts the invitation.
  const passwordHash = await hashPassword(generateSecureToken());
  const client = await getClient();

  try {
    await client.query("BEGIN;");

    const userId = await createUser(client, {
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      passwordHash,
      role: "student",
      isActive: false,
      status: "invited"
    });

    const studentId = await createStudentProfile(client, {
      userId,
      classId: input.classId,
      rollNumber: input.rollNumber.trim(),
      section: input.section
    });

    const rawInviteToken = generateSecureToken();
    const tokenHash = hashToken(rawInviteToken);
    const expiresAt = new Date(Date.now() + 48 * 60 * 60 * 1000); // 48 hours

    await createVerificationToken(client, {
      userId,
      tokenHash,
      tokenType: "student_invite",
      expiresAt
    });

    await client.query("COMMIT;");

    await logAuditAction({
      userId: adminUserId ?? null,
      action: "ADMIN_PROVISION_STUDENT_INVITED",
      resourceType: "student",
      resourceId: studentId,
      details: { email: input.email, classId: input.classId, rollNumber: input.rollNumber },
      ipAddress
    });

    const frontendUrl = (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/+$/, "");
    const { delivered } = await sendEmail({
      to: input.email.trim().toLowerCase(),
      ...renderInviteEmail(
        input.name.trim(),
        `${frontendUrl}/accept-invite?token=${rawInviteToken}`,
        "Student"
      )
    });

    return {
      userId,
      studentId,
      status: "invited",
      inviteToken: rawInviteToken,
      inviteUrl: `/accept-invite?token=${rawInviteToken}`,
      inviteEmailSent: delivered
    };
  } catch (err) {
    await client.query("ROLLBACK;");
    throw err;
  } finally {
    client.release();
  }
}

/**
 * Assign a teacher to a class & subject.
 */
export async function assignTeacher(
  input: AssignTeacherClassInput,
  adminUserId?: number,
  ipAddress?: string
): Promise<void> {
  await assignTeacherClass(input.teacherId, input.classId, input.subjectId);
  await logAuditAction({
    userId: adminUserId ?? null,
    action: "ADMIN_ASSIGN_TEACHER_CLASS",
    resourceType: "teacher_assignment",
    resourceId: `${input.teacherId}-${input.classId}-${input.subjectId}`,
    details: { teacherId: input.teacherId, classId: input.classId, subjectId: input.subjectId },
    ipAddress
  });
}

/**
 * Remove a teacher assignment.
 */
export async function unassignTeacher(
  teacherId: number,
  classId: number,
  subjectId: number,
  adminUserId?: number,
  ipAddress?: string
): Promise<void> {
  await removeTeacherClass(teacherId, classId, subjectId);
  await logAuditAction({
    userId: adminUserId ?? null,
    action: "ADMIN_UNASSIGN_TEACHER_CLASS",
    resourceType: "teacher_assignment",
    resourceId: `${teacherId}-${classId}-${subjectId}`,
    ipAddress
  });
}

/**
 * Retrieve platform overview stats.
 */
export async function getPlatformStats(): Promise<PlatformStats> {
  return await findPlatformStats();
}

/**
 * Retrieve recent platform audit logs.
 */
export async function getAuditLogs(limit = 100): Promise<AuditLogItem[]> {
  return await findAuditLogs(limit);
}

export async function createClassRecord(input: CreateClassInput, adminUserId?: number, ipAddress?: string) {
  const id = await insertClass(input.name);
  await logAuditAction({
    userId: adminUserId ?? null,
    action: "ADMIN_CREATE_CLASS",
    resourceType: "class",
    resourceId: String(id),
    details: { name: input.name },
    ipAddress
  });
  return { classId: id };
}

export async function renameClass(classId: number, name: string, adminUserId?: number, ipAddress?: string) {
  const existing = await findClassById(classId);
  if (!existing) throw new AppError("Class not found.", 404);
  await updateClassName(classId, name);
  await logAuditAction({
    userId: adminUserId ?? null,
    action: "ADMIN_UPDATE_CLASS",
    resourceType: "class",
    resourceId: String(classId),
    details: { name },
    ipAddress
  });
}

export async function createSubjectRecord(input: CreateSubjectInput, adminUserId?: number, ipAddress?: string) {
  const parent = await findClassById(input.classId);
  if (!parent) throw new AppError("Class not found.", 404);
  const id = await insertSubject(input.classId, input.name);
  await logAuditAction({
    userId: adminUserId ?? null,
    action: "ADMIN_CREATE_SUBJECT",
    resourceType: "subject",
    resourceId: String(id),
    details: { classId: input.classId, name: input.name },
    ipAddress
  });
  return { subjectId: id };
}

export async function renameSubject(subjectId: number, name: string, adminUserId?: number, ipAddress?: string) {
  const existing = await findSubjectById(subjectId);
  if (!existing) throw new AppError("Subject not found.", 404);
  await updateSubjectName(subjectId, name);
  await logAuditAction({
    userId: adminUserId ?? null,
    action: "ADMIN_UPDATE_SUBJECT",
    resourceType: "subject",
    resourceId: String(subjectId),
    details: { name },
    ipAddress
  });
}

export async function createChapterRecord(input: CreateChapterInput, adminUserId?: number, ipAddress?: string) {
  const parent = await findSubjectById(input.subjectId);
  if (!parent) throw new AppError("Subject not found.", 404);
  const id = await insertChapter(input.subjectId, input.name);
  await logAuditAction({
    userId: adminUserId ?? null,
    action: "ADMIN_CREATE_CHAPTER",
    resourceType: "chapter",
    resourceId: String(id),
    details: { subjectId: input.subjectId, name: input.name },
    ipAddress
  });
  return { chapterId: id };
}

export async function renameChapter(chapterId: number, name: string, adminUserId?: number, ipAddress?: string) {
  const existing = await findChapterById(chapterId);
  if (!existing) throw new AppError("Chapter not found.", 404);
  await updateChapterName(chapterId, name);
  await logAuditAction({
    userId: adminUserId ?? null,
    action: "ADMIN_UPDATE_CHAPTER",
    resourceType: "chapter",
    resourceId: String(chapterId),
    details: { name },
    ipAddress
  });
}

export async function editStudent(
  studentId: number,
  input: UpdateStudentAccountInput,
  adminUserId?: number,
  ipAddress?: string
) {
  const student = await findStudentById(studentId);
  if (!student) throw new AppError("Student not found.", 404);
  if (input.name) {
    await updateUserName(student.userId, input.name);
  }
  await updateStudentProfile(studentId, {
    classId: input.classId,
    rollNumber: input.rollNumber,
    section: input.section
  });
  await logAuditAction({
    userId: adminUserId ?? null,
    action: "ADMIN_UPDATE_STUDENT",
    resourceType: "student",
    resourceId: String(studentId),
    details: { ...input },
    ipAddress
  });
}
