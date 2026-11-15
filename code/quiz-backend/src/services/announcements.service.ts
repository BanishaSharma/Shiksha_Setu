import {
  createAnnouncement,
  findAnnouncementsFeed,
  findAnnouncementById,
  deleteAnnouncement,
  teacherTeachesClassSubject
} from "../db/announcements.queries.js";
import { findTeacherAssignedClasses } from "../db/queries.js";
import { AppError } from "../middleware/errorHandler.js";
import type { CreateAnnouncementInput, ListAnnouncementsInput } from "../schemas/announcements.schema.js";
import type { AnnouncementItem } from "../types/platform.types.js";
import type { AuthTokenPayload } from "../types/auth.types.js";

/**
 * Post an announcement to a class. A teacher may only announce to a class and
 * subject they are assigned to.
 */
export async function createTeacherAnnouncement(
  user: AuthTokenPayload,
  input: CreateAnnouncementInput
): Promise<{ announcementId: number }> {
  if (user.role !== "teacher") {
    throw new AppError("Only teachers can post announcements.", 403);
  }
  if (!user.teacherId) {
    throw new AppError("Teacher profile not associated with this account.", 403);
  }

  const teaches = await teacherTeachesClassSubject(
    user.teacherId,
    input.classId,
    input.subjectId ?? null
  );
  if (!teaches) {
    throw new AppError("You can only post announcements to a class and subject you teach.", 403);
  }

  const announcementId = await createAnnouncement(
    user.teacherId,
    input.classId,
    input.subjectId ?? null,
    input.title,
    input.body
  );
  return { announcementId };
}

/**
 * Announcement feed scoped to the caller:
 * - student: announcements for their own class
 * - teacher: announcements for the classes they teach
 * - admin: every announcement (optionally narrowed by classId)
 */
export async function listAnnouncementsForUser(
  user: AuthTokenPayload,
  filters: ListAnnouncementsInput = {}
): Promise<AnnouncementItem[]> {
  if (user.role === "student") {
    if (!user.classId) {
      throw new AppError("Student profile not found.", 403);
    }
    if (filters.classId && filters.classId !== user.classId) return [];
    return await findAnnouncementsFeed({ classIds: [user.classId] });
  }

  if (user.role === "teacher") {
    if (!user.teacherId) {
      throw new AppError("Teacher profile not found.", 403);
    }
    const assigned = await findTeacherAssignedClasses(user.teacherId);
    const classIds = [...new Set(assigned.map((a) => a.classId))];
    const scoped = filters.classId ? classIds.filter((id) => id === filters.classId) : classIds;
    return await findAnnouncementsFeed({ classIds: scoped });
  }

  return await findAnnouncementsFeed(filters.classId ? { classIds: [filters.classId] } : {});
}

/**
 * Delete an announcement. Teachers can remove only their own; admins can remove any.
 */
export async function deleteTeacherAnnouncement(
  user: AuthTokenPayload,
  announcementId: number
): Promise<void> {
  const announcement = await findAnnouncementById(announcementId);
  if (!announcement) {
    throw new AppError(`Announcement with ID ${announcementId} not found.`, 404);
  }

  const isAuthor = user.teacherId != null && announcement.teacherId === user.teacherId;
  if (user.role !== "admin" && !isAuthor) {
    throw new AppError("You can only delete your own announcements.", 403);
  }

  await deleteAnnouncement(announcementId);
}
