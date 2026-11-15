import { Router } from "express";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { requireAuth, requireRole } from "../middleware/auth.middleware.js";
import {
  getTeachersHandler,
  createTeacherHandler,
  editTeacherHandler,
  deleteTeacherHandler,
  resendTeacherInviteHandler,
  updateUserStatusHandler,
  getStudentsHandler,
  createStudentHandler,
  assignTeacherHandler,
  unassignTeacherHandler,
  getStatsHandler,
  getAuditLogsHandler,
  createClassHandler,
  updateClassHandler,
  createSubjectHandler,
  updateSubjectHandler,
  createChapterHandler,
  updateChapterHandler,
  updateStudentHandler
} from "../controllers/admin.controller.js";

const router = Router();

// Restrict all routes to admin
router.use(asyncHandler(requireAuth));
router.use(requireRole("admin"));

router.get("/teachers", asyncHandler(getTeachersHandler));
router.post("/teachers", asyncHandler(createTeacherHandler));
router.put("/teachers/:teacherId", asyncHandler(editTeacherHandler));
router.delete("/teachers/:teacherId", asyncHandler(deleteTeacherHandler));
router.post("/teachers/:teacherId/resend-invite", asyncHandler(resendTeacherInviteHandler));
router.patch("/users/:userId/status", asyncHandler(updateUserStatusHandler));

router.get("/students", asyncHandler(getStudentsHandler));
router.post("/students", asyncHandler(createStudentHandler));

router.post("/assignments", asyncHandler(assignTeacherHandler));
router.post("/teachers/:teacherId/assignments", asyncHandler(assignTeacherHandler));
router.delete("/assignments", asyncHandler(unassignTeacherHandler));
router.delete("/teachers/:teacherId/assignments", asyncHandler(unassignTeacherHandler));

router.get("/stats", asyncHandler(getStatsHandler));
router.get("/audit-logs", asyncHandler(getAuditLogsHandler));

router.post("/classes", asyncHandler(createClassHandler));
router.patch("/classes/:classId", asyncHandler(updateClassHandler));
router.post("/subjects", asyncHandler(createSubjectHandler));
router.patch("/subjects/:subjectId", asyncHandler(updateSubjectHandler));
router.post("/chapters", asyncHandler(createChapterHandler));
router.patch("/chapters/:chapterId", asyncHandler(updateChapterHandler));
router.put("/students/:studentId", asyncHandler(updateStudentHandler));

export default router;

