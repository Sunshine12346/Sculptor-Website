// lib/validators/biography.schema.ts
import { z } from "zod";

// Matches BiographySection model: id, title, content, order
export const biographySchema = z.object({
  title: z.string().min(1, "Title is required"), // Corresponds to BiographySection.title
  content: z.string().min(1, "Content is required"), // Corresponds to BiographySection.content (rich text HTML)
  order: z.number().int().min(0).optional(), // Support ordering
});

export type CreateBiographyInput = z.infer<typeof biographySchema>;
export type UpdateBiographyInput = z.infer<typeof biographySchema>;
