import { z } from "zod";

export const extractFatwasActionSchema = z.object({
  action: z.enum(["search", "searchFatwas", "getFatwa"]),
  query: z.string(),
  category: z.string().optional().nullable(),
  language: z.string().optional().nullable(), // ar, en, fr, etc.
});

export type ExtractFatwasActionOutput = z.infer<
  typeof extractFatwasActionSchema
>;
