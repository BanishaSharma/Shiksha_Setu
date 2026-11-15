import { query } from "./index.js";
import type { AnnouncementItem } from "../types/platform.types.js";

// ============================================================
// 9. TEACHER ANNOUNCEMENTS
// ============================================================

export interface AnnouncementFeedFilters {
  classIds?: number[] | undefined;
  teacherId?: number | undefined;
}

/**
 * Post a class announcement.
 */
export async function createAnnouncement(
  teacherId: number,
  classId: number,
  subjectId: number | null,
  title: string,
  body: string
): Promise<number> {
  const sql = `
    INSERT INTO announcements (teacher_id, class_id, subject_id, title, body)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id;
  `;
  const result = await query<{ id: number }>(sql, [teacherId, classId, subjectId, title, body]);
  return result.rows[0]!.id;
}

/**
 * Announcement feed, newest first.
 * - classIds narrows to the classes a caller may read (a student's own class, a
 *   teacher's assigned classes); omitted means no class restriction.
 * - teacherId restricts to announcements written by one teacher.
 */
export async function findAnnouncementsFeed(
  filters: AnnouncementFeedFilters = {}
): Promise<AnnouncementItem[]> {
  const sql = `
    SELECT
      a.id,
      a.title,
      a.body,
      a.class_id AS "classId",
      c.name AS "className",
      a.subject_id AS "subjectId",
      s.name AS "subjectName",
      a.teacher_id AS "teacherId",
      u.name AS "teacherName",
      a.created_at AS "createdAt"
    FROM announcements a
    JOIN classes c ON a.class_id = c.id
    JOIN teachers t ON a.teacher_id = t.id
    JOIN users u ON t.user_id = u.id
    LEFT JOIN subjects s ON a.subject_id = s.id
    WHERE ($1::int[] IS NULL OR a.class_id = ANY($1::int[]))
      AND ($2::int IS NULL OR a.teacher_id = $2)
    ORDER BY a.created_at DESC, a.id DESC
    LIMIT 200;
  `;
  const result = await query<AnnouncementItem>(sql, [
    filters.classIds ?? null,
    filters.teacherId ?? null
  ]);
  return result.rows;
}

export async function findAnnouncementById(announcementId: number): Promise<AnnouncementItem | null> {
  const sql = `
    SELECT
      a.id,
      a.title,
      a.body,
      a.class_id AS "classId",
      c.name AS "className",
      a.subject_id AS "subjectId",
      s.name AS "subjectName",
      a.teacher_id AS "teacherId",
      u.name AS "teacherName",
      a.created_at AS "createdAt"
    FROM announcements a
    JOIN classes c ON a.class_id = c.id
    JOIN teachers t ON a.teacher_id = t.id
    JOIN users u ON t.user_id = u.id
    LEFT JOIN subjects s ON a.subject_id = s.id
    WHERE a.id = $1;
  `;
  const result = await query<AnnouncementItem>(sql, [announcementId]);
  return result.rows[0] ?? null;
}

export async function deleteAnnouncement(announcementId: number): Promise<void> {
  await query(`DELETE FROM announcements WHERE id = $1;`, [announcementId]);
}

/**
 * True when the teacher is assigned to the class (and subject, when given),
 * which is what entitles them to announce to it.
 */
export async function teacherTeachesClassSubject(
  teacherId: number,
  classId: number,
  subjectId: number | null
): Promise<boolean> {
  const sql = `
    SELECT 1
    FROM teacher_class_assignments
    WHERE teacher_id = $1
      AND class_id = $2
      AND ($3::int IS NULL OR subject_id = $3)
    LIMIT 1;
  `;
  const result = await query<{ "?column?": number }>(sql, [teacherId, classId, subjectId]);
  return result.rows.length > 0;
}
