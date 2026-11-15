import { Router } from "express";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { requireAuth, requireRole } from "../middleware/auth.middleware.js";
import {
  getAnnouncementsHandler,
  createAnnouncementHandler,
  deleteAnnouncementHandler
} from "../controllers/announcements.controller.js";

const router = Router();

router.use(asyncHandler(requireAuth));

router.get("/", asyncHandler(getAnnouncementsHandler));
router.post("/", requireRole("teacher"), asyncHandler(createAnnouncementHandler));
router.delete("/:announcementId", requireRole("teacher", "admin"), asyncHandler(deleteAnnouncementHandler));

export default router;
