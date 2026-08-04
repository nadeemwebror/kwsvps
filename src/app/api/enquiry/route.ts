import { NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";

const ZOHO_FUNCTION_URL =
  "https://www.zohoapis.in/crm/v2/functions/enquiry_creation_api/actions/execute";


const enquirySchema = z.object({
  academicYear: z.string().min(1, "Academic year is required"),
  selectClass: z.string().min(1, "Class is required"),
  firstName: z.string().min(1, "First name is required").max(100),
  lastName: z.string().min(1, "Last name is required").max(100),
  
  gender: z.string().min(1, "Gender is required"),
  dateOfBirth: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date of birth is required"),
  email: z.string().email("A valid email is required"),
  phone: z
    .string()
    .regex(/^[+\d][\d\s-]{7,14}$/, "A valid phone number is required"),
  address: z.string().min(1, "Address is required").max(300),
  city: z.string().min(1, "City is required").max(100),
  country: z.string().min(1, "Country is required").max(100),
  fatherName: z.string().min(1, "Father's name is required").max(100),
  fatherMobile: z
    .string()
    .regex(/^[+\d][\d\s-]{7,14}$/, "A valid father's mobile number is required"),
  fatherEmail: z.string().email("A valid father's email is required"),
  motherName: z.string().min(1, "Mother's name is required").max(100),
  motherMobile: z
    .string()
    .regex(/^[+\d][\d\s-]{7,14}$/, "A valid mother's mobile number is required"),
  motherEmail: z.string().email("A valid mother's email is required"),
  pinCode: z
    .string()
    .regex(/^\d{6}$/, "PIN code must be 6 digits")
    .or(z.literal(""))
    .optional(),
  // Optional ad-tracking fields captured from UTM query params, if present.
  adCampaignName: z.string().max(200).optional(),
  campaignsName: z.string().max(200).optional(),
  adsetName: z.string().max(200).optional(),
  campaignSourceName: z.string().max(200).optional(),
  adName: z.string().max(200).optional(),
});

export async function POST(req: Request) {
  const apiKey = process.env.ZOHO_API_KEY;
  if (!apiKey) {
    console.error("ZOHO_API_KEY is not configured");
    return NextResponse.json(
      { error: "Enquiry service is not configured" },
      { status: 500 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid form data" },
      { status: 400 },
    );
  }
  const d = parsed.data;

  // Zoho's deluge function expects enquiryData to be a JSON string of the
  // shape {"data": {field: value, ...}}, URL-encoded as a single parameter.
  const fields: Record<string, string> = {
    Academic_Year1: d.academicYear,
    Select_Class: d.selectClass,
    First_Name: d.firstName,
    Last_Name: d.lastName,
    Gender: d.gender,
    Date_Of_Birth: d.dateOfBirth,
    Email: d.email,
    Phone: d.phone.replace(/[\s-]/g, ""),
    Address: d.address,
    City: d.city,
    Country: d.country,
    Father_s_Name: d.fatherName,
    Father_s_Mobile: d.fatherMobile.replace(/[\s-]/g, ""),
    Father_s_Email: d.fatherEmail,
    Mother_s_Name: d.motherName,
    Mother_s_Mobile: d.motherMobile.replace(/[\s-]/g, ""),
    Mother_s_Email: d.motherEmail,
    Pin_Code: d.pinCode ?? "",
    Lead_Source: "Website- Khaitan World School",
    School_Owner: "Khaitan World School",
    Ad_Campaign_Name: d.adCampaignName ?? "",
    Campaigns_name: d.campaignsName ?? "",
    Adset_name: d.adsetName ?? "",
    Campaign_source_Name: d.campaignSourceName ?? "",
    Ad_name: d.adName ?? "",
    Chat_Conversation: "",
    Chat_Url: "",
  };

  const enquiryData = JSON.stringify({ data: fields });

  const url = `${ZOHO_FUNCTION_URL}?auth_type=apikey&zapikey=${encodeURIComponent(
    apiKey,
  )}&enquiryData=${encodeURIComponent(enquiryData)}`;

  try {
    const zohoRes = await fetch(url, { method: "POST" });
    const result = await zohoRes.json().catch(() => null);

    // Zoho returns HTTP 200 with code "INVALID_DATA"/"error" on failures,
    // and code "success" only when the function actually ran.
    if (!zohoRes.ok || result?.code !== "success") {
      console.error("Zoho enquiry submission failed:", zohoRes.status, result);
      return NextResponse.json(
        { error: "Failed to submit enquiry. Please try again later." },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Zoho enquiry request error:", err);
    return NextResponse.json(
      { error: "Failed to submit enquiry. Please try again later." },
      { status: 502 },
    );
  }
}
