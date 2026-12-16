import { Router, type Router as ExpressRouter } from "express";
import { rateLimit } from "express-rate-limit";
import { login } from "../controllers/auth.controller.js";

export const authRoutes: ExpressRouter = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      code: "TOO_MANY_ATTEMPTS",
      message: "Too many login attempts. Try again later.",
    },
  },
});

authRoutes.post("/login", loginLimiter, login);
