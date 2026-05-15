import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(160),
  phone: z.string().min(7).max(40),
  subject: z.string().min(3).max(200),
  message: z.string().min(10).max(2000),
  website: z.string().max(0).optional(),
});

export const rfpSchema = z.object({
  companyName: z.string().min(2).max(200),
  contactName: z.string().min(2).max(120),
  email: z.string().email().max(160),
  phone: z.string().min(7).max(40),
  eventType: z.enum(["MEETING", "WEDDING", "GATHERING", "OTHER"]),
  eventDate: z.coerce.date(),
  guestCount: z.coerce.number().int().min(1).max(2000),
  budget: z.coerce.number().int().nonnegative().optional(),
  notes: z.string().max(2000).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type RfpInput = z.infer<typeof rfpSchema>;
