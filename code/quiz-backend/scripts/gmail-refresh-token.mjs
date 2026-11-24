#!/usr/bin/env node
/**
 * Regenerate the Gmail API refresh token used by src/services/email.service.ts.
 *
 * Runs a one-shot OAuth 2.0 loopback flow with the same client the backend uses
 * (GMAIL_CLIENT_ID / GMAIL_CLIENT_SECRET from .env), requests only the
 * `gmail.send` scope, and saves the new refresh token to .env.gmail-token.
 *
 * The token is never printed: it is written to that gitignored file so it can be
 * piped straight into `vercel env add GMAIL_REFRESH_TOKEN production`.
 *
 * Usage:  npm run gmail:token
 *         npm run gmail:token -- --port 53682
 *
 * Google Cloud prerequisites:
 *   - the OAuth client must be a "Desktop app" client, or (for a "Web
 *     application" client) http://localhost:53682/oauth2callback must be listed
 *     under "Authorized redirect URIs";
 *   - the OAuth consent screen should be published ("In production"). While it
 *     is in "Testing", Google expires refresh tokens after 7 days.
 */
import "dotenv/config";
import { createServer } from "node:http";
import { writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";

const portArgIndex = process.argv.indexOf("--port");
const PORT = portArgIndex > -1 ? Number(process.argv[portArgIndex + 1]) : 53682;
const REDIRECT_URI = `http://localhost:${PORT}/oauth2callback`;
const SCOPE = "https://www.googleapis.com/auth/gmail.send";
const TOKEN_FILE = new URL("../.env.gmail-token", import.meta.url);

const clientId = process.env.GMAIL_CLIENT_ID;
const clientSecret = process.env.GMAIL_CLIENT_SECRET;
if (!clientId || !clientSecret) {
  console.error(
    "Missing GMAIL_CLIENT_ID / GMAIL_CLIENT_SECRET. Add them to code/quiz-backend/.env first."
  );
  process.exit(1);
}

const state = randomBytes(16).toString("hex");
const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
authUrl.searchParams.set("client_id", clientId);
authUrl.searchParams.set("redirect_uri", REDIRECT_URI);
authUrl.searchParams.set("response_type", "code");
authUrl.searchParams.set("scope", SCOPE);
authUrl.searchParams.set("access_type", "offline");
// prompt=consent guarantees a refresh_token even if this account consented before.
authUrl.searchParams.set("prompt", "consent");
authUrl.searchParams.set("include_granted_scopes", "true");
authUrl.searchParams.set("state", state);

async function exchange(code) {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      grant_type: "authorization_code",
      redirect_uri: REDIRECT_URI
    })
  });
  const data = await res.json();
  if (!res.ok || !data.refresh_token) {
    const detail = data.error_description || data.error || `HTTP ${res.status}`;
    throw new Error(`token exchange failed: ${detail}`);
  }
  return data;
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  if (url.pathname !== "/oauth2callback") {
    res.writeHead(404).end("Not found");
    return;
  }

  const error = url.searchParams.get("error");
  if (error) {
    res.writeHead(400, { "Content-Type": "text/plain" });
    res.end(`Authorization failed: ${error}. You can close this tab.`);
    console.error(`\nAuthorization failed: ${error}`);
    server.close(() => process.exit(1));
    return;
  }

  if (url.searchParams.get("state") !== state) {
    res.writeHead(400, { "Content-Type": "text/plain" });
    res.end("State mismatch. You can close this tab.");
    console.error("\nState mismatch — start the flow again.");
    server.close(() => process.exit(1));
    return;
  }

  try {
    const data = await exchange(url.searchParams.get("code"));
    writeFileSync(TOKEN_FILE, `GMAIL_REFRESH_TOKEN=${data.refresh_token}\n`, { mode: 0o600 });
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(
      "<h2>Refresh token saved</h2><p>You can close this tab and go back to the terminal.</p>"
    );
    console.log(
      `\nSaved a new refresh token (${data.refresh_token.length} characters) to ${TOKEN_FILE.pathname}`
    );
    server.close(() => process.exit(0));
  } catch (err) {
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end(`Token exchange failed. You can close this tab.\n${err.message}`);
    console.error(`\n${err.message}`);
    server.close(() => process.exit(1));
  }
});

server.listen(PORT, "localhost", () => {
  console.log(`Listening on ${REDIRECT_URI}`);
  console.log("\nOpen this URL, sign in as the ShikshaSetu sender account, and approve gmail.send:\n");
  console.log(authUrl.toString());
  console.log("\nWaiting for the Google callback…");
});
