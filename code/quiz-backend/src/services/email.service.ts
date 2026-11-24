import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";

/**
 * Outbound email delivery for password resets and account invitations.
 *
 * Configure SMTP through environment variables:
 *   SMTP_HOST   e.g. smtp.gmail.com (required to actually deliver)
 *   SMTP_PORT   default 587 (465 enables implicit TLS)
 *   SMTP_USER   SMTP username / login
 *   SMTP_PASS   SMTP password / app password
 *   EMAIL_FROM  optional "Name <address>" sender (defaults to SMTP_USER)
 *
 * Gmail OAuth 2.0 instead of a password (needed when the Google account cannot
 * create app passwords — Advanced Protection, security-key-only 2SV, managed
 * Workspace accounts). When all three are set, mail is delivered through the
 * Gmail REST API with the `gmail.send` scope, which takes priority over SMTP:
 *   GMAIL_CLIENT_ID / GMAIL_CLIENT_SECRET / GMAIL_REFRESH_TOKEN
 *
 * The Gmail API is used instead of smtp.gmail.com + XOAUTH2 on purpose: SMTP
 * auth only accepts the restricted `mail.google.com/` scope (which cannot be
 * published without a security assessment), while `gmail.send` is merely
 * sensitive — so a published-but-unverified OAuth app keeps working and its
 * refresh token does not expire after 7 days the way a Testing-mode token does.
 *
 * When SMTP is not configured (typical local development) emails are logged
 * to the backend console instead of being sent, so every flow stays testable
 * without credentials. Callers receive `delivered: false` in that case.
 */

export interface SendEmailInput {
  to: string;
  subject: string;
  text: string;
  html: string;
}

export interface SendEmailResult {
  delivered: boolean;
  mode: "smtp" | "gmail-api" | "console";
}

let transporter: Transporter | null = null;
let cachedAccessToken: { value: string; expiresAt: number } | null = null;

/** Gmail OAuth credentials, when a refresh token is configured. */
function gmailOAuth(): { clientId: string; clientSecret: string; refreshToken: string } | null {
  const clientId = process.env.GMAIL_CLIENT_ID;
  const clientSecret = process.env.GMAIL_CLIENT_SECRET;
  const refreshToken = process.env.GMAIL_REFRESH_TOKEN;
  if (!clientId || !clientSecret || !refreshToken) return null;
  return { clientId, clientSecret, refreshToken };
}

function getTransporter(): Transporter {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 587);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS || "" }
        : undefined,
      // Keep API requests responsive even when SMTP is unreachable
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000
    });
  }
  return transporter;
}

/** Exchange the long-lived refresh token for a 1-hour access token. */
async function getAccessToken(cfg: NonNullable<ReturnType<typeof gmailOAuth>>): Promise<string> {
  if (cachedAccessToken && cachedAccessToken.expiresAt > Date.now() + 60_000) {
    return cachedAccessToken.value;
  }
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: cfg.clientId,
      client_secret: cfg.clientSecret,
      refresh_token: cfg.refreshToken,
      grant_type: "refresh_token"
    })
  });
  const data = (await res.json()) as {
    access_token?: string;
    expires_in?: number;
    error?: string;
    error_description?: string;
  };
  if (!res.ok || !data.access_token) {
    throw new Error(
      `token refresh failed (${data.error || res.status}${data.error_description ? `: ${data.error_description}` : ""})`
    );
  }
  cachedAccessToken = {
    value: data.access_token,
    expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000
  };
  return cachedAccessToken.value;
}

/** Compile the message to raw RFC 822 and base64url-encode it for the API. */
async function buildRawMessage(from: string, input: SendEmailInput): Promise<string> {
  const compiler = nodemailer.createTransport({ streamTransport: true, buffer: true });
  const compiled = await compiler.sendMail({
    from,
    to: input.to,
    subject: input.subject,
    text: input.text,
    html: input.html
  });
  const raw: Buffer = Buffer.isBuffer(compiled.message)
    ? compiled.message
    : Buffer.from(String(compiled.message));
  return raw.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** Deliver through gmail.users.messages.send (needs only the gmail.send scope). */
async function sendViaGmailApi(
  cfg: NonNullable<ReturnType<typeof gmailOAuth>>,
  from: string,
  input: SendEmailInput
): Promise<void> {
  const accessToken = await getAccessToken(cfg);
  const raw = await buildRawMessage(from, input);
  const res = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ raw })
  });
  if (!res.ok) {
    const detail = (await res.text()).replace(/\s+/g, " ").slice(0, 300);
    throw new Error(`Gmail API ${res.status}: ${detail}`);
  }
}

/**
 * Reports which transport sendEmail() would use, without sending anything.
 * Mirrors the decision order inside sendEmail(): Gmail API, then SMTP, then
 * console fallback (no credentials, or no usable sender address).
 */
export function getEmailTransport(): { mode: SendEmailResult["mode"]; from: string | null } {
  const gmail = gmailOAuth();
  const from =
    process.env.EMAIL_FROM ||
    (process.env.SMTP_USER?.includes("@") ? process.env.SMTP_USER : undefined);

  if (!from) return { mode: "console", from: null };
  if (gmail) return { mode: "gmail-api", from };
  if (process.env.SMTP_HOST) return { mode: "smtp", from };
  return { mode: "console", from };
}

/** Deliver through the configured SMTP relay. */
async function sendViaSmtp(from: string, input: SendEmailInput): Promise<void> {
  await getTransporter().sendMail({
    from,
    to: input.to,
    subject: input.subject,
    text: input.text,
    html: input.html
  });
}

export async function sendEmail(input: SendEmailInput): Promise<SendEmailResult> {
  const gmail = gmailOAuth();
  if (!process.env.SMTP_HOST && !gmail) {
    console.log(
      `[DEV EMAIL] SMTP not configured — set SMTP_HOST/SMTP_USER/SMTP_PASS in the backend .env to deliver for real.`
    );
    console.log(`[DEV EMAIL] To: ${input.to} | Subject: ${input.subject}`);
    console.log(`[DEV EMAIL]\n${input.text}`);
    return { delivered: false, mode: "console" };
  }

  // SMTP_USER is often an API key (Mailjet, SES), not an address, so it cannot
  // be used as the sender. Prefer EMAIL_FROM and only fall back to SMTP_USER
  // when that value is itself an email address.
  const from =
    process.env.EMAIL_FROM ||
    (process.env.SMTP_USER?.includes("@") ? process.env.SMTP_USER : undefined);
  if (!from) {
    console.error(
      `[EMAIL] Cannot send "${input.subject}" to ${input.to}: set EMAIL_FROM to a verified sender address (SMTP_USER is not an email address).`
    );
    console.log(`[DEV EMAIL] Falling back to console:\n${input.text}`);
    return { delivered: false, mode: "console" };
  }

  try {
    if (gmail) {
      try {
        await sendViaGmailApi(gmail, from, input);
        console.log(`[EMAIL] Sent "${input.subject}" to ${input.to} from ${from} via Gmail API`);
        return { delivered: true, mode: "gmail-api" };
      } catch (gmailErr) {
        // A revoked/expired refresh token must not take SMTP down with it:
        // the relay is a separate credential and may still be healthy.
        const reason = gmailErr instanceof Error ? gmailErr.message : String(gmailErr);
        console.error(`[EMAIL] Gmail API failed for "${input.subject}" to ${input.to}: ${reason}`);
        if (!process.env.SMTP_HOST) throw gmailErr;
        console.warn(`[EMAIL] Retrying "${input.subject}" to ${input.to} over SMTP`);
      }
    }
    await sendViaSmtp(from, input);
    console.log(`[EMAIL] Sent "${input.subject}" to ${input.to} from ${from}`);
    return { delivered: true, mode: "smtp" };
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    console.error(`[EMAIL] Failed to send "${input.subject}" to ${input.to}: ${reason}`);
    console.log(`[DEV EMAIL] Falling back to console:\n${input.text}`);
    return { delivered: false, mode: "console" };
  }
}

const shellStyle = `font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color: #1e293b;`;
const buttonStyle = `display: inline-block; background: #2563eb; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 12px; font-weight: bold;`;
const footerHtml = `<hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0 12px" />
<p style="color:#94a3b8;font-size:12px;margin:0">ShikshaSetu — Punjab Education Platform. If you did not request this email, you can safely ignore it.</p>`;

function pageHtml(title: string, bodyHtml: string): string {
  return `<div style="${shellStyle}">
  <h2 style="margin:0 0 12px;color:#0f172a">${title}</h2>
  ${bodyHtml}
  ${footerHtml}
</div>`;
}

/** Password reset email with a single-use, 1-hour reset link. */
export function renderPasswordResetEmail(
  name: string,
  resetUrl: string
): { subject: string; text: string; html: string } {
  const subject = "Reset your ShikshaSetu password";
  const text = `Hello ${name},

We received a request to reset your ShikshaSetu password.

Open the link below to choose a new password (valid for 1 hour):
${resetUrl}

If you did not request this, you can safely ignore this email.

— ShikshaSetu`;
  const html = pageHtml(
    "Reset your password",
    `<p>Hello <strong>${name}</strong>,</p>
<p>We received a request to reset your ShikshaSetu password. Choose a new one within the next hour using the button below:</p>
<p style="text-align:center;margin:24px 0"><a href="${resetUrl}" style="${buttonStyle}">Set a new password</a></p>
<p style="font-size:13px;color:#64748b">If the button does not work, copy this link into your browser:<br/><span style="font-family:monospace;word-break:break-all">${resetUrl}</span></p>`
  );
  return { subject, text, html };
}

/** Security notice sent after a password was successfully reset. */
export function renderPasswordChangedEmail(
  name: string,
  when: string
): { subject: string; text: string; html: string } {
  const subject = "Your ShikshaSetu password was changed";
  const text = `Hello ${name},

Your ShikshaSetu password was changed on ${when}.

If you made this change, no further action is needed. You may need to sign in again on devices that were already logged in.

If you did NOT make this change, reset your password immediately and contact your school administrator.

— ShikshaSetu`;
  const html = pageHtml(
    "Your password was changed",
    `<p>Hello <strong>${name}</strong>,</p>
<p>Your ShikshaSetu password was changed on <strong>${when}</strong>.</p>
<p>If you made this change, no further action is needed. You may need to sign in again on devices that were already logged in.</p>
<p style="background:#fef2f2;border:1px solid #fecaca;border-radius:12px;padding:12px 16px;font-size:13px;color:#991b1b">
If you did <strong>not</strong> make this change, reset your password immediately and contact your school administrator.</p>`
  );
  return { subject, text, html };
}

/** Account invitation email with the single-use, 48-hour password-setup link. */
export function renderInviteEmail(
  name: string,
  inviteUrl: string,
  roleLabel: "Teacher" | "Student"
): { subject: string; text: string; html: string } {
  const subject = `You're invited to ShikshaSetu as a ${roleLabel}`;
  const text = `Hello ${name},

You have been provisioned as a ${roleLabel.toLowerCase()} on ShikshaSetu (Punjab Education Platform).

Activate your account and set your password here (valid for 48 hours):
${inviteUrl}

If you were not expecting this invitation, you can safely ignore this email.

— ShikshaSetu`;
  const html = pageHtml(
    `Activate your ${roleLabel.toLowerCase()} account`,
    `<p>Hello <strong>${name}</strong>,</p>
<p>You have been provisioned as a ${roleLabel.toLowerCase()} on ShikshaSetu. Activate your account and choose your password using the button below (link valid for 48 hours):</p>
<p style="text-align:center;margin:24px 0"><a href="${inviteUrl}" style="${buttonStyle}">Activate account</a></p>
<p style="font-size:13px;color:#64748b">If the button does not work, copy this link into your browser:<br/><span style="font-family:monospace;word-break:break-all">${inviteUrl}</span></p>`
  );
  return { subject, text, html };
}
