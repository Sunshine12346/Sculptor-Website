import * as z from "zod";

export const artworkSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  year: z.union([z.string(), z.number()]).transform((val) => Number(val)),
  category: z.string().min(1, "Category is required"),
  material: z.string().optional().nullable(),
  dimensions: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  imageUrl: z.string().min(1, "Image is required"),
  featured: z.boolean().default(false),
});

// This helper is for TypeScript
export type ArtworkFormValues = z.infer<typeof artworkSchema>;
