import type { RequestHandler } from "express";
import type { z } from "zod";
import { AppError, zodFields } from "../lib/errors.js";

export function validateBody(schema: z.ZodType): RequestHandler {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      throw new AppError(
        400,
        "VALIDATION_ERROR",
        "Invalid request",
        zodFields(result.error),
      );
    }
    req.body = result.data;
    next();
  };
}
