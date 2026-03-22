import { z } from "zod";

export const fatwasActionSchema = z.object({
  action: z.enum(["search", "searchFatwas", "getFatwa"]),
  query: z.string(),
  category: z.string().optional().nullable(),
  language: z.string().optional().nullable(), // ar, en, fr, etc.
});

export type FatwasActionOutput = z.infer<typeof fatwasActionSchema>;
