/*
 * The confirmation email a parent gets after registering for the Open House.
 *
 * Sent through Microsoft Graph rather than SMTP. Graph needs no mailbox
 * password — the app registration authenticates as itself and is authorised to
 * send as the mailbox — which sidesteps both the app-password dance and
 * Microsoft's ongoing removal of Basic Auth for SMTP client submission.
 *
 * Styled to match the popup the registration starts from — cream ground, maroon
 * headings, gold rules — using inline styles and a table layout, because that is
 * what Outlook's rendering engine understands. A <div> grid that looks right in
 * Gmail collapses into a single column in Outlook desktop.
 */

import { getGraphToken } from "@/lib/graph";

export interface ConfirmationDetails {
  parentName: string;
  childName: string;
  parentEmail: string;
}

/** Kept in one place: this text is also shown on the popup and the form page. */
export const OPEN_HOUSE_DATE = "Saturday, 26 September 2026";

interface MailConfig {
  tenantId: string;
  clientId: string;
  clientSecret: string;
  sender: string;
}

/*
 * The mailbox and the leads spreadsheet do not have to live in the same tenant
 * — the file is on a khaitanpublicschool.com OneDrive while the admissions
 * mailbox is on khaitanworld.com — so the mailer takes its own credentials.
 * When both do sit in one tenant, leave MAIL_TENANT_ID / MAIL_CLIENT_ID /
 * MAIL_CLIENT_SECRET unset and it falls back to the SP_* ones, so only
 * MAIL_SENDER_ADDRESS is needed.
 */
function readConfig(): MailConfig {
  const required = {
    MAIL_TENANT_ID: process.env.MAIL_TENANT_ID || process.env.SP_TENANT_ID,
    MAIL_CLIENT_ID: process.env.MAIL_CLIENT_ID || process.env.SP_CLIENT_ID,
    MAIL_CLIENT_SECRET:
      process.env.MAIL_CLIENT_SECRET || process.env.SP_CLIENT_SECRET,
    MAIL_SENDER_ADDRESS: process.env.MAIL_SENDER_ADDRESS,
  };

  const missing = Object.entries(required)
    .filter(([, value]) => !value)
    .map(([name]) => name);

  if (missing.length) {
    throw new Error(`Missing environment variables: ${missing.join(", ")}`);
  }

  return {
    tenantId: required.MAIL_TENANT_ID!,
    clientId: required.MAIL_CLIENT_ID!,
    clientSecret: required.MAIL_CLIENT_SECRET!,
    sender: required.MAIL_SENDER_ADDRESS!,
  };
}

/* Escapes anything from the form before it goes into the HTML body. The name
   fields are free text, so without this a quote or angle bracket in a name
   would break the markup — and the email is sent to an address the same form
   supplied, which makes it a place worth being careful. */
const esc = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function buildHtml({ parentName, childName }: ConfirmationDetails): string {
  return `<!doctype html>
<html>
<body style="margin:0;padding:24px 0;background:#f4f1ea;font-family:Georgia,'Times New Roman',serif;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
    <tr><td align="center">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="560"
             style="width:560px;max-width:92%;background:#faf3e3;border:1px solid rgba(191,161,74,0.45);border-radius:8px;">
        <tr><td style="padding:36px 32px;text-align:center;">

          <div style="font-size:13px;letter-spacing:0.18em;color:#8f151a;font-weight:bold;">
            KHAITAN WORLD SCHOOL
          </div>

          <div style="margin:20px auto;height:1px;width:64px;background:rgba(191,161,74,0.7);"></div>

          <h1 style="margin:0;font-size:30px;line-height:1.1;letter-spacing:0.06em;color:#8f151a;font-weight:normal;">
            OPEN HOUSE
          </h1>
          <p style="margin:10px 0 0;font-size:13px;letter-spacing:0.28em;color:#8f151a;font-weight:bold;">
            26 SEPTEMBER 2026
          </p>

          <p style="margin:24px 0 0;font-size:15px;line-height:1.65;color:#2d2d2d;">
            Dear ${esc(parentName)},
          </p>
          <p style="margin:14px 0 0;font-size:15px;line-height:1.65;color:#2d2d2d;">
            Thank you for registering for our Open House. We have your place
            reserved for <strong style="color:#8f151a;">${esc(childName)}</strong>,
            and we look forward to welcoming you on
            <strong style="color:#8f151a;">${OPEN_HOUSE_DATE}</strong>.
          </p>
          <p style="margin:14px 0 0;font-size:15px;line-height:1.65;color:#2d2d2d;">
            You will meet our educators, explore our learning spaces, and see for
            yourself how every child here is encouraged to
            <strong style="color:#8f151a;">Be More. Be Better.</strong>
          </p>
          <p style="margin:14px 0 0;font-size:15px;line-height:1.65;color:#2d2d2d;">
            We will be in touch shortly with the schedule for the day. If
            anything changes in the meantime, simply reply to this email or
            call us on
            <a href="tel:+919289121401" style="color:#8f151a;">+91 92891 21401</a>.
          </p>

          <div style="margin:28px auto 0;height:1px;width:64px;background:rgba(191,161,74,0.7);"></div>
          <p style="margin:16px 0 0;font-size:13px;color:rgba(45,45,45,0.8);">
            Khaitan World School, Ghaziabad<br>
            <a href="mailto:admissions@khaitanworld.com" style="color:#8f151a;">admissions@khaitanworld.com</a>
          </p>

        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export async function sendConfirmationEmail(
  details: ConfirmationDetails,
): Promise<void> {
  const cfg = readConfig();
  const token = await getGraphToken(cfg.tenantId, cfg.clientId, cfg.clientSecret);

  /* Graph carries a single body rather than the text/HTML pair SMTP allows,
     so the HTML version is what goes out. Clients that cannot render it derive
     their own plain-text view from the markup. */
  const res = await fetch(
    `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(
      cfg.sender,
    )}/sendMail`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: {
          subject: "Your Open House registration — Khaitan World School",
          body: { contentType: "HTML", content: buildHtml(details) },
          toRecipients: [{ emailAddress: { address: details.parentEmail } }],
        },
        // The confirmation belongs in the admissions Sent Items, so whoever
        // picks up the reply can see what the parent was told.
        saveToSentItems: true,
      }),
    },
  );

  if (!res.ok) {
    const data = await res.json().catch(() => null);
    const code = data?.error?.code;
    if (code === "ErrorAccessDenied" || res.status === 403) {
      throw new Error(
        `Graph refused to send as "${cfg.sender}" (403). Check that Mail.Send ` +
          `application permission has admin consent, and that this mailbox is ` +
          `in the same tenant as MAIL_CLIENT_ID.`,
      );
    }
    if (code === "ResourceNotFound" || res.status === 404) {
      throw new Error(
        `No mailbox found for "${cfg.sender}" in this tenant. Check ` +
          `MAIL_SENDER_ADDRESS — Graph can only send as a mailbox that exists here.`,
      );
    }
    throw new Error(
      `Graph sendMail failed (${res.status}): ${
        data?.error?.message ?? "unknown error"
      }`,
    );
  }
}
