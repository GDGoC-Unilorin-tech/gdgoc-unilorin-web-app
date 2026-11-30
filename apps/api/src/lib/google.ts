import { google, type drive_v3, type sheets_v4 } from "googleapis";
import { env } from "../config/env.js";

const SCOPES = [
  "https://www.googleapis.com/auth/spreadsheets",
  "https://www.googleapis.com/auth/drive.metadata.readonly",
];

let auth: InstanceType<typeof google.auth.JWT> | undefined;
let sheets: sheets_v4.Sheets | undefined;
let drive: drive_v3.Drive | undefined;

export function getSheetsConfig() {
  const { clientEmail, privateKey, sheetId, sheetTab } = env.google;
  if (!clientEmail || !privateKey || !sheetId) {
    throw new Error(
      "Missing Google config: GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SHEET_ID",
    );
  }
  return { clientEmail, privateKey, sheetId, sheetTab };
}

function getAuth() {
  if (!auth) {
    const { clientEmail, privateKey } = getSheetsConfig();
    auth = new google.auth.JWT({
      email: clientEmail,
      key: privateKey,
      scopes: SCOPES,
    });
  }
  return auth;
}

export function getSheets(): sheets_v4.Sheets {
  sheets ??= google.sheets({ version: "v4", auth: getAuth() });
  return sheets;
}

export function getDrive(): drive_v3.Drive {
  drive ??= google.drive({ version: "v3", auth: getAuth() });
  return drive;
}
