import { createHash, timingSafeEqual } from "node:crypto";
import type { Request, Response } from "express";
import { z } from "zod";
import { env } from "../config/env.js";
import { AppError, zodFields } from "../lib/errors.js";
import { signAdminToken } from "../lib/token.js";

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

function sha256(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

export async function login(req: Request, res: Response) {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new AppError(
      400,
      "VALIDATION_ERROR",
      "Invalid request",
      zodFields(parsed.error),
    );
  }
  const expectedEmail = env.auth.adminEmail;
  const expected = env.auth.adminPassword;
  if (!expectedEmail) throw new Error("ADMIN_EMAIL is not set");
  if (!expected) throw new Error("ADMIN_PASSWORD is not set");

  const emailOk =
    parsed.data.email.trim().toLowerCase() ===
    expectedEmail.trim().toLowerCase();
  const ok = timingSafeEqual(sha256(parsed.data.password), sha256(expected));
  if (!emailOk || !ok) {
    throw new AppError(
      401,
      "INVALID_CREDENTIALS",
      "Incorrect email or password",
    );
  }

  res.json({
    token: await signAdminToken(),
    tokenType: "Bearer",
    expiresIn: env.auth.tokenTtl,
  });
}
