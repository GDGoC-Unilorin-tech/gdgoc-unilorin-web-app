import { Router, type Router as ExpressRouter } from "express";
import {
  create,
  getOne,
  list,
  remove,
  update,
} from "../controllers/entry.controller.js";
import { listMedia } from "../controllers/media.controller.js";
import { checkDriveFolder } from "../middleware/checkDriveFolder.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { validateBody } from "../middleware/validate.js";
import { entryInputSchema, entryPatchSchema } from "../types/entry.js";

export const entryRoutes: ExpressRouter = Router();

entryRoutes.get("/", list);
entryRoutes.get("/:id", getOne);
entryRoutes.get("/:id/media", listMedia);
entryRoutes.post(
  "/",
  requireAdmin,
  validateBody(entryInputSchema),
  checkDriveFolder,
  create,
);
entryRoutes.patch(
  "/:id",
  requireAdmin,
  validateBody(entryPatchSchema),
  checkDriveFolder,
  update,
);
entryRoutes.delete("/:id", requireAdmin, remove);
