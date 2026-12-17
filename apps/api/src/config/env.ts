import "dotenv/config";
import { createPrivateKey } from "node:crypto";

function normalizePrivateKey(value: string | undefined): string | undefined {
  if (!value) return undefined;

  let key = value.trim();
  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1).trim();
  }

  key = key
    .replace(/\\r\\n/g, "\n")
    .replace(/\\n/g, "\n")
    .replace(/\r\n/g, "\n");

  if (key.includes("-----BEGIN")) return key;

  const compact = key.replace(/\s/g, "");
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(compact)) return key;

  const der = Buffer.from(compact, "base64");
  if (der.length === 0 || der[0] !== 0x30) return key;

  try {
    return createPrivateKey({
      key: der,
      format: "der",
      type: "pkcs8",
    })
      .export({ type: "pkcs8", format: "pem" })
      .toString();
  } catch {
    try {
      return createPrivateKey({
        key: der,
        format: "der",
        type: "pkcs1",
      })
        .export({ type: "pkcs8", format: "pem" })
        .toString();
    } catch {
      return key;
    }
  }
}

export const env = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  auth: {
    adminEmail: process.env.ADMIN_EMAIL,
    adminPassword: process.env.ADMIN_PASSWORD,
    jwtSecret: process.env.JWT_SECRET,
    tokenTtl: process.env.JWT_TTL ?? "8h",
  },
  google: {
    clientEmail: process.env.GOOGLE_CLIENT_EMAIL,
    privateKey: normalizePrivateKey(process.env.GOOGLE_PRIVATE_KEY),
    sheetId: process.env.GOOGLE_SHEET_ID,
    sheetTab: process.env.GOOGLE_SHEET_TAB ?? "entries",
  },
  cacheTtlSeconds: Number(process.env.CACHE_TTL_SECONDS ?? 60),
};
