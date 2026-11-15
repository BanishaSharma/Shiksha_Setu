import type { Request, Response } from "express";
import * as announcementsService from "../services/announcements.service.js";
import {
  createAnnouncementSchema,
  listAnnouncementsSchema
} from "../schemas/announcements.schema.js";
import { positiveIntegerParamSchema } from "../schemas/quiz.schema.js";
import { sendSuccess } from "../utils/apiResponse.js";

/**
 * GET /api/announcements
 */
export async function getAnnouncementsHandler(req: Request, res: Response): Promise<void> {
  const filters = listAnnouncementsSchema.parse(req.query);
  const announcements = await announcementsService.listAnnouncementsForUser(req.user!, filters);
  sendSuccess(res, announcements);
}

/**
 * POST /api/announcements
 */
export async function createAnnouncementHandler(req: Request, res: Response): Promise<void> {
  const input = createAnnouncementSchema.parse(req.body);
  const result = await announcementsService.createTeacherAnnouncement(req.user!, input);
  sendSuccess(res, result, 201);
}

/**
 * DELETE /api/announcements/:announcementId
 */
export async function deleteAnnouncementHandler(req: Request, res: Response): Promise<void> {
  const announcementId = positiveIntegerParamSchema.parse(req.params["announcementId"]);
  await announcementsService.deleteTeacherAnnouncement(req.user!, announcementId);
  sendSuccess(res, { message: "Announcement deleted." });
}
