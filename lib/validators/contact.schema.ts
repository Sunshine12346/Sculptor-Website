import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().optional().or(z.literal("")),
  body: z.string().min(1, "Message is required"), // Changed from message to body
});

export type ContactInput = z.infer<typeof contactSchema>;

export const contactUpdateSchema = z.object({
  read: z.boolean(), // Changed from isRead to read
});
