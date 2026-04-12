import { z } from "zod";

export const extractQuranActionSchema = z.object({
  action: z.string(),
  juz: z.number().optional().nullable(),
  surah: z.number().optional().nullable(),
  ayah: z.number().optional().nullable(),
  search: z.string().optional().nullable(),
  edition: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .nullable(),
  language: z.string().optional().nullable(),
  type: z.string().optional().nullable(),
  format: z.string().optional().nullable(),
  offset: z.number().optional().nullable(),
  limit: z.number().optional().nullable(),
});
export type ExtractQuranActionOutput = z.infer<typeof extractQuranActionSchema>;
