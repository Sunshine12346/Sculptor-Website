import { z } from "zod";

export const pressSchema = z.object({
  publication: z.string().min(1, "Publication is required"),
  headline: z.string().min(1, "Headline is required"),
  // z.coerce handles Date objects from UI or ISO strings from JSON
  date: z.coerce.date({
    required_error: "Date is required",
    invalid_type_error: "Invalid date format",
  }),
  url: z.string().url("Link must be a valid URL").optional().or(z.literal("")),
  excerpt: z.string().optional(),
  logoUrl: z
    .string()
    .url("Logo URL must be a valid URL")
    .optional()
    .or(z.literal("")),
});

// Used for POST
export type CreatePressInput = z.infer<typeof pressSchema>;

// Used for PUT (allows partial updates)
export const updatePressSchema = pressSchema.partial();
export type UpdatePressInput = z.infer<typeof updatePressSchema>;
