/*
 * Appends Open House registrations to the KWS LEADS workbook on OneDrive.
 *
 * Auth is the client-credentials flow: the app registration authenticates as
 * itself, with no signed-in user, so this only ever runs server-side. The
 * secret must never reach the browser.
 *
 * Graph addresses the file by owner + path rather than by an opaque item id,
 * which keeps the configuration to values that are readable straight off the
 * file's share URL.
 */

const GRAPH = "https://graph.microsoft.com/v1.0";

/** One row of the spreadsheet, keyed by our field names rather than by column. */
export interface LeadRow {
  parentName: string;
  childName: string;
  parentEmail: string;
  parentPhone: string;
  currentSchool: string;
  pinCode: string;
  submittedAt: string;
}

/*
 * Which spreadsheet headers feed which field. Matching is on the normalised
 * header text (lowercased, non-alphanumerics stripped), so "Parent's Full Name",
 * "Parent Full Name" and "parent_full_name" are all the same column.
 *
 * Several spellings are listed per field because the workbook already exists
 * and is edited by hand — the headers are not ours to dictate.
 */
const HEADER_ALIASES: Record<keyof LeadRow, string[]> = {
  parentName: ["parentsfullname", "parentfullname", "parentname", "parent"],
  childName: ["childsfullname", "childfullname", "childname", "child", "studentname"],
  parentEmail: ["parentsemail", "parentemail", "email", "emailid", "emailaddress"],
  parentPhone: ["parentsphone", "parentphone", "phone", "mobile", "mobilenumber", "contact", "contactnumber"],
  currentSchool: ["childscurrentschool", "currentschool", "presentschool", "school"],
  pinCode: ["pincode", "pin", "postalcode", "zipcode"],
  submittedAt: ["submittedat", "submitted", "date", "timestamp", "datetime", "createdon"],
};

/** Fields that must find a home; submittedAt is a nice-to-have, not a blocker. */
const REQUIRED_FIELDS: (keyof LeadRow)[] = [
  "parentName",
  "childName",
  "parentEmail",
  "parentPhone",
  "pinCode",
];

const normalise = (header: string) =>
  header.toLowerCase().replace(/[^a-z0-9]/g, "");

interface Config {
  tenantId: string;
  clientId: string;
  clientSecret: string;
  ownerUpn: string;
  filePath: string;
  tableName: string;
}

/** Throws with the names of whatever is missing, so a misconfigured deploy
    says which variable to go and set rather than failing as a bare 401. */
function readConfig(): Config {
  const required = {
    SP_TENANT_ID: process.env.SP_TENANT_ID,
    SP_CLIENT_ID: process.env.SP_CLIENT_ID,
    SP_CLIENT_SECRET: process.env.SP_CLIENT_SECRET,
    SP_DRIVE_OWNER_UPN: process.env.SP_DRIVE_OWNER_UPN,
    SP_FILE_PATH: process.env.SP_FILE_PATH,
    SP_TABLE_NAME: process.env.SP_TABLE_NAME,
  };

  const missing = Object.entries(required)
    .filter(([, value]) => !value)
    .map(([name]) => name);

  if (missing.length) {
    throw new Error(`Missing environment variables: ${missing.join(", ")}`);
  }

  return {
    tenantId: required.SP_TENANT_ID!,
    clientId: required.SP_CLIENT_ID!,
    clientSecret: required.SP_CLIENT_SECRET!,
    ownerUpn: required.SP_DRIVE_OWNER_UPN!,
    filePath: required.SP_FILE_PATH!,
    tableName: required.SP_TABLE_NAME!,
  };
}

/* Tokens last an hour. Cached so a burst of submissions does not fetch one
   each time, and keyed by tenant+client because the spreadsheet and the
   mailbox may live in different tenants with their own app registrations.
   The 60s margin covers clock skew against Entra, which would otherwise let
   us send a token that expires mid-flight. */
const tokenCache = new Map<string, { value: string; expiresAt: number }>();

/** Client-credentials token for Graph. Exported so the mailer can reuse it
    against its own tenant. */
export async function getGraphToken(
  tenantId: string,
  clientId: string,
  clientSecret: string,
): Promise<string> {
  const key = `${tenantId}:${clientId}`;
  const cached = tokenCache.get(key);
  if (cached && Date.now() < cached.expiresAt) return cached.value;

  const res = await fetch(
    `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        scope: "https://graph.microsoft.com/.default",
        grant_type: "client_credentials",
      }),
    },
  );

  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.access_token) {
    // error_description carries the AADSTS code, which is the one genuinely
    // useful thing when this fails — AADSTS7000215 means a bad secret.
    throw new Error(
      `Entra token request failed (${res.status}): ${
        data?.error_description ?? "no access_token in response"
      }`,
    );
  }

  tokenCache.set(key, {
    value: data.access_token,
    expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000 - 60_000,
  });
  return data.access_token;
}

const getAccessToken = (cfg: Config) =>
  getGraphToken(cfg.tenantId, cfg.clientId, cfg.clientSecret);

/** Base URL for the workbook, addressed by owner and path. */
const workbookUrl = (cfg: Config) =>
  `${GRAPH}/users/${encodeURIComponent(cfg.ownerUpn)}/drive/root:/${cfg.filePath
    .split("/")
    .map(encodeURIComponent)
    .join("/")}:/workbook`;

/* The table's header row, cached for the life of the process. Reading it is
   what lets us write by column *name*: appending a positional array would put
   phone numbers in the email column the first time someone reorders the sheet,
   and nothing would ever surface that. */
let cachedHeaders: string[] | null = null;

async function getHeaders(cfg: Config, token: string): Promise<string[]> {
  if (cachedHeaders) return cachedHeaders;

  const res = await fetch(
    `${workbookUrl(cfg)}/tables/${encodeURIComponent(
      cfg.tableName,
    )}/headerRowRange`,
    { headers: { Authorization: `Bearer ${token}` } },
  );

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    // Graph spells its error codes lower-camel ("itemNotFound"). Matching that
    // exactly once cost an afternoon: the helpful message below never fired and
    // the bare "The resource could not be found." went out instead, which says
    // nothing about which of the two settings is wrong. Compared
    // case-insensitively so a future casing change cannot silently do it again.
    if (data?.error?.code?.toLowerCase() === "itemnotfound") {
      throw new Error(
        `Workbook or table not found. Check SP_FILE_PATH ("${cfg.filePath}") ` +
          `and SP_TABLE_NAME ("${cfg.tableName}"). Both fail this way: a path ` +
          `that does not resolve, and a sheet that has headers but was never ` +
          `turned into a named table (Insert → Table in Excel).`,
      );
    }
    throw new Error(
      `Could not read table headers (${res.status}): ${
        data?.error?.message ?? "unknown error"
      }`,
    );
  }

  const headers: string[] = data?.values?.[0] ?? [];
  if (!headers.length) throw new Error("The table's header row is empty.");

  cachedHeaders = headers;
  return headers;
}

/** Lays the row out in the sheet's own column order. */
function toRowValues(headers: string[], row: LeadRow): string[] {
  const placed = new Set<keyof LeadRow>();

  const values = headers.map((header) => {
    const key = normalise(header);
    const field = (Object.keys(HEADER_ALIASES) as (keyof LeadRow)[]).find(
      (name) => HEADER_ALIASES[name].includes(key),
    );
    if (!field) return ""; // a column we know nothing about — leave it alone
    placed.add(field);
    return row[field];
  });

  const unplaced = REQUIRED_FIELDS.filter((field) => !placed.has(field));
  if (unplaced.length) {
    throw new Error(
      `No column in "${headers.join('", "')}" matches: ${unplaced.join(", ")}. ` +
        `Rename the spreadsheet headers, or add the missing columns.`,
    );
  }

  return values;
}

/** Appends one registration. Throws on any failure — the caller decides what
    that means for the visitor. */
export async function appendLead(row: LeadRow): Promise<void> {
  const cfg = readConfig();
  const token = await getAccessToken(cfg);
  const headers = await getHeaders(cfg, token);

  const res = await fetch(
    `${workbookUrl(cfg)}/tables/${encodeURIComponent(cfg.tableName)}/rows/add`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ values: [toRowValues(headers, row)] }),
    },
  );

  if (!res.ok) {
    const data = await res.json().catch(() => null);
    // A stale header cache would keep producing wrong-width rows, so drop it
    // and let the next attempt re-read the sheet.
    cachedHeaders = null;
    throw new Error(
      `Graph row append failed (${res.status}): ${
        data?.error?.message ?? "unknown error"
      }`,
    );
  }
}
