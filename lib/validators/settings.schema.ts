import { z } from "zod";

export const settingsSchema = z.object({
  bioText: z.string().optional(),
  contactEmail: z
    .string()
    .email("Must be a valid email address")
    .optional()
    .or(z.literal("")),
  instagramLink: z
    .string()
    .url("Must be a valid URL")
    .optional()
    .or(z.literal("")),
  facebookLink: z
    .string()
    .url("Must be a valid URL")
    .optional()
    .or(z.literal("")),
  siteLogoUrl: z
    .string()
    .url("Must be a valid URL")
    .optional()
    .or(z.literal("")),
  siteTitle: z.string().optional(),
  siteMetaDescription: z.string().optional(),
  cvPdfUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});

export type UpdateSettingsInput = z.infer<typeof settingsSchema>;
