import type { RequestHandler } from "express";
import { AppError } from "../lib/errors.js";
import { verifyAdminToken } from "../lib/token.js";

export const requireAdmin: RequestHandler = async (req, _res, next) => {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ")
    ? header.slice(7).trim()
    : undefined;
  if (!token || !(await verifyAdminToken(token))) {
    throw new AppError(401, "UNAUTHORIZED", "Admin sign-in required");
  }
  next();
};
