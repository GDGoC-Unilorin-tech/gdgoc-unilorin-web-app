import { getDrive } from "../lib/google.js";

const FOLDER_MIME = "application/vnd.google-apps.folder";

export type MediaKind = "image" | "video" | "audio" | "document" | "other";

export type MediaFile = {
  id: string;
  name: string;
  mimeType: string;
  kind: MediaKind;
  size: number | null;
  modifiedTime: string | null;
  viewUrl: string;
  previewUrl: string;
  thumbnailUrl: string;
  /** Pixel size as displayed. Null when Drive does not know it. */
  width: number | null;
  height: number | null;
};

type Dimensions = Pick<MediaFile, "width" | "height">;

// Drive reports the size before rotation, so a quarter turn swaps the sides.
function dimensionsOf(
  meta: { width?: number | null; height?: number | null } | null | undefined,
  quarterTurns = 0,
): Dimensions {
  const width = meta?.width ?? null;
  const height = meta?.height ?? null;
  return quarterTurns % 2 === 0
    ? { width, height }
    : { width: height, height: width };
}

function kindOf(mime: string): MediaKind {
  if (mime.startsWith("image/")) return "image";
  if (mime.startsWith("video/")) return "video";
  if (mime.startsWith("audio/")) return "audio";
  if (
    mime === "application/pdf" ||
    mime.startsWith("application/vnd.google-apps.")
  )
    return "document";
  return "other";
}

export async function checkFolder(
  folderId: string,
): Promise<"ok" | "inaccessible" | "not_a_folder"> {
  try {
    const res = await getDrive().files.get({
      fileId: folderId,
      fields: "id,mimeType",
      supportsAllDrives: true,
    });
    return res.data.mimeType === FOLDER_MIME ? "ok" : "not_a_folder";
  } catch (err) {
    const e = err as { code?: number | string; status?: number };
    const status = e.status ?? Number(e.code);
    if (status === 404 || status === 403) return "inaccessible";
    throw err;
  }
}

export async function listFolderFiles(folderId: string): Promise<MediaFile[]> {
  const drive = getDrive();
  const files: MediaFile[] = [];
  let pageToken: string | undefined;
  do {
    const res = await drive.files.list({
      q: `'${folderId}' in parents and trashed = false`,
      fields:
        "nextPageToken, files(id,name,mimeType,size,modifiedTime,webViewLink,imageMediaMetadata(width,height,rotation),videoMediaMetadata(width,height))",
      pageSize: 200,
      orderBy: "name",
      supportsAllDrives: true,
      includeItemsFromAllDrives: true,
      ...(pageToken ? { pageToken } : {}),
    });
    for (const f of res.data.files ?? []) {
      const { id, name, mimeType } = f;
      if (!id || !name || !mimeType || mimeType === FOLDER_MIME) continue;
      files.push({
        id,
        name,
        mimeType,
        kind: kindOf(mimeType),
        size: f.size ? Number(f.size) : null,
        modifiedTime: f.modifiedTime ?? null,
        viewUrl: f.webViewLink ?? `https://drive.google.com/file/d/${id}/view`,
        previewUrl: `https://drive.google.com/file/d/${id}/preview`,
        thumbnailUrl: `https://drive.google.com/thumbnail?id=${id}&sz=w400`,
        ...(f.imageMediaMetadata
          ? dimensionsOf(
              f.imageMediaMetadata,
              f.imageMediaMetadata.rotation ?? 0,
            )
          : dimensionsOf(f.videoMediaMetadata)),
      });
    }
    pageToken = res.data.nextPageToken ?? undefined;
  } while (pageToken);
  return files;
}
