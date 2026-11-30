import { randomUUID } from "node:crypto";
import { getSheets, getSheetsConfig } from "../lib/google.js";
import type { Entry, EntryInput } from "../types/entry.js";
import { env } from "../config/env.js";
import { TtlCache } from "../lib/cache.js";

const listCache = new TtlCache<Entry[]>(env.cacheTtlSeconds * 1000);

// Column order in the sheet. Row 1 must hold these headers, in this order.
const COLUMNS = [
  "id",
  "title",
  "date",
  "year",
  "category",
  "description",
  "driveFolderUrl",
  "tags",
  "featured",
  "createdAt",
  "updatedAt",
] as const;

const LAST_COLUMN = "K";

function range(tab: string, a1: string): string {
  return `'${tab}'!${a1}`;
}

function rowToEntry(row: string[]): Entry {
  const cell = (i: number) => row[i] ?? "";
  return {
    id: cell(0),
    title: cell(1),
    date: cell(2),
    year: Number(cell(3)),
    category: cell(4) as Entry["category"],
    description: cell(5),
    driveFolderUrl: cell(6),
    tags: cell(7)
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    featured: cell(8).toUpperCase() === "TRUE",
    createdAt: cell(9),
    updatedAt: cell(10),
  };
}

function entryToRow(e: Entry): string[] {
  return [
    e.id,
    e.title,
    e.date,
    String(e.year),
    e.category,
    e.description,
    e.driveFolderUrl,
    e.tags.join(","),
    e.featured ? "TRUE" : "FALSE",
    e.createdAt,
    e.updatedAt,
  ];
}

function yearOf(date: string): number {
  return Number(date.slice(0, 4));
}

async function readRows(): Promise<string[][]> {
  const { sheetId, sheetTab } = getSheetsConfig();
  const res = await getSheets().spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: range(sheetTab, `A2:${LAST_COLUMN}`),
  });
  return (res.data.values ?? []) as string[][];
}

// Returns the entry and its 1-based sheet row number.
async function findRow(id: string) {
  const rows = await readRows();
  const index = rows.findIndex((row) => row[0] === id);
  const row = rows[index];
  if (!row) return null;
  return { entry: rowToEntry(row), rowNumber: index + 2 };
}

export async function listEntries(): Promise<Entry[]> {
  return listCache.get(async () => {
    const rows = await readRows();
    return rows.filter((row) => row[0]).map(rowToEntry);
  });
}

export async function getEntry(id: string): Promise<Entry | null> {
  const entries = await listEntries();
  return entries.find((e) => e.id === id) ?? null;
}

export async function createEntry(input: EntryInput): Promise<Entry> {
  const { sheetId, sheetTab } = getSheetsConfig();
  const now = new Date().toISOString();
  const entry: Entry = {
    ...input,
    id: randomUUID(),
    year: yearOf(input.date),
    createdAt: now,
    updatedAt: now,
  };
  await getSheets().spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: range(sheetTab, `A:${LAST_COLUMN}`),
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: [entryToRow(entry)] },
  });
  listCache.invalidate();
  return entry;
}

export async function updateEntry(
  id: string,
  patch: Partial<EntryInput>,
): Promise<Entry | null> {
  const found = await findRow(id);
  if (!found) return null;
  const { sheetId, sheetTab } = getSheetsConfig();
  const merged: Entry = { ...found.entry, ...patch };
  const updated: Entry = {
    ...merged,
    year: yearOf(merged.date),
    updatedAt: new Date().toISOString(),
  };
  const n = found.rowNumber;
  await getSheets().spreadsheets.values.update({
    spreadsheetId: sheetId,
    range: range(sheetTab, `A${n}:${LAST_COLUMN}${n}`),
    valueInputOption: "RAW",
    requestBody: { values: [entryToRow(updated)] },
  });
  listCache.invalidate();
  return updated;
}

let tabGid: number | undefined;

async function getTabGid(): Promise<number> {
  if (tabGid !== undefined) return tabGid;
  const { sheetId, sheetTab } = getSheetsConfig();
  const res = await getSheets().spreadsheets.get({
    spreadsheetId: sheetId,
    fields: "sheets.properties(sheetId,title)",
  });
  const wanted = sheetTab.trim().toLowerCase();
  const tab = res.data.sheets?.find(
    (s) => s.properties?.title?.trim().toLowerCase() === wanted,
  );
  const gid = tab?.properties?.sheetId;
  if (gid === null || gid === undefined) {
    const titles = res.data.sheets?.map((s) => s.properties?.title).join(", ");
    throw new Error(`Sheet tab "${sheetTab}" not found. Tabs: ${titles}`);
  }
  tabGid = gid;
  return gid;
}

export async function deleteEntry(id: string): Promise<boolean> {
  const found = await findRow(id);
  if (!found) return false;
  const { sheetId } = getSheetsConfig();
  await getSheets().spreadsheets.batchUpdate({
    spreadsheetId: sheetId,
    requestBody: {
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId: await getTabGid(),
              dimension: "ROWS",
              startIndex: found.rowNumber - 1,
              endIndex: found.rowNumber,
            },
          },
        },
      ],
    },
  });
  listCache.invalidate();
  return true;
}
