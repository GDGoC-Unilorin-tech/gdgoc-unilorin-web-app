import { Router, type Router as ExpressRouter } from "express";
import { entryRoutes } from "./entry.routes.js";
import { authRoutes } from "./auth.routes.js";

export const routes: ExpressRouter = Router();

routes.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});
routes.use("/entries", entryRoutes);
routes.use("/auth", authRoutes);
