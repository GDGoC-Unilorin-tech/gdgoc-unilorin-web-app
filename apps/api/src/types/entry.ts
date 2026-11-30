import { z } from "zod";

export const CATEGORIES = ["Event", "Podcast", "Workshop"] as const;

export const entryInputSchema = z.object({
  title: z.string().trim().min(1),
  date: z.iso.date(),
  category: z.enum(CATEGORIES),
  description: z.string().trim().min(1),
  driveFolderUrl: z.url(),
  tags: z.array(z.string().trim().min(1)).default([]),
  featured: z.boolean().default(false),
});

export type EntryInput = z.infer<typeof entryInputSchema>;

export type Entry = EntryInput & {
  id: string;
  year: number;
  createdAt: string;
  updatedAt: string;
};

export const entryPatchSchema = z
  .object({
    title: z.string().trim().min(1),
    date: z.iso.date(),
    category: z.enum(CATEGORIES),
    description: z.string().trim().min(1),
    driveFolderUrl: z.url(),
    tags: z.array(z.string().trim().min(1)),
    featured: z.boolean(),
  })
  .partial()
  .refine((v) => Object.keys(v).length > 0, {
    message: "Provide at least one field",
  });

export type EntryPatch = z.infer<typeof entryPatchSchema>;
