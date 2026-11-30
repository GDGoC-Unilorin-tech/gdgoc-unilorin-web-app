import type { Request, Response } from "express";
import { AppError } from "../lib/errors.js";
import { parseDriveFolderId } from "../lib/drive.js";
import { getEntry } from "../models/entry.model.js";
import { checkFolder, listFolderFiles } from "../models/media.model.js";
import { idParam } from "./entry.controller.js";

export async function listMedia(req: Request, res: Response) {
  const entry = await getEntry(idParam(req));
  if (!entry) throw new AppError(404, "NOT_FOUND", "Entry not found");

  const folderId = parseDriveFolderId(entry.driveFolderUrl);
  if (!folderId || (await checkFolder(folderId)) !== "ok") {
    throw new AppError(
      422,
      "DRIVE_FOLDER_INACCESSIBLE",
      "This entry's Drive folder cannot be opened",
    );
  }
  res.json(await listFolderFiles(folderId));
}
