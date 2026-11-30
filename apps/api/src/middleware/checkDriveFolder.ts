import type { RequestHandler } from "express";
import { AppError } from "../lib/errors.js";
import { parseDriveFolderId } from "../lib/drive.js";
import { checkFolder } from "../models/media.model.js";

export const checkDriveFolder: RequestHandler = async (req, _res, next) => {
  const url = (req.body as { driveFolderUrl?: string }).driveFolderUrl;
  if (url === undefined) {
    next();
    return;
  }
  const folderId = parseDriveFolderId(url);
  if (!folderId) {
    throw new AppError(400, "VALIDATION_ERROR", "Invalid request", {
      driveFolderUrl: "Must be a Google Drive folder link",
    });
  }
  const status = await checkFolder(folderId);
  if (status === "not_a_folder") {
    throw new AppError(
      422,
      "DRIVE_FOLDER_INACCESSIBLE",
      "The link points to a file, not a folder",
    );
  }
  if (status === "inaccessible") {
    throw new AppError(
      422,
      "DRIVE_FOLDER_INACCESSIBLE",
      "The server cannot open this Drive folder. Share it with the archive's service account.",
    );
  }
  next();
};
