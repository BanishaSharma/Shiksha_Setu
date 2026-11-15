// Vercel serverless entry point.
// The whole Express API runs as a single function; vercel.json rewrites
// /api/* here, and Vercel preserves the original req.url, so Express routes
// normally (/api/auth/login, /api/quizzes, ...).
import app from "../code/quiz-backend/dist/app.js";

export default function handler(req, res) {
  return app(req, res);
}
