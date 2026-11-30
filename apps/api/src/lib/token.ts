import { SignJWT, jwtVerify } from "jose";
import { env } from "../config/env.js";

function secretKey(): Uint8Array {
  const secret = env.auth.jwtSecret;
  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET must be set and at least 32 characters");
  }
  return new TextEncoder().encode(secret);
}

export async function signAdminToken(): Promise<string> {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(env.auth.tokenTtl)
    .sign(secretKey());
}

export async function verifyAdminToken(token: string): Promise<boolean> {
  const key = secretKey();
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: ["HS256"] });
    return payload.role === "admin";
  } catch {
    return false;
  }
}
