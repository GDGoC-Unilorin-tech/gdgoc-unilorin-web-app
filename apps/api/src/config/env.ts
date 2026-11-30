import "dotenv/config";

export const env = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  auth: {
    adminPassword: process.env.ADMIN_PASSWORD,
    jwtSecret: process.env.JWT_SECRET,
    tokenTtl: process.env.JWT_TTL ?? "8h",
  },
  google: {
    clientEmail: process.env.GOOGLE_CLIENT_EMAIL,
    privateKey: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    sheetId: process.env.GOOGLE_SHEET_ID,
    sheetTab: process.env.GOOGLE_SHEET_TAB ?? "entries",
  },
  cacheTtlSeconds: Number(process.env.CACHE_TTL_SECONDS ?? 60),
};
