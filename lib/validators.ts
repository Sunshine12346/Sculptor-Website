import { z } from 'zod';

export const artworkSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required'),
  year: z.number().int().min(1900, 'Invalid year'),
  material: z.string().min(1, 'Material is required'),
  dimensions: z.string().optional().nullable(),
  category: z.string().min(1, 'Category is required'),
  description: z.string().optional().nullable(),
  images: z.array(z.string().url('Invalid image URL')),
  featured: z.boolean().default(false),
  order: z.number().int().default(0),
  altText: z.string().optional().nullable(),
});

export type ArtworkInput = z.infer<typeof artworkSchema>;
