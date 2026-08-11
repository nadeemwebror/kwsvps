import { NextResponse } from "next/server";
import { z } from "zod";
import { appendLead } from "@/lib/graph";
/* The confirmation email is switched off for now — the form shows a
   confirmation popup instead. src/lib/mailer.ts is complete and left in place.
   To turn it back on: uncomment this import and the send block near the bottom
   of this file, then set MAIL_SENDER_ADDRESS (plus MAIL_TENANT_ID,
   MAIL_CLIENT_ID and MAIL_CLIENT_SECRET if the mailbox is in a different
   tenant from the spreadsheet) and grant Mail.Send admin consent. */
// import { sendConfirmationEmail } from "@/lib/mailer";

export const runtime = "nodejs";

/* `required_error` on every field is what stops a key missing from the payload
   reporting as a bare "Required" — that string reaches the visitor verbatim, and
   on a six-field form it does not say which one to go and fix. */
const registrationSchema = z.object({
  parentName: z
    .string({ required_error: "Parent's full name is required" })
    .trim()
    .min(1, "Parent's full name is required")
    .max(120),
  childName: z
    .string({ required_error: "Child's full name is required" })
    .trim()
    .min(1, "Child's full name is required")
    .max(120),
  parentEmail: z
    .string({ required_error: "Parent's email is required" })
    .trim()
    .email("A valid email address is required")
    .max(200),
  // Matches the enquiry form's rule, so the two forms accept the same numbers.
  parentPhone: z
    .string({ required_error: "Parent's phone number is required" })
    .trim()
    .regex(/^[+\d][\d\s-]{7,14}$/, "A valid phone number is required"),
  // Optional: a child starting in Nursery has no current school, and the
  // school admits from Nursery upward.
  currentSchool: z.string().trim().max(160).optional().default(""),
  pinCode: z
    .string({ required_error: "PIN code is required" })
    .trim()
    .regex(/^\d{6}$/, "PIN code must be 6 digits"),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = registrationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid form data" },
      { status: 400 },
    );
  }

  const d = parsed.data;

  /* The spreadsheet write is the one step that must succeed: it is the only
     record of the registration. If it fails the visitor is told to try again,
     because a cheerful confirmation over a lost lead is the worse outcome. */
  try {
    await appendLead({
      parentName: d.parentName,
      childName: d.childName,
      parentEmail: d.parentEmail,
      parentPhone: d.parentPhone.replace(/[\s-]/g, ""),
      currentSchool: d.currentSchool,
      pinCode: d.pinCode,
      submittedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Open House registration — spreadsheet write failed:", err);
    return NextResponse.json(
      { error: "We could not save your registration. Please try again." },
      { status: 502 },
    );
  }

  /* ── Confirmation email — disabled ────────────────────────────────────────
     Uncomment this block (and the import at the top) to send parents a
     confirmation. It is deliberately wrapped so a mail failure cannot fail the
     request: the registration is already recorded by this point, and telling
     the visitor to submit again would duplicate the row they just created.

  try {
    await sendConfirmationEmail({
      parentName: d.parentName,
      childName: d.childName,
      parentEmail: d.parentEmail,
    });
  } catch (err) {
    console.error(
      "Open House registration saved, but the confirmation email failed:",
      err,
    );
    return NextResponse.json({ success: true, emailSent: false });
  }
  ──────────────────────────────────────────────────────────────────────────── */

  return NextResponse.json({ success: true, emailSent: false });
}
