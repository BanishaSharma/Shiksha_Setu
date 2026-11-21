import express from "express";
import cors from "cors";
import helmet from "helmet";
import path from "node:path";
import { fileURLToPath } from "node:url";
import authRoutes from "./routes/auth.routes.js";
import teacherRoutes from "./routes/teacher.routes.js";
import queryRoutes from "./routes/query.routes.js";
import announcementRoutes from "./routes/announcements.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import quizRoutes from "./routes/quiz.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { getEmailTransport } from "./services/email.service.js";

import fs from "node:fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distFrontendPath = path.resolve(__dirname, "../../quiz-frontend/dist");
const rootFrontendPath = path.resolve(__dirname, "../../quiz-frontend");
const frontendPath = fs.existsSync(distFrontendPath) ? distFrontendPath : rootFrontendPath;

// On serverless hosts (Vercel) the frontend is served from the CDN, so this
// process only handles /api. Locally it still serves the built SPA.
const isServerless = process.env.VERCEL === "1";

const app = express();

// Behind Vercel (and any reverse proxy) the client address arrives in
// X-Forwarded-For; without this, express-rate-limit buckets every visitor
// under the proxy's IP and one user's attempts can lock out everyone.
app.set("trust proxy", 1);

// Security headers with permissive CSP for local Vite development
app.use(helmet({ contentSecurityPolicy: false }));

// Enable Cross-Origin Resource Sharing for any client (Vite, React, mobile)
app.use(cors());

// Request body parser
app.use(express.json());

// Serve static frontend assets from code/quiz-frontend (local development only)
if (!isServerless) {
  app.use(express.static(frontendPath));
}

// Health check endpoint. Also reports which email transport would be used so
// production sending can be confirmed without triggering a real email.
app.get("/api/health", (_req, res) => {
  const email = getEmailTransport();
  res.status(200).json({
    success: true,
    message: "ShikshaSetu API is running",
    emailTransport: email.mode,
    emailFrom: email.from
  });
});

// Mount platform feature routes under /api
app.use("/api/auth", authRoutes);
app.use("/api/teacher", teacherRoutes);
app.use("/api/queries", queryRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api", quizRoutes);


// Catch-all 404 handler for unknown API routes
app.use("/api", (_req, res) => {
  res.status(404).json({
    success: false,
    error: "Endpoint not found"
  });
});

// Fallback to frontend index.html for non-API GET requests (Express 5 compatible)
app.use((req, res, next) => {
  if (req.method === "GET" && !req.path.startsWith("/api") && !isServerless) {
    return res.sendFile(path.join(frontendPath, "index.html"));
  }
  next();
});

// Centralized error handling middleware (must be last)
app.use(errorHandler);

export default app;