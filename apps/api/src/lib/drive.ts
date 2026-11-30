// Accepts .../folders/<id>, .../drive/u/0/folders/<id> and .../open?id=<id>
export function parseDriveFolderId(url: string): string | null {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  if (u.hostname !== "drive.google.com") return null;
  const match = u.pathname.match(/\/folders\/([A-Za-z0-9_-]+)/);
  if (match?.[1]) return match[1];
  const id = u.searchParams.get("id");
  return id && /^[A-Za-z0-9_-]+$/.test(id) ? id : null;
}
