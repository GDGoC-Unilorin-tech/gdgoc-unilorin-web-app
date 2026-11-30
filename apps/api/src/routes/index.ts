import { Router } from "express";
import { entryRoutes } from "./entry.routes.js";
import { authRoutes } from "./auth.routes.js";

export const routes = Router();

routes.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});
routes.use("/entries", entryRoutes);
routes.use("/auth", authRoutes);
