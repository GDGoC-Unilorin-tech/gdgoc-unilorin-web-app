import type { Request, Response } from "express";
import { z } from "zod";
import { AppError, zodFields } from "../lib/errors.js";
import {
  createEntry,
  deleteEntry,
  getEntry,
  listEntries,
  updateEntry,
} from "../models/entry.model.js";
import { CATEGORIES, type EntryInput } from "../types/entry.js";

const listQuerySchema = z.object({
  q: z.string().trim().optional(),
  year: z.coerce.number().int().optional(),
  category: z.enum(CATEGORIES).optional(),
  featured: z.enum(["true", "false"]).optional(),
});

export function idParam(req: Request): string {
  const raw = req.params.id;
  const id = Array.isArray(raw) ? raw[0] : raw;
  if (!id) throw new AppError(404, "NOT_FOUND", "Entry not found");
  return id;
}

export async function list(req: Request, res: Response) {
  const parsed = listQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    throw new AppError(
      400,
      "VALIDATION_ERROR",
      "Invalid query",
      zodFields(parsed.error),
    );
  }
  const { q, year, category, featured } = parsed.data;

  let entries = [...(await listEntries())];
  if (year !== undefined) entries = entries.filter((e) => e.year === year);
  if (category) entries = entries.filter((e) => e.category === category);
  if (featured !== undefined) {
    entries = entries.filter((e) => e.featured === (featured === "true"));
  }
  if (q) {
    const needle = q.toLowerCase();
    entries = entries.filter((e) =>
      [e.title, e.description, ...e.tags].some((f) =>
        f.toLowerCase().includes(needle),
      ),
    );
  }
  entries.sort((a, b) => b.date.localeCompare(a.date));
  res.json(entries);
}

export async function getOne(req: Request, res: Response) {
  const entry = await getEntry(idParam(req));
  if (!entry) throw new AppError(404, "NOT_FOUND", "Entry not found");
  res.json(entry);
}

export async function create(req: Request, res: Response) {
  const entry = await createEntry(req.body as EntryInput);
  res.status(201).json(entry);
}

export async function update(req: Request, res: Response) {
  const entry = await updateEntry(
    idParam(req),
    req.body as Partial<EntryInput>,
  );
  if (!entry) throw new AppError(404, "NOT_FOUND", "Entry not found");
  res.json(entry);
}

export async function remove(req: Request, res: Response) {
  const deleted = await deleteEntry(idParam(req));
  if (!deleted) throw new AppError(404, "NOT_FOUND", "Entry not found");
  res.status(204).end();
}
